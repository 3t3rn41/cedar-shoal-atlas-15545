/* Dive bell. The diver must release all three clamps, retrieve a chart fragment and actually return to the floating bell. */
;(function(scope){
'use strict'
const {sin,cos,min,max,hypot,abs,PI}=Math
const layout=[
 [[263,449],[639,211],[1071,418],[758,552]],
 [[363,239],[1090,263],[528,506],[277,547]],
 [[1026,221],[847,542],[232,352],[586,406]]
]
const knots=[[166,170],[1090,164],[638,157]]
const oxygen=[[[512,368],[933,270]],[[832,301],[331,420]],[[337,274],[676,516]]]
function start(i,kit){
 const full=(35-i*4)+(kit&4?16:0),[x,y]=knots[i]
 return {i,full,air:full,clamps:0,bubbles:0,scroll:false,target:null,x,y,vx:0,vy:0,side:i===1?-1:1,start:false,t:0,safe:0,hurt:0,won:false,over:false}
}
function medusa(s,j){
 const a=s.t*(.63+.077*j)+1.81*j+.73*s.i
 const u=271+(j%3)*365,v=j>=3?445:295
 return [u+sin(a)*140,v+cos(.76*a+1.12)*79]
}
function touch(s,x,y){s.start=true;s.target=[max(50,min(x,1230)),max(138,min(592,y))]}
function step(s,d,held){
 if(s.won||s.over)return ''
 let dx=Number(held.has('R'))-Number(held.has('L')),dy=Number(held.has('D'))-Number(held.has('U'))
 if(dx||dy){s.start=true;s.target=null}
 if(!s.start)return ''
 s.t+=d;s.air=max(0,s.air-d);s.safe=max(s.safe-d,0);s.hurt=max(0,s.hurt-d)
 if(s.target){
   dx=s.target[0]-s.x;dy=s.target[1]-s.y
   if(hypot(dx,dy)<13){s.target=null;dx=0;dy=0}
 }
 const n=hypot(dx,dy)||1,v=n<=1.5?259:min(289,n*5.2),k=1-Math.exp(-d*13)
 s.vx+=(dx*v/n-s.vx)*k;s.vy+=(dy*v/n-s.vy)*k
 if(abs(s.vx)>10)s.side=s.vx>0?1:-1
 s.x=max(41,min(1239,s.x+s.vx*d));s.y=max(135,min(604,s.y+s.vy*d))
 const dist=([u,v])=>hypot(u-s.x,v-s.y)
 let msg=''
 for(let j=0;j<3+s.i;j++)if(dist(medusa(s,j))<42&&s.safe===0){
   s.hurt=.52;s.safe=1.8;s.air=max(0,s.air-3);msg='sting'
 }
 for(let j=0;j<2;j++)if(!(s.bubbles&1<<j)&&dist(oxygen[s.i][j])<36){
   s.bubbles|=1<<j;s.air=min(s.full,s.air+8);msg='oxygen'
 }
 if(s.air<=0){s.over=true;return 'lost'}
 for(let j=0;j<3;j++)if(!(s.clamps&1<<j)&&dist(layout[s.i][j])<37){s.clamps|=1<<j;msg='unlatched'}
 if(!s.scroll&&s.clamps===7&&dist(layout[s.i][3])<44){s.scroll=true;msg='found'}
 if(s.scroll&&dist(knots[s.i])<56){s.won=true;return 'raised'}
 return msg
}
const API={layout,knots,oxygen,start,medusa,touch,step}
if(typeof module==='object')module.exports=API;else scope.Dive=API
})(globalThis)
