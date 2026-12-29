import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import vm from 'node:vm'

const script = readFileSync(new URL('../public/voice-history.js', import.meta.url), 'utf8')
const ids = ['clearVoiceRecent','voicePartnerAvatar','voicePartner','voiceConnectionEmpty','voicePartnerName','voicePartnerTag','voiceRecentList','voiceRecentEmpty']
class Element {
  constructor() {
    this.children = []
    this.textContent = ''
    this.hidden = false
    this.disabled = false
    this.listeners = new Map()
    this.classes = new Set()
    this.classList = { add: v => this.classes.add(v), remove: v => this.classes.delete(v) }
  }
  setAttribute() {}
  append(...nodes) { this.children.push(...nodes) }
  replaceChildren() { this.children = [] }
  addEventListener(type, fn) { this.listeners.set(type, fn) }
  click() { this.listeners.get('click')() }
}
function setup() {
  const nodes = Object.fromEntries(ids.map(id => [id, new Element()]))
  const events = new Map()
  vm.runInNewContext(script, { document: {
    getElementById: id => nodes[id],
    createElement: () => new Element()
  }, window: { addEventListener: (event, handler) => events.set(event,handler) } })
  const status = (text, detail = {}) => events.get('voicepartnerstatus')({detail:{text,detail}})
  const match = (room, name, tag) => status('Matched!',{room,partner:{name,tag}})
  const rows = () => nodes.voiceRecentList.children.map(row => row.children[1].children.map(n=>n.textContent))
  return { nodes, status, match, rows }
}
test('voice history records each room once, displays partner, and marks disconnected matches ended', () => {
  const { nodes, status, match, rows } = setup()
  assert.equal(nodes.clearVoiceRecent.disabled,true)
  assert.equal(nodes.voiceRecentEmpty.hidden,false)
  match('a','Sunny Fern','A1B2C3')
  match('a','Sunny Fern','A1B2C3')
  assert.deepEqual(rows(),[['Sunny Fern','#A1B2C3','Matched now']])
  assert.equal(nodes.voicePartnerName.textContent,'Sunny Fern')
  assert.equal(nodes.voicePartner.hidden,false)
  assert.equal(nodes.voiceConnectionEmpty.hidden,true)
  status('Disconnected')
  assert.equal(nodes.voicePartner.hidden,true)
  assert.equal(nodes.voiceConnectionEmpty.hidden,false)
  assert.deepEqual(rows(),[['Sunny Fern','#A1B2C3','Match ended']])
  match('b','Cozy Panda','D4E5F6')
  assert.deepEqual(rows(),[['Cozy Panda','#D4E5F6','Matched now'],['Sunny Fern','#A1B2C3','Match ended']])
})
test('clearing history does not recreate the active match on a duplicate status', () => {
  const { nodes, match, rows } = setup()
  match('a','Sunny Fern','A1B2C3')
  nodes.clearVoiceRecent.click()
  assert.equal(nodes.voiceRecentEmpty.hidden,false)
  assert.equal(nodes.clearVoiceRecent.disabled,true)
  match('a','Sunny Fern','A1B2C3')
  assert.deepEqual(rows(),[])
  match('b','Cozy Panda','D4E5F6')
  assert.equal(rows().length,1)
})
test('history keeps only twelve latest matches, rejects invalid identities and stays memory-only', () => {
  const { match, status, rows } = setup()
  match('bad','<img src=x>','A1B2C3')
  assert.deepEqual(rows(),[])
  for (let i=0;i<15;i++) {
    match('room'+i,'Guest '+i,String(i).padStart(6,'0'))
    status('Waiting for a partner…')
  }
  assert.equal(rows().length,12)
  assert.equal(rows()[0][0],'Guest 14')
  assert.equal(rows()[11][0],'Guest 3')
  assert.ok(rows().every(row=>row[2]==='Match ended'))
  assert.equal(setup().rows().length,0)
})
