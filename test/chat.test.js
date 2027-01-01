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

test("guest identities are unique, shared only with their matched partner, and stable until reconnect",async()=>{
 const c=lobby(), a=user(c), b=user(c), third=user(c)
 await a.emit("find",{nickname:"Quiet Cedar"})
 const waiting=a.ws.frames.at(-1)
 assert.equal(waiting.identity.name,"Quiet Cedar")
 assert.match(waiting.identity.tag,/^[A-F0-9]{6}$/)
 await b.emit("find",{nickname:"Quiet Cedar"})
 const aMatch=a.ws.frames.at(-1),bMatch=b.ws.frames.at(-1)
 assert.equal(aMatch.text,"Matched!")
 assert.equal(aMatch.partner.name,"Quiet Cedar")
 assert.notEqual(aMatch.identity.tag,aMatch.partner.tag)
 assert.deepEqual(aMatch.identity,bMatch.partner)
 assert.deepEqual(aMatch.partner,bMatch.identity)
 assert.equal(aMatch.room,bMatch.room)
 assert.ok(!("id" in aMatch.partner))
 assert.ok(!("ip" in aMatch.partner))
 await third.emit("find",{nickname:"<img onerror=alert(1)>"})
 assert.notEqual(third.actor.guest.name,"<img onerror=alert(1)>")
 assert.notEqual(third.actor.guest.tag,a.actor.guest.tag)
 assert.notEqual(third.actor.guest.tag,b.actor.guest.tag)
 a.actor.found=0
 await a.emit("find",{nickname:"New identity"})
 assert.equal(a.actor.guest.name,"Quiet Cedar")
})

test("automatic rematch finds the next waiting stranger and rotates generated identity", async()=>{
 const c=lobby(),a=user(c),b=user(c),next=user(c)
 const auto={autoRematch:true,customName:false,nickname:"Sunny Cedar"}
 await a.emit("find",auto)
 await b.emit("find",auto)
 assert.equal(a.actor.peer,b.ws)
 assert.notEqual(a.actor.guest.name,b.actor.guest.name)
 const oldGuest={...a.actor.guest},oldRoom=a.actor.room
 await next.emit("find",auto)
 assert.equal(next.actor.waiting,true)
 await b.emit("leave")
 assert.equal(b.actor.waiting,false)
 assert.equal(b.actor.peer,null)
 assert.equal(a.actor.peer,next.ws)
 assert.equal(next.actor.peer,a.ws)
 assert.notEqual(a.actor.room,oldRoom)
 assert.notEqual(a.actor.guest.name,oldGuest.name)
 assert.notEqual(a.actor.guest.tag,oldGuest.tag)
 const frames=next.ws.frames.length
 await a.emit("message",{room:oldRoom,text:"private previous room"})
 assert.equal(next.ws.frames.length,frames)
 await a.emit("message",{text:"fresh chat"})
 assert.equal(next.ws.frames.at(-1).text,"fresh chat")
})
test("manual Next automatically queues both guests but prevents an immediate repeat",async()=>{
 const c=lobby(),a=user(c),b=user(c),third=user(c)
 const auto={autoRematch:true,customName:false}
 await a.emit("find",auto)
 await b.emit("find",auto)
 a.actor.found=0
 await a.emit("find",auto)
 assert.equal(a.actor.waiting,true)
 assert.equal(b.actor.waiting,true)
 assert.equal(a.actor.peer,null)
 assert.equal(b.actor.peer,null)
 await third.emit("find",auto)
 assert.ok(third.actor.peer===a.ws||third.actor.peer===b.ws)
 const unmatched=third.actor.peer===a.ws?b:a
 assert.equal(unmatched.actor.waiting,true)
 await unmatched.emit("leave")
 assert.equal(unmatched.actor.waiting,false)
})
test("socket close rematches the survivor, but preserves a typed nickname with a new tag",async()=>{
 const c=lobby(),a=user(c),b=user(c),third=user(c)
 await a.emit("find",{autoRematch:true,customName:true,nickname:"Moon Scout"})
 await b.emit("find",{autoRematch:true,customName:false})
 await third.emit("find",{autoRematch:true,customName:false})
 const old={...a.actor.guest}
 c.close(b.ws)
 assert.equal(c.users.has(b.ws),false)
 assert.equal(a.actor.peer,third.ws)
 assert.equal(a.actor.guest.name,"Moon Scout")
 assert.notEqual(a.actor.guest.tag,old.tag)
})
test("voice and non-opted-in chat sessions do not auto-rematch",async()=>{
 const c=lobby(),a=user(c),b=user(c),v=user(c,true),w=user(c,true)
 await a.emit("find")
 await b.emit("find")
 await b.emit("leave")
 assert.equal(a.actor.waiting,false)
 assert.match(a.ws.frames.at(-1).text,/Partner left/)
 await v.emit("find",{autoRematch:true})
 await w.emit("find",{autoRematch:true})
 await w.emit("leave")
 assert.equal(v.actor.waiting,false)
})
test("report and leave stops the reporter while the other guest can rematch",async()=>{
 const c=lobby(),a=user(c),b=user(c),third=user(c)
 const auto={autoRematch:true,customName:false}
 await a.emit("find",auto);await b.emit("find",auto);await third.emit("find",auto)
 await a.emit("report",{reason:"Spam"})
 assert.equal(a.actor.waiting,false)
 assert.equal(a.actor.peer,null)
 assert.equal(b.actor.peer,third.ws)
 assert.equal((await c.reports()).length,1)
})
test("maintenance stops every active auto-matching guest",async()=>{
 const c=lobby(),a=user(c),b=user(c),third=user(c)
 const auto={autoRematch:true,customName:false}
 await a.emit("find",auto);await b.emit("find",auto);await third.emit("find",auto)
 await c.fetch(req("/api/admin/settings",{},{enabled:false,announcement:"Maintenance"}))
 assert.equal(c.users.size,0)
})

test("a fast duplicate Next returns the existing match rather than leaving the UI stuck",async()=>{
 const c=lobby(),a=user(c),b=user(c)
 await a.emit("find",{autoRematch:true})
 await b.emit("find",{autoRematch:true})
 const oldRoom=a.actor.room
 await a.emit("find",{autoRematch:true})
 assert.equal(a.actor.room,oldRoom)
 assert.equal(a.ws.frames.at(-1).text,"Matched!")
 assert.equal(a.ws.frames.at(-1).room,oldRoom)
})


test("conversation topic hub, India pages and icebreaker games are crawlable",async()=>{
 const hub=await gate.fetch(req("/chat"),env)
 assert.equal(hub.status,200)
 assert.match(await hub.text(),/200 topics across ten categories/)
 const india=await gate.fetch(req("/chat/india"),env)
 assert.equal(india.status,200)
 assert.match(await india.text(),/BreadcrumbList/)
 assert.match(await india.text(),/Cricket/)
 const games=await gate.fetch(req("/chat/questions"),env)
 assert.equal(games.status,200)
 const html=await games.text()
 assert.match(html,/Conversation games and icebreaker questions/)
 assert.match(html,/This or that/)
 assert.match(html,/data-copy=/)
 const sitemap=await gate.fetch(req("/sitemap.xml"),env)
 assert.match(await sitemap.text(),/https:\/\/example.org\/chat\/questions/)
})
