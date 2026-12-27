/* A connected northern quad. All buildings are real Three.js geometry. */
(function(root){
'use strict';
function build(A){
 const {T,scene,M,group,anchors,walkLine,winMats}=A,D=root.McKayDistrictData;
 const material=(color,roughness=.78,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const limestone=material(0xd8c7a4),ivory=material(0xf0e5cd),brick=material(0x985c48),slate=material(0x344c51),wood=material(0x94734d),green=material(0x496b45),gold=material(0xbb9656,.34,.65),iron=material(0x263c40),pave=material(0xc1b49c),ink=material(0x193a44);
 const glass=new T.MeshStandardMaterial({color:0x77a5a9,roughness:.2,metalness:.18,transparent:true,opacity:.48,depthWrite:false,side:T.DoubleSide});
 const windowMat=new T.MeshStandardMaterial({color:0x89a9a7,emissive:0xffcd86,emissiveIntensity:.18,roughness:.3,metalness:.12});windowMat.userData.lamp=true;winMats.push(windowMat);
 const lit=new T.MeshStandardMaterial({color:0xffe7bb,emissive:0xffc878,emissiveIntensity:.4,roughness:.45});lit.userData.lamp=true;winMats.push(lit);
 const mesh=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=!m.transparent;o.receiveShadow=true;g.add(o);return o;};
 const cube=(g,w,h,d,m,x=0,y=0,z=0)=>mesh(g,new T.BoxGeometry(w,h,d),m,x,y+h/2,z);
 const post=(g,x,z,h,r=.18,m=ivory,y=0)=>mesh(g,new T.CylinderGeometry(r,r*1.12,h,12),m,x,y+h/2,z);
 function sign(g,text,x,y,z,w=30){const c=document.createElement('canvas');c.width=1536;c.height=160;const ctx=c.getContext('2d');ctx.fillStyle='#1d3540';ctx.fillRect(0,0,c.width,c.height);ctx.strokeStyle='#c6a469';ctx.lineWidth=4;ctx.strokeRect(8,8,c.width-16,c.height-16);ctx.fillStyle='#f7e7c5';ctx.font='600 64px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,c.width/2,84,1450);const tex=new T.CanvasTexture(c);tex.encoding=T.sRGBEncoding;return mesh(g,new T.PlaneGeometry(w,w/9.6),new T.MeshStandardMaterial({map:tex,roughness:.7}),x,y,z);}
 function wing(g,x,z,w,d,floors,m){const h=floors*4.6;cube(g,w+1,.7,d+1,limestone,x,0,z);cube(g,w,h,d,m,x,.7,z);cube(g,w+1.2,.5,d+1.2,ivory,x,h+.7,z);cube(g,w+.4,.4,d+.4,slate,x,h+1.2,z);
  for(let f=0;f<floors;f++){const y=2.1+f*4.6;for(const side of [-1,1])for(let xx=-w/2+2.8;xx<w/2-1;xx+=4.2){cube(g,2.1,2.6,.22,ivory,x+xx,y-.12,z+side*(d/2+.1));cube(g,1.75,2.3,.25,windowMat,x+xx,y,z+side*(d/2+.23));cube(g,.06,2.35,.3,iron,x+xx,y,z+side*(d/2+.3));}
   for(const side of [-1,1])for(let zz=-d/2+2.8;zz<d/2-1;zz+=4.2){cube(g,.22,2.6,2.1,ivory,x+side*(w/2+.1),y-.12,z+zz);cube(g,.25,2.3,1.75,windowMat,x+side*(w/2+.23),y,z+zz);}
   if(f)cube(g,w+.3,.18,d+.3,ivory,x,.7+f*4.6,z);
  }return h+1.6;
 }
 function bench(g,x,z,ry=0){const b=new T.Group();b.position.set(x,0,z);b.rotation.y=ry;g.add(b);for(let i=0;i<4;i++)cube(b,3.2,.1,.18,wood,0,.5,-.3+i*.2);for(let i=0;i<3;i++)cube(b,3.2,.16,.12,wood,0,.78+i*.18,-.4);for(const s of [-1,1]){cube(b,.16,.52,.9,iron,s*1.3,0,0);cube(b,.1,.95,.1,iron,s*1.3,.4,-.42);}return b;}
 function lamp(g,x,z){post(g,x,z,4.4,.1,iron);cube(g,.65,.8,.65,lit,x,4.2,z);mesh(g,new T.ConeGeometry(.6,.35,4),iron,x,5.15,z).rotation.y=Math.PI/4;}
 function tree(g,x,z,h=6){post(g,x,z,h*.62,.25,wood);const crown=mesh(g,new T.SphereGeometry(h*.38,14,10),green,x,h*.85,z);crown.scale.set(1,1.15,1);}
 function steps(g,w,z,n=4){for(let i=0;i<n;i++)cube(g,w+i*.8,.2*(n-i),1.05,pave,0,0,z+i*.9);}
 function table(g,x,z,shade){post(g,x,z,1.0,.13,iron);mesh(g,new T.CylinderGeometry(1.25,1.25,.13,24),wood,x,1.05,z);for(const dx of [-1.7,1.7]){cube(g,.75,.12,.75,wood,x+dx,.5,z);for(const sx of [-.27,.27])post(g,x+dx+sx,z,.5,.04,iron);}if(shade){post(g,x,z,3.6,.07,iron);mesh(g,new T.ConeGeometry(2.4,.72,12),material(shade),x,3.6,z);}}
 const grounds=new T.Group();grounds.name='Student district promenade';scene.add(grounds);
 walkLine(0,-291,0,-314,7,M.walk);walkLine(-215,-314,217,-314,6,M.walk);
 cube(grounds,440,.12,18,pave,0,-.13,-314);
 for(const p of D.places){walkLine(p.x,-314,p.x,p.z+p.d/2+1,4.8,M.walk);for(const sx of [-1,1]){tree(grounds,p.x+sx*(p.w/2+4),-323,5.3);lamp(grounds,p.x+sx*12,-308);}}
 for(let x=-200;x<=200;x+=40){bench(grounds,x,-306,Math.PI);tree(grounds,x,-298,5.0);}
 const groups=[];
 for(const p of D.places){
  const g=group(p.id,p.x,p.z);g.name=p.ko;g.userData.district=true;groups.push(g);anchors[p.id]=new T.Vector3(p.x,p.id==='mathesis'?32:24,p.z);
  cube(g,p.w+8,.13,p.d+16,pave,0,-.12,3);
  if(p.id==='mathesis'){
   wing(g,-23,0,16,32,3,limestone);wing(g,23,0,16,32,3,limestone);
   mesh(g,new T.CylinderGeometry(12.8,12.8,16.5,48),limestone,0,8.95,0);
   for(const y of [1,6.0,11.0,17.2])mesh(g,new T.CylinderGeometry(13.25,13.25,.32,48),ivory,0,y,0);
   for(let i=0;i<24;i++){const a=i/24*Math.PI*2;const w=cube(g,1.2,9.2,.34,windowMat,Math.sin(a)*12.85,5.3,Math.cos(a)*12.85);w.rotation.y=a;}
   const dome=mesh(g,new T.SphereGeometry(12.9,40,20,0,Math.PI*2,0,Math.PI/2),glass,0,17.5,0);dome.scale.y=.65;
   for(let i=0;i<8;i++){const r=mesh(g,new T.TorusGeometry(12.95,.085,6,48,Math.PI),gold,0,17.5,0);r.scale.y=.65;r.rotation.y=i*Math.PI/8;}
   mesh(g,new T.SphereGeometry(.9,16,10),gold,0,26.5,0);
   cube(g,26,.75,9,limestone,0,0,17);for(const x of [-10,-6,-2,2,6,10]){post(g,x,19.3,8.6,.42,ivory,.75);cube(g,.95,.28,.95,ivory,x,9.1,19.3);}
   cube(g,27,.65,9.8,ivory,0,9.4,17);sign(g,'MVSEVM MATHESIS',0,12.5,13.4,23);
   cube(g,4.8,5,.35,ink,0,.8,13.1);cube(g,.1,5,.4,gold,0,.8,13.4);steps(g,25,21.7);
   // A mathematical sculpture identifies the museum from the promenade.
   const art=new T.Group();art.position.set(23,3.4,24);g.add(art);mesh(art,new T.CylinderGeometry(2.6,3,.7,24),limestone,0,-2.9,0);
   for(let i=0;i<3;i++){const r=mesh(art,new T.TorusGeometry(2.3,.12,8,48),gold);r.rotation.set(i*.9,i*.7,.5);}
   bench(g,-22,22);bench(g,10,25);
  }else if(p.id==='student'){
   wing(g,-18,0,16,27,3,brick);wing(g,18,0,16,27,3,brick);
   cube(g,20,13,25,glass,0,.7,0);cube(g,20,.6,25,slate,0,13.8,0);
   for(const x of [-10,-5,0,5,10])cube(g,.22,13.4,.3,ivory,x,.7,12.7);
   for(const y of [5.2,9.8,14])cube(g,20,.2,.3,ivory,0,y,12.7);
   cube(g,30,.35,8,wood,0,5.8,17);for(const x of [-13,13])post(g,x,20,5.8,.18,iron);
   sign(g,'STUDENT UNION',0,11.5,13,17);cube(g,4,4.8,.25,ink,0,.7,12.9);steps(g,20,18,3);
   for(const x of [-15,-7,7,15])table(g,x,23,x<0?0xd4ba83:0x75918a);
   for(const x of [-21,21])bench(g,x,18,x>0?-Math.PI/2:Math.PI/2);
  }else if(p.id==='library'){
   wing(g,-24,0,12,32,4,limestone);wing(g,24,0,12,32,4,limestone);
   cube(g,36,.7,34,ivory,0,0,0);cube(g,36,17.2,30,ink,0,.7,-.5);
   cube(g,35.5,15.3,.2,windowMat,0,2.0,14.8);cube(g,36,.55,34,ivory,0,18,0);
   for(let x=-16;x<=16;x+=4)cube(g,.5,17.5,1.3,wood,x,.7,15.4);
   for(const y of [5.8,10.5,15.2])cube(g,36,.22,1.5,ivory,0,y,15.5);
   cube(g,10,5.1,.3,glass,0,.7,16.2);sign(g,'CENTRAL LIBRARY',0,20.3,16.2,29);
   const roof=mesh(g,new T.CylinderGeometry(8,8,32,28,1,true,0,Math.PI),glass,0,18.5,0);roof.rotation.z=Math.PI/2;roof.scale.y=.5;
   cube(g,20,.4,7,slate,0,5.4,18);steps(g,21,20,4);for(const x of [-22,22])bench(g,x,22);
  }else if(p.id==='residence'){
   wing(g,-15,0,18,29,4,brick);wing(g,15,0,18,29,4,brick);
   cube(g,12,8,21,glass,0,.7,-3);cube(g,13,.5,22,slate,0,8.7,-3);
   cube(g,14,.4,7,wood,0,4.8,10);sign(g,'RESIDENTIAL COLLEGE',0,7.1,7.8,12);
   for(const x of [-15,15]){const roof=mesh(g,new T.ConeGeometry(14.5,5,4),slate,x,21.7,0);roof.rotation.y=Math.PI/4;roof.scale.z=1.18;}
   cube(g,5,3.8,.3,ink,0,.7,7.7);for(const x of [-7,7]){tree(g,x,19,5);bench(g,x,23);}
  }else{
   wing(g,-12,0,18,26,2,ivory);wing(g,12,0,18,26,2,ivory);
   cube(g,8,8,23,glass,0,.7,0);cube(g,45,.6,29,wood,0,10.2,0);
   cube(g,23,.35,9,wood,0,4.8,17);for(const x of [-10,10])post(g,x,20,4.8,.19,wood);
   sign(g,'STUDENT WELLBEING',0,7.9,13.5,26);cube(g,4,4,.2,ink,0,.7,12);
   for(const x of [-14,14]){cube(g,7,.5,6,limestone,x,.1,22);cube(g,6.5,.4,5.5,green,x,.6,22);bench(g,x,27);}
  }
 }
 return {groups,grounds};
}
function populate(folk,mobile){
 let seed=1102;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296),before=folk.length;
 const routes=[{R:[[-207,-314],[208,-314]],n:mobile?9:20},...root.McKayDistrictData.places.map(p=>({R:[[p.x,-315],[p.x,p.z+p.d/2+7]],n:mobile?1:3}))];
 for(const {R,n} of routes)for(let i=0;i<n;i++)folk.push({act:'walk',R,u:(i+.25+rand()*.5)/n,sp:.95+rand()*.35,dir:i%2?1:-1,off:(i%2?1:-1)*1.15,ph:rand()*6});
 for(const [x,z] of [[-103,-326],[-4,-327],[104,-326]])for(let j=0;j<(mobile?2:3);j++){const a=j/(mobile?2:3)*Math.PI*2;folk.push({act:'talk',x:x+Math.cos(a)*1.1,z:z+Math.sin(a)*1.1,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),ph:rand()*6,lead:j===0});}
 return {added:folk.length-before};
}
root.McKayStudentDistrict={build,populate};
})(typeof window!=='undefined'?window:globalThis);
