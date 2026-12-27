(()=>{
'use strict';
const $=id=>document.getElementById(id), body=document.body, api=window.McKayVisit, atlas=window.McKayJourney;
const srcFor=url=>url;
const S={
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M2 12h2m16 0h2M12 2v2m0 16v2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19',
 moon:'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',
 door:'M4 21h16M6 21V4h12v17M6 4l8-2v18l-8 1M11 12h.8',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 stamp:'M4 21h16M4 18v-2q0-3 4-3h8q4 0 4 3v2ZM9 13V9a4 4 0 1 1 6 0v4',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 search:'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
 play:'M7 4l13 8-13 8z',right:'M3 12h18m-7-7 7 7-7 7',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0',
 menu:'M3 5h18M3 12h18M3 19h18',pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM14.4 10a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0',
 close:'M5 5l14 14M19 5 5 19',way:'M3 5a2 2 0 1 1 4 0 2 2 0 0 1-4 0M7 5h10a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h10m0 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6 2V5',
 hall:'M2 8l10-5 10 5v1H2zm0 13h20M4 18h16M6 9v9m4-9v9m4-9v9m4-9v9',
 music:'M9 17V6l11-3v12M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0m11-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',min:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
 sound:'M2 9h4l5-4v14l-5-4H2zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12',mute:'M2 9h4l5-4v14l-5-4H2zM16 9l6 6m0-6-6 6',
 saved:'M5 3h14v18l-7-4-7 4z',tick:'M4 12l5 5L20 6', home:'M4 10v11h16V10M2 11l10-8 10 8M9 21v-8h6v8'
};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+S[k]+'"/></svg>';
const all=(s,n=document)=>[...n.querySelectorAll(s)];
const safe=t=>String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const gg=$('piazza'),photo=$('folioPhoto'),frame=$('photoFrame'),note=$('pgNote'),list=$('pgDirectory'),active=()=>body.classList.contains('on-plaza');
const num=x=>String(x).padStart(2,'0'),calm=matchMedia('(prefers-reduced-motion: reduce)');
const district='/assets/district-20261102/',core='/assets/campus-20261026/';
let dusk=true;
const dayLight=['파운더스 홀 앞 잔디광장','/tour-3d/quad.webp','main','파운더스 홀 시계탑에서 시작하는 맥케이 대학교 산책'];
const evening=['파운더스 홀의 저녁','/tour-3d/twilight.webp','main','불이 켜진 시계탑에서 시작하는 캠퍼스 산책'];
const scenes=[
 evening,
 ['캠퍼스 전경',core+'campus.webp','main','하늘에서 내려다보는 스무 곳의 배움터'],
 ['히파티아 홀',district+'library.webp','library','창가의 열람석에서 토론이 이어지는 스터디룸까지'],
 ['튜링 홀',core+'research-house.webp','research','교실에서 시작한 질문을 함께 연구하는 곳'],
 ['해 질 녘 루멘 광장','/tour-3d/plaza.png','main','저녁 불빛 아래 세잎매듭 분수를 만나 보세요']
];
const themes=[
 {name:'학생의 하루',desc:'린든 홀에서 나와 친구들과 아고라 홀에 들르고 히파티아 홀에서 하루를 마무리합니다.',short:'아고라 홀과 히파티아 홀',img:'/tour-3d/hall-library.webp',ids:['residence','student','wellbeing','library']},
 {name:'수업과 연구',desc:'오일러 홀에서 수학 실험을 시작해 튜링 홀을 거쳐 연구자의 서재까지 들어가 봅니다.',short:'오일러 홀과 튜링 홀',img:core+'research-house.webp',ids:['explore','design','learn','research','study']},
 {name:'수학과 예술',desc:'박물관에 담긴 수학의 역사에서 에셔 홀의 형태와 아리아 홀의 리듬으로 이어지는 길입니다.',short:'마테시스 홀과 에셔 홀',img:'/tour-3d/hall-mathesis.webp',ids:['mathesis','museum','music']},
 {name:'캠퍼스 산책',desc:'파운더스 홀에서 출발해 학문의 정원과 온실을 지나 시더 홀에서 쉬어 가세요.',short:'광장과 학문의 정원',img:'/tour-3d/hall-botanica.webp',ids:['main','garden','botanica','commons']}
];
let index=0,token=0,track=-1,current=atlas.current||'main',category='전체';
const groupLabels={'대학 생활':['main','student','residence','wellbeing','intl','commons'],'강의와 연구':['explore','design','learn','reflect','research','study','library','science','engineering'],'문화와 휴식':['music','museum','garden','botanica','mathesis']};
const thumb=id=>srcFor(atlas.byId[id].poster?'/'+atlas.byId[id].poster:'/tour-3d/portraits/'+id+'.webp');
const preview=t=>'<img src="'+srcFor(t.img)+'" alt="">';
all('[data-icon]',gg).forEach(i=>i.innerHTML=icon(i.dataset.icon));
$('uRoutes').innerHTML=themes.map((t,i)=>'<button data-theme="'+i+'">'+preview(t)+'<span><b>'+t.name+'</b><small>'+t.ids.length+'개 공간</small></span>'+icon('next')+'</button>').join('');
function change(n){
 n=(n+scenes.length)%scenes.length;const req=++token;
 const [label,src,id,lead]=scenes[n];
 index=n;gg.dataset.idx=n;$('uLocation').textContent=label;$('uLead').textContent=lead;$('uCount').textContent=num(n+1);
 $('uBar').style.width=(100*(n+1)/scenes.length)+'%';
 $('pgExplore').hidden=n!==4;
 const pre=new Image();pre.onload=()=>{if(req!==token)return;photo.src=pre.src;photo.alt=label;if(!calm.matches)photo.animate([{opacity:.6},{opacity:1}],{duration:240});};
 pre.src=srcFor(src);
}
let down;
gg.querySelector('.campus-view').addEventListener('pointerdown',e=>{down=e.target.closest('button')?null:[e.clientX,e.clientY]});
gg.querySelector('.campus-view').addEventListener('pointerup',e=>{
 if(down&&Math.abs(e.clientX-down[0])>50&&Math.abs(e.clientY-down[1])<54)change(index+(e.clientX<down[0]?1:-1));down=null;
});
const dialog=document.createElement('dialog');dialog.className='pg-dialog ud';dialog.id='uDialog';dialog.setAttribute('aria-labelledby','uTitle');body.append(dialog);
const shut=()=>{for(const d of [dialog,note,list])if(d.open)d.close()};
const head=(en,ko)=>'<div class="u-top"><div><p>'+en+'</p><h2 id="uTitle">'+ko+'</h2></div><button data-u="close" aria-label="닫기">'+icon('close')+'</button></div>';
function modal(type,content){
 dialog.dataset.panel=type;dialog.innerHTML=content;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 const focus=dialog.querySelector('input')||dialog.querySelector('button');
 focus?.focus({preventScroll:true});
}
function renderMenu(){
 modal('menu',head('McKAY UNIVERSITY','캠퍼스 투어')+'<div class="u-links">'+[['walk','3D 자유 탐방','hall'],['indoors','실내 탐방','door'],['journal','탐방 수첩','book'],['routes','추천 코스','way'],['places','공간 안내','search'],['map','캠퍼스 지도','map'],['film','투어 영상','play']].map(([a,l,k])=>'<button data-u="'+a+'">'+icon(k)+l+icon('next')+'</button>').join('')+'</div>');
}
function routeMenu(){
 modal('courses',head('THEMED TOURS','추천 코스')+'<div class="u-picks">'+themes.map((t,i)=>'<button data-theme="'+i+'">'+preview(t)+'<span><b>'+t.name+'</b><small>'+t.ids.map(k=>atlas.byId[k].name.replace('MATHESIS ','')).join(' → ')+'</small></span>'+icon('next')+'</button>').join('')+'</div>');
}
function detail(i){
 const t=themes[i];
 modal('stops',head('CAMPUS ROUTE '+num(i+1),t.name)+'<p class="u-blurb">'+t.desc+'</p><div class="u-stops">'+t.ids.map((id,j)=>'<button data-go="'+id+'" data-path="'+i+'"><em>'+num(j+1)+'</em><img src="'+thumb(id)+'" alt=""><span>'+atlas.byId[id].name+'</span>'+icon('next')+'</button>').join('')+'</div><div class="u-foot"><button data-u="routes">'+icon('prev')+'다른 코스</button><button class="u-major" data-go="'+t.ids[0]+'" data-path="'+i+'">코스 시작'+icon('right')+'</button></div>');
}
function directory(){
 const data=atlas.read();category='전체';
 modal('find',head('CAMPUS DIRECTORY','공간 안내')+'<label class="u-search">'+icon('search')+'<input placeholder="건물 이름 또는 관심 주제 검색" type="search" aria-label="공간 검색"></label><div class="u-tabs">'+['전체',...Object.keys(groupLabels),'방문 기록'].map((l,i)=>'<button data-filter="'+l+'" aria-pressed="'+(i===0)+'">'+l+'</button>').join('')+'</div><div id="uFound" aria-live="polite"></div><div id="uPlaces"></div>');
 const input=dialog.querySelector('input');input.oninput=fill;input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)dialog.querySelector('[data-go]')?.click()};fill();
}
function fill(){
 const key=t=>t.toLowerCase().replace(/\s/g,'');
 const word=key(dialog.querySelector('input').value),visits=atlas.read().visits;
 const result=atlas.places.filter(p=>(category==='전체'||(category==='방문 기록'?visits[p.id]:groupLabels[category].includes(p.id)))&&key(p.name+p.en+p.description+(api.halls[p.id]?.sub||'')+(api.halls[p.id]?.links||[]).map(v=>v.t).join(' ')).includes(word));
 $('uFound').textContent=result.length+'개 공간';
 $('uPlaces').innerHTML=result.map(p=>'<button data-go="'+p.id+'"><img alt="" src="'+thumb(p.id)+'"><span><b>'+safe(p.name)+'</b><small>'+safe(p.en)+'</small></span>'+(visits[p.id]?'<i aria-label="방문 기록 있음">'+icon('tick')+'</i>':icon('next'))+'</button>').join('')||'<div class="u-empty">'+(category==='방문 기록'&&!word?'공간 안내에서 방문 도장을 찍으면 이곳에 모입니다.':'검색 결과가 없습니다. 다른 단어로 찾아보세요.')+'</div>';
 $('uPlaces').scrollTop=0;
}
function syncAudio(){
 const playing=!!(api.audio&&!api.audio.paused);const b=$('pgSound');b.innerHTML=icon(playing?'sound':'mute');
 b.title=playing?'교가 일시정지':'교가 재생';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(playing));
}
$('pgSound').onclick=()=>{if(api.audio)api.music(api.audio.paused)};
for(const ev of ['play','pause','ended'])api.audio?.addEventListener(ev,syncAudio);
const full=$('pgScreen');full.innerHTML=icon('full');full.hidden=!document.fullscreenEnabled;
full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{full.hidden=true}};
document.addEventListener('fullscreenchange',()=>{full.innerHTML=icon(document.fullscreenElement?'min':'full');full.setAttribute('aria-label',document.fullscreenElement?'전체 화면 종료':'전체 화면')});
for(const d of [note,dialog]){
 const close=d.querySelector('.pg-close');if(close){close.innerHTML=icon('close');close.onclick=()=>d.close()}
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
}

