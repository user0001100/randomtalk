const json=(data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
export default {async fetch(req,env){
 const u=new URL(req.url);
 const admin=u.pathname.startsWith("/api/admin/");
 if(admin && (!env.ADMIN_TOKEN || req.headers.get("Authorization")!=="Bearer "+env.ADMIN_TOKEN)) return json({error:"Unauthorized"},401);
 if(u.pathname==="/ws" && req.headers.get("Origin")!==u.origin) return json({error:"Origin rejected"},403);
 if(admin || u.pathname==="/ws" || u.pathname==="/api/visit" || u.pathname==="/api/info"){
 return env.CHAT.get(env.CHAT.idFromName("lobby")).fetch(req);
 }
 return env.ASSETS.fetch(req);
}};
export class Chat {
 constructor(ctx){this.ctx=ctx;this.users=new Map();this.visits=0;this.reports=[];this.settings={enabled:true,announcement:""};}
 send(ws,data){try{ws.send(JSON.stringify(data));}catch{}}
 disconnect(ws){const a=this.users.get(ws);if(!a)return;const peer=a.peer;a.peer=null;if(peer&&this.users.has(peer)){this.users.get(peer).peer=null;this.send(peer,{type:"voice",action:"end"});this.send(peer,{type:"typing",active:false});this.send(peer,{type:"status",text:"Partner left. Press Find to reconnect."});}}
 async fetch(req){
 const path=new URL(req.url).pathname;
 if(path==="/api/visit" && req.method==="POST"){await this.ctx.storage.transaction(async tx=>{await tx.put("visits",(await tx.get("visits")||0)+1)});return json({ok:true});}
 if(path==="/api/info")return json({online:this.users.size,settings:await this.ctx.storage.get("settings")||this.settings});
 if(path==="/api/admin/stats")return json({visits:await this.ctx.storage.get("visits")||0,online:this.users.size,chats:[...this.users.values()].filter(x=>x.peer).length/2,reports:await this.ctx.storage.get("reports")||[],settings:await this.ctx.storage.get("settings")||this.settings});
 if(path==="/api/admin/settings" && req.method==="POST"){const d=await req.json();if(typeof d.enabled!=="boolean"||typeof d.announcement!=="string"||d.announcement.length>300)return json({error:"Invalid settings"},400);await this.ctx.storage.put("settings",d);return json({ok:true});}
 if(path!=="/ws"||req.headers.get("Upgrade")?.toLowerCase()!=="websocket")return json({error:"Not found"},404);
 if((await this.ctx.storage.get("settings"))?.enabled===false)return json({error:"Maintenance"},503);
 if(this.users.size>=200)return json({error:"Capacity"},503);
 const pair=new WebSocketPair(),client=pair[0],ws=pair[1];ws.accept();this.users.set(ws,{peer:null,waiting:false,last:0,typingLast:0,blocked:new Set(),mode:new URL(req.url).searchParams.get("mode")==="voice"?"voice":"text",topic:"any",id:crypto.randomUUID()});
 this.send(ws,{type:"status",text:"Connected. Press Find."});
 ws.addEventListener("message",async e=>{
 const a=this.users.get(ws);if(!a||typeof e.data!=="string"||e.data.length>24000)return;
 
 let d;try{d=JSON.parse(e.data)}catch{return}if(!d||typeof d!=="object")return;
 if(d.type==="voice"){if(!a.peer||!["offer","answer","ice","end"].includes(d.action))return;const now=Date.now();if(!a.voiceWindow||now-a.voiceWindow>10000){a.voiceWindow=now;a.voiceCount=0;}if(++a.voiceCount>100)return;this.send(a.peer,{type:"voice",action:d.action,data:d.data});return;}
 if(d.type==="typing"){if(Date.now()-a.typingLast<700)return;a.typingLast=Date.now();if(a.peer)this.send(a.peer,{type:"typing",active:!!d.active});return;}
 if(Date.now()-a.last<500)return;a.last=Date.now();
 if(d.type==="find"){if((await this.ctx.storage.get("settings"))?.enabled===false){this.send(ws,{type:"status",text:"Maintenance mode"});return;}this.disconnect(ws);a.topic=["any","study","gaming","technology","music","casual"].includes(d.topic)?d.topic:"any";a.waiting=true;for(const [p,b] of this.users){if(p!==ws&&a.mode===b.mode&&b.waiting&&!b.peer&&!a.blocked.has(b.id)&&!b.blocked.has(a.id)&&(a.topic==="any"||b.topic==="any"||a.topic===b.topic)){a.peer=p;b.peer=ws;a.waiting=b.waiting=false;this.send(ws,{type:"status",text:"Matched!"});this.send(p,{type:"status",text:"Matched!"});if(a.mode==="voice")this.send(ws,{type:"voice-start"});return;}}this.send(ws,{type:"status",text:"Waiting for a partner…"});}
 if(d.type==="block"&&a.peer){const b=this.users.get(a.peer);if(b)a.blocked.add(b.id);a.waiting=false;this.disconnect(ws);this.send(ws,{type:"status",text:"Partner blocked for this connection."});}
 if(d.type==="leave"){a.waiting=false;this.disconnect(ws);}
 if(d.type==="message"&&a.mode==="text"&&a.peer&&typeof d.text==="string"&&d.text.trim()&&d.text.length<=1000){this.send(a.peer,{type:"message",text:d.text});this.send(ws,{type:"sent",text:d.text});}
 if(d.type==="report"&&a.peer){const peer=this.users.get(a.peer);if(peer)a.blocked.add(peer.id);await this.ctx.storage.transaction(async tx=>{const list=await tx.get("reports")||[];list.unshift({time:new Date().toISOString(),session:peer?.id,reason:String(d.reason||"Abuse").slice(0,200)});await tx.put("reports",list.slice(0,100));});a.waiting=false;this.disconnect(ws);this.send(ws,{type:"status",text:"Reported and disconnected."});}
 });
 const close=()=>{this.disconnect(ws);this.users.delete(ws)};ws.addEventListener("close",close);ws.addEventListener("error",close);
 return new Response(null,{status:101,webSocket:client});
 }
}
