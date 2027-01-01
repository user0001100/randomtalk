import {chatResponse,topicRoutes} from "./topics.js"
import {verifyStep} from "./otp.js"
import {voiceAvailable} from "./relay.js"
export const json=(data,status=200,extra={})=>Response.json(data,{status,headers:{"Cache-Control":"no-store",...extra}})
const deny=(status=403)=>json({error:"Access denied"},status)
export {voiceAvailable}
const ready=env=>Boolean(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET)
export async function readBody(req){
  if(req.headers.get("content-type")?.split(";")[0]!=="application/json")return null
  const reader=req.body?.getReader()
  if(!reader)return null
  let text=""
  const decoder=new TextDecoder()
  try{
    while(true){
      const {value,done}=await reader.read()
      if(done)break
      text+=decoder.decode(value,{stream:true})
      if(text.length>4096){reader.cancel();return null}
    }
    return JSON.parse(text+decoder.decode())
  }catch{return null}
}
export async function verify(req,env){
  const body=await readBody(req)
  if(body?.adult!==true||typeof body.token!=="string"||!body.token||body.token.length>2048)return false
  try{
    const result=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{
      method:"POST",body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:body.token}),
      signal:AbortSignal.timeout(8000)
    })
    if(!result.ok)return false
    const check=await result.json()
    return check.success===true && check.action==="join" && check.hostname===new URL(req.url).hostname
  }catch{return false}
}
export default {async fetch(req,env){
  const {pathname:p,origin}=new URL(req.url)
  const admin=p.startsWith("/api/admin/")
  if(p==="/api/config")return json({key:ready(env)?env.TURNSTILE_SITE_KEY:null,voice:ready(env)&&voiceAvailable(env)})
  if(p==="/sitemap.xml"||p==="/robots.txt"){
    const sitemap=p.endsWith("xml")
    const value=sitemap?'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
      ["/","/text","/privacy","/terms","/guidelines","/guides/","/guides/anonymous-chat-without-registration","/guides/conversation-starters","/guides/anonymous-chat-safety","/guides/text-vs-voice-chat","/guides/hindi-chat-tips",...topicRoutes].map(x=>"<url><loc>"+origin+x+"</loc></url>").join("")+"</urlset>":
      "User-agent: *\nDisallow: /api/\nDisallow: /ws\nSitemap: "+origin+"/sitemap.xml\n"
    return new Response(value,{headers:{"Content-Type":sitemap?"application/xml":"text/plain"}})
  }
  if(p!=="/ws"&&!p.startsWith("/api/")){
    const res=chatResponse(req)||await env.ASSETS.fetch(req)
    const headers=new Headers(res.headers)
    headers.set("Content-Security-Policy","default-src 'self'; script-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; connect-src 'self' "+origin.replace(/^http/,"ws")+" https://challenges.cloudflare.com; style-src 'self'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
    headers.set("Permissions-Policy","camera=(), geolocation=(), microphone=(self)")
    headers.set("X-Content-Type-Options","nosniff")
    headers.set("Referrer-Policy","strict-origin-when-cross-origin")
    headers.set("X-Frame-Options","DENY")
    if(p.startsWith("/admin")){headers.set("Cache-Control","no-store");headers.set("X-Robots-Tag","noindex")}
    return new Response(res.body,{status:res.status,headers})
  }
  const methods={"/ws":"GET","/api/join":"POST","/api/info":"GET","/api/visit":"POST","/api/admin/stats":"GET","/api/admin/settings":"POST"}
  if(methods[p]!==req.method)return deny(404)
  if((p==="/ws"||req.method==="POST")&&req.headers.get("Origin")!==origin)return deny()
  const ip=req.headers.get("CF-Connecting-IP")||"unknown"
  const key="rt-secure:"+(admin?"admin":p)+":"+ip
  if(!(await env.LIMIT.limit({key})).success)return deny(429)
  let verifiedStep=null
  if(admin){
    if(!env.ADMIN_TOKEN||env.ADMIN_TOKEN.length<32)return deny(503)
    const encode=new TextEncoder()
    const a=encode.encode(req.headers.get("Authorization")||""), b=encode.encode("Bearer "+env.ADMIN_TOKEN)
    if(a.length!==b.length||!crypto.subtle.timingSafeEqual(a,b))return deny(401)
    if(env.ADMIN_TOTP_SECRET!==undefined){
      verifiedStep=await verifyStep(env.ADMIN_TOTP_SECRET,req.headers.get("X-Admin-Code")||"")
      if(verifiedStep===null)return deny(401)
    }
  }
  if(p==="/api/join"){
    if(!ready(env))return deny(503)
    if(!await verify(req,env))return deny()
  }
  if(p==="/ws"&&!ready(env))return deny(503)
  // Strip credentials before forwarding to the lobby.
  const headers=new Headers(req.headers)
  headers.delete("Authorization")
  headers.delete("X-Admin-Code")
  headers.delete("X-Verified-Step")
  if(verifiedStep!==null)headers.set("X-Verified-Step",String(verifiedStep))
  headers.set("X-Client-IP",ip)
  // The challenge body has already been consumed. Only forward the join decision.
  let forwarded
  if(p==="/api/join"){
    forwarded=new Request(req.url,{method:"POST",headers:{"X-Client-IP":ip}})
  }else{
    forwarded=new Request(req,{headers})
  }
  return env.CHAT.get(env.CHAT.idFromName("lobby")).fetch(forwarded)
}}