const routeBar=document.createElement('aside');routeBar.id='uProgress';routeBar.hidden=true;routeBar.setAttribute('aria-label','코스 진행');body.append(routeBar);
const flyLabel=document.createElement('output');flyLabel.id='uFly';body.append(flyLabel);
let nextId='',previousMode='';
function travel(id){
 if(!atlas.byId[id])return;
 nextId=id;flyLabel.textContent='이동 중  '+atlas.byId[id].name;
 if($('uWalk'))$('uWalk').hidden=id!=='main';
 if(id==='main'){
   const music=api.audio&&!api.audio.paused;api.stop();if(music)api.music(true);
   atlas.arrive(id);
 }else api.direction(id);
}
function launch(id,film=false,fromGallery=false){
 if(film){shut();api.tour(true);return}
 shut();gg.classList.remove('bare');body.classList.remove('on-plaza','clean-view');body.dataset.tray='';
 $('toPlaza').hidden=false;

 const music=api.audio&&!api.audio.paused;
 if(api.mode!=='free'||body.classList.contains('flying')){api.stop();if(music)api.music(true)}
 $('nogl')?.classList.remove('landscape-preview');
 if(fromGallery&&index===4)document.querySelector('[data-tod="1"]')?.click();
 if(fromGallery&&index===0)setOutside();
 travel(id);
 if(fromGallery&&index===1){
   if(window.__campus){const {camera,controls}=window.__campus;camera.position.set(-155,216,307);controls.target.set(0,3,-80);controls.update()}
   else window.mckOverview?.();
 }
 $('toPlaza').focus({preventScroll:true});
}
function home(){
 track=-1;shut();api.stop();body.dataset.tray='';body.classList.remove('clean-view');body.classList.add('on-plaza');
 $('toPlaza').hidden=true;progress();syncAudio();$('pgWalk').focus({preventScroll:true});
}
function progress(){
 const t=themes[track],j=t?.ids.indexOf(current)??-1;
 const f=$('vNext'),back=$('vBefore');
 if(f&&back){
   const last=!!t&&j===t.ids.length-1;
   f.title=last?'코스 마치기':'다음 공간';
   f.setAttribute('aria-label',f.title);
   f.innerHTML=icon(last?'tick':'next');
   back.title=j===0?'코스 안내':'이전 공간';
   back.setAttribute('aria-label',back.title);
 }
 if(j===-1){routeBar.hidden=true;routeBar.replaceChildren();return}
 routeBar.hidden=false;
 routeBar.innerHTML='<button data-theme="'+track+'" class="u-road">'+icon('way')+'<b>'+t.name+'</b><small>'+num(j+1)+' / '+num(t.ids.length)+'</small></button><div>'+t.ids.map((k,i)=>'<button data-path="'+track+'" data-go="'+k+'" title="'+atlas.byId[k].name+'" aria-label="'+atlas.byId[k].name+'" aria-current="'+(i===j)+'" class="'+(i<j?'passed':'')+'"><span></span></button>').join('')+'</div><button data-u="stop" aria-label="코스 종료">'+icon('close')+'</button>';
 if(current==='study'&&j===t.ids.length-1)routeBar.insertAdjacentHTML('beforeend','<button id="uDone" data-u="done" aria-label="코스 마치기">'+icon('tick')+'</button>');
}
function setCurrent(id){
 if(!atlas.byId[id])return;
 current=id;nextId='';updateEntrance(id);if($('uWalk'))$('uWalk').hidden=id!=='main';if(track>=0&&!themes[track].ids.includes(id))track=-1;
 progress();
}
addEventListener('campus-arrive',e=>setCurrent(e.detail.id));
function advance(n){
 const t=themes[track];
 const ids=t?t.ids:atlas.places.map(p=>p.id);
 const j=ids.indexOf(current)+n;
 if(t&&j===ids.length){
   modal('complete',head('END OF TOUR',t.name)+'<p class="u-blurb">'+t.ids.map(k=>atlas.byId[k].name).join(' → ')+'</p><p class="u-blurb">마지막 공간에 도착했습니다.</p><div class="u-foot"><button data-u="stop">자유 탐방</button><button data-u="routes" class="u-major">다른 코스'+icon('right')+'</button></div>');return;
 }
 if(t&&j<0){detail(track);return}
 travel(ids[(j+ids.length)%ids.length]);
}
function openMap(){
 shut();const trigger=$('openCampusMap');trigger.click();
}
// The site's map handles origin checks and URL updates before invoking navigation.
if(window.McKayNavigation){
 const originalVisit=window.McKayNavigation.visit;
 window.McKayNavigation.visit=id=>{
   if(!Object.hasOwn(atlas.byId,id))return;
   if(active()){track=-1;launch(id)}
   else originalVisit(id);
 };
}

