// Only the configured provider is contacted. Never switch to Cloudflare on
// a Metered configuration or request failure.
function meteredApp(value){
  if(typeof value!=="string")return null
  const app=value.trim().toLowerCase().replace(/\.metered\.live$/,"")
  return /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(app)?app:null
}
export function voiceProvider(env){
  if(env.METERED_TURN_APP!==undefined||env.METERED_TURN_API_KEY!==undefined){
    return meteredApp(env.METERED_TURN_APP)&&typeof env.METERED_TURN_API_KEY==="string"&&env.METERED_TURN_API_KEY.trim()?"metered":null
  }
  return env.TURN_KEY_ID&&env.TURN_KEY_API_TOKEN?"cloudflare":null
}
export const voiceAvailable=env=>Boolean(voiceProvider(env))

function turnOnly(servers){
  return [servers].flat().flatMap(server=>{
    if(!server||typeof server!=="object")return []
    const {urls,username,credential}=server
    const safe=[urls].flat().filter(url=>typeof url==="string"&&/^turns?:[^\s]+$/i.test(url)&&!/:53(?:\?|$)/.test(url))
    return safe.length&&typeof username==="string"&&username&&typeof credential==="string"&&credential
      ?[{urls:safe,username,credential}]:[]
  })
}
export async function relay(env){
  const provider=voiceProvider(env)
  if(!provider)return []
  try{
    let res
    if(provider==="metered"){
      const url=new URL("https://"+meteredApp(env.METERED_TURN_APP)+".metered.live/api/v1/turn/credentials")
      url.searchParams.set("apiKey",env.METERED_TURN_API_KEY.trim())
      res=await fetch(url,{method:"GET",redirect:"error",signal:AbortSignal.timeout(5000)})
    }else{
      const url="https://rtc.live.cloudflare.com/v1/turn/keys/"+encodeURIComponent(env.TURN_KEY_ID)+"/credentials/generate-ice-servers"
      res=await fetch(url,{method:"POST",redirect:"error",headers:{
        Authorization:"Bearer "+env.TURN_KEY_API_TOKEN,"Content-Type":"application/json"
      },body:JSON.stringify({ttl:1800}),signal:AbortSignal.timeout(5000)})
    }
    if(!res.ok)return []
    const data=await res.json()
    return turnOnly(provider==="metered"?(Array.isArray(data)?data:[]):data?.iceServers)
  }catch{return []}
}
