'use strict'
const fs=require('node:fs'),a=require('node:assert/strict'),path=require('node:path')
const {base,out,reporter}=require('./report.cjs'),{test,finish}=reporter('rules')
const {chart,W,H,home,marks,shift,locate,water,paths,pilot,bank}=require('./reference.cjs')
const g=require('../game/soundings'),b=require('../game/logbook')
let log=[],seeds=0
function act(st,k){
 const snap=structuredClone(st),[u,code]=g.step(st,k)
 a.deepEqual(st,snap,'旧状态被写入')
 return [u,code]
}
function route(order,tide){
 let s=g.start(),actions='',stops=[]
 function send(k){
   const [n]=g.step(s,k);a.notDeepEqual(s,n)
   if(shift[k]){const [u,v]=shift[k];a.deepEqual([n.x,n.y,n.steps],[s.x+u,s.y+v,s.steps+1]);a.ok(water(n.x,n.y,s.tide))}
   s=n;actions+=k
 }
 if(tide)send('T')
 for(let id of order.concat(5)){
   const [x,y]=locate(id),p=g.route(s,x,y)
   a.ok(Array.isArray(p));a.ok(p.length<=W*H*3)
   const shortest=oracle[tide][locIndex(s.x,s.y)].get(y*W+x)
   a.ok(p.length>=shortest.length)
   for(let k of p){a.ok(Object.hasOwn(shift,k));send(k)}
   a.deepEqual([s.x,s.y],[x,y]);send('E')
   if(id<5)a.ok((s.notes & (1<<id))!==0)
   stops.push(s.steps)
 }
 a.equal(s.notes,order.reduce((q,i)=>q|(1<<i),0));a.equal(s.booked,true)
 return {tide,order,steps:s.steps,stops,actions}
}
const locIndex=(x,y)=>marks.findIndex(m=>m[0]===x&&m[1]===y)+1
const oracle=[0,1].map(t=>[home,...marks].map(([x,y])=>paths(x,y,t)))
;(async()=>{
 await test(['C01','起始环境','全新解压','读取引擎、地图和两个启动入口','两入口和本地依赖存在，49×33，母港空记录且退潮'],()=>{
    for(let v of ['starter','game']){
      let html=fs.readFileSync(path.join(base,v,'index.html'),'utf8')
      a.match(html,/\.\.\/vendor\/cocos\.js/)
      for(let m of html.matchAll(/<script src="([^"]+)"/g)){
        const f=path.resolve(base,v,m[1]);a.ok(f.startsWith(base+path.sep)&&fs.statSync(f).size>0)
      }
    }
    a.match(fs.readFileSync(path.join(base,'vendor/LICENSE.txt'),'utf8'),/Cocos2d-HTML5 2\.2\.2/)
    a.deepEqual(g.map,chart.map);a.deepEqual([g.W,g.H,g.home],[49,33,[23,16]])
    a.deepEqual(g.marks,marks);a.deepEqual(g.start(),chart.start())
    return {engine:'Cocos2d-HTML5 2.2.2',node:process.version,start:g.start(),width:W,height:H}
 })
 await test(['C02','开放航线','两种潮位各从母港开始','独立 BFS 与所有 3、4、5 处有序选点，逐步验路','1035 和 1116 格连通，600 次均可归航'],()=>{
   const reach=oracle.map(row=>row[0].size);a.deepEqual(reach,[1035,1116])
   let groups=[0,0,0],lengths=[]
   function generate(prefix,rest){
     if(prefix.length>=3)for(let tide of [0,1]){
       const r=route(prefix,tide);log.push(r);groups[prefix.length-3]++;lengths.push(r.steps)
     }
     for(let i of rest)generate([...prefix,i],rest.filter(x=>x!==i))
   }
   generate([],[0,1,2,3,4]);a.deepEqual(groups,[120,240,240])
   fs.writeFileSync(path.join(out,'routes.json'),JSON.stringify(log,null,1)+'\n')
   return {reach,groups,routes:log.length,range:[Math.min(...lengths),Math.max(...lengths)],evidence:'routes.json'}
 })
 await test(['C03','潮汐与碰撞','所有合法水格和两种潮位','四方向、切潮与图幅边界各测一次','只可进入适航格，沙洲上拒绝退潮，边界外拒航'],()=>{
   const cnt={adjacent:0,land:0,edge:0,ebbbar:0,sand:0,tide:0},m=g.start()
   for(let y=0;y<H;y++)for(let x=0;x<W;x++)for(let t of [0,1]){
      if(!water(x,y,t))continue
      let st={...m,x,y,tide:t}
      for(let [k,[dx,dy]] of Object.entries(shift)){
        const ox=x+dx,oy=y+dy,[v,reason]=act(st,k)
        if(water(ox,oy,t))a.deepEqual(v,{...st,x:ox,y:oy,steps:1})
        else{
          const tag=ox<0||oy<0||ox>=W||oy>=H?'edge':chart.map[oy*W+ox]===1?'land':'ebbbar'
          a.equal(reason,tag);a.deepEqual(v,st);cnt[tag]++
        }
        cnt.adjacent++
      }
      const [v,reason]=act(st,'T')
      if(chart.map[y*W+x]===2){a.equal(reason,'sand');a.deepEqual(v,st);cnt.sand++}
      else{a.deepEqual(v,{...st,tide:1-t,waits:1});cnt.tide++}
   }
   a.equal(cnt.adjacent,8604);a.equal(cnt.sand,81);a.equal(cnt.ebbbar,bank().length)
   a.ok(cnt.edge>0&&cnt.land>0)
   for(let p of [[-1,0],[0,H],[W,10],[.5,1],[7,6],['x',0]])a.equal(g.route(m,...p),null)
   return cnt
 })
 await test(['C04','观测手记','没有记录','等潮后逐个观测，连续 E 两次，离开再读','先锁住正文，按原顺序收录，每点一页'],()=>{
   let u=b.begin();b.move(u,'T')
   for(let i of [2,1,4,3,0]){
      a.equal(b.read(u,i),null)
      for(let k of pilot(u.state,...locate(i)))b.move(u,k)
      a.equal(b.move(u,'E'),'record')
      const old=b.pack(u),entry=b.read(u,i);a.equal(entry.title,marks[i][2])
      a.equal(b.move(u,'E'),'known');a.equal(b.pack(u),old)
      b.move(u,'L');a.deepEqual(b.read(u,i),entry)
   }
   a.deepEqual(u.visits.map(v=>v[0]),[2,1,4,3,0]);a.equal(u.state.notes,31)
   return {unique:u.visits.length,visits:u.visits}
 })
 await test(['C05','交图判定','母港各记录子集','逐一 E 交图，归档后再尝试操作，在外海尝试交图','0–2 份不足，3、4 份普通，5 份全收集，海上不交图'],()=>{
   let bins={short:0,filed:0,complete:0},locked=0
   for(let mask=0;mask<32;mask++){
     const start={...g.start(),notes:mask},num=mask.toString(2).split('1').length-1
     const [s,code]=act(start,'E')
     a.equal(code,num<3?'short':num<5?'filed':'complete');bins[code]++
     a.equal(s.booked,num>=3)
     if(s.booked)for(let k of 'LRUDTE'){a.deepEqual(act(s,k)[0],s);locked++}
     a.equal(act({...start,x:22},'E')[0].booked,false)
   }
   a.deepEqual(bins,{short:16,filed:15,complete:1})
   return {bins,locked}
 })
 await test(['C06','控制与改道','母港','规划东灯塔并在半程改道，遇陆地与非法目标停止','规划允许不同路径，不能穿岸，可随时续航'],()=>{
   const results=[]
   for(let t of [0,1]){
      let u={...g.start(),tide:t},orig=g.route(u,...locate(3))
      for(let k of orig.slice(0,Math.floor(orig.length/2)))u=act(u,k)[0]
      const path=g.route(u,...locate(0))
      for(let k of path){const [x,y]=shift[k];a.ok(water(u.x+x,u.y+y,t));u=act(u,k)[0]}
      a.deepEqual([u.x,u.y],locate(0));a.deepEqual(g.route(u,u.x,u.y),[])
      a.equal(g.route(u,7,6),null);a.deepEqual(g.step(u,'?')[0],u)
      results.push({tide:t,east:orig.length,redirect:u.steps})
   }
   return results
 })
 await test(['C07','保存与恢复','取样不同潮次的 600 条航程','在每条路线若干步后保存、读回、继续并校验终态，插入损坏存档','位置、潮位、步数、手记顺序、已探索范围和归档一致'],()=>{
    a.equal(log.length,600)
    for(let [i,{actions,order}]of log.entries()){
      let t=b.begin(),k=i*17%(actions.length+1)
      for(let x of actions.slice(0,k))b.move(t,x)
      const copy=b.decode(b.pack(t));a.deepEqual(b.summary(copy),b.summary(t))
      for(let x of actions.slice(k)){b.move(copy,x);b.move(t,x)}
      a.deepEqual(b.summary(copy),b.summary(t));a.equal(copy.state.booked,true)
      a.deepEqual(copy.visits.map(v=>v[0]),order);seeds++
    }
    const bad=[null,'', 'not JSON','[]','{"v":1,"course":"E"}','{"v":2,"course":"T"}','{"v":1,"course":"Q"}','{"v":1,"course":4}','{"v":1,"course":"UUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUU"}','{"v":1,"course":"","notes":31}']
    for(let data of bad)a.equal(b.decode(data),null)
    const fail={setItem(){throw Error('denied')},getItem(){throw Error('denied')}}
    a.equal(b.save(b.begin(),fail),false);a.equal(b.restore(fail)[1],'denied')
    return {roundTrips:seeds,malformed:bad.length,denied:'handled'}
 })
 await test(['C08','清空航程','完成全部观测并交图','创建新航程、写入同一存储位置、重新读取','退潮母港、空手记、旧足迹清空，只保留母港初始范围'],()=>{
   const full=route([4,2,3,0,1],1),v=b.begin()
   for(let k of full.actions)b.move(v,k)
   const data=new Map(),mem={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}
   a.ok(v.state.booked);a.ok(b.save(v,mem));a.ok(b.restore(mem)[0].state.booked)
   a.ok(b.save(b.begin(),mem));const [empty]=b.restore(mem)
   a.deepEqual(b.summary(empty),b.summary(b.begin()));a.equal(empty.visits.length,0);a.equal(empty.wake.size,1)
   return {state:empty.state,seen:empty.seen.size,visited:empty.wake.size}
 })
 finish({totals:{orders:log.length,restores:seeds}})
})().catch(e=>{console.error(e);process.exitCode=1})
