let room,joining=false,attempt=0;
const el=id=>document.getElementById(id);let ws,matched=false,typingTimer,enteredChat=false,lastMatchedRoom=null;
fetch("/api/visit",{method:"POST"}).catch(()=>{});
async function info(){try{const d=await (await fetch("/api/info")).json();el("online").textContent=d.online+" connected users";el("notice").textContent=d.settings.announcement||(!d.settings.enabled?"Maintenance mode":"");}catch{}}
info();setInterval(info,30000);
function send(d){if(ws?.readyState===1){ws.send(JSON.stringify({...d,room}));return true;}return false;}
function clearConversation(){
 el("messages").replaceChildren();el("message").value="";el("count").textContent="0 / 1000";
 el("typing").textContent="";clearTimeout(typingTimer);
}
function status(t,detail={}){
 const isMatch=t==="Matched!",searching=/Waiting|Finding|Connecting/.test(t);
 if(isMatch){
   if(detail.room&&detail.room!==lastMatchedRoom)clearConversation();
   lastMatchedRoom=detail.room;enteredChat=true;
 }else{
   if(matched||lastMatchedRoom)clearConversation();
   lastMatchedRoom=null;
   if(!searching)enteredChat=false;
 }
 document.documentElement.classList.toggle("chat-active",isMatch||(enteredChat&&searching));
 document.documentElement.classList.toggle("chat-searching",searching);
 el("status").textContent=t;matched=isMatch;
 window.dispatchEvent(new CustomEvent("matchstatus",{detail:matched}));
 el("send").disabled=!matched;el("message").disabled=!matched;el("emoji").disabled=!matched;
 el("message").placeholder=matched?"Say something…":searching?"Finding a stranger…":"Connect to chat…";
 el("typing").textContent="";window.GuestUI.status(t,detail);
}
status("Not connected");
function find(){send({type:"find",topic:el("topic").value,nickname:window.GuestUI.nickname(),customName:window.GuestUI.customName,autoRematch:true});}
window.voiceSend=d=>send({type:"voice",...d});
el("find").onclick=async()=>{if(joining)return;if(!el("age").checked)return alert("Adults only. Confirm your age.");if(!window.GuestUI.locked&&!window.GuestUI.validate())return;window.GuestUI.lock(true);if(ws?.readyState===1)return find();if(ws?.readyState===0)return;clearConversation();status("Connecting…");
 joining=true
 const current=++attempt
 let socket
 try{socket=await window.openChat("text")}
 catch(error){if(current===attempt){status(error.message);window.GuestUI.lock(false)}return}
 finally{joining=false}
 if(current!==attempt||!el("age").checked){socket.close();window.resetCheck();window.GuestUI.lock(false);return}
 ws=socket
 ws.onopen=()=>{if(ws===socket)find()}
 ws.onclose=()=>{if(ws===socket){ws=null;status("Disconnected");window.GuestUI.lock(false);window.resetCheck()}}
 ws.onerror=()=>status("Connection error");ws.onmessage=e=>{if(ws!==socket)return;const d=JSON.parse(e.data);if(d.type==="status")room=d.room;if(d.type==="status"){status(d.text,d);return;}if(d.type==="voice"){window.dispatchEvent(new CustomEvent("voicesignal",{detail:d}));return;}if(d.type==="slow"){el("typing").textContent="Message not sent. Slow down.";return}if(d.type==="typing"){el("typing").textContent=d.active?"Stranger is typing…":"";clearTimeout(typingTimer);typingTimer=setTimeout(()=>el("typing").textContent="",2500);return;}if(!["sent","message"].includes(d.type))return;const p=document.createElement("p");p.className=d.type==="sent"?"mine":"theirs";p.textContent=d.text;const time=document.createElement("small");time.textContent=new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});p.append(time);el("messages").append(p);el("messages").scrollTop=el("messages").scrollHeight;};};
el("mobileNext").onclick=()=>el("find").click();
if(window.visualViewport){const resize=()=>{const v=window.visualViewport;document.documentElement.style.setProperty("--visible-height",Math.round(v.height)+"px");document.documentElement.style.setProperty("--visible-top",Math.round(v.offsetTop)+"px");document.documentElement.classList.toggle("keyboard-open",window.innerHeight-v.height>120);};window.visualViewport.addEventListener("resize",resize);window.visualViewport.addEventListener("scroll",resize);resize();}
el("leave").onclick=()=>{attempt++;send({type:"leave"});const socket=ws;ws=null;socket?.close();status("Disconnected");window.GuestUI.lock(false);if(socket)window.resetCheck();};
el("block").onclick=()=>{if(matched&&confirm("Block this partner for the current connection?")){send({type:"block"});status("Blocking…");}};
el("report").onclick=()=>{if(!matched)return;const reason=prompt("Reason for reporting (no personal information):","Harassment");if(reason?.trim()){send({type:"report",reason:reason.slice(0,200)});status("Reporting…");}};
el("send").addEventListener("pointerdown",e=>{if(document.activeElement===el("message"))e.preventDefault();});
el("chat").onsubmit=e=>{e.preventDefault();if(matched&&el("message").value.trim()&&send({type:"message",text:el("message").value})){el("message").value="";el("count").textContent="0 / 1000";el("message").focus({preventScroll:true});}};
el("message").oninput=()=>{el("count").textContent=el("message").value.length+" / 1000";if(matched && (!window.lastTyped||Date.now()-window.lastTyped>800)){window.lastTyped=Date.now();send({type:"typing",active:!!el("message").value});}};
el("emoji").onclick=()=>{if(el("message").value.length<=998)el("message").value+="🙂";el("message").oninput();el("message").focus();};
el("clear").onclick=()=>el("messages").replaceChildren();
function theme(dark){document.documentElement.classList.toggle("dark",dark);el("theme").textContent=dark?"Light mode":"Dark mode";}
theme(localStorage.getItem("theme")==="dark");el("theme").onclick=()=>{const dark=!document.documentElement.classList.contains("dark");theme(dark);localStorage.setItem("theme",dark?"dark":"light");};

el("age").onchange=()=>{if(!el("age").checked)el("leave").click()};
window.addEventListener("pagehide",()=>el("leave").click());
