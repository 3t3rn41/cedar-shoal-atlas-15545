/* 海上来信。标题字以折线骨架收锋，图章和船首徽记均为本作绘制。 */
const Letter=(()=>{
const {ctx,sin,cos,T,seed,at,inside,opacity,stamp,pic,path,shape,line,dot,edge,ring,grad,down,glow,star,box,foam,txt,center,letters,grain,rose}=Quill
const H=Horizon
let back,fore
const cream='#fff0bd',navy='#112638',copper='#efac54'
const glyphs=[
 ['9,10 21,18','4,35 17,41','5,76 11,83 26,52','30,28 84,17','32,45 91,33','55,4 58,34 66,60 76,76 88,84 93,67','82,47 71,63 49,79 22,88','71,5 78,11'],
 ['9,9 21,18','4,34 16,41','5,77 11,85 25,52','53,3 59,9','26,19 91,13','39,25 26,40','49,19 48,33 42,43','65,16 65,40 58,36','77,21 90,35','34,50 79,44 77,56 39,61','40,57 35,71 83,64 77,86 70,91 57,86'],
 ['11,12 14,89','11,14 86,8 84,88 78,84','15,86 81,81','46,19 29,43','42,27 65,24 52,40 26,54','34,36 49,44 74,52','43,50 55,56','37,62 59,71'],
 ['10,25 87,17','47,4 48,39','19,44 80,36','17,60 10,78 5,81','33,56 30,75 34,82 53,86 69,82 72,70','44,49 54,61','78,53 92,67']
]
function title(x,y,w,color){
 at(x,y,()=>{
  const r=seed(631)
  glyphs.forEach((strokes,i)=>at(i*109,0,c=>{
   c.transform(1,-.04,-.078,1,0,2)
   for(let s of strokes){
    const ps=s.split(' ').map(v=>v.split(',').map(Number))
    line(ps,color,5.25)
    for(let j=1;j<ps.length;j++){
      let [x,y]=ps[j-1],[u,v]=ps[j],dx=u-x,dy=v-y,len=Math.hypot(dx,dy),thick=r(2.9,4.8)
      at(x,y,()=>{
        shape([[-2,-2.9],[1,-5],[len*.4,-thick*.73],[len+1,-3.8],[len+4,1],[len-1,3.25],[len*.47,thick],[-1,3.5]],color)
        for(let k=0;k<4;k++)line([[len*.76,k-1],[len+r(2,7),k+r(-2,1)]],color,.54)
      },1,1,Math.atan2(dy,dx))
    }
   }
  }))
  at(441,60,()=>{
    box(0,0,27,38,'#bd3e2b',4);edge(2,2,23,34,cream,1.15,3)
    center('南',14,11,14,cream);center('风',14,26,14,cream)
  },1,1,-.087)
 },w/473)
}
function panorama(){
 const r=seed(43933)
 H.sky(5,444,700,280)
 H.ridge(5,433,110,0,1280,.06,7,778)
 H.ridge(5,450,93,0,1280,.29,3,779)
 H.ridge(5,463,62,0,1280,.52,12,788)
 H.water(5,455,700)
 for(let i=0;i<70;i++)H.rock(953+r(452),471+r(15),r(7,83),r(8,68),'#392841','#a66453',i)
 path('M969 475 Q986 425 1043 422 L1102 373 1167 363 1237 381 1284 331 1284 482 Z','#1a2b40')
 for(let i=0;i<27;i++){let x=r(1001,1322);H.pine(x,418+cos(x*.039)*24,r(41,x<1165?72:139),'#2a2940','#9a5140',i,-.06)}
 for(let i=0;i<26;i++)H.rock(1033+r(259),460,r(39,85),r(20,70),'#282b40','#8b4540',i)
 H.cottage(1200,398,.84,1,false);H.cottage(1074,422,.65,0,false)
 H.cottage(1259,418,1.13,0,false)
 H.tower(1124,389,1.02,false)
 for(let j=0;j<12;j++)H.rock(954+r(361),473+r(22),r(11,128),r(8,51),'#16273b','#9b5046',j*43)
 for(let i=0;i<175;i++){
  let y=r(487,559),x=r(927,1292)
  dot(x,y,r(1,38),r(1,3.5),i%6?'#24213b80':'#ffa8574d')
 }
 for(let j=0;j<13;j++){let x=r(4,260);H.pine(x,457,r(64,232),'#16293d','#a7673b',j,.06)}
 for(let i=0;i<39;i++)H.rock(r(0,396),504+r(25),r(17,122),r(13,114),'#14273b','#82494a',i)
 for(let i=0;i<134;i++)dot(r(0,442),r(499,575),r(4,87),r(.6,3.2),'#17263b84')
 H.cottage(202,449,1.23,1,false);H.cottage(285,456,.83,0,false)
 for(let j=0;j<12;j++){
   let x=226+j*21
   box(x,489,6,55,navy);box(x-1,485,8,7,navy)
   if(j%3===0)line([[x,482],[x+63,539]],navy,4)
 }
 box(217,488,286,8,navy);box(217,486,286,2,copper)
 for(let x of [315,425,493]){line([[x,485],[x,418],[x+11,418]],navy,4);dot(x+10,427,4.3,cream,6);glow(x+10,427,20,'#f8b142af','#e97b3100')}
 box(0,0,1280,720,grad(0,0,1040,0,'#0a2038ed',[.19,'#102338cf'],[.42,'#17223a83'],[.63,'#52233c20'],'#24113900'))
 box(0,0,1280,720,down(511,209,'#06162900','#0b192f9e'))
}
function foreground(){
 const r=seed(5223)
 for(let i=0;i<68;i++){
   let x=r()<.42?r(-12,328):r(954,1320)
   let h=Math.max(5,x>800?(x-905)*.49:(340-x)*.73)
   H.rock(x,759,r(81,200),r(.24,1.04)*h,'#091b2e','#273344',i)
 }
 for(let i=0;i<130;i++){
  let x=r()<.5?r(-20,165):r(1158,1320),y=x>1000?659-r(48):712-r(52),a=r(-39,30),h=r(7,142)
  shape([[x-8,y+26],[x+a*.22,y-.66*h],[x+a,y-h],[x+5,y+28]],'#0a182c')
  if(i%4===0)line([[x+a*.22,y-.66*h],[x+a,y-h]],'#934a3b',1.4)
 }
 for(let [x,y,k]of [[1232,485,1.36],[1134,594,.91],[26,627,.98]])at(x,y,()=>{
   box(-13,-2,29,227,'#101c30');box(-8,2,5,190,'#222337');dot(1,-1,15,5,'#824b3a')
   for(let i=0;i<5;i++)line([[-15,13+i*4.2],[16,10+i*4.2]],i%2?'#52403d':'#87533b',4.1)
 },k)
 path('M1310 505 Q1234 577 1222 518 Q1226 646 1135 613 Q1112 702 1034 721',null,navy,8)
 path('M1222 521 Q1226 642 1135 610',null,'#97573a',2)
 box(0,640,1280,80,down(640,80,'#071c2a00','#0616269c'))
}
function cover(t,save=false,kit=0,hover=-1,muted=false){
 if(!back){back=stamp(1280,720,panorama);fore=stamp(1280,720,foreground)}
 pic(back,0,0)
 H.glints(t,5,455,700);H.flock(t,643,92,7);H.beam(1120,204,t,384)
 Cutter.reflection(t,788,542,1.29)
 Cutter.vessel(t,794+sin(t*.55)*2.7,542,1.31,1,kit)
 pic(fore,0,0)
 for(let j=0;j<44;j++){
  let x=27+(j*934.6+27*sin(t*.24+j))%1243,y=682-(j*50+t*7)%230
  opacity(.35+.34*sin(j+t),()=>dot(x,y,.8+j%3*.56,'#ffc356'))
 }
 at(100,143,c=>{rose(0,0,27,copper,'#ebba7377',.21);line([[41,0],[85,0]],copper,1.5)})
 letters('南 风 测 绘 所',284,142,21,18,copper,630)
 title(74,196,525,cream)
 txt('THE      SHOAL      ATLAS',83,342,18,'#ffc875',750)
 line([[351,340],[519,340]],'#d9a76d90',1.4);star(538,340,8,copper)
 txt('七年前失踪的领航员，寄来了一封信。',81,402,24,'#fff0ce',570,'left',506,true)
 txt('“点亮五座海标，跟着蓝鲸回家。”',81,445,23,'#ffe6b1',560,'left',475,true)
 box(80,509,256,72,'#091a2e',9)
 box(79,504,256,72,hover===0?'#fff5c7':down(504,72,'#ffe2a2','#edac55'),8)
 edge(85,510,244,60,'#7f451f98',1,5)
 center(save?'继续航程':'扬 帆 出 港',185,540,26,navy,800)
 path('M274 540H306 M296 530 L307 540 L296 550',null,navy,2.6)
 box(353,504,169,72,hover===1?'#2d4550':'#13283bdd',8)
 edge(353,504,169,72,'#edbf77',1.4,8);center('航海指南',437,540,22,cream)
 txt('点按按钮   /   Enter 启航       H  查看操作',83,615,16,'#e7cfaa',530)
 center('海   上   来   信       /       南   风   号',643,681,15,'#edc582',650)
 box(1114,32,131,48,'#11253abf',23);center(muted?'声效   已关':'声效   已开',1180,56,17,cream,630)
 grain(.046)
}
return {cover,title,panorama}
})()
