'use strict'
/* 独立寻路器只读取固定起始海图。以北、南、西、东次序展开，与参考游戏的搜索次序分开。 */
const chart=require('../starter/coast')
const {W,H,map,marks,home}=chart
const shift={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]}
const locate=i=>i===5?home:marks[i].slice(0,2)
function water(x,y,t){
 const k=x>=0&&y>=0&&x<W&&y<H?map[y*W+x]:3
 return k===0||(k===2&&t===1)
}
function paths(x,y,t){
 if(!water(x,y,t))throw Error('起点不可航')
 const work=[[x,y]],row=new Map([[y*W+x,'']])
 for(let [a,b]of work){
    const course=row.get(b*W+a)
    for(let [act,[dx,dy]]of Object.entries(shift)){
      const i=a+dx,j=b+dy,n=j*W+i
      if(!row.has(n)&&water(i,j,t)){row.set(n,course+act);work.push([i,j])}
    }
 }
 return row
}
function pilot(s,x,y){
 if(!water(x,y,s.tide))return null
 return paths(s.x,s.y,s.tide).get(y*W+x)??null
}
function bank(){
 const f=paths(...home,0),list=[]
 for(let [n,path]of f){
  const x=n%W,y=Math.floor(n/W)
  for(const [k,[u,v]]of Object.entries(shift)){
   const l=x+u,m=y+v
   if(l>=0&&l<W&&m>=0&&m<H&&map[m*W+l]===2) list.push({x,y,k,path})
  }
 }
 return list
}
module.exports={chart,W,H,home,marks,shift,locate,water,paths,pilot,bank}
