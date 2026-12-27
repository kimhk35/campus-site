(() => {
 'use strict';
 const $ = selector => document.querySelector(selector);
 const body = document.body;
 const paths = {
   camera:'M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
   map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
   cube:'M12 2 2 7.5v9L12 22l10-5.5v-9ZM2 7.5l10 5.4 10-5.4M12 13v9M7 5l10 5.5',
   grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
   search:'M16.6 16.6 22 22M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
   tools:'M3 6h5m4 0h9M3 18h9m4 0h5M8 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m4 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
   sound:'M9 17V5l11-2v12M9 9l11-2M9 17a3.2 2.9 0 1 1-6.4 0 3.2 2.9 0 1 1 6.4 0M20 15a3.2 2.9 0 1 1-6.4 0 3.2 2.9 0 1 1 6.4 0',
   menu:'M3 6h18M3 12h18M3 18h18', close:'m5 5 14 14M19 5 5 19', play:'M6 4l13 8-13 8z'
 };
 const icon = name => '<svg class="cf-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[name]+'"/></svg>';
 function button(label, symbol, target){
   const b=document.createElement('button');
   b.type='button'; b.innerHTML=icon(symbol)+'<span>'+label+'</span>';
   if(target){ b.setAttribute('aria-controls',target); b.setAttribute('aria-expanded','false'); }
   return b;
 }
 function searchEntry(){
   const search=$('.campus-find-launch');
   if(!search) return;
   search.setAttribute('aria-label','캠퍼스 검색');
   search.innerHTML=icon('search')+'<span>검색</span>';
   return search;
 }
 const portrait=id=>'/tour-3d/portraits/'+id+'.webp';
 function detail(){
   for(const row of document.querySelectorAll('#gGrid .card[data-campus-id]')){
     const id=row.dataset.campusId;
     const photo=document.createElement('img');photo.className='architecture';photo.alt='';
     photo.decoding='async';photo.loading='lazy';photo.width=780;photo.height=480;photo.src=portrait(id);row.prepend(photo);
     const go=row.querySelector('.go');go.textContent='이 공간으로 이동 →';
     go.onclick=()=>window.McKayVisit.direction(id);
   }
 }
 const journey=window.McKayJourney, globe=window.__campus;
 const placeIds=journey.places.map(p=>p.id);
 let focusId=journey.current||'main',light=0,season=1;
 const poses={"main":[-6,10],"explore":[27,15],"design":[17,23],"learn":[-15,22],"reflect":[-15,22],"research":[-15,34],"study":[27,15],"garden":[-18,29],"botanica":[-18,29],"commons":[17,23],"science":[17,23],"music":[-18,29],"museum":[27,15],"engineering":[-15,22],"intl":[11,19],"mathesis":[11,19],"student":[11,19],"library":[16,13],"residence":[16,13],"wellbeing":[11,19]};
 let overview=false,hitTable=null,tapStart;
 let angle=22,pitch=19,zoom=1,worker,model,ctx,painting=false,dirty=false,active=false,frame=0;
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 function chooseLight(level){
   light=level;body.dataset.sun=String(level);
   if(globe)globe.selectTime(level);
   document.querySelectorAll('[data-tod]').forEach(k=>k.setAttribute('aria-pressed',String(k.dataset.tod==level)));
   landscape();draw();
 }
 function recenter(){
   overview=false;[angle,pitch]=poses[focusId];zoom=1;draw();
   body.classList.remove('aerial');
   if($('#airView'))$('#airView').setAttribute('aria-pressed','false');
 }
 function draw(){
   if(!worker||!model||!model.clientWidth||body.classList.contains("on-plaza"))return;
   if(painting){dirty=true;return}
   const box=model.getBoundingClientRect(),scale=Math.min(active?.89:1.75,(active?656:1770)/Math.max(box.width,box.height));
   painting=true;
   worker.postMessage({width:Math.round(box.width*scale),height:Math.round(box.height*scale),frame:++frame,overview,focus:focusId,angle,elevation:pitch,zoom,fast:active,night:light===2,sunset:light===1,season});
 }
 function landscape(){
   const sky=$('#skyscape');if(!sky)return;
   const w=sky.width=Math.min(innerWidth*1.35,2400)|0,h=sky.height=Math.min(innerHeight*1.35,1700)|0,g=sky.getContext('2d');
   let seed=5041;
   const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   const pal=[['#437eb5','#93c6e1','#ffefd3','#768d90','#516f75','#284653','#102538'],['#233358','#69769a','#fbb481','#ad7775','#775d73','#343a56','#131e33'],['#08142c','#182a55','#405c86','#3e5070','#2b4160','#172841','#081729']][light];
   const grad=g.createLinearGradient(0,0,0,h);
   [0,.28,.56,.63,.70,.81,1].forEach((p,i)=>grad.addColorStop(p,pal[i]));g.fillStyle=grad;g.fillRect(0,0,w,h);
   const tall=w/h<1.06;
   const x=w*(tall?.83:.866),y=h*(tall?.21:.275),r=Math.min(w,h)*(light===2?.044:.055);
   const halo=g.createRadialGradient(x,y,0,x,y,8*r);
   halo.addColorStop(0,light===2?'#b0d9ff82':'#ffffd9dc');halo.addColorStop(.21,light===2?'#6682aa50':'#ffc57784');halo.addColorStop(1,'#ffc88700');
   g.fillStyle=halo;g.fillRect(0,0,w,h);
   if(light>0){
    for(let i=0;i<(light===2?360:85);i++){
     const sx=rand()*w,sy=rand()*h*.58,rad=rand()**5*1.6+.34;
     g.beginPath();g.arc(sx,sy,rad,0,7);g.fillStyle='rgba(252,246,218,'+(.18+rand()*.66)*Math.max(.04,1-sy/(h*(light===2?.74:.48)))+')';g.fill();
    }
   }
   g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=light===2?'#e4eaff':'#fff1c3';g.fill();
   for(let n=0;n<3;n++){
    const base=h*((tall?.41:.47)+.065*n);
    g.fillStyle=pal[n+3];g.beginPath();g.moveTo(0,h);
    for(let i=0;i<=w;i+=2){
     const a=i/w;
     let b=base+h*(.037*Math.cos(12*a+n*2)+.014*Math.cos(a*49+n*13)+.009*Math.cos(a*102+n)+.006*Math.sin(a*201+n));
     const tree=(n+1)*1.75*(rand()+rand());g.lineTo(i,b-tree);
    }
    g.lineTo(w,h);g.fill();
   }
   const bank=h*(tall?.58:.68);
   const water=g.createLinearGradient(0,bank,0,h);water.addColorStop(0,pal[4]);water.addColorStop(.38,pal[5]);water.addColorStop(1,pal[6]);
   g.fillStyle=water;g.fillRect(0,bank,w,h-bank);
   for(let i=0;i<740;i++){
    const rx=rand()*w,ry=rand()**2*(h-bank);
    g.fillStyle=Math.abs(rx-x)<r*(.5+rand()*1.6)?'#ffeac332':'#b9dfef11';
    g.fillRect(rx,bank+ry,rand()*w*.029,.4+rand()*1.1);
   }
   for(let i=0;i<140;i++){
    let ax=rand()*w,ay=bank-rand()*h*.016;
    g.fillStyle=light===0?'#faf8eb66':'#ffdb9688';g.fillRect(ax,ay,rand()*2.6,rand()*2+1);
   }
   const bottom=g.createLinearGradient(0,0,0,h);bottom.addColorStop(0,'#0c1b3308');bottom.addColorStop(tall?.43:.60,'#0a1b3000');bottom.addColorStop(tall?.74:.94,'#071427e6');bottom.addColorStop(1,'#061221');
   g.fillStyle=bottom;g.fillRect(0,0,w,h);
 }
 function showPlace(id){
   if(!journey.byId[id])return;
   focusId=id;
   const p=journey.byId[id];
   $('#roomIndex').textContent=p.number+' / '+placeIds.length;
   $('#roomName').textContent=p.name;
   $('#roomText').textContent=p.description;
   $('#roomEn').textContent=p.en;
   if(model){
     model.setAttribute('aria-label',p.name+' 3D 캠퍼스. 방향키로 회전');
     const cover=$('#tourPoster');cover.alt=p.name;
     if(!worker)cover.src=portrait(id);
     if(!model.dataset.visible)body.classList.remove('model-ready');
   }
   recenter();
 }
 function goTo(id,start=false){
   if(!journey.byId[id])return;
   $('#nogl')?.classList.remove('landscape-preview');
   if(start){showPlace(id);return;}
   showPlace(id);window.McKayVisit.direction(id);
 }
 function startModel(){
   const scene=document.createElement('section');scene.id='theatre';
   scene.innerHTML='<canvas id="skyscape" aria-hidden="true"></canvas><div id="turntable"><img id="tourPoster" src="/assets/campus-20261026/campus.webp" alt=""><canvas id="tourObject" tabindex="0" role="img"></canvas><div class="turn-help">드래그로 회전</div></div><div id="lensButtons"><button aria-label="확대">＋</button><button aria-label="축소">−</button><button aria-label="시점 초기화">↺</button><button id="airView" title="전체 캠퍼스" aria-label="전체 캠퍼스" aria-pressed="false">'+icon('map')+'</button></div>';
   body.append(scene);model=$('#tourObject');ctx=model.getContext('2d');landscape();
   const box=$('#turntable'), keys=$('#lensButtons').children;
   function fail(){
     worker?.terminate();worker=null;body.classList.remove('model-ready');body.classList.add('still-model');
     $('#tourPoster').src=portrait(focusId);$('#renderMode strong').textContent='건물 사진';model.tabIndex=-1;
   }
   try{
     worker=new Worker('/tour-3d/paint.js?v=rooms4',{type:'module'});
     worker.onerror=fail;
     worker.onmessage=({data:d})=>{
       painting=false;
       if(d.key===focusId){
        if(model.width!==d.width||model.height!==d.height){model.width=d.width;model.height=d.height}
        ctx.putImageData(new ImageData(d.rgba,d.width,d.height),0,0);
        hitTable=d.hit;model.dataset.visible=focusId;body.classList.add('model-ready');
       }
       if(dirty){dirty=false;draw()}
     };
   }catch{fail()}
   const change=delta=>{zoom=clamp(zoom*delta,.48,2.6);draw()};
   keys[0].onclick=()=>change(1.2);keys[1].onclick=()=>change(1/1.2);keys[2].onclick=recenter;
   window.mckOverview=()=>{overview=true;body.classList.add('aerial');angle=-5;pitch=56;zoom=1;keys[3].setAttribute('aria-pressed','true');draw()};
   keys[3].onclick=()=>overview?recenter():window.mckOverview();
   model.addEventListener('click',ev=>{
     if(!hitTable||!tapStart||Math.hypot(ev.clientX-tapStart[0],ev.clientY-tapStart[1])>6)return;
     const r=model.getBoundingClientRect(),x=Math.floor((ev.clientX-r.x)*model.width/r.width),y=Math.floor((ev.clientY-r.y)*model.height/r.height);
     const k=placeIds[hitTable[y*model.width+x]-1];
     if(k){
       if(k===focusId&&!overview)window.McKayVisit.details(k);else goTo(k);
     }
   });
   const pointers=new Map();
   let distance=0;
   function span(){const [u,v]=[...pointers.values()];return Math.hypot(u.x-v.x,u.y-v.y)}
   model.onpointerdown=e=>{
     if(!worker)return;
     tapStart=pointers.size?null:[e.clientX,e.clientY];model.setPointerCapture(e.pointerId);active=true;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
     if(pointers.size===2)distance=span();
   };
   model.onpointermove=e=>{
     const last=pointers.get(e.pointerId);if(!last)return;
     pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
     if(pointers.size===2){const now=span();if(distance>1)change(now/distance);distance=now;return;}
     angle+=(e.clientX-last.x)*.43;pitch=clamp(pitch+(e.clientY-last.y)*.24,1,77);draw();
   };
   model.onlostpointercapture=model.onpointercancel=model.onpointerup=e=>{
     pointers.delete(e.pointerId);active=!!pointers.size;if(!active)draw();
   };
   
   model.addEventListener('wheel',e=>{e.preventDefault();change(e.deltaY>0?.91:1.1)},{passive:false});
   model.onkeydown=e=>{
     if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','+','-','Home'].includes(e.key))return;
     e.preventDefault();
     if(e.key==='Home')recenter();
     if(e.key==='+'||e.key==='-')change(e.key==='+'?1.18:.84);
     angle+=e.key==='ArrowLeft'?-12:e.key==='ArrowRight'?12:0;
     pitch=clamp(pitch+(e.key==='ArrowUp'?6:e.key==='ArrowDown'?-6:0),4,72);draw();
   };
   new ResizeObserver(draw).observe(box);
   window.addEventListener('resize',landscape);
   for(const btn of document.querySelectorAll('[data-season]')){
     btn.onclick=()=>{
       season=Number(btn.dataset.season);
       document.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
       draw();
     };
   }
   $('#renderMode strong').textContent=worker?'캠퍼스 3D':'건물 사진';
 }
 function stage(){
   const panel=document.createElement('section');panel.id='vista';panel.setAttribute('aria-label','현재 공간');
   panel.innerHTML='<div class="v-number"><span id="roomIndex"></span><i></i><span id="roomEn"></span></div><h1 id="roomName" aria-live="polite"></h1><p id="roomText"></p><div class="v-steps"><button id="vBefore" aria-label="이전 공간">←</button><button id="vNext" aria-label="다음 공간">→</button><button id="vInfo">공간 안내 <span aria-hidden="true">↗</span></button></div>';
   body.append(panel);
   const walk=n=>goTo(placeIds[(placeIds.indexOf(focusId)+n+placeIds.length)%placeIds.length]);
   $('#vBefore').onclick=()=>walk(-1);$('#vNext').onclick=()=>walk(1);
   $('#vInfo').onclick=()=>window.McKayVisit.details(focusId);
   if(!globe)startModel();
   else{
    const clear=button('화면 정리','cube');clear.id='cleanView';clear.setAttribute('aria-pressed','false');
    clear.onclick=()=>{const minimal=body.classList.toggle('clean-view');clear.setAttribute('aria-pressed',String(minimal));clear.querySelector('span').textContent=minimal?'도구 보기':'화면 정리'};
    $('#hud').append(clear);
   }
   const param=new URLSearchParams(location.search).get('time');
   if(!globe)chooseLight(['0','1','2'].includes(param)?Number(param):0);
   showPlace(focusId);
   window.addEventListener('campus-arrive',e=>showPlace(e.detail.id));
 }

 function tour(){
   const quick=$('#newSpaces'), tools=$('#sceneTools'), player=$('#player'), nav=$('#nav');
   if(!quick||!tools||!nav)return;
   const dock=document.createElement('nav');dock.id='cf-dock';dock.setAttribute('aria-label','탐방 도구');
   const panels=new Map();
   const pause=$('#filmPause'),exit=$('#skipTour');
   if(pause&&exit){
     const pauseBtn=button('일시정지','play');
     const toFree=button('자유 탐방','grid');
     pauseBtn.id='cf-pause';toFree.id='cf-free';
     const sync=()=>{
       const stopped=pause.getAttribute('aria-pressed')==='true';
       pauseBtn.innerHTML=(stopped?icon('play'):icon('play').replace(paths.play,'M8 5v14M16 5v14'))+'<span>'+(stopped?'계속 보기':'일시정지')+'</span>';
     };
     new MutationObserver(sync).observe(pause,{attributes:true,attributeFilter:['aria-pressed']});
     sync();
     pauseBtn.onclick=()=>{activate();pause.click();};
     toFree.onclick=()=>{activate();exit.click();if(globe)showPlace('main');};
     dock.append(pauseBtn,toFree);
   }
   function bind(el,name,symbol){
     const b=button(name,symbol,el.id);panels.set(el,b);
     b.onclick=()=>activate(body.dataset.tray===el.id?null:el);
     dock.append(b);return b;
   }
   const map=button('투어 재생','play');map.id='voyage';
   map.onclick=()=>{activate();window.McKayVisit.tour(true);};
   const silent=button('소리 없이 재생','play');
   silent.onclick=()=>{activate();window.McKayVisit.tour(false);};silent.id='tourSilent';tools.append(silent);
   dock.append(map);
   bind(quick,'공간','grid');
   const search=searchEntry();if(search)dock.append(search);
   if(player&&!player.hidden)bind(player,'교가','sound');
   bind(tools,'설정','tools');
   const navButton=bind(nav,'메뉴','menu');navButton.id='cf-dock-menu';
   
   const small=matchMedia('(max-width: 1080px)');
   function adapt(){activate();if(nav.parentNode!==body)body.append(nav);}
   function activate(el,focus=false){
     const previous=document.getElementById(body.dataset.tray);
     body.dataset.tray=el?.id||'';
     for(const [panel,key] of panels)key.setAttribute('aria-expanded',String(panel===el));
     if(!el&&focus)panels.get(previous)?.focus({preventScroll:true});
     if(el) {
       el.scrollTop=0;
       el.querySelector('button:not([hidden]),a[href],select')?.focus({preventScroll:true});
     }
   }
   body.append(dock);
   const firstLink=quick.querySelector('a.quick-atlas');
   if(firstLink)quick.append(firstLink);
   const all=button('모든 공간 보기','grid');all.id='allPlaces';all.onclick=()=>{activate();document.querySelector('[data-act=guide]').click();};quick.prepend(all);
   const title=quick.querySelector(':scope > span');
   if(title)title.remove();
   for(const b of quick.querySelectorAll('button:not(#allPlaces)')){
     let id=b.dataset.visit;if(id)b.onclick=()=>window.McKayVisit.direction(id);
     const photo=document.createElement('img');photo.width=52;photo.height=44;photo.alt='';
     photo.loading='lazy';photo.decoding='async';
     const dir=(!id?'surroundings-20261102/overview':id==='study'||id==='garden'?'campus-20261026/'+(id==='garden'?'campus':'study'):'district-20261102/'+id);
     photo.src=id&&window.McKayJourney?.byId[id]?portrait(id):'/assets/'+dir+'.webp'; b.prepend(photo);
   }
   if(globe?.controls && globe?.startFree){
     const scenes=document.createElement('div');scenes.id='cf-views';
     scenes.setAttribute('role','group');scenes.setAttribute('aria-label','자유 탐방 시점');
     const shots=[
       ['파운더스 홀 정면',null,null,'cube'],
       ['파운더스 홀 확대',[1,30,20],[0,36,-72],'search'],
       ['종루',[23,45,-14],[0,48,-72],'camera'],
       ['가로수길',[0,1.78,-9],[0,11,-72],'cube'],
       ['잔디광장',[30,3.2,1],[0,12,-72],'camera'],
       ['분수 앞',[3,2.45,35],[0,9,-72],'cube'],
       ['정문 계단',[6,5,-25],[0,9.2,-58],'cube'],
       ['캠퍼스 전경',[-175,175,306],[0,15,-35],'map'],
       ['하늘에서',[0,490,18],[0,0,-35],'grid']
     ];
     for (const [name,pos,look,symbol] of shots){
       const change=button(name,symbol);
       change.onclick=()=>{
         globe.startFree(false);
         const {camera,controls}=globe;
         controls.autoRotate=false;controls.minDistance=18;controls.maxDistance=620;
         if(pos){
           camera.position.set(...pos);controls.target.set(...look);
           camera.fov=innerWidth<innerHeight?49:39;
           camera.updateProjectionMatrix();controls.update();
         }
         sync();activate(null,true);
       };
       scenes.append(change);
     }
     tools.prepend(scenes);
     const turn=button('자동 회전','tools');
     const sync=()=>turn.setAttribute('aria-pressed',String(globe.controls.autoRotate));
     turn.onclick=()=>{
       const on=globe.mode!=='free'||!globe.controls.autoRotate;
       if(globe.mode!=='free')globe.startFree(false);
       globe.controls.autoRotate=on;sync();
     };
     globe.controls.addEventListener('start',sync);tools.append(turn);sync();
     panels.get(tools).addEventListener('click',sync);
   }
   const time=$('[data-tod]').parentElement;
   time.classList.add('dial');time.querySelectorAll('button').forEach(b=>{b.onclick=()=>chooseLight(Number(b.dataset.tod));});
   const seasons=$('[data-season]').parentElement;
   seasons.classList.add('season-menu');tools.prepend(seasons);
   body.classList.add('quiet-pins');
   if(globe){
    const pins=button('건물 이름 표시','grid');pins.setAttribute('aria-pressed','false');
    pins.onclick=()=>{const off=body.classList.toggle('quiet-pins');pins.setAttribute('aria-pressed',String(!off));activate(null,true);};
    tools.append(pins);
   }
   const mode=$('#renderMode');
   if(mode)tools.append(mode);
   const welcome=$('#nogl .fallback-welcome');
   if(welcome){
     const help=welcome.querySelector('.render-help');
     if(help){help.textContent='화면을 드래그해 시점을 바꾸세요. 지도를 누르면 캠퍼스 전체가 보입니다.';tools.append(help);}
   }
   $('#nav [data-act=tour]').onclick=()=>window.McKayVisit.tour(true);
   $('#nav [data-act=free]').onclick=()=>{window.McKayVisit.stop();$('#nogl')?.classList.remove('landscape-preview');if(globe)showPlace('main');else recenter();};
   $('#brand').onclick=e=>{e.preventDefault();window.McKayVisit.stop();$('#nogl')?.classList.remove('landscape-preview');goTo('main',true);};
   const capture=button('사진','camera');capture.id='tourPhoto';capture.onclick=()=>{activate();$('#cinemaOpen')?.click();};
   if($('#cinemaOpen'))dock.insertBefore(capture,panels.get(tools));
   stage();
   body.classList.add('cf-tour');adapt();
   for(const select of tools.querySelectorAll('#surroundingsSelect,#chapterSelect')){
     select.addEventListener('change',()=>activate(null,true));
   }
   const observe=new MutationObserver(()=>{
     if(body.dataset.tray&&($('#drawer:not([hidden])')||$('.veil:not([hidden])')||body.classList.contains('photo-mode')))activate();
   });
   for(const target of document.querySelectorAll('#drawer,.veil'))observe.observe(target,{attributes:true,attributeFilter:['hidden']});
   small.addEventListener('change',adapt);
   document.addEventListener('keydown',e=>{
     if(!body.dataset.tray||$('dialog[open]'))return;
     if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();activate(null,true);}
   },true);
   document.addEventListener('click',e=>{
     if(!body.dataset.tray)return;
     const panel=document.getElementById(body.dataset.tray);
     if(dock.contains(e.target)&&!e.target.closest('.campus-find-launch'))return;
     if(panel===tools&&e.target.closest('#leaveStudy,#peopleView,#filmFocus,#cinemaOpen')){activate();return;}
     if(panel?.contains(e.target)&&(panel===tools||panel===player))return;
     activate();
   });
   document.addEventListener('focusin',e=>{
     const current=document.getElementById(body.dataset.tray);
     if(current&&!current.contains(e.target)&&!dock.contains(e.target))activate();
   });
   window.addEventListener('campus-arrive',()=>activate());
   const modal=$('#campusMapDialog');
   modal?.addEventListener('close',()=>{
     if($('#drawer:not([hidden])') && !$('#drawer').contains(document.activeElement))$('#dClose')?.focus({preventScroll:true});
     else if(small.matches && !$('.veil:not([hidden])') && $('#drawer')?.hidden)map.focus({preventScroll:true});
   });
 }
 function start(){if($('#hud'))tour();detail();}
 if(document.readyState==='complete')start();
 else document.addEventListener('DOMContentLoaded',start,{once:true});
})();
