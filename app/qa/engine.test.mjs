
import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,plan,step,level,need,fee,quests,valid,value,cut,slots,migrate,target,price,possible,hearts} from '../src/game.mjs'
import {host,channel} from '../src/host.mjs'
const start=(s,z=0)=>step(s,['start',3*z])
const rate=(s,score=1,rand=1)=>step(s,['review','',score],new Date(),()=>rand)
const miss=(s,n=1)=>{while(n-->0)rate(s,0)}
const clear=s=>{while(s.job)rate(s)}
test('V1 save with Level 2, $35, 7 XP and 17 reviews upgrades exactly once',()=>{
 const old={v:1,cash:35,reviews:17,xp:17,p:0,gears:[],owned:[],bag:[],perks:[],zone:0,claimed:[],recent:[],serial:19,stars:0,clears:Array(8).fill(0),clean:Array(8).fill(0),items:Array(8).fill(0)}
 let s=migrate(old);assert.ok(valid(s));assert.equal(level(s),2);assert.equal(s.xp-need(2),7);assert.equal(s.cash,35);assert.equal(s.reviews,17);assert.equal(migrate(s),s)
 old.job={z:0,target:0,list:[{name:'Radio',need:3,left:1,price:29}],alert:2,errors:2,tools:[]}
 s=migrate(old);assert.equal(s.job.hp,2);clear(s);assert.equal(s.total,1)
})
test('Hearts 4 4 3 3 2 2 1 1 through all districts',()=>{
 for(const [i,h] of [4,4,3,3,2,2,1,1,1,1,1,1,1].entries()){
  const s=fresh();s.zone=i;start(s,i);miss(s,h-1);assert.equal(s.job.hp,1);miss(s);assert.equal(s.job,null);assert.equal(s.xp,0);assert.equal(s.fails,1)
 }
})
test('9 effective chances in a single-heart house, no XP or perfect clear on protected misses',()=>{
 const s=fresh();s.zone=7;s.bag=[1,0];s.gears[1]=4;s.gears[0]=3;s.perks=[0]
 start(s,7);miss(s,8);assert.equal(s.job.hp,1);miss(s);assert.equal(s.job,null);assert.equal(s.xp,0)
 start(s,7);miss(s);clear(s);assert.equal(s.result.perfect,false);assert.equal(s.result.last,false)
})
test('Police call interception and last-heart bonus',()=>{
 let s=fresh();s.gears[1]=1;s.bag=[1];start(s);miss(s,3);assert.equal(s.job.hp,2);miss(s);clear(s);assert.equal(s.result.plus,10)
 s.zone=6;start(s,6);miss(s);assert.equal(s.job.hp,1);miss(s);assert.equal(s.job,null)
})
test('Permanent cut and fractional XP track stages. Purchases are blocked on jobs.',()=>{
 const s=fresh();s.cash=1e6
 for(const n of [20,22,25,30]){assert.equal(cut(s),n);step(s,['skill',0]);step(s,['skill',1])}
 start(s);step(s,['buy',0]);assert.equal(s.gears[0],0)
 rate(s);rate(s);assert.equal(s.xp,2.7);miss(s);assert.equal(s.streak,0);clear(s);assert.equal(s.cash>0,true)
})
test('Prestige requires each gate, resets gear but keeps skills and unlocks endless leveling',()=>{
 let s=fresh();s.skills[1]=3;s.skills[7]=4
 for(const l of [100,200,300]){
  s.cash=1000;s.gears[0]=3;s.bag=[0];s.zone=2;s.xp=need(l)-1
  step(s,['prestige',0]);assert.equal(level(s),l-1);s.xp=need(l+1);assert.equal(level(s),l)
  step(s,['prestige',0]);assert.equal(s.cash,150);assert.equal(s.skills[1],3);assert.equal(s.gears[0],0);assert.equal(s.zone,0);assert.equal(level(s),1)
 }
 assert.equal(s.stars,9);assert.equal(slots(s),4);s.xp=need(2500);assert.equal(level(s),2500)
 step(s,['perk',8]);assert.equal(slots(s),5);assert.equal(s.stars,5)
})
test('District fees, level gates and no skipping',()=>{
 const s=fresh();s.cash=2000;s.xp=need(25);step(s,['unlock',1]);assert.equal(s.zone,0)
 s.xp=need(26);step(s,['unlock',1]);assert.equal(s.zone,1);assert.equal(s.cash,500)
 s.xp=need(90);step(s,['unlock',3]);assert.equal(s.zone,1)
})
test('Unique offers, reliable quotes and no empty items, all zones with gloves',()=>{
 let s=fresh();s.bag=[3];s.gears[3]=4
 for(let r=0;r<50;r++)for(let i=0;i<39;i++){
  s.roll=r;let j=plan(s,i);assert.ok(j.list.every(x=>x.name&&x.left>0&&x.price>0));assert.equal(new Set(j.list.map(x=>x.name)).size,j.list.length)
 }
 s.zone=12;const quote=possible(s,plan(s,36));start(s,12);miss(s);assert.equal(s.cash,0)
 start(s);miss(s);const base=possible(s,s.job);clear(s);assert.equal(base,s.cash)
})
test('Headset heals, Watch grants XP and charges stay spent',()=>{
 const s=fresh();s.zone=5;s.bag=[0,5,6];s.gears.fill(4);s.gears[0]=1;start(s,5)
 miss(s,2);assert.equal(s.job.hp,1);for(let i=0;i<20;i++)rate(s)
 assert.equal(s.job.hp,2);assert.equal(s.job.charges[0],0);assert.ok(s.xp>22)
 const rem=()=>s.job.list.reduce((n,x)=>n+x.left,0)
 let n=rem();rate(s,1,0);assert.equal(rem(),n-1)
})
test('Recovery only on secured loot. Roller penalty charged once.',()=>{
 const s=fresh();s.cash=1000;s.gears.fill(4);s.bag=[2,7];start(s)
 while(!s.job.target)rate(s)
 const v=value(s.job);miss(s,4);assert.equal(s.cash,950+Math.floor(.1*v));assert.equal(s.total,0)
})
test('Quests pay once, day and week reset separately',()=>{
 let s=fresh(),d=new Date(2026,11,30)
 for(let i=0;i<100;i++){if(!s.job)step(s,['start',0],d);step(s,['review','',1],d)}
 const cash=s.cash;step(s,['claim',100],d);step(s,['claim',100],d)
 if(s.job){step(s,['exit',0],d);step(s,['claim',100],d);step(s,['claim',100],d)}
 assert.equal(s.cash,cash+28)
 const q=quests(s,new Date(2026,11,31));assert.equal(q.find(x=>x.id===100).n,0);assert.equal(q.find(x=>x.id===105).n,100)
})

