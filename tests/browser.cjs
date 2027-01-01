'use strict'
const fs=require('node:fs'),a=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {base,out,reporter}=require('./report.cjs')
const {test,finish}=reporter('browser')
const {chart,shift,locate,water,paths,pilot,bank}=require('./reference.cjs')
const {chromium}=require('playwright-core')
const mapKeys={L:'ArrowLeft',R:'ArrowRight',D:'ArrowDown',U:'ArrowUp',E:'KeyE',T:'KeyT',F:'KeyF',J:'KeyJ',M:'KeyM',Q:'KeyQ',B:'KeyB',G:'KeyG',N:'KeyR',C:'Escape',Y:'Enter',H:'KeyH'}
const errors=[],web=[],missing=[],pictures=[],tape=[]
let b,caseID,session=0
function verify(st,i){a.deepEqual([st.x,st.y],locate(i),'实际停靠点');return st}
function audit(r){
 for(let i=0;i<r.trace.length;i++){
   const [x,y]=r.trace[i]
   a.ok(water(x,y,r.tide))
   if(i>0){let [u,v]=r.trace[i-1];a.equal(Math.abs(x-u)+Math.abs(y-v),1,'逐格行进')}
 }
}
async function open(kind='game',mobile=false){
 const sid=++session,viewport=mobile?{width:844,height:390}:{width:1280,height:720}
 const p=await b.newPage({viewport,hasTouch:mobile,offline:true,deviceScaleFactor:1})
 p.setDefaultTimeout(32000)
 p.on('request',r=>{if(/^https?:/.test(r.url()))web.push([caseID,r.url().split('?')[0]])})
 p.on('requestfailed',r=>missing.push([caseID,r.url().split('/').pop()]))
 p.on('pageerror',e=>errors.push([caseID,e.message.slice(0,220)]))
 p.on('console',m=>{if(m.type()==='error')errors.push([caseID,m.text().slice(0,175)])})
 await p.route(/^https?:/,route=>route.abort())
 const note=(...x)=>tape.push([caseID,sid,...x])
 note('open',kind,viewport.width,viewport.height)
 const ready=async()=>{
    if(kind==='game')await p.waitForFunction(()=>window.ChartReader&&ChartReader.read().ready&&ChartReader.ready())
    else await p.waitForFunction(()=>window.StarterReader&&StarterReader.read().ready&&StarterReader.read().stage)
    a.ok(await p.evaluate(()=>typeof cc.Application==='function'&&typeof cc.Layer==='function'&&!!cc.Director.getInstance().getRunningScene()))
 }
 await p.goto(pathToFileURL(path.join(base,kind,'index.html')).href)
 await ready()
 const read=()=>kind==='game'?p.evaluate(()=>ChartReader.read()):p.evaluate(()=>StarterReader.read())
 const voyage=()=>p.evaluate(()=>ChartReader.voyage())
 async function settle(){if(kind==='game')await p.waitForFunction(()=>{let s=ChartReader.read();return !s.moves&&(s.anim===1||!!s.modal||s.booked||s.screen!=='sea')})}
 async function shot(s){
   await settle()
   await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1)))))
   const f=caseID+'-'+s+'.png'
   await p.screenshot({path:path.join(out,f)})
   pictures.push(f);note('picture',f)
 }
 async function press(actions){
   note('keys',actions)
   for(let ch of actions)await p.keyboard.press(mapKeys[ch])
 }
 async function click(x,y){
  const box=await p.locator('#bay').boundingBox()
  const a=box.x+x*box.width/1280,c=box.y+y*box.height/720
  if(a<0||a>=viewport.width||c<0||c>=viewport.height)throw Error('输入超出屏幕')
  note(mobile?'tap':'click',x,y)
  if(mobile)await p.touchscreen.tap(a,c)
  else await p.mouse.click(a,c)
 }
 async function enter(i){
   const u=await read(),moves=pilot(u,...locate(i))
   a.notEqual(moves,null)
   await press(moves)
   const after=verify(await read(),i)
   a.equal(after.steps-u.steps,moves.length)
   return after
 }
 async function launch(){
   if(kind!=='game'||(await read()).screen!=='title')return
   if(caseID==='C01')await shot('title')
   if(mobile)await click(186,537)
   else await press('Y')
   a.equal((await read()).screen,'sea')
 }
 async function reload(){note('reload');await p.reload();await ready();await launch()}
 await launch()
 async function go(i){
   await click(1197,205);a.equal((await read()).modal,'map')
   await click(907,182+58*i)
   await settle();return verify(await read(),i)
 }
 return {p,read,voyage,press,enter,shot,go,click,settle,reload,close:()=>p.close()}
}
const run=(spec,fn)=>{caseID=spec[0];console.log('running',caseID);return test(spec,fn)}
;(async()=>{
 b=await chromium.launch({executablePath:process.env.PW_BROWSER||undefined,headless:true,args:['--disable-gpu','--disable-webgl','--disable-dev-shm-usage'],timeout:110000})
 try{
 await run(['C01','断网启动','独立浏览器上下文','分别打开起始和参考工程并按键、点击、查看帮助','Cocos 场景存活，光标与航图响应，参考版新航程，零外联'],async()=>{
   const d=await open('starter')
   await d.press('RT');let cur=await d.read();a.deepEqual([cur.x,cur.tide],[24,1])
   await d.click(320,370);a.equal((await d.read()).last,'点选');await d.shot('starter');await d.close()
   const main=await open(),st=await main.read()
   a.equal(st.loaded,'new');a.deepEqual((await main.voyage()).order,[]);verify(st,5);a.ok(!st.tide&&!st.notes&&!st.booked)
   await main.shot('start');await main.press('H');a.equal((await main.read()).modal,'info');await main.shot('help');await main.press('C')
   await main.press('LR');a.equal(verify(await main.read(),5).steps,2);await main.close()
   a.deepEqual(errors,[]);a.deepEqual(web,[])
   return {starter:'active',game:'active',engine:'Cocos2d-HTML5 2.2.2',chromium:b.version(),outside:web.length}
 })
 await run(['C02','两种潮位归航','初始空手记，分别退潮与涨潮','键盘按 D、A、B、母港的地点次序逐格驾驶，每次抵达后 E','通过两种潮位验收，允许不同水路，交图归档'],async()=>{
   let reports=[]
   for(let tide of [0,1]){
     let d=await open(),stops=[]
     if(tide)await d.press('T')
     for(let i of [3,0,1,5]){
       let v=await d.enter(i);stops.push(v.steps);await d.press('E')
       if(i===3)await d.shot(tide?'east-high':'east-low')
     }
     const done=await d.voyage()
     a.ok(done.booked&&done.notes===11);a.deepEqual(done.order,[3,0,1]);audit(done)
     if(tide)await d.shot('three')
     reports.push({tide,stops,steps:done.steps,seen:done.seen.length});await d.close()
   }
   a.ok(reports[0].steps>reports[1].steps);return reports
 })
 await run(['C03','沙洲碰撞','退潮母港','驶到一道沙洲旁试航、T 涨潮穿入、T 尝试退潮，再去西北角试越界','低潮挡船，涨潮可以入格，船在沙洲时保持涨潮，边界位置固定'],async()=>{
   let d=await open(),pick=bank()[0];await d.press(pick.path)
   let u=await d.read();await d.press(pick.k);let before=await d.read()
   a.equal(before.last,'ebbbar');a.deepEqual([before.x,before.y,before.steps],[u.x,u.y,u.steps]);await d.shot('shoal')
   await d.press('T'+pick.k+'T');let h=await d.read();a.equal(h.tide,1);a.equal(h.waits,1);a.equal(h.last,'sand')
   a.equal(chart.cell(h.x,h.y),2);await d.shot('high')
   await d.press(pilot(h,0,0));let corner=await d.read()
   await d.press('LU');const end=await d.read();a.deepEqual([end.x,end.y,end.steps,end.last],[0,0,corner.steps,'edge'])
   await d.shot('edge');await d.close()
   return {entry:[u.x,u.y,pick.k],low:before.last,blocked:h.last,corner:[end.x,end.y]}
 })
 await run(['C04','重读手记','空白航程','先看空白页，再前往旧盐田、重复记录，离开后按 J 翻阅','锁定未访问页，已读页留存首次步数和图文，重复测绘不增加数量'],async()=>{
   const d=await open();await d.press('J')
   a.equal((await d.read()).activeNote,null);await d.shot('blank');await d.press('C')
   await d.go(2);await d.press('E');let initial=await d.voyage()
   await d.press('E');a.equal((await d.read()).last,'known');a.deepEqual(await d.voyage(),initial)
   await d.press('DJ');const st=await d.read()
   a.equal(st.page,2);a.equal(st.activeNote.at,initial.steps);a.equal(st.activeNote.title,'旧盐田');a.notEqual(st.y,4)
   await d.shot('journal');await d.press('R');a.equal((await d.read()).activeNote,null)
   await d.press('L');a.deepEqual((await d.read()).activeNote,st.activeNote);await d.close()
   return {order:initial.order,firstStep:initial.steps,title:st.activeNote.title}
 })
 await run(['C05','回港门槛','新游戏','零份和两份时交图，出海尝试交图，收集第四份回港','三次提前尝试被拒，四份普通结局，归档后航行锁住'],async()=>{
   const d=await open();await d.press('E');a.equal((await d.read()).last,'short');await d.press('T')
   for(let i of [2,0,5]){await d.enter(i);await d.press('E')}
   a.equal((await d.read()).last,'short');await d.shot('short')
   await d.press('LE');a.equal((await d.read()).last,'water')
   for(let i of [4,1,5]){await d.enter(i);await d.press('E')}
   const v=await d.voyage();a.equal(v.booked,true);a.equal((await d.read()).last,'filed')
   await d.press('DLTU');a.deepEqual(v,await d.voyage());await d.close()
   return {blocked:['short','short','water'],entered:v.order,steps:v.steps}
 })
 await run(['C06','改道与触摸全收集','桌面与 844×390 触摸浏览器','点选远处后方向键接管，再从小图规划。横屏触控完成五处记录和交图','手动操作可接管，自动逐格航行，五处全收集，重复读档一致'],async()=>{
   let d=await open()
   await d.click(1190,204);await d.shot('chart');await d.click(904,356)
   await d.p.waitForFunction(()=>ChartReader.read().steps>=3&&ChartReader.read().moves>0)
   await d.press('L');let s=await d.read();a.equal(s.moves,0);a.ok(s.steps<45)
   await d.p.waitForTimeout(240);a.equal((await d.read()).steps,s.steps)
   await d.click(1017+11.5*4.59,36+7.5*4.59);await d.settle();verify(await d.read(),0)
   await d.click(583,462);await d.settle();audit(await d.voyage());await d.close()
   let p=await open('game',true);a.ok((await p.read()).compact);await p.click(612,55)
   a.equal((await p.read()).tide,1);let stops=[]
   for(let i of [1,4,3,2,0,5]){
     const st=await p.go(i);stops.push(st.steps)
     await p.click(1169,650)
     if(i===3){await p.shot('phone');await p.click(839,54);a.equal((await p.read()).activeNote.title,'东灯塔');await p.shot('phone-note');await p.click(1125,102)}
   }
   const done=await p.voyage()
   audit(done);a.ok(done.booked&&done.notes===31);a.deepEqual(done.order,[1,4,3,2,0]);a.equal((await p.read()).last,'complete')
   await p.shot('complete');await p.reload();a.deepEqual(done,await p.voyage())
   await p.click(606,617);a.equal((await p.read()).modal,'reset');await p.click(765,452);verify(await p.read(),5);a.equal((await p.read()).notes,0)
   await p.close();return {takeover:[s.x,s.y],stops,steps:done.steps,order:done.order,recorded:done.notes,viewport:[844,390]}
 })
 await run(['C07','进度恢复','涨潮访问两站','F 后刷新，逐项比较航程，再前往第三站交图。模拟损坏和拒写','存档还原位置与潮位、记录、航迹及探索范围，异常数据提供提示'],async()=>{
   const d=await open();await d.press('T')
   for(let i of [3,0]){await d.enter(i);await d.press('E')}
   await d.click(955,51);await d.click(666,281);await d.press('C')
   const before=await d.voyage();a.ok((await d.read()).saved)
   await d.reload();a.equal((await d.read()).loaded,'restored');a.deepEqual(before,await d.voyage());await d.shot('continued')
   for(let i of [1,5]){await d.enter(i);await d.press('E')}
   a.ok((await d.read()).booked)
   await d.p.evaluate(()=>localStorage.setItem('shoal-atlas.06533.v2','corrupt'))
   await d.reload();a.equal((await d.read()).loaded,'damaged')
   verify(await d.read(),5);a.equal((await d.read()).notes,0)
   await d.p.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('test unavailable storage')}})})
   await d.reload();await d.press('RF');let denied=await d.read()
   a.equal(denied.saved,false);a.equal(denied.steps,1);await d.close()
   return {order:before.order,steps:before.steps,tide:before.tide,seen:before.seen.length,wake:before.wake.length,damaged:'recovered',blocked:'shown'}
 })
 await run(['C08','新航程','已记录一处且有航迹','先取消重航，再确认并刷新','取消时保留全部进度，确认后恢复到初始状态'],async()=>{
   const d=await open(),empty=await d.voyage()
   await d.press('T');await d.enter(0);await d.press('E');const before=await d.voyage()
   await d.press('N');a.equal((await d.read()).modal,'reset');await d.shot('confirm')
   await d.press('C');a.deepEqual(await d.voyage(),before)
   await d.click(955,51);await d.click(665,494);await d.press('Y');a.deepEqual(await d.voyage(),empty)
   await d.reload();a.deepEqual(await d.voyage(),empty);await d.close()
   return {notes:empty.notes,steps:empty.steps,waits:empty.waits,position:[empty.x,empty.y],seen:empty.seen.length}
 })
 fs.writeFileSync(path.join(out,'input.json'),JSON.stringify(tape,null,1)+'\n')
 finish({clean:!errors.length&&!web.length&&!missing.length,errors,web,missing,version:b.version(),shots:pictures,browserSessions:session,input:'input.json'})
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
