const findButton=document.querySelector('#find'),findLabel=document.querySelector('#findLabel')
const label=document.querySelector('#status'),hint=document.querySelector('#lobbyStatus')
const isSearching=()=>/Waiting|Finding|Connecting/.test(label.textContent)
function syncLobby(){
  const status=label.textContent
  const waiting=isSearching()
  hint.textContent=status==="Not connected"||status==="Matched!"||status==="Disconnected"?"":status
  findLabel.textContent=waiting?'Cancel search':status==='Matched!'?'Next stranger':'Start chat'
}
new MutationObserver(syncLobby).observe(label,{childList:true,characterData:true,subtree:true})
syncLobby()
findButton.addEventListener('click',event=>{
  if(isSearching()){
    event.stopImmediatePropagation()
    document.querySelector('#leave').click()
  }
},true)
