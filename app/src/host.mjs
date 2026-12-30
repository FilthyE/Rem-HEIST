import {key,step,fresh,valid,migrate} from './game.mjs'
export const channel=key+'-act',response=key+'-sync';
const permitted=new Set('start buy bring use claim unlock prestige exit perk auto'.split(' '));
const normalize=score=>typeof score==='string'&&score.trim()?({AGAIN:0,FORGOT:0,HARD:0.5,GOOD:1,EASY:1.5}[score.toUpperCase()]??Number(score)):score;
export function host(plugin,events){
 let tasks=Promise.resolve(),dropping=false,current=null;
 const listen=(ev,k,fn)=>{plugin.event.addListener(ev,k,fn);return ()=>plugin.event.removeListener(ev,k,fn)};
 async function commit(a,nonce){
  const stored=await plugin.storage.getSynced(key);
  if(stored!=null&&!valid(stored))throw Error('Existing REM HEIST save is incompatible');
  if(stored&&stored.v<3&&!a){
   const backup=key+'-before-2-1'
   if(!(await plugin.storage.getSynced(backup)))await plugin.storage.setSynced(backup,stored)
  }
  const prev=current&&(!stored||current.serial>stored.serial)?current:(stored||fresh());
  if(nonce&&prev.recent.includes(nonce))return;
  const state=migrate(JSON.parse(JSON.stringify(prev)));
  if(a){
   step(state,a);
   if(nonce)state.recent=[...state.recent,nonce].slice(-28)
  }
  if(!a&&stored?.v===3)return;
  await plugin.storage.setSynced(key,state);
  current=state;
  try{await plugin.messaging.broadcast({channel:response,serial:state.serial,nonce})}catch{}
 }
 function schedule(a,n){
  if(dropping)return;
  tasks=tasks.then(async()=>{
   if(typeof a==='function')return a()
   return commit(a,n)
  }).catch(async e=>{console.error('REM HEIST save error',e);try{await plugin.app.toast('REM HEIST could not save this action. Check plugin sync.')}catch{}})
 }
 const command=msg=>{
  if(msg?.channel!==channel||typeof msg.nonce!=='string'||!Array.isArray(msg.a)||!permitted.has(msg.a[0])||msg.a.length>2)return;
  if(msg.a.length===2&&!['string','number'].includes(typeof msg.a[1]))return;
  schedule(msg.a,'a'+msg.nonce.slice(0,80))
 };
 const recent=new Map();
 function reviewed(e){
  let score=normalize(e?.score??e?.interactionScore??e?.repetition?.score);
  if(e?.skipped===true||e?.isSkipped===true||e?.skip===true)return;
  let card=String(e?.cardId??e?.card?._id??e?.queueItem?.cardId??''),rid=e?.reviewId??e?.eventId??e?.repetitionId;
  const now=Date.now();
  if(card){
   let before=recent.get(card);if(before&&now-before<550&&!rid)return;
   recent.set(card,now);if(recent.size>32)recent.delete(recent.keys().next().value)
  }
  if([0,.5,1,1.5].includes(score)){
   schedule(['review',card,score],rid?'r'+String(rid).slice(-70):null)
  }else if(score==null&&card&&plugin.card?.findOne){
   schedule(async()=>{
    for(let delay of [90,260]){
     await new Promise(resolve=>setTimeout(resolve,delay))
     const c=await plugin.card.findOne(card)
     const rep=c?.repetitionHistory?.reduce((a,b)=>a&&a.date>b.date?a:b,null)
     if(rep&&Math.abs(now-rep.date)<2200&&[0,.5,1,1.5].includes(rep.score)){
      return commit(['review',card,rep.score],'h'+rep.date+'-'+card.slice(-28))
     }
    }
   })
  }
 }
 const end=[listen(events.QueueCompleteCard,undefined,reviewed),listen(events.MessageBroadcast,channel,command),listen(events.MessageBroadcast,undefined,command)];
 schedule(null,null);
 return {flush:()=>tasks,dispose(){dropping=true;end.forEach(f=>f());return tasks}}
}
