import {categories} from "./topic-data.js"

export const SITE = "https://randomtalk.bharat-y.workers.dev"
export const CHAT_ROUTE = "/chat"
const esc = value => String(value).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]))
const groupPath = group => CHAT_ROUTE+"/"+group.slug
const topicPath = (group,topic) => groupPath(group)+"/"+topic.slug
const routes = new Map([[CHAT_ROUTE,{kind:"hub"}],[CHAT_ROUTE+"/questions",{kind:"questions"}]])
for (const group of categories) {
  routes.set(groupPath(group),{kind:"group",group})
  for (const topic of group.topics) routes.set(topicPath(group,topic),{kind:"topic",group,topic})
}
export const topicRoutes = [...routes.keys()]
const link = (href,label,cls="") => '<a href="'+esc(href)+'"'+(cls?' class="'+esc(cls)+'"':'')+'>'+esc(label)+'</a>'
const home = {name:"Home",path:"/"}
const chat = {name:"Chat",path:CHAT_ROUTE}
const groupCrumb = group => ({name:group.name,path:groupPath(group)})
function breadcrumb(items) {
  return '<nav class="breadcrumbs" aria-label="Breadcrumb">'+items.map((item,i)=>
    i===items.length-1?'<span aria-current="page">'+esc(item.name)+'</span>':link(item.path,item.name)
  ).join('<span aria-hidden="true">/</span>')+'</nav>'
}
function schema(items) {
  return JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((item,i)=>({"@type":"ListItem",position:i+1,name:item.name,item:SITE+item.path}))}).replace(/</g,"\\u003c")
}
function shell({path,title,description,items,content,kind="website",noindex=false,lang="en"}) {
  const canonical = SITE+path
  return '<!doctype html><html lang="'+esc(lang)+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<title>'+esc(title+' | RandomTalk')+'</title><meta name="description" content="'+esc(description)+'">'+
    (noindex?'<meta name="robots" content="noindex">':'')+
    '<link rel="canonical" href="'+esc(canonical)+'"><link rel="icon" type="image/png" sizes="64x64" href="/favicon.png">'+
    '<meta property="og:site_name" content="RandomTalk"><meta property="og:type" content="'+esc(kind)+'">'+
    '<meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+esc(canonical)+'">'+
    '<meta property="og:image" content="'+SITE+'/randomtalk-icon.webp">'+
    '<script type="application/ld+json">'+schema(items)+'</script><link rel="stylesheet" href="/guides.css">'+
    '<script src="/chat-topics.js" defer></script></head><body><a href="#main-content" class="skip">Skip to content</a>'+
    '<header class="site-header"><a class="brand" href="/" aria-label="RandomTalk home"><img src="/randomtalk-icon.webp" width="40" height="40" alt=""><strong>RandomTalk</strong></a>'+
    '<nav aria-label="Main navigation">'+link("/","Home")+link(CHAT_ROUTE,"Topics")+link("/guides/","Guides")+link("/text","Start chat","start")+'</nav></header>'+
    '<main id="main-content" class="article-page topics-page">'+breadcrumb(items)+content+'</main>'+
    '<footer class="site-footer"><span>RandomTalk · For adults 18+</span><nav aria-label="Legal links">'+link(CHAT_ROUTE,"Chat topics")+link("/guides/","Guides")+link("/privacy","Privacy")+link("/terms","Terms")+link("/guidelines","Community guidelines")+'</nav></footer></body></html>'
}
const cta = '<section class="callout"><div><h2>Ready to say hello?</h2><p>Use a guest nickname and pick an available interest in the text chat lobby. Adults 18+ only; a match is not guaranteed.</p></div>'+link("/text","Start text chat","start")+'</section>'
function groupCard(group) {
  return '<a class="guide-card topic-card" href="'+groupPath(group)+'"><h2>'+esc(group.name)+'</h2><p>'+esc(group.intro)+'</p><span class="read">'+group.topics.length+' conversation topics →</span></a>'
}
function topicCard(group,topic) {
  return '<a class="guide-card topic-card" href="'+topicPath(group,topic)+'"><h2>'+esc(topic.name)+'</h2><p>'+esc(topic.prompts[0])+'</p><span class="read">Explore 3 prompts →</span></a>'
}
function hubPage() {
  const title = "Chat topics and conversation starters"
  const description = "Explore 200 original conversation topics with 600 conversation starters for adults. Find ideas about India, languages, interests, travel, work and safer chats."
  return shell({path:CHAT_ROUTE,title,description,items:[home,chat],content:
    '<div class="hub-intro"><h1>'+title+'</h1><p>Not sure what to say to a stranger? Start with a question you actually enjoy. Explore 200 topics across ten categories. These are conversation ideas, not separate matching queues.</p></div>'+
    '<div class="topic-actions">'+link("/chat/india","India")+link("/chat/languages/hindi","Hindi")+link("/chat/languages/english","English")+link("/chat/questions","Conversation games")+'</div>'+
    '<div class="guide-grid">'+categories.map(groupCard).join("")+'</div>'+cta})
}
function groupPage(group) {
  const path=groupPath(group)
  const title=group.name+" chat topics and conversation ideas"
  return shell({path,title,description:group.intro,items:[home,chat,groupCrumb(group)],content:
    '<div class="hub-intro"><h1>'+esc(title)+'</h1><p>'+esc(group.intro)+'</p></div><div class="topic-actions">'+link(CHAT_ROUTE,"All chat topics")+'</div>'+
    '<div class="guide-grid">'+group.topics.map(t=>topicCard(group,t)).join("")+'</div>'+cta+
    '<section class="topic-related"><h2>Explore another category</h2><div class="topic-actions">'+categories.filter(c=>c!==group).map(c=>link(groupPath(c),c.name)).join("")+'</div></section>'})
}
function topicPage(group,topic) {
  const path=topicPath(group,topic)
  const title=topic.name+" – 3 conversation starters"
  const description=topic.name+" chat ideas: "+topic.prompts[0]+" "+topic.tip
  const index=group.topics.indexOf(topic)
  const related=[1,2,3].map(offset=>group.topics[(index+offset)%group.topics.length])
  const content='<div class="reading-layout"><article class="story"><div class="article-heading"><span class="category">'+esc(group.name)+'</span><h1>'+esc(topic.name)+' conversation starters</h1>'+
    '<p class="lede">Try these three open-ended prompts in your next friendly conversation. Pick one that both of you enjoy and let the answers guide your discussion.</p></div>'+
    '<div class="article-body"><h2>Pick a question</h2><ol class="topic-prompts">'+topic.prompts.map((prompt,i)=>
    '<li><p>'+esc(prompt)+'</p><button type="button" class="copy-prompt" aria-label="Copy question '+(i+1)+'" data-copy="'+esc(prompt)+'">Copy</button></li>').join("")+'</ol><p class="copy-status" role="status" aria-live="polite"></p>'+
    '<h2>Keep the conversation comfortable</h2><p>'+esc(topic.tip)+'</p><p>Share your own general answer too, ask one follow-up question and let the other person skip anything they prefer not to discuss. This page supplies conversation ideas, not a guarantee of matching by topic, country or language.</p>'+
    '<p>'+link("/guides/anonymous-chat-safety","Read the anonymous chat safety guide")+' if you are new to talking with strangers.</p></div>'+cta+'</article>'+
    '<aside class="related" aria-label="Related chat topics"><h2>More '+esc(group.name)+' topics</h2>'+
    related.map(t=>'<a class="related-card" href="'+topicPath(group,t)+'"><h3>'+esc(t.name)+'</h3><span class="read">Explore topic →</span></a>').join("")+
    link(groupPath(group),"All "+group.name+" topics")+'</aside></div>'
  return shell({path,title,description,items:[home,chat,groupCrumb(group),{name:topic.name,path}],content})
}