function readFilmLink(){
 if(document.querySelector('dialog[open]'))return;
 const params=new URLSearchParams(location.search);
 if(['#screening','#film'].includes(location.hash)||['film','film2d'].includes(params.get('view')))requestAnimationFrame(()=>api.tour(true,0,false));
}
readFilmLink();addEventListener('hashchange',readFilmLink);

function select(e){
 const b=e.target.closest('[data-u],[data-go],[data-filter],[data-theme]');
 if(!b)return;
 if(b.dataset.theme!==undefined){detail(+b.dataset.theme);return}
 if(b.dataset.filter!==undefined){
  category=b.dataset.filter;all('[data-filter]',dialog).forEach(el=>el.setAttribute('aria-pressed',String(el===b)));fill();return;
 }
 if(b.dataset.go){track=b.hasAttribute('data-path')?+b.dataset.path:-1;launch(b.dataset.go);return}
 switch(b.dataset.u){
  case 'light':case 'dusk':
   dusk=b.dataset.u==='dusk';scenes[0]=dusk?evening:dayLight;
   all('#aSky button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));change(0);break;
  case 'indoors':showHall(active()?scenes[index][2]:current);break;
  case 'journal':showJournal();break;
  case 'menu':renderMenu();break;
  case 'next':change(index+1);break;
  case 'back':change(index-1);break;
  case 'routes':routeMenu();break;
  case 'about':inspect(scenes[index][2]);break;
  case 'walk':track=-1;launch(scenes[index][2],false,true);break;
  case 'film':launch(null,true);break;

  case 'map':openMap();break;
  case 'places':directory();break;
  case 'close':shut();break;
  case 'clean':{const off=gg.classList.toggle('bare');$('pgClean').innerHTML=icon(off?'min':'eye');$('pgClean').setAttribute('aria-label',off?'도구 보기':'풍경만 보기');break;}
  case 'done':advance(1);break;
  case 'stop':track=-1;progress();shut();break;
  case 'home':home();break;
 }
}
document.addEventListener('click',select);
$('toPlaza').innerHTML=icon('home')+'<span>투어 홈</span>';$('toPlaza').onclick=home;$('toPlaza').hidden=active();
$('pgExplore').onclick=()=>inspect('knot');
addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open],.veil:not([hidden]),#drawer:not([hidden])')||e.altKey||e.metaKey||e.ctrlKey||e.target.closest('input,textarea,select'))return;
 if(e.key==='/'&&!body.classList.contains('cine')){e.preventDefault();directory();return}
 if(!active())return;
 if(e.key==='Escape'&&gg.classList.contains('bare'))$('pgClean').click();
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();change(index+(e.key==='ArrowLeft'?-1:1))}
},true);
function board(){
 const dock=$('cf-dock');if(!dock)return;
 $('vNext').onclick=()=>advance(1);$('vBefore').onclick=()=>advance(-1);
 $('vNext').innerHTML=icon('next');$('vBefore').innerHTML=icon('prev');
 $('vInfo').innerHTML='공간 안내'+icon('right');
 $('vista').insertAdjacentHTML('beforeend','<button id="aEntrance" data-u="indoors" hidden>'+icon('door')+'<span>실내 탐방</span>'+icon('next')+'</button>');
 const quick=document.createElement('div');quick.id='uQuick';
 quick.innerHTML='<button data-u="places" title="공간 찾기">'+icon('search')+'<span>공간 찾기</span></button><button data-u="map" title="캠퍼스 지도">'+icon('map')+'<span>지도</span></button><button data-u="routes" title="추천 코스">'+icon('way')+'<span>추천 코스</span></button>';
 dock.prepend(quick);
 const set=all('button',dock).find(b=>b.getAttribute('aria-controls')==='sceneTools');
 if(set){set.querySelector('span').textContent='보기 설정';set.id='uSettings'}
 const more=$('cf-dock-menu');if(more)more.querySelector('span').textContent='더보기';
 const archive=$('nav');
 archive.insertAdjacentHTML('afterbegin','<button data-u="indoors">'+icon('door')+'실내 탐방</button><button data-u="journal">'+icon('book')+'탐방 수첩</button>');
 const score=archive.querySelector('[data-act=anthem]');
 if(score)score.lastChild.textContent='교가와 가사';
 const names={player:'음악 재생기',newSpaces:'건물 바로가기'};
 for(const b of all('#cf-dock>button')){
  if(b.id==='tourPhoto'||b.getAttribute('aria-controls')==='newSpaces'||b.getAttribute('aria-controls')==='player'||b.classList.contains('campus-find-launch')){
    b.dataset.auxiliary='yes';
    const btn=document.createElement('button');btn.innerHTML=b.innerHTML;
    const word=btn.querySelector('span');
    if(word)word.textContent=names[b.getAttribute('aria-controls')]||(b.id==='tourPhoto'?'사진 촬영':'사이트 검색');
    btn.onclick=e=>{e.stopPropagation();b.click()};archive.append(btn);
  }
 }
 const locations=$('newSpaces');if(locations)locations.querySelectorAll('a').forEach(x=>x.classList.add('u-more-links'));
 const clear=$('cleanView');
 if(clear)clear.title='풍경만 보기';
 $('brand').onclick=e=>{e.preventDefault();home()};
 const leave=$('leaveStudy');if(leave)leave.addEventListener('click',()=>{track=-1;progress()});
 const closeAround=e=>{
  if(!body.dataset.tray||e.target.closest('#sceneTools,#nav,#newSpaces,#cf-dock,#player'))return;
  body.dataset.tray='';all('[aria-expanded=true]',dock).forEach(x=>x.setAttribute('aria-expanded','false'));
 };
 document.addEventListener('pointerdown',closeAround);
 if(window.__campus){
  const lens=document.createElement('aside');lens.id='uLens';
  lens.innerHTML='<button aria-label="확대">+</button><button aria-label="축소">−</button><button aria-label="현재 공간 시점 복원">'+icon('pin')+'</button>';
  lens.insertAdjacentHTML('beforeend','<button id="uWalk" title="가로수길에서 보기" aria-label="가로수길에서 보기">'+icon('hall')+'</button>');
  body.append(lens);
  all('button',lens).forEach((b,i)=>b.onclick=()=>{
    if(i===3){all('#cf-views button').find(b=>b.textContent.trim()==='가로수길')?.click();return}
    if(i===2){travel(current);return}
    const {camera,controls}=window.__campus;
    const v=camera.position.clone().sub(controls.target);
    v.setLength(Math.max(controls.minDistance,Math.min(controls.maxDistance,v.length()*(i===0?.8:1.25))));
    camera.position.copy(controls.target).add(v);controls.update();
  });
 }
 setCurrent(atlas.current||'main');
}
// Indoor visits share the same passport as the outdoor tour.
const galleries=[
 {id:'main',title:'파운더스 홀 중앙홀',en:'Founders Hall',theme:'천구의 단면',lead:'구를 어디에서 자르면 가장 넓은 원이 될까요?',x:50,y:24,
  alt:'황금빛 천구의 아래로 대계단이 이어지고 학교기가 늘어선 파운더스 홀 중앙홀',
  points:[
    [28,44,'학교기','대칭의 축','양쪽 깃발을 겹친다고 생각해 보세요. 깃발의 위치를 맞바꾸는 대칭축은 계단 한가운데를 지납니다. 사람들의 위치까지 대칭일까요?'],
    [50,24,'천구의','구와 평면의 만남','천구의에 걸린 고리를 따라가 보세요. 구를 평면으로 자를 때 생기는 원의 크기는 중심에서 얼마나 떨어졌는지에 따라 달라집니다.'],
    [75,58,'회랑','반복되는 아치','기둥 사이의 아치 한 칸을 옆으로 옮겨 보세요. 이웃한 아치와 모양이 겹친다면 평행이동으로 같은 모양을 반복한 것입니다.']
  ]},
 {id:'library',title:'히파티아 홀 열람실',en:'Hypatia Hall',theme:'아치의 높이',lead:'같은 너비의 창도 꼭대기의 높이에 따라 어떻게 달라질까요?',x:49,y:46,
  alt:'목재 천장과 아치창 아래에 초록색 독서등이 늘어선 열람실',
  points:[
    [21,53,'창살','창 안의 도형','창살이 만드는 사각형과 원호를 찾아보세요. 이 중 한 조각만 떼어 낸다면 같은 모양을 몇 번 옮겨야 한 줄을 채울 수 있을까요?'],
    [49,46,'아치창','같은 폭의 다른 지붕','열람실의 아치창을 단순화한 모형입니다. 양 끝을 고정하고 가운데 높이만 바꿔 보세요.'],
    [76,34,'서가','멀어지는 평행선','복도 양쪽의 서가 윗선을 손가락으로 연장해 보세요. 실제로 나란한 선이 사진 속에서 한 점을 향하는 것처럼 보입니다. 이 점을 소실점이라고 합니다.']
  ]},
 {id:'mathesis',title:'마테시스 홀 조형 전시실',en:'Mathesis Hall',theme:'뫼비우스의 띠',lead:'종이띠를 반 바퀴 비틀어 붙이면 가장자리는 몇 개일까요?',x:48,y:53,
  alt:'금빛 띠 조형물과 매달린 다면체가 있는 마테시스 홀 전시실',
  points:[
    [15,25,'다면체','꼭짓점과 모서리','정육면체의 꼭짓점 8개에서 모서리 12개를 빼고 면 6개를 더하면 2입니다. 정사면체에서도 같은 값이 나오는지 세어 보세요.'],
    [48,53,'띠 조형물','한쪽 면에서 출발하면','조형물에서 영감을 받은 종이띠 모형입니다. 반 바퀴씩 비트는 횟수를 바꾸고 가장자리의 색을 따라가 보세요.'],
    [82,37,'나선 계단','회전하며 올라가는 길','한 계단을 오를 때마다 조금씩 회전하고 높이도 달라집니다. 이를 반복하면 나선이 됩니다. 위에서 수직으로 내려다보면 어떤 선이 보일까요?']
  ]},
 {id:'botanica',title:'보타니카 온실',en:'Botanica',theme:'잎의 배열',lead:'잎이 돋는 각도를 조금만 바꿔도 무늬가 달라질까요?',x:26,y:32,
  alt:'유리 돔 아래 고사리와 둥근 수련 연못이 자리한 식물 온실',
  points:[
    [26,32,'고사리','식물이 만든 무늬','큰 고사리 잎에서 작은 잎을 찾아보세요. 온실에서 볼 수 있는 또 다른 규칙인 잎의 배열을 단순한 점으로 실험해 봅니다.'],
    [55,21,'유리 돔','중심을 지나는 선','유리 돔 꼭대기의 원형 창을 보세요. 뼈대가 원을 같은 각도로 나눈다고 가정하면 한 칸의 각도는 360°를 칸 수로 나눈 값입니다.'],
    [64,79,'수련 연못','원이 타원으로 보이는 이유','둥근 물 위의 잎을 비스듬히 보면 앞뒤가 납작해 보입니다. 연못 바로 위에서 내려다볼 때 어떤 모양이 될지 상상해 보세요.']
  ]}
];
const galleryById=Object.fromEntries(galleries.map(g=>[g.id,g]));
const cover=g=>srcFor('/tour-3d/hall-'+g.id+'.webp');
const local=(s,el)=>el.querySelector(s);
function setOutside(){
 const hour=dusk?'1':'0',key=document.querySelector('[data-tod="'+hour+'"]');
 if(key&&key.getAttribute('aria-pressed')!=='true')key.click();
}
function updateEntrance(id){
 const e=$('aEntrance'),g=galleryById[id];if(!e)return;
 e.hidden=!g;
 if(g)e.querySelector('span').textContent=g.title+' 들어가기';
}
const popup=(id,label)=>{
 const o=document.createElement('dialog');o.id=id;o.className='pg-dialog atria';
 o.setAttribute('aria-labelledby',label);body.append(o);
 o.addEventListener('click',e=>{if(e.target===o){const q=o.getBoundingClientRect();if(e.clientX<q.x||e.clientX>q.right||e.clientY<q.y||e.clientY>q.bottom)o.close()}});
 return o;
};
const house=popup('aHouse','aTitleHall'), activity=popup('aLab','aTitleLab'),journal=popup('aNotes','aTitleJournal');
const smallHeader=(en,ko,id)=>'<header class="aTitle"><div><small>'+en+'</small><h2 id="'+id+'">'+ko+'</h2></div><button aria-label="닫기" class="ai" data-a="close">'+icon('close')+'</button></header>';
const keyOf=g=>g.id==='botanica'?0:1;
let live=galleries[0],focusStop=1,origin=null;
house.innerHTML=`
 <header class="aHead">
  <button class="aReturn" aria-label="돌아가기" data-a="exit">${icon('prev')}<span>돌아가기</span></button>
  <div class="aHeadText"><span id="aCount"></span><h2 id="aTitleHall" aria-live="polite"></h2></div>
  <div class="aSaved"><button aria-label="탐방 수첩" data-a="notes">${icon('book')}<span>탐방 수첩</span></button><button data-a="stamp" id="aStamp"></button></div>
 </header>
 <section class="aPan" aria-label="실내 풍경">
   <div class="aScroll" id="aFrame" tabindex="0" aria-label="좌우로 이동해 실내 살펴보기">
     <div class="aMat"><img draggable="false" id="aRoom"><div id="aMarkers"></div></div>
   </div>
   <div class="aMapHint">${icon('prev')} 좌우로 둘러보기 ${icon('next')}</div>
   <div class="aCaption"><p id="aEn"></p><h3 id="aQuestion"></h3><button data-a="experiment" id="aAct"></button></div>
   <div id="aMini" hidden></div>
   <div id="aAnnounce" role="status"></div>
 </section>
 <div class="aChoices" id="aSpotList"></div>
 <footer class="aFloor"><nav id="aRoomBar" aria-label="실내 공간">${galleries.map((g,k)=>'<button data-room="'+k+'"><img alt="" src="'+cover(g)+'" loading="lazy"><span><small>'+num(k+1)+'</small>'+['파운더스 홀','히파티아 홀','마테시스 홀','온실'][k]+'</span></button>').join('')}</nav><button data-a="outdoor" class="aOpenAir">${icon('pin')}<span>3D 외관</span>${icon('next')}</button></footer>`;
