import {test} from "node:test"
import assert from "node:assert/strict"
import {normalizeNickname, randomNickname, createGuest} from "../src/identity.js"

test("normalizes safe multilingual nicknames without accepting markup or long names",()=>{
  assert.equal(normalizeNickname("  Harshit   Ch.  "),"Harshit Ch.")
  assert.equal(normalizeNickname("नमस्ते दोस्त"),"नमस्ते दोस्त")
  assert.equal(normalizeNickname("A".repeat(25)),null)
  assert.equal(normalizeNickname("<script>"),null)
  assert.equal(normalizeNickname(""),null)
  assert.equal(normalizeNickname({name:"x"}),null)
})
test("random nickname is readable and collision-free tags are assigned",()=>{
  assert.equal(randomNickname(()=>0),"Quiet Otter")
  const tags=["ABC123","DEF456"]
  const guest=createGuest("Sunny Maple",new Set(["ABC123"]),()=>tags.shift())
  assert.deepEqual(guest,{name:"Sunny Maple",tag:"DEF456"})
  assert.ok(createGuest("<invalid>").name.includes(" "))
})
