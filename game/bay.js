/* 南风号 · Cocos2d-HTML5 scene and input controller */
;(function(g,book){
'use strict'
const b=book,canvas=document.getElementById('bay'),sr=document.getElementById('sr'),held=new Set(),compact=()=>window.matchMedia('(max-height:550px)').matches
let storage=null
try{storage=window.localStorage}catch{}
let [run,loaded]=b.restore(storage),sceneReady=false,hover='',m,touch=null,painted='',keyboard=new Map()
function init(screen='title'){
 m={run,x:run.extra,s:run.state,t:0,screen,modal:'',previous:'',vx:run.state.x,vy:run.state.y,oldX:run.state.x,oldY:run.state.y,cx:0,cy:0,dx:1,dy:0,anim:1,auto:[],to:-1,total:0,phase:0,span:.11,boost:false,chart:0,page:run.visits.at(-1)?.[0]??0,seenMap:false,saved:!['denied','damaged'].includes(loaded),until:0,saveUntil:0,msg:'',last:'start',part:0,cal:b.calendar(run.state)}
 Helm.advance(m)
}
init(loaded==='restored'?'sea':'title')
let intro={denied:'存储权限受限，航程只在当前页面有效',damaged:'存档无法读取，已从母港重新开始',restored:'续接上次航程，按 M 或点右上小图'}
if(intro[loaded])log(intro[loaded])
const view=()=>({w:1280,h:720,pitch:Lagoon.P,camX:m.cx,camY:m.cy})
const read=()=>({...m.s,screen:m.screen,modal:m.modal,moves:m.auto.length,anim:m.anim,message:m.msg,compact:compact(),saved:m.saved,loaded,last:m.last,camX:m.cx,camY:m.cy,activeNote:m.modal==='book'?b.read(run,m.page):null,page:m.page,version:'2.0',extra:{...m.x},tidePlan:m.modal==='map'?m.routes.map(a=>a.slice()):null,land:m.screen==='land'?{...m.land}:null,mechanism:m.modal==='device'?{...m.q}:null,dive:m.screen==='dive'?{...m.dive}:null,echo:m.screen==='echo'?m.echo:null,muted:Swell.muted(),boost:m.boost,sky:{...m.cal}})
const sound=Swell.play
function log(text,duration=3.25){m.msg=text;m.until=m.t+duration;sr.textContent=text}
function persist(user=false){
 m.saved=b.save(run,storage)
 if(user){m.saveUntil=m.t+2.6;log(m.saved?'航程已保存，下次从这个位置继续':'存储权限受限，航程只在当前页面有效')}
 else if(!m.saved)log('浏览器限制了存储，请保持本页打开')
}
function stop(){m.auto=[];m.to=-1;m.phase=0;m.total=0}
function release(){touch=null;keyboard.clear();held.clear()}
function open(name=''){
 release();m.modal=name;hover='';m.previous=''
 if(name){
   stop()
   if(m.screen==='sea'){m.anim=1;m.oldX=m.vx=m.s.x;m.oldY=m.vy=m.s.y;Helm.advance(m)}
 }
 if(name==='map'){
   m.seenMap=true;m.routes=Folio.routes(m)
   m.chart=Array.from({length:5},(_,i)=>i).find(i=>!b.has(m.s.notes,i))??5
 }
 if(name==='garage'){m.part=b.upgrades.findIndex((_,i)=>!b.has(m.x.kit,i));if(m.part<0)m.part=0;m.until=0}
}
function screen(where){
 stop();open();m.screen=where;m.until=0
 if(where==='sea'){
  m.anim=1;m.vx=m.oldX=m.s.x;m.vy=m.oldY=m.s.y;Helm.advance(m)
 }
}
function reset(){
 run=b.begin();loaded='new';release();init('sea')
 m.last='reset';log('新航程已开始，点海图挑选第一站');persist();sound('wave')
}
const msg={land:'岸边露出岩石，请沿海岸绕行',sand:'船在沙洲上，先驶入深水再退潮',ebbbar:'退潮露出沙洲，按 T 等涨潮或绕行',edge:'已到海图边界',short:'手记不足三处，继续探索后再交图',water:'抵达观测点才能记录，回到母港可交图',known:'这里已收录，按 J 翻阅手记',rise:'涨潮了，浅色水道现在可以通行',ebb:'潮水退去，金色沙洲需要绕行',filed:'航图归档',complete:'浅湾全境录',home:'已回到母港',sealed:'航程已归档'}
function act(a,hand=true){
 if(m.s.booked)return
 if(hand)stop()
 const old=m.s,code=b.move(run,a);m.last=code;m.s=run.state;m.cal=b.calendar(m.s)
 if(old!==m.s)persist()
 const s=m.s,i=b.spot(s.x,s.y)
 if(s.steps!==old.steps){
  m.dx=s.x-old.x;m.dy=s.y-old.y
  m.oldX=hand?m.vx:old.x;m.oldY=hand?m.vy:old.y;m.vx=m.oldX;m.vy=m.oldY;m.anim=0
  m.span=b.pace(old,a,m.x.kit)*(m.boost?.52:1)
  if(hand)m.span=.106
  if(hand||s.steps%6===0)sound('step')
 }else if(!hand)stop()
 if(m.auto.length)return
 if(code==='record'){m.page=i;log(b.place(i)[2]+'  ·  手记已收录，获得 8 金。按 Q 登岸');sound('latch')}
 else if(code==='filed'||code==='complete'){open();log(msg[code]);sound('seal')}
 else if(code==='site'){log(b.place(i)[2]+(b.has(s.notes,i)?'  ·  按 Q 登岸探索':'  ·  按 E 测绘，按 Q 登岸'));sound('splash')}
 else if(code==='home'){log(g.count(s.notes)>=3?'已可交图。交图后航程结束，按 E 确认':'母港靠泊，按 Q 登岸，G 进船坞');sound('splash')}
 else if(code==='go'){
  if(i>=6&&Helm.known(m,i))log(b.place(i)[2]+(i===9?'  ·  Q 追鲸':'  ·  按 Q 下潜'))
  else m.until=0
 }else if(msg[code]){log(msg[code]);sound(['rise','ebb'].includes(code)?'wave':'reef')}
}
function steer(x,y,i=-1){
 if(m.s.booked)return
 stop()
 const s=m.s,route=g.route(s,x,y),loc=g.cell(x,y)
 if(route===null){m.last=loc===2?'ebbbar':loc===3?'edge':'land';log(msg[m.last]);sound('reef');return}
 if(!route.length){log('已在这里，按 Q 探查或另选航线');return}
 m.auto=route;m.total=route.length;m.to=i;m.phase=.09;m.last='route';m.seenMap=true
 sound('rustle');log('规划 '+route.length+' 步航线，可随时改道')
}
function sail(i){
 if(m.s.booked||!Helm.known(m,i))return
 screen('sea')
 steer(...b.place(i).slice(0,2),i)
}
function reward(title,detail,note,k=0,loot=false){
 m.award={title,detail,note,k,loot}
 persist();open('reward');sound('seal');sr.textContent=title+'。'+detail
}
function fieldTrip(){
 const i=b.spot(m.s.x,m.s.y)
 if(i<0||!Helm.known(m,i)){log('靠近航点或沉船后再按 Q');return}
 if(i<6){
  screen('land');m.land=Quay.excursion(i)
  log('点上方路标自动前往，或按住左右方向键步行');sound('splash')
 }else if(i<9){
  screen('dive');m.dive=Dive.start(i-6,m.x.kit);sound('wave')
 }else{
  screen('echo');m.echo=0;m.echoStart=m.t;sound('beacon')
 }
}
function device(k){
 open('device');m.q=Signals.play(k);sound(k===0?'wave':'clack')
}
function examine(){
 const s=m.land,k=s.i,j=Quay.nearest(s)
 s.target=null;s.interact=false
 if(j===0)return screen('sea')
 if(j===1)return open('talk')
 if(j===2||j===4){
  const n=k*2+(j===4?1:0),result=b.earn(run,'b',n)
  if(result)return reward('找到'+b.islands[k][8+n%2],b.place(k)[2]+'  ·  岸上遗物已收进航海箱','获得 4 金    /    已发现 '+b.count(m.x.finds)+' 件遗物',k,true)
  log('这里的遗物已收藏，可以继续向前');return
 }
 if(j===3)return k===5?open('garage'):device(k)
 if(j===5)return open('vista')
 log('靠近人物、箱子或机关后再按 E')
}
function operate(k){
 const q=m.q
 if(k==='retry'||k==='N')return device(q.i)
 if(k==='hint'||k==='?'){q.advice=Signals.hint(q);sound('tap');return}
 if(['L','R','U','D'].includes(k)){Signals.select(q,k);return}
 if(k!=='E'&&!k.startsWith('tile'))return
 const a=k==='E'?q.cursor:Number(k.slice(4)),result=Signals.press(q,a)
 if(result==='won'){
   let received=b.earn(run,'p',q.i),data=b.islands[q.i]
   return reward(data[0]+'的海标亮了',data[6],received?'获得 '+data[7]+' 与 18 金    /    已点亮 '+b.count(m.x.seals)+' 座':'再次解开机关，刻片已收藏',q.i)
 }
 if(result==='wrong'){q.advice='顺序有偏差，再听这一轮';sound('reef')}
 else if(result==='empty'){q.advice='桶里没有卤水，请选有水的桶';sound('reef')}
 else if(result==='round'){q.advice='节奏正确，再听一轮';sound('seal')}
 else if(result==='wait')q.advice='等风柱闪完再演奏'
 else if(q.i===0)sound('breath',a)
 else sound(q.i===2?'splash':'clack')
}
function order(){
 const {j,due}=Folio.order(m),[from,to,name,gold]=b.cargo[j]
 if(due&&b.earn(run,'h',j))return reward('送达'+name,b.place(to)[2]+'  ·  收件人已签收。再次交谈可查看下一份委托。','获得 '+gold+' 金    /    已完成 '+b.count(m.x.done)+' 份委托',j,true)
 if(b.earn(run,'a',j)){open();persist();sound('rustle');return log('已接取「'+name+'」，送到'+b.place(to)[2]+'的居民手里',4.4)}
 if(!b.has(m.x.done,j))sail(to);else open()
}
function buy(i){
 m.part=i
 if(b.earn(run,'u',i)){persist();sound('clack');log('已装上'+b.upgrades[i][0]+'，立即生效')}
 else log(b.has(m.x.kit,i)?'已经安装该部件':'还需要 '+(b.upgrades[i][1]-m.x.coins)+' 金')
}
function command(k){
 if(!sceneReady||!k)return
 if(k==='audio')return Swell.toggle()
 if(k==='esc'){
  if(m.modal){
    const back=m.previous;open(back||'')
  }else if(m.screen==='sea'){
   if(m.auto.length){stop();log('已停船，可随时改道')}
   else if(!m.s.booked)open('menu')
  }else if(m.screen!=='title')screen('sea')
  return
 }
 if(m.modal==='reset'){
  if(k==='yes'||k==='E')reset()
  return
 }
 if(m.modal==='reward'){if(k==='E')open();return}
 if(m.modal==='device')return operate(k)
 if(m.modal==='info'||m.modal==='vista'){if(['E','?'].includes(k))command('esc');return}
 if(m.screen==='title'){
   if(k==='?')return open('info')
   if(['E','start'].includes(k)){screen('sea');sound('wave');persist()
    if(intro[loaded])log(intro[loaded])
    else log('点右上海图，选择一座岛屿启航')
   }
   return
 }
 if(m.screen==='echo'){
  if(k==='E'){
   if(m.echo<2){m.echo++;m.returnStart=m.t;sound('wave')}
   else{
    const ok=b.earn(run,'w',0)
    screen('sea');persist()
    if(ok)reward('回声海沟  ·  故人归来','航图多了一条归航线。回母港交图，留下这一页。','获得 36 金，解锁鲸群归航结局',3)
   }
  }
  return
 }
 if(m.screen==='dive'){
   if(k==='N'||k==='retry'){m.dive=Dive.start(m.dive.i,m.x.kit);m.until=0;return}
   if(k==='E'&&m.dive.over)m.dive=Dive.start(m.dive.i,m.x.kit)
   return
 }
 if(k==='N'){const prev=m.modal;open('reset');m.previous=prev;return}
 if(k==='?'){const prev=m.modal;open('info');m.previous=prev;return}
 if(k==='menu')return open('menu')
 if(k==='title')return screen('title')
 if(k==='F'){stop();persist(true);sound('rustle');return}
 if(k==='J')return open(m.modal==='book'?'':'book')
 if(k==='jobs')return open(m.modal==='jobs'?'':'jobs')
 if(k==='M'&&!m.s.booked){if(m.screen!=='sea')screen('sea');return open(m.modal==='map'?'':'map')}
 if(/^go[0-9]$/.test(k))return sail(+k.slice(2))
 if(m.modal==='map'){
  if(k==='T'){act(k);m.routes=Folio.routes(m)}
  if(['R','D'].includes(k))m.chart=(m.chart+1)%6
  if(['L','U'].includes(k))m.chart=(m.chart+5)%6
  if(k==='E'||k==='jump')sail(m.chart)
  return
 }
 if(m.modal==='book'){
   if(['L','U'].includes(k))m.page=(m.page+4)%5
   if(['R','D'].includes(k))m.page=(m.page+1)%5
   if(k.startsWith('page'))m.page=+k.slice(4)
   if(k==='E')m.s.booked?open():sail(m.page)
   return
 }
 if(m.modal==='garage'){
   if(['L','U'].includes(k))m.part=(m.part+4)%5
   if(['R','D'].includes(k))m.part=(m.part+1)%5
   if(k==='E'||k.startsWith('buy'))buy(k==='E'?m.part:+k.slice(3))
   return
 }
 if(m.modal==='talk'&&(k==='order'||k==='E'))return order()
 if(m.modal||m.s.booked)return
 if(k==='garage'){
  if(g.dock(m.s.x,m.s.y))open('garage')
  else log('回到母港即可改装，按 M 规划航线')
  return
 }
 if(m.screen==='land'){
  if(k==='E')examine()
  if(k==='Q')screen('sea')
  if(k.startsWith('visit'))Quay.arrive(m.land,+k.slice(5))
  return
 }
 if(k==='stop'){stop();log('已停船，可点选其他目的地');return}
 if(k==='fast'){m.boost=!m.boost;return}
 if(k==='Q')return fieldTrip()
 if(['L','R','U','D','E','T'].includes(k))act(k)
}
function update(dt){
 m.t+=dt
 Swell.tick(m.t,m.cal.sky===2&&m.screen==='sea',m.screen==='dive',m.auto.length>0)
 if(m.modal){
  if(m.modal==='device'){
    const old=Signals.lamp(m.q);Signals.tick(m.q,dt)
    const k=Signals.lamp(m.q);if(k>=0&&k!==old)sound('breath',k)
  }
  return
 }
 if(m.screen==='land'){
   const old=Math.floor(m.land.phase/Math.PI),done=Quay.step(m.land,dt,Number(held.has('R'))-Number(held.has('L')))
   if(old!==Math.floor(m.land.phase/Math.PI))sound('step')
   if(done)examine()
   return
 }
 if(m.screen==='dive'){
   const q=m.dive
   let u=dt
   while(u>0){
    const d=Math.min(1/60,u),event=Dive.step(q,d,held);u-=d
    if(event==='raised'){
     const ok=b.earn(run,'d',q.i)
     screen('sea')
     reward('带回'+b.dives[q.i][2]+'的残图',b.free(m.x)?'地图西侧出现了鲸印。展开海图，可以前往回声海沟。':'回收的残图可以拼成一条隐藏航道。',ok?'获得 22 金    /    已取得 '+b.count(m.x.relics)+' 张残图':'残图已经收藏',q.i+1,true)
     break
    }
    if(event==='lost'){sound('reef');break}
    if(event==='sting'){sound('reef');log('水母触须！氧气减少 3 秒',1.22)}
    if(event==='found'){sound('latch');log('已取出残图，回到橙色浮钟！',1.8)}
    if(event==='unlatched'){sound('clack');log(q.clamps===7?'三枚锁扣都已解开，游向海图箱':'锁扣已解开，继续寻找金色星芒',1.37)}
    if(event==='oxygen'){sound('fish');log('气泡补氧，最多恢复 8 秒',1.17)}
   }
   return
 }
 if(m.screen!=='sea')return
 m.anim=min1(m.anim+dt/m.span)
 const p=m.auto.length?m.anim:m.anim*m.anim*(3-2*m.anim)
 m.vx=m.oldX+(m.s.x-m.oldX)*p;m.vy=m.oldY+(m.s.y-m.oldY)*p
 if(m.auto.length){
  m.phase+=dt
  if(m.phase>=m.span&&m.anim>=1){
   m.phase=Math.min(.025,m.phase-m.span);act(m.auto.shift(),false)
  }
 }else if(touch&&m.t>touch.repeat&&held.has(touch.key)){
   touch.repeat=m.t+.141;act(touch.key)
 }
 Helm.advance(m)
}
function min1(v){return Math.min(v,1)}
function stamp(){return [m.screen,m.modal,m.s.steps,m.s.booked,m.land?.target,m.dive?.over,m.auto.length>0,m.seenMap].join('-')}
function paint(c){
 c.save();c.setTransform(1,0,0,1,0,0);Quill.use(c);Brass.begin(hover)
 if(m.screen==='title'){
   Letter.cover(m.t,loaded==='restored'||m.s.steps>0,m.x.kit,hover==='start'?0:hover==='?'?1:-1,Swell.muted())
   Brass.hit(78,499,260,85,'start');Brass.hit(351,501,175,81,'?');Brass.hit(1114,28,134,60,'audio')
 }else if(m.s.booked)Echo.filed(m)
 else if(m.screen==='sea'){Helm.ocean(m);Helm.helm(m)}
 else if(m.screen==='land'){
    Quay.scene(m,!m.modal)
    if(m.modal==='vista'){
      Brass.begin(hover);Brass.btn('esc','返回栈桥',1004,619,229,70,1,'Esc')
      Brass.plate(40,606,762,92,0)
      const [a,d]=b.islands[m.land.i]
      Quill.txt(a+'   /   观潮台',75,633,20,Brass.gold,720)
      const lines=['从风琴角向东六格、向南三格，找水底的断桅。','去母港西南，杉果常在三片礁石之间打转。','曾有人在东灯塔南偏西的深槽捞起一块铜片。','雁尾滩西北水域有残骸，退潮也可以到达。','岛链西头的深沟里，有蓝色的光在游动。','在船坞装上望台，离岸之前就能标出三艘沉船。']
      Quill.txt(lines[m.land.i],76,670,18,Brass.paper,580,'left',685)
    }
 }else if(m.screen==='dive')Depths.paint(m)
 else if(m.screen==='echo')Echo.scene(m)
 Folio.draw(m)
 c.restore();painted=stamp()
}
const codes={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D',KeyA:'L',KeyD:'R',KeyW:'U',KeyS:'D',KeyE:'E',KeyT:'T',KeyJ:'J',KeyR:'N',KeyG:'garage',KeyB:'jobs',KeyQ:'Q',KeyV:'audio',KeyF:'F',KeyM:'M',KeyH:'?',Escape:'esc',Space:'fast',Enter:'E',NumpadEnter:'E'}
function setKeys(){
 held.clear();if(touch)held.add(touch.key)
 for(let v of keyboard.values())held.add(v)
}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return
 let k=codes[e.code]
 if(m.modal==='device'&&/^Digit[1-9]$/.test(e.code))k='tile'+(Number(e.code.slice(-1))-1)
 if(!k)return
 e.preventDefault()
 const dir=['L','R','D','U'].includes(k)
 if(e.repeat&&(!dir||m.screen!=='sea'))return
 if(dir&&!m.modal){keyboard.set(e.code,k);setKeys()}
 Swell.init()
 command(k)
})
window.addEventListener('keyup',e=>{keyboard.delete(e.code);setKeys()})
window.addEventListener('blur',release)
function position(e){
 const r=canvas.getBoundingClientRect()
 return [(e.clientX-r.left)*1280/r.width,(e.clientY-r.top)*720/r.height]
}
function choose(x,y){
 if(stamp()!==painted)paint(cc.renderContext)
 const z=Brass.target(x,y)
 if(!z&&m.modal)return
 if(z==='mini'){
   steer(Math.floor((x-Helm.miniX)/Helm.F),Math.floor((y-Helm.miniY)/Helm.F));return
 }
 if(z==='chart'){
   const a=Math.floor((x-Folio.X)/Folio.Z),b=Math.floor((y-Folio.Y)/Folio.Z)
   screen('sea');steer(a,b);return
 }
 if(z){
  if(['L','R','U','D'].includes(z)&&!m.modal){touch={key:z,repeat:m.t+.29};setKeys()}
  if(!['E','T','L','R','U','D','audio'].includes(z)&&!z.startsWith('tile'))sound('tap')
  command(z);return
 }
 if(m.screen==='sea'&&!m.s.booked){
  const a=Math.floor((x+m.cx)/Lagoon.P),v=Math.floor((y+m.cy)/Lagoon.P),n=b.spot(a,v)
  steer(a,v,n>=0&&Helm.known(m,n)?n:-1)
 }else if(m.screen==='land'){
  m.land.target=Math.max(92,Math.min(2368,x+m.land.cam));m.land.interact=false
 }else if(m.screen==='dive'&&!m.dive.over)Dive.touch(m.dive,x,y)
}
canvas.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!sceneReady)return
 e.preventDefault();Swell.init()
 if(canvas.setPointerCapture)canvas.setPointerCapture(e.pointerId)
 choose(...position(e))
})
for(let kind of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(kind,e=>{touch=null;setKeys()})
canvas.addEventListener('pointermove',e=>{
 const [x,y]=position(e)
 hover=Brass.target(x,y);canvas.style.cursor=hover?'pointer':m.modal?'default':'crosshair'
 if(m.screen==='dive'&&e.buttons===1&&!m.modal&&!m.dive.over&&y>113&&!hover)Dive.touch(m.dive,x,y)
})
canvas.addEventListener('pointerleave',()=>{hover=''})
const Sea=cc.Layer.extend({
 ctor:function(){this._super();this.init();this.scheduleUpdate();return true},
 update:function(dt){update(Math.max(.001,Math.min(.111,dt)))},
 draw:function(ctx){paint(ctx||cc.renderContext);sceneReady=true}
})
const Survey=cc.Application.extend({
 ctor:function(){this._super();cc.setup('bay',1280,720)},
 applicationDidFinishLaunching:function(){
   const d=cc.Director.getInstance(),stage=cc.Scene.create()
   d.setAnimationInterval(1/50);d.setDisplayStats(false);stage.addChild(new Sea());d.runWithScene(stage)
   window.ChartReader=Object.freeze({read:()=>({...read(),ready:sceneReady}),voyage:()=>book.summary(run),view:()=>view(),ready:()=>cc.Director.getInstance().getRunningScene()===stage})
   return true
 }
})
new Survey().run()
})(Soundings,Passage)
