// Ephemeral voice match history. No recordings, account, or persistent storage.
(() => {
  const el = id => document.getElementById(id)
  const recent = []
  let room = null
  const clear = el("clearVoiceRecent")
  const avatar = el("voicePartnerAvatar")
  const partner = el("voicePartner")
  const empty = el("voiceConnectionEmpty")
  const list = el("voiceRecentList")
  const validGuest = value => value && typeof value.name === "string" &&
    Array.from(value.name).length <= 24 &&
    /^[\p{L}\p{N}][\p{L}\p{M}\p{N} .'’_-]*$/u.test(value.name) &&
    typeof value.tag === "string" && /^[A-Z0-9]{6}$/.test(value.tag)
  function paint(node, name, seed) {
    const hue = Array.from(seed).reduce((sum, ch) => (sum * 31 + ch.codePointAt(0)) >>> 0, 7) % 6
    for (let i = 0; i < 6; i++) node.classList.remove("hue-" + i)
    node.classList.add("hue-" + hue)
    node.textContent = name.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0] || "").join("").toUpperCase() || "?"
  }
  function resetPartner() {
    partner.hidden = true
    empty.hidden = false
    el("voicePartnerName").textContent = ""
    el("voicePartnerTag").textContent = ""
    avatar.textContent = "🎙"
    for (let i = 0; i < 6; i++) avatar.classList.remove("hue-" + i)
  }
  function render() {
    list.replaceChildren()
    el("voiceRecentEmpty").hidden = recent.length > 0
    clear.disabled = recent.length === 0
    for (const item of recent) {
      const row = document.createElement("li")
      const icon = document.createElement("span")
      icon.className = "guest-avatar"
      icon.setAttribute("aria-hidden", "true")
      paint(icon, item.name, item.tag)
      const info = document.createElement("div")
      const name = document.createElement("strong")
      const tag = document.createElement("span")
      const state = document.createElement("small")
      name.textContent = item.name
      tag.textContent = "#" + item.tag
      tag.className = "recent-tag"
      state.textContent = item.active ? "Matched now" : "Match ended"
      info.append(name, tag, state)
      row.append(icon, info)
      list.append(row)
    }
  }
  window.addEventListener("voicepartnerstatus", event => {
    const { text, detail } = event.detail
    if (text === "Matched!" && validGuest(detail.partner) && typeof detail.room === "string" && detail.room) {
      const guest = detail.partner
      partner.hidden = false
      empty.hidden = true
      el("voicePartnerName").textContent = guest.name
      el("voicePartnerTag").textContent = "#" + guest.tag
      paint(avatar, guest.name, guest.tag)
      if (room !== detail.room) {
        for (const item of recent) item.active = false
        recent.unshift({ name: guest.name, tag: guest.tag, active: true })
        recent.length = Math.min(12, recent.length)
        room = detail.room
        render()
      }
    } else if (text !== "Matched!") {
      resetPartner()
      if (room !== null) {
        for (const item of recent) item.active = false
        room = null
        render()
      }
    }
  })
  clear.addEventListener("click", () => { recent.length = 0; render() })
  render()
})()
