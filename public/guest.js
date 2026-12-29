(() => {
  const el = id => document.getElementById(id)
  const adjectives = ["Gentle","Sunny","Cozy","Curious","Breezy","Misty","Mellow","Lucky","Silver","Quiet","Golden","Cosmic","Kind","Velvet","Merry","Starry","Happy","Wandering"]
  const nouns = ["Lotus","Otter","Mochi","Cedar","Maple","Panda","Pebble","Comet","Sparrow","Fern","Mango","Willow","Fox","Meadow","Acorn","Robin","Moon","Jasmine"]
  const input = el("nickname"), shuffle = el("shuffleName")
  const recents = []
  let self = null, locked = false, activeRoom = null
  const choose = values => values[Math.floor(Math.random() * values.length)]
  const randomName = () => choose(adjectives) + " " + choose(nouns)
  const sanitize = value => {
    const name = value.normalize("NFKC").trim().replace(/\s+/gu, " ")
    return name.length && Array.from(name).length <= 24 && /^[\p{L}\p{N}][\p{L}\p{M}\p{N} .'’_-]*$/u.test(name) ? name : ""
  }
  function initials(name) {
    return name.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0] || "").join("").toUpperCase()
  }
  function paintAvatar(node, name, seed = name) {
    const color = Array.from(seed).reduce((sum, letter) => (sum * 31 + letter.codePointAt(0)) >>> 0, 7) % 6
    for (let i = 0; i < 6; i++) node.classList.remove("hue-" + i)
    node.classList.add("hue-" + color)
    node.textContent = initials(name) || "?"
  }
  function validGuest(value) {
    return value && typeof value.name === "string" && sanitize(value.name) === value.name &&
      typeof value.tag === "string" && /^[A-Z0-9]{6}$/.test(value.tag)
  }
  function renderSelf() {
    const name = sanitize(input.value)
    paintAvatar(el("guestAvatar"), name, self?.tag || name)
    el("guestTag").textContent = self ? "#" + self.tag + " · Your guest identity" : "A unique tag is assigned when you join."
  }
  function rememberName() {
    // Only the nickname is kept for this tab; no connection tags or chat content are saved.
    try { sessionStorage.setItem("rt.guestNickname", input.value) } catch {}
  }
  function assignName() {
    self = null
    const previous = input.value
    for (let i = 0; i < 5 && input.value === previous; i++) input.value = randomName()
    input.setCustomValidity("")
    rememberName()
    renderSelf()
  }
  try { input.value = sanitize(sessionStorage.getItem("rt.guestNickname") || "") } catch {}
  if (!input.value) input.value = randomName()
  renderSelf()
  rememberName()
  input.addEventListener("input", () => {
    self = null
    input.setCustomValidity("")
    renderSelf()
  })
  input.addEventListener("change", () => { if (sanitize(input.value)) rememberName() })
  shuffle.addEventListener("click", assignName)
  function lock(value) {
    locked = value
    input.disabled = value
    shuffle.disabled = value
    if (!value) { self = null; renderSelf() }
  }
  function nickname() { return sanitize(input.value) || randomName() }
  function validate() {
    const name = sanitize(input.value)
    if (!name) {
      input.setCustomValidity("Use 1–24 letters or numbers, spaces, periods, apostrophes, underscores or hyphens.")
      input.reportValidity()
      input.focus()
      return false
    }
    input.value = name
    rememberName()
    renderSelf()
    return true
  }
  function resetPartner() {
    el("partnerName").textContent = "Stranger chat"
    el("partnerTag").textContent = ""
    el("partnerAvatar").textContent = "?"
    for (let i = 0; i < 6; i++) el("partnerAvatar").classList.remove("hue-" + i)
  }
  function renderRecents() {
    const list = el("recentList")
    list.replaceChildren()
    el("recentEmpty").hidden = recents.length > 0
    el("clearRecent").disabled = recents.length === 0
    for (const item of recents) {
      const row = document.createElement("li")
      const avatar = document.createElement("span")
      avatar.className = "guest-avatar avatar"
      avatar.setAttribute("aria-hidden", "true")
      paintAvatar(avatar, item.name, item.tag)
      const info = document.createElement("div"), name = document.createElement("strong"), tag = document.createElement("span"), state = document.createElement("small")
      name.textContent = item.name
      tag.textContent = "#" + item.tag
      tag.className = "recent-tag"
      state.textContent = item.active ? "Connected now" : "Chat ended"
      info.append(name, tag, state)
      row.append(avatar, info)
      list.append(row)
    }
  }
  function status(text, detail = {}) {
    if (validGuest(detail.identity)) {
      self = detail.identity
      input.value = self.name
      rememberName()
      renderSelf()
    }
    const isMatch = text === "Matched!"
    el("mobileNext").hidden = !isMatch
    if (isMatch && validGuest(detail.partner)) {
      const partner = detail.partner
      el("partnerName").textContent = partner.name
      el("partnerTag").textContent = "#" + partner.tag
      paintAvatar(el("partnerAvatar"), partner.name, partner.tag)
      if (activeRoom !== detail.room) {
        for (const item of recents) item.active = false
        recents.unshift({ ...partner, active: true })
        recents.length = Math.min(12, recents.length)
        activeRoom = detail.room
        renderRecents()
      }
    } else if (!isMatch) {
      if (activeRoom) {
        for (const item of recents) item.active = false
        activeRoom = null
        renderRecents()
      }
      if (/Connecting|Finding|Waiting|Disconnected|Not connected/.test(text)) resetPartner()
    }
  }
  el("clearRecent").addEventListener("click", () => { recents.length = 0; renderRecents() })
  renderRecents()
  window.GuestUI = { lock, nickname, validate, status, get locked() { return locked } }
})()
