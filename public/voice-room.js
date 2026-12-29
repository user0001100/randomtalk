let room=null,joining=false,attempt=0,ws=null,matched=false,searching=false,retryTimer=null
const el=id=>document.getElementById(id)
function send(d){
  if(ws?.readyState!==1)return false
  ws.send(JSON.stringify({...d,room}))
  return true
}
window.voiceSend=d=>send({type:"voice",...d})
function cancelRetry(){
  if(retryTimer!==null)clearTimeout(retryTimer)
  retryTimer=null
}
function status(text,detail={}){
  const wasMatched=matched
  matched=text==="Matched!"
  searching=/Waiting|Finding|Connecting/.test(text)
  el("status").textContent=text
  if(wasMatched!==matched)window.dispatchEvent(new CustomEvent("matchstatus",{detail:matched}))
  window.dispatchEvent(new CustomEvent("voicepartnerstatus",{detail:{text,detail}}))
}
function find(){
  return send({type:"find",topic:"any",...window.VoiceLobby.identity()})
}
function leave(){
  attempt++
  cancelRetry()
  send({type:"leave"})
  const socket=ws
  ws=null
  room=null
  socket?.close()
  status("Disconnected")
  window.VoiceLobby.lock(false)
  if(socket)window.resetCheck()
}
function maybeRematch(socket){
  if(!el("voiceAutoFind").checked||!el("age").checked||socket!==ws||ws?.readyState!==1)return
  cancelRetry()
  status("Partner left. Finding another…")
  retryTimer=setTimeout(()=>{
    retryTimer=null
    if(socket!==ws||!el("voiceAutoFind").checked||!el("age").checked||matched||ws?.readyState!==1)return
    find()
  },1100)
}
el("find").onclick=async()=>{
  if(searching){leave();return}
  if(joining)return
  if(!el("age").checked)return alert("Confirm age and voice consent first.")
  if(!window.VoiceLobby.locked&&!window.VoiceLobby.validate())return
  window.VoiceLobby.lock(true)
  cancelRetry()
  if(ws?.readyState===1){status("Finding partner…");find();return}
  if(ws?.readyState===0)return
  status("Connecting…")
  joining=true
  const current=++attempt
  let socket
  try{socket=await window.openChat("voice")}
  catch(error){
    if(current===attempt){status(error.message);window.VoiceLobby.lock(false)}
    return
  }finally{joining=false}
  if(current!==attempt||!el("age").checked){
    socket.close()
    window.resetCheck()
    window.VoiceLobby.lock(false)
    return
  }
  ws=socket
  ws.onopen=()=>{if(ws===socket)find()}
  ws.onclose=()=>{
    if(ws!==socket)return
    ws=null
    room=null
    cancelRetry()
    status("Disconnected")
    window.VoiceLobby.lock(false)
    window.resetCheck()
  }
  ws.onerror=()=>{if(ws===socket)socket.close()}
  ws.onmessage=e=>{
    if(ws!==socket)return
    let d
    try{d=JSON.parse(e.data)}catch{return}
    if(d.type==="status"){
      room=d.room||null
      cancelRetry()
      status(d.text,d)
      if(d.text==="Partner left. Press Find to reconnect.")maybeRematch(socket)
      return
    }
    if(d.type==="voice-start"&&matched)el("call").click()
    if(d.type==="voice")window.dispatchEvent(new CustomEvent("voicesignal",{detail:d}))
  }
}
el("leave").onclick=leave
el("block").onclick=()=>{
  if(matched){cancelRetry();send({type:"block"});status("Blocking…")}
}
el("report").onclick=()=>{
  if(!matched)return
  const reason=prompt("Report reason (no personal information):","Harassment")
  if(reason?.trim()){cancelRetry();send({type:"report",reason:reason.slice(0,200)});status("Reporting…")}
}
el("voiceAutoFind").onchange=()=>{
  if(!el("voiceAutoFind").checked&&retryTimer!==null){
    cancelRetry()
    status("Partner left. Press Find to reconnect.")
  }
}
el("age").onchange=()=>{if(!el("age").checked)leave()}
fetch("/api/visit",{method:"POST"}).catch(()=>{})
window.addEventListener("pagehide",leave)