test('Plugin accepts real queue scores, skips duplicates and has a grade-history fallback.',async()=>{
 let state=null,cb={}
 let plugin={event:{addListener:(k,_,f)=>cb[k]=f,removeListener(){}},storage:{getSynced:async()=>state,setSynced:async(_,s)=>{state=s}},messaging:{broadcast:async()=>{}},card:{findOne:async()=>({repetitionHistory:[{score:0,date:Date.now()}]})}}
 const h=host(plugin,{QueueCompleteCard:'q',MessageBroadcast:'msg'})
 cb.msg({channel,nonce:'start1',a:['start',0]})
 cb.q({reviewId:'1',score:'HARD'});cb.q({reviewId:'1',score:'HARD'})
 cb.q({score:0.01});cb.q({score:2});cb.q({score:0,skipped:true})
 cb.q({cardId:'test'})
 await h.flush()
 assert.equal(state.job.alert,1);assert.equal(state.xp,1);assert.equal(state.reviews,2)
 await h.dispose()
})

test('V2 migration preserves the current character and credits every retired stage once',()=>{
 const old={...fresh(),v:2,xp:need(3)+4,cash:35,reviews:25,total:1,gears:Array(14).fill(0),skills:Array(10).fill(1)}
 const base=migrate(old)
 assert.equal(base.cash,35);assert.equal(base.total,1);assert.equal(level(base),3);assert.equal(base.reviews,25)
 Object.assign(old,{gears:[2,1,2,4,3,1,1,2,1,3,1,1,4,1],skills:[4,3,3,1,2,3,2,4,3,2],bag:[3,0,12],perks:[1,2],job:{charges:[1,0,0,3,...Array(10).fill(0)]}})
 const s=migrate(old)
 assert.equal(s.cash,35+180+1250+1400+900+1650+1200+2500+1500+6000+850)
 assert.deepEqual(s.bag,[0,7]);assert.deepEqual(s.gears,[4,1,2,3,2,1,3,4])
 assert.deepEqual(s.skills,[4,3,3,1,2,2,4,3])
 assert.equal(s.job.charges[0],3);assert.deepEqual(s.perks,[1,2]);assert.equal(migrate(s).cash,s.cash)
})
test('Ghost Mask starts at level 1 and Lucky Coin duplicates loot',()=>{
 const s=fresh();s.cash=180;step(s,['buy',0]);assert.deepEqual(s.bag,[0]);assert.equal(s.cash,0)
 s.gears[4]=4;s.bag.push(4);start(s);const first=s.job.list[0],v=first.price
 while(first.left)rate(s,1,0)
 assert.equal(first.price,2*v)
})
