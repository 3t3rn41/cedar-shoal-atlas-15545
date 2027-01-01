/* Save log for the expedition. Sea inputs and side trips occupy a single replayable timeline.
   The eight core checks also run independently on soundings.js and logbook.js. */
;(function(scope){
'use strict'
const node=typeof module==='object',g=node?require('./soundings'):scope.Soundings,b=node?require('./logbook'):scope.Ledger
const KEY='shoal-atlas.06533.v2'
const {sin,cos,abs,floor,hypot,min,max}=Math
const islands=[
 ['风琴角','听风台','南崖的石笛','修笛人 · 阿乔','上回雾起，你师父把风声刻进了铜盘。','跟着四根风柱的闪光，敲回两轮节奏。','石柱恢复了共鸣，雾里传来一声悠长的呼吸。','风纹铜片','红藻标本','旧船钉'],
 ['双杉浦','引水渠','杉林的种子','育林员 · 栗子','两棵杉树共用一眼泉，山洪冲散了木槽。','转动木槽，让左岸泉水流到右岸树根。','一串杉果掉进水面，顺着暗流向西漂走。','双杉木片','针叶标本','水磨石'],
 ['旧盐田','分盐池','两家人的卤水','晒盐人 · 石伯','留给两家人的八斗卤，量器却都没有刻度。','用八、五、三斗桶把卤水分成两份四斗。','池底露出一行小字。西侧深沟，等逆流。','白盐晶片','盐花','贝灰罐'],
 ['东灯塔','折光镜','最远的一束光','守灯人 · 小澄','风暴吹乱了镜片，鲸群正靠近暗礁。','翻转四面镜，把灯光引到最右的信标。','远海有一盏灯跟着亮了三次，像在回答。','蓝玻璃片','灯油壶','黄铜销'],
 ['雁尾滩','观雁亭','失序的雁阵','观鸟人 · 阿苇','你师父熟悉每一条迁徙路，连候鸟也认得他。','改变相邻雁的朝向，让九只雁一同朝北。','雁群在海面盘旋，鸟影下藏着一座无名浅礁。','雁翎骨片','花纹羽','漂流瓶'],
 ['母港','南风船坞','从一封旧信出发','造船师 · 时叔','你师父离开时，把南风号留在了这里。','带回五枚刻片和三幅沉船残图，海图会指路。','海风总能把迷航的船送回家。','黄铜罗盘','绳结册','松脂罐']
]
const dives=[[17,10,'杉影沉船'],[20,22,'星屿沉船'],[38,18,'白帆沉船']]
const secret=[7,15,'回声海沟']
const upgrades=[
 ['赤霞快帆',16,'航速提高，帆色变为朱红','破风'],
 ['桅顶望台',18,'探索半径扩大，可远眺沉船','望远'],
 ['双腔气囊',21,'潜水氧气增加 16 秒','深潜'],
 ['领航风旗',23,'逆风及雨天的减速减半','稳舵'],
 ['引航灯串',26,'点亮船舷，驱散附近夜雾','灯火']
]
// Collect and deliver in person. The value of a commission depends on its crossing.
const cargo=[
 [5,0,'一盒新簧片',12,'请把簧片带给西北的阿乔，赶在回声消失以前。'],
 [0,2,'罗盘的游丝',13,'海风有股盐味。这枚游丝是石伯从前托我修的。'],
 [2,3,'两罐灯盐',18,'把这一袋吸湿的盐送到东灯塔，灯油经不起潮。'],
 [3,4,'观鸟用镜',12,'帮我给阿苇捎个口信。潮退后，从滩尾向西看。'],
 [4,1,'候鸟的种子',20,'栗子在双杉浦等这些种子。小心中央的沙洲。'],
 [1,5,'桅杆的样木',14,'时叔说他想要最直的那一段，做小船的桅杆。']
]
const weatherNames=['晴风','薄雾','阵雨','金风','星潮']
const wind=['东','南','西','北']
const find=(x,y)=>g.dock(x,y)?5:g.mark(x,y)
const place=i=>i<5?g.marks[i]:i===5?[...g.home,'母港']:i<9?dives[i-6]:secret
function spot(x,y){
 for(let i=0;i<10;i++){const a=place(i);if(a[0]===x&&a[1]===y)return i}
 return -1
}
function calendar(s){
 const mins=405+s.steps*6+s.waits*108,h=floor(mins/60)%24,m=mins%60
 const day=floor(mins/1440)+1,night=h>=19||h<5
 const sky=[0,1,0,2,3,0,1,3,2,0,4][floor((mins-405)/127)%11]
 return {day,mins,h,m,night,sky:night&&sky!==2?4:sky,wind:(floor((mins-405)/142)+1)%4,label:String(h).padStart(2,0)+':'+String(m).padStart(2,0)}
}
function pace(s,a,kit){
 const w=calendar(s),i='RDLU'.indexOf(a),along=w.wind===i,against=(i+2)%4===w.wind
 const friction=((w.sky===2?.044:0)+(against?.043:0)+((w.sky===1&&!(kit&16))?.023:0))*(kit&8?.5:1)
 return (.147+friction-(along?.036:0))*(kit&1?.76:1)
}
const count=n=>{let v=0;for(;n;n>>>=1)v+=n&1;return v}
const has=(n,i)=>!!(n&(1<<i))
const free=x=>x.seals===31&&x.relics===7
function goal(o){
 const x=o.extra,s=o.state,k=g.count(s.notes)
 if(s.booked)return '航图归档'
 if(free(x)&&!x.whale)return '到回声海沟寻找领航员'
 if(x.whale)return k>=3?'带着蓝鲸的消息回港交图':'测绘满三处，带消息回港'
 if(k<3)return '任选三座岛测绘，回母港交图'
 if(k<5)return '可以交图，或再测绘 '+(5-k)+' 处'
 if(x.seals!==31)return '登岸点亮海标，补全领航员的信'
 return '潜入三艘沉船，找回海图残页'
}
const init=()=>({coins:6,seals:0,finds:0,relics:0,kit:0,offered:0,done:0,whale:false})
function begin(){const o=b.begin();o.extra=init();o.tape='';return o}
function reveal(o){
 if(!(o.extra.kit&2))return
 const {x,y}=o.state
 for(let dx=-6;dx<=6;dx++)for(let dy=-6;dy<=6;dy++){
  const u=x+dx,v=y+dy
  if(dx*dx+dy*dy<=36&&g.cell(u,v)!==3)o.seen.add(g.key(u,v))
 }
}
function move(o,a){
 if(typeof a!=='string'||a.length!==1)return 'invalid'
 let old=o.state,q=b.move(o,a)
 if(old!==o.state){
    o.tape+=a
    if(q==='record')o.extra.coins+=8
    if(old.steps!==o.state.steps)reveal(o)
 }
 return q
}
function earn(o,act,i=0){
 const s=o.state,x=o.extra,l=spot(s.x,s.y)
 if(s.booked||!Number.isInteger(i)||i<0||i>=12||typeof act!=='string'||act.length!==1)return false
 const bit=1<<i
 if(act==='p'&&l===i&&l>=0&&l<5&&!(x.seals&bit)){
   x.seals|=bit;x.coins+=18
 }else if(act==='b'&&l<=5&&l>=0&&floor(i/2)===l&&!(x.finds&bit)){
   x.finds|=bit;x.coins+=4
 }else if(act==='u'&&l===5&&i<5&&!(x.kit&bit)&&x.coins>=upgrades[i][1]){
   x.kit|=bit;x.coins-=upgrades[i][1];reveal(o)
 }else if(act==='d'&&i<3&&l===6+i&&!(x.relics&bit)){
   x.relics|=bit;x.coins+=22
 }else if(act==='a'&&i<6&&l===cargo[i][0]&&!(x.offered&bit)){
   x.offered|=bit
 }else if(act==='h'&&i<6&&l===cargo[i][1]&&x.offered&bit&&!(x.done&bit)){
   x.done|=bit;x.coins+=cargo[i][3]
 }else if(act==='w'&&l===9&&i===0&&free(x)&&!x.whale){
   x.whale=true;x.coins+=36
 }else return false
 o.tape+=act+i.toString(16)
 return true
}
function pack(o){return JSON.stringify({v:2,log:o.tape})}
function decode(str){
 try{
  if(typeof str!=='string'||str.length>262144)return null
  const data=JSON.parse(str)
  if(!data||data.v!==2||typeof data.log!=='string'||Object.keys(data).sort().join(',')!=='log,v')return null
  const x=begin()
  for(let j=0;j<data.log.length;j++){
   const a=data.log[j],n=x.tape.length
   if('LRUDTE'.includes(a))move(x,a)
   else if(!earn(x,a,parseInt(data.log[++j],16)))return null
   if(x.tape.length===n)return null
  }
  return x.tape===data.log?x:null
 }catch{return null}
}
function save(o,storage){
 const file=pack(o)
 if(file.length>262144)return false
 try{storage.setItem(KEY,file);return storage.getItem(KEY)===file}catch{return false}
}
function restore(storage){
 try{const f=storage.getItem(KEY);if(f===null)return [begin(),'new']
   const v=decode(f)
   return v?[v,'restored']:[begin(),'damaged']
 }catch{return [begin(),'denied']}
}
const summary=o=>({...b.summary(o),extra:{...o.extra}})
const api={KEY,begin,move,save,pack,restore,summary,decode,read:b.read,place,goal,earn,free,find,spot,count,has,wind,weatherNames,calendar,pace,dives,islands,secret,cargo,upgrades}
if(node)module.exports=api;else scope.Passage=api
})(globalThis)
