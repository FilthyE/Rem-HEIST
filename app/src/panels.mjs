import {thief,bag,house} from './portraits.mjs'
import {level,need,cut,plan,districts,fee,gates,quests,value,gear,cap,hearts,possible,colors,target,ranks} from './game.mjs'
const coins=n=>'$'+n.toLocaleString('en-US')
const meter=(n,d,kind='')=>`<div class="track ${kind}" role="progressbar" aria-label="${kind==='xpTrack'?'Level XP':'Progress'}" aria-valuemin="0" aria-valuenow="${Math.min(n,d)}" aria-valuemax="${d}"><i style="width:${Math.min(100,n*100/d)}%"></i></div>`
const text=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const action=(k,label,cls='')=>`<button type="button" data-do="${k}" class="${cls}">${label}</button>`
const sum=(j,k)=>j.list.reduce((n,x)=>n+x[k],0)
function levelBar(s){
 const n=level(s),x=s.xp-need(n),m=need(n+1)-need(n)
 return `<div class="rp-line"><b>Level ${n}${s.p?' · P'+s.p:''}</b><small>${n===cap(s)?'MAX':+x.toFixed(2)+' / '+m+' XP'}</small></div>
 ${meter(n===cap(s)?m:x,m,'xpTrack')}`
}
export function identity(s){
 const z=s.job?.z??s.zone
 return `<section class="agentCard">${thief}<div class="rp-info">
  <div class="rp-line"><b class="rp-title">REM <em>HEIST</em></b><strong class="gold">${coins(s.cash)}</strong></div>
  ${levelBar(s)}
  <div class="rp-line"><small>${s.reviews.toLocaleString()} cards · ${s.total} cleared · ${s.streak} streak</small><small>${districts[z]} · ${cut(s)}% cut</small></div>
  </div></section>`
}

export const hp=(n,max=n)=>`<span class="pulse" aria-label="${n} of ${max} hearts">${'♥'.repeat(n)}<span>${'♥'.repeat(max-n)}</span></span>`
export const resultTitle=r=>r.quit?'Abandoned':r.k===1?'House cleared':r.k?'Smoke escape':'Caught'
export const moneyChange=r=>{let n=r.paid-(r.penalty||0);return n?(n>0?' +':' −')+coins(Math.abs(n)):''}
export const charges=(s,j)=>[...[0,1].filter(i=>s.bag.includes(i)).map(i=>['Mask','Jammer'][i]+' ×'+j.charges[i]),...(s.perks.includes(4)?['Sense ×'+j.sense]:[]),...(s.perks.includes(0)?['Life ×'+j.rescue]:[])].join(' · ')
export function mini(s){
 const j=s.job,r=s.result,z=s.lastZone,code=z*3,h=j||plan(s,code),x=h.list[h.target]
 const ready=quests(s).filter(q=>q.n>=q.goal&&!s.claimed.includes(q.id)).length
 const player=`<div class="rp-part player">${thief}<div class="rp-info">
  ${levelBar(s)}
  <div class="rp-line"><b class="gold">${coins(s.cash)}</b><small>${s.streak?'◆ '+s.streak+' streak':'P'+s.p+' · '+ranks[Math.min(6,s.p)]}</small></div>
  </div></div>`
 const scene=j?`<div class="rp-part location">${house}<div class="rp-info">
  <div class="rp-line"><b>${districts[j.z]} #${j.house}</b>${hp(j.hp,j.max)}</div>
  ${meter(sum(j,'need')-sum(j,'left'),sum(j,'need'))}
  <div class="rp-line"><small style="color:${colors[x.r]}">${x.name} · ${x.need-x.left}/${x.need}</small><small>${sum(j,'left')} left</small></div>
  </div></div>`:`<div class="rp-part location">${r?.k?bag:house}<div class="rp-info">
   <div class="rp-line"><b>${districts[z]} #${h.house}</b>${hp(h.hp)}</div>
   <div class="rp-line nextjob"><small>${sum(h,'need')} correct · ${h.list.length} items</small><b class="gold">${coins(possible(s,h))} cut</b></div>
  </div></div>`
 const status=j?text(s.msg):r?resultTitle(r)+moneyChange(r)+(r.perfect?' · Perfect':r.last?' · Last heart':!r.k?' · XP kept':''):'Ready to study'
 return `<div class="tracker">
 <div class="rp-grid">${player}${scene}<div class="rp-acts">${j?'':action('start:'+code,'Start house ›','primary')}${action('sidebar',j?'Details ›':'Hideout ›','rp-open')}</div></div>
 <div role="status" class="rp-foot">
 <span class="${j?j.hp===1?'red':'lime':r&&!r.k?'red':'lime'}">${status}</span>
 ${j?`<span>${charges(s,j)}</span><span>${j.target}/${j.list.length} items · ${coins(possible(s,j))} cut</span>`:`<span>${level(s)>=target(s)?'★ Prestige ready':ready?ready+' quest'+(ready>1?'s':'')+' ready':s.bag.includes(7)?'High Roller · 5% at risk':s.bag.length+' equipped · '+cut(s)+'% share'} · ${s.reviews} cards</span>`}</div></div>`
}

export function overview(s){
 const z=s.job?.z??s.zone
 const available=quests(s).filter(q=>!s.claimed.includes(q.id))
 const tasks=[...available.filter(q=>q.n>=q.goal),...available.filter(q=>(q.z===z||q.z===13)&&q.n<q.goal)].slice(0,2)
 const upcoming=s.zone+1
 const goal=upcoming<13&&gates[upcoming]<=cap(s)?districts[upcoming]+' · Level '+gates[upcoming]+' + '+coins(fee(s,upcoming)):'Prestige '+(s.p+1)+' · Level '+target(s)
 return `<div class="dashboard">
 <div class="rp-line"><label>Next goal</label><b>${goal}</b></div>
 ${tasks.map(q=>`<div class="rp-quest">
  <div class="rp-line"><b>${q.title} · ${districts[q.z]||['Daily','Weekly','Lifetime'][q.z-13]}</b><strong class="gold">+${coins(q.reward)}</strong></div>
  <div class="rp-line"><small>${Math.min(q.n,q.goal)} / ${q.goal} ${q.desc}</small>${q.n>=q.goal?(!s.job?action('claim:'+q.id,'Claim','rp-claim'):'<small class="lime">Ready at hideout</small>'):''}</div>
  ${meter(q.n,q.goal)}
 </div>`).join('')}
 </div>`
}
