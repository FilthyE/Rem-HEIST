
import {fresh,step,quests,level,target} from '../src/game.mjs'
let seed=12345
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
for(let acc of [.85,.9,.95]){
 let times=[]
 for(let r=0;r<12;r++){
 const s=fresh(),marks=[]
 while(s.p<3&&s.reviews<90000){
  let date=new Date(2026,2,1+Math.floor(s.reviews/150))
  const go=(a,i=0,x)=>step(s,[a,i,x],date,rand)
  if(!s.job){
   for(const q of quests(s,date))if(q.n>=q.goal&&!s.claimed.includes(q.id))go('claim',q.id)
   if(level(s)>=target(s)){marks.push(s.reviews);go('prestige');go('perk',[0,0,2,4][s.p]);continue}
   go('unlock',s.zone+1)
   for(const g of [0,1,3,5].slice(0,2+Math.min(2,s.p)))go('buy',g)
   for(const i of [1,0,6,3])go('skill',i)
   go('start',s.zone*3+Math.floor(rand()*3))
  }
  go('review','',rand()<acc?1:0)
 }
 times.push(marks)
 }
 console.log(acc,[0,1,2].map(i=>times.map(t=>t[i]).sort((a,b)=>a-b).slice(5,7).reduce((a,b)=>(a+b)/2)))
}
