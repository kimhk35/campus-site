/* Deterministic campus life on paved routes. Shared instanced character rig. */
(function(){
'use strict';
function populate(folk,mobile){
 let seed=1031;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 const before=folk.length;
 const routes=[
  {R:[[-166,-224],[-24,-224]],n:12},
  {R:[[26,-224],[182,-224]],n:12},
  {R:[[-130,-244],[-73,-244]],n:8},
  {R:[[-145,-224],[-145,-242]],n:4},
  {R:[[-73,-224],[-73,-243]],n:4},
  {R:[[-10,-233],[-10,-285]],n:6,ground:.28},
  {R:[[10,-233],[10,-285]],n:6,ground:.28},
  {R:[[100,-225],[100,-245]],n:4},
  {R:[[171,-225],[171,-229]],n:2}
 ];
 routes.forEach(({R,n,ground=0},k)=>{
  const pairs=mobile?Math.max(1,Math.floor(n/4)):n/2;
  for(let i=0;i<pairs;i++){
   const u=(i+.4)/pairs,sp=1.04+rand()*.16,dir=(i+k)%2?1:-1;
   for(let j=0;j<2;j++)folk.push({act:'walk',circ:false,R,u,sp,dir,off:j?.62:-.62,ph:rand()*6.28,ground,district:'north',pair:k+'-'+i});
  }
 });
 const groups=[[-107,-236],[-67,-239],[-20,-225],[28,-225],[88,-238],[118,-239],[160,-231],[183,-229],[15,45],[-20,57],[44,83],[-47,81]];
 groups.forEach(([x,z],k)=>{
  if(mobile&&k%2)return;
  const n=k%3===0?3:2;
  for(let j=0;j<n;j++){
   const a=j/n*Math.PI*2+.25;
   folk.push({act:'talk',x:x+Math.cos(a)*.85,z:z+Math.sin(a)*.85,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),ph:rand()*6.28,lead:j===0,district:z<-200?'north':'central'});
  }
 });
 // Occupied reading pergola and cafe seats. Coordinates match modeled benches.
 [[-104.5,-239,0,true],[-103.5,-239,0,false],[-104,-233,Math.PI,true],
  [162.5,-236.2,Math.PI,false],[163.5,-236.2,Math.PI,false],
  [171,-231.8,0,true],[179,-236.2,Math.PI,true]].forEach(([x,z,yaw,read],i)=>{
   if(mobile&&i%2)return;folk.push({act:'sit',x,z,yaw,ph:rand()*6.28,read,district:'north'});
  });
 return {added:folk.length-before,walkers:folk.slice(before).filter(p=>p.act==='walk').length,north:folk.slice(before).filter(p=>p.district==='north').length};
}
window.McKayCampusLife={populate};
})();