const pane=$('aFrame'),mat=local('.aMat',pane),msg=$('aAnnounce');
let announceTimer;
function tell(t){
 msg.textContent=t;clearTimeout(announceTimer);announceTimer=setTimeout(()=>msg.textContent='',3100);
}
function sizeScene(){
 if(!house.open)return;
 const w=pane.clientWidth,h=pane.clientHeight;
 // Preserve every hotspot in the photographed scene even on ultrawide layouts.
 const width=Math.min(Math.max(w,h*2),h*2.61);
 mat.style.width=width+'px';mat.style.height=h+'px';
 const objW=Math.max(width,h*2),objH=objW/2;
 const left=(width-objW)/2,top=(h-objH)/2;
 const caption=local('.aCaption',house);
 const safeY=pane.scrollWidth>w+4||w<940?Math.max(60,caption.offsetTop-44):h-45;
 for(const p of all('#aMarkers button')){
  const [x,y]=live.points[+p.dataset.point];
  p.style.left=(left+objW*x/100)+'px';p.style.top=Math.min(safeY,Math.max(42,top+objH*y/100))+'px';
 }
 house.classList.toggle('pannable',width>w+4);
}
function focusPoint(i,animate){
 focusStop=i;
 const target=local('#aMarkers [data-point="'+i+'"]',house);
 if(target)pane.scrollTo({left:target.offsetLeft-pane.clientWidth/2,behavior:animate&&!calm.matches?'smooth':'instant'});
}
let sliding=null;
pane.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='mouse'||e.target.closest('button')||pane.scrollWidth<=pane.clientWidth)return;
 sliding={sx:e.clientX,start:pane.scrollLeft};pane.setPointerCapture(e.pointerId);
});
pane.addEventListener('pointermove',e=>{if(sliding)pane.scrollLeft=sliding.start+sliding.sx-e.clientX});
pane.onpointerup=pane.onlostpointercapture=pane.onpointercancel=()=>sliding=null;
new ResizeObserver(()=>{if(house.open){sizeScene();focusPoint(focusStop,false)}}).observe(pane);
function stampState(){
 const b=$('aStamp'),on=!!atlas.read().visits[live.id];
 b.innerHTML=icon(on?'tick':'stamp')+'<span>'+(on?'방문 완료':'도장 찍기')+'</span>';
 b.setAttribute('aria-label',on?'방문 완료':'도장 찍기');b.setAttribute('aria-pressed',String(on));
 for(const btn of all('[data-room]',house))btn.classList.toggle('recorded',!!atlas.read().visits[galleries[+btn.dataset.room].id]);
}
function showHall(id){
 if(!house.open){
   origin=document.activeElement;shut();body.dataset.tray='';house.showModal();body.classList.add('in-atrium');
 }
 const g=live=galleryById[id]||galleries[0],k=galleries.indexOf(g);
 $('aCount').textContent=num(k+1)+' / 04';
 $('aTitleHall').textContent=g.title;
 $('aEn').textContent=g.en;
 $('aQuestion').textContent=g.lead;
 $('aAct').innerHTML=g.theme+' 실험'+icon('right');
 $('aRoom').src=cover(g);$('aRoom').alt=g.alt;
 $('aMini').hidden=true;msg.textContent='';
 $('aMarkers').innerHTML=g.points.map(([x,y,n],i)=>'<button data-point="'+i+'" aria-label="'+n+'" class="'+(i===keyOf(g)?'primary':'')+'"><b>'+(i===keyOf(g)?'✦':'+')+'</b><span>'+n+'</span></button>').join('');
 $('aSpotList').innerHTML=g.points.map(([x,y,n],i)=>'<button data-point="'+i+'">'+(i===keyOf(g)?'✦ ':'')+n+'</button>').join('');
 all('[data-room]',house).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.room===k)));
 stampState();sizeScene();focusPoint(1,false);
}
house.addEventListener('close',()=>{
 body.classList.remove('in-atrium');$('aMini').hidden=true;
 if(origin?.getClientRects().length&&!active())origin.focus({preventScroll:true});
});
function inspectPoint(i){
 const g=live,[,,name,title,desc]=g.points[i];focusPoint(i,true);
 if(i===keyOf(g)){showLab(g);return}
 const p=$('aMini');
 p.hidden=false;p.innerHTML='<button class="ai" data-a="hide" aria-label="설명 닫기">'+icon('close')+'</button><small>'+name+'</small><h3>'+title+'</h3><p>'+desc+'</p>';
 p.querySelector('button').focus({preventScroll:true});
}
house.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 if(el.dataset.room!==undefined){showHall(galleries[+el.dataset.room].id);return}
 if(el.dataset.point!==undefined){inspectPoint(+el.dataset.point);return}
 switch(el.dataset.a){
  case 'stamp':
    if(atlas.read().visits[live.id]){showJournal(live.id);return}
    tell(atlas.stamp(live.id)?'탐방 수첩에 방문 도장을 찍었습니다':'이 브라우저에서는 기록을 저장할 수 없습니다');stampState();break;
  case 'notes':showJournal(live.id);break;
  case 'hide':$('aMini').hidden=true;local('#aMarkers [data-point="'+focusStop+'"]',house)?.focus({preventScroll:true});break;
  case 'experiment':showLab(live);break;
  case 'exit':house.close();break;
  case 'outdoor':{
    const wasHome=active();house.close();
    if(!wasHome&&current===live.id)return;
    if(track>=0&&!themes[track].ids.includes(live.id))track=-1;
    if(wasHome)setOutside();
    launch(live.id);break;
  }
 }
});
house.addEventListener('cancel',e=>{if(!$('aMini').hidden){e.preventDefault();$('aMini').hidden=true}});
house.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target===pane||e.altKey)return;
 e.preventDefault();const idx=(galleries.indexOf(live)+(e.key==='ArrowLeft'?3:1))%4;
 showHall(galleries[idx].id);local('[data-room="'+idx+'"]',house).focus({preventScroll:true});
});
let noteId='',baseNote='',scratch=new Map();
function stash(){
 const area=$('aMemo');if(!area||!noteId)return;
 if(area.value!==baseNote)scratch.set(noteId,area.value);else scratch.delete(noteId);
}
function showJournal(request){
 if(!journal.open){
  shut();journal.showModal();
 }
 const data=atlas.read(),group=atlas.places.filter(p=>data.visits[p.id]||data.notes[p.id]);
 const id=(request&&atlas.byId[request]?request:group[0]?.id||current);
 stash();noteId=id;baseNote=data.notes[id]||'';
 const entry=atlas.byId[id],done=Object.keys(data.visits).length;
 journal.innerHTML=smallHeader('CAMPUS PASSPORT','탐방 수첩','aTitleJournal')+
 '<div class="aVisits"><b>방문 도장 '+done+' / '+atlas.places.length+'</b><button data-j="savefile">'+icon('down')+'기록 내려받기</button></div>'+
 '<div class="aGauge" aria-hidden="true">'+atlas.places.map(x=>'<i class="'+(data.visits[x.id]?'on':'')+'"></i>').join('')+'</div>'+
 '<div class="aSealGrid">'+galleries.map(g=>'<button class="'+(data.visits[g.id]?'checked':'')+'" data-jump="'+g.id+'" aria-pressed="'+String(id===g.id)+'"><img alt="" src="'+cover(g)+'">'+(data.visits[g.id]?icon('tick'):'')+'<span>'+g.title.split(' ')[0]+'</span></button>').join('')+'</div>'+
 '<label for="aChoose">기록할 장소</label><select id="aChoose">'+atlas.places.map(p=>'<option value="'+p.id+'" '+(p.id===id?'selected':'')+'>'+(data.visits[p.id]?'✓ ':'')+p.name+(data.notes[p.id]?'   (메모)':'')+'</option>').join('')+'</select>'+
 '<label for="aMemo">'+safe(entry.name)+'에서 발견한 것</label><textarea id="aMemo" maxlength="1500" rows="4" placeholder="여기서 떠오른 질문을 남겨 보세요"></textarea>'+
 '<p id="aNoteHint" role="status"></p><div class="aControls"><button data-j="go">'+(galleryById[id]?'실내 열기':'3D로 이동')+icon('next')+'</button><button data-j="save">메모 저장</button></div>';
 $('aMemo').value=scratch.has(id)?scratch.get(id):baseNote;
 $('aChoose').onchange=e=>{showJournal(e.target.value);$('aChoose').focus({preventScroll:true})};
 $('aMemo').oninput=()=>{$('aNoteHint').textContent='저장 전인 메모입니다'};
 $('aNoteHint').textContent=scratch.has(id)?'저장 전인 메모입니다':'메모와 도장은 이 브라우저에 저장됩니다';
 local('.aTitle button',journal).focus({preventScroll:true});
}
journal.addEventListener('close',()=>{stash();noteId='';journal.replaceChildren()});
journal.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 if(el.dataset.a==='close'){journal.close();return}
 if(el.dataset.jump){showJournal(el.dataset.jump);return}
 const id=noteId,field=$('aMemo'),status=$('aNoteHint');
 switch(el.dataset.j){
 case 'go':
   journal.close();
   if(galleryById[id])showHall(id);
   else{if(house.open)house.close();if(track>=0&&!themes[track].ids.includes(id))track=-1;launch(id)}
   break;
 case 'save':{
   const data=atlas.read();
   if((data.notes[id]||'')!==baseNote){status.textContent='다른 창에서 기록이 바뀌었습니다. 원래 메모를 확인해 주세요.';break}
   if(!baseNote&&!field.value.trim()){status.textContent='먼저 메모를 입력해 주세요';break}
   if(!atlas.note(id,field.value)){status.textContent='이 브라우저에서는 저장할 수 없습니다';break}
   baseNote=field.value=field.value.trim();scratch.delete(id);
   const item=$('aChoose').selectedOptions[0];item.textContent=(data.visits[id]?'✓ ':'')+atlas.byId[id].name+(baseNote?'   (메모)':'');
   status.textContent=baseNote?'메모가 저장되었습니다':'메모를 지웠습니다';break;
 }
 case 'savefile':{
   const data=atlas.read();
   const records=atlas.places.filter(x=>data.visits[x.id]||data.notes[x.id]);
   if(!records.length){status.textContent='저장한 메모나 도장이 아직 없습니다';break}
   const block=records.map(({name,id})=>[name,data.visits[id]?new Date(data.visits[id]).toLocaleDateString('ko-KR')+' 방문':'',data.notes[id]||''].filter(Boolean).join('\n'));
   atlas.download('McKay-Campus-Notes.txt',['McKAY UNIVERSITY   /   탐방 수첩',...block].join('\n\n'));status.textContent='저장된 기록을 파일로 만들었습니다';break;
 }
 }
});
// Mathematical models use their own geometry. Each diagram has a live textual readout.
const modes={
 main:{label:'중심에서 자른 면까지의 거리',unit:'',min:0,max:5,step:.1,start:3,presets:[[0,'중심'],[3,'거리 3'],[4.8,'가장자리']],intro:'반지름이 5인 구를 수평으로 자릅니다. 금빛 단면을 위로 옮겨 보세요.'},
 library:{label:'아치의 높이',unit:' m',min:1,max:5,step:.1,start:3,presets:[[1,'낮은 아치'],[3,'반원'],[5,'높은 아치']],intro:'폭이 6 m인 아치창을 타원의 절반으로 단순화했습니다. 높이를 바꾸고 창의 넓이를 비교해 보세요.'},
 mathesis:{label:'반 바퀴 비튼 횟수',unit:'번',min:0,max:2,step:1,start:1,presets:[[0,'원통형 띠'],[1,'반 바퀴'],[2,'한 바퀴']],intro:'가장자리마다 다른 색을 칠했습니다. 모형을 좌우로 돌려 색이 어디까지 이어지는지 살펴보세요.'},
 botanica:{label:'이웃한 두 점 사이의 각도',unit:'°',min:110,max:155,step:.1,start:137.5,presets:[[120,'120°'],[135,'135°'],[137.5,'137.5°']],intro:'중심에서 바깥으로 점 233개를 차례로 놓습니다. 하나씩 놓을 때마다 같은 각도만큼 회전시켜 보세요.'}
};
function experimentArt(c,key,v,yaw){
 const t=Math.PI*2,rad=v*t/360,b='#8dd4df',g='#ffd485',p='#ecf4fa';
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,500,235);
 const path=(points,color,w=1,fill='')=>{
  c.beginPath();for(const [i,pt] of points.entries())i?c.lineTo(...pt):c.moveTo(...pt);
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  c.strokeStyle=color;c.lineWidth=w;c.stroke();
 };
 const dot=(x,y,r,tone)=>{c.beginPath();c.arc(x,y,r,0,t);c.fillStyle=tone;c.fill()};
 const ring=(x,y,rx,ry,stroke,w=1,fill='')=>{
   c.beginPath();c.ellipse(x,y,rx,ry,0,0,t);if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=stroke;c.lineWidth=w;c.stroke();
 };
 const label=(str,x,y,tone=g)=>{c.fillStyle=tone;c.textAlign='center';c.font='600 16px system-ui';c.fillText(str,x,y)};
 if(key==='main'){
  const r=Math.sqrt(25-v*v),z=118-v*18.8;
  ring(244,118,100,100,b,1.6,'#508eb224');
  for(let a=.2;a<1;a+=.24)ring(244,118,100*a,100,'#8dc7de55');
  for(let h=-4;h<5;h+=2){const w=Math.sqrt(25-h*h)*20;ring(244,118-h*18.8,w,w*.342,'#8dc7de66')}
  c.setLineDash([4,5]);path([[244,15],[244,221]],p,1);c.setLineDash([]);
  ring(244,z,r*20,r*6.84,g,2.8,'#fac67155');
  path([[244,118],[244+r*20,z],[244,z],[244,118]],g,2);
  dot(244,118,3,p);dot(244+r*20,z,3,g);label('R = 5',394,125,p);label('d = '+v,96,z+4);
  return ['단면의 반지름 '+r.toFixed(2),'r² + d² = 25',v===5?'평면이 구에 한 점에서 닿습니다.':v===0?'구의 중심을 지나므로 단면의 넓이가 가장 큽니다.':'중심에서 멀어질수록 단면의 반지름이 작아집니다.'];
 }
 if(key==='library'){
  const arc=(h,k=1)=>Array.from({length:97},(_,n)=>[250+108*k*Math.cos(n*t/192),199-h*36*k*Math.sin(n*t/192)]);
  c.setLineDash([4,5]);path(arc(3),'#b9ccddbb');c.setLineDash([]);
  path(arc(v),g,3,'#ffd48524');
  for(const d of [.33,.66])path(arc(v,d),b,1.4);
  for(let n=1;n<8;n++){const a=n*t/16;path([[250,199],[250+108*Math.cos(a),199-36*v*Math.sin(a)]],n===4?g:b,n===4?2.7:1.1)}
  path([[131,199],[369,199]],p,2);
  label('6 m',250,222,p);label(v.toFixed(1)+' m',405,201-v*18);
  return ['창의 넓이 '+(Math.PI*1.5*v).toFixed(2)+' m²','넓이 = π × 3 × 높이 ÷ 2',v===3?'아치 높이가 폭의 절반이면 반원이 됩니다.':'폭을 그대로 두고 높이를 두 배로 키우면 넓이도 두 배가 됩니다.'];
 }
 if(key==='mathesis'){
  const project=(a,w)=>{
    const r=112+38*w*Math.cos(v*a/2),x=r*Math.cos(a+yaw),z=r*Math.sin(a+yaw),h=38*w*Math.sin(v*a/2);
    return [250+x,116+z*.54-h*.842,z*.842+h*.54];
  };
  const strips=[],steps=128;
  for(let i=0;i<steps;i++){
    const a=t*i/steps,b=t*(i+1)/steps;
    for(let j=0;j<6;j++){
     const u=j/3-1,w=(j+1)/3-1;
     const q=[project(a,u),project(b,u),project(b,w),project(a,w)];
     const z=q.reduce((s,x)=>s+x[2],0)/4;
     strips.push({q,z,j,i});
    }
  }
  strips.sort((a,b)=>a.z-b.z);
  for(const {q,z,j,i} of strips){
   const light=38+z*.12+10*Math.cos(i*t/steps+yaw+.8);
   const tone='hsl(202 41% '+light+'%)';
   path(q.map(x=>x.slice(0,2)),tone,.8,tone);
   if(i%8===0)path([q[0].slice(0,2),q[3].slice(0,2)],'#ffffff50',.7);
   if(j===0||j===5)path((j?q.slice(2):q.slice(0,2)).map(x=>x.slice(0,2)),j&&v!==1?b:g,3.8);
  }
  return [v===1?'가장자리 1개':'가장자리 2개',v===1?'뫼비우스의 띠':'양면을 구분할 수 있는 띠',v===1?'금색 선을 따라가면 두 바퀴를 돈 뒤에 출발점으로 돌아옵니다.':'금색 선을 따라가도 하늘색 선으로 넘어가지 않습니다.'];
 }
 for(let r=25;r<=105;r+=25)ring(250,117,r,r,'#add0d620');
 for(let i=232;i>=0;i--){
  const a=i*rad-.4,r=6.86*Math.sqrt(i),x=250+Math.cos(a)*r,y=117+Math.sin(a)*r;
  c.save();c.translate(x,y);c.rotate(a);ring(0,0,5.5,3.5,'#062138',.65,i<9?g:'hsl('+(164-i*.32)+' 56% '+(60-i*.066)+'%)');c.restore()
 }
 return [v===120?'세 방향으로 모입니다':v===135?'여덟 방향으로 모입니다':v===137.5?'황금각에 가까운 배열':v+'° 간격으로 배치','점 개수 233',v===137.5?'황금각은 약 137.508°입니다. 이 모형에서는 점이 몇 줄에 몰리지 않고 비교적 고르게 퍼집니다.':'한 바퀴와 각도의 비율이 작은 정수의 비가 되면 같은 방향에 점이 반복해서 나타납니다.'];
}
function showLab(g){
 $('aMini').hidden=true;const m=modes[g.id],twist=g.id==='mathesis';
 activity.innerHTML=smallHeader(g.title,g.theme,'aTitleLab')+
 '<p class="aIntro">'+m.intro+'</p><div class="aViz"><canvas id="aGraph" width="1000" height="470" role="img"></canvas></div>'+
 '<div class="aRow"><label for="aValue">'+m.label+'</label><output id="aVal"></output></div>'+
 '<input type="range" id="aValue" min="'+m.min+'" max="'+m.max+'" step="'+m.step+'" value="'+m.start+'">'+
 '<div id="aPresets">'+m.presets.map(([v,n])=>'<button data-v="'+v+'">'+n+'</button>').join('')+'</div>'+
 (twist?'<div class="aRow"><label for="aAngle">모형 회전</label><output id="aDegrees"></output></div><input type="range" id="aAngle" min="-180" max="180" value="-26">':'')+
 '<div class="aConclusion"><strong id="aReading"></strong><span id="aEquation"></span><p id="aWhy"></p></div>'+
 '<div class="aControls"><button data-a="close">실내로</button><button id="aKeep">'+icon('book')+'수첩에 기록</button></div>';
 const slider=$('aValue'),angle=$('aAngle'),graph=$('aGraph'),c=graph.getContext('2d');
 const draw=()=>{
  const v=+slider.value;
  const a=angle?+angle.value:0;
  $('aVal').textContent=v+m.unit;
  if(angle)$('aDegrees').textContent=a+'°';
  const [summary,formula,desc]=experimentArt(c,g.id,v,a*Math.PI/180);
  $('aReading').textContent=summary;$('aWhy').textContent=desc;$('aEquation').textContent=formula;
  graph.setAttribute('aria-label',g.theme+'   '+v+m.unit+'   '+summary);
  all('[data-v]',activity).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===v)));
 };
 slider.oninput=draw;
 if(angle){
   angle.oninput=draw;graph.className='aSpin';
   graph.onpointerdown=e=>{graph.setPointerCapture(e.pointerId);let x=e.clientX,r=+angle.value;
    graph.onpointermove=f=>{if(!graph.hasPointerCapture(f.pointerId))return;angle.value=((r+Math.round((f.clientX-x)*360/graph.clientWidth)+900)%360)-180;draw()};
   };
 }
 all('[data-v]',activity).forEach(b=>b.onclick=()=>{slider.value=b.dataset.v;draw()});
 $('aKeep').onclick=()=>{
   const existing=scratch.get(g.id)??atlas.read().notes[g.id]??'';
   const line=g.theme+'   '+m.label+' '+slider.value+m.unit+' → '+$('aReading').textContent;
   const next=existing.includes(line)?existing:(existing?existing+'\n':'')+line;
   activity.close();
   if(next.length<=1500)scratch.set(g.id,next);
   showJournal(g.id);
   $('aNoteHint').textContent=next.length>1500?'메모가 길어 실험값을 붙이지 못했습니다':'실험값을 확인한 뒤 메모 저장을 누르세요';
   $('aMemo').focus({preventScroll:true});
 };
 draw();activity.showModal();activity.scrollTop=0;
}
activity.addEventListener('click',e=>{if(e.target.closest('[data-a=close]'))activity.close()});

