import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { teamCommand } from '../sdk-team.mjs'

async function setup(t) {
  const dir = await mkdtemp(join(tmpdir(), 'team-example-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const file = join(dir, 'event.json')
  const view = { requestId: 'req', admission: 'committed', execution: 'completed',
    result: { status: 'available', text: 'done' } }
  const calls = []
  const client = {
    capabilities: { team: { teamId: 'support', agentId: 'lead' }, nativeConversation: true, capabilities: ['read'] },
    teams: { load: async bytes => bytes },
    requests: {
      prepare: opts => ({ ...opts, requestId: 'req', referenceDigest: 'digest' }),
      async submit(request) {
        assert.equal(request.input, 'private')
        const saved = JSON.parse(await readFile(file, 'utf8'))
        assert.deepEqual(saved, { teamId: 'support', agentId: 'lead', conversationRef: 'case', requestId: 'req', referenceDigest: 'digest' })
        calls.push('submit')
      },
      async get(ref) { calls.push(['get', ref]); return view },
      async cancel(ref) { calls.push(['cancel', ref]); return { status: 'requested' } },
      async wait(ref, options) {
        assert.equal(options.maxReplays, 0)
        assert.equal(ref.input, undefined)
        return view
      },
    },
  }
  return { file, client, calls, view }
}

test('load forwards exact bytes and requires a team grant', async t => {
  const { file, client } = await setup(t)
  const bytes = Buffer.from([0x50, 0x4b, 0, 255])
  await writeFile(file, bytes)
  assert.deepEqual(await teamCommand(client, ['load', file]), bytes)
  delete client.capabilities.team
  await assert.rejects(teamCommand(client, ['load', file]), /team grant/)
})

test('send saves a read-only reference first and prevents a duplicate submission', async t => {
  const { file, client, calls } = await setup(t)
  const send = () => teamCommand(client, ['send', file, 'case'], () => 'private')
  assert.equal((await send()).text, 'done')
  await assert.rejects(send(), { code: 'EEXIST' })
  assert.deepEqual(calls, ['submit'])
})

test('lost acknowledgement triggers lookup, cancellation uses the saved reference, and pending results hide text', async t => {
  const { file, client, calls, view } = await setup(t)
  client.requests.submit = async () => { throw Object.assign(new Error(), { action: 'query' }) }
  view.execution = 'awaiting_approval'
  const waiting = await teamCommand(client, ['send', file, 'case'], () => 'private')
  assert.equal(waiting.execution, 'awaiting_approval')
  assert(!Object.hasOwn(waiting, 'text'))
  assert.equal((await teamCommand(client, ['cancel', file])).status, 'requested')
  view.execution = 'cancelled'
  assert.equal((await teamCommand(client, ['status', file])).execution, 'cancelled')
  const saved = JSON.parse(await readFile(file, 'utf8'))
  assert.deepEqual(calls, [['get', saved], ['cancel', saved], ['get', saved]])
})

test('a missing read grant or invalid action cannot start work', async t => {
  const { file, client, calls } = await setup(t)
  await assert.rejects(teamCommand(client, ['bad', file]), /send, status/)
  client.capabilities.capabilities = []
  await assert.rejects(teamCommand(client, ['send', file, 'case']), /read access/)
  assert.deepEqual(calls, [])
})
