/* 浅湾海图数据。原点在西北，x 向东，y 向南。只在启动时按固定参数生成。 */
;(function(scope){
'use strict'
const W=49,H=33, home=[23,16]
const marks=[
 [11,7,'风琴角','海蚀柱迎风时，有低低的长鸣。','Pipe Cape'],
 [12,26,'双杉浦','掉落的种子正借退潮向西漂。','Twin Pines'],
 [25,4,'旧盐田','白盐线标出上一季的高潮位。','Salt Works'],
 [39,9,'东灯塔','灯塔的影子落在一条深水沟。','East Light'],
 [40,25,'雁尾滩','一列雁足印消失在浅滩尽头。','Goose Spit']
]
const dir={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1]}
const islands=[
 [7.2,6.,3.2,4.5],[9.,11.,2.3,1.9],[15.,4.,1.6,2.4],[5.1,23.,3.5,2.8],[11.,29.4,3.1,2.6],
 [17.,26.,2.4,3.9],[14.1,16.,3.6,2.3],[16.7,18.,2.,1.8],[21.2,10.,1.8,2.9],
 [23.9,1.4,4.5,2.1],[28.,7.,1.8,1.8],[26.2,18.3,2.6,1.86],[27.6,21.5,1.7,3.2],
 [22.,28.8,2.8,1.6],[37.4,4.1,3.4,3.8],[44.8,9.,3.6,2.93],[35.8,15.,2.2,3.46],
 [42.,19.,3.4,2.7],[37.,27.,2.7,2.5],[44.1,27.8,3.7,4.6],[8.2,17.8,1.4,1.1],[2.,30.,2.7,1.8]]
function terrain(x,y){
 if (x<0||y<0||x>=W||y>=H) return 3
 if (marks.concat([home]).some(([a,b])=>Math.abs(x-a)+Math.abs(y-b)<=1))return 0
 const n=Math.sin(x*1.55+y*.36)*.087+Math.sin(x*.56-y*1.41)*.103+Math.cos(2.1*x+2.86*y)*.05
 if(islands.some(([a,b,r,s])=>((x-a)/r)**2+((y-b)/s)**2<=1+n))return 1
 if(y>=3&&y<=29&&Math.abs(x-31.5-.55*Math.sin(y*.61))<1.47) return 2
 return 0
}
const map=Array.from({length:W*H},(_,i)=>terrain(i%W,Math.floor(i/W)))
const key=(x,y)=>y*W+x
const cell=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&x<W&&y>=0&&y<H ? map[key(x,y)] : 3
const count=bits=>marks.reduce((n,_,i)=>n+((bits>>i)&1),0)
function mark(x,y){return marks.findIndex(([a,b])=>a===x&&b===y)}
const dock=(x,y)=>x===home[0]&&y===home[1]
const start=()=>({x:home[0],y:home[1],tide:0,notes:0,steps:0,waits:0,booked:false})
const data={W,H,home,marks,dir,islands,map,key,cell,count,mark,dock,start}
if(typeof module==='object')module.exports=data;else scope.Coast=data
})(globalThis)
