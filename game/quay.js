/* Side-view field trips. The boardwalk follows a continuous path under the character's shoes.
   The two planted feet swing in opposite phase to the arms. */
const Quay=(()=>{
const {ctx,sin,cos,pi,T,max,min,abs,floor,hypot,clamp,mix,seed,at,inside,opacity,stamp,pic,box,edge,path,shape,line,dot,ring,arc,grad,down,radial,glow,tint,star,foam,rose,txt,center,letters,within,grain}=Quill
const {gold,green,paper,pale,ink,night,peach,tag,hit,hot,plate,btn,stampSeal,gem,book,coin,compass,close,framePanel,portrait}=Brass
const H=Horizon,g=Soundings,p=Passage,L=Lagoon
const W=2460,walkY=x=>524+14*sin(x*.006)-24*sin(.0028*x+.1)
let images={}
const pal=[['#733e46','#a95541','#e99e55'],['#143740','#225d52','#cda862'],['#2a4861','#9c795b','#ffdda0'],['#171f39','#29304c','#c67246'],['#3f2f45','#8e464e','#f6a357'],['#202139','#60383a','#f9b660']]
function surveyor(x,y,side,step,t,amount=0,k=6,size=1){
 const a=cos(step),stride=amount,dy=(cos(step*2)-1)*1.77*stride+1.22*sin(2.06*t)*(1-stride)
 const coat=['#bc512a','#daa343','#476c7a','#454662','#238388','#735046','#195676'][k],hat=['#702936','#407954','#cc7843','#182c47','#ac4c32','#132138','#142d47'][k],scarf=['#f9c14d','#163d3d','#a53e23','#ab4c2c','#e9c376','#457f82','#e94c27'][k]
 const skin='#e49355',dark='#141e31',pale='#ffd688'
 dot(x,y+1,35*size,6*size,'#11182883')
 at(x,y,()=>{
   for(let f of [-1,1]){
    // Support leg cancels boardwalk travel. Swing leg clears the planks and lands with matching velocity.
    const phase=(step/T+(f===1?0:.5))%1,v=phase*2-1
    const local=v<=0?18.75-75*phase:-18.75+37.5*(2*v*v*(3-2*v)-v)
    let swing=f*a*stride,up=v<=0?0:sin(pi*v)**2*stride
    let foot=mix(f*5,local,stride),sole=(walkY(x+foot*side*size)-walkY(x))/size
    let lift=-5+sole-11.25*up,knee=swing*7+up*12+2.6
    let pants=f===1?'#2b3e51':'#17293c'
    line([[0,-46+dy],[knee,-24+dy-up*5],[foot,lift]],dark,14)
    line([[0,-46+dy],[knee,-24+dy-up*5],[foot,lift]],pants,11.8)
    line([[knee+4,-20+dy-up*4],[foot+3,lift]],'#825644',5.6)
    at(foot,lift,()=>{
      path('M -7 -7 L 6 -6 L 8 -2 Q19 -2 15 5 L -7 5Z','#5b372e',dark,1.65)
      line([[-6,4],[14,4]],dark,2.1);line([[0,-4],[6,-4]],'#de9051',1.7)
    },1,1,up*.31*cos(pi*v)+side*.067*cos(x*.006))
   }
   at(0,dy,c=>{
    c.rotate(.049*stride)
    const arm=(s)=>{
      const z=-s*a*stride,e=s===1?coat:hat
      let x=z*21+5,y=-45+abs(z)*-6
      line([[-4,-77],[z*9-4,-58],[x,y]],dark,15)
      line([[-4,-77],[z*9-4,-58],[x,y]],e,12)
      dot(x+2,y+2,5.24,6.44,skin)
      line([[x-6,y-4],[x+5,y-5]],'#ea9f4e',2.8)
    }
    arm(-1)
    box(-21,-72,12,31,'#80472d',4);edge(-21,-72,12,31,dark,2,4)
    box(-24,-75,14,12,'#ae6843',3);line([[-19,-70],[-18,-49]],'#e6914b',2)
    path('M-15 -38 Q-17 -85 -4 -86 Q14 -85 14 -64 L17 -39 Q3 -36 -15 -38Z',coat,dark,1.9)
    line([[8,-74],[10,-42]],'#efb052',1.51)
    line([[-13,-48],[14,-51]],'#62332c',4.5)
    box(-6,-54,10,7,'#b97641',2);box(-4,-52,5,3,gold)
    line([[0,-77],[-13,-51]],'#a76137',3.6)
    arm(1)
    at(0,-85,()=>{
      path('M-13 -5 Q-23 -28 3 -34 Q21 -28 17 -13 L22 -8 L17 -5 Q16 6 4 6 Q-9 4 -13 -5Z',skin,dark,1.61)
      path('M-17 0Q-28 -32 3 -37L20 -27L8 -25Q-5 -18 -2 -9L-9 -13L-12 -2Z','#392433')
      dot(-4,-10,4,5.5,'#c56842');dot(11,-13,2.2,3.53,dark);dot(11,-14,1,1,'#fff1ae')
      line([[7,-19],[14,-18]],dark,2.17)
      path('M10 -2 Q13 0 16 -2',0,'#82342e',1.35)
      if(k===2||k===5||k===0){
        path('M-7 -7 Q5 3 13 -4 L18 -5 Q20 7 6 12 L-8 2Z',k===0?'#714233':'#ddc9ae')
        for(let j=0;j<5;j++)line([[-3+j*4,-2],[-1+j*4,3+3*sin(j*.7)]],k===0?'#95583a':'#a59580',1.15)
      }
      if(k===0||k===3){ring(11,-12,6.1,dark,1.6);line([[4,-13],[-4,-12]],dark,1.6)}
      if(k===1||k===4)path('M-16 -18Q-40 -14 -24 13L-14 -1Z','#422838')
      path('M-20 -16 Q-26 -34 -15 -36 Q7 -48 22 -29 L15 -24 L-20 -16Z',hat,dark,1.7)
      if(k===2||k===4){
       path('M-30 -22 Q-35 -26 -13 -29 Q4 -49 20 -30 Q31 -29 36 -23 L10 -20Z',k===2?'#e9be6f':'#974c2b',dark,1.6)
       line([[-29,-23],[8,-24],[35,-24]],'#e7b77c',2.3)
      }else path('M-20 -16 Q8 -32 30 -21 Q22 -18 11 -20Z',dark)
      line([[-19,-21],[-10,-25],[18,-29]],'#f4bd69',2.1)
      star(-2,-31,5,pale,.42)
      path('M-14 -2L11 4 L11 10 L-13 7Z',scarf,dark,1.27)
      let q=2*sin(t*3)-stride*4
      path('M-13 0Q-25 '+(q+10)+' -45 '+q+'L-39 '+(q+9)+'Q-23 '+(q+10)+' -12 4Z',scarf)
      line([[-13,1],[8,7]],'#ffce656b',2)
    },1,1,.028*sin(1.4*t+1))
   })
 },side*size,size)
}
function station(k,x,y,t){
 const [d,f,b]=pal[k],g='#e4a450',deep='#372f3e'
 at(x,y,()=>{
  if(k===0){
    // organ pipes carved from the lee side of the columns
    for(let j=0;j<8;j++){
      let x=j*46-170,h=119+sin(j*1.6+.58)*53+45
      H.rock(x,-11,72,h,d,f,j*471)
      box(x-16,-h,34,h-3,grad(x-17,0,x+17,0,'#ac593c','#f7ad57','#b97037','#543244'))
      dot(x+1,-h,18,7,g);dot(x,-h,12,4,d)
      for(let u=0;u<5;u++)dot(x,-h+17+u*14,4.2,4.8,deep)
      for(let w of [19,26,58])box(x-17,-w,36,5,deep)
    }
  }else if(k===1){
    const a=t*.48
    for(let x of [-127,127]){
      box(x-10,-204,20,209,'#4c302e')
      box(x-4,-196,4,183,'#e5ae63')
    }
    for(let n=0;n<3;n++){let x=-190+n*105;box(x,-212,110,22,'#704530');line([[x,-211],[x+111,-211]],b,4)}
    ring(0,-108,90,deep,12);ring(0,-108,84,'#e89848',5);ring(0,-108,59,'#643426',8)
    for(let i=0;i<12;i++)at(0,-108,()=>{
      line([[0,0],[0,-94]],'#6c3d2d',11);line([[-2,0],[-2,-93]],'#e4a25c',2.64)
      box(-21,-102,45,14,'#77442b',3);box(-20,-101,42,4,'#ffd272')
    },1,1,a+i*T/12)
    dot(0,-108,22,deep);dot(0,-108,14,g);dot(0,-108,7,deep)
    for(let r=0;r<26;r++){let y=-199+(r*29+t*157)%196;dot(-104+6*sin(r*21),y,3,7,'#a8ffe2a1')}
  }else if(k===2){
    L.mill(-133,-29,2.18,t*.51)
    for(let i=0;i<3;i++){
      const h=135-i*25,x=i*78-53
      box(x,-h,73,h,grad(x,0,x+73,0,'#632d29','#e6904b','#975334'),7)
      for(let y of [-15,-h+14])box(x-3,y,78,8,deep,3)
      dot(x+37,-h,37,10,paper);dot(x+36,-h,32,7,'#518e9c')
      center(['八','五','三'][i],x+37,-h*.45,25,paper,800)
    }
  }else if(k===3){
    H.cottage(69,-5,2.19,0,false);H.tower(-64,0,1.91,false);H.beam(-68,-344,t,552)
  }else if(k===4){
    for(let x of [-104,-33,63,101]){box(x,-155,11,157,d,3);box(x,-143,4,141,b)}
    box(-139,-131,280,12,d);box(-114,-49,228,17,d)
    path('M-202 -143 Q-110 -143 0 -239 Q111 -148 186 -149 Q107 -128 0 -134 Q-142 -130 -202 -143Z',f,d,5)
    path('M-190 -142Q0 -160 0 -239Q66 -175 186 -149Q105 -151 -190 -142',d)
    line([[-190,-142],[-100,-138],[83,-140],[185,-148]],g,4.2)
    for(let i of [-56,33,97]){line([[i,-127],[i,-83]],d,2);dot(i,-84,12,19,'#d14c30');glow(i,-84,28,'#ffd751c4','#ff932300')}
    H.flock(t,-180,-286,8,d)
  }else{
    H.cottage(66,-7,3.05,0,false);H.cottage(-108,0,1.99,1)
    line([[-130,-2],[-130,-266],[-19,-194]],d,12);line([[-130,-212],[-35,-199]],d,7);line([[-22,-194],[-22,-136]],d,2.3)
    Brass.crate(-22,-98,1.38)
    Cutter.pennon(-130,-263,70,31,t)
  }
 })
}
function build(k){
 const [d,f,b]=pal[k],r=seed(547+412505*k)
 images={k}
 images.sky=stamp(1510,720,()=>{
   H.sky(k,384,k===3?539:814,k===1?178:188,1510)
   H.ridge(k,401,115,0,1510,.066,2,675)
   H.ridge(k,416,82,0,1510,.34,5,516)
   H.ridge(k,405,55,0,1510,.61,3,723)
   H.water(k,411,733,1510)
 })
 images.far=stamp(2000,720,()=>{
   for(let [x,w]of [[140,180],[602,145],[1242,204],[1763,176]]){
    for(let j=0;j<24;j++){
     let p=x+r(-w,w)
     H.rock(p,435+r(-2,12),r(28,96),r(21,80),tint(d,f,.3),b,j*8326)
    }
    for(let j=0;j<18;j++){
     const p=x+r(-w*.88,w*.86)
     if(k===1||k===5)H.pine(p,r(389,426),r(72,208),tint(d,f,.39),f,j*304)
     else if(k===2||k===4){if(j%5===0)H.cottage(p,407,r(.51,1.05),j)}
     else H.rock(p,404,r(23,76),r(24,203),d,f,j*841)
    }
    if(k===2)L.mill(x-48,403,1.2,.42)
    if(k===5)H.tower(x+43,397,.71)
    for(let j=0;j<30;j++)dot(x+r(-w,w),r(435,466),r(3,46),r(1,3),d+'69')
   }
 })
 images.background=stamp(W,720,()=>{
   for(let x of [389,971,1626,2265]){
     const y=walkY(x)
     for(let j=0;j<16;j++){
       let u=x+r(-191,161),h=r(44,157)
       H.rock(u,walkY(u)+15,r(33,160),h,d,f,48197*j)
     }
     if(k===0){
       for(let i=0;i<6;i++)H.rock(x-108+i*31,y-37,r(37,88),r(126,330),d,b,i*44)
     }else if(k===1){
       for(let i=0;i<8;i++)H.pine(x+r(-174,130),y-28,r(207,441),d,'#799242',i*777,-.07)
     }else if(k===2){
       for(let j=0;j<8;j++){
        let a=x+r(-160,140),w=r(56,105),h=r(30,142)
        shape([[a-w,y-29],[a-9,y-h],[a+18,y-h+3],[a+w,y-29]],'#fff6d7')
        shape([[a-9,y-h],[a+18,y-h+3],[a+w,y-29],[a+w*.13,y-30]],'#ccb699')
       }
       H.cottage(x-60,y-11,1.2,0)
     }else if(k===3||k===5){
       for(let i=0;i<5;i++)H.pine(x+r(-155,135),y-45,r(140,342),d,f,i*645,-.085)
       H.cottage(x-66,y-33,1.83,k,k!==3)
       H.cottage(x+73,y-9,1.4,0,false)
     }else{
       for(let i=0;i<123;i++){
        let u=x+r(-179,160),h=r(56,206)
        line([[u,y-8],[u+6,y-h/2],[u+34,y-h]],i%2?f:b,r(1.5,3))
        dot(u+34,y-h,4,18,i%4?'#fcbd74':d,.31)
       }
     }
   }
   for(let x=68;x<W;x+=132){
     let y=walkY(x)
     box(x-3,y-53,8,54,d)
     line([[x,y-53],[x+65,y-38],[x+132,walkY(x+132)-53]],'#5e382a',4.1)
     line([[x,y-54],[x+65,y-39],[x+132,walkY(x+132)-54]],b,1.54)
   }
 })
 images.bridge=stamp(W,720,()=>{
   for(let x=0;x<=W+27;x+=18){
    let y=walkY(x)
    box(x,y,20,39,d);box(x,y+2,19,7,f)
    box(x,y+14,19,7,'#82452f')
    box(x,y-5,19,6,r()>.5?'#f2b965':'#dfa65f')
    box(x,y-4,2,6,'#5d3c31');dot(x+5,y-2,1.4,1.2,d)
    if((x/18)%7===0){
     box(x,y+24,26,172,d);box(x+3,y+36,6,157,f)
     line([[x+5,y+98],[x+121,y+40]],d,13)
     for(let k=0;k<4;k++)line([[x-4,y+43+k*4.24],[x+28,y+42+k*4.24]],k%2?b:'#754029',4)
    }
   }
   for(let x=133;x<W;x+=344){
     const y=walkY(x)
     box(x-5,y+8,14,51,d);dot(x+2,y+6,7,4,b);box(x-5,y+20,14,8,f)
   }
   for(let j=0;j<110;j++){
    let x=r(W);dot(x,r(660,717),r(4,74),r(1,3),j%3?d+'99':b+'9d')
   }
   for(let x of [19,W-38]){let y=walkY(x);H.rock(x,y+203,374,276,d,f,x)}
 })
 images.fore=stamp(W,720,()=>{
   for(let i=0;i<40;i++){
     let x=r(-40,W+40)
     H.rock(x,749,r(26,180),r(61,129),d,f,i)
   }
   for(let x of [123,768,1578,2016,2377])for(let i=0;i<98;i++){
      const u=x+r(-143,130),v=743-r(75),h=r(34,143),a=r(6,74)
      shape([[u,v],[u+a*.31,v-h*.55],[u+a,v-h],[u+9,v]],i%4?d:f)
      if(i%8===0)dot(u+a,v-h,4,16,b,.32)
   }
 })
}
const stops=[162,509,846,1250,1705,2165]
function excursion(i){return {i,x:166,face:1,phase:0,moving:0,target:null,interact:false,cam:0}}
function nearest(s){
 const a=stops.findIndex(v=>abs(s.x-v)<89)
 return a
}
function arrive(s,i,interact=true){s.target=stops[i];s.interact=interact}
function step(s,dt,input){
 const dest=s.target
 if(input){s.target=null;s.interact=false}
 let d=input?Math.sign(input):dest===null?0:Math.sign(dest-s.x)
 let old=s.x
 s.x=clamp(s.x+d*min(254*dt,input||dest===null?100:abs(s.x-dest)),92,W-92)
 if(s.x!==old)s.face=Math.sign(s.x-old)
 s.phase+=abs(s.x-old)*T/(75*1.02)
 s.moving=mix(s.moving,s.x!==old?1:0,clamp(dt*18))
 s.cam=clamp(s.x-475,0,W-1280)
 if(s.target!==null&&abs(s.x-s.target)<1.2){
   let act=s.interact;s.target=null;s.interact=false;return act
 }
 return false
}
function name(m,j){
 let s=m.land,k=s.i
 if(j===0)return '回到船上'
 if(j===1)return p.islands[k][3].split(' · ')[1]+'  ·  委托'
 if(j===3)return k===5?'改装南风号':p.has(m.x.seals,k)?'重玩机关':Signals.names[k]
 if(j===5)return '观潮台'
 return p.has(m.x.finds,k*2+(j===4?1:0))?'已收集':'搜寻遗物'
}
function scene(m,hud=true){
 const {land:s,t}=m,k=s.i,cx=s.cam,[d,f,b]=pal[k],data=p.islands[k]
 if(images.k!==k)build(k)
 pic(images.sky,-cx*.18,0)
 H.glints(t,k,411,733-cx*.18)
 H.flock(t,594-cx*.12,159,7,k===3?'#fff6bf':d)
 pic(images.far,-cx*.6,0)
 if(cx<480)Cutter.vessel(t,156-cx,483,.88,1,m.x.kit)
 pic(images.background,-cx,0)
 at(-cx,0,()=>{
  station(k,stops[3],walkY(stops[3])-7,t)
  for(let j of [2,4]){
    const x=stops[j],y=walkY(x)-5,ok=p.has(m.x.finds,k*2+(j===4?1:0))
    if(!ok){Brass.crate(x,y,1.18);glow(x,y-25,68,'#ffe1539b','#ffaf2800');star(x,y-48+sin(t*4)*4,11,paper)}
    else{box(x-24,y-12,48,12,d);box(x-23,y-9,46,3,b)}
  }
  L.docks(2062,walkY(2062),215,.017)
  const v=stops[5],q=walkY(v)
  line([[v-23,q],[v+3,q-83],[v+24,q]],d,6)
  line([[v,q-74],[v+39,q-84]],d,19)
  line([[v-17,q-68],[v+37,q-83]],b,11)
  box(v+36,q-96,9,26,d)
  pic(images.bridge,0,0)
  for(let u of [340,1027,1532,1964,2351]){
   const y=walkY(u)
   line([[u,y+1],[u,y-188],[u+38,y-188]],d,7)
   line([[u,y-161],[u+33,y-188]],d,4);line([[u+31,y-188],[u+31,y-171]],d,3)
   box(u+20,y-175,22,34,d,4);box(u+23,y-169,15,22,'#ffdd6c',3)
   glow(u+30,y-155,56,'#ffb738d0','#ff8d1400');Cutter.pennon(u,y-184,54,24,t+u,'#bb452d')
  }
  surveyor(stops[1]+41,walkY(stops[1]+41)-4,-1,0,t+.81,0,k,1.06)
  surveyor(s.x,walkY(s.x)-5,s.face,s.phase,t,s.moving,6,1.02)
 })
 pic(images.fore,-100-cx*.91,0)
 box(0,0,1280,720,down(510,210,'#0c173000','#0c1835af'))
 if(p.has(m.x.seals,k)){
  const x=1250-cx,y=walkY(1250)-301
  glow(x,y,99,'#fada62c7','#ffe14b00');star(x,y,23+sin(t*3)*4,'#fffbbe')
 }
 if(!hud)return
 for(let j=0;j<stops.length;j++){
   let x=stops[j]-cx,y=walkY(stops[j])-210
   if(x<77||x>1203)continue
   const a=name(m,j),on=nearest(s)===j
   if(on)y+=sin(t*3)*3.5
   plate(x-79,y-22,158,43,on?1:0,19)
   hit(x-78,y-30,157,244,'visit'+j)
   center(a,x,y,18,on?ink:paper,720,145)
   star(x,y+32,7,on?gold:paper)
 }
 plate(23,22,379,81,0,12);portrait(70,62,k,.52)
 txt(data[0]+'   /   '+data[1],117,47,23,paper,770,'left',269)
 txt((k===5?'南风船坞':p.has(m.x.seals,k)?'海标已亮':'海标待修')+'    遗物 '+p.count((m.x.finds>>(2*k))&3)+'/2',117,78,17,gold,630)
 plate(437,27,513,69,0,27)
 line([[470,52],[913,52]],'#b7ccb897',2)
 for(let j=0;j<6;j++){
   const x=470+j*88
   hit(x-39,23,78,74,'visit'+j)
   dot(x,52,7,abs(stops[j]-s.x)<85?green:gold)
   center(['船','委托','遗物',k===5?'船坞':'机关','遗物','观潮'][j],x,75,15.5,paper)
 }
 star(470+clamp((s.x-stops[0])/(stops[5]-stops[0]))*440,43,11,'#ffffff',.73)
 btn('jobs','委托',981,31,109,56,0,'B',20)
 btn('esc','回船',1100,31,155,56,0,'Esc',21)
 btn('L','◀',23,608,97,83,0,'',32);btn('R','▶',133,608,97,83,0,'',32)
 plate(267,622,701,60,0,29)
 const note=t<m.until?m.msg:s.target===null?'按住左右键步行，也可点路牌或上方位置前往':'步行中  ·  点木桥或按方向键可随时改道'
 center(note,617,651,19,paper,625,664)
 let j=nearest(s)
 btn('E',j<0?'附近调查':name(m,j),998,612,258,78,j<0?0:1,'E',22)
 grain(.036)
}
return {scene,step,excursion,arrive,name,nearest,stops,surveyor}
})()
