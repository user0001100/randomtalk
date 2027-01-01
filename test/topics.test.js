import {test} from "node:test"
import assert from "node:assert/strict"
import gate from "../src/gate.js"
import {categories} from "../src/topic-data.js"
import {SITE,topicRoutes} from "../src/topics.js"

const request=(route,options)=>gate.fetch(new Request(SITE+route,options),{})
test("directory has 200 individually named topics with 600 distinct prompt texts and 211 canonical routes",()=>{
  assert.equal(categories.length,10)
  assert.ok(categories.every(g=>g.topics.length===20))
  const topics=categories.flatMap(g=>g.topics)
  assert.equal(topics.length,200)
  assert.equal(new Set(topics.map(t=>t.name)).size,200)
  assert.ok(topics.every(t=>t.prompts.length===3&&t.tip.length>=20&&t.prompts.every(p=>p.length>=10)))
  assert.equal(new Set(topics.flatMap(t=>t.prompts)).size,600)
  assert.equal(topicRoutes.length,211)
  assert.equal(new Set(topicRoutes).size,211)
  assert.ok(topicRoutes.every(r=>/^\/chat(?:\/[a-z0-9-]+){0,2}$/.test(r)))
})
test("all 211 pages render server-side, have unique titles/descriptions and valid connected breadcrumb trails",async()=>{
  const titles=new Set(),descs=new Set(),pages=new Map(),routes=new Set(topicRoutes)
  for(const path of topicRoutes){
    const res=await request(path)
    assert.equal(res.status,200,path)
    assert.match(res.headers.get("content-type"),/text\/html/)
    assert.match(res.headers.get("Content-Security-Policy"),/frame-ancestors 'none'/)
    const html=await res.text()
    pages.set(path,html)
    assert.ok(html.includes('rel="canonical" href="'+SITE+path+'"'),path)
    const title=html.match(/<title>([^<]+)<\/title>/)?.[1]
    const description=html.match(/name="description" content="([^"]+)"/)?.[1]
    assert.ok(title&&!titles.has(title),path+" title");titles.add(title)
    assert.ok(description&&!descs.has(description),path+" description");descs.add(description)
    assert.equal((html.match(/<h1>/g)||[]).length,1)
    assert.match(html,/aria-label="Breadcrumb"/)
    const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])
    assert.equal(schema["@type"],"BreadcrumbList")
    assert.equal(schema.itemListElement.at(-1).item,SITE+path)
    for(const [i,crumb] of schema.itemListElement.entries()){
      assert.equal(crumb.position,i+1)
      assert.ok(crumb.name.length)
      const p=new URL(crumb.item).pathname
      assert.ok(p==="/"||routes.has(p),p)
    }
    for(const [,link] of html.matchAll(/href="(\/chat(?:\/[^"]*)?)"/g)) assert.ok(routes.has(link),link)
    assert.doesNotMatch(html,/name="robots" content="noindex"/)
  }
  for(const group of categories){
    const base="/chat/"+group.slug
    assert.ok(pages.get("/chat").includes('href="'+base+'"'))
    for(const topic of group.topics){
      const route=base+"/"+topic.slug
      assert.ok(pages.get(base).includes('href="'+route+'"'))
      assert.equal((pages.get(route).match(/data-copy="/g)||[]).length,3)
      assert.match(pages.get(route),/href="\/text"/)
      assert.match(pages.get(route),/not a guarantee of matching/)
    }
  }
})
test("unknown topics return 404, aliases redirect and method/head handling is correct",async()=>{
  assert.equal((await request("/chat/none")).status,404)
  assert.equal((await request("/chat/none")).headers.get("X-Robots-Tag"),"noindex")
  for(const [path,destination] of [["/chat/","/chat"],["/chat/india/","/chat/india"],["/chat/hindi","/chat/languages/hindi"]]){
    const r=await request(path)
    assert.equal(r.status,308)
    assert.equal(r.headers.get("Location"),SITE+destination)
  }
  assert.equal((await request("/chat",{method:"POST"})).status,405)
  assert.equal(await (await request("/chat/india",{method:"HEAD"})).text(),"")
})
