/* 以真实成功操作重建航程。存档只含版本及操作字母，杜绝传入自定坐标或计分。 */
;(function(scope){
'use strict'
const cfg=typeof module==='object'?require('./soundings'):scope.Soundings
const KEY='shoal-atlas.06533.v1'
const notes=[
 ['会唱歌的石头','崖脚一排石柱，中间留着细长的孔道。','第一阵风灌进去时，能听见三个不同的低音。','海蚀柱 · 西北风'],
 ['两棵树的航线','海湾尽头的两棵杉树把松果落进同一片水。','退潮时，小小的种子沿着一道淡绿色的水纹向西走。','杉果 · 漂流带'],
 ['一线白霜','太阳把盐池里的水晒干了。','木闸背后那道发亮的盐线，记着去年的最高潮位。','盐晶 · 木闸'],
 ['灯下的深沟','灯塔的影子先落在碧绿的浅水上。','再往前，海面忽然转成蓝黑色，那里藏着一条深沟。','航标 · 深槽'],
 ['雁群的签名','退去的水在沙脊上留下扇形涟纹。','一列脚印走到潮线就消失了，羽毛还在水上打转。','雁迹 · 潮线']
]
const fresh=()=>({state:cfg.start(),actions:'',seen:new Set(),wake:new Set(),visits:[],trace:[],portrait:1})
function reveal(b){
 const {x,y}=b.state
 b.wake.add(cfg.key(x,y))
 for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
   if(u*u+v*v<=10&&cfg.cell(x+u,y+v)!==3)b.seen.add(cfg.key(x+u,y+v))
 }
 b.trace.push([x,y]);if(b.trace.length>240)b.trace.shift()
}
function begin(){let b=fresh();reveal(b);return b}
function move(b,k){
 const old=b.state,[next,result]=cfg.step(old,k)
 if(old!==next){
   b.state=next;b.actions+=k
   if(old.x!==next.x)b.portrait=Math.sign(next.x-old.x)
   if(old.steps!==next.steps)reveal(b)
   if(result==='record')b.visits.push([cfg.mark(next.x,next.y),next.steps,next.tide])
 }
 return result
}
const pack=b=>JSON.stringify({v:1,course:b.actions})
function decode(raw){
 if(typeof raw!=='string'||raw.length>1048576)return null
 try{
  let data=JSON.parse(raw)
  if(!data||data.v!==1||Object.keys(data).sort().join(',')!=='course,v'||typeof data.course!=='string'||/[^LRUDTE]/.test(data.course))return null
  const b=begin()
  for(let c of data.course){
    let old=b.state;move(b,c)
    if(old===b.state)return null
  }
  return b
 }catch{return null}
}
function read(b,i){
 const event=b.visits.find(v=>v[0]===i)
 if(!event||!(b.state.notes&(1<<i)))return null
 return {i,at:event[1],tide:event[2],title:cfg.marks[i][2],lines:notes[i].slice()}
}
function summary(b){
 return {...b.state,order:b.visits.map(a=>a[0]),visits:b.visits.map(a=>a.slice()),wake:Array.from(b.wake),seen:Array.from(b.seen).sort((a,b)=>a-b),trace:b.trace.map(z=>z.slice())}
}
function save(b,storage){
 const s=pack(b)
 if(s.length>1048576)return false
 try{storage.setItem(KEY,s);return storage.getItem(KEY)===s}catch{return false}
}
function restore(storage){
 try{
   const item=storage.getItem(KEY)
   if(item===null)return [begin(),'new']
   const b=decode(item)
   return b?[b,'restored']:[begin(),'damaged']
 }catch{return [begin(),'denied']}
}
const api={KEY,begin,move,pack,decode,read,summary,save,restore}
if(typeof module==='object')module.exports=api;else scope.Ledger=api
})(globalThis)
