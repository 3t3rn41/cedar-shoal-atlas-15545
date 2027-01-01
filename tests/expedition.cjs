'use strict'
const a=require('node:assert/strict'),b=require('../game/passage'),g=require('../game/soundings'),d=require('../game/dive'),s=require('../game/signals')
const {reporter}=require('./report.cjs')
const {test,finish}=reporter('expedition',9)
const {pilot}=require('./reference.cjs')
function go(o,i){
 const [x,y]=b.place(i)
 for(let key of pilot(o.state,x,y))b.move(o,key)
 a.deepEqual([o.state.x,o.state.y],[x,y])
}
;(async()=>{
 await test(['C09','五座海标','分别重置设备','按固定输入完成，加入错误和重复操作','错误可纠正，五种机关均能点亮，完成后锁定'],()=>{
   const set=[[1,3,0,2,0,3,1,2],[0,1,5,5,5,6,6,10,9,9,9,13,13,14,15],[0,1,1,2,2,0,1,2,0,1,1,2,2,0],[3,1,2,0],[0,1,5,6,8]]
   let result=[]
   for(let i=0;i<5;i++){
      let q=s.play(i)
      a.equal(q.win,false)
      if(i===0){a.equal(s.press(q,1),'wait');s.tick(q,8);a.equal(s.press(q,3),'wrong');a.equal(q.at,0)}
      for(let k of set[i]){
       a.ok(!q.win);s.tick(q,7);s.press(q,k)
       if(i===2){a.equal(q.cells.reduce((n,x)=>n+x),8);q.cells.forEach((v,j)=>a.ok(v>=0&&v<=[8,5,3][j]))}
      }
      a.ok(q.win)
      if(i===1)a.ok(s.pipe(q.cells).wet[15])
      if(i===2)a.deepEqual(q.cells,[4,4,0])
      if(i===3)a.deepEqual(s.beam(q.cells).path.at(-1),[5,3])
      if(i===4)a.ok(q.cells.every(v=>v===1))
      a.equal(s.press(q,0),'locked')
      result.push({name:s.names[i],inputs:set[i].length,won:q.win})
   }
   return result
 })
 await test(['C10','委托闭环','无货物','试异地领取、重复签收、依次递送六份','异地与重复被拒，完成六条只计一次奖励'],()=>{
   let o=b.begin(),balance=o.extra.coins
   a.equal(b.earn(o,'a',1),false)
   for(let i=0;i<6;i++){
     const [u,v,name,cost]=b.cargo[i]
     a.equal(b.spot(o.state.x,o.state.y),u)
     a.ok(b.earn(o,'a',i));a.ok(!b.earn(o,'a',i));a.ok(!b.earn(o,'h',i))
     go(o,v)
     a.ok(b.earn(o,'h',i));a.ok(!b.earn(o,'h',i))
     balance+=cost;a.equal(o.extra.coins,balance)
     o=b.decode(b.pack(o));a.ok(o)
   }
   a.equal(o.extra.done,63)
   return {done:6,coins:balance,route:o.state.steps}
 })
 await test(['C11','船坞与风潮','母港 6 金','资金不足、异地改装、有效安装、同一部件二次安装','扣费准确且唯一，速度、望远、潜水、风雨、夜雾依次生效'],()=>{
  let o=b.begin()
  a.ok(!b.earn(o,'u',0))
  for(let k=0;k<5;k++){
    go(o,k);b.move(o,'E')
    a.ok(!b.earn(o,'u',0));a.ok(b.earn(o,'p',k))
    for(let n of [2*k,2*k+1]){a.ok(b.earn(o,'b',n));a.ok(!b.earn(o,'b',n))}
  }
  go(o,5)
  let before=o.extra.coins
  for(let i=0;i<5;i++){
   a.ok(b.earn(o,'u',i));a.ok(!b.earn(o,'u',i))
   a.equal(o.extra.coins,before-[16,34,55,78,104][i])
  }
  a.equal(o.extra.kit,31)
  for(let i=0;i<3;i++)a.equal(d.start(i,4).air-d.start(i,0).air,16)
  for(let key of 'LRUD')a.ok(b.pace(o.state,key,1)<b.pace(o.state,key,0))
  let strong={...o.state,steps:65,waits:0},fog={...o.state,steps:22,waits:0}
  a.equal(b.calendar(strong).sky,2);a.equal(b.calendar(fog).sky,1)
  a.ok(b.pace(strong,'U',8)<b.pace(strong,'U',0));a.ok(b.pace(fog,'R',16)<b.pace(fog,'R',0))
  a.ok(o.seen.has(g.key(o.state.x+6,o.state.y)))
  return {kit:o.extra.kit,total:before-o.extra.coins,baseAir:[0,1,2].map(i=>d.start(i,0).full)}
 })
 await test(['C12','潜水与缺氧','三处沉船，标准气囊和双腔气囊','点三锁、海图箱和浮钟。另测直接开箱、原地耗氧和水母','要求三锁齐全且带图返回，氧气耗尽可重试，触碰水母扣时'],()=>{
   let logs=[]
   for(let i=0;i<3;i++){
     for(let kit of [0,4])for(let hz of [24,30,60]){
       let v=d.start(i,kit)
       for(let p of [...d.layout[i],d.knots[i]]){
        d.touch(v,...p);for(let j=0;j<9*hz&&v.target&&!v.won;j++)d.step(v,1/hz,new Set())
       }
       a.equal(v.clamps,7);a.ok(v.won&&v.scroll&&!v.over)
       logs.push([i,kit,hz,+v.t.toFixed(2),+v.air.toFixed(2)])
     }
     let v=d.start(i,0);d.touch(v,...d.layout[i][3])
     for(let j=0;j<2500&&!v.over;j++){d.step(v,1/60,new Set());a.ok(!v.scroll)}
     a.ok(v.over&&!v.won)
     let u=d.start(i,0);u.start=true;[u.x,u.y]=d.medusa(u,0)
     a.equal(d.step(u,1/60,new Set()),'sting');a.ok(u.full-u.air>3)
     a.ok(u.safe>0)
   }
   return {routes:logs,forcedTimeout:3,stings:3}
 })
 await test(['C13','回声海沟','未收集任何刻片','先到隐藏点、补五座海标和三残页、重访海沟、普通测绘交图','无条件时不可领奖，集齐后解锁，终章与 5 处测绘同存'],()=>{
   const o=b.begin()
   go(o,9);a.ok(!b.earn(o,'w',0))
   for(let i of [3,1,0,4,2,6,7,8]){
    go(o,i)
    if(i<5){a.equal(b.move(o,'E'),'record');a.ok(b.earn(o,'p',i));a.ok(!b.earn(o,'p',i))}
    else{a.ok(b.earn(o,'d',i-6));a.ok(!b.earn(o,'d',i-6))}
   }
   a.ok(b.free(o.extra));a.ok(!b.earn(o,'w',0))
   go(o,9);a.ok(b.earn(o,'w',0));a.ok(!b.earn(o,'w',0));go(o,5)
   a.equal(b.move(o,'E'),'complete');a.ok(!b.earn(o,'u',0))
   a.deepEqual(b.summary(b.decode(b.pack(o))),b.summary(o))
   return {extra:o.extra,steps:o.state.steps,notes:o.state.notes}
 })
 await test(['C14','新版存档回放','收入、改装、委托和遗物均有记录','反复编解码，跨岛套取、重复奖励、非法指令和篡改文件','全部合法状态保持一致，非法事件和损坏文件拒绝读取'],()=>{
   let o=b.begin();b.earn(o,'a',0);b.earn(o,'b',10);b.earn(o,'b',11);go(o,0)
   b.move(o,'E');b.earn(o,'h',0);b.earn(o,'p',0);go(o,5);b.earn(o,'u',1)
   const file=b.pack(o)
   let q=b.decode(file);a.deepEqual(b.summary(o),b.summary(q));a.equal(file,b.pack(q));a.ok(q.extra.kit&2)
   const bad=['','{','[]','{"v":2,"log":42}','{"v":2,"log":"","coins":8}',...['p0','d1','a4','h4','w0','b1','u2','X','bad','baba','h','E','aa','bcb','bA'].map(log=>JSON.stringify({v:2,log}))]
   for(let item of bad)a.equal(b.decode(item),null)
   const clean=b.begin();a.deepEqual(clean.extra,{coins:6,seals:0,finds:0,relics:0,kit:0,offered:0,done:0,whale:false})
   return {invalid:bad.length,coins:q.extra.coins,kit:q.extra.kit}
 })
 await test(['C15','提示与可恢复性','固定种子 1357，四台机关各 24 种扰动','随机点动后按提示逐步复原','每台恢复成功，提示只给下一步，手动触发'],()=>{
  let state=1357,turns=0
  for(let i=1;i<5;i++)for(let j=0;j<24;j++){
   const q=s.play(i)
   for(let k=0;k<9;k++){state=Math.imul(1664525,state)+1013904223>>>0;s.press(q,state%q.members)}
   for(let k=0;k<70&&!q.win;k++){
     const hint=s.hint(q)
     if(i===2){for(let n of hint.match(/[0-9]/g))s.press(q,[8,5,3].indexOf(+n))}
     else s.press(q,q.cursor)
     turns++
   }
   a.ok(q.win)
  }
  return {trials:96,turns}
 })
 await test(['C16','全部航程兼容性','空存档','独立最短路遍历两种潮位每条有序组合，每处重复 E，途中读档','600 条都归档，重复不增计，航程天数与记录一致'],()=>{
   let total=0
   function recurse(path){
    if(path.length>=3)for(let tide=0;tide<2;tide++){
      let o=b.begin()
      if(tide)b.move(o,'T')
      for(let i of path){go(o,i);a.equal(b.move(o,'E'),'record');a.equal(b.move(o,'E'),'known')}
      o=b.decode(b.pack(o));a.equal(o.extra.coins,6+8*path.length)
      go(o,5);a.equal(b.move(o,'E'),path.length===5?'complete':'filed');total++
    }
    for(let i=0;i<5;i++)if(!path.includes(i))recurse([...path,i])
   }
   recurse([]);a.equal(total,600)
   return {total}
 })
 finish()
})().catch(e=>{console.error(e);process.exitCode=1})
