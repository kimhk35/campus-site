// Campus model. x goes east, y goes south, z is the height above the lawn.
// Each plot contains its centre and its architectural dimensions.
export const plots={
 main:[0,4,16.9,11], explore:[-17,16,7,8], design:[17,16,6,8], learn:[17,29,6.5,8], reflect:[-17,29,6.4,8],
 research:[-15,-16,7,8], study:[-31,-16,6.5,8], garden:[0,-16,7.2,7], botanica:[17,-16,6.6,8], commons:[33,-16,5,8],
 science:[-25,4,8,8.5], music:[25,4,7,8], museum:[-15,-6,6.5,8],engineering:[15,-6,6,8],
 intl:[-36,21,7.5,8],mathesis:[-19,-30,9.6,9],student:[0,-30,7,8],library:[19,-30,7,9],residence:[-37,-30,8.4,8],wellbeing:[37,-30,5.5,8]
};
const {PI,cos,sin,sqrt,max,min,round,abs,floor,hypot}=Math,TAU=PI*2,D=PI/180;
export const ids=Object.keys(plots);
const cream=0xffedc5,stone=0xd6ba8a,white=0xfff9e6,base=0x92796b,brick=0xb57349,tile=0x8f462c,teal=0x234264,slate=0x243c5b,navy=0x183047,gold=0xffb837,glass=0x62d6e4,blue=0x287390,water=0x2dbec8;
const pane=0x1346982,lamp=0x2fff0a1;
export function model(season=2){
 const faces=[];
 let X=0,Y=0,owner=0,seed=5671;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 // Store one color pair per face. Windows and lanterns have emissive glass at dusk.
 function triangle(a,b,c,col){
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],ex=c[0]-a[0],ey=c[1]-a[1],ez=c[2]-a[2];
  const nx=dy*ez-dz*ey,ny=dz*ex-dx*ez,nz=dx*ey-dy*ex,len=hypot(nx,ny,nz);
  if(len<1e-7)return;
  const l=max(0,(-.64*nx+.48*ny+nz)/len/1.28),sky=max(0,nz/len),ambient=.57+sky*.13,lit=ambient+l*.51;
  const r=col>>16&255,g=col>>8&255,b0=col&255;
  const pack=(r,g,b)=>min(255,r)|min(255,g)<<8|min(255,b)<<16;
  const day=pack(r*lit+4*l,g*(lit-.035*l)+3,b0*(lit-.125*l)+10*(1-l));
  const dusk=col===pane?0x6cceff:col===lamp?0xb0f4ff:pack(r*(.19+.24*l)+6,g*(.29+.30*l)+12,b0*(.52+.33*l)+34);
  faces.push(a[0]+X,a[1]+Y,a[2],b[0]+X,b[1]+Y,b[2],c[0]+X,c[1]+Y,c[2],day,dusk,owner,col>=0x1000000?1:0)
 }
 function quad(a,b,c,d,col){triangle(a,b,c,col);triangle(c,d,a,col)}
 const rect=(x,y,z,w,h)=>[[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]];
 function ring(x,y,z,rx,ry,n){return Array.from({length:n},(_,i)=>[x+rx*cos(i*TAU/n),y+ry*sin(i*TAU/n),z])}
 function wall(a,b,col){
  for(let i=0;i<a.length;i++){const j=(i+1)%a.length;quad(a[i],a[j],b[j],b[i],col)}
 }
 function cap(poly,col){for(let i=1;i<poly.length-1;i++)triangle(poly[0],poly[i],poly[i+1],col)}
 function box(x,y,z,w,d,h,col,w2=w,d2=d){
  const top=rect(x,y,z+h,w2,d2);
  if(h)wall(rect(x,y,z,w,d),top,col);
  cap(top,col);
 }
 function disk(x,y,z,r,h,col,t=r,n=16,ratio=1){
  const end=ring(x,y,z+h,t,t*ratio,n);
  if(h)wall(ring(x,y,z,r,r*ratio,n),end,col);
  if(t)cap(end,col)
 }
 function dome(x,y,z,r,h,col,n=16,ratio=1){
  let p=ring(x,y,z,r,r*ratio,n);
  for(let i=1;i<=5;i++){
   const a=i*PI/10,t=r*cos(a),q=ring(x,y,z+h*sin(a),t,t*ratio,n);
   wall(p,q,col);p=q
  }
 }
 function beam(a,b,r,col,n=6){
  const [dx,dy,dz]=b.map((v,i)=>v-a[i]),l=hypot(dx,dy,dz),k=hypot(dx,dy);
  if(l<.0001)return;
  const u=k?[-dy/k,dx/k,0]:[1,0,0],v=k?[-dx*dz/l/k,-dy*dz/l/k,k/l]:[0,1,0];
  const ends=[a,b].map(p=>Array.from({length:n},(_,i)=>p.map((s,j)=>s+r*(u[j]*cos(i*TAU/n)+v[j]*sin(i*TAU/n)))));
  wall(ends[0],ends[1],col);cap(ends[1],col)
 }
 function arc(fn,r,col,n=20){
  let a=fn(0);
  for(let i=1;i<=n;i++){const b=fn(i/n);beam(a,b,r,col,5);a=b}
 }
 function tree(x,y,h,type=0){
  if(type!==1)type=season===0?3:season===1?0:season===2?2:1;
  if(season===3)disk(x,y,h*.73,h*.13,h*.37,0xf7ffff,0,8);
  const c=type===1?[0x125d56,0x1c7857,0x307c56,0x094957]:type===2?[0xea7550,0xffac32,0xc84a37,0xffc450]:type===3?[0xfbaaaa,0xffc9ae,0xe78b87]:[0x459966,0x91b557,0x30855b,0xcab450,0x37956e];
  const color=c[floor(random()*c.length)],r=h*(type===1?.235:.34);
  disk(x,y,.05,h*.042,h*.46,0x865645,h*.03,5);
  if(type===1){
   disk(x,y,h*.23,r,h*.58,color,0,8);disk(x,y,h*.49,r*.76,h*.55,color,0,8)
  }else{
   disk(x,y,h*.29,r*.48,h*.22,color,r,7);
   disk(x,y,h*.51,r,h*.29,color,r*.82,7);
   disk(x,y,h*.8,r*.82,h*.2,color,r*.25,7)
  }
 }
 function gardenBox(x,y,w,d){
  box(x,y,.04,w+.42,d+.42,.19,cream);
  box(x,y,.23,w,d,.36,0x398855,w-.16,d-.16);
  const n=round(w/.44);
  for(let i=0;i<n;i++)disk(x-w/2+(i+.5)*w/n,y,.59,.17,.1,i%2?0xffad6b:0xffedf1,.11,5)
 }
 function post(x,y){
  disk(x,y,.1,.28,.28,stone,.22,8);
  disk(x,y,1.61,.18,.16,gold,.22,6);
  disk(x,y,2.51,.09,.12,gold,.025,6);
  disk(x,y,.1,.145,1.7,navy,.075,6);
  disk(x,y,1.8,.25,.49,lamp,.3,6);disk(x,y,2.29,.4,.27,navy,.09,6)
 }
 function pole(x,y,z,h,col){
  disk(x,y,z,.065,h,stone,.045,6);
  box(x+.75,y,z+h-1.06,1.49,.09,.94,col);
  disk(x,y,z+h,.15,.24,gold,.08,6)
 }
 function stairs(y,w){
  for(let j=0;j<4;j++)box(0,y+.23*j,.07,w+.16*j,.51,.54-j*.12,j%2?cream:white)
 }
 function classical(x,y,w,d,floors,wallColor,roof,form=0){
  const h=floors*1.48+.62;
  box(x,y,.08,w+.55,d+.55,.46,base);
  box(x,y,.54,w+.36,d+.36,.2,cream);
  box(x,y,.74,w,d,h-.74,wallColor);
  for(const s of [-1,1]){
   const cols=max(2,round(w/1.45));
   for(let i=0;i<cols;i++)for(let j=0;j<floors;j++){
    const xx=x+((i+.5)/cols-.5)*w,yy=y+s*(d/2+.035),z=.93+1.48*j;
    box(xx,yy,z,.82,.13,1.08,white);
    box(xx,yy+s*.07,z+.08,.60,.12,.90,pane);
    box(xx,yy+s*.15,z+.65,.64,.03,.066,stone)
    if(w>8){
     box(xx,yy+s*.16,z+.06,.045,.045,.93,stone);
     box(xx,yy+s*.08,z-.015,.94,.34,.075,cream)
    }
   }
   for(let i=0;i<round(d/1.5);i++)for(let j=0;j<floors;j++){
    box(x+s*(w/2+.045),y+((i+.5)/round(d/1.5)-.5)*d,.99+1.48*j,.105,.67,.95,pane)
   }
   for(const k of [-1,1])box(x+s*(w/2-.14),y+k*(d/2-.1),.75,.41,.39,h-.7,cream);
  }
  for(let j=1;j<floors;j++)box(x,y,.51+1.48*j,w+.17,d+.19,.14,cream);
  box(x,y,h,w+.54,d+.55,.21,white);
  box(x,y,h+.21,w+.62,d+.63,.16,navy);
  if(form===0){
   box(x,y,h+.37,w+.79,d+.76,min(2,d*.33),roof,max(w-d*.67,.35),.08);
   box(x,y,h+.34+min(2,d*.33),max(w-d*.67,.45),.21,.16,roof===tile?brick:slate)
  }else if(form===1){
   box(x,y,h+.37,w+.6,d+.61,.96,roof,w-.8,d-.71);
   box(x,y,h+1.33,w-.81,d-.72,.16,teal)
  }else box(x,y,h+.37,w+.2,d+.2,.14,roof);
  return h+.37
 }
 function portico(y,w,h,col){
  stairs(y+.94,w+.15);
  box(0,y+.63,.28,w,1.6,.36,cream);
  box(0,y,.64,1.32,.38,1.91,navy);
  box(0,y+.21,.64,.09,.07,1.87,gold);
  for(const s of [-1,1]){
   box(.34*s,y+.214,.99,.45,.042,1.32,pane);
   box(.34*s,y+.236,1.9,.45,.047,.058,gold);
   box(.12*s,y+.24,1.37,.047,.06,.21,gold)
  }
  const count=w>5?6:4;
  for(let j=0;j<count;j++){
   const a=(j/(count-1)-.5)*(w-.71);
   disk(a,y+1.19,.63,.24,h-.67,white,.18,8);
   box(a,y+1.19,.64,.53,.53,.24,stone);box(a,y+1.19,h-.39,.48,.48,.25,cream)
  }
  box(0,y+.6,h-.12,w+.38,2,.38,cream);
  box(0,y+.6,h+.26,w+.68,2.22,w*.22,col,.08,2.22);
  triangle([w*.46,y+1.72,h+.27],[0,y+1.72,h+w*.21],[-w*.46,y+1.72,h+.27],white);
  disk(0,y+.1,h+.2,.32,.28,gold)
 }
 function rotunda(x,y,z,r,h,col,rib=true,ratio=1){
  disk(x,y,z,r*1.04,.22,cream,r*1.04,24,ratio);
  dome(x,y,z+.22,r,h,col,24,ratio);
  if(rib)for(let i=0;i<12;i++)arc(t=>[x+cos(i*PI/6)*r*cos(t*PI/2),y+sin(i*PI/6)*r*ratio*cos(t*PI/2),z+.24+h*sin(t*PI/2)],.055,cream,6);
  disk(x,y,z+h+.2,.32,.36,gold,.12,8);
 }
 function roundHall(x,y,z,r,h,col,n){
  disk(x,y,z,r,h,col,r,n);
  for(let i=0;i<n;i++){
   const a=i*TAU/n;
   disk(x+r*cos(a),y+r*sin(a),z,.14,h+.04,cream,.14,6)
  }
  disk(x,y,z+h,r+.22,.2,cream,r+.22,n)
 }
 function modern(x,y,w,d,n,col){
  box(x,y,.15,w+.5,d+.5,.45,base);
  for(let i=0;i<n;i++){
   const z=.6+1.45*i;
   box(x,y,z,w,d,1.42,pane);
   box(x,y,z+1.27,w+.57,d+.57,.25,i===n-1?col:cream);
   for(const s of [-1,1]){
    for(let k=0;k<w-1;k+=1.18)box(x-w/2+.45+k,y+s*d/2,z,.12,.28,1.35,slate);
    for(let k=0;k<d-1;k+=1.25)box(x+s*w/2,y-d/2+.6+k,z,.23,.14,1.34,cream);
   }
  }
  box(x,y,.66+1.45*n,w-.47,d-.47,.11,teal)
 }
 function clock(){
  const brick=0xb45f47;
  classical(0,0,15,4.1,3,brick,slate);
  for (const side of [-1,1]){
    for(let i=0;i<3;i++){
     const x=side*(2.55+i*1.05);
     box(x,1.36,5.92,.83,.98,.85,cream);
     box(x,1.86,6.09,.55,.08,.52,pane);
     box(x,1.37,6.77,1.1,1.2,.53,slate,.02,.83);
    }
    box(side*.92,2.9,3.1,.13,.13,5.11,gold);
    box(side*1.28,2.98,4.27,.65,.1,3.15,0x103565);
    for(const z of [4.44,4.62,7.23])box(side*1.28,3.041,z,.61,.04,.065,gold);
    disk(side*1.28,3.06,6.57,.147,.21,gold,.02,6);
  }
  for(const side of [-1,1]){
   classical(side*6.1,.12,3.1,5.24,3,brick,slate,1);
   box(side*6.1,.12,6.58,2.26,4.57,1.06,slate,.12,2.9);
   pole(side*6.1,.12,7.66,1.93,0xc93e37)
  }
  box(0,0,.22,3.29,5.68,6.68,brick);
  box(0,0,6.88,3.72,5.94,.43,cream);
  box(0,.22,7.31,3.32,3.43,4.23,brick);
  box(0,.22,7.37,3.63,3.79,.25,slate);
  box(0,.22,7.62,3.59,3.77,.095,gold);
  box(0,.22,7.72,3.61,3.73,.39,stone,3.42,3.5);
  for(const s of [-1,1])for(const k of [-1,1]){
   box(1.56*s,.22+1.65*k,7.3,.36,.39,4.35,cream);
   disk(1.56*s,.22+1.65*k,11.87,.29,1.44,teal,0,5)
  }
  for(let j=0;j<4;j++){
   const a=PI*j*.5;
   const dial=(u,v,h)=>[u*cos(a)-sin(a)*v,.22+u*sin(a)+cos(a)*v,9.57+h];
   beam(dial(0,1.63,0),dial(0,1.82,0),1.34,gold,32);
   beam(dial(0,1.82,0),dial(0,1.88,0),1.25,navy,32);
   beam(dial(0,1.85,0),dial(0,1.95,0),1.12,lamp,24);
   for(let i=0;i<12;i++)beam(dial(.91*cos(i*PI/6),1.96,.91*sin(i*PI/6)),dial(1.04*cos(i*PI/6),1.96,1.04*sin(i*PI/6)),.055,navy);
   beam(dial(0,1.99,0),dial(.66,1.99,.51),.086,navy);
   beam(dial(-.47,1.99,.43),dial(0,1.99,0),.105,navy);
   beam(dial(0,1.99,0),dial(0,2.08,0),.105,gold,10)
  }
  // Bell chamber, copper flashing and gilded roof seams.
  box(0,.22,11.53,3.93,4,.42,cream);
  box(0,.22,11.84,4.08,4.11,.10,gold);
  for(const side of [-1,1]){
   for(let i=-1;i<=1;i++){
    box(1.04*i,side*2.85,5.16,.48,.11,1.32,pane);
    box(1.04*i,side*2.85,6.48,.55,.14,.26,stone,.12,.14);
   }
   for(const q of [-1,1]){
    beam([side*2.01,.22+q*2.01,11.99],[side*.77,.22+q*.77,13.62],.051,gold);
    beam([side*.94,.22+q*.94,14.45],[0,.22,16.78],.044,gold)
   }
  }
  box(0,.22,11.95,4.04,4.03,1.64,teal,1.51,1.51);
  box(0,.22,13.59,1.56,1.56,.85,navy);
  box(0,.22,14.44,1.88,1.88,2.34,teal,.05,.05);
  disk(0,.22,16.68,.19,.48,gold,.06,8);
  portico(2.87,5.3,4.48,teal)
 }

 function architecture(id){
  switch(id){
   case 'main':clock();break;
   case 'explore':
    classical(0,0,9,4.24,2,0xe48c55,teal);
    portico(2.1,4.5,3.24,teal);
    disk(-2.88,0,4.37,1.57,1.58,cream,1.57,10);
    disk(-2.88,0,5.95,1.87,1.97,teal,.1,10);break;
   case 'design':
    modern(-1.57,.5,6.4,4.71,2,white);modern(2.59,-.7,3.85,4.62,3,tile);
    for(let i=0;i<4;i++)box(-3.95+1.54*i,.5,3.67,1.43,4.7,.9,glass,.22,4.7);
    box(1.64,1.95,.29,.62,1.44,5.05,brick);break;
   case 'learn':
    classical(0,0,10,5,3,0xf2bc72,tile);
    portico(2.5,5.28,4.92,tile);
    for(let i=-1;i<=1;i++)box(i*2.44,1.31,5.6,1.22,.94,.89,cream,.12,.95);break;
   case 'reflect':
    classical(-1,-.68,7,4,2,cream,slate);
    classical(2.88,.7,3.38,5.45,2,brick,teal);
    box(-2,2,.08,5.71,2.14,.58,stone);
    for(const x of [-3,-.93])disk(x,2.18,1.92,1.15,.98,0xf5814c,.09,9);break;
   case 'research':
    modern(-.1,-.5,8.5,4.48,3,white);
    box(-3,1.96,.28,2.4,1.87,5.91,cream);
    for(let i=0;i<3;i++)box(-3.2+i*2.7,-.47,5.16,2.48,2.12,.44,slate);
    pole(-3,1.96,6.2,2.1,teal);break;
   case 'study':
    classical(0,0,8.8,4.42,2,brick,tile);
    portico(2.2,3.81,3.4,slate);
    for(const s of [-1,1])box(3.18*s,-.42,4.66,.68,.78,1.56,brick);break;
   case 'garden':
    disk(0,0,.1,4.22,.25,cream,4.22,32);
    disk(0,0,.35,3.79,.12,teal,3.79,32);
    disk(0,0,.45,1.77,.88,base,1.41);
    for(let j=0;j<3;j++)arc(t=>{
     const a=TAU*t,b=j*PI/3.25,c=2.91*cos(a);
     return [c*cos(b)-.96*sin(a)*sin(b),c*sin(b)+.96*sin(a)*cos(b),4.16+2.62*sin(a)]
    },.157,gold,34);
    dome(0,0,4.1,1.06,1.06,lamp);disk(0,0,3.12,.23,1.01,gold,1.06);break;
   case 'botanica':
    for(const x of [-3.34,3.34]){
     roundHall(x,0,.3,1.82,2.17,glass,10);rotunda(x,0,2.67,1.86,1.57,teal,true,1.34)
    }
    roundHall(0,0,.25,2.95,2.59,0x3da29e,16);rotunda(0,0,3.04,3.09,3.03,glass);
    box(0,2.94,.36,1.52,.69,1.85,slate);break;
   case 'commons':
    classical(0,-.42,8.59,4,2,cream,teal,2);
    for(let i=0;i<10;i++)box(-3.83+i*.85,2.14,2.88,.84,1.53,.28,i%2?white:tile);
    for(let j=-1;j<=1;j++){
     disk(j*2.64,3.37,.29,.067,1.71,base);disk(j*2.64,3.37,2,.98,.55,0xf59539,.15,9)
    }break;
   case 'science':
    classical(-1,0,8,4.42,2,cream,slate,2);roundHall(2.28,0,.3,2.75,4.26,teal,14);
    rotunda(2.28,0,4.77,2.81,2.94,white,false);
    beam([2.28,0,6.17],[4.72,.03,8.22],.55,slate,12);
    beam([4.68,0,8.14],[4.96,.03,8.42],.67,blue,12);break;
   case 'music':
    roundHall(0,0,.31,3.56,3.72,brick,20);
    for(let i=-1;i<=1;i++){
     const x=i*2.46;
     box(x,-.48,4.16,3.08,6.02,2.19+(i===0?.94:0),i===0?tile:0xe58142,.18,6.02)
    }
    portico(3.16,5.67,3.69,slate);break;
   case 'museum':
    classical(0,0,9.52,4.21,2,cream,teal,2);portico(2.16,7.62,3.74,teal);
    rotunda(0,-.56,3.96,2.47,2.23,teal);break;
   case 'engineering':
    modern(0,0,10.16,4.38,2,white);
    for(let i=-1;i<=1;i++)box(2.98*i,0,3.67,2.97,4.79,1.3,blue,.01,4.79);
    for(const i of [-1,1])disk(4*i,-1.61,3.51,.45,2.58,brick,.38,10);break;
   case 'intl':
    classical(0,0,7.65,5.34,3,cream,tile,1);portico(2.7,4.44,4.95,tile);
    for(let j=0;j<3;j++)pole(-3.84+j*2.98,-.62,6.61,2,[0xed5852,teal,0x4862b0][j]);break;
   case 'mathesis':
    classical(0,0,10.6,5.41,2,cream,teal,2);
    roundHall(0,0,4.05,3.33,1.68,pane,20);
    rotunda(0,0,5.92,3.49,3.16,0x439abf);
    portico(2.76,7.72,4,0xa27134);break;
   case 'student':
    for(const s of [-1,1])classical(s*3.26,0,3.64,5.1,3,brick,slate);
    modern(0,0,3.66,4.31,3,white);box(0,0,5.1,4.15,5.01,1.68,glass,.13,5.02);break;
   case 'library':
    classical(0,0,11.2,5.37,3,cream,slate,1);
    // Five tall library arches. Separate transoms keep the facade readable at dusk.
    box(0,2.79,.59,8.14,.39,4.53,0xab7958);
    for(let bay=-2;bay<=2;bay++){
      const cx=bay*1.57,baseZ=bay===0?2.62:.99,capZ=3.96;
      box(cx,3.005,baseZ,1.1,.052,capZ-baseZ,pane);
      const fan=a=>[cx+.55*cos(a),3.031,capZ+.55*sin(a)];
      for(let j=0;j<12;j++){
        const a=fan(j*PI/12),b=fan((j+1)*PI/12);
        triangle([cx,3.031,capZ],a,b,pane);
        beam(a,b,.076,cream,5);
        if(j%3===0&&j>0)beam([cx,3.067,capZ],[a[0],3.067,a[2]],.027,navy,5)
      }
      for(const side of [-1,1]){
        box(cx+.578*side,3.034,baseZ,.115,.13,capZ-baseZ,cream);
        box(cx+.195*side,3.058,baseZ,.048,.049,capZ-baseZ,navy)
      }
      for(let j=0;j<=(bay===0?1:3);j++)box(cx,3.069,capZ-.95*j-.052,1.12,.05,.069,navy);
      box(cx,3.048,baseZ-.093,1.38,.241,.099,stone)
    }

    portico(2.98,8.56,5.21,teal);break;
   case 'residence':
    classical(0,-1,9,3.03,3,cream,slate);
    for(const s of [-1,1])classical(s*3.46,.34,3.29,6.39,4,brick,tile);break;
   case 'wellbeing':
    modern(0,-.35,8.23,4.8,2,teal);
    box(0,-.35,3.74,6.97,3.72,.37,0x78b149);
    box(0,1.98,.52,2.15,1.13,4.92,white);
    box(0,2.57,4.03,1.23,.12,.39,tile);
    box(0,2.57,3.6,.42,.13,1.24,tile)
  }
 }
 function bench(x,y,s=1){
  for(const d of [-.17,0,.17])box(x,y+d,.46,1.98,.142,.11,0xaa5433);
  for(const d of [-.71,.71])box(x+d,y,.09,.12,.48,.38,navy);
  for(const d of [-.76,.76])box(x+d,y+s*.26,.4,.09,.09,.66,navy);
  for(const h of [.68,.91])box(x,y+s*.26,h,1.96,.093,.15,0xc57442)
 }
 function site(id){
  const [x,y,h,w]=plots[id];X=x;Y=y;owner=1+ids.indexOf(id);
  const size=w===11?17.61:w===9?12.38:11.03;
  if(id!=='garden')box(0,.25,.056,size,7.48,.182,0xf1d7a5);
  architecture(id);
  if(id!=='garden'){
   for(const s of [-1,1]){
    gardenBox(s*(size/2-1.1),3.58,1.86,.62);
    post(s*(size/2-2.41),3.72);
    if(id==='main'){
     for(let q=0;q<6;q++){
      const x=s*(2.4+q*.9);
      box(x,2.155,.55,.1,.24,4.8,stone);
      box(x,2.155,5.21,.24,.36,.26,cream);
     }
    }
   }
  }
  X=Y=owner=0
 }
 const grass=[0xa4c580,0x608d54,0x827d44,0xeceae3][season];
 // The campus sits on a peninsula. The shoreline and wooded ridges continue all around the camera.
 function coast(t,s,z) {
  const r=1+.016*sin(t*14)+.009*cos(t*23);
  const p=k=>Math.sign(k)*Math.pow(abs(k),.46);
  return [51.5*r*s*p(cos(t)),42.5*r*s*p(sin(t)),z]
 }
 function shore(s,z){return Array.from({length:124},(_,k)=>coast(TAU*k/124,s,z))}
 const turf=shore(1,0),rock=shore(1.014,-.59),sand=shore(1.03,-.71);
 for(let j=0;j<turf.length;j++)triangle([0,0,0],turf[j],turf[(j+1)%turf.length],grass)
 wall(rock,turf,0x7c624b);wall(sand,rock,0xf6cd92);
 // Water surface receives angular ripples in the final lighting pass.
 disk(0,0,-.925,310,.18,0x295974,310,88);
 for(let i=0;i<290;i++){
  const a=TAU*random(),[x,y]=coast(a,.901+.095*random(),0);
  if(abs(x)<4.5&&y>0)continue;
  const size=1.5+3.22*random();
  const tone=[0x224847,0x325354,0x496448,0x665b45,0x784a32][floor(random()*5)];
  disk(x,y,.01,size*.35,size,tone,0,6);
 }
 // Soft rolling ridges. No hard horizon when looking across the quadrangle.
 for(let j=0;j<4;j++){
  const n=151,ring=[];
  for(let i=0;i<n;i++){
   const t=i/n*TAU,r=82+j*22+4*cos(9*t)+sin(17*t)*2+1.5*random(),h=6+j*7+3*sin(7*t+1.1*j)+1.8*cos(18*t)+random()*3;
   ring.push([r*cos(t),r*sin(t),h])
  }
  const foot=ring.map(([x,y])=>[x*.83,y*.83,-.78]);
  const crest=ring.map(([x,y,z])=>[x*1.13,y*1.13,z*.85]);
  const tone=[0x203e40,0x394351,0x5a596b,0x706079][j];
  wall(foot,ring,tone);wall(ring,crest,tone);
 }

 function road(x,y,w,h){
  box(x,y,.009,w+.3,h+.3,.044,0xbc9f6d);
  box(x,y,.053,w,h,.01,0xd5c1a4)
 }
 road(0,0,3.5,74.5);
 for(const [x,y,w] of [[0,-24,83],[1,-10.84,72],[0,-.9,55],[0,10.5,57],[0,22.3,74],[0,35,45]])road(x,y,w,y===10.5?2.36:1.67);
 for(const [x,y,w] of [[-39,-16,16],[40,-16,16],[-24,-15,28],[25,-15,27],[-32,12,21],[32,11,23],[-23.85,22.8,25],[23.85,22.8,25],[-10,22.5,25],[10,22.5,25]])road(x,y,1.52,w);
 for(const [x,y] of Object.values(plots))road(x,y+3.6,1.76,5.43);
 for(const x of [-5.7,5.7])for(const y of [-28,-17,-6,16,28]){
  box(x,y,.016,4.65,7,.026,grass);
  for(const s of [-1,1])box(x+s*2.31,y,.042,.24,7,.19,0x3c974e);
  for(let k=-1;k<2;k++)tree(x,y+k*2.44,2.64+random(),y===16?3:1)
 }
 for(const x of [-39,39])for(const y of [-4,4])box(x,y,.005,11.6,7.4,.026,0x7bb950);
 // Planted courtyards and a paving rhythm along the promenade.
 for(const s of [-1,1]){
  for(const y of [-26.3,-20,-9,12.4,25.7,33]){
   bench(4.3*s,y);
   gardenBox(6.8*s,y,1.64,.86);
   post(8.15*s,y)
  }
  for(const y of [-20,-9,12,25,33])for(const x of [13,21,29]){
   if(x===29&&y>0)continue;
   post(x*s,y+.41)
  }
  for(let i=0;i<71;i++){
   const y=i-35;
   if(abs(y-19)>5.1)box(.86*s,y,.067,1.68,.038,0,0xcbaf85)
  }
 }
 for(let j=0;j<2;j++)for(let i=0;i<40;i++){
  const x=-42+i*2.18+random()*.88,y=-37+random()*2.32+j*.51;
  tree(x,y,2.15+random()*3.28,random()<.2?2:random()<.7?1:0)
 }
 for(const s of [-1,1]){
  for(let i=0;i<82;i++){
   const x=s*(43+random()*3.9),y=-31+random()*61;
   tree(x,y,2.15+random()*4.33,i%8===0?2:i%2);
  }
  for(let i=0;i<38;i++){
   const x=s*(2.7+i*1.05),y=36+random()*1.26;
   if(abs(x)<37)tree(x,y,1.6+random()*1.7,i%4?0:1)
  }
  for(const [u,v] of [[9,-28],[29,-29],[7,-17],[23,-5],[33,-5],[39,-3],[16,4],[36,4],[12,5],[8,14],[25,15],[29,8],[7,29],[7,-6]]){
   for(let i=0;i<4;i++)tree(s*(u+random()*2.9),v+random()*3.2-2,2.1+random()*3.07,i===3?2:i%2)
  }
  for(let i=0;i<24;i++){
   const x=s*(2.2+random()*36),y=[-23.96,-10.84,-.93,10.47,22.3,35][i%6]+random()*.87-.42;
   if(y>20&&abs(x)>25||y>34&&Math.abs(x)>22||y>9&&y<12&&Math.abs(x)>28||y>0&&y<12&&Math.abs(x)<9)continue;
   disk(x,y,.07,.16,.63,[tile,teal,cream,navy][i%4],.11,5);disk(x,y,.7,.121,.21,0xf8b578,.11,5)
  }
  for(const y of [-25,-12,-6,9,14,20,25,30,34])post(s*2.04,y)
 }
 // Lake, boathouse pier, running track and match markings.
 for(const [r,c,z] of [[9.46,cream,.08],[8.92,0x40bbab,.11],[8.46,0x229fae,.12],[7.73,0x278ba9,.13]])disk(-34,29.65,z,r,0,c,r,30,.58);
 for(let i=0;i<56;i++){
  const d=random()*TAU,r=7.6*sqrt(random());
  box(-34+cos(d)*r,29.65+sin(d)*r*.53,.15,.35+random(),.085,0,i%5?0x60c6c9:white)
 }
 for(let i=0;i<16;i++)box(-30-i*.39,27.16,.24,.34,1.72,.14,stone);
 for(let i=0;i<5;i++)disk(-30-1.51*i,26.31,.16,.13,.75,base,.13,7);
 disk(-39,30,.15,1.85,.64,0x7cb267,1.43,9);
 tree(-39,30,3.67,1);
 for(const [x,y,sg] of [[-34,31.5,1],[-30.4,29.7,-1]]){
  disk(x,y,.17,1.10,.29,navy,1.46,10,.31);
  disk(x,y,.46,1.46,.12,cream,1.46,10,.31);
  beam([x,y,.5],[x,y,3.42],.055,base);
  triangle([x,y,3.41],[x+sg*1.12,y,.91],[x,y,.82],white);
  triangle([x,y,2.79],[x-sg*.94,y,.97],[x,y,.82],sg===1?tile:gold)
 }
 function stadium(w,d,z,col){
  box(35,22,z,w*2,d,0,col);
  for(const s of [-1,1])disk(35,22+s*d/2,z,w,0,col,w,28)
 }
 stadium(7.24,10.9,.08,cream);
 for(let j=0;j<6;j++)stadium(6.91-j*.47,10.9,.09+j*.012,j%2?0xd06b47:0xe67f55);
 stadium(4.45,10.9,.18,0x47a461);
 for(let j=0;j<10;j++)box(35,15.7+j*1.4,.2,8.11,1.4,0,j%2?0x65b852:0x7bc364);
 for(const s of [-1,1]){
  box(35+4*s,22,.23,.1,14,0,white);box(35,22+s*7,.23,8,.11,0,white);
  box(35,22+s*5.64,.23,4.57,.09,0,white);
  for(const k of [-1,1])box(35+k*2.27,22+6.3*s,.23,.09,1.4,0,white)
 }
 box(35,22,.23,8,.1,0,white);disk(35,22,.24,1.42,0,white);disk(35,22,.25,1.29,0,0x63b854);
 // Gate and fountain.
 for(const s of [-1,1]){
  box(2.63*s,36.08,.06,1.41,1.41,4.05,brick);
  box(2.63*s,36.08,4.11,1.78,1.78,.41,cream);
  box(2.63*s,36.08,4.52,1.69,1.69,1.11,teal,.31,.31);
  pole(3.96*s,35.87,.16,5,teal)
 }
 box(0,36.09,3.24,5.58,.67,.83,navy);box(0,36.09,4.07,5.63,.79,.12,gold);
 for(const [r,z,col] of [[5.22,.13,0xc2a580],[4.97,.16,cream],[4.5,.18,0xf3c37b],[4.22,.19,cream],[2.94,.43,base],[2.91,.58,white],[2.62,.61,water],[.84,.87,slate],[.72,.98,gold]])disk(0,19,z-.34,r,.34,col,r,40);
 // Continued paving in the central court.
 for(let i=-11;i<=11;i++){
  for(const y of [9.1,10.38,11.66,12.94,14.22,15.5,16.78,18.06,19.34,20.62,21.90,23.18,24.46]){
   const x=1.25*i;
   if(abs(x)>3.4&&y>12.99&&y<20.5 ||abs(x)>9.3||hypot(x,y-19)<3.75)continue;
   box(x,y,.075,1.236,1.264,.028,random()<.5?0xd5bd9a:0xd9bf9d)
  }
 }
 // Trefoil and pool
 const knot=t=>[.62*(sin(t)+2*sin(2*t)),19+.67*sin(3*t),2.86+.62*(cos(t)-2*cos(2*t))];
 function section(t){
  const a=knot(t),f=knot(t+.001),r=knot(t-.001);
  let dx=f[0]-r[0],dy=f[1]-r[1],dz=f[2]-r[2];
  const len=hypot(dx,dy,dz);
  dx/=len;dy/=len;dz/=len;
  const s=hypot(dx,dz),u=dz/s,v=-dx/s;
  return Array.from({length:14},(_,j)=>{
   const p=.253*cos(TAU*j/14),q=.253*sin(TAU*j/14);
   return [a[0]+p*u+q*dy*v,a[1]+q*s,a[2]+p*v-q*dy*u];
  });
 }
 for(let j=0;j<144;j++)wall(section(j*TAU/144),section((j+1)*TAU/144),0xfabd53);
 for(let i=0;i<12;i++){
  const t=i*PI/6;
  disk(3.44*sin(t),19+3.44*cos(t),.18,.12,.08,lamp,.12,6);
  arc(u=>[(2.4-.91*u)*sin(t),19+(2.4-.91*u)*cos(t),.59+3.48*u*(1-u)],.061,0xdaf8ff,7)
 }
 // Matching blue and gold standards and student groups for the lightweight model.
 function standard(x,y,h,side){
   const u=x-side*.65;
   box(x,y,.05,.38,.38,.52,stone);
   disk(x,y,.56,.061,h-.48,navy,.049,8);
   disk(x,y,h+.1,.102,.18,gold,.035,8);
   box(u,y,h-.06,1.48,.069,.06,gold);
   box(u,y,h-2.71,1.03,.06,2.65,0x103565);
   for(const t of [2.59,2.46,.15])box(u,y+.035,h-t,.968,.028,.05,gold);
   for(const t of [-1,1]){
     box(u+t*.292,y+.05,h-1.45,.094,.033,.88,gold);
     beam([u+t*.292,y+.05,h-.61],[u,y+.05,h-1.24],.055,gold);
     for(const j of [.61,1.42])box(u+t*.292,y+.05,h-j,.23,.043,.066,gold);
   }
   const peak=[u,y+.043,h-2.09];
   for(const t of [-1,1])beam(peak,[u+.36*t,y+.043,h-1.86],.029,cream);
 }
 function student(x,y,c,h,k){
  const z=.084,leg=0x34435b;
  for(const e of [-1,1]){
    beam([x+e*.115,y+k*e*.094,z+.033],[x+e*.063,y,z+.49*h],.052,leg,5);
    box(x+e*.115,y+k*e*.094+.02,z,.123,.19,.061,cream);
    beam([x+e*.146,y,z+.762*h],[x+e*.188,y-k*e*.072,z+.47*h],.049,c,5);
  }
  disk(x,y,z+.41*h,.165,.412*h,c,.178,7,.78);
  box(x,y-.126,z+.47*h,.26,.105,.29,0x473435);
  disk(x,y,z+.82*h,.106,.202*h,0xf1b788,.126,8);
  disk(x,y-.012,z+.963*h,.132,.098*h,k===1?0x302636:0x523734,.086,8)
 }
 for(const k of [-1,1]){
   standard(k*4.17,8.78,5.2,k);
   standard(k*3.64,13.26,4.82,k);
   standard(k*4.7,25,4.38,k);
   for(const [x,y] of [[3,10.45],[1.2,12.2],[6.88,10.16],[4.45,21.98],[.69,27.62]]){
    student(k*x,y,k===1?0xd66938:0x165170,.89,k);
    student(k*(x+.53),y-.26,k===1?0xf8dab0:0x579e94,.94,-k);
   }
 }
 // Two ribbons of lights per side of the walk. Leave the axial view of the clock unobstructed.
 for(const side of [-1,1]){
  for(const [x0,y0,z0,x1,y1,z1,n] of [[4.17,8.78,5.17,3.64,13.26,4.79,8],[3.64,13.26,4.79,4.7,25,4.35,17]]){
   const at=t=>[side*(x0+(x1-x0)*t),y0+(y1-y0)*t,z0+(z1-z0)*t-4*t*(1-t)*n*.049];
   for(let j=1;j<=n;j++){
    const b=at(j/n);beam(at((j-1)/n),b,.014,navy,5);
    if(j===n)continue;
    const [x,y,z]=b;
    disk(x,y,z-.095,.028,.103,navy,.023,5);
    disk(x,y,z-.22,.078,.13,lamp,.05,7);
   }
  }
 }
 for(const id of ids)site(id);
 return new Float32Array(faces)
}


