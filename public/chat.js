const el=id=>document.getElementById(id);let ws;
fetch("/api/visit",{method:"POST"}).catch(()=>{});
function send(data){if(ws?.readyState===1)ws.send(JSON.stringify(data));}
el("find").onclick=()=>{if(!el("age").checked)return alert("Adults only. Confirm your age.");el("messages").replaceChildren();if(ws?.readyState===1)return send({type:"find"});if(ws?.readyState===0)return;ws=new WebSocket(location.origin.replace(/^http/,"ws")+"/ws");ws.onopen=()=>send({type:"find"});ws.onclose=()=>el("status").textContent="Disconnected";ws.onmessage=e=>{const d=JSON.parse(e.data);if(d.type==="status")el("status").textContent=d.text;else{const p=document.createElement("p");p.textContent=(d.type==="sent"?"You: ":"Stranger: ")+d.text;el("messages").append(p);p.scrollIntoView();}};};
el("leave").onclick=()=>{send({type:"leave"});ws?.close();};
el("report").onclick=()=>send({type:"report",reason:"Abusive behavior"});
el("chat").onsubmit=e=>{e.preventDefault();send({type:"message",text:el("message").value});el("message").value="";};