function questionsPage() {
  const path=CHAT_ROUTE+"/questions"
  const title="Conversation games and icebreaker questions"
  const description="Try friendly conversation games and original icebreaker questions for anonymous chats. Simple activities for adults to get a relaxed conversation started."
  const games=[
    ["This or that","Tea or coffee?","Mountains or beaches?","A quiet evening or a busy festival?"],
    ["Three-word story","Describe your perfect weekend in three words.","Describe a favourite movie without naming it.","Describe a hobby using only three words."],
    ["Tiny recommendations","Recommend one song for a rainy day.","Suggest a book for someone who rarely reads.","Name one simple skill everyone could try."],
    ["Imagine the choice","If you could learn one skill overnight, what would it be?","If you could design a small café, what would it feel like?","If you had a free afternoon, how would you spend it?"],
    ["Curiosity round","What everyday thing do you wish you understood better?","What topic can make you lose track of time?","What is something you changed your mind about?"],
    ["Friendly travel ideas","Would you plan a trip around food, nature or museums?","What makes a long journey comfortable?","What would you pack for a day exploring a new city?"]
  ]
  const content='<div class="hub-intro"><h1>'+title+'</h1><p>Choose one small game, take turns answering and keep it light. You can skip any question. These are conversation activities, not matching filters.</p></div>'+ 
    '<div class="reading-layout"><article class="story"><div class="article-body">'+games.map((game,i)=>'<section class="topic-related"><h2>'+esc(game[0])+'</h2><ol class="topic-prompts">'+game.slice(1).map((prompt,j)=>'<li><p>'+esc(prompt)+'</p><button type="button" class="copy-prompt" aria-label="Copy question '+(j+1)+'" data-copy="'+esc(prompt)+'">Copy</button></li>').join('')+'</ol></section>').join('')+'<p class="copy-status" role="status" aria-live="polite"></p><p>Take turns, listen without interrupting and avoid asking for private details such as addresses, phone numbers or account information.</p></div>'+cta+'</article><aside class="related"><h2>Explore more topics</h2>'+categories.slice(0,4).map(group=>'<a class="related-card" href="'+groupPath(group)+'"><h3>'+esc(group.name)+'</h3><span class="read">Browse topics →</span></a>').join('')+'</aside></div>'
  return shell({path,title,description,items:[home,chat,{name:"Conversation games",path}],content})
}
\nexport function chatResponse(req) {
  const url=new URL(req.url)
  if(url.pathname!==CHAT_ROUTE&&!url.pathname.startsWith(CHAT_ROUTE+"/"))return null
  if(!["GET","HEAD"].includes(req.method))return new Response(null,{status:405,headers:{"Allow":"GET, HEAD"}})
  const path=url.pathname.replace(/\/+$/,"")
  const alias={"/chat/hindi":"/chat/languages/hindi","/chat/english":"/chat/languages/english","/chat/hinglish":"/chat/languages/hinglish"}[path]
  if(alias||(path!==url.pathname&&routes.has(path)))return Response.redirect(url.origin+(alias||path)+url.search,308)
  const entry=routes.get(path)
  const html=!entry?shell({path:CHAT_ROUTE,title:"Topic not found",description:"Browse the available RandomTalk conversation topics.",items:[home,chat],noindex:true,content:'<div class="story"><h1>Topic not found</h1><p>Choose one of our available topics instead.</p>'+link(CHAT_ROUTE,"Browse all topics","start")+'</div>'}):
    entry.kind==="hub"?hubPage():entry.kind==="questions"?questionsPage():entry.kind==="group"?groupPage(entry.group):topicPage(entry.group,entry.topic)
  return new Response(req.method==="HEAD"?null:html,{status:entry?200:404,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":entry?"public, max-age=300":"no-cache",...(!entry?{"X-Robots-Tag":"noindex"}:{})}})
}
