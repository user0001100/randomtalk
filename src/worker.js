const json=(data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
export default {async fetch(req,env){
 const u=new URL(req.url);
 const admin=u.pathname.startsWith("/api/admin/");
 if(admin && (!env.ADMIN_TOKEN || req.headers.get("Authorization")!=="Bearer "+env.ADMIN_TOKEN)) return json({error:"Unauthorized"},401);
 if(u.pathname==="/ws" && req.headers.get("Origin")!==u.origin) return json({error:"Origin rejected"},403);
 if(admin || u.pathname==="/ws" || u.pathname==="/api/visit"){
 return env.CHAT.get(env.CHAT.idFromName("lobby")).fetch(req);
 }
 return env.ASSETS.fetch(req);
}};
export class Chat {
 constructor(ctx){this.ctx=ctx;this.users=new Map();this.visits=0;this.reports=[];this.settings={enabled:true,announcement:""};}
 send(ws,data){try{ws.send(JSON.stringify(data));}catch{}}
 disconnect(ws){const a=this.users.get(ws);if(!a)return;const peer=a.peer;a.peer=null;if(peer&&this.users.has(peer)){this.users.get(peer).peer=null;this.send(peer,{type:"status",text:"Partner left. Press Find to reconnect."});}}
 async fetch(req){
 const path=new URL(req.url).pathname;
 if(path==="/api/visit" && req.method==="POST"){await this.ctx.storage.transaction(async tx=>{await tx.put("visits",(await tx.get("visits")||0)+1)});return json({ok:true});}
 if(path==="/api/admin/stats")return json({visits:await this.ctx.storage.get("visits")||0,online:this.users.size,chats:[...this.users.values()].filter(x=>x.peer).length/2,reports:await this.ctx.storage.get("reports")||[],settings:await this.ctx.storage.get("settings")||this.settings});
 if(path==="/api/admin/settings" && req.method==="POST"){const d=await req.json();if(typeof d.enabled!=="boolean"||typeof d.announcement!=="string"||d.announcement.length>300)return json({error:"Invalid settings"},400);await this.ctx.storage.put("settings",d);return json({ok:true});}
 if(path!=="/ws"||req.headers.get("Upgrade")?.toLowerCase()!=="websocket")return json({error:"Not found"},404);
 if((await this.ctx.storage.get("settings"))?.enabled===false)return json({error:"Maintenance"},503);
 if(this.users.size>=200)return json({error:"Capacity"},503);
 const pair=new WebSocketPair(),client=pair[0],ws=pair[1];ws.accept();this.users.set(ws,{peer:null,waiting:false,last:0,id:crypto.randomUUID()});
 this.send(ws,{type:"status",text:"Connected. Press Find."});
 ws.addEventListener("message",async e=>{
 const a=this.users.get(ws);if(!a||typeof e.data!=="string"||e.data.length>3000)return;
 if(Date.now()-a.last<500)return;a.last=Date.now();
 let d;try{d=JSON.parse(e.data)}catch{return}if(!d||typeof d!=="object")return;
 if(d.type==="find"){this.disconnect(ws);a.waiting=true;for(const [p,b] of this.users){if(p!==ws&&b.waiting&&!b.peer){a.peer=p;b.peer=ws;a.waiting=b.waiting=false;this.send(ws,{type:"status",text:"Matched!"});this.send(p,{type:"status",text:"Matched!"});return;}}this.send(ws,{type:"status",text:"Waiting for a partner…"});}
 if(d.type==="leave"){a.waiting=false;this.disconnect(ws);}
 if(d.type==="message"&&a.peer&&typeof d.text==="string"&&d.text.trim()&&d.text.length<=1000){this.send(a.peer,{type:"message",text:d.text});this.send(ws,{type:"sent",text:d.text});}
 if(d.type==="report"&&a.peer){const peer=this.users.get(a.peer);await this.ctx.storage.transaction(async tx=>{const list=await tx.get("reports")||[];list.unshift({time:new Date().toISOString(),session:peer?.id,reason:String(d.reason||"Abuse").slice(0,200)});await tx.put("reports",list.slice(0,100));});a.waiting=false;this.disconnect(ws);this.send(ws,{type:"status",text:"Reported and disconnected."});}
 });
 const close=()=>{this.disconnect(ws);this.users.delete(ws)};ws.addEventListener("close",close);ws.addEventListener("error",close);
 return new Response(null,{status:101,webSocket:client});
 }
}
