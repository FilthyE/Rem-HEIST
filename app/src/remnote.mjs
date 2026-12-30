import {House,BriefcaseBusiness,ListChecks,Crown,BookOpen,LockKeyhole,ChevronRight,ChevronDown,ChevronUp,ShieldAlert,Banknote,Check,Layers3,Eye,Target,Backpack,Radio,VenetianMask,Wind,Ghost,Hand,Handshake,Star,Info,X,KeyRound,AudioLines,SlidersHorizontal,ScanLine,Coins,Headphones,Watch,Magnet,BatteryCharging,TrendingUp,Brain,Clover,Gem,Percent,Flame,Landmark,Receipt} from 'lucide'
import {level,slots,cut,quests,gear,perks,plan,fee,gates,permanent,price,required,cap,target,carry,colors,rarities,possible,ranks,hearts,districts,value,runs} from './game.mjs'
import {mini,identity,overview,charges,hp,resultTitle,moneyChange} from './panels.mjs'
import {paint} from './art.mjs'

const icon=([tag,a,children],size=17)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round">${children.map(([t,attrs])=>'<'+t+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')}</svg>`
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=n=>'$'+n.toLocaleString('en-US')
const bar=(n,d,cl='')=>`<div class="meter ${cl}"><i style="width:${Math.min(100,100*n/d)}%"></i></div>`
const btn=(a,t,cl='',disabled=false)=>`<button type="button" class="${cl}" data-do="${a}" ${disabled?'disabled':''}>${t}</button>`
const big=(ico,title,sub)=>`<div class="pageTitle">${icon(ico,24)}<div><h2>${title}</h2><small>${sub}</small></div></div>`
const gearIcons=[Ghost,Radio,Wind,Hand,Coins,Headphones,Watch,TrendingUp]
const skillIcons=[Handshake,Brain,Clover,Gem,ShieldAlert,Target,Flame,Landmark]
const board=['Hideout','Gear','Quests','Prestige','Guide'],icons=[House,BriefcaseBusiness,ListChecks,Crown,Info]
const count=j=>j.list.reduce((n,x)=>n+x.need,0)
const threat=['Easy','Easy','Medium','Medium','Hard','Hard','Extreme','Extreme','Nightmare','Nightmare','Phantom','Sovereign','Empire']
const scene=()=>`<canvas width="400" height="215" aria-label="A moonlit pixel house and city skyline"></canvas>`
const pills=s=>Array.from({length:slots(s)},(_,k)=>s.bag[k]===undefined?`<span class="empty">＋ Empty</span>`:`<span>${icon(gearIcons[s.bag[k]],14)} ${gear[s.bag[k]].name+' '+['','I','II','III','IV'][s.gears[s.bag[k]]]}</span>`).join('')
const claimable=s=>quests(s).filter(q=>q.n>=q.goal&&!s.claimed.includes(q.id))
export function mount(root,{initial,send,strip,openPanel}){
 let pageKey='', expanded=-1, observer, probe
 // A sandboxed sidebar may be taller than the part visible in RemNote.
 // Measure the frame, not the scrollable list, to avoid resize feedback.
 if(!strip&&window!==window.top&&typeof IntersectionObserver!=='undefined'){
  probe=document.createElement('div')
  probe.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0'
  probe.setAttribute('aria-hidden','true')
  document.body.appendChild(probe)
  observer=new IntersectionObserver(entries=>{
   const r=entries[entries.length-1].intersectionRect
   if(r.height>0)root.style.height=Math.floor(r.height)+'px'
  },{threshold:Array.from({length:501},(_,i)=>i/500)})
  observer.observe(probe)
 }
 if(!strip){
  root.classList.add('rh-scroll')
  root.tabIndex=0
  root.setAttribute('role','region')
  root.setAttribute('aria-label','REM HEIST sidebar')
 }
 let s=initial,warning='',tab=0,area=s.lastZone,perm=false,choice=0,confirm='',questArea=area
 const change=a=>{confirm='';return send(a)}
 function nav(){return `<nav>${board.map((name,i)=>btn('tab:'+i,icon(icons[i])+'<span>'+name+'</span>'+(i===2&&claimable(s).length?'<i></i>':''),i===tab?'on':'')).join('')}</nav>`}
 function receipt(){
  let r=s.result;if(!r)return ''
  const title=resultTitle(r)
  const note=(r.k===1?money(r.gross)+' sold · '+r.share+'% cut'+(r.plus?' · +'+r.plus+'% bonus':''):r.items+' secured · '+money(r.paid)+' recovered'+(r.penalty?' · '+money(r.penalty)+' penalty':''))+' · '+r.errors+' missed'
  return `<div class="receipt ${r.k?'':'loss'}" role="status">${icon(r.k?Check:ShieldAlert,25)}<div><b>${title} · ${districts[r.z]} #${r.house}</b><small>${note}</small></div><strong>${moneyChange(r)}</strong></div>`
 }
 function zoneSelect(z,which){return `<select aria-label="District" data-zone="${which}">${districts.map((v,i)=>`<option value="${i}" ${i===z?'selected':''}>${v}${i>s.zone?' · Lv '+gates[i]+' · '+money(fee(s,i)):''}</option>`).join('')}</select>`}
 function home(){
  const locked=area>s.zone,n=level(s),z=area,code=z*3+choice,cost=fee(s,z)
  const pay=j=>possible(s,j),j=plan(s,code)
  const list=[0,1,2].map(i=>{
    const h=plan(s,z*3+i)
    return btn('house:'+i,`<span class="radio"></span><div><b>${runs[i]} #${h.house}</b><small>${count(h)} correct · ${h.list.length} items</small></div><strong>${money(pay(h))}</strong>`,'job'+(choice===i?' active':''),locked)
  }).join('')
  let action=locked?btn('unlock:'+z,icon(LockKeyhole)+' '+(gates[z]>cap(s)?'Prestige required':area>s.zone+1?'Unlock '+districts[s.zone+1]+' first':level(s)<gates[z]?'Requires level '+gates[z]:'Unlock for '+money(cost)),'primary wide',s.cash<cost||n<gates[z]||z!==s.zone+1):btn('start:'+code,`Start house #${j.house} ${icon(ChevronRight,19)}`,'primary wide')
  let next=s.zone+1
  let gate=next<13&&gates[next]<=cap(s)?btn('zone:'+next,`${icon(LockKeyhole,17)}<div><b>${districts[next]}</b><small>Lv ${gates[next]} + ${money(fee(s,next))} to unlock</small></div>${icon(ChevronRight)}`,'next'):btn('tab:3',icon(Crown)+' Prestige requirements','next')
  return `${receipt()}<div class="layout">
   <section class="pane view">
    <div class="art">${scene()}<span class="tag">${icon(Target,14)} ${locked?'Locked':threat[z]} · ${districts[z]}</span></div>
    <div class="pad"><div class="between"><label>Carrying ${s.bag.length}/${slots(s)}</label>${btn('tab:1','Edit gear '+icon(ChevronRight,14),'link')}</div>
    <div class="pills">${pills(s)}</div></div>
   </section>
   <section class="pane pad jobs">
    <div class="between"><h2>Pick a house</h2>${zoneSelect(area,'area')}</div>
    <div class="between heads">${hp(j.hp)}<label>Your ${cut(s)}% cut</label></div>
    <div class="targets">${list}</div>
    ${action}
    <small class="help">${locked?'District passes last until prestige.':'No timer · Final item sells the haul.'}</small>
   </section></div>
   <div class="rp-gate">${gate}</div>${overview(s)}`
 }

 function shop(){
  const list=perm?permanent:gear
  const cards=list.map(({name,desc,effects,unit},i)=>{
   const stage=perm?s.skills[i]:s.gears[i],eq=!perm&&s.bag.includes(i),max=stage===4,cost=price(s,i,perm)
   const lock=!perm&&level(s)<required(s,i)
   const fmt=k=>effects[k]+unit.replace(/s$/,effects[k]===1?'':'s')
   const note=max?'Max stage':lock?'Unlock at level '+required(s,i):s.cash<cost?money(cost-s.cash)+' short':'Available'
   const open=expanded===i, visibleName=perm&&i===0?'Negotiator':name
   const effect=stage?fmt(stage-1):fmt(0)
   const tag=eq?'Equipped':max?'Maxed':lock?'Lv '+required(s,i):money(cost)
   return `<article class="upgrade compact ${eq?'equipped':''} tier${stage} ${open?'expanded':''}">
    <button type="button" class="summary" aria-expanded="${open}" data-do="detail:${i}">
     <span class="item-head">${icon(perm?skillIcons[i]:gearIcons[i],17)}<b>${visibleName}</b>${icon(open?ChevronUp:ChevronDown,14)}</span>
     <span class="segments" aria-label="Stage ${stage} of 4">${effects.map((_,k)=>'<i class="'+(k<stage?'filled':'')+'"></i>').join('')}</span>
     <span class="item-meta"><span>${stage?['','I','II','III','IV'][stage]+' · ':'Base ' }${effect}</span><strong>${tag}</strong></span>
    </button>
    ${open?`<div class="details">
     <small>${desc}</small>
     <div class="steps">${effects.map((e,k)=>`<span class="${k+1===stage?'current':k<stage?'prior':''}" title="Stage ${k+1} · ${fmt(k)}">${e}${unit==='%'?'%':''}</span>`).join('')}</div>
     <div class="effect">${stage?fmt(stage-1):'Unowned'} ${max?'':(' → <b>'+fmt(stage)+'</b>')}</div>
     <div class="between wrap">
     ${!perm&&stage?btn('bring:'+i,eq?'Remove':'Equip',eq?'selected':'',!eq&&s.bag.length>=slots(s)):''}
     ${max?'':btn((perm?'skill:':'buy:')+i,(stage?'Upgrade ':'Buy ')+money(cost),'',lock||s.cash<cost)}
     <small>${note}</small></div></div>`:''}</article>`
  }).join('')
  return `<div class="between switch">${btn('group:0','Gadgets',perm?'':'selected')}${btn('group:1','Permanent',perm?'selected':'' )}<button type="button" class="pagebtn" aria-label="Scroll up" title="Scroll up" data-do="up">${icon(ChevronUp)}</button><button type="button" class="pagebtn" aria-label="Scroll down" title="Scroll down" data-do="down">${icon(ChevronDown)}</button></div>
   ${perm?'<p>Always active · Kept after prestige</p>':`<div class="pills">${pills(s)}</div><p>${s.bag.length}/${slots(s)} equipped · Recharges each house</p>`}
   <div class="catalog shopgrid">${cards}</div>
   <p>Choose a card to see all four stages and upgrade costs.</p>
   ${s.refund?'<p class="lime">Retired upgrades · '+money(s.refund)+' refunded</p>':''}`
 }
 function contracts(){
  const options=[...districts,'Daily','Weekly','Lifetime']
  return `<section class="pane pad"><div class="between wrap">${big(ListChecks,'Quests',claimable(s).length+' ready to claim')}
   <select data-zone="quests" aria-label="Quest group">${[13,14,15,...districts.keys()].map(i=>`<option value="${i}" ${i===questArea?'selected':''}>${options[i]}</option>`).join('')}</select></div>
   <div class="catalog">${quests(s).filter(q=>q.z===questArea).map(q=>{
    let done=s.claimed.includes(q.id),ready=q.n>=q.goal
    return `<article><div><b>${q.title}</b><small>${Math.min(q.n,q.goal)} / ${q.goal} ${q.desc}</small>${bar(q.n,q.goal)}</div>
     ${done?icon(Check):btn('claim:'+q.id,(ready?'Claim ':'')+money(q.reward),ready?'primary':'',!ready)}</article>`
   }).join('')}</div>
   <p>${questArea===13?'Claim by local midnight.':questArea===14?'Claim before Monday at local midnight.':questArea===15?'Lifetime achievements survive prestige.':questArea>s.zone?'Unlock this district to begin.':'Perfect clears require zero misses, even with gear.'}</p>
   ${claimable(s).some(q=>q.z!==questArea)?btn('quest:'+claimable(s).find(q=>q.z!==questArea).z,'View other rewards '+icon(ChevronRight),'link'):''}
   <h3>Loot collection</h3><div class="pills">${rarities.map((r,i)=>`<span style="color:${colors[i]}">${r} ×${s.collection[i]}</span>`).join('')}</div>
   <p>Best streak · ${s.best} correct</p>
   </section>`
 }
 function legacy(){
  const can=level(s)>=target(s),keep=s.perks.includes(9)&&s.bag.find(g=>s.gears[g]===4)
  return `<section class="pane pad">${big(Crown,'P'+s.p+' · '+(ranks[s.p]||'Untouchable'),'Level '+level(s)+' / '+target(s)+' · '+(s.p<3?'Capped':'Uncapped'))}
   ${bar(level(s),target(s))}
   <p>${['Unlock slot 3 and levels through 200.','Unlock slot 4 and levels through 300.','Remove the level cap permanently.'][s.p]||'Optional reset. Unlimited leveling stays unlocked.'} Earn 3 tokens each reset.</p>
   <p>Restart at level 1 with ${money(Math.floor(carry(s)*s.cash/100))}. Districts, district quests and gadgets reset. Permanent skills, tokens, special abilities and lifetime stats stay.${Number.isInteger(keep)?' Immortal keeps '+gear[keep].name+'.':''}</p>
   ${confirm==='prestige'?btn('prestige:0','Confirm reset','danger')+' '+btn('cancel','Cancel'):btn('askprestige','Prestige '+(s.p+1)+' at Lv '+target(s),'primary',!can)}
   <h3>Special upgrades · ${s.stars} tokens</h3>
   <div class="catalog">${perks.map(([n,d,c],i)=>`<article><div><b>${n}</b><small>${d}</small></div>${s.perks.includes(i)?icon(Check):btn('perk:'+i,'★ '+c,'',s.stars<c)}</article>`).join('')}</div>
   <p>Lifetime · ${s.reviews.toLocaleString()} reviews · ${s.total} clears · ${s.fails} failed</p></section>`
 }
 function guide(){
  return `<section class="pane pad">${big(Info,'How to play','REM HEIST 2.1 · No timer')}
   <h3>1. Choose a job</h3><p>Start house picks the short job in your last district. Choose any unlocked offer in the hideout. The listed cut excludes perfect runs, last-heart bonuses and possible duplicates.</p>
   <h3>2. Study normally</h3><p>Hard, Good or Easy earns XP and advances loot. Again breaks the streak and perfect bonus, even if protected. Only active jobs pay. The last item automatically sells the haul.</p>
   <h3>3. Watch the hearts</h3><p>District pairs start with 4, 3, 2 then 1 heart. Each unblocked miss costs one. At zero you lose unprotected loot. Mask, Jammer, Sixth Sense and Second Chance trigger in that order when eligible. Protection recharges on return.</p>
   <p>Finish on your last heart after losing health for +10%. No last-heart bonus in a one-heart district. A perfect clear earns your Perfectionist bonus. Each clear adds 3 XP.</p>
   <h3>4. Invest at the hideout</h3><p>Gear → Permanent upgrades your cut and XP. Equipped gadgets use slots. High Roller puts 5% of your bank at risk even with protection. Abandoning forfeits the haul. Daily and weekly quests refresh automatically. Claim rewards before they refresh.</p>
   <h3>5. Prestige</h3><p>At level 100, 200 or 300, reset to unlock the next cap. At a cap XP stops, but cash still pays. After three resets you can level forever.</p>
   <h3>Base loot odds</h3>${rarities.map((r,i)=>`<p class="between"><b style="color:${colors[i]}">${r}</b><span>${[60,25,10,4,.9,.1][i]}% · ×${[1,1.5,2.5,5,10,25][i]}</span></p>`).join('')}
   </section>`
 }
 function active(j){
  let obj=j.list[j.target],left=j.list.reduce((a,b)=>a+b.left,0),n=count(j)
  return `<section class="pane run">${scene()}<div class="pad">
   <div class="between"><label>${districts[j.z]} #${j.house}</label>${hp(j.hp,j.max)}</div>
   <div class="between live"><b>${obj.name} · ${obj.need-obj.left}/${obj.need}</b><b class="gold">${money(value(j))} bagged</b></div>
   ${bar(n-left,n)}
   <div class="between"><small>${j.target}/${j.list.length} items</small><small>${left} left · ${money(possible(s,j))} cut</small></div>
   <p role="status" class="${j.hp===1?'red':'lime'}">${esc(s.msg)}</p>
   <div class="loot">${j.list.map((x,i)=>`<div class="between ${!x.left?'done':i===j.target?'taking':''}">${icon(!x.left?Check:i===j.target?Target:Layers3,14)}<span style="color:${colors[x.r]}">${x.name}${x.copies===2?' ×2':''}<small>${rarities[x.r]}</small></span><b>${x.need-x.left}/${x.need}</b> ${money(x.price)}</div>`).join('')}</div>
   <p>${charges(s,j)}</p><div class="pills">${s.bag.length?pills(s):''}</div>
   ${confirm==='quit'?btn('exit:0','Forfeit loot'+(s.bag.includes(7)?' and 5% bank':''),'danger')+' '+btn('cancel','Stay'):btn('askquit','Abandon house','link dim')}
   </div></section>`
 }

 function draw(){
  let j=s.job
  if(j)tab=0
  const now=j?'job':tab===1?'gear'+perm:String(tab)
  const same=pageKey===now
  const scroll=same?root.scrollTop:0
  const focus=same&&root.contains(document.activeElement)?document.activeElement?.dataset?.do:null
  pageKey=now
  const pages=[home,shop,contracts,legacy,guide]
  const content=strip?mini(s):identity(s)+(j?active(j)+overview(s):nav()+pages[tab]())
  root.innerHTML=`<div class="rh plugin ${strip?'inline':'sidebar'}"><div class="shell">
    <div class="warning" role="status">${esc(warning)}</div>${content}
  </div></div>`
  if(!strip){
   if(focus)root.querySelector('[data-do="'+focus+'"]')?.focus({preventScroll:true})
   root.scrollTop=scroll
  }
  let canvas=root.querySelector('canvas')
  if(canvas)paint(canvas,j||plan(s,area*3+choice))
 }
 function act(a,n=0){
  if(a==='up'||a==='down'){
   root.scrollBy({top:(a==='up'?-1:1)*Math.max(95,root.clientHeight-152),behavior:'instant'})
   return
  }
  if(a==='detail'){
   expanded=expanded===n?-1:n
   draw()
   const el=root.querySelector('[data-do="detail:'+n+'"]').parentElement
   const frame=root.getBoundingClientRect(), box=el.getBoundingClientRect()
   if(box.top<frame.top+112)root.scrollTop+=box.top-frame.top-112
   else if(box.bottom>frame.bottom-12)root.scrollTop+=Math.min(box.top-frame.top-112,box.bottom-frame.bottom+12)
   return
  }
  if(a==='group'){expanded=-1;perm=!!n}
  else if(a==='tab'){
    tab=n;confirm='';expanded=-1
    if(n===2)questArea=claimable(s)[0]?.z??s.zone
  }else if(a==='house')choice=n
  else if(a==='zone')area=n
  else if(a==='quest')questArea=n
  else if(a==='sidebar'){
   openPanel().catch(()=>{warning='Use the Open REM HEIST command in RemNote.';draw()})
   return
  }
  else if(a==='askquit'||a==='askprestige')confirm=a.slice(3)
  else if(a==='cancel')confirm=''
  else{
    if(a==='prestige')area=questArea=0
    if(a==='start'||a==='exit')area=Math.min(area,s.zone)
    if(a==='unlock')area=n
    return change([a,n])
  }
  draw()
 }
 function click(e){
   const b=e.target.closest('button[data-do]');if(!b||b.disabled)return
   e.stopPropagation();e.preventDefault()
   let [a,n]=b.dataset.do.split(':');act(a,Number(n||0))
 }
 function select(e){
  if(e.target.dataset.zone==='area'){area=Number(e.target.value);choice=0}
  else if(e.target.dataset.zone==='quests')questArea=Number(e.target.value)
  else return
  draw()
 }
 function keepFocus(e){if(e.target.closest('button'))e.stopPropagation()}
 root.addEventListener('click',click,true);root.addEventListener('change',select);root.addEventListener('mousedown',keepFocus)
 draw()
 return {
  sync(next){
   if(s.job&&!next.job){area=s.job.z;tab=0;choice=0;confirm=''}
   if(next.p>s.p){area=questArea=0;tab=3}
   s=next;draw()
  },
  warn(m){warning=m;let w=root.querySelector('.warning');if(w)w.textContent=warning},
  destroy(){observer?.disconnect();probe?.remove();root.removeEventListener('click',click,true);root.removeEventListener('change',select);root.removeEventListener('mousedown',keepFocus);root.innerHTML=''}
 }
}

