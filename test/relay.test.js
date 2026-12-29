import {test} from "node:test"
import assert from "node:assert/strict"
import {voiceProvider,voiceAvailable,relay} from "../src/relay.js"
import gate from "../src/gate.js"

const metered={METERED_TURN_APP:"randomtalk",METERED_TURN_API_KEY:"provider-secret"}
const cloudflare={TURN_KEY_ID:"id",TURN_KEY_API_TOKEN:"cloudflare-secret"}
const gateConfig={TURNSTILE_SITE_KEY:"site",TURNSTILE_SECRET:"secret"}
const configReq=()=>new Request("https://example.org/api/config")

test("voice is disabled without credentials and with partial or invalid Metered config",async()=>{
  for(const env of [{},{...cloudflare,METERED_TURN_APP:"randomtalk"},{...cloudflare,METERED_TURN_API_KEY:""},{...cloudflare,...metered,METERED_TURN_APP:"https://evil.example"},{...cloudflare,...metered,METERED_TURN_APP:"evil.example"}]){
    assert.equal(voiceAvailable(env),false)
    const config=await (await gate.fetch(configReq(),{...gateConfig,...env})).json()
    assert.equal(config.voice,false)
  }
  assert.equal(voiceProvider(cloudflare),"cloudflare")
  assert.equal(voiceProvider({...cloudflare,...metered}),"metered")
  assert.equal((await (await gate.fetch(configReq(),{...gateConfig,...metered})).json()).voice,true)
})

test("Metered API uses its own app and returns only authenticated TURN URLs",async t=>{
  const call=t.mock.method(globalThis,"fetch",async(url,opts)=>{
    assert.equal(url.origin,"https://randomtalk.metered.live")
    assert.equal(url.pathname,"/api/v1/turn/credentials")
    assert.equal(url.searchParams.get("apiKey"),"provider-secret")
    assert.equal(opts.method,"GET")
    assert.equal(opts.redirect,"error")
    return Response.json([
      {urls:"stun:example.test"},
      {urls:["turn:host:3478","turns:host:443?transport=tcp","turn:host:53","turn:host:53?transport=tcp",null,7,"stun:host"],username:"client",credential:"relay-password",apiKey:"provider-secret"},
      {urls:"turn:host:443",username:"missing-password"},
      null
    ])
  })
  assert.deepEqual(await relay({...cloudflare,...metered,METERED_TURN_APP:"randomtalk.metered.live"}),[
    {urls:["turn:host:3478","turns:host:443?transport=tcp"],username:"client",credential:"relay-password"}
  ])
  assert.equal(call.mock.callCount(),1)
})

test("Metered failure has no Cloudflare fallback or direct STUN",async t=>{
  const call=t.mock.method(globalThis,"fetch",async url=>{
    assert.equal(url.hostname,"randomtalk.metered.live")
    return new Response("quota unavailable",{status:429})
  })
  assert.deepEqual(await relay({...cloudflare,...metered}),[])
  assert.equal(call.mock.callCount(),1)
  assert.deepEqual(await relay({...cloudflare,METERED_TURN_APP:"randomtalk"}),[])
  assert.equal(call.mock.callCount(),1)
})

test("malformed responses and STUN-only responses fail closed",async t=>{
  let data={error:"quota"}
  t.mock.method(globalThis,"fetch",async()=>Response.json(data))
  assert.deepEqual(await relay(metered),[])
  data=[{urls:"stun:host",username:"user",credential:"pass"}]
  assert.deepEqual(await relay(metered),[])
  data=[{urls:"turn:host",username:123,credential:"pass"}]
  assert.deepEqual(await relay(metered),[])
})
