
const button=document.querySelector('button')
function motion(paused){
 document.body.classList.toggle('paused',paused)
 button.title=paused?'Play motion':'Pause motion'
 button.setAttribute('aria-label',button.title)
 button.querySelector('path').setAttribute('d',paused?'M8 5v14l11-7Z':'M9 6v12m6-12v12')
}
motion(matchMedia('(prefers-reduced-motion: reduce)').matches)
button.onclick=()=>motion(!document.body.classList.contains('paused'))
