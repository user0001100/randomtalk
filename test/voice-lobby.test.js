import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const lobbyCode=readFileSync(new URL('../public/voice-lobby.js',import.meta.url),'utf8')
const roomCode=readFileSync(new URL('../public/voice-room.js',import.meta.url),'utf8')
const html=readFileSync(new URL('../public/voice.html',import.meta.url),'utf8')
class Element {
 constructor(){this.value='';this.textContent='';this.checked=false;this.disabled=false;this.listeners=new Map();this.dataset={};this.attributes={};this.classList={add(){},remove(){}}}
 addEventListener(type,handler){this.listeners.set(type,handler)}
 setAttribute(key,value){this.attributes[key]=value}
 setCustomValidity(message){this.invalid=message}
 reportValidity(){}
 focus(){}
 click(){return this.onclick?.()??this.listeners.get('click')?.()}
 change(){this.onchange?.()}
 input(value){this.value=value;this.listeners.get('input')?.()}
}
function setup(){
 const nodes=Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(([,id])=>[id,new Element()]))
 const main=new Element(),sockets=[],timers=new Map(),events=new Map()
 let nextTimer=0,alerts=0,resetCount=0
 const window={
  addEventListener(type,handler){const group=events.get(type)||[];group.push(handler);events.set(type,group)},
  dispatchEvent(event){for(const handler of events.get(event.type)||[])handler(event)},
  async openChat(mode){
   assert.equal(mode,'voice')
   const socket={readyState:1,requests:[],send(raw){this.requests.push(JSON.parse(raw))},close(){this.readyState=3;this.onclose?.()},emit(data){this.onmessage({data:JSON.stringify(data)})}}
   sockets.push(socket)
   return socket
  },
  resetCheck(){resetCount++}
 }
 const context=vm.createContext({window,document:{getElementById:id=>nodes[id],querySelector:()=>main},fetch:async()=>({}),alert:()=>alerts++,prompt:()=>null,CustomEvent:class{constructor(type,init){this.type=type;this.detail=init.detail}},setTimeout:callback=>{timers.set(++nextTimer,callback);return nextTimer},clearTimeout:id=>timers.delete(id)})
 vm.runInContext(lobbyCode,context)
 vm.runInContext(roomCode,context)
 const flush=()=>{for(const [id,fn] of [...timers]){timers.delete(id);fn()}}
 const join=async()=>{nodes.age.checked=true;await nodes.find.click();const socket=sockets.at(-1);socket.onopen();return socket}
 const match=(socket)=>socket.emit({type:'status',text:'Matched!',room:'room-1',identity:{name:'Moon Scout',tag:'A1B2C3'},partner:{name:'Cozy Panda',tag:'B2C3D4'}})
 const disconnected=socket=>socket.emit({type:'status',text:'Partner left. Press Find to reconnect.'})
 return {nodes,main,window,sockets,timers,flush,join,match,disconnected,alerts:()=>alerts,resetCount:()=>resetCount}
}
test('voice lobby starts with a generated nickname, accepts a valid custom name, and requires adult consent',async()=>{
 const {nodes,sockets,join,match,alerts}=setup()
 assert.match(nodes.voiceNickname.value,/^\p{L}+ \p{L}+$/u)
 const previous=nodes.voiceNickname.value
 nodes.voiceShuffle.click()
 assert.notEqual(nodes.voiceNickname.value,previous)
 await nodes.find.click()
 assert.equal(alerts(),1)
 assert.equal(sockets.length,0)
 nodes.age.checked=true
 nodes.voiceNickname.input('<script>')
 await nodes.find.click()
 assert.equal(sockets.length,0)
 assert.ok(nodes.voiceNickname.invalid)
 nodes.voiceNickname.input('Moon Scout')
 const socket=await join()
 assert.deepEqual(socket.requests[0],{type:'find',topic:'any',nickname:'Moon Scout',customName:true,room:null})
 assert.equal(nodes.voiceNickname.disabled,true)
 assert.equal(nodes.voiceFindLabel.textContent,'Cancel search')
 match(socket)
 assert.equal(nodes.voiceGreeting.textContent,'Hey, Moon Scout!')
 assert.match(nodes.voiceSelfTag.textContent,/#A1B2C3/)
 assert.equal(nodes.voiceFindLabel.textContent,'Next partner')
 assert.equal(nodes.report.disabled,false)
 nodes.leave.click()
 assert.equal(socket.readyState,3)
 assert.equal(nodes.voiceNickname.disabled,false)
 assert.equal(nodes.report.disabled,true)
})
test('auto-find is opt-in, reuses only the verified socket, and stops on cancel, leave, or withdrawn consent',async()=>{
 const t=setup(),{nodes,join,match,disconnected,flush,timers}=t
 const socket=await join()
 match(socket)
 disconnected(socket)
 flush()
 assert.equal(socket.requests.filter(d=>d.type==='find').length,1)
 nodes.voiceAutoFind.checked=true
 match(socket)
 disconnected(socket)
 assert.equal(timers.size,1)
 assert.equal(nodes.voiceFindLabel.textContent,'Cancel search')
 flush()
 assert.equal(socket.requests.filter(d=>d.type==='find').length,2)
 assert.equal(t.sockets.length,1)
 match(socket)
 disconnected(socket)
 nodes.voiceAutoFind.checked=false;nodes.voiceAutoFind.change()
 flush()
 assert.equal(socket.requests.filter(d=>d.type==='find').length,2)
 assert.equal(nodes.voiceFindLabel.textContent,'Find partner')
 nodes.voiceAutoFind.checked=true
 match(socket)
 disconnected(socket)
 nodes.age.checked=false;nodes.age.change()
 flush()
 assert.equal(socket.readyState,3)
 assert.equal(socket.requests.filter(d=>d.type==='find').length,2)
 assert.equal(t.resetCount(),1)
})
test('optional rematch can be canceled with the main search button without opening a new socket',async()=>{
 const {nodes,join,match,disconnected,flush,sockets}=setup()
 const socket=await join()
 nodes.voiceAutoFind.checked=true
 match(socket)
 disconnected(socket)
 await nodes.find.click()
 flush()
 assert.equal(socket.readyState,3)
 assert.equal(socket.requests.filter(d=>d.type==='find').length,1)
 assert.equal(sockets.length,1)
})
