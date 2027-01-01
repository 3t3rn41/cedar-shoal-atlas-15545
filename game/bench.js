/* Close view of the mechanisms. Copper frames, valves and movable optics. */
const Bench=(()=>{
const {sin,cos,pi,T,max,min,abs,floor,clamp,at,inside,opacity,box,edge,path,shape,line,dot,ring,arc,grad,down,glow,star,foam,rose,txt,center,letters,within,grain}=Quill
const {gold,green,paper,pale,ink,night,peach,tag,hit,hot,plate,btn,stampSeal,gem,book,coin,compass,close,framePanel,portrait}=Brass
const S=Signals
function mount(q,j,x,y,w,h){
 let u=hit(x-w/2,y-h/2,w,h,'tile'+j)
 const selected=q.cursor===j
 box(x-w/2+2,y-h/2+2,w-4,h-4,selected?'#285668':u?'#335769':'#142f42',8)
 edge(x-w/2+3.5,y-h/2+3.5,w-7,h-7,selected?gold:'#8bb9ac4f',selected?2.3:1,7)
}
function pipes(q,t){
 const seq=S.song[q.lap]
 center('第 '+(1+q.lap)+' / 2 轮     ·     '+(q.tick?'看风柱依次发光':'现在轮到你了'),469,211,22,gold)
 for(let j=0;j<seq.length;j++){
  let x=469+(j-(seq.length-1)*.5)*54
  if(q.at>j){dot(x,259,17,green);center(q.marks[j]+1,x,259,18,ink)}
  else {ring(x,259,15,'#7a9ca4',1.4);if(q.at===j)star(x,259,8,gold)}
 }
 for(let i=0;i<4;i++){
  const x=262+i*138,h=183-i*27,y=506-h,active=S.lamp(q)===i||q.pop>0&&q.cursor===i
  mount(q,i,x,436,132,279)
  if(active){glow(x,438,113,'#ffca59d7','#ffc65700');star(x,y-24,14,'#fff5a1')}
  box(x-36,y,72,h,grad(x-36,0,x+36,0,'#65363a','#be6e36','#ffdd7d','#884132'),4)
  dot(x,y,36,12,active?paper:gold);dot(x,y-2,27,7,active?'#fff4ab':night)
  for(let j=0;j<3;j++)dot(x,y+24+19*j,6,7.2,active?'#ffffb5':night)
  for(let j of [16,24])box(x-37,506-j,74,6,ink)
  center((i+1),x,543,23,active?green:paper,800)
 }
}
function channels(q,t){
 const wet=S.pipe(q.cells).wet
 center('泉眼',223,246,19,green)
 line([[236,276],[292,276],[292,235],[338,235]],'#7edfce',18)
 Horizon.pine(733,549,131,'#226259','#96c56e',122)
 center('杉根',728,577,18,gold)
 line([[632,517],[663,517],[663,547],[729,547]],'#987045',15)
 for(let j=0;j<16;j++){
  const x=323+94*(j%4),y=235+94*floor(j/4)
  mount(q,j,x,y,94,94)
  for(let [w,c]of [[35,'#67352e'],[31,'#d19258'],[22,'#362531'],[13,wet[j]?'#64dbc3':'#735948']]){
   dot(x,y,w*.56,c)
   for(let k=0;k<4;k++)if(q.cells[j]&(1<<k)){
    let [a,b]=S.cardinal[k]
    line([[x,y],[x+a*47,y+b*47]],c,w)
   }
  }
  dot(x,y,5,wet[j]?'#e4ffdd':'#d69c6b')
  if(wet[j])for(let k=0;k<4;k++)if(q.cells[j]&(1<<k)){let r=(t*37+j*15)%41,[a,b]=S.cardinal[k];dot(x+a*r,y+b*r,2.85,'#e8ffe6')}
 }
}
function buckets(q,t){
 center('目标    4 斗      /      4 斗      /      0 斗',463,228,22,gold)
 for(let i=0;i<3;i++){
   let x=277+185*i,v=q.cells[i],y=487-25*S.cap[i],w=v*25
   mount(q,i,x,421,176,321)
   box(x-53,y,106,487-y,ink)
   box(x-53,487-w,106,w,down(y,250,'#a5fff6','#34b1ba','#156282'))
   if(w>0)for(let j=0;j<3;j++)foam(x-49+31*j,490-w+sin(t*3+j)*3,38,4,'#c4fff2')
   path('M'+(x-54)+' '+y+'V490H'+(x+54)+'V'+y,null,gold,6)
   for(let j=0;j<S.cap[i];j++)line([[x-53,487-j*25],[x-40,487-j*25]],'#fff2c4',1.35)
   center(v+' 斗',x,443,24,paper,800)
   center(S.cap[i]+' 斗桶',x,527,19,q.selected===i?green:paper)
   if(q.selected===i)center('已选中',x,563,16,green)
 }
}
function optics(q,t){
 const {path:beam,reflected,ok}=S.beam(q.cells),X=x=>466+(x-2)*92,Y=y=>390+(y-1.5)*82
 for(let x=0;x<5;x++)for(let y=0;y<4;y++)dot(X(x),Y(y),3,'#2c5869')
 for(let j=0;j<4;j++){
  let [a,b]=S.mirrors[j];mount(q,j,X(a),Y(b),95,96)
 }
 let ps=beam.map(([x,y])=>[X(x),Y(y)])
 line(ps,'#ffbf4142',17);line(ps,'#ffad50',6.21);line(ps,'#fff3ad',2.05)
 for(let i=0;i<ps.length-1;i++){
   let a=(t*1.31+i*.55)%1
   dot(ps[i][0]+(ps[i+1][0]-ps[i][0])*a,ps[i][1]+(ps[i+1][1]-ps[i][1])*a,4,'#fffac5')
 }
 for(let j=0;j<4;j++){
   let [a,b]=S.mirrors[j],x=X(a),y=Y(b)
   at(x,y,()=>{
    box(-39,-5,78,10,'#e1b262',4);box(-38,-5,76,4.2,'#a4ffff',2)
    for(let n of [-37,37])dot(n,0,5,'#80503e')
   },1,1,(q.cells[j]?1:-1)*pi/4)
   center(j+1,x,y+62,18,reflected.includes(j)?green:pale)
 }
 Htower(X(-1),Y(2));star(X(5),Y(3),21,ok?green:gold)
 center('信标',X(5),Y(3)+41,15,paper)
 function Htower(x,y){Quill.glow(x,y,47,'#ffca45c7','#ffae3100');dot(x,y,12,16,gold);dot(x,y,6,11,paper)}
}
function flock(q,t){
 center('北',464,206,22,gold)
 for(let j=0;j<9;j++){
  const x=464+(j%3-1)*120,y=286+109*floor(j/3),up=q.cells[j]
  mount(q,j,x,y,115,107)
  at(x,y,()=>{
    path('M0 -32 Q9 -24 6 -7 L23 -5 L44 14 L20 9 L5 4 L5 11 L10 22 L-10 22 L-5 11 L-5 4 L-20 9 L-44 14 L-23 -5 L-6 -7 Q-9 -24 0 -32Z',up?green:'#d19c71',ink)
    path('M-4 -24L0 -37L4 -24Z',gold)
    dot(2,-20,1.9,ink);line([[-30,3],[-18,2],[-12,-3]],ink,1.6)
   },.92,.93,up?0:pi)
 }
}
function draw(m){
 const q=m.q,i=q.i
 framePanel(82,37,1116,644);close(1146,87)
 center('海标  '+('ABCDE'[i]),190,93,20,gold)
 txt(S.names[i],265,90,34,paper,780)
 txt(S.lines[i],142,143,20,pale,540,'left',970)
 box(143,180,662,414,'#091d30',15)
 edge(143,180,662,414,'#42606b',1,15)
 ;[pipes,channels,buckets,optics,flock][i](q,m.t)
 portrait(984,241,i,.8)
 center(Passage.islands[i][3],984,315,19,paper)
 center('操作 '+q.tries+' 次',984,350,16,pale)
 btn('hint',i===0?'再听一遍':'提示一步',859,386,250,56,3,'H',20)
 btn('retry','重置机关',859,459,250,56,0,'R',20)
 btn('esc','回到栈桥',859,532,250,56,0,'Esc',20)
 center(q.advice||'点按机关，或用方向键选择、E 操作',640,632,20,q.advice?gold:pale,640,966)
 grain(.028)
}
return {draw}
})()
