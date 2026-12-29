let room,joining=false,attempt=0;
const el=id=>document.getElementById(id);let ws,matched=false;function send(d){if(ws?.readyState===1){ws.send(JSON.stringify({...d,room}));return true;}return false;}window.voiceSend=d=>send({type:"voice",...d});function status(t,detail={}){matched=t==="Matched!";el("status").textContent=t;window.dispatchEvent(new CustomEvent("matchstatus",{detail:matched}));window.dispatchEvent(new CustomEvent("voicepartnerstatus",{detail:{text:t,detail}}));}function find(){send({type:"find",topic:"any"});}el("find").onclick=async()=>{if(joining)return;if(!el("age").checked)return alert("Confirm age and voice consent first.");if(ws?.readyState===1){status("Finding partner…");return find();}if(ws?.readyState===0)return;status("Connecting…");
 joining=true
 const current=++attempt
 let socket
 try{socket=await window.openChat("voice")}
 catch(error){if(current===attempt)status(error.message);return}
 finally{joining=false}
 if(current!==attempt||!el("age").checked){socket.close();window.resetCheck();return}
 ws=socket
 ws.onopen=()=>{if(ws===socket)find()}
 ws.onclose=()=>{if(ws===socket){ws=null;status("Disconnected");window.resetCheck()}}
 ws.onerror=()=>status("Connection failed");ws.onmessage=e=>{if(ws!==socket)return;const d=JSON.parse(e.data);if(d.type==="status")room=d.room;if(d.type==="status")status(d.text,d);if(d.type==="voice-start"&&matched)el("call").click();if(d.type==="voice")window.dispatchEvent(new CustomEvent("voicesignal",{detail:d}));};};el("leave").onclick=()=>{attempt++;ws?.close();status("Disconnected");};el("block").onclick=()=>{if(matched){send({type:"block"});status("Blocking…");}};el("report").onclick=()=>{if(matched){const reason=prompt("Report reason (no personal information):","Harassment");if(reason?.trim()){send({type:"report",reason:reason.slice(0,200)});status("Reporting…");}}};el("age").onchange=()=>{if(!el("age").checked)el("leave").click();};fetch("/api/visit",{method:"POST"}).catch(()=>{});
window.addEventListener("pagehide",()=>el("leave").click());
