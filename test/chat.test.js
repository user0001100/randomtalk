import {test} from "node:test"
import assert from "node:assert/strict"
import gate,{Chat} from "../src/worker.js"
import {verify} from "../src/gate.js"
const origin="https://example.org"
const req=(path,headers={},body)=>new Request(origin+path,{
  headers:{Origin:origin,"Content-Type":"application/json","X-Client-IP":"example",...headers},
  method:body?"POST":"GET",body:body&&JSON.stringify(body)
})
const env={LIMIT:{limit:async()=>({success:true})}}
function lobby(){
  const data=new Map()
  const db={get:k=>data.get(k),put:(k,v)=>data.set(k,v),transaction:f=>f(db),getAlarm:()=>null,setAlarm:()=>{}}
  return new Chat({storage:db},{})
}
function user(chat,voice=false){
  const ws={frames:[],send(s){this.frames.push(JSON.parse(s))},close(){}}
  const actor={id:crypto.randomUUID(),blocked:new Set(),start:0,voice,count:0}
  chat.users.set(ws,actor)
  return {ws,actor,emit:(type,params={})=>chat.handle(ws,JSON.stringify({type,room:actor.room,...params}))}
}
test("missing keys disable joining and admin",async()=>{
 assert.equal((await gate.fetch(req("/api/join",{},{}),env)).status,503)
 assert.equal((await gate.fetch(req("/api/admin/stats"),env)).status,503)
 assert.equal((await gate.fetch(req("/api/admin/stats"),{...env,ADMIN_TOKEN:"a".repeat(40)})).status,401)
})
test("origin, method and request budgets",async()=>{
 assert.equal((await gate.fetch(req("/ws",{Origin:"https://other.example"}),env)).status,403)
 assert.equal((await gate.fetch(req("/api/join"),env)).status,404)
 assert.equal((await gate.fetch(req("/api/info"),{LIMIT:{limit:()=>({success:false})}})).status,429)
})
test("challenge requires adult confirmation, action and current host",async t=>{
 const response={success:true,hostname:"other.example",action:"join"}
 t.mock.method(globalThis,"fetch",async()=>Response.json(response))
 const check=(adult=true)=>verify(req("/api/join",{},{adult,token:"test"}),{TURNSTILE_SECRET:"test"})
 assert.equal(await check(),false)
 response.hostname="example.org"
 assert.equal(await check(false),false)
 assert.equal(await check(),true)
 response.action="other"
 assert.equal(await check(),false)
})
test("websocket needs a valid unused ticket from same network",async()=>{
 const c=lobby()
 const res=await c.fetch(req("/api/join",{},{}))
 const cookie=res.headers.get("set-cookie").split(";")[0]
 const headers={Upgrade:"websocket",Cookie:cookie}
 assert.equal((await c.fetch(req("/ws",{...headers,"X-Client-IP":"other"}))).status,403)
 c.tickets.values().next().value.until=0
 assert.equal((await c.fetch(req("/ws",headers))).status,403)
 const ticket=await c.fetch(req("/api/join",{},{}))
 headers.Cookie=ticket.headers.get("set-cookie").split(";")[0]
 assert.equal((await c.fetch(req("/ws?mode=voice",headers))).status,503)
 assert.equal((await c.fetch(req("/ws",headers))).status,403)
})
test("separate queues, safe message routing and blocks",async()=>{
 const c=lobby(),a=user(c),b=user(c),v=user(c,true)
 await a.emit("find");await v.emit("find");await b.emit("find")
 assert.equal(a.actor.peer,b.ws);assert.equal(v.actor.waiting,true)
 await a.emit("message",{text:"old",room:"stale"})
 assert.equal(b.ws.frames.at(-1).type,"status")
 await a.emit("message",{text:"hello"})
 assert.equal(b.ws.frames.at(-1).text,"hello")
 await a.emit("block");a.actor.found=b.actor.found=0
 await a.emit("find");await b.emit("find")
 assert.equal(a.actor.peer,null)
})
test("report disconnects immediately, no transcript, expires",async()=>{
 const c=lobby(),a=user(c),b=user(c)
 await a.emit("find");await b.emit("find")
 await a.emit("message",{text:"private"})
 await a.emit("report",{reason:"Spam"})
 assert.equal(a.actor.peer,null)
 const rows=await c.reports()
 assert.equal(rows.length,1);assert.ok(!JSON.stringify(rows).includes("private"))
 rows[0].time="2000-01-01";await c.alarm()
 assert.deepEqual(await c.db.get("reports"),[])
})
test("static headers and no framing",async()=>{
 const r=await gate.fetch(req("/"),{ASSETS:{fetch:()=>new Response("ok")}})
 assert.match(r.headers.get("Content-Security-Policy"),/frame-ancestors 'none'/)
 assert.equal(r.headers.get("X-Content-Type-Options"),"nosniff")
})
test("maintenance closes connections and filters extra settings",async()=>{
 const c=lobby();user(c)
 await c.fetch(req("/api/admin/settings",{},{enabled:false,announcement:"Away",other:"private"}))
 assert.equal(c.users.size,0)
 assert.deepEqual(await c.db.get("settings"),{enabled:false,announcement:"Away"})
 assert.equal((await c.fetch(req("/api/join",{},{}))).status,503)
})
test("only temporary relay credentials returned on optional voice setup",async t=>{
 const c=lobby()
 c.env={TURN_KEY_ID:"test",TURN_KEY_API_TOKEN:"permanent-secret"}
 t.mock.method(globalThis,"fetch",async()=>Response.json({iceServers:[
   {urls:["stun:host","turns:host"],username:"short",credential:"temporary"}]}))
 const r=await c.fetch(req("/api/join",{},{}))
 assert.match(r.headers.get("set-cookie"),/HttpOnly; Secure; SameSite=Strict/)
 assert.deepEqual(await r.json(),{ok:true,iceServers:[{urls:["turns:host"],username:"short",credential:"temporary"}]})
})
test("separate site uses its own sitemap and origin",async()=>{
 const r=await gate.fetch(req("/sitemap.xml"),env)
 assert.match(r.headers.get("content-type"),/xml/)
 assert.match(await r.text(),/<loc>https:\/\/example.org\/text<\/loc>/)
})
test("voice queue cannot transmit chat messages",async()=>{
 const c=lobby(),a=user(c,true),b=user(c,true)
 await a.emit("find");await b.emit("find")
 assert.equal(a.actor.peer,b.ws)
 const count=b.ws.frames.length
 await a.emit("message",{text:"ignored"})
 assert.equal(b.ws.frames.length,count)
})
import {verifyStep} from "../src/otp.js"
import {timingSafeEqual} from "node:crypto"
test("optional admin OTP matches RFC 6238, rejects invalid and reused codes",async t=>{
 Object.defineProperty(crypto.subtle,"timingSafeEqual",{configurable:true,value:timingSafeEqual})
 t.after(()=>delete crypto.subtle.timingSafeEqual)
 const seed="GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"
 assert.equal(await verifyStep(seed,"287082",59000),1)
 assert.equal(await verifyStep(seed,"000000",59000),null)
 const c=lobby()
 c.env.ADMIN_TOTP_SECRET=seed
 const request=req("/api/admin/stats",{"X-Verified-Step":"1"})
 assert.equal((await c.fetch(request)).status,200)
 assert.equal((await c.fetch(request)).status,401)
 const valid="x".repeat(40)
 const cfg={...env,ADMIN_TOKEN:valid,ADMIN_TOTP_SECRET:seed}
 assert.equal((await gate.fetch(req("/api/admin/stats",{Authorization:"Bearer "+valid,"X-Verified-Step":"100"}),cfg)).status,401)
})
test("existing settings retained without exposing unexpected data",async()=>{
 const c=lobby()
 await c.db.put("settings",{enabled:true,announcement:"Hello",extra:"filtered"})
 const info=await (await c.fetch(req("/api/info"))).json()
 assert.deepEqual(info.settings,{enabled:true,announcement:"Hello"})
})
test("verified join forwards no challenge secrets and issues one socket ticket",async t=>{
 const c=lobby()
 const cfg={...env,TURNSTILE_SECRET:"secret",TURNSTILE_SITE_KEY:"sitekey",CHAT:{
   idFromName:name=>name,
   get:name=>({fetch:request=>{
     assert.equal(name,"lobby")
     assert.equal(request.body,null)
     assert.equal(request.headers.get("Authorization"),null)
     return c.fetch(request)
   }})
 }}
 t.mock.method(globalThis,"fetch",async()=>Response.json({success:true,action:"join",hostname:"example.org"}))
 const r=await gate.fetch(req("/api/join",{"CF-Connecting-IP":"example"},{token:"valid",adult:true}),cfg)
 assert.equal(r.status,200)
 assert.equal(c.tickets.size,1)
 assert.equal([...c.tickets.values()][0].ip,"example")
})
