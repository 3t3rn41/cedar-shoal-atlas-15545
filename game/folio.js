/* Chart, record pages, optional commissions, the shipyard and navigation help. */
const Folio=(()=>{
const {ctx,sin,cos,pi,T,max,min,abs,floor,hypot,clamp,mix,seed,at,inside,opacity,stamp,pic,box,edge,path,shape,line,dot,ring,arc,grad,down,radial,glow,tint,star,foam,rose,txt,center,letters,within,grain}=Quill
const {gold,green,paper,pale,ink,night,peach,tag,hit,hot,plate,btn,stampSeal,gem,book,coin,compass,close,framePanel,portrait}=Brass
const b=Passage,g=Soundings,H=Horizon,L=Lagoon
const X=76,Y=137,Z=14.25
function map(m){
 framePanel(30,23,1220,674);close(1195,76)
 txt('南风航图',77,80,34,paper,780)
 txt('点航点或海面出发，途中随时改道',289,81,18,pale,540)
 txt('第 '+m.cal.day+' 天    '+m.cal.label,750,81,18,gold,670,'right')
 hit(X,Y,49*Z,33*Z,'chart')
 Helm.thumb(m,X,Y,Z,true)
 if(m.until>m.t&&m.msg&&m.last==='sand')txt(m.msg,78,642,18,peach,678,'left',700)
 else txt('绿色为已测绘，数字为沉船。望台可以提前发现沉船。',78,642,17,pale,580,'left',700)
 txt('目的地',819,131,18,gold)
 txt('当前潮位     换潮后',1199,131,16,gold,660,'right')
 for(let i=0;i<6;i++){
   const [x,y,title]=b.place(i),v=182+58*i,selected=i===m.chart,here=x===m.s.x&&y===m.s.y
   let k='go'+i,over=hit(808,v-26,397,52,k)
   box(808,v-26,397,52,over||selected?'#336262':here?'#1f4b5c':'#0c2437',8)
   if(selected||over)edge(808,v-26,397,52,gold,1.25,8)
   stampSeal(834,v,14,i<5&&b.has(m.s.notes,i))
   txt(title,860,v,20,paper,735)
   txt(here?'抵达':m.routes[i][0]+' 步',1104,v,17,here?green:paper,690,'right')
   txt(here?'—':m.routes[i][1]===null?'锁潮':m.routes[i][1]+' 步',1190,v,16,pale,590,'right')
 }
 btn('T',m.s.tide?'等到退潮':'等到涨潮',811,518,188,54,3,'T')
 btn('jump','启航',1010,518,192,54,1,'E')
 const q=m.x
 for(let i=0;i<3;i++){
   const k=Helm.known(m,i+6)
   if(k)btn('go'+(6+i),b.has(q.relics,i)?'已捞 '+(i+1):'沉船 '+(i+1),812+i*132,605,121,50,0,'',17)
   else{box(812+i*132,605,121,50,'#091f30',8);center('未发现',872+i*132,630,16,'#8ea4b1')}
 }
}
function routes(m){
 return Array.from({length:6},(_,i)=>{
   let [x,y]=b.place(i)
   return [g.route(m.s,x,y)?.length??0,g.cell(m.s.x,m.s.y)===2?null:g.route({...m.s,tide:1-m.s.tide},x,y)?.length??0]
 })
}
let backgrounds={}
function banner(i,x,y,w,h,t){
 if(!backgrounds[i])backgrounds[i]=stamp(664,148,()=>{
   H.sky(i,118,537,63,664);H.ridge(i,124,44,0,664,.3,6,414);H.water(i,123,535,664)
   for(let j=0;j<12;j++)H.rock(580+j*8,134,36,14+13*sin(j*.21),'#1c3346','#e39359',j)
   if(i===0)for(let j=0;j<5;j++)H.rock(567+j*19,128,23,56+30*cos(j*2),'#693547','#e4804d',j)
   if(i===1)for(let j=0;j<4;j++)H.pine(558+j*26,130,61+54*sin(j*1.12),'#163744','#8ab148',j)
   if(i===2)L.mill(599,128,1.06,.84)
   if(i===3)H.tower(614,126,.52,false)
   if(i===4)H.flock(1,384,52,9)
   if(i===5)H.cottage(597,122,1.4)
   box(0,0,664,148,grad(0,0,664,0,'#0a233bfd','#0d203478','#0f293900'))
 })
 pic(backgrounds[i],x,y,w,h)
}
function journal(m){
 const n=m.page,a=b.islands[n],x=m.x,note=b.read(m.run,n)
 framePanel(96,46,1088,627);close(1125,102)
 txt('测绘手记',151,107,34,paper,770)
 txt('已收录  '+g.count(m.s.notes)+' / 5',376,107,19,gold)
 txt('方向键翻页    ·    J 合上',1066,106,17,pale,570,'right')
 for(let i=0;i<5;i++){
   let y=203+i*77,w=hit(148,y-31,241,61,'page'+i)
   box(148,y-31,241,61,i===n?'#255961':w?'#1e4352':'#102438',8)
   if(i===n)edge(148,y-31,241,61,gold,1.3,8)
   center('ABCDE'[i],177,y,17,gold)
   txt(b.islands[i][0],202,y,22,paper,710)
   stampSeal(351,y,13,b.has(m.s.notes,i))
 }
 banner(n,430,160,659,148,m.t)
 txt(a[0],461,212,34,paper,782)
 let [u,v]=b.place(n)
 txt((u+1)+' E   '+(33-v)+' N',462,268,19,gold,637)
 if(note){
  txt(note.lines[0],436,355,26,gold,720)
  txt('第 '+note.at+' 步   ·   '+(note.tide?'涨潮':'退潮'),1094,355,16,pale,640,'right')
  txt(note.lines[1],438,405,20,paper,550,'left',645)
  txt(note.lines[2],438,445,20,paper,550,'left',645)
 }else{
   txt('等待实地测绘',436,364,27,paper)
   txt('在靠岸标记处按 E，或点「测绘」写下第一笔。',438,421,20,pale,580)
 }
 line([[433,481],[1094,481]],'#c9b27366')
 const artifact=[0,1].map(j=>b.has(x.finds,n*2+j)?a[j+8]:'？')
 txt('岸上遗物    '+artifact.join('   ·   '),439,515,17,pale,600)
 txt(b.has(x.seals,n)?'已取得  '+a[7]:'海标尚未修复',1094,515,16,b.has(x.seals,n)?green:gold,650,'right')
 btn('jobs','委托与收藏',151,573,235,57,0,'B')
 if(!m.s.booked)btn('go'+n,'前往'+a[0],798,567,291,62,1,'E',20)
 else btn('esc','返回航行总结',798,567,291,62,1)
}
function jobs(m){
 const {x,s}=m
 framePanel(59,29,1162,660);close(1161,85)
 txt('领航员的信',112,88,32,paper,734)
 txt('测绘任意三岛可交图。修复五座海标，找齐三张海图残页，追寻鲸群。',347,88,19,pale,570,'left',754)
 const labels=['海标刻片','海图残页','岸上遗物','船坞改装']
 for(let [i,h]of [x.seals,x.relics,x.finds,x.kit].entries()){
   let u=110+263*i
   box(u,135,252,70,'#0b2437',11)
   gem(u+32,170,i+1,17)
   txt(labels[i],u+59,171,18,paper)
   txt(b.count(h)+' / '+[5,3,12,5][i],u+227,171,17,gold,750,'right')
 }
 txt('群岛递送   ·   '+b.count(x.done)+' / 6',115,248,22,gold,710)
 txt('登岸后找当地居民接取或交付，货物全程随船携带。',1150,248,17,pale,555,'right')
 for(let i=0;i<6;i++){
   const [from,to,title,price]=b.cargo[i],a=b.has(x.offered,i),d=b.has(x.done,i),n=a&&!d?to:from
   const u=112+(i%2)*531,v=283+91*floor(i/2)
   let on=!s.booked&&hit(u,v,516,78,'go'+n)
   box(u,v,516,78,on?'#2a585b':'#102638',9)
   portrait(u+43,v+39,n,.446)
   txt(title,u+87,v+24,20,paper,695)
   txt(b.place(from)[2]+'    →    '+b.place(to)[2],u+87,v+53,16,pale,577)
   coin(u+332,v+39);txt(price,u+351,v+39,18,gold)
   txt(d?'已送达':a?'去交付  ›':'去接取  ›',u+490,v+39,17,d?green:gold,660,'right')
 }
 let task=x.whale?'你已在海沟见过鲸群。':b.free(x)?'海图上出现一枚鲸印。':x.kit&2?'沉船已标在航图上。':'安装望台可看见沉船。'
 txt(task,116,589,19,gold,650)
 txt('母港遗物    '+[10,11].map(i=>b.has(x.finds,i)?b.islands[5][i-2]:'？').join('   ·   '),116,630,17,pale)
 if(!s.booked){
  btn('go5','回母港',598,583,162,61,0)
  if(b.free(x))btn('go9','前往海沟',777,583,180,61,1)
  else btn('M','展开海图',777,583,180,61,3,'M')
 }
 btn('J','手记',981,583,176,61,0,'J')
}
function talk(m){
 const k=m.land.i,a=b.islands[k],x=m.x
 framePanel(175,105,930,504);close(1056,158)
 portrait(324,280,k,1.24)
 center(a[3],324,401,21,gold)
 txt(a[2],463,190,29,paper,730)
 txt(a[4],463,257,20,pale,585,'left',560)
 txt(k===5?a[5]:b.has(x.seals,k)?a[6]:a[5],463,301,20,pale,570,'left',555)
 const {j,due}=order(m),[start,to,title,reward,message]=b.cargo[j],ok=b.has(x.done,j),sent=b.has(x.offered,j)
 line([[462,346],[1040,346]],'#c0965649')
 txt(due?'交给我吧。一路辛苦了。':ok?'谢谢你把东西送到。':message,463,391,18,gold,620,'left',544)
 let word=due?'交付 '+title:ok?'递送已完成':sent?'送往 '+b.place(to)[2]:'捎上 '+title
 const row=due||(!ok&&!sent)
 btn('esc','返回栈桥',238,490,213,63,0,'Esc',19)
 btn('order',word+(row?'    +'+reward+' 金':' '),477,490,520,63,row?1:3,'E')
}
function order(m){
 const k=m.land.i,x=m.x
 let j=b.cargo.findIndex((c,n)=>c[1]===k&&b.has(x.offered,n)&&!b.has(x.done,n))
 if(j>=0)return {j,due:true}
 return {j:b.cargo.findIndex(c=>c[0]===k),due:false}
}
function garage(m){
 const x=m.x
 framePanel(50,47,1180,626);close(1173,104)
 txt('南风船坞',108,109,34,paper,770)
 coin(957,107,14);txt(x.coins+' 航金币',986,108,20,gold,680)
 txt('测绘、修复海标、完成委托和寻宝可获得航金币。',327,110,18,pale,590,'left',549)
 within(112,168,465,385,15,()=>{
  at(112,168,()=>{
   H.sky(5,275,144,142,466);H.water(5,272,143,466)
   Cutter.reflection(m.t,239,307,.98)
   Cutter.vessel(m.t,235,309,1.03,1,x.kit)
  })
 })
 center('南 风 号     /     已改装 '+b.count(x.kit)+' 项',343,589,20,gold)
 for(let j=0;j<5;j++){
  const [a,c,d]=b.upgrades[j],y=203+79*j,ok=b.has(x.kit,j),selected=j===m.part
  const hi=hit(612,y-35,556,70,'buy'+j)
  box(612,y-35,556,70,selected||hi?'#26575a':'#0a2435',8)
  if(selected)edge(612,y-35,556,70,gold,1.4,8)
  gem(644,y,j,15)
  txt(a,681,y-12,20,paper)
  txt(d,681,y+15,16,pale,540,'left',355)
  if(ok)center('已安装',1103,y,18,green)
  else{coin(1079,y);txt(c,1101,y,19,x.coins>=c?gold:peach,720)}
 }
 center(m.t<m.until?m.msg:'点选安装，或 ↑ ↓ 选择后按 E',888,609,18,gold,575,520)
}
function reward(m){
 const {title,detail,note,k,loot}=m.award
 framePanel(271,137,738,443)
 glow(640,245,127,'#ffc8564d','#ffd36600')
 for(let i=0;i<16;i++){
   const a=i*T/16+m.t*.216
   star(640+cos(a)*157,242+sin(a)*58,4+sin(m.t*2.7+i)*2,gold)
 }
 if(loot)Brass.crate(640,275+sin(m.t*3.1)*4,2.11)
 else gem(640,246+sin(m.t*2.81)*5,k,43)
 center(title,640,338,31,paper,762,655)
 center(detail,640,395,19,pale,550,651)
 center(note,640,435,18,gold,640,649)
 btn('esc','收进航海箱',497,477,286,61,1,'E')
}
function menu(m){
 framePanel(372,62,536,593)
 center('停 泊',640,126,32,gold);close(847,121)
 btn('esc','继续航行',436,180,408,58,1,'Esc')
 btn('F',m.t<m.saveUntil?m.saved?'已保存':'浏览器限制了存储':'保存航程',436,255,408,56,0,'F')
 btn('?','航海指南',436,327,408,56,0,'H')
 btn('audio',Swell.muted()?'声效  /  已关闭':'声效  /  已开启',436,399,408,56,0,'V')
 btn('N','重开航程',436,471,408,56,0,'R')
 btn('title','返回标题',436,543,408,56,0)
}
function reset(m){
 framePanel(318,154,644,412)
 center('重开本次航程？',640,235,32,gold)
 center('航迹、测绘、金币、改装和全部支线将一起清空。',640,305,21,paper,610,570)
 center('确认后从母港退潮时出发。',640,352,19,pale,510)
 btn('esc','取消',373,417,249,64,0,'Esc')
 btn('yes','确认重航',648,417,256,64,2,'↵')
}
function info(m){
 framePanel(83,33,1114,654);close(1136,87)
 txt('航海指南',144,93,34,gold,770)
 txt('自由探索     /     离线航海',385,96,19,pale,555)
 const rows=[
  ['航图','按 M 或点小图下方展开全图。点地名或海面规划，手动用方向键或 WASD。'],
  ['操舵','Esc 或点进度停船。空格切换加速，逆风、阵雨减速。T 切换潮汐。'],
  ['潮汐','金色沙洲退潮要绕行，涨潮可抄近路。船在沙洲上时，先离开再退潮。'],
  ['测绘','在 A 至 E 任一点按 E 记录。J 读手记。任意三处回港按 E 交图，五处可全收集。'],
  ['上岸','Q 登岸。按住左右移动或点路牌。E 调查、交谈和操作。H 可求助，R 可重置机关。'],
  ['探险','B 查委托。五岛修海标拿刻片，在三艘沉船按 Q 下潜，收齐海图可发现蓝鲸。'],
  ['补给','母港按 G 改装。望台标出沉船，气囊延长潜水。氧气耗尽可重试。'],
  ['存档','航行和奖励自动保存。F 停船保存，R 确认重开。刷新会在船上继续，机关可重试。']
 ]
 for(let i=0;i<rows.length;i++){
  let y=160+54*i
  line([[142,y-25],[1132,y-25]],'#b089593c')
  txt(rows[i][0],146,y,20,gold,712)
  txt(rows[i][1],244,y,19,paper,536,'left',878)
 }
 txt('V 切换声效     ·     Esc 返回     ·     触屏建议横屏游玩',146,617,17,pale)
 btn('esc','返回',893,585,239,62,1,'Esc')
}
function draw(m){
 const fn={map,book:journal,jobs,talk,garage,reward,menu,reset,info,device:Bench.draw}
 if(fn[m.modal]){Brass.begin();fn[m.modal](m)}
}
return {draw,routes,order,X,Y,Z,banner}
})()
