
const findButton=document.querySelector('#find'),label=document.querySelector('#status')
const hint=document.createElement('div')
hint.setAttribute('role','status')
findButton.after(hint)
new MutationObserver(()=>{
 const waiting=/Waiting|Finding|Connecting/.test(label.textContent)
 hint.textContent=label.textContent==="Not connected"?"":label.textContent
 findButton.textContent=waiting?'Cancel search':label.textContent==='Matched!'?'Next stranger':'Find a stranger'
}).observe(label,{childList:true})
findButton.addEventListener('click',event=>{
 if(findButton.textContent==='Cancel search'){event.stopImmediatePropagation();document.querySelector('#leave').click()}
},true)
