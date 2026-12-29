// One challenge per connection. No token in a URL or local storage.
(()=>{
  const find=document.querySelector("#find"),area=document.createElement("div")
  find.before(area)
  find.disabled=true
  area.textContent="Checking availability…"
  let token="",widget
  const voicePage=document.querySelector(".voice-room")
  window.openChat=async(mode)=>{
    if(!token)throw Error("Complete the security check first.")
    const value=token
    token=""
    try{
      const r=await fetch("/api/join",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({token:value,adult:document.querySelector("#age").checked})})
      if(!r.ok)throw Error(r.status===429?"Too many attempts. Wait a minute.":"Chat unavailable. Please retry later.")
      const data=await r.json()
      window.relay=data.iceServers
      if(mode==="voice"&&!window.relay?.length)throw Error("Voice relay unavailable. Try again later.")
      area.hidden=true
      return new WebSocket(location.origin.replace(/^http/,"ws")+"/ws?mode="+mode)
    }catch(e){window.resetCheck();throw e}
  }
  window.resetCheck=()=>{
    area.hidden=false
    token=""
    find.disabled=true
    if(widget!==undefined)window.turnstile.reset(widget)
  }
  fetch("/api/config").then(r=>r.json()).then(({key,voice})=>{
    window.hasVoice=voice
    if(!voice){
      const bar=document.querySelector(".voicebar")
      if(bar)bar.hidden=true
      if(voicePage){area.textContent="Voice matching is offline. Try text chat.";return}
    }else if(voicePage)document.querySelector(".voice-card h1+p").textContent="Only audio. Both partners must agree."
    if(!key){area.textContent="Chat is offline until setup is complete.";return}
    const script=document.createElement("script")
    script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
    script.onerror=()=>area.textContent="Security check unavailable. Reload to retry."
    script.onload=()=>{
      area.replaceChildren()
      widget=window.turnstile.render(area,{sitekey:key,action:"join",size:"compact",
        callback:value=>{token=value;find.disabled=false},
        "expired-callback":()=>{token="";if(!area.hidden)find.disabled=true},
        "error-callback":()=>{token="";if(!area.hidden)find.disabled=true;return true}})
    }
    document.head.append(script)
  }).catch(()=>area.textContent="Chat unavailable. Please reload.")
})()
