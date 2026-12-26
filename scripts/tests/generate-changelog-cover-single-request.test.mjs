/** Tests the actual CLI and fetch control flow without any network or real AI configuration. */
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const sharp = require('sharp')
const renderer = fileURLToPath(new URL('../generate-changelog-cover.mjs', import.meta.url))
const tag = 'v1.2.3'
const fakePng = await sharp({ create:{width:24,height:24,channels:3,background:'#203045'} }).png().toBuffer()
const fakeGateway = 'https://fixture.invalid/v1/images/generations'

function fixture(scenario, strict=true, options={}) {
  const root=mkdtempSync(join(tmpdir(),'cover-single-request-'))
  const put=(path,content)=>{ const p=join(root,path);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,content) }
  try {
    const cli=join(root,'scripts/generate-changelog-cover.mjs')
    mkdirSync(dirname(cli),{recursive:true});copyFileSync(renderer,cli)
    const brand={id:'desirecore',zhSourceDir:'zh',enSourceDir:'en',coverImageDir:'img',coverImageUrlPrefix:'/img/changelog',coverBrandText:'DesireCore'}
    put('plugins/changelog-editions.json',JSON.stringify({editions:[brand]}))
    put('zh/'+tag+'.md','# DesireCore '+tag+'\n\n**发布日期**: 2026-12-23\n\n## 新功能\n- **示例**：第一条。\n\n## 修复\n- 示例修复。\n')
    put('en/'+tag+'.md','# DesireCore '+tag+'\n\n**Release Date**: 2026-12-23\n\n## New Features\n- **Example**: First item.\n\n## Fixes\n- Synthetic fix.\n')
    put('fixture.png',fakePng)
    const log=join(root,'calls.jsonl')
    put('mock.mjs',`import { readFileSync, appendFileSync } from 'node:fs'
let posts=0
const scenario=process.env.TEST_SCENARIO
const encoded=readFileSync(process.env.TEST_PNG).toString('base64')
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}})
globalThis.fetch=async(input,init={})=>{
  const url=String(input),method=init.method||'GET'
  const body=init.body?JSON.parse(init.body):null
  appendFileSync(process.env.TEST_LOG,JSON.stringify({url,method,redirect:init.redirect||null,format:body?.response_format??null,n:body?.n??null,hasAuth:Boolean(init.headers?.Authorization)})+'\\n')
  if (method==='GET' && url==='https://fixture.invalid/image') return new Response(readFileSync(process.env.TEST_PNG))
  if (method!=='POST' || url!==${JSON.stringify(fakeGateway)}) throw Error('Unexpected network')
  posts++
  if (scenario==='transport') throw Error('sensitive-fixture transport error')
  if (scenario==='format') return json({error:'response_format unsupported sensitive-fixture'},400)
  if (scenario==='old-format') return posts===1?json({error:'response_format unsupported'},400):json({error:'stop'},401)
  if (scenario==='old-503') return posts===1?json({error:'temporary'},503):json({error:'stop'},401)
  if (scenario==='unavailable') return json({error:'sensitive-fixture unavailable'},503)
  if (scenario==='redirect') return new Response(null,{status:307,headers:{Location:'https://fixture.invalid/other'}})
  if (scenario==='malformed') return new Response('not-json sensitive-fixture')
  if (scenario==='missing') return json({data:[]})
  if (scenario==='multi') return json({data:[{b64_json:encoded},{b64_json:encoded}]})
  if (scenario==='api-error') return json({error:{message:'sensitive-fixture'}})
  if (scenario==='image-error') return json({data:[{error:{message:'sensitive-fixture'}}]})
  if (scenario==='bad-image') return json({data:[{b64_json:'bm90IGFuIGltYWdl'}]})
  if (scenario==='url') return json({data:[{url:'https://fixture.invalid/image'}]})
  return json({data:[{b64_json:encoded}]})
}
`)
    const env={PATH:process.env.PATH,NODE_PATH:dirname(dirname(require.resolve('sharp/package.json'))),AI_BASE_URL:'https://fixture.invalid/v1',
      AI_API_KEY:'fixture-only',IMAGE_MODEL:'fixture-image',TEST_SCENARIO:scenario,TEST_LOG:log,TEST_PNG:join(root,'fixture.png')}
    if(strict) env.IMAGE_SINGLE_REQUEST='true'
    if(options.override) env.IMAGE_BG_FILE=join(root,'fixture.png')
    const args=options.capability?['--supports-single-request']:[tag,'--force','--edition',options.edition??'desirecore']
    const result=spawnSync(process.execPath,['--import',join(root,'mock.mjs'),cli,...args],{cwd:root,env,encoding:'utf8',timeout:90000})
    if(result.error) throw result.error
    const calls=existsSync(log)?readFileSync(log,'utf8').trim().split('\n').map(JSON.parse):[]
    const out={result,calls,coverZh:existsSync(join(root,'img',tag+'.png'))?readFileSync(join(root,'img',tag+'.png')):null,
      coverEn:existsSync(join(root,'img',tag+'-en.png'))?readFileSync(join(root,'img',tag+'-en.png')):null,
      en:readFileSync(join(root,'en',tag+'.md'),'utf8')}
    return out
  } finally {rmSync(root,{recursive:true,force:true})}
}
test('only one POST, exact n=1, no POST redirect; two real covers and English alt',async()=>{
  const {result,calls,coverZh,coverEn,en}=fixture('success')
  assert.equal(result.status,0,result.stderr)
  assert.deepEqual(calls,[{url:fakeGateway,method:'POST',redirect:'error',format:'b64_json',n:1,hasAuth:true}])
  for(const cover of [coverZh,coverEn]) {
    const meta=await sharp(cover).metadata()
    assert.equal(meta.width,2848);assert.equal(meta.height,1600);assert.equal(meta.format,'png')
  }
  assert.match(en,/!\[v1\.2\.3 Release Highlights\]\(\/img\/changelog\/v1\.2\.3-en\.png\)/)
  assert.doesNotMatch(result.stdout+result.stderr,/fixture-only|fixture\.invalid/)
})
test('provider image URL requires only one POST plus a credential-free GET',()=>{
  const {result,calls}=fixture('url')
  assert.equal(result.status,0,result.stderr)
  assert.equal(calls.filter(c=>c.method==='POST').length,1)
  assert.deepEqual(calls.filter(c=>c.method==='GET'),[{url:'https://fixture.invalid/image',method:'GET',redirect:null,format:null,n:null,hasAuth:false}])
})
for(const scenario of ['format','unavailable','redirect','malformed','missing','multi','api-error','image-error','bad-image','transport']) {
  test('strict '+scenario+' fails closed after one POST (no retry/cover)',()=>{
    const {result,calls,coverZh,coverEn}=fixture(scenario)
    assert.notEqual(result.status,0)
    assert.equal(calls.length,1)
    assert.equal(calls[0].method,'POST');assert.equal(calls[0].redirect,'error')
    assert.equal(coverZh,null);assert.equal(coverEn,null)
    assert.match(result.stderr,/IMAGE_SINGLE_REQUEST_(?:FAILED|HTTP_[1-5][0-9]{2})/)
    assert.doesNotMatch(result.stdout+result.stderr,/sensitive-fixture|fixture-only|fixture\.invalid/)
  })
}
test('strict mode rejects local background or nonstandard edition without any request',()=>{
  for(const options of [{override:true},{edition:'fake-oem'}]) {
    const {result,calls}=fixture('success',true,options)
    assert.notEqual(result.status,0);assert.deepEqual(calls,[])
    assert.match(result.stderr,/IMAGE_SINGLE_REQUEST_INVALID_MODE/)
  }
})
test('read-only compatibility handshake performs zero requests',()=>{
  const {result,calls}=fixture('success',false,{capability:true})
  assert.equal(result.status,0);assert.equal(result.stdout.trim(),'IMAGE_SINGLE_REQUEST_SUPPORTED_V1');assert.deepEqual(calls,[])
})
test('ordinary image behavior still falls back from unsupported response_format',()=>{
  const {result,calls}=fixture('old-format',false)
  assert.notEqual(result.status,0);assert.equal(calls.length,2)
  assert.deepEqual(calls.map(c=>c.format),['b64_json',null])
})
test('ordinary image behavior still retries transient 503',()=>{
  const {result,calls}=fixture('old-503',false)
  assert.notEqual(result.status,0);assert.equal(calls.length,2)
  assert.deepEqual(calls.map(c=>c.format),['b64_json','b64_json'])
})
