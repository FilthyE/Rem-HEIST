
export const key='remheist-v1'
export const districts=['Trailer Park','Suburbs','Wealthy Hills','Mansions','Luxury Estates','Celebrity Homes','Private Islands','Billionaire Row','Royal Estates','Black Vault','Phantom District','Sovereign City','Underground Empire']
export const gates=[1,26,51,76,101,126,151,176,201,251,301,401,501]
export const fees=[0,1500,5000,15000,30000,60000,100000,175000,300000,500000,1000000,2500000,5000000]
const bounds=[10,18,25,35,45,55,65,75,90,110,140,175,220,260]
const rates=[9,24,62,120,205,350,545,820,1420,2200,3500,6500,10000]
export const hearts=z=>Math.max(1,4-Math.floor(z/2))
export const runs=['Corner house','Blue house','End house']
export const rarities=['Common','Uncommon','Rare','Epic','Legendary','Mythic']
export const colors=['#cccbde','#9ad999','#75bbff','#cf94ff','#ffb453','#ff7185']
const loot=['Wallet','Earrings','Radio','Camera','Watch','Vinyl','Laptop','Painting','Console','Pearls','Sapphire','Crown','Gold bar','Ruby idol','Moonstone','Royal mask','Black diamond','Sun relic','Astral ring','Silver harp','Dragon egg','Crystal rose','Star atlas','Gilded violin','Opal dagger','Ivory chess set','Jade panther','Meteorite','Night pearl','Amber key','Velvet seal','Phoenix crest','Ancient coin']
const entry=(name,desc,effects,prices,unit='%',gate=1)=>({name,desc,effects,prices,unit,gate})
export const gear=[
entry('Ghost Mask','Blocks the first misses before any other gear fires. Protected misses still break streaks and perfect runs.',[1,2,3,4],[180,4200,9800,18000],' blocks',1),
entry('Signal Jammer','Cancels the police call when you would drop to one heart. In one-heart houses it intercepts the final call.',[1,2,3,4],[480,1900,7900,24000],' calls',5),
entry('Smoke Bomb','Escape on capture with part of your cut on bagged loot. Stacks with Insurance up to 100%.',[10,20,35,50],[360,1200,5500,16000]),
entry('Master Gloves','Shortens each job by this percentage, rounded to the nearest card. Item values stay the same.',[5,10,15,20],[950,3500,12500,26000], '%',8),
entry('Lucky Coin','Chance to double the value of each secured item. The copy costs no cards and counts as one extra collectible.',[2,4,7,10],[1800,5500,15000,34000],'%',20),
entry('Silent Headset','Restore one lost heart after this many consecutive correct answers in a house. Repeats while the streak lasts.',[25,20,15,10],[550,2700,7990,22500],' cards',5),
entry('Tactical Watch','Earn extra XP for each item secured, even if the house later fails. Duplicates give no extra XP.',[1,2,3,5],[1000,4600,13800,31000],' XP',12),
entry('High Roller','Boost payout on a clear. Getting caught or abandoning costs 5% of banked cash, even with Smoke. Equip manually.',[15,25,40,60],[2100,6700,18500,40000],'%',25)]
export const permanent=[
entry('Professional Negotiator','Keep a bigger share of every sale. On $1,000 of loot, stage IV pays $300 before bonuses.',[20,22,25,30],[750,3500,12000]),
entry('Fast Learner','Boost base XP for every correct answer. Fractional XP carries forward.',[0,10,20,35],[1000,5000,15000]),
entry('Fortune Hunter','Chance to improve each item by one rarity tier.',[2,5,10,15],[600,3000,9000]),
entry('Appraiser','Raise the value of each item before your share is calculated.',[0,5,10,20],[800,4000,14000]),
entry('Insurance','Recover this share of your cut on bagged items when caught.',[0,5,10,20],[500,2500,8000]),
entry('Perfectionist','Bonus cash on a clear with zero incorrect answers, including protected mistakes.',[5,10,20,35],[900,4500,16000]),
entry('Momentum','Earn bonus XP every ten consecutive correct answers during jobs. Continues across houses. A miss resets it.',[2,4,6,10],[800,4000,14000],' XP'),
entry('Offshore Account','Keep part of your cash after prestige. Adds to Hidden Pocket.',[0,5,10,15],[1250,6000,18000])]
export const perks=[
['Second Chance','Survive a final miss once per house with one heart.',3],
['Black Market','Add 5 percentage points to your pay cut.',3],
['Fast Track','Add 15% base XP per correct review.',2],
['Hidden Pocket','Keep 25% of your bank at prestige.',2],
['Sixth Sense','Ignore one alert per house after gadgets run out.',2],
['Master Thief','Add 10% to the chance of doubling each item.',3],
['Golden Touch','Double the value of Rare or better items.',3],
['Inside Connection','Spend 15% less on district passes.',2],
['Smuggler','Equip one additional gadget.',4],
['Immortal','Keep the first equipped stage IV gadget when you prestige.',5]]
export const ranks=['Rookie','Professional','Mastermind','Kingpin','Legend','Phantom','Untouchable']
const has=(s,i)=>s.perks.includes(i)
export const target=s=>[100,200,300,500,750,1000][s.p]??1000+250*(s.p-5)
export const cap=s=>s.p<3?target(s):Infinity
export function need(l){let n=Math.min(99,l-1);return Math.round(10*n+.54*n*n+Math.max(0,l-100)*100)}
export function level(s){let n=s.xp>=need(100)?100+Math.floor((s.xp-need(100))/100):1;while(n<100&&s.xp>=need(n+1))n++;return Math.min(n,cap(s))}
export const slots=s=>2+Math.min(s.p,2)+Number(has(s,8))+Number(!!s.rig)
export const bonus=(s,i)=>permanent[i].effects[s.skills[i]-1]
export const cut=s=>bonus(s,0)+(has(s,1)?5:0)
export const fee=(s,z)=>Math.round(fees[z]*(has(s,7) ? .85 : 1))
export const carry=s=>bonus(s,7)+(has(s,3)?25:0)
export const price=(s,i,perm=false)=>perm?permanent[i].prices[s.skills[i]-1]:gear[i].prices[s.gears[i]]
export const required=(s,i)=>Math.max(gear[i].gate,[1,15,35,60][s.gears[i]])
export const fx=(s,i)=>s.bag.includes(i)?gear[i].effects[s.gears[i]-1]||0:0
export const value=j=>j.list.filter(x=>!x.left).reduce((a,b)=>a+b.price,0)
const zeros=n=>Array(n).fill(0)
export function fresh(){return {v:3,serial:0,recent:[],cash:0,xp:0,p:0,bag:[],perks:[],stars:0,zone:0,job:null,result:null,clears:zeros(13),clean:zeros(13),items:zeros(13),claimed:[],reviews:0,correct:0,total:0,fails:0,msg:'',roll:0,gears:zeros(8),skills:Array(8).fill(1),streak:0,best:0,mythic:0,earned:0,collection:zeros(6),periods:{},lastZone:0}}
export const valid=s=>Array.isArray(s?.recent)&&(s.v===1&&s.clears?.length===8||s.v===3&&s.clears?.length===13&&s.gears?.length===8&&s.skills?.length===8||s.v===2&&s.clears?.length===13&&s.gears?.length===14&&s.skills?.length===10)
export function migrate(old){
 if(old.v===3)return old
 const gearIds=[3,1,2,4,7,8,9,12],skillIds=[0,1,2,3,4,6,7,8]
 if(old.v===2){
  // Prior saves record stages but not discounts. Credit each purchased stage at full price.
  const retired={0:[180,1250,5200,17000],5:[1400,4800,14500,33000],6:[900,4500,12900,27000],10:[1650,4500,13000,27000],11:[1200,3800,11000,28500],13:[2500,9000,25000,52000]}
  const sum=(xs,n)=>xs.slice(0,Math.max(0,n)).reduce((a,b)=>a+b,0)
  let refund=sum([1500,6000,18000],old.skills[5]-1)+sum([850,4000,14000],old.skills[9]-1)
  for(const [id,xs] of Object.entries(retired))refund+=sum(xs,old.gears[id])
  const s={...old,v:3,cash:old.cash+refund,refund,gears:gearIds.map(i=>old.gears[i]),skills:skillIds.map(i=>old.skills[i]),bag:old.bag.map(i=>gearIds.indexOf(i)).filter(i=>i>=0)}
  if(old.legacyDecoy)s.gears[0]=Math.max(1,s.gears[0])
  if(old.job)s.job={...old.job,charges:gearIds.map(i=>old.job.charges[i]||0)}
  return s
 }
 let s=fresh()
 for(const k of ['serial','recent','cash','p','reviews','correct','total','fails','claimed','roll'])s[k]=old[k]??s[k]
 for(const k of ['clears','clean','items'])s[k].splice(0,8,...old[k])
 const prior=n=>Math.round(10*(n-1)+.014*(n-1)**2)
 let n=1;while(n<325&&old.xp>=prior(n+1))n++
 s.xp=Math.min(need(cap(s)),need(n)+old.xp-prior(n))
 s.legacyBest=n
 s.zone=s.lastZone=Math.min(old.zone,gates.findLastIndex(g=>g<=cap(s)))
 
 s.stars=3*old.stars
 for(let i of old.owned)if(gearIds.includes(i))s.gears[gearIds.indexOf(i)]=i===2?4:1
 if(old.owned.includes(0)){s.refund=180;s.cash+=180}
 s.rig=old.owned.includes(5)
 if(old.owned.includes(6))s.skills[0]=3
 if(old.perks.includes(0)){s.legacyDecoy=true;s.gears[0]=1}
 for(let i of [1,2,3])if(old.perks.includes(i))s.perks.push([0,8,1,2][i])
 s.bag=old.bag.map(i=>gearIds.indexOf(i)).filter(i=>i>=0)
 if(old.job){
  let j=old.job
  s.job={...j,max:hearts(j.z),hp:Math.max(1,hearts(j.z)-j.alert),chain:0,charges:zeros(8),rescue:0,sense:0,list:j.list.map(x=>({...x,r:0}))}
  for(let i of j.tools)if([1,3].includes(i))s.job.charges[gearIds.indexOf(i)]=1
 }
 s.result=old.result||null
 return s
}
export function plan(s,code){
 const z=Math.floor(code/3),style=code%3
 let seed=104729+s.roll*2827+code*731+s.p*7123
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const base=bounds[z]+Math.round((bounds[z+1]-bounds[z])*(style+rand())/3)
 const cards=Math.round(base*(100-fx(s,3))/100),len=4+Math.floor(z*.6)+(style===2?1:0)
 const pool=loot.slice(z,2*z+7),list=[],charges=zeros(8)
 let left=cards
 for(let k=0;k<len;k++){
  const name=pool.splice(Math.floor(rand()*pool.length),1)[0]
  const amount=k===len-1?left:Math.max(1,Math.min(left-len+k+1,Math.round(left/(len-k)*(.75+rand()*.5))))
  left-=amount
  const roll=rand()*100
  let r=[60,85,95,99,99.9].filter(v=>v<=roll).length
  if(rand()*100<bonus(s,2))r=Math.min(5,r+1)
  const price=Math.round(base/len*rates[z]*(.9+rand()*.2)*[1,1.5,2.5,5,10,25][r]*(1+bonus(s,3)/100)*(has(s,6)&&r>=2?2:1))
  list.push({name,r,price,need:amount,left:amount})
 }
 for(let i of [0,1])charges[i]=fx(s,i)
 return {z,style,house:10+30*style+Math.floor(rand()*30),max:hearts(z),hp:hearts(z),alert:0,errors:0,target:0,chain:0,charges,rescue:+has(s,0),sense:+has(s,4),list}
}


