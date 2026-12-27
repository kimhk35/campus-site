/* Two-bone skinning for instanced sleeves and trousers. Three.js r147. */
(function(root){
'use strict';
const clamp=v=>Math.max(0,Math.min(1,v)),smooth=v=>v*v*(3-2*v);
function attach(T,mesh,profile,jointLength,depth=.92){
 const curve=new T.SplineCurve(profile.map(([y,r])=>new T.Vector2(r,y)));
 const points=curve.getPoints(36).map(p=>new T.Vector2(Math.max(0,p.x),p.y)).reverse();
 const g=new T.LatheGeometry(points,16);g.scale(1,1,depth);
 const pos=g.attributes.position,joints=new Float32Array(pos.count*2);
 for(let i=0;i<pos.count;i++){
  const y=pos.getY(i);joints[i*2]=smooth(clamp((-y-jointLength+.065)/.13));
  joints[i*2+1]=smooth(clamp((-y-jointLength-.018)/.015));
 }
 g.setAttribute('jointData',new T.BufferAttribute(joints,2));
 for(let k=0;k<4;k++)g.setAttribute('bend'+k,new T.InstancedBufferAttribute(new Float32Array(mesh.count*4),4).setUsage(T.DynamicDrawUsage));
 g.setAttribute('lowerColor',new T.InstancedBufferAttribute(new Float32Array(mesh.count*3),3));
 mesh.geometry=g;
 const declarations=`attribute vec2 jointData;\nattribute vec4 bend0;\nattribute vec4 bend1;\nattribute vec4 bend2;\nattribute vec4 bend3;\nattribute vec3 lowerColor;\n`;
 const position=`#include <begin_vertex>\nmat4 bendPosition=mat4(bend0,bend1,bend2,bend3);\ntransformed=mix(transformed,(bendPosition*vec4(position+vec3(0.0,${jointLength.toFixed(6)},0.0),1.0)).xyz,jointData.x);`;
 const normal=`#include <beginnormal_vertex>\nmat3 bendNormal=mat3(bend0.xyz,bend1.xyz,bend2.xyz);\nobjectNormal=normalize(mix(objectNormal,bendNormal*objectNormal,jointData.x));`;
 const patch=shader=>{
  shader.vertexShader=declarations+shader.vertexShader.replace('#include <begin_vertex>',position).replace('#include <beginnormal_vertex>',normal).replace('#include <color_vertex>','#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nvColor.xyz=mix(instanceColor,lowerColor,jointData.y);\n#endif');
 };
 mesh.material=mesh.material.clone();mesh.material.onBeforeCompile=patch;
 mesh.material.customProgramCacheKey=()=>`mckay-continuous-limb-2-${jointLength}`;
 mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
 mesh.customDepthMaterial.onBeforeCompile=patch;mesh.customDepthMaterial.customProgramCacheKey=mesh.material.customProgramCacheKey;
 mesh.customDistanceMaterial=new T.MeshDistanceMaterial();mesh.customDistanceMaterial.onBeforeCompile=patch;mesh.customDistanceMaterial.customProgramCacheKey=mesh.material.customProgramCacheKey;
 const inverse=new T.Matrix4(),relative=new T.Matrix4();
 mesh.userData.bend={jointLength,declarations,position,normal};
 mesh.setBendAt=(id,upper,lower)=>{
  relative.copy(inverse.copy(upper).invert()).multiply(lower);const e=relative.elements;
  for(let k=0;k<4;k++)g.attributes['bend'+k].setXYZW(id,e[k*4],e[k*4+1],e[k*4+2],e[k*4+3]);
 };
 mesh.setLowerColorAt=(id,c)=>g.attributes.lowerColor.setXYZ(id,c.r,c.g,c.b);
 mesh.flushBends=()=>{for(let k=0;k<4;k++)g.attributes['bend'+k].needsUpdate=true;};
 mesh.readBendAt=(id,out)=>{const e=out.elements;for(let k=0;k<4;k++){const a=g.attributes['bend'+k];for(let j=0;j<4;j++)e[k*4+j]=a.array[id*4+j];}return out;};
 return mesh;
}
root.McKaySkin={attach};
if(typeof module!=='undefined')module.exports=root.McKaySkin;
})(typeof window!=='undefined'?window:globalThis);
