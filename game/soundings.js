/* 规则只接受一次操作和一个状态，地图寻路返回可逐格重放的方向序列。 */
;(function(scope){
'use strict'
const chart=typeof module==='object'?require('./coast'):scope.Coast
const {W,H,home,marks,dir,islands,map,key,cell,count,mark,dock,start}=chart
function step(st,a){
 if(st.booked) return [st,'sealed']
 if(a==='T'){
  if(st.tide&&cell(st.x,st.y)===2)return [st,'sand']
  return [{...st,tide:1-st.tide,waits:st.waits+1},st.tide?'ebb':'rise']
 }
 if(a==='E'){
  if(dock(st.x,st.y)){
    if(count(st.notes)<3)return [st,'short']
    return [{...st,booked:true},st.notes===31?'complete':'filed']
  }
  const i=mark(st.x,st.y)
  if(i<0)return [st,'water']
  if(st.notes&(1<<i))return [st,'known']
  return [{...st,notes:st.notes|(1<<i)},'record']
 }
 if(!Object.hasOwn(dir,a))return [st,'invalid']
 const d=dir[a],x=st.x+d[0],y=st.y+d[1],k=cell(x,y)
 if(k===1||k===3||k===2&&!st.tide)return [st,['','land','ebbbar','edge'][k]]
 return [{...st,x,y,steps:st.steps+1},dock(x,y)?'home':mark(x,y)>=0?'site':'go']
}
function route(st,x,y){
 if(!Number.isInteger(x)||!Number.isInteger(y)||cell(x,y)===3||st.booked)return null
 const prev=Array(W*H).fill(-1),via=[],line=[key(st.x,st.y)]
 prev[line[0]]=line[0]
 for(let j=0;j<line.length;j++){
   let pos=line[j]
   if(pos===key(x,y)){
     let out=[]
     while(prev[pos]!==pos){out.push(via[pos]);pos=prev[pos]}
     return out.reverse()
   }
   for(let [a,[dx,dy]]of Object.entries(dir)){
     let u=pos%W+dx,v=Math.floor(pos/W)+dy,k=cell(u,v),idx=key(u,v)
     if(k===3||k===1||k===2&&!st.tide||prev[idx]!==-1)continue
     via[idx]=a;prev[idx]=pos;line.push(idx)
   }
 }
 return null
}
const game={W,H,home,marks,dir,islands,map,key,cell,count,step,mark,dock,start,route}
if(typeof module==='object')module.exports=game;else scope.Soundings=game
})(globalThis)
