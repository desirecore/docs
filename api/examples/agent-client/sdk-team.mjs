// Node.js 22+. Install @desirecore/sdk@0.0.0-preview.5 beside this file.
import { readFile, writeFile } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

function report(view) {
  const { requestId, admission, execution, result, reason, cancelStatus } = view
  const available = admission === 'committed' && execution === 'completed' && result.status === 'available'
  return { requestId, admission, execution, resultStatus: result.status, reason, cancelStatus,
    ...(available && { text: result.text }) }
}

export async function teamCommand(client, args, readInput = () => readFileSync(0, 'utf8').trim()) {
  const [action, path, conversationRef] = args
  const { requests, teams, capabilities } = client
  const team = capabilities.team
  if (!team || !capabilities.nativeConversation) throw new Error('A team grant is required')
  if (!path || args.length !== (action === 'send' ? 3 : 2)) throw new Error('Check command arguments')
  if (action === 'load') return teams.load(await readFile(path))
  if (!capabilities.capabilities.includes('read')) throw new Error('Grant must allow read access')
  if (action === 'status' || action === 'cancel') {
    const saved = JSON.parse(await readFile(path, 'utf8'))
    if (action === 'cancel') return requests.cancel(saved)
    return report(await requests.get(saved))
  }
  if (action !== 'send') throw new Error('Use load, send, status or cancel')
  const request = requests.prepare({
    agentId: team.agentId, teamId: team.teamId, conversationRef, input: readInput(),
  })
  // One private state file per business event. An existing file prevents another POST.
  const { input, ...reference } = request
  await writeFile(path, JSON.stringify(reference), { flag: 'wx', mode: 0o600, flush: true })
  try {
    await requests.submit(request)
    return report(await requests.wait(reference, { timeoutMs: 60_000, maxReplays: 0 }))
  } catch (error) {
    if (error.action !== 'query') throw error
    return report(await requests.get(reference))
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { createSdkClient } = await import('@desirecore/sdk/v1')
    const { DESIRECORE_URL: baseUrl, DESIRECORE_APP_TOKEN: token } = process.env
    if (!baseUrl || !token) throw new Error('Set DESIRECORE_URL and DESIRECORE_APP_TOKEN')
    const client = await createSdkClient({ baseUrl, token })
    const result = await teamCommand(client, process.argv.slice(2))
    process.stdout.write(JSON.stringify(result, null, 2) + '\n')
  } catch (error) {
    console.error(error.code ?? error.message, error.action ?? '')
    if (process.argv[2] === 'send') console.error('If a state file exists, use status with that file before any retry.')
    process.exitCode = 1
  }
}