syncAudio();gg.removeAttribute('inert');gg.dataset.idx='0';
if($('cf-dock'))board();
else document.addEventListener('DOMContentLoaded',board,{once:true});

function inspect(key){
 const knot=key==='knot',p=knot?{name:'세잎매듭',en:'Trefoil knot',description:'끈을 한 번도 끊지 않고 매듭을 풀어 볼 수 있을까요? 양끝이 이어진 이 매듭은 아무리 돌려도 고리 하나로 풀리지 않습니다.'}:atlas.byId[key];
 $('pgKnot').hidden=!knot;
 note.querySelector('h2').textContent=p.name;
 note.querySelector('.pg-kicker').textContent=p.en;
 note.querySelector('.pg-copy').textContent=p.description;
 const actions=note.querySelector('.pg-note-actions');actions.replaceChildren();
 function add(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;actions.append(b)}
 if(knot){
  add('다른 각도 보기',()=>{theta+=1.34;tilt+=.71;paintKnot()});add('광장으로',()=>note.close());
 }else{
  add('3D로 이동',()=>launch(key));
  add('공간 안내',()=>{launch(key);api.details(key)});
 }
 note.showModal();if(knot)paintKnot();
}
// Render a round tube along a trefoil with perspective and per-face metal highlights.
const kc=$('pgKnot').querySelector('canvas'),ctx=kc.getContext('2d');
let theta=-.27,tilt=.59,drag=null;
const {cos,sin,PI}=Math;
// The connection is closed. A depth buffer resolves the three crossings.
function paintKnot(){
 const w=kc.width,h=kc.height;
 const out=ctx.createImageData(w,h),arr=out.data,depth=new Float32Array(w*h).fill(-1e3);
 const cy=cos(theta),sy=sin(theta),ct=cos(tilt),st=sin(tilt);
 for(let i=0;i<704;i++){
   const a=i*2*PI/704,X=sin(a)+2*sin(2*a),Y=cos(a)-2*cos(2*a),Z=-sin(3*a);
   const u=cy*X-sy*Z,q=sy*X+cy*Z,v=ct*Y-st*q,z=st*Y+ct*q;
   const scale=52*13/(13-z),x=w/2+u*scale,y=h/2+v*scale,r=scale*.396;
   for(let j=Math.max(0,Math.floor(y-r));j<=Math.min(h-1,y+r);j++){
    const d=(j-y)/r;
    for(let k=Math.floor(x-r);k<=x+r;k++){
     const b=(k-x)/r,s=1-b*b-d*d;
     if(s<0)continue;
     const n=Math.sqrt(s),t=z+.396*n,idx=j*w+k;
     if(t<=depth[idx])continue;depth[idx]=t;
     const light=Math.max(0,n*.58-b*.43-d*.69);
     const rim=1-n,sky=Math.max(0,1-(n*d*2+.52)**2);
     const sheen=(sky**18*.72+light**48+rim**2.2*.88)*206;
     const reflected=Math.max(0,d*n*2)**4;
     const base=light*.67+reflected*.6+n*.06;
     let off=idx*4;
     arr[off++]=74+198*base+sheen;
     arr[off++]=36+157*base+sheen*.97;
     arr[off++]=18+67*base+sheen*.82;
     arr[off]=255
    }
   }
 }
 ctx.putImageData(out,0,0)
}
kc.onpointerdown=e=>{drag=[e.clientX,e.clientY];kc.setPointerCapture(e.pointerId)};
kc.onpointermove=e=>{if(!drag)return;theta+=(e.clientX-drag[0])*.015;tilt+=(e.clientY-drag[1])*.015;drag=[e.clientX,e.clientY];paintKnot()};
kc.onlostpointercapture=kc.onpointercancel=kc.onpointerup=()=>{drag=null};
kc.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();e.stopPropagation();theta+=e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0;tilt+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;paintKnot()}};

})();