function dates(now=new Date()){
 const day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)
 return [day,Math.floor((day+3)/7)]
}
function refresh(s,now){
 dates(now).forEach((id,i)=>{
  if(s.periods[i]?.id===id)return
  s.periods[i]={id,counts:zeros(5)}
  s.claimed=s.claimed.filter(x=>Math.floor(x/5)!==20+i)
 })
}
export function quests(s,now){
 const all=[]
 function add(id,z,title,n,goal,desc,cash){all.push({id,z,title,n,goal,desc,reward:Math.round(cash*1.10)})}
 districts.forEach((_,z)=>{
  const data=[['Night shift',s.clears[z],4,'clears'],['Collector',s.items[z],45,'items bagged'],['Untouchable',s.clean[z],1,'perfect clear'],['Local legend',s.clears[z],12,'clears']]
  data.forEach((a,i)=>add(z*4+i,z,...a,15*(i+1)*(z+1)**2))
 })
 const groups=[
 [['Warm up',100,'correct'],['Triple play',3,'clears'],['Full bag',20,'items'],['No trace',1,'perfect clear'],['Focus',15,'in a row']],
 [['Marathon',1000,'correct'],['Night owl',35,'clears'],['Purple rain',5,'Epic or higher'],['Flawless',10,'perfect clears'],['Big payday',10000,'cash earned']],
 [['Scholar',10000,'correct'],['Veteran',100000,'correct'],['Hidden gem',1,'Mythic item'],['Millionaire',1000000,'lifetime cash'],['Master thief',1000,'clears'],['Kingpin',3,'prestiges']]]
 const d=dates(now)
 groups.forEach((group,k)=>{
  const a=k===2?[s.correct,s.correct,s.mythic,s.earned,s.total,s.p]:s.periods[k]?.id===d[k]?s.periods[k].counts:zeros(5)
  group.forEach(([t,g,l],i)=>add(100+k*5+i,13+k,t,a[i],g,l,[[25,20,20,30,35],[250,200,150,250,200],[5000,50000,2000,20000,10000,15000]][k][i]))
 })
 return all
}
export const possible=(s,j)=>Math.floor(j.list.reduce((a,b)=>a+b.price,0)*cut(s)/100*(1+fx(s,7)/100))
export function step(s,[a,i,score],now=new Date(),random=Math.random){
 const j=s.job
 s.serial++;s.msg=''
 refresh(s,now)
 const daily=s.periods[0].counts,weekly=s.periods[1].counts
 const xp=x=>{s.xp=Math.min(need(cap(s)),Math.round((s.xp+x)*100)/100)}
 function finish(win,quit=false){
  const gross=value(j),perfect=win&&!j.errors,last=win&&j.hp===1&&j.max>1&&j.alert>0
  const plus=(perfect?bonus(s,5):0)+(last?10:0)+fx(s,7)
  const recovered=gross*Math.min(100,fx(s,2)+bonus(s,4))/100
  const penalty=!win&&fx(s,7)?Math.ceil(s.cash*.05):0
  const paid=quit?0:Math.floor((win?gross*(1+plus/100):recovered)*cut(s)/100)
  s.result={z:j.z,house:j.house,gross,paid,k:win?1:!quit&&fx(s,2) ? .5 : 0,quit,share:cut(s),errors:j.errors,items:j.list.filter(x=>!x.left).length,perfect,last,penalty,plus:win?plus:0}
  if(win){
   s.clears[j.z]++;s.total++;daily[1]++;weekly[1]++;xp(3)
   if(perfect){s.clean[j.z]++;daily[3]++;weekly[3]++}
  }else{s.fails++;s.streak=0}
  s.cash+=paid-penalty;s.earned+=paid;weekly[4]+=paid;s.job=null
 }
 if(a==='review'){
  s.reviews++
  if(!j)return
  if(score===0){
   j.errors++;s.streak=0;j.chain=0
   let g=j.charges[0]?0:j.charges[1]&&j.hp<=2?1:-1
   if(g>=0){j.charges[g]--;s.msg=gear[g].name+' blocked a miss';return}
   if(j.sense){j.sense--;s.msg='Sixth Sense blocked a miss';return}
   if(j.hp===1&&j.rescue){j.rescue--;s.msg='Second Chance saved the haul';return}
   j.hp--;j.alert=j.max-j.hp
   if(!j.hp)finish(false)
   else s.msg=j.hp===1?'Police called · last heart':j.hp===2?'Noticed':'Suspicious'
   return
  }
  s.correct++;s.streak++;j.chain++;s.best=Math.max(s.best,s.streak)
  daily[0]++;weekly[0]++;daily[4]=Math.max(daily[4],Math.min(daily[0],s.streak))
  const gain=1+(bonus(s,1)+(has(s,2)?15:0))/100+(s.streak%10===0?bonus(s,6):0)
  xp(gain)
  let event=''
  if(fx(s,5)&&j.chain%fx(s,5)===0&&j.hp<j.max){j.hp++;j.alert--;event='Headset restored ♥'}
  let steps=1
  s.msg=event||'+1 card · '+j.list[j.target].name
  while(steps-->0&&s.job){
   let x=j.list[j.target]
   if(--x.left===0){
    const copies=random()*100<fx(s,4)+(has(s,5)?10:0)?2:1
    x.price*=copies;x.copies=copies
    s.items[j.z]+=copies;s.collection[x.r]+=copies;daily[2]+=copies
    if(x.r>=3)weekly[2]+=copies
    if(x.r===5)s.mythic+=copies
    xp(fx(s,6))
    s.msg=x.name+(copies===2?' ×2':'')+' secured'
    if(++j.target===j.list.length)finish(true)
   }
  }
  return
 }
 if(!Number.isInteger(i)||i<0)return
 if(j){if(a==='exit')finish(false,true);return}
 if(a==='start'&&Math.floor(i/3)<=s.zone){
  s.job=plan(s,i);s.lastZone=s.job.z;s.roll++;s.result=null;s.msg='Undetected · Rate a card'
 }
 if(a==='unlock'&&i===s.zone+1&&level(s)>=gates[i]&&s.cash>=fee(s,i)){
  s.cash-=fee(s,i);s.zone=i;s.lastZone=i
 }
 if(a==='buy'&&gear[i]&&s.gears[i]<4&&s.cash>=price(s,i)&&level(s)>=required(s,i)){
  s.cash-=price(s,i);s.gears[i]++
  if(i!==7&&s.gears[i]===1&&s.bag.length<slots(s))s.bag.push(i)
 }
 if(a==='skill'&&permanent[i]&&s.skills[i]<4&&s.cash>=price(s,i,true)){
  s.cash-=price(s,i,true);s.skills[i]++
 }
 if(a==='bring'&&s.gears[i]){
  if(s.bag.includes(i))s.bag=s.bag.filter(g=>g!==i)
  else if(s.bag.length<slots(s))s.bag.push(i)
 }
 if(a==='perk'&&perks[i]&&s.stars>=perks[i][2]&&!has(s,i)){s.stars-=perks[i][2];s.perks.push(i)}
 if(a==='claim'){
  const q=quests(s,now).find(q=>q.id===i)
  if(q&&q.n>=q.goal&&!s.claimed.includes(i)){s.claimed.push(i);s.cash+=q.reward;s.earned+=q.reward}
 }
 if(a==='prestige'&&level(s)>=target(s)){
  const keep=has(s,9)?s.bag.find(g=>s.gears[g]===4):undefined
  const cash=Math.floor(s.cash*carry(s)/100)
  Object.assign(s,{cash,p:s.p+1,xp:0,zone:0,lastZone:0,result:null,streak:0,gears:zeros(8),bag:[],refund:0,rig:false,stars:s.stars+3,claimed:s.claimed.filter(n=>n>=100),clears:zeros(13),items:zeros(13),clean:zeros(13)})
  if(s.legacyDecoy){s.gears[0]=1;s.bag.push(0)}
  if(keep!==undefined){s.gears[keep]=4;if(!s.bag.includes(keep))s.bag.push(keep)}
 }
}

