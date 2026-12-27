/* Grounded pedestrian footfalls. Positions are world metres, not joint angles. */
(function(root){
'use strict';
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const angle=v=>Math.atan2(Math.sin(v),Math.cos(v));
const smooth=v=>v*v*(3-2*v);
let soleTable=null;
function setSoleProfile(points){soleTable=Array.from({length:97},(_,i)=>{const a=(i-48)*.005,c=Math.cos(a),s=Math.sin(a);let h=0;for(const [y,z] of points)h=Math.max(h,-y*c+z*s);return h;});}
function soleHeight(pitch){if(!soleTable)return .084+Math.abs(pitch)*.1;const f=clamp(pitch/.005+48,0,96),i=Math.min(95,Math.floor(f));return soleTable[i]+(soleTable[i+1]-soleTable[i])*(f-i)+.00001;}
function update(p,delta){
 const dt=clamp(delta,0,.12),s=p.s||1,yaw=p.yaw||0,ground=p.ground||0;
 const speed=p.moveSpeed||0,forward=[Math.sin(yaw),Math.cos(yaw)],right=[Math.cos(yaw),-Math.sin(yaw)];
 const stride=p.strideLength||1.22*s,lead=stride*.23;
 const cycle=(p.ph||0)/TAU;
 const home=(side,ahead=0,remaining=0)=>({x:p.x+right[0]*side*.092*s+forward[0]*ahead+(p.velocityX||0)*remaining,z:p.z+right[1]*side*.092*s+forward[1]*ahead+(p.velocityZ||0)*remaining});
 if(!p.footfall){
  const feet=[1,-1].map((side,i)=>{
   const loc=home(side);
   return {...loc,y:ground+.084*s,yaw,side,mode:'stance',serial:Math.floor(cycle+i*.5)-1,u:1};
  });
  p.footfall={feet,pelvis:.95,sway:0,started:false};
 }
 const g=p.footfall;
 for(let i=0;i<2;i++){
  const f=g.feet[i],other=g.feet[1-i],cp=cycle+i*.5,serial=Math.floor(cp);
  const neutral=home(f.side),neutralDistance=Math.hypot(f.x-neutral.x,f.z-neutral.z);
  const localDistance=Math.hypot(f.x-p.x,f.z-p.z);
  const settling=speed<.12&&Math.hypot(p.velocityX||0,p.velocityZ||0)<.15&&(neutralDistance>.045*s||Math.abs(angle(yaw-f.yaw))>.2);
  const recovery=localDistance>.38*s||Math.abs(angle(yaw-f.yaw))>.7;
  const trail=(p.x-f.x)*forward[0]+(p.z-f.z)*forward[1];
  const first=!g.started&&i===(cycle%1>.5?0:1);
  const scheduled=speed>=.15&&(first||trail>stride*.23);
  if(f.mode==='stance'&&other.mode!=='swing'&&(scheduled||settling||recovery)){
   f.mode='swing';f.stepId=(f.stepId||0)+1;f.serial=serial;f.u=0;f.startX=f.x;f.startZ=f.z;f.startYaw=f.yaw;
   f.duration=settling?.25:!g.started?.22:clamp(stride/Math.max(.8,speed)*.42,.22,.42);
   f.settle=settling;g.started=true;
  }
  if(f.mode==='swing'){
   f.duration=Math.min(f.duration,clamp(stride/Math.max(.8,speed)*.42,.22,.42));
   if(f.settle&&speed>.2)f.settle=false;
   f.u=Math.min(1,f.u+dt/f.duration);
   const u=f.u,e=smooth(u),remaining=f.duration*(1-u);
   // Recompute the landing target throughout a turn or a stop. A planted foot
   // is never dragged with the root. Only the airborne foot is retargeted.
   const ahead=f.settle?0:lead*clamp(speed/.65,0,1);
   const goal=home(f.side,ahead,remaining);
   f.x=f.startX+(goal.x-f.startX)*e;f.z=f.startZ+(goal.z-f.startZ)*e;
   f.yaw=f.startYaw+angle(yaw-f.startYaw)*e;f.pitch=.1*Math.sin(TAU*u);
   f.y=ground+soleHeight(f.pitch)*s+Math.sin(Math.PI*u)*(f.settle?.03:.05)*s;
   if(u===1){f.mode='stance';f.y=ground+.084*s;f.pitch=0;}
  }
  if(f.mode==='stance'){
   const forwardFoot=(f.x-p.x)*forward[0]+(f.z-p.z)*forward[1];
   const roll=forwardFoot>.10?-.16*smooth(clamp((forwardFoot-.10)/(.23*s),0,1)):forwardFoot<-.10?.18*smooth(clamp((-forwardFoot-.10)/(.22*s),0,1)):0;
   const target=roll*clamp(speed/.6,0,1);f.pitch=(f.pitch||0)+(target-(f.pitch||0))*(1-Math.exp(-dt*20));
   f.y=ground+soleHeight(f.pitch)*s;
  }
 }
 const support=g.feet.filter(f=>f.mode==='stance'),sway=support.length===1?support[0].side*.012:0;
 g.sway+=(sway-g.sway)*(1-Math.exp(-dt*8));
 // Lower the pelvis just enough for a planted leg to reach. Two-bone IK then
 // keeps both segment lengths and the foot contact exactly consistent.
 let height=.954;
 for(const f of g.feet){
  const hip=home(f.side);hip.x+=right[0]*g.sway*s;hip.z+=right[1]*g.sway*s;const d=Math.hypot(f.x-hip.x,f.z-hip.z)/s;
  const reachable=Math.sqrt(Math.max(.12,.842*.842-d*d))+(f.y-ground)/s+.04;
  height=Math.min(height,reachable);
 }
 // Falling responds immediately to reach constraints; rising eases over a step.
 g.pelvis=Math.min(height,g.pelvis+(height-g.pelvis)*(1-Math.exp(-dt*18)));
 return g;
}
root.McKayGait={update,setSoleProfile,soleHeight};
if(typeof module!=='undefined')module.exports=root.McKayGait;
})(typeof window!=='undefined'?window:globalThis);
