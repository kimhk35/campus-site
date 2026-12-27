/* Terrain-following college town and planted park edges. Three.js r147. */
(function(root){
'use strict';
const shops=[[-176,304,28,22,3,'THE COLLEGE BOOKSHOP'],[-137,304,28,22,2,'COMMON GROUND CAFE'],[-98,304,28,22,3,'PAPER & INK'],[98,304,28,22,2,'THE MUSIC ROOM'],[137,304,28,22,3,'ATELIER McKAY'],[176,304,28,22,2,'THE BAKERY'],[-154,354,32,22,2,''],[-108,354,30,22,3,''],[108,354,30,22,2,''],[154,354,32,22,2,'']];
const views={surroundings:{p:[-345,210,465],t:[0,12,-45],title:'캠퍼스와 대학가',poster:'overview'},town:{p:[-235,48,245],t:[-128,8,317],title:'정문 앞 대학가',poster:'town'},park:{p:[-460,82,65],t:[-337,5,-84],title:'개울과 숲길',poster:'park'},pavilion:{p:[448,68,-25],t:[355,7,-118],title:'숲속 문화광장',poster:'pavilion'}};
function occupied(x,z,pad=4){
 if(Math.abs(z-254)<18+pad&&Math.abs(x)<316+pad)return true;
 if(Math.abs(Math.abs(x)-306)<16+pad&&z>-432-pad&&z<271+pad)return true;
 if(Math.abs(z+424)<16+pad&&Math.abs(x)<322+pad)return true;
 if(Math.abs(Math.abs(x)-285)<5+pad&&z>-210&&z<240)return true;
 if(shops.some(([cx,cz,w,d])=>Math.abs(x-cx)<w/2+6+pad&&Math.abs(z-cz)<d/2+10+pad))return true;
 if(Math.abs(x)<236&&z>277&&z<376)return true;
 if(x<-320&&x>-400&&z>-360&&z<350)return true;
 if(Math.abs(x-359)<42+pad&&Math.abs(z+117)<41+pad)return true;
 return false;
}
function populate(folk,mobile){const before=folk.length;let seed=1123;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 const routes=[{R:[[-236,230],[-30,230]],n:mobile?4:8},{R:[[30,230],[236,230]],n:mobile?4:8},{R:[[-285,-180],[-285,155]],n:mobile?3:5},{R:[[285,-180],[285,155]],n:mobile?3:5}];
 for(const {R,n} of routes)for(let i=0;i<n;i++)folk.push({act:'walk',R,u:(i+.3+rand()*.3)/n,sp:.9+rand()*.3,dir:i%2?1:-1,off:(i%2?1:-1)*.9,ph:rand()*6});return {added:folk.length-before};
}
function build(A){
 const {T,scene,groundH,mergeGeos,winMats,mobile}=A;const world=new T.Group();world.name='McKay college town and landscape';scene.add(world);
 const groups={},G=name=>{const g=new T.Group();g.name=name;g.userData.surroundings=true;world.add(g);groups[name]=g;return g;};
 const streets=G('College avenue'),town=G('College town'),park=G('Creek park'),north=G('North woodland'),arts=G('Woodland pavilion'),planting=G('Planted edges');
 const mat=(color,r=.85,m=0)=>new T.MeshStandardMaterial({color,roughness:r,metalness:m});
 const C={pave:mat(0xbdb398),road:mat(0x424e50),mark:mat(0xe8dfb9),stone:mat(0xd1c4ab),cream:mat(0xe5d6b7),brick:mat(0xa76d53),sage:mat(0x758879),plaster:mat(0xcbbb9d),roof:mat(0x364b50),copper:mat(0x708c7a,.5,.2),timber:mat(0x90704d),metal:mat(0x223a3b,.65,.25),soil:mat(0x655744),water:mat(0x3b7476,.2,.3),green:mat(0x648154),hedge:mat(0x496a43),flower:mat(0xc49f88),glass:mat(0x7fa7a6,.26,.2)};
 const glow=new T.MeshStandardMaterial({color:0xe2cda6,emissive:0xffd49c,emissiveIntensity:.2,roughness:.5});winMats.push(glow);glow.userData.lamp=true;
 const surfaceY=(x,z)=>groundH(x,z)+.35*Math.max(0,Math.min(1,(Math.hypot(x,z)-410)/20));
 const mesh=(g,geo,m,x=0,y=0,z=0,rot)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(rot)o.rotation.set(...rot);o.castShadow=m!==C.water;o.receiveShadow=true;g.add(o);return o;};
 const box=(g,w,h,d,m,x,y,z)=>mesh(g,new T.BoxGeometry(w,h,d),m,x,y+h/2,z);
 const post=(g,x,y,z,h,r=.14,m=C.metal)=>mesh(g,new T.CylinderGeometry(r,r*1.05,h,10),m,x,y+h/2,z);
 function patch(g,x,z,w,d,m,y=.045){const geo=new T.PlaneGeometry(w,d,Math.max(1,Math.ceil(w/3)),Math.max(1,Math.ceil(d/3)));geo.rotateX(-Math.PI/2);geo.translate(x,0,z);const p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,surfaceY(p.getX(i),p.getZ(i))+y);geo.computeVertexNormals();return mesh(g,geo,m);}
 function path(g,points,width,m,y=.06){const curve=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z))),n=Math.max(24,Math.ceil(curve.getLength()/2)),pos=[],indices=[];
  for(let i=0;i<=n;i++){const p=curve.getPoint(i/n),t=curve.getTangent(i/n);for(const side of [-1,1]){const x=p.x+t.z*width*.5*side,z=p.z-t.x*width*.5*side;pos.push(x,surfaceY(x,z)+y,z);}if(i<n){const a=i*2;indices.push(a,a+2,a+1,a+1,a+2,a+3);}}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(indices);geo.computeVertexNormals();geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));return mesh(g,geo,m);
 }
 function sign(g,text,x,y,z,w){if(!text)return;const c=document.createElement('canvas');c.width=1024;c.height=128;const k=c.getContext('2d');k.fillStyle='#233e40';k.fillRect(0,0,1024,128);k.fillStyle='#eee2ba';k.font='600 46px Georgia';k.textAlign='center';k.textBaseline='middle';k.fillText(text,512,64,980);const tex=new T.CanvasTexture(c);tex.encoding=T.sRGBEncoding;mesh(g,new T.PlaneGeometry(w,w/8),new T.MeshStandardMaterial({map:tex,roughness:.8}),x,y,z);}
 function bench(g,x,z,angle=0){const b=new T.Group();b.position.set(x,groundH(x,z),z);b.rotation.y=angle;g.add(b);for(let j=0;j<4;j++)box(b,3.4,.1,.18,C.timber,0,.5,-.3+j*.2);for(let j=0;j<3;j++)box(b,3.4,.15,.1,C.timber,0,.85+j*.17,-.45);for(const s of [-1,1]){box(b,.14,.54,.9,C.metal,s*1.4,0,0);box(b,.1,.9,.12,C.metal,s*1.4,.5,-.45);}}
 function lamp(g,x,z,h=6){const y=groundH(x,z);post(g,x,y,z,h,.12);box(g,.85,.7,.85,glow,x,y+h-.3,z);mesh(g,new T.ConeGeometry(.7,.5,4),C.roof,x,y+h+.6,z,[0,Math.PI/4,0]);}
 // Roads follow the terrain and leave a clear central approach through the gate.
 patch(streets,0,254,628,28,C.pave);patch(streets,0,254,628,16,C.road,.075);
 for(const x of [-306,306]){patch(streets,x,-80,28,668,C.pave);patch(streets,x,-80,16,668,C.road,.075);patch(streets,x>0?285:-285,-10,4.8,444,C.pave,.07);}
 patch(streets,0,-424,640,28,C.pave);patch(streets,0,-424,640,16,C.road,.075);
 patch(streets,0,217,15,78,C.pave);patch(streets,0,230,506,6,C.pave,.07);
 for(let x=-296;x<=296;x+=15)if(Math.abs(x)>16)patch(streets,x,254,7,.22,C.mark,.093);
 for(let z=-414;z<242;z+=15)for(const x of [-306,306])patch(streets,x,z,.22,7,C.mark,.093);
 for(let x=-300;x<=300;x+=15)patch(streets,x,-424,7,.22,C.mark,.093);
 for(let z=247;z<262;z+=2.4)patch(streets,0,z,10,1.25,C.mark,.1);
 for(let x=-266;x<=266;x+=38){if(Math.abs(x)>24){lamp(streets,x,220);lamp(streets,x,275);}}
 for(const x of [-285,285])for(let z=-380;z<170;z+=48)lamp(streets,x+(x<0?6:-6),z,5.3);
 // A low-rise town keeps the clock tower as the main skyline landmark.
 shops.forEach(([x,z,w,d,floors,label],i)=>{const g=new T.Group();g.name=label||'College neighbourhood house';g.userData.townBuilding=true;g.position.set(x,groundH(x,z),z);g.rotation.y=Math.PI;town.add(g);const h=floors*4.1,wall=[C.cream,C.brick,C.sage,C.plaster][i%4];
  patch(town,x,z,w+5,d+12,C.pave,.05);box(g,w+1,.6,d+1,C.stone,0,0,0);box(g,w,h,d,wall,0,.6,0);box(g,w+1,.4,d+1,C.cream,0,h+.6,0);
  const roofShape=new T.Shape();roofShape.moveTo(-w/2,0);roofShape.lineTo(w/2,0);roofShape.lineTo(0,4.2);roofShape.closePath();const geo=new T.ExtrudeGeometry(roofShape,{depth:d+1,bevelEnabled:false});geo.translate(0,0,-(d+1)/2);mesh(g,geo,i%3===0?C.copper:C.roof,0,h+1,0);
  for(let f=0;f<floors;f++)for(let xx=-w/2+3;xx<w/2;xx+=4.4)for(const side of [-1,1]){box(g,2.6,2.7,.2,C.cream,xx,1.6+f*4.1,side*(d/2+.12));box(g,2.2,2.3,.23,f===0?C.glass:glow,xx,1.8+f*4.1,side*(d/2+.25));box(g,.07,2.3,.3,C.metal,xx,1.8+f*4.1,side*(d/2+.3));}
  for(const side of [-1,1])for(let zz=-d/2+3;zz<d/2;zz+=4.5)for(let f=0;f<floors;f++)box(g,.22,2.2,1.7,glow,side*(w/2+.15),1.8+f*4.1,zz);
  if(label){box(g,w-2,.25,4,i%2?C.sage:C.brick,0,4.5,d/2+1.5);for(const xx of [-w/2+2,w/2-2])post(g,xx,0,d/2+3.1,4.5,.1);sign(g,label,0,5.8,d/2+.3,w-3);box(g,3.5,3.5,.26,C.metal,0,.6,d/2+.2);}
  box(g,1.8,3,1.8,C.brick,w*.28,h+2,-d*.2);
 });
 // Low garden walls and clipped hedges give the street a lived-in edge.
 for(const x of [-194,-116,-78,78,116,194]){const z=279,y=groundH(x,z);box(town,6,.48,2,C.stone,x,y,z);box(town,5.5,1.1,1.55,C.hedge,x,y+.48,z);}
 for(const x of [-183,-79,79,183]){const z=341,y=groundH(x,z);box(town,14,.4,2.6,C.stone,x,y,z);box(town,13,1.3,2.1,C.hedge,x,y+.4,z);bench(town,x,z+4,Math.PI);}
 for(const x of [-197,-69,69,197])patch(town,x,319,5,105,C.pave,.06);patch(town,0,328,419,5,C.pave,.06);
 // Cafe tables and a welcoming tree-lined square between shops.
 for(const side of [-1,1])for(let i=0;i<4;i++){const x=side*(80+i*30),z=282,y=groundH(x,z);post(town,x,y,z,1.1,.12);mesh(town,new T.CylinderGeometry(1.4,1.4,.13,20),C.timber,x,y+1.1,z);post(town,x,y,z,3.5,.065);mesh(town,new T.ConeGeometry(2.6,.65,16),i%2?C.sage:C.cream,x,y+3.5,z);for(const dx of [-1.9,1.9])box(town,.8,.6,.8,C.timber,x+dx,y,z);}
 // Sheltered bus stop with a stationary campus shuttle in its own lane.
 {const x=72,z=226,y=groundH(x,z);box(streets,15,.18,5,C.stone,x,y,z);for(const dx of [-6.5,6.5])post(streets,x+dx,y,z,4,.12);box(streets,15,.25,5,C.copper,x,y+4,z);box(streets,14,3.5,.12,C.glass,x,y+.25,z-2);bench(streets,x,z);sign(streets,'McKAY CAMPUS',x,y+3.5,z+.3,10);}
 {const b=new T.Group();b.name='Campus shuttle at the stop';b.position.set(82,groundH(82,249),249);streets.add(b);box(b,17,2.8,4,C.cream,0,.8,0);box(b,17,1,4.05,C.sage,0,.85,0);box(b,16.6,.5,3.9,C.roof,0,3.6,0);for(const z of [-2.04,2.04])for(let x=-6.5;x<7;x+=2.4)box(b,2,1.25,.08,C.glass,x,2.15,z);for(const x of [-5.3,5.3])for(const z of [-2.08,2.08])mesh(b,new T.CylinderGeometry(.85,.85,.35,20),C.metal,x,.85,z,[Math.PI/2,0,0]);box(b,.1,1.6,3.4,C.glass,8.54,1.9,0);}
 // Creek with a continuous footpath and two timber footbridges.
 const creek=[[-361,-350],[-346,-245],[-367,-110],[-348,40],[-370,205],[-350,330]];
 path(park,creek,17,C.stone,.025);path(park,creek,11,C.soil,.04);path(park,creek,8,C.water,.07);path(park,creek.map(([x,z])=>[x+19,z]),4,C.pave,.08);
 for(const z of [-88,133]){const x=z<0?-364:-360,y=groundH(x,z)+.25;box(park,36,.35,5,C.timber,x,y,z);for(let xx=x-17;xx<x+18;xx+=3)for(const zz of [z-2.25,z+2.25])post(park,xx,y+.35,zz,1.3,.09,C.timber);for(const zz of [z-2.25,z+2.25])box(park,36,.14,.14,C.timber,x,y+1.5,zz);}
 path(park,[[-250,-88],[-285,-88],[-330,-88],[-381,-88]],5,C.pave,.09);
 for(const [x,z]of [[-332,-200],[-337,-130],[-326,-20],[-331,80],[-347,235]]){bench(park,x,z,Math.PI/2);lamp(park,x+3,z+6,3.4);}
 // A copper-roofed arts pavilion and terraced event lawn.
 {const x=359,z=-118,y=groundH(x,z);patch(arts,x,z,70,66,C.pave,.05);const g=new T.Group();g.name='Woodland arts pavilion';g.userData.townBuilding=true;g.position.set(x,y,z);arts.add(g);
  box(g,42,.7,24,C.stone,0,0,0);box(g,38,7,20,C.glass,0,.7,0);for(let xx=-20;xx<=20;xx+=5)for(const zz of [-11,11])post(g,xx,.7,zz,8,.22,C.timber);
  const roof=new T.BufferGeometry();roof.setAttribute('position',new T.Float32BufferAttribute([-24,8,-15,24,8,-15,0,15,-15,-24,8,15,0,15,15,24,8,15,-24,8,-15,0,15,-15,0,15,15,-24,8,-15,0,15,15,-24,8,15,0,15,-15,24,8,-15,24,8,15,0,15,-15,24,8,15,0,15,15],3));roof.computeVertexNormals();mesh(g,roof,C.copper);sign(g,'WOODLAND ARTS',0,6.7,11.2,28);
  box(g,8,2,18,C.glass,0,14,-1);box(g,9,.3,19,C.copper,0,16,-1);
  for(let xx=-17;xx<=17;xx+=1.5){box(g,.18,6.5,.3,C.timber,xx,1,10.3);}
  for(const xx of [-28,28]){box(g,3,.6,28,C.stone,xx,0,-1);box(g,2.4,1.5,27,C.hedge,xx,.6,-1);}
  for(let i=0;i<4;i++)box(g,43+i*3,.3,2,C.stone,0,.3*(3-i),15+i*2);for(const xx of [-25,25])bench(arts,x+xx,z+22);
  path(arts,[[250,-118],[306,-118],[334,-118]],5,C.pave,.09);for(let xx=299;xx<314;xx+=2.4)patch(arts,xx,-118,1.3,8,C.mark,.11);
 }
 // A lattice garden on the east and a quiet overlook beside the creek.
 for(const [x,z,g]of [[358,65,arts],[-337,150,park]]){const y=groundH(x,z);patch(g,x,z,18,16,C.pave,.06);for(const dx of [-7,7])for(const dz of [-5,5])post(g,x+dx,y,z+dz,4,.2,C.timber);for(let dx=-7;dx<=7;dx+=1.4)box(g,.18,.25,13,C.timber,x+dx,y+4,z);for(const dz of [-5,5])box(g,17,.3,.2,C.timber,x,y+3.8,z+dz);bench(g,x,z+3);}
 // Near-campus planting has volume. All canopies share two draw calls.
 let seed=94251;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);const treePoints=[];
 const addTree=(x,z,size=8,kind=0)=>treePoints.push({x,z,size,kind,phase:rand()});
 for(const z of [190,211])for(let x=-238;x<=238;x+=15)if(Math.abs(x)>27)addTree(x+(rand()-.5)*3,z+(rand()-.5)*3,7+rand()*4,x%3===0?1:0);
 for(const x of [-269,269])for(let z=-381;z<162;z+=17){if(Math.abs(z+118)<19||Math.abs(z+88)<15)continue;addTree(x+(rand()-.5)*4,z+(rand()-.5)*5,8+rand()*5);}
 for(let x=-248;x<=248;x+=13)for(const z of [-390,-407])addTree(x+(rand()-.5)*5,z+(rand()-.5)*4,9+rand()*5,1);
 for(const x of [-217,-57,57,217])for(const z of [287,323,365])addTree(x,z,7+rand()*3);
 for(let i=0;i<(mobile?75:135);i++){const side=i%2?-1:1,x=side*(334+rand()*100),z=-360+rand()*700;if(side<0&&Math.abs(x+360)<33)continue;if(side>0&&Math.hypot(x-359,z+118)<56)continue;if(side>0&&Math.hypot(x-358,z-65)<22)continue;addTree(x,z,8+rand()*11,i%3?0:1);}
 const trunks=new T.InstancedMesh(new T.CylinderGeometry(.2,.4,1,7),C.timber,treePoints.length),crowns=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),mat(0xffffff),treePoints.length*5);trunks.name='Planted tree trunks';crowns.name='Planted tree crowns';trunks.castShadow=crowns.castShadow=true;trunks.receiveShadow=crowns.receiveShadow=true;const dummy=new T.Object3D(),col=new T.Color(),colors=[0x667c4a,0x849160,0x9c9b5f,0xc3a065,0x58734c];
 for(let i=0;i<treePoints.length;i++){const p=treePoints[i],y=groundH(p.x,p.z);dummy.position.set(p.x,y+p.size*.3,p.z);dummy.rotation.set(0,0,0);dummy.scale.set(1,p.size*.6,1);dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix);
  for(let k=0;k<5;k++){const angle=k*2.4+p.phase*6,r=k?2.1:0;dummy.position.set(p.x+Math.cos(angle)*r,y+p.size*(k?.65:.85),p.z+Math.sin(angle)*r);dummy.rotation.set(p.phase,k,p.phase);dummy.scale.set(p.size*.26,p.size*(p.kind?.35:.25),p.size*.25);dummy.updateMatrix();crowns.setMatrixAt(i*5+k,dummy.matrix);col.setHex(colors[(i+k)%colors.length]);crowns.setColorAt(i*5+k,col);}}
 planting.add(trunks,crowns);
 // Curved flower islands anchor the open forecourt instead of filling it with props.
 const flowerPoints=[];for(const [x,z,rx,rz]of [[-45,204,12,5],[45,204,12,5],[-232,-390,11,6],[232,-390,11,6],[357,95,19,7]]){const geo=new T.CircleGeometry(1,40);geo.rotateX(-Math.PI/2);geo.scale(rx,1,rz);const pp=geo.attributes.position;for(let i=0;i<pp.count;i++){const xx=pp.getX(i)+x,zz=pp.getZ(i)+z;pp.setXYZ(i,xx,groundH(xx,zz)+.08,zz);}mesh(planting,geo,C.soil);for(let i=0;i<(mobile?35:70);i++){const a=rand()*Math.PI*2,r=Math.sqrt(rand())*.93;flowerPoints.push([x+Math.cos(a)*rx*r,z+Math.sin(a)*rz*r]);}}
 const flowers=new T.InstancedMesh(new T.IcosahedronGeometry(.35,0),mat(0xffffff),flowerPoints.length);flowers.name='Flower borders';for(let i=0;i<flowerPoints.length;i++){const [x,z]=flowerPoints[i];dummy.position.set(x,groundH(x,z)+.28,z);dummy.rotation.set(0,rand()*6,0);dummy.scale.set(1,.7,1);dummy.updateMatrix();flowers.setMatrixAt(i,dummy.matrix);col.setHex([0xdcb88c,0xc89b92,0xa4b5a0,0xe2d5b0][i%4]);flowers.setColorAt(i,col);}planting.add(flowers);
 // Merge static surfaces without destroying canopy instances or material signs.
 world.updateMatrixWorld(true);for(const g of Object.values(groups)){const inverse=g.matrixWorld.clone().invert(),buckets=new Map(),remove=[];g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))return;let b=buckets.get(o.material);if(!b){b=[];buckets.set(o.material,b);}b.push(o.geometry.clone().applyMatrix4(inverse.clone().multiply(o.matrixWorld)));remove.push(o);});for(const o of remove){o.parent.remove(o);o.geometry.dispose();}for(const [material,geos]of buckets){const o=new T.Mesh(mergeGeos(geos),material);o.castShadow=material!==C.water;o.receiveShadow=true;g.add(o);geos.forEach(p=>p.dispose());}}
 const stats={townBuildings:shops.length,artsPavilions:1,pergolas:2,bridges:2,plantedTrees:treePoints.length,flowers:flowerPoints.length};world.userData.stats=stats;scene.userData.surroundings=stats;
 return {group:world,stats,treePoints,setQuality(k){flowers.visible=k!=='eco';},setSeason(k){const palette=k===3?[0x9ba596,0xc5cbc3]:k===2?colors:k===1?[0x507844,0x668651,0x7b925b]:[0x739b5d,0x94ab6f,0xb0b789];for(let i=0;i<crowns.count;i++){col.setHex(palette[i%palette.length]);crowns.setColorAt(i,col);}crowns.instanceColor.needsUpdate=true;flowers.visible=k!==3;}};
}
root.McKaySurroundings={build,populate,occupied,shops,views};
})(typeof window!=='undefined'?window:globalThis);