const stride=13;
function raster(f,w,h,cam,pixels,hit,night=false){
 const depth=new Float32Array(w*h).fill(-1e4),{ox,oy,c,s,u,v,scale}=cam;
 const xx=c*scale,xy=-s*scale,xz=pixels?0:scale*.64;
 const yx=s*u*scale,yy=c*u*scale,yz=pixels?-v*scale:-scale*.48;
 const zx=s*v,zy=c*v,zz=u;
 for(let i=0;i<f.length;i+=stride){
  const x0=f[i],y0=f[i+1],z0=f[i+2],x1=f[i+3],y1=f[i+4],z1=f[i+5],x2=f[i+6],y2=f[i+7],z2=f[i+8];
  const x=ox+x0*xx+y0*xy+z0*xz,bx=ox+x1*xx+y1*xy+z1*xz,cx=ox+x2*xx+y2*xy+z2*xz;
  const l=max(0,Math.ceil(min(x,bx,cx))),r=min(w-1,floor(max(x,bx,cx)));
  if(r<l)continue;
  const y=oy+x0*yx+y0*yy+z0*yz,by=oy+x1*yx+y1*yy+z1*yz,cy=oy+x2*yx+y2*yy+z2*yz;
  const top=max(0,Math.ceil(min(y,by,cy))),bottom=min(h-1,floor(max(y,by,cy)));
  if(bottom<top)continue;
  const A=bx-x,B=by-y,C=cx-x,E=cy-y,det=A*E-C*B;
  if(abs(det)<1e-6)continue;
  const a=E/det,b=-C/det,d=-B/det,e=A/det;
  const z=x0*zx+y0*zy+z0*zz,zB=x1*zx+y1*zy+z1*zz-z,zC=x2*zx+y2*zy+z2*zz-z;
  const color=f[i+(night?10:9)]|f[i+12]<<24,id=f[i+11];
  for(let j=top;j<=bottom;j++){
   let U=(l-x)*a+(j-y)*b,V=(l-x)*d+(j-y)*e;
   for(let k=l,o=j*w+l;k<=r;k++,o++,U+=a,V+=d){
    if(U<-.00001||V<-.00001||U+V>1.00001)continue;
    const depthAt=z+zB*U+zC*V;
    if(depthAt<=depth[o])continue;
    depth[o]=depthAt;
    if(pixels){pixels[o]=color;hit[o]=id}
   }
  }
 }
 return depth
}
// The light atlas and the active camera share the same continuous mesh.
export function prepare(id,season=2){
 const mesh=model(season),n=1792;
 const light={ox:n/2,oy:n/2,c:1,s:0,u:1,v:0,scale:n/110};
 return {mesh,n,light,shadow:raster(mesh,n,n,light)}
}
export function render(geometry,options){
 const {mesh:f,n,shadow,light}=geometry;
 const {width:w,height:h,angle,elevation,zoom,night,sunset,fast,focus,overview}=options;
 const [ox,oy,b]=plots[focus]||plots.main;
 const tall=h>w*1.07,primary=focus==='main';
 const base=overview?112:primary?35.5:13;
 const dist=base/zoom*(tall?(overview?1.72:primary?1.077:1.19):1);
 const u=sin(elevation*D),v=cos(elevation*D),c=cos(angle*D),s=sin(angle*D);
 const tarZ=overview?1:b*(primary?.344:.38),X=(overview?0:ox)+s*v*dist,Y=(overview?1:oy)+c*v*dist,Z=tarZ+u*dist;
 const F=h*(overview?(tall?.79:1.01):primary?(tall?.82:1.02):(tall?.557:.87)),mx=w*.5,my=h*(overview?.413:tall?.422:.455),near=.28;
 const depth=new Float32Array(w*h),pixels=new Uint32Array(w*h),hit=new Uint8Array(w*h);
 let colour=0,building=0;
 // Each face is clipped at the near plane before projection. Depth uses inverse distance.
 function tri(ax,ay,az,bx,by,bz,cx,cy,cz){
  az=1/az;bz=1/bz;cz=1/cz;
  ax=mx+ax*F*az;ay=my+ay*F*az;bx=mx+bx*F*bz;by=my+by*F*bz;cx=mx+cx*F*cz;cy=my+cy*F*cz;
  const l=max(0,Math.ceil(min(ax,bx,cx))),r=min(w-1,floor(max(ax,bx,cx)));
  if(r<l)return;
  const t=max(0,Math.ceil(min(ay,by,cy))),bot=min(h-1,floor(max(ay,by,cy)));
  if(bot<t)return;
  const A=bx-ax,B=by-ay,C=cx-ax,E=cy-ay,det=A*E-C*B;
  if(abs(det)<1e-5)return;
  const a=E/det,b0=-C/det,d=-B/det,e=A/det;
  for(let j=t;j<=bot;j++){
   let U=(l-ax)*a+(j-ay)*b0,V=(l-ax)*d+(j-ay)*e;
   for(let k=l,off=j*w+l;k<=r;k++,off++,U+=a,V+=d){
    if(U<-.000015||V<-.000015||U+V>1.000015)continue;
    const depthAt=az+(bz-az)*U+(cz-az)*V;
    if(depthAt<=depth[off])continue;
    depth[off]=depthAt;pixels[off]=colour;hit[off]=building
   }
  }
 }
 function clip(x,y,z,p,q,r,a,b,k){
  const poly=[[x,y,z],[p,q,r],[a,b,k]],out=[];
  let prev=poly[2];
  for(const point of poly){
   if((point[2]>=near)!==(prev[2]>=near)){
    const alpha=(near-prev[2])/(point[2]-prev[2]);
    out.push([prev[0]+alpha*(point[0]-prev[0]),prev[1]+alpha*(point[1]-prev[1]),near])
   }
   if(point[2]>=near)out.push(point);prev=point;
  }
  for(let j=2;j<out.length;j++)tri(...out[0],...out[j-1],...out[j])
 }
 const horiz=w*.5/F;
 for(let i=0;i<f.length;i+=stride){
  const x=f[i]-X,y=f[i+1]-Y,z=f[i+2]-Z,x1=f[i+3]-X,y1=f[i+4]-Y,z1=f[i+5]-Z,x2=f[i+6]-X,y2=f[i+7]-Y,z2=f[i+8]-Z;
  const A=s*x+c*y,B=s*x1+c*y1,C=s*x2+c*y2,az=-A*v-z*u,bz=-B*v-z1*u,cz=-C*v-z2*u;
  if(az<near&&bz<near&&cz<near)continue;
  const ax=x*c-y*s,bx=x1*c-y1*s,cx=x2*c-y2*s;
  if(ax< -horiz*az&&bx< -horiz*bz&&cx< -horiz*cz||ax>horiz*az&&bx>horiz*bz&&cx>horiz*cz)continue;
  const ay=u*A-v*z,by=u*B-v*z1,cy=u*C-v*z2;
  colour=f[i+(night?10:9)]|f[i+12]<<24;building=f[i+11];
  if(az>=near&&bz>=near&&cz>=near)tri(ax,ay,az,bx,by,bz,cx,cy,cz);
  else clip(ax,ay,az,bx,by,bz,cx,cy,cz)
 }
 const unit=light.scale,radius=max(2,round(w*.004)),wide=radius*w,margin=1.9/unit;
 const fogR=night?27:sunset?204:185,fogG=night?45:sunset?141:209,fogB=night?79:sunset?132:223;
 for(let j=0,i=0;j<h;j++){
  const sy=(j-my)/F;
  for(let k=0;k<w;k++,i++){
   if(!depth[i])continue;
   const dz=1/depth[i],sx=(k-mx)/F,along=dz*(u*sy-v);
   const x=X+c*sx*dz+s*along,y=Y-s*sx*dz+c*along,z=Z-dz*(u+v*sy);
   const px=floor(n/2+unit*(x+.64*z)),py=floor(n/2+unit*(y-.48*z)),q=py*n+px,cut=z+margin;
   let occlusion=px<1||px>=n-1?0:shadow[q]>cut?1:0;
   if(!fast&&px>=1&&px<n-1)occlusion=(occlusion*2+(shadow[q+1]>cut)+(shadow[q-1]>cut)+(shadow[q+n]>cut)+(shadow[q-n]>cut))/6;
   const rgb=pixels[i],lit=(rgb>>>24)&&(night||sunset),close=depth[i]*(1+radius/F*2.4);
   const ao=fast?0:((depth[i-radius]>close)+(depth[i+radius]>close)+(depth[i-wide]>close)+(depth[i+wide]>close))*.054;
   const grain=fast?0:(((i*1973^(i>>>6)*1387)&7)-3)*.005;
   const direct=lit?1:1.005-ao-occlusion*(night?.22:.36)+grain;
   let red=(rgb&255)*direct,green=(rgb>>8&255)*direct,blue=(rgb>>16&255)*direct;
   if(sunset&&lit){red=255;green=211;blue=143}
   if(!lit){
    blue+=occlusion*27;green+=occlusion*5;
    if(sunset){
     red=red*.95+9-occlusion*8;green=green*.85+2;blue=blue*1.01+11+14*occlusion;
    }
    const far=max(abs(x),abs(y))>55;
    const fog=min(.78,max(0,(dz-dist*.82-9)/(overview?250:138))*.61+(far?.042:0));
    if(abs(z+.745)<.025){
     const wave=(sin(5.74*y+x*.33)+.4*sin(13.34*y+x*.17))*.5;
     const shimmer=wave>.48?11:0;
     red=(night?8:sunset?45:26)+shimmer;green=(night?32:sunset?69:119)+shimmer;blue=(night?58:sunset?96:149)+shimmer+wave*6
    }
    if(abs(z)<.005){
      const grade=(floor((x*.4+y)/2)&1)?.981:1.016;
      red*=grade;green*=grade;blue*=grade;
    }
    red+=(fogR-red)*fog;green+=(fogG-green)*fog;blue+=(fogB-blue)*fog;
   }
   pixels[i]=(lit?0xfe000000:0xff000000)|min(255,red)|min(255,green)<<8|min(255,blue)<<16;
  }
 }
 if((night||sunset)&&!fast)windowLight(pixels,w,h,max(14,w/23),night);
 return {rgba:new Uint8ClampedArray(pixels.buffer),hit,width:w,height:h}
}
function windowLight(pixels,w,h,scale,night){
 const d=max(3,min(16,round(scale*.31))),sw=Math.ceil(w/d),sh=Math.ceil(h/d);
 const source=new Float32Array(sw*sh),temp=new Float32Array(sw*sh);
 for(let j=0,i=0;j<h;j++)for(let x=0,row=floor(j/d)*sw;x<w;x++,i++){
  if((pixels[i]>>>24)===254)source[row+floor(x/d)]+=1/(d*d)
 }
 for(let j=0;j<sh;j++)for(let x=0,i=j*sw;x<sw;x++,i++){
  temp[i]=(6*source[i]+4*((x?source[i-1]:0)+(x<sw-1?source[i+1]:0))+(x>1?source[i-2]:0)+(x<sw-2?source[i+2]:0))/16
 }
 for(let i=0;i<temp.length;i++){
  source[i]=(6*temp[i]+4*((temp[i-sw]||0)+(temp[i+sw]||0))+(temp[i-2*sw]||0)+(temp[i+2*sw]||0))/16
 }
 for(let j=0,i=0;j<h;j++){
  const fy=(j+.5)/d-.5,lo=floor(fy),v=fy-lo;
  const row=max(0,lo)*sw,next=min(sh-1,lo+1)*sw;
  for(let x=0;x<w;x++,i++){
   const col=pixels[i];
   if(!col)continue;
   if(col>>>24===254){pixels[i]=col|0xff000000;continue}
   const fx=(x+.5)/d-.5,left=floor(fx),u=fx-left,a=max(0,left),b=min(sw-1,left+1);
   const halo=((source[row+a]*(1-u)+source[row+b]*u)*(1-v)+(source[next+a]*(1-u)+source[next+b]*u)*v)*(night?104:51);
   if(halo>1)pixels[i]=0xff000000|min(255,(col&255)+halo)|min(255,(col>>8&255)+halo*.59)<<8|min(255,(col>>16&255)+halo*.17)<<16
  }
 }
}
