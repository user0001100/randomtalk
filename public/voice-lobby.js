// A guest nickname is local to the current visit, never a registered profile.
(() => {
  const el = id => document.getElementById(id)
  const nickname = el("voiceNickname"), shuffle = el("voiceShuffle")
  const adjectives = ["Gentle","Sunny","Cozy","Mellow","Quiet","Golden","Cloudy","Kind","Velvet","Silver","Happy","Curious"]
  const nouns = ["Cedar","Otter","Moon","Lotus","Panda","Sparrow","Maple","Mochi","Robin","Fern","Willow","Meadow"]
  const randomName = () => adjectives[Math.floor(Math.random()*adjectives.length)] + " " + nouns[Math.floor(Math.random()*nouns.length)]
  const sanitize = value => {
    const name = value.normalize("NFKC").trim().replace(/\s+/gu," ")
    return name && Array.from(name).length <= 24 && /^[\p{L}\p{N}][\p{L}\p{M}\p{N} .'’_-]*$/u.test(name) ? name : ""
  }
  let customName = false, locked = false, self = null
  function render() {
    const name = sanitize(nickname.value)
    el("voiceGreeting").textContent = name ? "Hey, " + name + "!" : "Hey, stranger!"
    const avatar = el("voiceSelfAvatar")
    const seed = self?.tag || name
    const hue = Array.from(seed).reduce((sum, ch) => (sum*31+ch.codePointAt(0))>>>0,7)%6
    for(let i=0;i<6;i++) avatar.classList.remove("hue-"+i)
    avatar.classList.add("hue-"+hue)
    avatar.textContent = name.split(/\s+/).slice(0,2).map(word=>Array.from(word)[0]||"").join("").toUpperCase()||"?"
    el("voiceSelfTag").textContent = self ? "#"+self.tag+" · Your guest identity" : "A random guest identity · No account needed"
  }
  function regenerate() {
    const previous = nickname.value
    let name = randomName()
    for(let i=0;i<4 && name===previous;i++) name=randomName()
    if(name===previous) name=adjectives.find(word=>!previous.startsWith(word))+" "+nouns[0]
    nickname.value=name
    customName=false
    self=null
    nickname.setCustomValidity("")
    render()
  }
  function validate() {
    const name=sanitize(nickname.value)
    if(!name){
      nickname.setCustomValidity("Choose 1–24 letters or numbers, spaces, periods, apostrophes, underscores or hyphens.")
      nickname.reportValidity()
      nickname.focus()
      return false
    }
    nickname.value=name
    nickname.setCustomValidity("")
    render()
    return true
  }
  function lock(value) {
    const wasLocked=locked
    locked=value
    nickname.disabled=shuffle.disabled=value
    if(!value){
      self=null
      if(wasLocked&&!customName)regenerate()
      else render()
    }
  }
  nickname.addEventListener("input",()=>{customName=true;self=null;nickname.setCustomValidity("");render()})
  shuffle.addEventListener("click",regenerate)
  window.addEventListener("voicepartnerstatus",event=>{
    const {text,detail}=event.detail
    const identity=detail.identity
    if(identity&&typeof identity.name==="string"&&sanitize(identity.name)===identity.name&&/^[A-Z0-9]{6}$/.test(identity.tag)){
      self=identity
      nickname.value=self.name
      render()
    }
    const waiting=/Waiting|Finding|Connecting/.test(text)
    const matched=text==="Matched!"
    document.querySelector(".voice-room").dataset.searching=String(waiting)
    const label=waiting?"Cancel search":matched?"Next partner":"Find partner"
    el("voiceFindLabel").textContent=label
    el("find").setAttribute("aria-label",label)
    el("block").disabled=el("report").disabled=!matched
  })
  regenerate()
  window.VoiceLobby={validate,lock,identity:()=>({nickname:sanitize(nickname.value),customName}),get locked(){return locked}}
})()
