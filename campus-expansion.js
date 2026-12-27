/* McKay Campus 2026.10 — additional architecture and a true 3D research study.
   Uses the pinned Three.js r147 engine and the original campus material system. */
window.McKayExpansion = function (A) {
  'use strict';
  const {T, scene, M, box, block, gable, group, column, anchors, walkLine, pbr, mobile, mergeGeos, winMats} = A;
  let seed=261026;
  const rand=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
  const mat=(color,roughness=.65,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const green=mat(0x40664a,.9), brass=mat(0xb59350,.27,.75), cream=mat(0xdfd2b6,.8);
  const glass=new T.MeshPhysicalMaterial({color:0x94c7c6,roughness:.12,metalness:.12,transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide});
  const warm=new T.MeshStandardMaterial({color:0xffe4a4,emissive:0xffcd79,emissiveIntensity:1.2,roughness:.3});
  warm.userData.lamp=true;winMats.push(warm);
  const emit=(parent,geo,material,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=!material.transparent;m.receiveShadow=true;parent.add(m);return m;};
  const cube=(g,w,h,d,m,x,y,z)=>emit(g,new T.BoxGeometry(w,h,d),m,x,y+h/2,z);
  const beam=(g,a,b,r,m)=>{const p=new T.Vector3(...a),q=new T.Vector3(...b),v=q.clone().sub(p);const o=emit(g,new T.CylinderGeometry(r,r,v.length(),8),m,...p.clone().add(q).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;};
  function label(g,text,x,y,z,w=13,h=1.8){
    const c=document.createElement('canvas');c.width=1024;c.height=128;
    const ctx=c.getContext('2d');ctx.fillStyle='#142735';ctx.fillRect(0,0,1024,128);
    ctx.strokeStyle='#d8b677';ctx.lineWidth=3;ctx.strokeRect(6,6,1012,116);
    ctx.fillStyle='#f0dbac';ctx.font='500 42px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,512,67,970);
    const tex=new T.CanvasTexture(c);tex.encoding=T.sRGBEncoding;
    return emit(g,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,roughness:.6,emissive:0xaaa08a,emissiveMap:tex,emissiveIntensity:.15}),x,y,z);
  }
  function lamp(g,x,z,h=4.2){
    emit(g,new T.CylinderGeometry(.10,.17,h,10),M.iron,x,h/2,z);
    cube(g,.75,.15,.75,brass,x,h,z);cube(g,.5,.7,.5,warm,x,h+.15,z);
    emit(g,new T.ConeGeometry(.6,.4,4),M.iron,x,h+1.05,z).rotation.y=Math.PI/4;
  }
  function bench(g,x,z,ry=0){const b=new T.Group();b.position.set(x,0,z);b.rotation.y=ry;g.add(b);
    for(let j=0;j<4;j++)cube(b,3,.08,.15,M.wood,0,.55,-.3+j*.2);
    for(let j=0;j<3;j++)cube(b,3,.16,.09,M.wood,0,.82+j*.2,-.38);
    for(const x of [-1.2,1.2]){cube(b,.12,.6,.7,M.iron,x,0,0);cube(b,.1,.9,.1,M.iron,x,.4,-.4);}return b;
  }
  function tree(g,x,z,s=1){const tr=new T.Group();tr.position.set(x,0,z);tr.scale.setScalar(s);g.add(tr);
    emit(tr,new T.CylinderGeometry(.17,.35,5,8),M.bark,0,2.5,0);
    for(let j=0;j<5;j++){const a=j*2.4;const leaf=emit(tr,new T.IcosahedronGeometry(2.2+rand()*.6,1),green,Math.cos(a)*1.35,5+j*.48,Math.sin(a)*1.35);leaf.scale.set(1,.8,1);}
  }
  // New northern district. The original north gate already has a twelve metre opening.
  walkLine(0,-190,0,-221,6,M.walk);
  walkLine(-172,-224,183,-224,5.5,M.walk);
  walkLine(-145,-224,-145,-243,4,M.walk);walkLine(-73,-224,-73,-245,4,M.walk);
  walkLine(100,-224,100,-241,4,M.walk);walkLine(171,-224,171,-230,4,M.walk);

  const research=group('research',-73,-264);
  block('brickArch',34,12,23,0,0,research,0,true,{floors:2,door:false,lit:.9});
  gable(34,23,7,0,14.75,0,research,0,M.brick,{dormers:true});
  block('stone',10,15,12,17,-3,research,0,true,{floors:3,lit:.9});
  for(const x of [-8,-4,4,8])column(x,.8,15,7.6,research,.35);
  box(22,.5,7,M.trim,0,8.2,15,research);box(25,.5,9,M.plinth,0,0,15,research);
  label(research,'McKAY RESEARCH INSTITUTE',0,10.6,11.7,23,1.7);
  anchors.research=new T.Vector3(-73,25,-264);
  const house=group('study',-130,-264);
  block('brickArch',29,9,22,0,0,house,0,true,{floors:2,door:false,lit:.95});
  gable(29,22,8,0,11.75,0,house,0,M.brick,{dormers:true});
  block('stone',8,13,13,-15,-1,house,0,true,{floors:3,lit:.9});
  label(house,'THE HOUSE OF QUESTIONS',0,7.8,11.7,24,1.7);
  anchors.study=new T.Vector3(-130,24,-264);
  // Transparent link with actual frames and an illuminated floor.
  const link=group('research',-103,-264);
  cube(link,29,.5,5,M.plinth,0,.7,0);
  cube(link,29,5.5,.08,glass,0,1,2.5);cube(link,29,5.5,.08,glass,0,1,-2.5);
  cube(link,29,.08,5,glass,0,6.5,0);
  for(let x=-13;x<=13;x+=2.6){for(const z of [-2.5,2.5])cube(link,.12,5.7,.12,brass,x,.9,z);cube(link,.12,.13,5.2,brass,x,6.5,0);}
  cube(link,28,.08,.08,warm,0,6.35,2.3);cube(link,28,.08,.08,warm,0,6.35,-2.3);
  walkLine(-130,-244,-73,-244,3,M.walk);
  for(const x of [-145,-117,-88,-59]){tree(scene,x,-237,.72);lamp(scene,x+3,-232);}
  bench(scene,-104,-239);bench(scene,-104,-233,Math.PI);

  const garden=group('garden',0,-261);
  cube(garden,48,.22,65,M.plinth,0,0,0);
  cube(garden,46,.06,63,M.walk,0,.22,0);
  for(const x of [-17,17])for(const z of [-20,20]){
    cube(garden,9,.5,18,cream,x,.28,z);cube(garden,8.3,.6,17.3,green,x,.78,z);
    for(let k=0;k<5;k++){const shrub=emit(garden,new T.SphereGeometry(.7,10,7),mat([0xb97977,0xcbb9d0,0xe7cd92][k%3]),x-2.8+k*1.4,1.6,z);shrub.scale.set(1,.7,1);}
  }
  const waterMat=new T.MeshStandardMaterial({color:0x345e68,metalness:.65,roughness:.16,transparent:true,opacity:.92});
  const pond=emit(garden,new T.CylinderGeometry(9,9,.28,64),cream,0,.42,0);
  const water=emit(garden,new T.CircleGeometry(8.5,64),waterMat,0,.58,0);water.rotation.x=-Math.PI/2;
  emit(garden,new T.CylinderGeometry(2.6,3.2,.75,48),M.plinth,0,.75,0);
  const sculpture=new T.Group();sculpture.position.y=5;sculpture.userData.animated=true;garden.add(sculpture);
  for(let i=0;i<3;i++){const ring=emit(sculpture,new T.TorusGeometry(3.3,.09,10,72),brass);ring.rotation.set(i*.82,i*.66,.5);}
  emit(sculpture,new T.IcosahedronGeometry(.82,2),brass);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;emit(garden,new T.SphereGeometry(.16,12,8),warm,Math.cos(a)*3.3,5+Math.sin(a)*3.3,0);}
  for(const x of [-22,22])for(const z of [-25,-8,8,25]){lamp(garden,x,z,3.4);}
  for(const x of [-14,14])bench(garden,x,0,x>0?Math.PI/2:-Math.PI/2);
  for(const x of [-30,30])for(const z of [-24,-8,8,24])tree(garden,x,z,.82);
  label(garden,'THE GARDEN OF KNOWLEDGE',0,2.1,32,25,1.7);
  anchors.garden=new T.Vector3(0,12,-254);
  walkLine(-10,-221,-10,-230,4,M.walk);walkLine(10,-221,10,-230,4,M.walk);

  const bot=group('botanica',100,-261);
  cube(bot,44,.65,27,M.plinth,0,0,0);
  for(const x of [-22,22])cube(bot,.14,10,26,glass,x,.65,0);
  for(const z of [-13,13])cube(bot,44,10,.14,glass,0,.65,z);
  for(const z of [-13,13])for(let x=-22;x<=22;x+=4.4)beam(bot,[x,.65,z],[x,10.65,z],.12,cream);
  for(let x=-22;x<=22;x+=4.4){beam(bot,[x,10.65,-13],[x,17,0],.13,cream);beam(bot,[x,17,0],[x,10.65,13],.13,cream);}
  beam(bot,[-22,17,0],[22,17,0],.16,cream);
  const slope=Math.sqrt(13*13+6.35*6.35);
  for(const sign of [-1,1]){const r=emit(bot,new T.PlaneGeometry(44,slope),glass,0,13.825,sign*6.5);r.rotation.x=sign>0?-Math.atan2(13,6.35):Math.atan2(13,6.35);}
  for(let x=-16;x<=16;x+=8)for(const z of [-7,6]){cube(bot,5,.85,4,cream,x,.65,z);tree(bot,x,z,.8);}
  label(bot,'BOTANICA CONSERVATORY',0,9.3,13.2,29,1.7);
  for(const x of [-26,26]){bench(bot,x,12);lamp(bot,x,16);}
  anchors.botanica=new T.Vector3(100,22,-261);

  const commons=group('commons',171,-248);
  block('stone',32,8,22,0,0,commons,0,true,{floors:2,door:false,lit:.85});
  gable(32,22,5,0,10.75,0,commons,0,M.stone,{dormers:true});
  cube(commons,24,.4,8,M.copper,0,5.2,14);
  for(const x of [-10,10])cube(commons,.25,5.2,.25,brass,x,0,17);
  for(const x of [-8,0,8]){emit(commons,new T.CylinderGeometry(1.35,1.35,.12,24),M.wood,x,1.35,14);for(const z of [11.8,16.2])bench(commons,x,z,z<14?Math.PI:0);}
  label(commons,'LIFE & WORK COMMONS',0,7,11.3,27,1.6);
  anchors.commons=new T.Vector3(171,20,-248);
  for(const x of [150,192]){tree(scene,x,-228,.8);lamp(scene,x,-224);}
  // Batch the new static architecture by material. Picking still resolves its parent hall.
  function batch(g){
    g.updateMatrixWorld(true);const inverse=g.matrixWorld.clone().invert(),buckets=new Map(),remove=[];
    g.traverse(o=>{if(o===g||!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent)return;
      let parent=o;while(parent&&parent!==g){if(parent.userData.animated)return;parent=parent.parent;}
      const key=o.material.uuid;let entry=buckets.get(key);if(!entry){entry={material:o.material,geos:[]};buckets.set(key,entry);}
      const geo=o.geometry.clone().applyMatrix4(inverse.clone().multiply(o.matrixWorld));entry.geos.push(geo);remove.push(o);});
    remove.forEach(o=>o.parent.remove(o));
    for(const e of buckets.values()){const mesh=emit(g,mergeGeos(e.geos),e.material);mesh.name='Batched architecture';e.geos.forEach(geo=>geo.dispose());}
  }
  [research,house,link,garden,bot,commons].forEach(batch);

  // Interior is its own scene so walls have genuine depth and the camera remains inside the room.
  const room=new T.Scene();room.background=new T.Color(0x9daea7);
  const walnut=pbr('parquet',1.2,{color:0x8a6745,roughness:.48});
  const navy=mat(0x233f45,.9), paper=mat(0xe8dfc9,.9), leather=mat(0x264c41,.48);
  const floor=pbr('parquet',1.8,{color:0xb59a73,roughness:.42});
  cube(room,11,.2,9,floor,0,-.2,0);
  cube(room,.18,4.8,9,navy,-5.5,0,0);cube(room,.18,4.8,9,navy,5.5,0,0);
  // Open central window in the rear wall. No opaque wall sits behind the glass.
  cube(room,3,4.8,.2,navy,-4,0,-4.5);cube(room,3,4.8,.2,navy,4,0,-4.5);
  cube(room,5,.8,.2,navy,0,0,-4.5);cube(room,5,.55,.2,navy,0,4.25,-4.5);
  cube(room,11,.15,9,paper,0,4.8,0);
  for(const z of [-4.38,4.38])cube(room,10.8,.14,.2,walnut,0,.12,z);
  for(const x of [-5.38,5.38])cube(room,.2,.14,8.8,walnut,x,.12,0);
  for(const x of [-2.5,0,2.5])cube(room,.1,3.5,.14,cream,x,.8,-4.35);
  for(const y of [.8,2.5,4.25])cube(room,5,.09,.14,cream,0,y,-4.35);
  cube(room,5,3.45,.03,glass,0,.8,-4.48);
  cube(room,5.3,.12,.5,walnut,0,.78,-4.25);
  // A small modeled garden visible beyond the study window.
  cube(room,30,.1,24,green,0,-.3,-16);
  cube(room,2,.1,22,M.walk,0,-.18,-16);
  for(const x of [-5,5])for(const z of [-9,-16,-23])tree(room,x,z,.65);
  const backdrop=mat(0xcac6ae,.9);cube(room,12,8,5,backdrop,0,0,-29);
  for(let i=-4;i<=4;i+=2)for(let y=2;y<7;y+=2)cube(room,.9,1.4,.05,warm,i,y,-26.4);
  // Bookshelves with individual covers and gold spine details.
  const bookColors=[0x805044,0x29465e,0x5e6241,0x877144,0x503c52,0xb2a181,0x365a58];
  const bookMats=bookColors.map(c=>mat(c,.85));
  for(const z of [-2.9,-.4,2.1]){
    const shelf=new T.Group();shelf.position.set(-5.04,0,z);shelf.rotation.y=Math.PI/2;room.add(shelf);
    cube(shelf,2.25,4.1,.15,walnut,0,0,-.32);
    for(const x of [-1.12,1.12])cube(shelf,.12,4.1,.65,walnut,x,0,0);
    for(let row=0;row<5;row++){
      const y=.24+row*.77;cube(shelf,2.25,.1,.7,walnut,0,y,0);
      let x=-1.01;while(x<.92){const w=.08+rand()*.12,h=.43+rand()*.2;cube(shelf,w,h,.42,bookMats[(rand()*bookMats.length)|0],x+w/2,y+.1,.03);
        cube(shelf,w*.8,.018,.008,brass,x+w/2,y+h*.77,.244);x+=w+.018;}
    }
    cube(shelf,2.4,.16,.8,walnut,0,4.1,0);
  }
  // Large research desk and a readable research design board.
  cube(room,3.7,.14,1.55,walnut,-.35,.82,-1.7);
  for(const x of [-1.7,1]){cube(room,.7,.8,1.35,walnut,x,0,-1.7);for(const y of [.22,.49,.71]){cube(room,.64,.02,.035,brass,x,y,-.99);cube(room,.15,.035,.05,brass,x,y+.08,-.97);}}
  cube(room,2,.014,.95,leather,-.35,.969,-1.68);
  const page=emit(room,new T.PlaneGeometry(.7,.9),paper,-.35,.99,-1.57);page.rotation.x=-Math.PI/2;
  const note=document.createElement('canvas');note.width=512;note.height=640;const nc=note.getContext('2d');nc.fillStyle='#f5edda';nc.fillRect(0,0,512,640);nc.fillStyle='#263d43';nc.font='32px Georgia';nc.fillText('A QUESTION WORTH ASKING',26,72,460);nc.font='23px Georgia';['What do learners notice?','How does understanding grow?','Observe → Design → Reflect'].forEach((s,i)=>nc.fillText(s,28,155+i*60,455));nc.strokeStyle='#7595a2';nc.lineWidth=2;for(let y=340;y<610;y+=38){nc.beginPath();nc.moveTo(28,y);nc.lineTo(480,y);nc.stroke();}
  const nt=new T.CanvasTexture(note);nt.encoding=T.sRGBEncoding;page.material=new T.MeshStandardMaterial({map:nt,roughness:.9});
  beam(room,[-.65,1.015,-1.2],[-.05,1.015,-1.55],.015,M.iron);
  for(let i=0;i<4;i++)cube(room,.6,.09,.8,bookMats[i],-1.55,.98+i*.1,-1.7);
  const lampG=new T.Group();lampG.position.set(1.04,.98,-2.02);room.add(lampG);
  emit(lampG,new T.CylinderGeometry(.25,.3,.06,32),brass,0,.03,0);beam(lampG,[0,.05,0],[0,.74,0],.035,brass);
  emit(lampG,new T.SphereGeometry(.36,32,16,0,Math.PI*2,0,Math.PI/2),leather,0,.7,0).scale.set(1,.65,.7);
  const lampBulb=emit(lampG,new T.CircleGeometry(.3,32),new T.MeshBasicMaterial({color:0xffe7ad}),0,.7,0);lampBulb.rotation.x=Math.PI/2;
  const deskLight=new T.PointLight(0xffcd88,1.15,6,2);deskLight.position.set(1.04,1.6,-2.02);room.add(deskLight);
  const chair=new T.Group();chair.position.set(-.35,0,-.1);room.add(chair);
  cube(chair,.9,.12,.8,leather,0,.5,0);cube(chair,.9,.9,.13,leather,0,.6,.35);
  for(const x of [-.36,.36])for(const z of [-.3,.3])cube(chair,.055,.5,.055,walnut,x,0,z);
  // Pin board on the right hand wall.
  const board=document.createElement('canvas');board.width=1024;board.height=640;const bc=board.getContext('2d');bc.fillStyle='#e9ddc6';bc.fillRect(0,0,1024,640);bc.fillStyle='#253d44';bc.font='42px Georgia';bc.fillText('MATHEMATICS EDUCATION',55,80);bc.font='26px sans-serif';bc.fillText('QUESTION     EVIDENCE     REFLECTION',55,130);
  const notes=[['RESEARCH QUESTION',75,210],['LESSON DESIGN',560,210],['CLASSROOM EVIDENCE',75,410],['NEXT QUESTION',560,410]];
  bc.strokeStyle='#9e7756';bc.lineWidth=4;bc.beginPath();bc.moveTo(330,285);bc.lineTo(590,285);bc.moveTo(330,485);bc.lineTo(590,485);bc.moveTo(250,325);bc.lineTo(250,425);bc.moveTo(760,325);bc.lineTo(760,425);bc.stroke();
  notes.forEach(([s,x,y],i)=>{bc.fillStyle=['#eee6c6','#cfddcf','#e2c9b9','#cbd7e1'][i];bc.fillRect(x,y,350,130);bc.fillStyle='#31434a';bc.font='23px Georgia';bc.fillText(s,x+22,y+48);bc.font='18px sans-serif';bc.fillText('Observe  →  Connect  →  Develop',x+22,y+90);});
  const bt=new T.CanvasTexture(board);bt.encoding=T.sRGBEncoding;
  cube(room,.08,2.5,4.0,walnut,5.35,1.2,-1.0);
  const boardMesh=emit(room,new T.PlaneGeometry(3.8,2.3),new T.MeshStandardMaterial({map:bt,roughness:.9}),5.29,2.45,-1.0);boardMesh.rotation.y=-Math.PI/2;
  // A framed campus artwork integrates the supplied visual into the actual room.
  const art=new T.TextureLoader().load('assets/campus-20261026/campus.webp');art.encoding=T.sRGBEncoding;
  cube(room,2.2,1.35,.09,brass,3.9,2,-4.32);
  emit(room,new T.PlaneGeometry(2.05,1.18),new T.MeshStandardMaterial({map:art,roughness:.55}),3.9,2.68,-4.25);
  const rug=emit(room,new T.PlaneGeometry(6,4.1),mat(0x885d50,.98),0,.011,.9);rug.rotation.x=-Math.PI/2;
  const hemi=new T.HemisphereLight(0xd8e8f5,0x7b5839,.85);room.add(hemi);
  const key=new T.DirectionalLight(0xffd49b,2.5);key.position.set(-2,7,-7);key.target.position.set(0,0,0);key.castShadow=true;key.shadow.mapSize.set(mobile?1024:2048,mobile?1024:2048);Object.assign(key.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:25});key.shadow.bias=-.0001;key.shadow.normalBias=.025;room.add(key,key.target);
  const fill=new T.PointLight(0xffd9a6,.7,15,2);fill.position.set(0,4.3,1);room.add(fill);
  batch(room);
  room.name='McKay research study';room.userData.interior=true;
  return {room,sculpture,groups:[research,house,link,garden,bot,commons],studyLight:key,
    update(t){sculpture.rotation.y=Math.sin(t*.12)*.12;water.material.roughness=.16+Math.sin(t*.6)*.025;},
    batch};
};
