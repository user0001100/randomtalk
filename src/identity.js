const adjectives = ["Quiet","Sunny","Cosmic","Gentle","Merry","Curious","Silver","Breezy","Kind","Misty","Lucky","Velvet","Happy","Golden","Plucky","Starry","Dapper","Sage","Cozy","Mellow","Wandering","Glowing"]
const nouns = ["Otter","Cedar","Comet","Panda","Maple","Pebble","Fern","Sparrow","Mochi","Cloud","Lotus","Cricket","Breeze","Willow","Turtle","Mango","Moon","Meadow","Robin","Fox","Jasmine","Acorn"]

export function normalizeNickname(value) {
  if (typeof value !== "string") return null
  const name = value.normalize("NFKC").trim().replace(/\s+/gu, " ")
  if (!name || Array.from(name).length > 24 || !/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .'’_-]*$/u.test(name)) return null
  return name
}

export function randomNickname(random = Math.random) {
  const choose = words => words[Math.floor(random() * words.length)]
  return choose(adjectives) + " " + choose(nouns)
}

// Tags distinguish guests even if they choose the same nickname. They are independent
// of internal session identifiers and are unique among the lobby's active guests.
export function createGuest(value, usedTags = new Set(), makeTag = () => crypto.randomUUID().slice(0, 6).toUpperCase(), usedNames = new Set(), uniqueName = false) {
  let tag
  do { tag = makeTag() } while (usedTags.has(tag))
  let name = normalizeNickname(value)
  if (!name || (uniqueName && usedNames.has(name.toLowerCase()))) {
    const available = adjectives.flatMap(adjective => nouns.map(noun => adjective + " " + noun))
      .filter(candidate => !usedNames.has(candidate.toLowerCase()))
    name = available[Math.floor(Math.random() * available.length)] || randomNickname()
  }
  return { name, tag }
}
