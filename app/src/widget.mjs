import React from 'react'
import {renderWidget,usePlugin,AppEvents} from '@remnote/plugin-sdk'
import {mount} from './remnote.mjs'
import {key,valid,step,migrate} from './game.mjs'
import {response} from './host.mjs'
function Game(){
 const p=usePlugin(),el=React.useRef(null);
 React.useEffect(()=>{
  let stopped=false,view,last=-1,busy=false,timer;
  const listeners=[];
  function watch(id,k,fn){p.event.addListener(id,k,fn);listeners.push(()=>p.event.removeListener(id,k,fn))}
  async function send(a){
   if(busy||stopped)return
   busy=true
   view.warn(a[0]==='start'?'Starting house…':'Saving…')
   const timeout=setTimeout(()=>view?.warn('Still waiting for RemNote. Check your connection before rating a card.'),4500)
   try{
    const prev=await p.storage.getSynced(key)
    if(!valid(prev)||prev.serial<last)throw Error('Save is still syncing')
    if(prev.serial!==last){await pull();view.warn('Progress changed. Please try again.');return}
    const state=migrate(JSON.parse(JSON.stringify(prev)))
    step(state,a)
    await p.storage.setSynced(key,state)
    if(!stopped&&last<=state.serial){last=state.serial;view.sync(state);view.warn('')}
    try{void p.messaging.broadcast({channel:response,serial:state.serial}).catch(()=>{})}catch{}
   }catch(e){
    console.error('REM HEIST action',e)
    if(!stopped)view.warn('Action failed. '+String(e?.message||'Check RemNote sync and retry.').slice(0,100))
   }finally{clearTimeout(timeout);busy=false}
  }
  async function pull(){
   if(stopped)return;
   try{
    const s=await p.storage.getSynced(key);
    if(stopped)return;
    if(s==null)return;
    if(!valid(s)){el.current.textContent='This version cannot open the saved character.';return}
    if(s.serial<=last)return;
    last=s.serial;
    if(view)view.sync(migrate(s));
    else view=mount(el.current,{initial:migrate(s),send,strip:__STRIP__,openPanel:()=>p.window.openWidgetInRightSidebar('hideout')})
   }catch(e){if(!stopped&&!view)el.current.textContent='Waiting for the RemNote game save…'}
  }
  const update=msg=>{if(msg?.channel===response)void pull()};
  watch(AppEvents.StorageSyncedChange,key,pull);
  watch(AppEvents.MessageBroadcast,response,update);
  watch(AppEvents.MessageBroadcast,undefined,update);
  timer=setInterval(()=>{
    if(!view||!document.hidden)void pull()
  },1500);
  void pull();
  return ()=>{stopped=true;clearInterval(timer);listeners.forEach(f=>f());view?.destroy()}
 },[p]);
 return React.createElement('div',{ref:el},'Loading REM HEIST…')
}
renderWidget(Game)
