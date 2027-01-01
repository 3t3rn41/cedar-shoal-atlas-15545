/* Five devices. Problem logic is shared by the browser and the independent input runner.
   directions N,E,S,W are 0..3. All moves are reversible or have a restart. */
;(function(scope){
'use strict'
const cap=[8,5,3],song=[[1,3,0],[2,0,3,1,2]]
const names=['石笛回响','林间引水','八斗分卤','灯塔折光','候雁向北']
const lines=['听完一轮，看准闪光顺序，依次按下风柱。','点木槽转九十度，让左上泉水流到右下的杉树。','先点水源，再点目标。每次倒空或装满一桶。','点镜面切换斜向，将左侧光束送到右下信标。','点一只雁，它和相邻的上下左右会一起转身。']
const cardinal=[[0,-1],[1,0],[0,1],[-1,0]]
const rot=m=>((m<<1)&15)|(m>>3)
const correct=[10,12,9,5,3,3,12,5,6,6,9,3,5,3,10,10]
const mirrors=[[1,2],[1,0],[3,0],[3,3]]
function pipe(cells){
 let wet=Array(16).fill(false),todo=[]
 if(cells[0]&8){wet[0]=true;todo.push(0)}
 for(let u of todo)for(let a=0;a<4;a++){
   const x=u%4+cardinal[a][0],y=Math.floor(u/4)+cardinal[a][1],v=y*4+x
   if(x<0||x>3||y<0||y>3||wet[v])continue
   if((cells[u]&(1<<a))&&(cells[v]&(1<<((a+2)%4)))){wet[v]=true;todo.push(v)}
 }
 return {wet,ok:!!(wet[15]&&cells[15]&2)}
}
function beam(flips){
 const path=[[-1,2]],reflected=[]
 let x=-1,y=2,d=1
 for(let j=0;j<28;j++){
  x+=cardinal[d][0];y+=cardinal[d][1];path.push([x,y])
  if(x<0||x>4||y<0||y>3){
   return {path,reflected,ok:x===5&&y===3&&reflected.length===4}
  }
  const i=mirrors.findIndex(([a,b])=>a===x&&b===y)
  if(i>=0){d=flips[i]?3-d:d^1;reflected.push(i)}
 }
 return {path,reflected,ok:false}
}
function pour(c,i,j){
 const v=c.slice(),d=Math.min(v[i],cap[j]-v[j])
 if(i===j||!d)return null
 v[i]-=d;v[j]+=d;return v
}
function flip(c,i){
 const a=c.slice(),x=i%3,y=Math.floor(i/3)
 for(let [u,v]of [[0,0],...cardinal]){
   const h=x+u,b=y+v
   if(h>=0&&h<3&&b>=0&&b<3)a[b*3+h]^=1
 }
 return a
}
function play(i){
 if(!Number.isInteger(i)||i<0||i>=5)throw new Error('island')
 const q={i,at:0,lap:0,bad:0,cursor:0,selected:-1,win:false,tries:0,marks:[],pop:0,advice:'',tick:0}
 if(i===0){q.tick=.06;q.members=4}
 if(i===1){
    q.cells=correct.map((m,j)=>{let n=[1,3,0,0,1,1,2,1,1,1,3,0,1,2,1,1][j];while(n--)m=rot(m);return m})
    q.members=16
 }
 if(i===2){q.cells=[8,0,0];q.members=3}
 if(i===3){q.cells=[1,1,0,0];q.members=4}
 if(i===4){q.cells=[0,1,5,6,8].reduce(flip,Array(9).fill(1));q.members=9}
 return q
}
function sing(q){q.at=0;q.tick=.06;q.marks=[];q.advice='';q.pop=0}
const duration=q=>.44+song[q.lap].length*.68+.32
const lamp=q=>{
 if(q.i!==0||q.tick===0)return -1
 const u=(q.tick-.44)/.68
 return u>=0&&u%1<.69?song[q.lap][Math.floor(u)]??-1:-1
}
function tick(q,dt){
 q.pop=Math.max(0,q.pop-dt)
 if(q.i===0&&q.tick>0){q.tick+=dt;if(q.tick>=duration(q))q.tick=0}
}
function press(q,k){
 if(q.win||!Number.isInteger(k)||k<0||k>=q.members)return 'locked'
 if(q.i===0&&q.tick>0)return 'wait'
 q.cursor=k;q.tries++;q.advice='';q.pop=.23
 if(q.i===0){
   if(song[q.lap][q.at]!==k){q.bad++;sing(q);return 'wrong'}
   q.marks.push(k);q.at++
   if(q.at===song[q.lap].length){
     if(q.lap===1)q.win=true
     else{q.lap++;sing(q);return 'round'}
   }
 }else if(q.i===1){
   q.cells[k]=rot(q.cells[k]);q.win=pipe(q.cells).ok
 }else if(q.i===2){
   if(q.selected===-1){if(q.cells[k]===0)return 'empty';q.selected=k;return 'select'}
   const result=pour(q.cells,q.selected,k)
   q.selected=-1
   if(!result)return 'cancel'
   q.cells=result;q.win=result[0]===4&&result[1]===4
 }else if(q.i===3){
   q.cells[k]^=1;q.win=beam(q.cells).ok
 }else{
   q.cells=flip(q.cells,k);q.win=q.cells.every(a=>a===1)
 }
 return q.win?'won':'turn'
}
function next(c,water){
 let todo=[[c,[]]],seen=new Set([c.join(',')])
 for(let [s,path] of todo){
  if(water?s[0]===4&&s[1]===4:s.every(Boolean))return path
  for(let k=0;k<9;k++){
   const j=Math.floor(k/3),i=k%3,v=water?pour(s,j,i):flip(s,k)
   if(!v||seen.has(v.join(',')))continue
   seen.add(v.join(','));todo.push([v,path.concat(water?[j,i]:[k])])
  }
 }
 return []
}
function hint(q){
 if(q.win)return '海标已点亮'
 if(q.i===0){sing(q);return '重新听这一轮，闪光熄灭后再操作'}
 if(q.i===1){
   let i=[0,1,5,6,10,9,13,14,15].find(k=>q.cells[k]!==correct[k])
   if(i==null)return '木槽已经连通'
   let m=q.cells[i],n=0;while(m!==correct[i]&&n<4){m=rot(m);n++}
   q.cursor=i;return '第 '+(1+Math.floor(i/4))+' 行第 '+(i%4+1)+' 列，转动 '+n+' 次'
 }
 if(q.i===2){const [a,b]=next(q.cells,true);q.selected=-1;q.cursor=a;return '把 '+cap[a]+' 斗桶倒向 '+cap[b]+' 斗桶'}
 if(q.i===3){q.cursor=q.cells.findIndex((n,k)=>n!==(k>=2?1:0));return '翻转标号 '+(q.cursor+1)+' 的折光镜'}
 q.cursor=next(q.cells,false)[0];return '下一步转动第 '+(1+Math.floor(q.cursor/3))+' 行第 '+(1+q.cursor%3)+' 列的雁'
}
function select(q,a){
 const n=q.members,d=cardinal['URDL'.indexOf(a)]
 if(!d)return
 if(q.i===3){
   const u=mirrors[q.cursor]
   const to=mirrors.map(([x,y],k)=>[k,(x-u[0])*d[0]+(y-u[1])*d[1],Math.hypot(x-u[0],y-u[1])]).filter(([,z])=>z>0).sort((a,b)=>a[2]-b[2])[0]
   q.cursor=to?to[0]:(q.cursor+1)%4
 }else{
  const cols=q.i===1?4:q.i===4?3:n
  q.cursor=(q.cursor+d[0]+(cols===n?1:cols)*d[1]+n)%n
 }
}
const api={play,tick,press,select,hint,lamp,pipe,beam,mirrors,cap,names,lines,song,cardinal}
if(typeof module==='object')module.exports=api;else scope.Signals=api
})(globalThis)
