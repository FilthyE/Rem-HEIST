import {declareIndexPlugin,AppEvents,WidgetLocation} from '@remnote/plugin-sdk'
import {host} from './host.mjs'
let active
async function start(plugin){
 active=host(plugin,AppEvents);
 const base=(plugin.rootURL||'').replace(/\/?$/,'/');
 const dimensions={height:'auto',width:'100%'};
 const registered=await Promise.allSettled([
  plugin.app.registerWidget('hideout',WidgetLocation.RightSidebar,{dimensions:{width:"100%",height:Math.max(900,window.screen.availHeight||window.innerHeight)},widgetTabTitle:'REM HEIST',widgetTabIcon:base+'logo.svg',dontOpenByDefaultInTabLocation:false}),
  plugin.app.registerWidget('progress',WidgetLocation.FlashcardUnder,{dimensions})
 ]);
 if(registered.some(v=>v.status==='rejected')){
  console.warn('REM HEIST registration',registered)
  await plugin.app.toast('REM HEIST could not open both panels. Reload the plugin in Settings → Plugins → Build.')
 }
 await plugin.app.registerCommand({id:'rem-heist.open',name:'Open REM HEIST',action:async()=>{await plugin.window.openWidgetInRightSidebar('hideout')}})
}
async function stop(p){
 await active?.dispose();
 await Promise.allSettled([p.app.unregisterWidget('hideout',WidgetLocation.RightSidebar),p.app.unregisterWidget('progress',WidgetLocation.FlashcardUnder)])
}
declareIndexPlugin(start,stop)
