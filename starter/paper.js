/* Coastline, ink and tree stamps are drawn from the navigation model. */
function printChart(g,P,high){
 const a=document.createElement('canvas')
 a.width=g.W*P;a.height=g.H*P
 const c=a.getContext('2d'),pi=Math.PI
 let v=87413
 function rnd(){v=(Math.imul(1664525,v)+1013904223)>>>0;return v/4294967296}
 function line(points,color,w=1){
  c.beginPath();for(let [x,y] of points)c.lineTo(x,y)
  c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 function disk(x,y,rx,ry,co){
   c.fillStyle=co;c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*pi);c.fill()
 }
 function poly(p,co){c.fillStyle=co;c.beginPath();for(const q of p)c.lineTo(...q);c.closePath();c.fill()}
 function loop(kind){
   const corners=new Map(),paths=[]
   function put(x,y,u,w){const k=x+' '+y;if(!corners.has(k))corners.set(k,[]);corners.get(k).push([u,w])}
   for(let y=0;y<g.H;y++)for(let x=0;x<g.W;x++)if(g.cell(x,y)===kind){
     if(g.cell(x,y-1)!==kind)put(x,y,x+1,y)
     if(g.cell(x+1,y)!==kind)put(x+1,y,x+1,y+1)
     if(g.cell(x,y+1)!==kind)put(x+1,y+1,x,y+1)
     if(g.cell(x-1,y)!==kind)put(x,y+1,x,y)
   }
   while(corners.size){
     const start=corners.keys().next().value,p=[]
     let k=start
     do{
       let [x,y]=k.split(' ').map(Number),exits=corners.get(k),end=exits.pop()
       if(!exits.length)corners.delete(k)
       p.push([(x+rnd()*.21-.105)*P,(y+rnd()*.21-.105)*P])
       k=end.join(' ')
     }while(k!==start)
     paths.push(p)
   }
   let all=new Path2D()
   for(let p of paths){
     let e=p[p.length-1],q=p[0]
     all.moveTo((e[0]+q[0])/2,(e[1]+q[1])/2)
     for(let j=0;j<p.length;j++){
       let m=p[j],n=p[(j+1)%p.length]
       all.quadraticCurveTo(...m,(m[0]+n[0])/2,(m[1]+n[1])/2)
     }
     all.closePath()
   }
   return all
 }
 const wash=c.createLinearGradient(0,0,a.width,a.height)
 wash.addColorStop(0,'#195761');wash.addColorStop(.46,'#206671');wash.addColorStop(1,'#114755')
 c.fillStyle=wash;c.fillRect(0,0,a.width,a.height)
 let reef=loop(2),shore=loop(1)
 function edge(path,w,color){c.lineWidth=w;c.lineJoin='round';c.strokeStyle=color;c.stroke(path)}
 for(let j=0;j<29;j++){
   let x=rnd()*a.width,y=rnd()*a.height,d=rnd()*330+130
   const sw=c.createRadialGradient(x,y,0,x,y,d)
   sw.addColorStop(0,'rgba(83,192,162,.23)');sw.addColorStop(1,'rgba(54,176,175,0)')
   c.fillStyle=sw;c.fillRect(x-d,y-d,2*d,2*d)
 }
 for(let j=0;j<3915;j++){
   let x=rnd()*a.width,y=rnd()*a.height,l=rnd()*11+3
   line([[x-l,y],[x-l*.4,y-1],[x,y+.4],[x+l*.58,y-.52]],'rgba(188,243,222,.18)',.6+rnd())
 }
 for(let x=0;x<=g.W;x++)line([[x*P,0],[x*P,a.height]],x%5?'#d1eee40c':'#d1eee421')
 for(let y=0;y<=g.H;y++)line([[0,y*P],[a.width,y*P]],y%5?'#d1eee40c':'#d1eee421')
 c.setLineDash([6,7]);edge(reef,3,high?'#aae7d7':'#ffce86');c.setLineDash([])
 c.fillStyle=high?'#53aaa6':'#cdaf76';c.fill(reef)
 c.save();c.clip(reef)
 for(let y=0;y<a.height;y+=11)line([[27*P,y],[36*P,y+53]],high?'#94d5c5':'#e5d2a2',1.4)
 c.restore()
 for(let [w,co]of [[97,'#75d4c519'],[62,'#86d6b627'],[33,'#7bcabc6d'],[14,'#efe6b8'],[10,'#7aa69a'],[7,'#214e51']])edge(shore,w,co)
 c.fillStyle='#ebd199';c.fill(shore)
 c.save();c.clip(shore)
 for(let i=0;i<21000;i++){
   let x=rnd()*a.width,y=rnd()*a.height,w=.6+2.3*rnd()
   disk(x,y,w,w*.6,i%3?'#9f7b494a':'#fff2c6b0')
 }
 for(let [w,co]of [[37,'#d9b675'],[29,'#f4dc9c'],[6,'#804828']])edge(shore,w,co)
 for(let [x,y,rx,ry]of g.islands){
   const a1=(x+.5)*P,a2=(y+.5)*P
   for(let j=0;j<4;j++){
     let r=1-j*.195
     c.beginPath()
     for(let m=0;m<=64;m++){
       let t=2*pi*m/64
       let h=(.78+.11*Math.sin(5*t+x+j*.13)+.045*Math.cos(8*t-y)+.07*Math.sin(11*t+x*y))*P*r
       c.lineTo(a1+Math.cos(t)*h*rx,a2+Math.sin(t)*h*ry)
     }
     c.closePath();c.fillStyle=['#bcc68a','#8daf7e','#528c6a','#376c5b'][j];c.fill()
     c.strokeStyle='#46654994';c.lineWidth=1.1;c.stroke()
   }
 }
 c.restore()
 for(let i=0;i<g.map.length;i++){
   if(g.map[i]!==1)continue
   const x=i%g.W,y=Math.floor(i/g.W),u=(x+.5)*P,v0=(y+.5)*P
   if(rnd()<.4){
    let k=7+rnd()*13
    disk(u+3,v0+k*.64,k,k*.39,'#082f3291')
    poly([[u-k,v0+k*.62],[u,v0-k*1.4],[u+k,v0+k*.6],[u+3,v0+k*.4]],'#194c44')
    poly([[u-k,v0+k*.62],[u,v0-k*1.4],[u-1,v0+k*.26]],'#508764')
    line([[u,v0-k*1.1],[u,v0+k*.9]],'#173d32',1.1)
    for(let r=0;r<3;r++)line([[u,v0-k*.93+r*k*.54],[u-k*(.34+r*.159),v0-k*.33+r*k*.48]],'#b4bd72',1.4)
   }else if(rnd()<.3){
    let z=9+rnd()*11
    poly([[u-z,v0+7],[u-3,v0-z],[u+z,v0+8]],'#6d785d')
    poly([[u-z,v0+7],[u-3,v0-z],[u+1,v0+2]],'#f4dbad')
   }
 }
 // The coast and all soundings share one grid. Local marks double as navigation aids.
 c.lineJoin='round';c.lineCap='round'
 for(let i=0;i<2300;i++){
   const x=rnd()*a.width,y=rnd()*a.height,ty=g.cell(Math.floor(x/P),Math.floor(y/P))
   if(ty===1){
    if(rnd()<.63){
     disk(x,y,1.5,.9,'#fedb8e95');line([[x,y],[x+3,y-4]],'#424b395e',.92)
    }else line([[x-2,y+2],[x-1,y-1],[x,y+1],[x+3,y-2]],'#0e47355e',1.2)
   }else if(ty===2&&!high&&rnd()<.45){
    disk(x,y,1.6,1,'#74482f9a')
   }else if(i%9===1){
    const h=rnd()*9+4
    line([[x-h,y+1],[x-h*.45,y-1],[x,y],[x+h*.45,y-1],[x+h,y+1]],'#c0f5dc52',1.1)
   }
 }
 for(let y=4;y<=29;y+=4){
   const x=Array.from({length:6},(_,i)=>29+i).find(x=>g.cell(x,y)===2)
   if(!x)continue
   c.save();c.translate((x+.43)*P,(y+.58)*P)
   disk(0,3,9,3,'#032d3359')
   line([[0,0],[0,-16]],'#442e21',2.3)
   poly([[0,-16],[10,-13],[0,-9]],high?'#186c63':'#ad3d2b')
   c.fillStyle='#ffe190';c.fillRect(-3,-4,6,4)
   c.restore()
 }
 // Cutaway ridges, tide pools and architectural details placed clear of each pickup centre.
 const art=[[8.1,6.1,0],[11,28.5,1],[23.6,1.1,2],[37.35,5,3],[43,27.2,4],[25.8,18.4,5]]
 for(const [x,y,k]of art){
   c.save();c.translate((x+.5)*P,(y+.5)*P);c.scale(1.07,1.07)
   vignette(c,k);c.restore()
 }
 for(let i=0;i<6;i++){
   const [x,y]=i===5?g.home:g.marks[i]
   c.save();c.translate((x+.5)*P,(y+.5)*P)
   disk(0,1,23,16,'#0429364a')
   c.strokeStyle='#fff3d799';c.lineWidth=1.5;c.beginPath();c.ellipse(0,0,20,15,0,0,Math.PI*2);c.stroke()
   for(let z of [-1,1]){
    c.fillStyle='#654433';c.fillRect(23*z-3,-6,6,19)
    disk(23*z,-5,3.3,2.2,'#f8dfaa')
    line([[23*z,0],[23*z,9]],'#f0bb75',1)
   }
   c.fillStyle='#684334';c.fillRect(-23,4,46,12)
   for(let j=-21;j<23;j+=6){c.fillStyle='#dbb37b';c.fillRect(j,4,5,9)}
   line([[-20,15],[20,15]],'#ffe295',1)
   c.restore()
 }
 return a
}

