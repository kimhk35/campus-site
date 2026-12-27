/* Northern district landscape. Built against the pinned Three.js r147. */
window.McKayLandscape=function(A){
 'use strict';
 const {T,scene,M,winMats,mobile,mergeGeos}=A;
 const group=new T.Group();group.name='Northern promenade and reading pergola';scene.add(group);
 const bronze=new T.MeshStandardMaterial({color:0xb89c5b,roughness:.38,metalness:.7});
 const soil=new T.MeshStandardMaterial({color:0x3b352d,roughness:1});
 const light=new T.MeshStandardMaterial({color:0xffe4ad,emissive:0xffca76,emissiveIntensity:1,roughness:.4});light.userData.lamp=true;winMats.push(light);
 const beds=[],lamps=[],buckets=new Map();
 function mesh(geo,mat,x,y,z,rotation){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);if(rotation)o.rotation.set(...rotation);o.castShadow=true;o.receiveShadow=true;group.add(o);return o;}
 function box(w,h,d,mat,x,y,z){return mesh(new T.BoxGeometry(w,h,d),mat,x,y+h/2,z);}
 // A sheltered reading court in front of the glass connection. Clear walking space below.
 box(20,.22,13,M.pave,-104,.02,-237);
 for(const x of [-113,-95])for(const z of [-242,-232]){box(.34,4.3,.34,M.iron,x,.24,z);box(.6,.12,.6,bronze,x,4.54,z);}
 for(const x of [-113,-95])box(.26,.32,12,M.wood,x,4.55,-237);
 for(let z=-242;z<=-232;z+=1.25)box(19.3,.2,.19,M.wood,-104,4.87,z);
 for(const x of [-112.7,-95.3])box(.05,.035,10.5,light,x,4.48,-237);
 // Low planting borders flank the conservatory without covering its glass facade.
 for(const x of [64,136])for(const z of [-252,-239]){
  box(8,.45,8,M.plinth,x,0,z);box(7.4,.09,7.4,soil,x,.45,z);beds.push({x,z});
 }
 const random=(()=>{let s=1029;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296);})();
 const count=(mobile?16:30)*beds.length;
 const leaves=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),count*3);
 const flowers=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({color:0xffffff,roughness:.78}),count);
 leaves.name='Instanced herb foliage';flowers.name='Instanced conservatory flowers';leaves.castShadow=true;flowers.castShadow=false;
 const d=new T.Object3D(),c=new T.Color();
 for(let i=0;i<count;i++){const bed=beds[i%beds.length],x=bed.x+(random()-.5)*6.4,z=bed.z+(random()-.5)*6.4,h=.45+random()*.55;
  for(let j=0;j<3;j++){d.position.set(x+Math.cos(j*2.1)*.18,.58+h*.35,z+Math.sin(j*2.1)*.18);d.rotation.set(.2,random()*6.28,(random()-.5)*.7);d.scale.set(.18,h,.27);d.updateMatrix();leaves.setMatrixAt(i*3+j,d.matrix);c.setHSL(.24+random()*.12,.2+random()*.25,.22+random()*.12);leaves.setColorAt(i*3+j,c);}
  d.position.set(x,.62+h,z);d.rotation.set(0,0,0);d.scale.set(.18,.13,.18);d.updateMatrix();flowers.setMatrixAt(i,d.matrix);c.setHex([0xd5ba8d,0xc6b3ce,0xc3867f,0xe0d3ac][i%4]);flowers.setColorAt(i,c);
 }
 group.add(leaves,flowers);
 // Small warm lanterns alternate along the northern promenade.
 for(const x of [-160,-128,-96,-64,-32,32,64,96,128,160]){
  const z=-216;box(.5,.2,.5,M.plinth,x,0,z);box(.11,2.5,.11,M.iron,x,.2,z);box(.42,.48,.42,light,x,2.55,z);box(.58,.1,.58,bronze,x,3.03,z);lamps.push({x,z});
 }
 // Brass inlays make the orbit plaza legible from low camera angles.
 for(const r of [11.8,13])mesh(new T.TorusGeometry(r,.045,6,96),bronze,0,.34,-261,[Math.PI/2,0,0]);
 for(let i=0;i<12;i++){const a=i*Math.PI/6;mesh(new T.CylinderGeometry(.16,.16,.06,10),light,Math.sin(a)*12.4,.35,-261+Math.cos(a)*12.4);}
 const pools=[];
 for(const [x,z,power]of [[-104,-237,1.1],[64,-244,.8],[136,-244,.8]]){const p=new T.PointLight(0xffd59a,0,22,2);p.position.set(x,3.9,z);p.castShadow=false;scene.add(p);pools.push({light:p,power});}
 // Static details merge by material. Foliage remains instanced.
 group.updateMatrixWorld(true);const remove=[];
 group.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;let b=buckets.get(o.material);if(!b){b=[];buckets.set(o.material,b);}b.push(o.geometry.clone().applyMatrix4(o.matrixWorld));remove.push(o);});
 remove.forEach(o=>{o.parent.remove(o);o.geometry.dispose();});
 for(const [mat,geos]of buckets){const o=new T.Mesh(mergeGeos(geos),mat);o.castShadow=mat!==light;o.receiveShadow=true;group.add(o);geos.forEach(g=>g.dispose());}
 let eco=mobile;
 return{group,beds,lamps,pools,setQuality(level){eco=level==='eco';flowers.visible=!eco;},update(tod){const night=Math.max(0,Math.min(1,(tod-.55)/.7));for(const p of pools){p.light.visible=!eco&&night>.001;p.light.intensity=p.power*night;}},stats:{flowerInstances:count,foliageInstances:count*3,pathLanterns:lamps.length,localLights:pools.length}};
};
