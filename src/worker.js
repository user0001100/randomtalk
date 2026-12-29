import gate,{json,readBody,voiceAvailable} from "./gate.js"
import {createGuest} from "./identity.js"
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
        for(const ws of this.users.keys())this.close(ws)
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
  send(ws,data){try{ws.send(JSON.stringify(data))}catch{this.close(ws)}}
  status(ws,text){
    const identity=this.users.get(ws)?.guest
    this.send(ws,{type:"status",text,...(identity?{identity}:{})})
  }
  close(ws){
    if(!this.users.has(ws))return
    this.disconnect(ws)
    this.users.delete(ws)
    try{ws.close(1000,"Session ended")}catch{}
  }
  disconnect(ws){
    const a=this.users.get(ws),peer=a.peer
    a.waiting=false
    a.peer=null
    if(peer&&this.users.get(peer)?.peer===ws){
      this.users.get(peer).peer=null
      this.status(peer,"Partner left. Press Find to reconnect.")
    }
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
    if(d.type==="leave")return this.disconnect(ws)
    if(d.type==="find"){
      if(now-a.found<800){this.disconnect(ws);return this.status(ws,"Please wait a second before matching again.")}
      a.found=now
      // A guest can choose a nickname when joining, but it stays fixed for the socket.
      if(!a.guest){
        const usedTags=new Set([...this.users.values()].map(user=>user.guest?.tag).filter(Boolean))
        a.guest=createGuest(d.nickname,usedTags)
      }
      this.disconnect(ws)
      a.topic=topics.includes(d.topic)?d.topic:"any"
      a.waiting=true
      for(const [other,c] of this.users){
        if(other===ws||!c.waiting||a.voice!==c.voice||a.blocked.has(c.id)||c.blocked.has(a.id))continue
        if(a.topic!=="any"&&c.topic!=="any"&&a.topic!==c.topic)continue
        a.peer=other;c.peer=ws
        a.waiting=c.waiting=false
        a.room=c.room=crypto.randomUUID()
        this.send(ws,{type:"status",text:"Matched!",room:a.room,identity:a.guest,partner:c.guest})
        this.send(other,{type:"status",text:"Matched!",room:a.room,identity:c.guest,partner:a.guest})
        if(a.voice)this.send(ws,{type:"voice-start"})
        return
      }
      return this.status(ws,"Waiting for a partner…")
    }
    if(!b||d.room!==a.room)return
    if(d.type==="block"||d.type==="report"){
      a.blocked.add(b.id)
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
