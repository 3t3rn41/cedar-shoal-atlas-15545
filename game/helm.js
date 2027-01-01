/* Voyage display. Terrain and physics share one grid, stations remain accessible on the circular lookout and full chart. */
const Helm=(()=>{
const {ctx,sin,cos,pi,T,max,min,abs,floor,hypot,clamp,mix,seed,at,inside,opacity,stamp,pic,box,edge,path,shape,line,dot,ring,arc,grad,down,radial,glow,tint,star,foam,rose,txt,center,within,grain}=Quill
const {gold,green,paper,pale,ink,night,peach,tag,hit,hot,plate,btn,stampSeal,gem,book,coin,compass,close,framePanel,portrait}=Brass
const L=Lagoon,H=Horizon,P=L.P,g=Soundings,b=Passage
const miniX=1017,miniY=36,F=4.59,dist=(x,y,u,v)=>Math.abs(x-u)+Math.abs(y-v)
const letter=i=>i<5?'ABCDE'[i]:i===5?'港':i<9?String(i-5):'鲸'
const known=(m,i)=>i<6||i===9?i<6||b.free(m.x):!!(m.x.kit&2)||m.run.seen.has(g.key(...b.place(i)))||b.has(m.x.relics,i-6)
function align(m){
 const x=(m.vx+.5)*P,y=(m.vy+.5)*P
 m.cx=clamp(x-595,-231,L.U-1280+326)
 m.cy=clamp(y-376,-202,L.V-720+165)
}
function porpoise(x,y,u,t,r=1){
 const jump=clamp(sin(t*1.6),0,1),k=sin(t*1.6+.68)
 if(jump<=0)return
 at(x,y-jump*21,()=>{
  path('M -37 15 Q-20 -11 2 -11 L-3 -21 Q7 -20 12 -9 Q24 -7 30 -1 L43 2 Q40 6 27 7 Q13 9 3 6 L-12 18 L-11 6 Q-25 9 -32 17 L-30 25 L-43 18L-46 9Z','#194459')
  path('M-31 14 Q-5 -1 28 3 L42 3 Q34 8 12 7 L-10 6Z','#a5e4cc')
  dot(23,-1,1.4,ink)
 },r*u,u,-k*.36)
 for(let i=0;i<7;i++)dot(x-31*r+i*5,y+sin(i+t)*3,5,1.7,'#c6ffecbf')
}
function oceanLife(m){
 const {t,cx,cy}=m
 for(let [x,y]of [[16,12],[24,11],[5,16],[38,19],[23,26],[43,6],[10,22],[28,29],[22,15],[41,14],[12,5]]){
   const a=x*P-cx+sin(t*.31+x)*74,d=y*P-cy+sin(t*.27+y)*23
   if(a< -90||a>1360||d< -60||d>781)continue
   let dir=cos(t*.31+x)<0?-1:1
   for(let j=0;j<8;j++)at(a+sin(j*41.2)*42,d+cos(j*7.536)*22,()=>{
     dot(0,0,8,2.61,'#023849b5')
     line([[-6,0],[-10,sin(j+t*6)*3]],'#123848aa',3.1)
     dot(1,-2,5,.86,'#93ecbc82')
   },dir*.87,.87,.22*sin(j*.9+t))
 }
 for(let [u,v]of [[20,14],[13,21],[29,13],[36,9],[38,22],[23,24]]){
   const x=u*P-cx+sin(t*.3+v)*88,y=v*P-cy+sin(t*.28+u)*44,k=cos(t*.3+v)>0?1:-1
   if(x< -70||x>1350||y< -70||y>785||g.cell(floor((x+cx)/P),floor((y+cy)/P))!==0)continue
   porpoise(x,y,.71,t*.66+v,k)
   porpoise(x-54*k,y+36,.5,t*.66+v-.45,k)
 }
 for(let [u,v]of [[24,13],[17,6],[39,13],[12,21],[22,31],[5,13]]){
   let x=u*P+sin(.149*t+u)*85-cx,y=v*P+cos(.23*t)*37-cy
   if(x>-50&&x<1330&&y>-42&&y<785&&g.cell(floor((x+cx)/P),floor((y+cy)/P))===0)Cutter.vessel(t*.86+v,x,y,.172,cos(.149*t+u)>0?1:-1,1)
 }
}
function ambience(m){
 let {t,cal,x}=m
 const goldHour=cal.h>=16&&cal.h<19,ice=cal.h<=8
 if(goldHour)box(0,0,1280,720,grad(0,80,1280,520,'#faa53146','#cd485611','#501c592e'))
 if(ice&&!cal.night)box(0,0,1280,720,grad(20,0,1200,550,'#ffdf9449','#2099c10b','#11285a31'))
 if(cal.night||cal.sky===2||cal.sky===1){
   let px=(m.vx+.5)*P-m.cx,py=(m.vy+.5)*P-m.cy
   let k=cal.night?'#020c36a6':cal.sky===2?'#10224970':'#c4dcc599'
   box(0,0,1280,720,radial(px,py,x.kit&16?655:408,'#117ca309',k))
   if(cal.night)for(let i=0;i<64;i++){
     let x=(i*415.34+t*3)%1280,y=(i*505.13+11*sin(t+i))%716
     if(g.cell(floor((x+m.cx)/P),floor((y+m.cy)/P))===1)glow(x,y,11,'#ffb530d1','#f6b92600')
     else if(sin(t*.7+i)>.61)glow(x,y,7,'#55fed4a3','#38b1b100')
   }
 }
 if(cal.sky===2)for(let i=0;i<286;i++){
  let x=((i*931.59-t*98)%1320+1320)%1320,y=(i*116.2+t*664)%760
  line([[x,y],[x-4,y+19]],'#b8f6ff53',1.21)
 }
 let a=m.t*.048
 for(let i=0;i<4;i++){
   let x=(i*854+t*43)%1600-150,y=131+sin(a*5+i)*80+i*92
   if(x<0||x>1100||y<186)H.gull(x,y,.78,t+i,'#fff8d3')
 }
 box(0,0,1280,720,down(0,720,'#07243485',[.21,'#08243c00'],[.74,'#0a293900'],'#001b31b3'))
}
function ocean(m){
 const {s,x,run,t,cx,cy}=m
 L.paint(t,s.tide,cx,cy)
 oceanLife(m)
 ambience(m)
 at(-cx,-cy,c=>{
   for(let n of run.wake)dot((n%g.W+.5)*P,(floor(n/g.W)+.5)*P,2.43,'#dcffcc8a')
   const tail=run.trace.slice(-43).map(([x,y])=>[(x+.5)*P,(y+.5)*P])
   if(tail.length>1){c.setLineDash([2,9]);line(tail,'#c6ffdb9e',2);c.setLineDash([])}
   let guide=[[(s.x+.5)*P,(s.y+.5)*P]],u=s.x,v=s.y
   for(let k of m.auto){u+=g.dir[k][0];v+=g.dir[k][1];guide.push([(u+.5)*P,(v+.5)*P])}
   if(guide.length>1){
    line(guide,'#053a46aa',6);c.lineDashOffset=-(t*22%22)
    c.setLineDash([12,10]);line(guide,'#ffe38a',3.3);c.setLineDash([]);c.lineDashOffset=0
    ring((u+.5)*P,(v+.5)*P,17+sin(t*4)*2,gold,2)
   }
   for(let i=0;i<10;i++){
    const [x,y]=b.place(i),u=(x+.5)*P,v=(y+.5)*P
    if(u<cx-22||u>cx+1302||v<cy-23||v>cy+770||i===9&&!b.free(m.x))continue
    const ok=i<5?b.has(s.notes,i):i===5?false:i<9?b.has(m.x.relics,i-6):m.x.whale
    if(i>=6&&i<=8){
      if(!known(m,i))continue
      at(u,v,()=>{
        path('M-28 -8L-4 -16L13 -10L16 -1L27 1L19 11L-18 15Z','#073e448c')
        line([[-28,-7],[14,-7],[21,-1]],'#50b198',2)
        for(let j=0;j<4;j++)line([[-22+j*11,-8],[-18+j*11,10]],'#113741',3.6)
        for(let n=0;n<8;n++){
          let a=(t*.52+n*.149)%1
          ring(8*sin(n*7.3+a),6-31*a,1+a*2.5,'#ddffe1a4',.9)
        }
      })
    }else{
      dot(u,v,33,16,'#ffd26f38')
      dot(u,v,33,null,16,0,ok?green:gold,1.51)
      dot(u,v,35+5*sin(t*2.2),null,18+3*sin(t*2.2),0,'#f3eccd7d',1.29)
    }
   }
   const px=(m.vx+.5)*P,py=(m.vy+.5)*P
   dot(px,py,52,13,'#10324579')
   if(m.auto.length||m.anim<1){
     for(let i=0;i<36;i++){
       let n=(t*1.13+i*.1541)%1,q=5+100*n
       dot(px-q*m.dx+sin(i*7)*25*n,py-q*m.dy+sin(i*13.2)*14*n,(1-n)*9,1.5,'#edffdab6')
     }
   }
   Cutter.reflection(t,px,py,.34,m.run.portrait)
   Cutter.vessel(t,px,py,.377,m.run.portrait,x.kit,(m.anim<1||m.auto.length)?1:.55)
 })
 for(let i=0;i<10;i++){
   const [u,v,label]=b.place(i),px=(u+.5)*P-cx,py=(v+.5)*P-cy
   if(!known(m,i)||px<49||px>1231||py<80||py>670)continue
   const here=u===s.x&&v===s.y,ok=i<5?b.has(s.notes,i):i===5?false:i<9?b.has(x.relics,i-6):x.whale
   const hide=px>986&&py<251||px<390&&py<176
   if(hide&&!here)continue
   const y=py-(here?128:76),w=i>=6?149:130
   const hi=hit(px-w/2,y-7,w,49,'go'+i),color=ok?green:i<6?gold:'#9be6e2'
   box(px-w/2,y,w,36,hi?'#295369':'#09243be9',18)
   edge(px-w/2,y,w,36,color,1.15,18)
   dot(px-w/2+18,y+18,14,color)
   if(i===5)at(px-w/2+18,y+18,()=>{
    ring(0,-7,2.7,ink,2);path('M0 -4V9M-5 -1H5M-9 2Q-7 9 0 9Q7 9 9 2M-10 6L-9 2L-6 4M10 6L9 2L6 4',null,ink,1.83)
   })
   else center(ok?'✓':letter(i),px-w/2+18,y+18,16,ink,770)
   center(label,px+10,y+17,18,paper,735,w-39)
   shape([[px-6,y+36],[px+6,y+36],[px,y+43]],color)
   if(i<5&&b.has(x.seals,i))gem(px+w*.46,y+6,i,10)
 }
}
function thumb(m,x,y,r,big=false){
 const {s,run,cx,cy}=m,w=49*r,h=33*r
 box(x,y,w,h,grad(x,y,x+w,y+h,'#246577','#123449','#184b58'))
 for(let j=0;j<g.map.length;j++){
  let kind=g.map[j]
  if(!kind)continue
  let u=j%49,v=floor(j/49)
  box(x+u*r,y+v*r,r+.28,r+.28,kind===2?(s.tide?'#66ceb9':'#e5a557'):run.seen.has(j)?'#abc488':'#768c79')
  if(big&&kind===1&&g.cell(u,v+1)!==1)box(x+u*r,y+v*r+r*.64,r+.2,r*.36,'#efd289')
 }
 if(big){
   for(let i=0;i<49;i+=5)line([[x+i*r,y],[x+i*r,y+h]],'#efffea19',1)
   for(let j=0;j<33;j+=5)line([[x,y+j*r],[x+w,y+j*r]],'#efffea19',1)
 }
 for(let n of run.seen)box(x+(n%49)*r,y+floor(n/49)*r,r,r,'#e7ffb313')
 for(let n of run.wake)dot(x+(n%49+.5)*r,y+(floor(n/49)+.5)*r,big?2.3:1.13,'#fae3a5a3')
 if(!big){
   hit(x,y,w,h,'mini')
   let a=clamp(cx,0,L.U),b=clamp(cy,0,L.V)
   edge(x+a/P*r,y+b/P*r,(min(L.U,cx+1280)-a)/P*r,(min(L.V,cy+720)-b)/P*r,'#fff6bb83',1.03)
 }
 for(let i=9;i>=0;i--){
   if(!known(m,i))continue
   let [u,v,label]=b.place(i),a=x+(u+.5)*r,h=y+(v+.5)*r
   let col=i===5?'#ffc165':i<5?b.has(s.notes,i)?green:paper:i===9?'#a4ffff':'#8cdae5'
   if(i>5&&i<9&&b.has(m.x.relics,i-6))col=green
   if(big){
    const d=i<6?14:11
    dot(a,h,d+2,ink);dot(a,h,d,col);center(letter(i),a,h,15,ink,780)
    const q=i===6||i===8?15:13
    const y0=i===2?h+17:h-40
    box(a-45,y0,90,24,'#081e36de',5)
    center(label,a,y0+12,15,col,680,87)
    hit(a-40,Math.min(h-18,y0),80,62,'go'+i)
   }else if(i<6){
    dot(a,h,9,ink);center(letter(i),a,h,11.5,col,800);hit(a-17,h-17,34,34,'go'+i)
   }else{star(a,h,8,col,.56);hit(a-14,h-14,28,28,'go'+i)}
 }
 const u=x+(m.vx+.5)*r,v=y+(m.vy+.5)*r
 ring(u,v,big?19:11,'#fff59c',1.4)
 if(b.spot(s.x,s.y)===-1||m.anim<1){
  dot(u,v,big?8:5,'#fff4bc');dot(u,v,big?5:3.2,'#eb5c36')
 }
 edge(x,y,w,h,'#cea771',1.3)
}
function dpad(){
 at(104,583,()=>{
  dot(0,0,86,'#08243bc7');ring(0,0,82,'#c79e6c',1.6);ring(0,0,29,'#f2ce8b70',1.1)
  for(let i=0;i<4;i++){
    const a=i*pi/2,k='URDL'[i],x=sin(a)*55,y=-cos(a)*55
    if(hit(104+x-30,583+y-30,60,60,k))dot(x,y,24,'#f0ce8050')
    at(x,y,()=>{
      shape([[-15,7],[0,-12],[15,7],[0,2]],paper)
      line([[-15,13],[0,8],[15,13]],gold,1.6)
    },1,1,a)
  }
  rose(0,0,24,gold,'#69888d',0)
 })
}
function helm(m){
 const {s,x,cal,run,t}=m,k=g.count(s.notes),p=b.spot(s.x,s.y),ashore=p>=0&&p<6
 plate(37,23,277,69,0,32);portrait(62,56,6,.63)
 txt('南 风 号',112,44,21,paper,740)
 coin(237,44,11);txt(x.coins,255,44,18,gold,700)
 txt('测绘  '+k+' / 5       海标  '+b.count(x.seals)+' / 5',111,72,16,pale,640)
 hit(19,11,301,90,'jobs')
 plate(331,22,333,65,0,30)
 compass(368,54,45,cal.wind)
 txt(b.weatherNames[cal.sky]+'  ·  向'+b.wind[cal.wind],400,42,16,paper,730)
 txt('第 '+cal.day+' 天     '+cal.label,400,67,15,pale,575)
 line([[529,35],[529,74]],'#c7895382',1)
 tag('T',557,54,gold);center(s.tide?'涨潮':'退潮',610,53,21,s.tide?green:gold,740)
 hit(531,22,133,64,'T')
 btn('jobs','委托',685,27,101,52,0,'B',18)
 btn('J','手记',797,27,102,52,0,'J',18)
 btn('menu','菜单',911,27,79,52,0,'',18)
 plate(1004,23,251,205,0,13)
 hit(1000,19,261,218,'M')
 thumb(m,miniX,miniY,F)
 txt((s.x+1)+' E   '+(33-s.y)+' N',1021,207,15,pale,610)
 center('海图   M   +',1192,207,16,gold,720)
 const near=b.spot(s.x,s.y)
 const nautical=cal.sky===2?'阵雨减速':s.tide?'浅色水道可通行':'金色沙洲需绕行'
 if(!m.auto.length){
   box(27,107,307,38,'#0b213dd9',17)
   star(49,126,8,gold,.47)
   txt(b.goal(run),67,126,17,paper,640,'left',252)
 }
 dpad()
 const a=m.auto.length
 const words=a?'前往'+(m.to>=0?b.place(m.to)[2]:'指定水域')+'    ·    剩 '+a+' 步    ·    点按停船':t<m.until?m.msg:ashore?(p===5?(k>=3?'可交图，也可以继续收集刻片与残图':'点右上海图出航，或登岸找造船师'):b.has(s.notes,p)?'登岸可接委托、寻找遗物和修复海标':'按 E 收录手记，按 Q 登岸探索'):p>=6&&known(m,p)?'按 Q 探查这里的蓝色光迹':'点海面掌舵，点小图标记导航   ·   '+nautical
 plate(232,634,685,60,0,30)
 if(a){
  const q=1-a/m.total
  box(272,685,591*q,3,gold,2)
  hit(232,621,688,83,'stop')
 }
 dot(256,664,5,m.saved?'#95dca3':'#f56633')
 txt(words,274,663,19,paper,610,'left',504)
 txt(s.steps+' 步',890,663,18,gold,715,'right',102)
 const action=ashore?p===5?'交图':b.has(s.notes,p)?'已记录':'测绘':'测绘'
 if(ashore||p>=6&&known(m,p)){
   btn('Q',p===9?'追鲸':p>=6?'下潜':'登岸',950,623,141,70,3,'Q',22)
 }else btn('M','海图',950,623,141,70,0,'M',22)
 btn('E',action,1100,623,157,70,ashore?1:0,'E',23)
 if(a)btn('fast',m.boost?'恢复航速':'加速航行',1068,551,188,57,m.boost?3:0,'空格',19)
 else if(ashore&&p===5)btn('garage','船坞改装',1096,553,161,56,0,'G',19)
 if(!m.seenMap&&!a&&s.steps===0&&m.until<t){
   let v=267+sin(t*4)*3.5
   box(967,v-21,285,43,'#fff1bc',22);shape([[1144,v-20],[1155,v-36],[1165,v-20]],'#fff1bc')
   center('点海图选航线，或按 M',1108,v,18,ink,740)
 }
 grain(.031)
}
return {ocean,helm,advance:align,thumb,letter,known,miniX,miniY,F}
})()
