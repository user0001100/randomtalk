import {test} from "node:test"
import assert from "node:assert/strict"
import {readFile,access} from "node:fs/promises"
import gate from "../src/gate.js"
import {topicRoutes} from "../src/topics.js"

const root=new URL("../public/",import.meta.url)
const origin="https://randomtalk.bharat-y.workers.dev"
const articles=["anonymous-chat-without-registration","conversation-starters","anonymous-chat-safety","text-vs-voice-chat","hindi-chat-tips"].map(slug=>"/guides/"+slug)
const routes=["/","/text","/privacy","/terms","/guidelines","/guides/",...articles]
const filepath=route=>route.endsWith("/")?route.slice(1)+"index.html":route.slice(1)+".html"
const read=route=>readFile(new URL(filepath(route),root),"utf8")
const locs=xml=>[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1])

test("production sitemap and static fallback include every canonical guide URL",async()=>{
 const res=await gate.fetch(new Request(origin+"/sitemap.xml"),{})
 assert.equal(res.status,200)
 assert.match(res.headers.get("content-type"),/application\/xml/)
 const live=locs(await res.text()),fallback=locs(await readFile(new URL("sitemap.xml",root),"utf8"))
 const expected=[...routes,...topicRoutes].map(route=>origin+route)
 assert.deepEqual(live,expected)
 assert.deepEqual(fallback,expected)
 const robots=await(await gate.fetch(new Request(origin+"/robots.txt"),{})).text()
 assert.ok(robots.includes("Sitemap: "+origin+"/sitemap.xml"))
 assert.equal(live.length,new Set(live).size)
})
test("indexable pages have unique titles, useful descriptions and self canonical URLs",async()=>{
 const titles=new Set()
 for(const route of routes){
  const html=await read(route)
  assert.ok(html.includes('rel="canonical" href="'+origin+route+'"'),route+" canonical")
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1]
  assert.ok(title&&!titles.has(title),route+" unique title")
  titles.add(title)
  assert.match(html,/<meta name="description" content="[^"]{35,}"/)
  assert.doesNotMatch(html,/noindex/i)
 }
})
test("original guides contain static readable article content and working internal HTML links",async()=>{
 const home=await read("/"),hub=await read("/guides/")
 assert.ok(home.includes('href="/guides/"'))
 for(const route of articles){
  assert.ok(hub.includes('href="'+route+'"'),route+" is discoverable from guide hub")
  const html=await read(route)
  assert.equal((html.match(/<h1(?:\s[^>]*)?>/g)||[]).length,1)
  assert.ok(html.includes("<article"))
  assert.ok(html.replace(/<[^>]+>/g," ").trim().split(/\s+/).length>=200)
  const schemas=[...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(m=>JSON.parse(m[1]))
  assert.equal(schemas.length,1)
  assert.equal(schemas[0]["@type"],"BreadcrumbList")
  assert.equal(schemas[0].itemListElement.at(-1).item,origin+route)
  assert.doesNotMatch(html.replace(/<script type="application\/ld\+json">[^<]+<\/script>/g,""),/<script\b/i)
  for(const [,link] of html.matchAll(/href="(\/[^"#?]*)"/g)){
   if(/\.(css|png|webp)$/.test(link)){
     if(link.endsWith(".css"))await access(new URL(link.slice(1),root))
   }else{
     await access(new URL(filepath(link),root))
   }
  }
 }
 const hindi=await read("/guides/hindi-chat-tips")
 assert.ok(hindi.includes('<html lang="hi">'))
})
