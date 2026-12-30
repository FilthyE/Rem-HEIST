export function paint(el,j){
 const c=el.getContext('2d');let seed=64+(j?.house||0),r=()=>((seed=(seed*16807)%2147483647)/2147483647)
 function b(x,y,w,h,f){c.fillStyle=f;c.fillRect(x|0,y|0,w,h)}
 function light(x,y,a,v){let g=c.createRadialGradient(x,y,0,x,y,a);g.addColorStop(0,v);g.addColorStop(1,'transparent');b(x-a,y-a,a*2,a*2,g)}
 let sky=c.createLinearGradient(0,0,0,130);sky.addColorStop(0,'#131337');sky.addColorStop(1,['#a95994','#487fba','#ba6b54','#6c59b8'][j?j.z%4:0]);b(0,0,400,215,sky)
 for(let i=0;i<145;i++)b(r()*400,r()*90,1,1,'#fff6')
 light(319,39,63,'#a197ff99')
 for(let y=-18;y<=18;y++){let w=Math.sqrt(324-y*y)|0;b(319-w,39+y,w*2+1,1,'#ffe9ac')}
 for(let i=0;i<27;i++)b(r()*400,28+r()*42,10+r()*59,2,'#ac88e044')
 for(let k=0;k<2;k++)for(let x=-6;x<400;){
 let h=r()*66+20+k*12,w=12+r()*21,col=k?'#191835':'#39305b'
 b(x,137-h,w,h+43,col);b(x+4,130-h,6,10,col);b(x+5,121-h,1,12,col);b(x+5,120-h,1,2,'#ff6776')
 for(let a=3;a<w-3;a+=5)for(let y=142-h;y<135;y+=6)if(r()>.58)b(x+a,y,2,3,r()>.7?'#ffc67f':'#8370da')
 x+=w+2}
 const ink='#100f23',gold='#ffc079',mint='#ceff64'
 b(0,174,400,42,ink)
 for(let i=0;i<280;i++)b(r()*400,176+r()*38,r()*14,1,r()>.6?'#48385b':'#2a2444')
 for(let x of [25,374]){
 b(x,99,3,78,ink);b(x-7,96,18,4,ink);b(x-5,100,14,2,gold);light(x,105,32,'#ff9c5588')
 for(let i=0;i<23;i++)b(x+r()*14-8,181+r()*25,r()*7,1,'#ffb87166')}
 for(let i=0;i<270;i++){let y=i<135?135-i:i-135;b(65+i,12+y*.38,1,164-y*.38,ink);b(65+i,12+y*.38,1,3,'#966796');b(65+i,19+y*.38,1,2,'#493557')}
 b(259,25,14,28,ink);b(257,23,18,4,'#51364c')
 b(77,63,246,113,'#41304b')
 for(let y of [65,121])for(let x of [80,202]){
 let warm=(x===80)===(y===65),col=warm?'#895052':'#473d75'
 b(x,y,118,51,col)
 for(let a=0;a<118;a+=6)b(x+a,y,1,50,'#16133322')
 b(x,y+46,118,5,'#9d6850');b(x,y+43,118,3,'#43243d')
 b(x+43,y+4,33,27,ink);for(let i=0;i<2;i++)for(let l=0;l<2;l++)b(x+45+i*15,y+6+l*12,13,10,'#545e9a')
 b(x+43,y+30,33,2,'#c18680')
 b(x+15,y,1,9,ink);b(x+10,y+9,11,4,gold);light(x+15,y+17,24,'#ffaf5baa')
 if(warm){b(x+6,y+28,30,18,'#402537');for(let i=0;i<3;i++){b(x+8,y+30+i*5,26,4,'#985241');b(x+19,y+31+i*5,4,1,gold)}
 b(x+82,y+19,25,27,ink);for(let i=0;i<4;i++){b(x+84,y+21+i*6,21,5,'#68404c');for(let k=0;k<4;k++)b(x+86+k*4,y+22+i*6,2,4,r()>.5?'#d58a69':'#739c99')}}
 else{b(x+4,y+32,37,14,'#312345');b(x+6,y+28,33,12,'#86648d');b(x+6,y+37,33,4,'#b58596');b(x+84,y+34,27,12,ink);b(x+86,y+18,23,15,ink);b(x+88,y+20,19,11,'#48719e');b(x+92,y+23,11,1,'#80cbea')}
 }
 function actor(x,y,bad){
 b(x-7,y-24,14,14,ink);b(x-5,y-27,10,6,ink);b(x-6,y-22,12,4,bad?'#e19570':'#635582');b(x-3,y-21,2,2,bad?ink:mint);b(x+2,y-21,2,2,bad?ink:mint)
 b(x-6,y-13,12,9,bad?'#cd535b':'#232142');b(x-5,y-5,4,5,ink);b(x+1,y-5,4,5,ink);b(x-8,y-14,16,2,bad?gold:mint)
 if(!bad){b(x-3,y-34,7,2,mint);b(x-1,y-32,3,2,mint)}else if(j.alert){b(x-1,y-39,3,6,'#ff6b50');b(x-1,y-31,3,2,'#fff')}
 }
 actor(139,167,false)
 if(j)actor(268,111,true)
 for(let i=0;i<4;i++)if(!j||j.list.some((v,k)=>v.left&&k%4===i)){
 let x=i%2?219:175,y=i<2?142:86;light(x,y,14,'#fff69770');b(x-4,y-2,9,5,gold);b(x-2,y-4,5,9,gold);b(x-1,y-1,3,3,'#ffffcd')}
 if(j?.z>=2){
  const hue=j.z>=8?'#ffcb65':j.z>=5?'#97e6ed':'#e6a78b'
  for(let x of [71,196,322]){
   b(x,61,7,113,'#232034');b(x+1,65,2,108,hue);b(x-2,61,11,4,hue);b(x-2,169,11,5,hue)
  }
  for(let x of [54,342]){
   b(x,152,3,25,ink);b(x-5,145,13,17,'#16404c');b(x-3,140,9,15,'#287058')
   if(j.z>=4){b(x-12,168,26,8,hue);b(x-13,167,28,3,ink)}
  }
  if(j.z>=4)for(let x of [85,290]){
   b(x,29,22,33,ink);b(x+2,31,18,3,hue);b(x+5,38,12,12,'#b98460');b(x+10,38,2,13,ink)
   for(let u=0;u<14;u++)b(x+u-2,29-u,26-u*2,1,hue)
  }
  if(j.z>=6)for(let k=0;k<5;k++){b(193+k*3,30+Math.abs(k-2)*2,3,8,hue);b(193+k*3,27+Math.abs(k-2)*2,3,2,'#fff8c2')}
  if(j.z>=8)for(let x of [39,349]){b(x,110,12,64,ink);b(x+3,112,3,60,hue);light(x+6,110,18,'#ff9a49aa');b(x+1,107,10,4,hue)}
 }
 b(73,174,254,4,'#88667e')
 if(j?.hp===1&&j.alert){light(35,175,62,'#ff1e46cf');light(368,175,62,'#235affdf')}
}
