const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--disable-gpu','--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:1784,height:1030}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(3500);
 await page.route('http://localhost:8091/**',route=>{
  const name=new URL(route.request().url()).pathname.slice(1)||'index.html';
  const type=name.endsWith('js')?'application/javascript':name.endsWith('.json')?'application/json':'text/html';
  if(name==='host')return route.fulfill({contentType:type,body:'<!doctype html><body style="background:#090f17;margin:0"></body>'});
  if(!fs.existsSync('plugin/'+name))return route.abort();
  return route.fulfill({contentType:type,path:'plugin/'+name})
 });
 await page.goto('http://localhost:8091/');
 await page.getByText('Local plugin files are ready.',{exact:false}).waitFor();
 assert.equal(await page.locator('#url').inputValue(),'http://localhost:8091')
 assert.equal(await page.locator('#copy').isEnabled(),true)
 await page.goto('http://localhost:8091/host');
 await page.evaluate(()=>{
  window.deliverBroadcasts=false;window.logs=[];window.reg=[];window.store={};window.panels={};
  window.notify=(w,fields)=>w.postMessage({isIntendedForRemNoteAPIPlugin:true,...fields},'*');
  window.addEventListener('message',e=>{
   const {methodName:m,args:a,messageId,isIntendedForRemNoteAPIMain}=e.data||{};if(!isIntendedForRemNoteAPIMain)return;
   const send=(data)=>notify(e.source,data);
   window.logs.push(m);
   let response;
   if(m==='askToActivate'){
    const frame=Array.from(document.querySelectorAll('iframe')).find(f=>f.contentWindow===e.source);
    panels[frame.id]=e.source;
    send({eventId:'onActivate',args:{rootURL:location.origin+'/',inSandbox:true,widgetInstanceId:frame.id,styleSheetHREFs:[],widgetOptions:{dimensions:{width:'100%',height:'auto'}}}})
   }
   if(m==='registerWidget'||m.endsWith('.registerWidget'))window.reg.push(a);
   if(m.endsWith('.getSynced'))response=store[a.key];
   if(m.endsWith('.setSynced')){
    store[a.key]=a.value;
    for(let w of Object.values(panels))notify(w,{eventId:'storage.synced.changed',listenerKey:a.key,args:{key:a.key}})
   }
   if(window.deliverBroadcasts&&m.endsWith('.broadcast'))for(let w of Object.values(panels))notify(w,{eventId:'messaging.broadcast',listenerKey:a.message.channel,args:a.message});
   send({messageId,response});
  });
  for(let name of ['index','hideout','progress']){
   let frame=document.createElement('iframe');frame.id=name;frame.src='/?widgetName='+name;frame.style.cssText=name==='index'?'display:none':name==='hideout'?'border:0;width:745px;height:1010px':'border:0;width:980px;height:310px;vertical-align:top;background:#151f27';
   document.body.appendChild(frame)
  }
 });
 try{
  const panel=page.frameLocator('#hideout'),strip=page.frameLocator('#progress');
  const btn=(f,n)=>f.locator('[data-do="'+n+'"]').first();

  await btn(strip,'sidebar').click()
  await page.waitForFunction(()=>window.logs.some(k=>k.endsWith('.openWidgetInRightSidebar')))
  await btn(panel,'tab:1').click()
  await panel.getByText('Ghost Mask',{exact:true}).first().waitFor()
  await page.evaluate(()=>{const f=document.querySelector('#hideout');f.style.width='470px';f.style.height='1500px'})
  await page.waitForFunction(()=>document.querySelector('#hideout').contentDocument.querySelector('.rh-scroll').clientHeight>950)
  assert.equal(await panel.locator('.compact').count(),8)
  await page.screenshot({path:'qa/gear2.png'})
  await btn(panel,'detail:0').click()
  assert.equal(await panel.locator('.details').count(),1)
  await page.screenshot({path:'qa/open.png'})
  await btn(panel,'detail:0').click()
  const scroll=panel.locator('.rh-scroll')
  await page.evaluate(()=>{const f=document.querySelector('#hideout');f.style.width='470px';f.style.height='590px'})
  await scroll.hover()
  await page.mouse.wheel(0,460)
  await page.waitForFunction(()=>document.querySelector('#hideout').contentDocument.querySelector('.rh-scroll').scrollTop>0)
  await btn(panel,'up').click()
  for(let k=0;k<12;k++)await btn(panel,'down').click()
  const visibleBottom=async()=>assert.ok(await panel.locator('article').last().evaluate(e=>e.getBoundingClientRect().bottom<=innerHeight+1&&e.getBoundingClientRect().top>100))
  await visibleBottom()
  await btn(panel,'group:1').click()
  assert.equal(await scroll.evaluate(e=>e.scrollTop),0)
  assert.equal(await panel.locator('.compact').count(),8)
  await scroll.focus()
  await page.keyboard.press('End')
  await page.waitForFunction(()=>{const e=document.querySelector('#hideout').contentDocument.querySelector('.rh-scroll');return e.scrollTop+e.clientHeight>=e.scrollHeight-1})
  await visibleBottom()
  await page.evaluate(()=>{const f=document.querySelector('#hideout');f.style.width='745px';f.style.height='1010px'})
  console.log('Wheel, arrows and keyboard reached both final upgrades')
  await panel.getByText('Negotiator',{exact:true}).first().waitFor()
  await btn(panel,'tab:0').click()
  await page.evaluate(()=>notify(panels.index,{eventId:'queue.reveal-answer',args:{cardId:'one'}}))
  assert.equal(await strip.locator('[data-do^="grade"], [data-do="reveal"], textarea').count(),0)
  const regs=await page.evaluate(()=>reg)
  assert.ok(JSON.stringify(regs).includes('FlashcardUnder'))
  assert.ok(JSON.stringify(regs).includes('RightSidebar'))
  await page.screenshot({path:'qa/loaded.png'})
  await btn(panel,'start:0').click()
  await strip.getByText('Undetected',{exact:false}).first().waitFor()
  await page.evaluate(()=>{
   notify(panels.index,{eventId:'queue.load-card',args:{cardId:'one'}})
   notify(panels.index,{eventId:'queue.reveal-answer',args:{cardId:'one'}})
   notify(panels.index,{eventId:'queue.complete-card',args:{score:0,cardId:'skipped',skipped:true}})
  })
  await page.evaluate(()=>{for(let i=0;i<2;i++)notify(panels.index,{eventId:'queue.complete-card',args:{cardId:'one',score:1,reviewId:'1'}})})
  await page.waitForFunction(()=>Object.values(window.store)[0]?.reviews===1)
  await strip.getByText('+1 card',{exact:false}).first().waitFor()
  // The flashcard slot can be destroyed and remounted for each new question.
  await page.evaluate(()=>{const f=document.querySelector('#progress');f.remove();delete panels.progress;document.body.appendChild(f)})
  await strip.getByText('+1 card',{exact:false}).first().waitFor()
  await page.evaluate(()=>{for(let i=0;i<3;i++)notify(panels.index,{eventId:'queue.complete-card',args:{cardId:'miss'+i,score:0}})})
  await strip.getByText('Police called',{exact:false}).first().waitFor()
  await panel.getByText('Police called',{exact:false}).first().waitFor()
  await page.screenshot({path:'qa/plugin.png'})
  for(const w of [980,740,650,571,500,365,320]){
   await page.evaluate(w=>{document.querySelector('#progress').style.width=w+'px';document.querySelector('#hideout').style.width=Math.min(745,w)+'px'},w)
   for(let f of [strip,panel])assert.equal(await f.locator('body').evaluate(b=>b.scrollWidth<=b.clientWidth),true,'No horizontal scroll at '+w)
   if(w===980)assert.ok(await strip.locator('.tracker').evaluate(e=>e.offsetHeight<=125))
  }
  await page.evaluate(()=>{document.querySelector('#progress').style.width='980px';document.querySelector('#hideout').style.width='745px'})
  const [s,r]=await page.evaluate(()=>[Object.values(window.store)[0],reg])
  assert.equal(s.xp,1);assert.equal(s.reviews,4);assert.equal(s.job.alert,3);assert.equal(r.length,2)
  await page.evaluate(()=>{notify(panels.index,{eventId:'queue.complete-card',args:{cardId:'miss3',score:0}})})
  await strip.getByText('Caught',{exact:false}).first().waitFor()
  await panel.getByText('Caught',{exact:false}).first().waitFor()
  await page.screenshot({path:'qa/caught.png'})
  await btn(strip,'start:0').click()
  await strip.getByText('Undetected',{exact:false}).first().waitFor()
  await page.evaluate(()=>{
    const j=Object.values(window.store)[0].job
    const n=j.list.reduce((a,b)=>a+b.need,0)
    for(let i=0;i<n;i++)notify(panels.index,{eventId:'queue.complete-card',args:{cardId:'win'+i,score:[1,1.5,.5][i%3]}})
  })
  await strip.getByText('House cleared',{exact:false}).first().waitFor()
  await panel.getByText('House cleared',{exact:false}).first().waitFor()
  const win=await page.evaluate(()=>Object.values(window.store)[0])
  assert.equal(win.job,null);assert.equal(win.total,1);assert.equal(win.cash,win.result.paid);assert.ok(win.cash>0)
  await page.screenshot({path:'qa/win.png'})
  await btn(panel,'tab:2').click()
  await btn(panel,'claim:2').click()
  await strip.getByText('$'+(win.cash+50),{exact:true}).first().waitFor()
  await btn(panel,'tab:3').click()
  await panel.getByText('Special upgrades',{exact:false}).first().waitFor()
  await btn(panel,'tab:4').click()
  await panel.getByText('How to play').first().waitFor()
  await page.evaluate(()=>{
   const state=Object.values(store)[0]
   Object.assign(state,{cash:100000,xp:6500,serial:state.serial+1})
   for(let w of Object.values(panels))notify(w,{eventId:'storage.synced.changed',listenerKey:'remheist-v1',args:{key:'remheist-v1'}})
  })
  await panel.getByText('$100,000',{exact:true}).first().waitFor()
  await btn(panel,'tab:1').click()
  await btn(panel,'group:1').click()
  await btn(panel,'detail:0').click()
  await btn(panel,'skill:0').click()
  await page.waitForFunction(()=>Object.values(store)[0].skills[0]===2)
  await btn(panel,'group:0').click()
  await btn(panel,'detail:0').click()
  await btn(panel,'buy:0').click()
  await page.waitForFunction(()=>Object.values(store)[0].bag.includes(0))
  await btn(panel,'tab:3').click()
  await btn(panel,'askprestige').click()
  await btn(panel,'prestige:0').click()
  await page.waitForFunction(()=>Object.values(store)[0].p===1)
  assert.equal(await page.evaluate(()=>Object.values(store)[0].skills[0]),2)
  console.log('SDK widget registration, dual view sync, review deduplication, capture and payout passed',win.result)
  assert.deepEqual(errors,[])
 }catch(e){console.log(errors,await page.evaluate(()=>({logs:[...new Set(logs)],reg,save:Object.values(store)[0]?.serial})));throw e}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