function vignette(c,id){
 const sand='#ffe8af',chalk='#fff4d0',brown='#633f32',dark='#0c4448',rust='#b94d2f',green='#367057'
 const draw=(p,fill,edge=null,w=1)=>{
   c.beginPath();for(const q of p)c.lineTo(...q)
   if(fill){c.closePath();c.fillStyle=fill;c.fill()}
   if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
 }
 const path=(p,col,w=1)=>draw(p,null,col,w)
 const rect=(x,y,w,h,co)=>{c.fillStyle=co;c.fillRect(x,y,w,h)}
 const dot=(x,y,r,h,col)=>{c.beginPath();c.ellipse(x,y,r,h,0,0,Math.PI*2);c.fillStyle=col;c.fill()}
 c.save();c.lineJoin='round';c.lineCap='round'
 dot(0,11,48,15,'#103b3a57')
 if(id===0){
   for(let k=0;k<5;k++){
    let x=-33+k*16,y=10+(k%2)*5,h=[35,51,68,43,27][k]
    draw([[x-10,y],[x-8,y-h+7],[x,y-h],[x+8,y-h+4],[x+9,y],[x,y+3]],'#667869',dark)
    draw([[x-9,y],[x-8,y-h+7],[x,y-h],[x+2,y-12]],'#cdaa7e')
    draw([[x-8,y-h+7],[x,y-h],[x+8,y-h+4],[x,y-h+10]],chalk,dark,.65)
    path([[x+4,y-h+13],[x+3,y-7]],dark,.85)
    path([[x-9,y+2],[x-1,y+5],[x+7,y+3]],chalk,1.4)
   }
   for(let j=0;j<3;j++)path([[-51,-22-5*j],[-35,-23-5*j],[-30,-26-5*j]],chalk,.9)
 }else if(id===1){
   for(const [x,y,h]of [[-16,8,72],[15,13,56]]){
    rect(x-3,y-h,6,h,brown)
    for(let j=0;j<4;j++){
      let b=24-j*3,k=y-8-j*(h*.21)
      draw([[x-b,k],[x-6,k-20],[x,k-32],[x+b,k-2],[x+6,k-5],[x-3,k+1]],j%2?green:'#195846',dark)
      path([[x-b+2,k-1],[x-5,k-21],[x,k-31]],'#c7d488',1.8)
      path([[x-12,k-3],[x-5,k-11],[x-7,k-8]],'#85b572',1.4)
    }
    path([[x,y-45],[x,y+3]],brown,1)
   }
   for(let i=0;i<6;i++)dot(-30+12*i,15+(i%2)*3,4,2,i%2?sand:'#b08c56')
 }else if(id===2){
   for(let y=-2;y<=1;y++)for(let x=-2;x<=1;x++){
    const a=20*x+7*y,b=12*y
    draw([[a,b],[a+18,b],[a+24,b+10],[a+6,b+10]],(x+y)%2?'#a1d9cf':'#f7f0d2',brown)
    path([[a+6,b+4],[a+18,b+4]],'#fffdf1',1)
   }
   for(let x of [-18,6,27])draw([[x-12,10],[x-2,-6],[x+10,11]],chalk,'#aa844e')
   path([[-42,15],[-42,-17],[-25,-19],[-25,12]],brown,3)
   path([[-46,-9],[-21,-11]],brown,3)
 }else if(id===3){
   dot(1,9,35,11,'#c9ac77')
   draw([[-16,7],[-9,-43],[8,-43],[15,7],[0,10]],chalk,brown,1.3)
   draw([[0,-43],[8,-43],[15,7],[1,10]],'#d5b993')
   draw([[-13,-10],[11,-16],[10,-28],[-12,-23]],rust)
   rect(-15,-45,29,5,dark);rect(-8,-60,16,15,brown);rect(-6,-58,12,10,'#ffd36c')
   draw([[-13,-59],[0,-70],[13,-59]],rust,dark,1.5)
   path([[0,-69],[0,-77]],brown,1.6)
   rect(-4,-5,7,13,dark);rect(-5,-36,4,6,dark)
   path([[-23,11],[-1,14],[21,11]],sand,2)
 }else if(id===4){
   for(let k=0;k<6;k++){
    let x=-33+k*13,y=17-7*k
    path([[x,y+3],[x-4,y-2],[x,y],[x+1,y-5],[x,y],[x+5,y-1]],brown,1.6)
   }
   for(let [x,y,r] of [[-20,-28,13],[2,-51,16],[29,-37,12]]){
    draw([[x-r,y-6],[x-4,y-4],[x,y],[x+7,y-6],[x+r,y-5],[x+5,y-1],[x,y+5],[x-6,y-1]],chalk,dark,.85)
   }
 }else{
   for(let [x,y,w] of [[17,-5,21],[-19,3,16],[1,9,16]]){
    rect(x-w,y-20,w*2,23,chalk);rect(x+3,y-20,w-3,23,'#d6b077')
    draw([[x-w-5,y-16],[x-w+4,y-31],[x+w-2,y-31],[x+w+5,y-16]],rust,brown,1.2)
    path([[x-w-4,y-16],[x+w+4,y-16]],sand,1.5)
    for(let i=0;i<w*2-1;i+=5)path([[x-w+i,y-18],[x-w+i+4,y-29]],'#e5824a',.9)
    rect(x-w+5,y-11,7,14,brown);rect(x+4,y-11,8,7,dark)
   }
   path([[-3,-28],[-3,-66]],brown,2)
   draw([[-3,-65],[21,-60],[12,-57],[21,-53],[-3,-55]],'#e7a33a',brown,.7)
   path([[-50,13],[-4,15],[39,14]],sand,3)
 }
 c.restore()
}
