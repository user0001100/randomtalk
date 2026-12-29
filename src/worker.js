import gate,{json,readBody,voiceAvailable} from "./gate.js"
import {createGuest,normalizeNickname} from "./identity.js"
export default gate
async function relay(env){
  if(!voiceAvailable(env))return []
  try{
    const url="https://rtc.live.cloudflare.com/v1/turn/keys/"+encodeURIComponent(env.TURN_KEY_ID)+"/credentials/generate-ice-servers"
    const res=await fetch(url,{method:"POST",headers:{
      Authorization:"Bearer "+env.TURN_KEY_API_TOKEN,"Content-Type":"application/json"
    },body:JSON.stringify({ttl:1800}),signal:AbortSignal.timeout(5000)})
    if(!res.ok)return []
    const {iceServers}=await res.json()
    return [iceServers].flat().flatMap(({urls,username,credential})=>{
      const safe=[urls].flat().filter(url=>/^turns?:/.test(url)&&!url.includes(":53?"))
      return safe.length&&username&&credential?[{urls:safe,username,credential}]:[]
    })
  }catch{return []}
}
const WEEK=7*86400000
const topics=["any","study","music","gaming","technology","casual"]
export class Chat {
  constructor(ctx,env){
    this.db=ctx.storage
    this.env=env
    this.users=new Map()
    this.tickets=new Map()
    // Include reports saved before this upgrade in the expiry schedule.
    if(ctx.blockConcurrencyWhile)ctx.blockConcurrencyWhile(async()=>{
      if(!await this.db.getAlarm() && (await this.db.get("reports"))?.length)
        await this.db.setAlarm(Date.now()+1000)
    })
  }
  async reports(){
    return (await this.db.get("reports")||[]).filter(x=>Date.parse(x.time)>Date.now()-WEEK)
  }
  async alarm(){
    await this.db.transaction(async tx=>{
      const rows=(await tx.get("reports")||[]).filter(x=>Date.parse(x.time)>Date.now()-WEEK)
      await tx.put("reports",rows)
      if(rows.length)await tx.setAlarm(Date.now()+3600000)
    })
  }
  async fetch(req){
    const url=new URL(req.url),p=url.pathname,ip=req.headers.get("X-Client-IP")
    if(p.startsWith("/api/admin/")&&this.env.ADMIN_TOTP_SECRET!==undefined){
      const step=Number(req.headers.get("X-Verified-Step"))
      const fresh=await this.db.transaction(async tx=>{
        if(!Number.isSafeInteger(step)||step<=(await tx.get("adminStep")||0))return false
        await tx.put("adminStep",step)
        return true
      })
      if(!fresh)return json({error:"Use a fresh authenticator code"},401)
    }
    const stored=await this.db.get("settings")
    const settings={enabled:stored?.enabled!==false,announcement:typeof stored?.announcement==="string"?stored.announcement:""}
    if(p==="/api/visit"){
      await this.db.transaction(async tx=>tx.put("visits",(await tx.get("visits")||0)+1))
      return json({ok:true})
    }
    if(p==="/api/info")return json({online:this.users.size,settings})
    if(p==="/api/admin/stats")return json({visits:await this.db.get("visits")||0,online:this.users.size,
      chats:[...this.users.values()].filter(a=>a.peer).length/2,reports:await this.reports(),settings})
    if(p==="/api/admin/settings"){
      const d=await readBody(req)
      if(typeof d?.enabled!=="boolean"||typeof d.announcement!=="string"||d.announcement.length>300)return json({},400)
      await this.db.put("settings",{enabled:d.enabled,announcement:d.announcement})
      if(!d.enabled){
        this.tickets.clear()
        for(const ws of this.users.keys())this.close(ws,false)
      }
      return json({ok:true})
    }
    if(!settings.enabled||this.users.size>=200)return json({},503)
    for(const [id,t] of this.tickets)if(t.until<Date.now())this.tickets.delete(id)
    if(p==="/api/join"){
      if(this.tickets.size>=400)return json({},503)
      const iceServers=await relay(this.env)
      if((await this.db.get("settings"))?.enabled===false)return json({},503)
      const id=crypto.randomUUID()
      this.tickets.set(id,{ip,until:Date.now()+30000})
      setTimeout(()=>this.tickets.delete(id),31000).unref?.()
      return json({ok:true,iceServers},200,{"Set-Cookie":"__Host-rt="+id+"; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=30"})
    }
    if(p!=="/ws"||req.headers.get("Upgrade")?.toLowerCase()!=="websocket")return json({},404)
    const id=req.headers.get("Cookie")?.match(/(?:^|;\s*)__Host-rt=([\da-f-]+)/)?.[1]
    if(!id||this.tickets.get(id)?.ip!==ip)return json({},403)
    this.tickets.delete(id)
    const voice=url.searchParams.get("mode")==="voice"
    if(voice&&!voiceAvailable(this.env))return json({},503)
    if([...this.users.values()].filter(a=>a.ip===ip).length>=4)return json({},429)
    const [client,ws]=Object.values(new WebSocketPair())
    ws.accept()
    this.users.set(ws,{voice,ip,id:crypto.randomUUID(),blocked:new Set(),last:Date.now(),start:0,count:0})
    const timer=setInterval(()=>{
      const a=this.users.get(ws)
      if(!a||Date.now()-a.last>900000){clearInterval(timer);this.close(ws)}
    },60000)
    const leave=()=>{clearInterval(timer);this.close(ws)}
    ws.addEventListener("close",leave)
    ws.addEventListener("error",leave)
    ws.addEventListener("message",e=>this.handle(ws,e.data).catch(leave))
    return new Response(null,{status:101,webSocket:client})
  }
  send(ws,data){try{ws.send(JSON.stringify(data));return true}catch{this.close(ws);return false}}
  status(ws,text){
    const identity=this.users.get(ws)?.guest
    this.send(ws,{type:"status",text,...(identity?{identity}:{})})
  }
  close(ws,resumePartner=true){
    const a=this.users.get(ws)
    if(!a)return
    a.autoRematch=false
    this.disconnect(ws,resumePartner)
    this.users.delete(ws)
    try{ws.close(1000,"Session ended")}catch{}
  }
  disconnect(ws,resumePartner=true){
    const a=this.users.get(ws),peer=a?.peer
    if(!a)return
    a.waiting=false
    a.peer=null
    a.room=null
    const b=this.users.get(peer)
    if(!b||b.peer!==ws)return
    a.lastPeer=b.id
    b.lastPeer=a.id
    b.peer=null
    b.room=null
    if(!resumePartner)return
    if(b.autoRematch&&!b.voice){
      this.enqueue(peer,"Partner left. Finding a new stranger…")
    }else{
      this.status(peer,"Partner left. Press Find to reconnect.")
    }
  }
  assignGuest(a,preview){
    const guests=[...this.users.values()].map(user=>user.guest).filter(Boolean)
    const usedTags=new Set(guests.map(guest=>guest.tag))
    const usedNames=new Set(guests.map(guest=>guest.name.toLowerCase()))
    // A typed nickname remains the guest's choice. Generated names and public
    // tags are fresh on each search and cannot collide with another active guest.
    a.guest=createGuest(a.customName||preview,usedTags,undefined,usedNames,!a.customName)
  }
  enqueue(ws,text="Waiting for a partner…",preview){
    const a=this.users.get(ws)
    if(!a||a.peer)return
    if(!a.voice||!a.guest)this.assignGuest(a,preview)
    a.waiting=true
    a.queuedAt=Date.now()
    this.status(ws,text)
    if(!this.users.has(ws)||!a.waiting)return
    this.matchWaiting(ws)
  }
  matchWaiting(ws){
    const a=this.users.get(ws)
    if(!a?.waiting||a.peer)return
    // Prefer the longest-waiting compatible partner, never the person just skipped.
    const candidates=[...this.users].filter(([other,c])=>other!==ws&&c.waiting&&!c.peer&&a.voice===c.voice&&
      !a.blocked.has(c.id)&&!c.blocked.has(a.id)&&a.lastPeer!==c.id&&c.lastPeer!==a.id&&
      (a.topic==="any"||c.topic==="any"||a.topic===c.topic))
      .sort((x,y)=>(x[1].queuedAt||0)-(y[1].queuedAt||0))
    const entry=candidates[0]
    if(!entry)return
    const [other,c]=entry
    a.peer=other;c.peer=ws
    a.waiting=c.waiting=false
    const room=crypto.randomUUID()
    a.room=c.room=room
    // If a socket fails while delivering a match, disconnect() may have already
    // queued its partner; never deliver a stale match after that transition.
    if(!this.send(ws,{type:"status",text:"Matched!",room,identity:a.guest,partner:c.guest}))return
    if(this.users.get(ws)?.room!==room||this.users.get(other)?.room!==room)return
    if(!this.send(other,{type:"status",text:"Matched!",room,identity:c.guest,partner:a.guest}))return
    if(a.voice&&this.users.get(ws)?.room===room)this.send(ws,{type:"voice-start"})
  }
  async handle(ws,raw){
    const a=this.users.get(ws),now=Date.now()
    if(!a)return
    if(typeof raw!=="string"||raw.length>24000)return this.close(ws)
    if(now-a.start>=10000){a.count=0;a.start=now}
    if(++a.count>120)return this.close(ws)
    let d
    try{d=JSON.parse(raw)}catch{return}
    if(!d||typeof d!=="object")return
    a.last=now
    const peer=a.peer,b=this.users.get(peer)
    if(d.type==="leave"){
      a.autoRematch=false
      return this.disconnect(ws)
    }
    if(d.type==="find"){
      if(now-a.found<800){
        if(b?.peer===ws&&a.room)return this.send(ws,{type:"status",text:"Matched!",room:a.room,identity:a.guest,partner:b.guest})
        if(a.waiting)return this.status(ws,"Waiting for a partner…")
        return this.status(ws,"Please wait a second before matching again.")
      }
      a.found=now
      const first=!a.guest
      if(first)a.customName=d.customName===false?null:normalizeNickname(d.nickname)
      a.autoRematch=!a.voice&&d.autoRematch===true
      this.disconnect(ws)
      a.topic=topics.includes(d.topic)?d.topic:"any"
      return this.enqueue(ws,"Waiting for a partner…",first?d.nickname:undefined)
    }
    if(!b||d.room!==a.room)return
    if(d.type==="block"||d.type==="report"){
      a.blocked.add(b.id)
      a.autoRematch=false
      this.status(ws,d.type==="report"?"Sending report…":"Blocked for this connection.")
      this.disconnect(ws)
      if(d.type==="block")return
      const reason=typeof d.reason==="string"?d.reason.slice(0,200):"Abuse"
      await this.db.transaction(async tx=>{
        const list=await tx.get("reports")||[]
        list.unshift({time:new Date(now).toISOString(),session:b.id,reason})
        await tx.put("reports",list.slice(0,100))
      })
      if(!await this.db.getAlarm())await this.db.setAlarm(now+3600000)
      if(this.users.has(ws)&&!a.peer&&!a.waiting)this.status(ws,"Reported and disconnected.")
      return
    }
    if(d.type==="voice"&&voiceAvailable(this.env)){
      if(!["offer","answer","ice","end"].includes(d.action))return
      if(d.action==="offer"){if(now-a.offer<10000)return;a.offer=now}
      return this.send(peer,{type:"voice",action:d.action,data:d.data})
    }
    if(a.voice)return
    if(d.type==="typing"&&!(now-a.typed<750)){
      a.typed=now;this.send(peer,{type:"typing",active:d.active===true})
    }
    if(d.type==="message"&&typeof d.text==="string"&&d.text.trim()&&d.text.length<=1000){
      if(now-a.sent<350)return this.send(ws,{type:"slow"})
      a.sent=now
      this.send(peer,{type:"message",text:d.text})
      this.send(ws,{type:"sent",text:d.text})
    }
  }
}
