/* Local pedestrian navigation. Metres / seconds. No rendering dependency. */
(function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const TAU=Math.PI*2;
function path(points,closed=false){
 const p=points.map(v=>v.slice());if(closed)p.push(p[0].slice());
 const lengths=[0];for(let i=1;i<p.length;i++)lengths.push(lengths[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
 return {points:p,lengths,length:lengths.at(-1),closed};
}
function sample(r,s){
 s=r.closed?((s%r.length)+r.length)%r.length:clamp(s,0,r.length);
 let lo=0,hi=r.points.length-2;
 while(lo<hi){const m=(lo+hi+1)>>1;if(r.lengths[m]<=s)lo=m;else hi=m-1;}
 const a=r.points[lo],b=r.points[lo+1],len=r.lengths[lo+1]-r.lengths[lo]||1,u=(s-r.lengths[lo])/len;
 return {x:a[0]+(b[0]-a[0])*u,z:a[1]+(b[1]-a[1])*u,dx:(b[0]-a[0])/len,dz:(b[1]-a[1])/len,index:lo};
}
function project(r,x,z,near){
 const at=sample(r,near).index,n=r.points.length-1;let best=null;
 // Each substep is <= 1/60 s. A local search cannot jump between crossing routes.
 for(let k=at-4;k<=at+4;k++){
  if(!r.closed&&(k<0||k>=n))continue;const i=((k%n)+n)%n,a=r.points[i],b=r.points[i+1];
  const dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz,u=clamp(((x-a[0])*dx+(z-a[1])*dz)/(l2||1),0,1);
  const px=a[0]+dx*u,pz=a[1]+dz*u,d=Math.hypot(x-px,z-pz);
  if(!best||d<best.d)best={x:px,z:pz,d,s:r.lengths[i]+Math.sqrt(l2)*u};
 }
 return best;
}
function makeRoute(p,trackPos,trackLength){
 if(p.route)return p.route;
 if(p.act==='run'){
  const len=trackLength+TAU*(p.lane||0),n=Math.ceil(len/2),points=[];
  for(let i=0;i<n;i++)points.push(trackPos(i*len/n,p.lane).slice(0,2));
  const r=path(points,true);p.routeStart=((p.dist%len)+len)%len/len*r.length;return r;
 }
 if(p.circ){const points=[];for(let i=0;i<120;i++){const a=i/120*TAU;points.push([Math.cos(a)*(19+p.off),20+Math.sin(a)*(19+p.off)]);}return path(points,true);}
 const [a,b]=p.R,dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),points=[],n=Math.ceil(len/1.5);
 for(let i=0;i<=n;i++){
  let x=a[0]+dx*i/n-dz/len*p.off,z=a[1]+dz*i/n+dx/len*p.off;
  const d=Math.hypot(x,z-20);if(d<11){const nx=d>.01?x/d:1,nz=d>.01?(z-20)/d:0;x=nx*11;z=20+nz*11;}
  points.push([x,z]);
 }
 const r=path(points);const f=clamp(p.u,0,1)*n,k=Math.min(n-1,Math.floor(f));p.routeStart=r.lengths[k]+(r.lengths[k+1]-r.lengths[k])*(f-k);return r;
}
function create(people,options={}){
 const circles=options.circles||[{x:0,z:20,r:9.6},{x:0,z:-261,r:9}];
 const agents=people.map((p,id)=>{
  const routed=p.act==='walk'||p.act==='run',moving=routed||p.act==='play',r=routed?makeRoute(p,options.trackPos,options.trackLength):null;
  const progress=r?(p.routeStart??(p.u||0)*r.length):0,point=r?sample(r,progress):p;
  return {p,id,route:r,progress,dir:p.dir||1,x:point.x,z:point.z,vx:0,vz:0,radius:p.radius||((p.act==='read'?.62:p.act==='sit'?.43:p.act==='stretch'?.48:p.pack?.4:.37)*(p.s||1)),moving,
   speed:p.sp||0,width:p.corridor??(p.act==='run'?.62:p.ground?.65:1.25),ground:p.ground||0,avoid:new Map(),travel:0};
 });
 const cell=2.5;let grid=new Map();
 function buildGrid(){grid=new Map();for(const a of agents){const key=Math.floor(a.x/cell)+','+Math.floor(a.z/cell);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(a);}}
 function nearby(a,range,fn){const k=Math.ceil(range/cell),ix=Math.floor(a.x/cell),iz=Math.floor(a.z/cell);for(let x=ix-k;x<=ix+k;x++)for(let z=iz-k;z<=iz+k;z++){const bin=grid.get(x+','+z);if(bin)for(const b of bin)if(a!==b&&Math.abs(a.ground-b.ground)<.8)fn(b);}}
 function constrain(a){
  if(!a.moving)return;
  if(a.route){const q=project(a.route,a.x,a.z,a.progress);if(q.d>a.width){const k=a.width/q.d;a.x=q.x+(a.x-q.x)*k;a.z=q.z+(a.z-q.z)*k;}}
  for(const c of circles){const dx=a.x-c.x,dz=a.z-c.z,d=Math.hypot(dx,dz),min=c.r+a.radius+.08;if(d<min){a.x=c.x+(d?dx/d:1)*min;a.z=c.z+(d?dz/d:0)*min;}}
  if(a.p.act==='play'&&options.pitch){const p=options.pitch;a.x=clamp(a.x,p.cx-p.hx+.5,p.cx+p.hx-.5);a.z=clamp(a.z,p.cz-p.hz+.5,p.cz+p.hz-.5);}
 }
 function separate(initial=false){
  // Position constraints complement anticipatory steering. Small substeps prevent tunnelling.
  for(let iteration=0;iteration<(initial?80:14);iteration++){
   buildGrid();let worst=0;
   for(const a of agents)nearby(a,1.7,b=>{
    if(b.id<=a.id||(!initial&&!a.moving&&!b.moving))return;
    let dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz),min=a.radius+b.radius+.035;
    if(d>=min)return;worst=Math.max(worst,min-d);
    if(d<1e-7){const angle=(a.id*2.399+b.id*.713)%TAU;dx=Math.cos(angle);dz=Math.sin(angle);d=1;}
    const wa=initial||a.moving?1:0,wb=initial||b.moving?1:0,shift=(min-Math.hypot(b.x-a.x,b.z-a.z)+.0001)/(wa+wb);
    a.x-=dx/d*shift*wa;a.z-=dz/d*shift*wa;b.x+=dx/d*shift*wb;b.z+=dz/d*shift*wb;
   });
   for(const a of agents)constrain(a);
   if(worst<.0005)break;
  }
 }
 separate(true);
 for(const a of agents){a.p.x=a.x;a.p.z=a.z;a.p.moveSpeed=0;a.p.crowdRadius=a.radius;if(a.route)a.progress=project(a.route,a.x,a.z,a.progress).s;}
 function desired(a){
  if(!a.moving)return [0,0];
  if(!a.route){const dx=a.targetX-a.x,dz=a.targetZ-a.z,d=Math.hypot(dx,dz),speed=Math.min(5.6,d/(a.frameDt||1));return d?[dx/d*speed,dz/d*speed]:[0,0];}
  const r=a.route;
  if(!r.closed&&((a.dir>0&&a.progress>r.length-.3)||(a.dir<0&&a.progress<.3)))a.dir*=-1;
  const center=sample(r,a.progress),fx=center.dx*a.dir,fz=center.dz*a.dir;
  if(a.detour&&((a.x-a.detour.exitX)*a.detour.fx+(a.z-a.detour.exitZ)*a.detour.fz>1.1||a.detour.dir!==a.dir))a.detour=null;
  if(!a.detour){
   const obstacles=[];
   nearby(a,4.5,b=>{if(b.moving)return;const dx=b.x-center.x,dz=b.z-center.z,along=dx*fx+dz*fz,lateral=dx*fz-dz*fx;if(along>-.3&&along<3.5&&Math.abs(lateral)<a.width+b.radius)obstacles.push({b,along,lateral});});
   if(obstacles.some(o=>Math.abs(o.lateral)<a.radius+o.b.radius+.15)){
    let left=Infinity,right=-Infinity,front=null;
    for(const o of obstacles){const pad=a.radius+o.b.radius+.12;left=Math.min(left,o.lateral-pad);right=Math.max(right,o.lateral+pad);if(!front||o.along>front.along)front=o;}
    const candidates=[left,right].filter(v=>Math.abs(v)<a.width-.02).sort((x,y)=>Math.abs(x)-Math.abs(y));
    if(candidates.length)a.detour={offset:candidates[0],exitX:front.b.x,exitZ:front.b.z,fx,fz,dir:a.dir};
   }
  }
  const q=sample(r,a.progress+a.dir*(a.p.act==='run'?2.1:1.2));
  if(a.detour){
   const lateral=(a.x-center.x)*fz-(a.z-center.z)*fx,forward=(a.detour.exitX-a.x)*fx+(a.detour.exitZ-a.z)*fz;
   if(forward>0&&forward<1.8&&Math.abs(lateral-a.detour.offset)>.09){q.x=center.x+fx*.22;q.z=center.z+fz*.22;}
   q.x+=fz*a.detour.offset;q.z-=fx*a.detour.offset;
  }
  const dx=q.x-a.x,dz=q.z-a.z,d=Math.hypot(dx,dz);
  return d?[dx/d*a.speed,dz/d*a.speed]:[0,0];
 }
 function tick(dt){
  buildGrid();
  for(const a of agents){[a.wantX,a.wantZ]=desired(a);a.oldX=a.x;a.oldZ=a.z;}
  for(const a of agents){
   if(!a.moving)continue;
   const sp=Math.hypot(a.wantX,a.wantZ),neighbors=[];
   nearby(a,4.8,b=>{if(Math.hypot(b.x-a.x,b.z-a.z)<4.8)neighbors.push(b);});
   let best=null;
   // Select a safe velocity, including slowing or yielding. Consistent right-hand
   // preference breaks head-on symmetry. Boundary costs prevent steering off paths.
   for(const angle of [0,.28,-.28,.58,-.58,.9,-.9,1.25,-1.25,1.57,-1.57,1.85,-1.85])for(const rate of [1,.45,0]){
    if(rate===0&&angle!==0)continue;
    const co=Math.cos(angle),si=Math.sin(angle),vx=(a.wantX*co+a.wantZ*si)*rate,vz=(a.wantZ*co-a.wantX*si)*rate;
    let cost=Math.abs(angle)*.35+(1-rate)*.8+(angle<0?.018:0)+Math.abs(angle-(a.steerAngle||0))*.08;
    for(const b of neighbors){
     const dx=b.x-a.x,dz=b.z-a.z,rx=vx-b.vx,rz=vz-b.vz,v2=rx*rx+rz*rz;
     const t=clamp((dx*rx+dz*rz)/(v2||1),0,1.65),d=Math.hypot(dx-rx*t,dz-rz*t),safe=a.radius+b.radius+(b.moving?.15:.08);
     if(d<safe&&(dx*rx+dz*rz>0||Math.hypot(dx,dz)<safe))cost+=35*(safe-d)/safe/(.3+t);
    }
    if(a.route){const q=project(a.route,a.x+vx*.9,a.z+vz*.9,a.progress);cost+=Math.max(0,q.d-a.width+.05)*40;}
    for(const c of circles){const d=Math.hypot(a.x+vx*.9-c.x,a.z+vz*.9-c.z);cost+=Math.max(0,c.r+a.radius+.12-d)*40;}
    if(!best||cost<best.cost)best={vx,vz,cost,angle};
   }
   let {vx,vz}=best;a.steerAngle=best.angle;
   if(a.route){
    const p=a.p,heading=Math.hypot(a.wantX,a.wantZ)<.001?(p.faceYaw??p.yaw??0):Math.atan2(Math.hypot(vx,vz)>.05?vx:a.wantX,Math.hypot(vx,vz)>.05?vz:a.wantZ);
    if(p.faceYaw===undefined)p.faceYaw=heading;
    const error=Math.atan2(Math.sin(heading-p.faceYaw),Math.cos(heading-p.faceYaw));
    const turn=clamp(error*(1-Math.exp(-dt*8)),-2.8*dt,2.8*dt);
    p.faceYaw+=turn;p.turnRate=turn/dt;
    const align=clamp((Math.cos(error-turn)+.15)/1.15,0,1);
    vx*=align;vz*=align;
   }
   const dx=vx-a.vx,dz=vz-a.vz,change=Math.hypot(dx,dz),k=Math.min(1,4.5*dt/(change||1));a.vx+=dx*k;a.vz+=dz*k;
   // A planted support foot limits the root until the airborne foot lands.
   // This prevents overstretching at a stop/start or a sharp avoidance turn.
   const gait=a.p.footfall;
   if(gait&&gait.feet.some(f=>f.mode==='swing'))for(const foot of gait.feet){
    if(foot.mode!=='stance')continue;
    const scale=a.p.s||1,yaw=a.p.faceYaw||0;
    const hx=a.x+Math.cos(yaw)*foot.side*.092*scale-foot.x,hz=a.z-Math.sin(yaw)*foot.side*.092*scale-foot.z;
    const dx=a.vx*dt,dz=a.vz*dt,r=.36*scale;
    if(Math.hypot(hx+dx,hz+dz)>r&&hx*dx+hz*dz>0){
     const A=dx*dx+dz*dz,B=2*(hx*dx+hz*dz),C=hx*hx+hz*hz-r*r;
     const allowed=clamp((-B+Math.sqrt(Math.max(0,B*B-4*A*C)))/(2*A||1),0,1);
     a.vx*=allowed;a.vz*=allowed;
    }
   }
   a.x+=a.vx*dt;a.z+=a.vz*dt;constrain(a);
  }
  separate();
  for(const a of agents){if(!a.moving)continue;const dx=a.x-a.oldX,dz=a.z-a.oldZ;a.vx=dx/dt;a.vz=dz/dt;a.travel+=Math.hypot(dx,dz);if(a.route)a.progress=project(a.route,a.x,a.z,a.progress).s;}
 }
 function step(delta){
  const dt=clamp(Number.isFinite(delta)?delta:0,0,.12);if(!dt)return;
  const n=Math.ceil(dt/(1/60)),h=dt/n;
  for(const a of agents){a.travel=0;if(a.p.act==='play'){a.targetX=a.p.x;a.targetZ=a.p.z;a.frameDt=dt;}}
  for(let i=0;i<n;i++)tick(h);
  for(const a of agents){const p=a.p;p.x=a.x;p.z=a.z;if(!a.moving)continue;
   const actual=a.travel/dt;p.moveSpeed+=(actual-p.moveSpeed)*(1-Math.exp(-dt*10));
   if(!a.route&&Math.hypot(a.vx,a.vz)>.12){const heading=Math.atan2(a.vx,a.vz);if(p.faceYaw===undefined)p.faceYaw=heading;const turn=Math.atan2(Math.sin(heading-p.faceYaw),Math.cos(heading-p.faceYaw));p.faceYaw+=turn*(1-Math.exp(-dt*7));}
   p.yaw=p.faceYaw??p.yaw??0;p.velocityX=a.vx;p.velocityZ=a.vz;
   p.strideLength=(p.s||1)*(p.act==='run'||p.act==='play'&&actual>3.2?2.65:.7+.52*clamp(p.moveSpeed/1.3,0,1));
   p.ph=(p.ph||0)+a.travel/p.strideLength*TAU;
   if(a.route){p.dir=a.dir;p.u=a.progress/a.route.length;}if(p.act==='play')p.spd=p.moveSpeed;
  }
 }
 return {step,agents};
}
root.McKayCrowd={create,path,sample};
if(typeof module!=='undefined')module.exports=root.McKayCrowd;
})(typeof window!=='undefined'?window:globalThis);
