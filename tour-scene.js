
(function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const BPM=92, BAR=240/BPM;
const FILM=!!window.__FILM;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=!FILM&&(matchMedia('(max-width: 760px)').matches||/Mobi|Android/i.test(navigator.userAgent));

/* =============== content =============== */
const HALLS={
  explore:{n:'01',tag:'01 · EXPLORE',ko:'오일러 홀',en:'Euler Hall',sub:'실험실',lead:'직접 움직여 보고, 관계를 발견합니다. 손으로 만지는 실험에서 질문이 시작됩니다.',links:[
    {t:'McKay Math Atelier',d:'중학교부터 고등학교까지, 700개의 수학 실험을 직접 조작하며 개념을 발견하는 실험 공간.',u:'https://atelier.mathmckay.kr'}]},
  design:{n:'02',tag:'02 · DESIGN',ko:'뇌터 홀',en:'Noether Hall',sub:'제작실',lead:'아이디어를 수업에서 바로 쓸 수 있는 재료로 만듭니다.',links:[
    {t:'수작 · SUJAK',d:'도형·함수 그래프를 그리고 A4 학습지를 구성하는 웹 편집기. PDF·Word로 내보낼 수 있습니다.',u:'https://sujak.mathmckay.kr'}]},
  learn:{n:'03',tag:'03 · LEARN',ko:'가우스 홀',en:'Gauss Hall',sub:'도서관',lead:'한 사람 한 사람의 배움을 이해하고, 성장을 곁에서 돕습니다.',links:[
    {t:'McKay Clinic',d:'수학학습과 수학불안을 진단하고 한 사람에게 맞춘 지원을 설계하는 학습 클리닉.',u:'https://mckayclinic.kr'},
    {t:'MATHESIS',d:'수학사 아틀라스 — 시대와 수학자를 따라 수학이 걸어온 길을 탐험합니다.',u:'https://mathesis.mathmckay.kr'},
    {t:'머릿속 책상',d:'수학 앞에서 머리가 하얘지는 순간을 게임으로 옮긴 수학불안 게임.',u:'https://claude.ai/artifact/5XaVt9NgH7wyuv9NKCEaDz'},
    {t:'유레카 연대기',d:'아메스부터 미르자하니까지, 수학자 33명을 만나며 13개 시대를 여행하는 수학사 게임.',u:'https://claude.ai/artifact/1cjb89FXpDjzF3ryB989f5'},
    {t:'몬티홀 딜레마 실험실',d:'바꿀까, 그대로 둘까? 직관과 확률이 부딪히는 순간을 직접 실험합니다.',u:'https://mathmckay.kr/api/workspace/web-apps/506d9654-ccbc-4e42-8bf8-790f900da420/run'}]},
  reflect:{n:'04',tag:'04 · REFLECT',ko:'파스칼 홀',en:'Pascal Hall',sub:'생각의 서가',lead:'주장과 근거를 나란히 놓고, 새로운 질문을 만납니다. 호숫가의 조용한 서가입니다.',links:[
    {t:'생각의 지도',d:'주장과 근거를 나란히 놓고 생각의 연결을 살펴보는 칼럼 공간.',u:'https://mckay-ideas-atlas.mckaykim.chatgpt.site'},
    {t:'연구방법 길잡이',d:'연구 질문에서 설계·분석까지, 교육 연구의 방법을 차근차근 안내합니다.',u:'https://method.mathmckay.kr'}]},
  main:{n:'M',tag:'FOUNDERS HALL',ko:'파운더스 홀',en:'Founders Hall',sub:'대학 본부',lead:'탐구 ↔ 설계 ↔ 배움 ↔ 성찰. 네 공간은 한 방향의 순서가 아니라 서로 오가며 이어집니다. 시계탑은 그 연결의 한가운데에 서 있습니다.',links:[
    {t:'McKay Nexus',d:'연구·교육·생각·실천을 잇는 McKay의 본부. 연구, 강의, e-Book, 칼럼과 모든 공간이 여기서 이어집니다.',u:'https://mathmckay.kr'}]}
};
// ancillary buildings: drawer-only (no pins), opened by clicking the building
Object.assign(HALLS,{
  science:{n:'S',tag:'KEPLER HALL',ko:'케플러 홀',en:'Kepler Hall',sub:'실험실 · 옥상 관측 돔',lead:'오일러 홀에서 생긴 질문을 실험과 관측으로 확인하는 곳입니다. 옥상의 작은 돔에서는 맑은 밤마다 별을 봅니다.',links:[]},
  music:{n:'C',tag:'ARIA HALL',ko:'아리아 홀',en:'Aria Hall',sub:'대강당',lead:'입학식과 졸업식, 정기 연주회가 열리는 대강당입니다. 교가 「빛을 따라 걷는 길」이 가장 크게 울리는 곳.',links:[]},
  museum:{n:'A',tag:'ESCHER HALL',ko:'에셔 홀',en:'Escher Hall',sub:'원형 전시실',lead:'돔 아래 원형 전시실과 두 개의 갤러리. 수학과 예술이 만나는 전시가 계절마다 바뀝니다.',links:[]},
  engineering:{n:'E',tag:'BRUNEL HALL',ko:'브루넬 홀',en:'Brunel Hall',sub:'메이커 스튜디오',lead:'유리 스튜디오와 톱니 지붕 작업장. 뇌터 홀에서 그린 아이디어를 실제로 만들어 봅니다.',links:[]},
  intl:{n:'I',tag:'MERIDIAN HALL',ko:'메리디언 홀',en:'Meridian Hall',sub:'게스트하우스',lead:'멀리서 온 연구자와 방문 학생이 머무는 집. 저녁마다 라운지에 불이 켜집니다.',links:[]}
});

HALLS.design.links.push(
 {t:'McKay Pedagogy',d:'교육학에 기반한 수업 설계와 활동 자료 제작',u:'https://pedagogy.mathmckay.kr'},
 {t:'McKAY 채점실',d:'PDF 수행평가와 루브릭을 연결하는 평가 공간',u:'https://pdfgrader.mathmckay.kr'});
HALLS.reflect.links[0].u='https://ideas.mathmckay.kr';
Object.assign(HALLS,{
 garden:{n:'05',tag:'GARDEN OF KNOWLEDGE',ko:'학문의 정원',en:'Knowledge Garden',sub:'열두 세계의 광장',lead:'열두 공간이 황금 궤도 조형물을 중심으로 연결됩니다. 회랑과 반영 연못을 지나 나만의 탐구를 시작하세요.',links:[{t:'McKay Universe',d:'탐구와 설계 및 연구와 일상을 연결하는 전체 지도',u:'https://mathmckay.kr/#/universe'},{t:'McKay Campus',d:'캠퍼스 소개와 세 공간의 이야기',u:'https://campus.mathmckay.kr'}]},
 research:{n:'06',tag:'TURING HALL',ko:'튜링 홀',en:'Turing Hall',sub:'연구실과 유리 연결 복도',lead:'연구소에서 서재까지 유리 복도가 이어집니다. 교실의 질문을 함께 검토하고 연구 설계와 교육 AI 실험으로 확장합니다.',links:[{t:'연구방법 길잡이',d:'연구 질문부터 설계와 분석까지',u:'https://method.mathmckay.kr'},{t:'교사 공동연구 sLLM',d:'교실 실행연구와 소형 언어 모델 공동연구',u:'https://sllm.mathmckay.kr'},{t:'McKay Ideas',d:'주장과 근거를 연결하는 생각의 지도',u:'https://ideas.mathmckay.kr'}]},
 study:{n:'07',tag:'THE RESEARCH STUDY',ko:'수학교육 연구 서재',en:'Research Study',sub:'직접 둘러보는 3D 실내',lead:'나무 책장과 연구 책상 및 연구 설계 보드가 있는 공간입니다. 창 너머 정원의 빛 아래 하나의 질문에 머무릅니다.',links:[{t:'MATHESIS',d:'수학자와 개념의 역사를 탐험합니다',u:'https://mathesis.mathmckay.kr'},{t:'McKay Nexus',d:'연구와 수업 및 기록이 모이는 중심',u:'https://mathmckay.kr'}]},
 botanica:{n:'08',tag:'BOTANICA CONSERVATORY',ko:'보타니카 온실',en:'Botanica',sub:'식물과 빛의 정원',lead:'유리 지붕 아래 식물이 자라고 빛이 머무릅니다. 관찰과 돌봄이 배움으로 이어지는 온실입니다.',links:[{t:'BOTANICA',d:'식물을 키우고 교배하며 나만의 식물 왕국을 만듭니다',u:'https://botanica.mathmckay.kr'}]},
 commons:{n:'09',tag:'CEDAR HALL',ko:'시더 홀',en:'Cedar Hall',sub:'일상을 정돈하는 공간',lead:'테라스에서 잠시 쉬면서 학교 업무와 일상의 재정을 살펴봅니다. 연구를 지탱하는 생활의 리듬을 정돈합니다.',links:[{t:'Deskmate',d:'시간표와 학사일정 및 학교 업무를 돕습니다',u:'https://deskmate.mathmckay.kr'},{t:'McKay Finance',d:'수입과 지출을 살피는 개인 재정 공간',u:'https://finance.mathmckay.kr'}]}
});
for(const p of window.McKayDistrictData.places)HALLS[p.id]={...p};
const ORDER=['mathesis','student','library','residence','wellbeing','explore','design','learn','reflect','main','garden','research','study','botanica','commons'];


// lyrics: [start second, line] — timed to the sung version
const LYR=[["1절"], [13.2, "새벽 안개 걷히는 언덕 위에"], [18.4, "작은 창마다 불이 켜지면"], [23.2, "낯선 이름의 우리가 모여"], [28.2, "같은 하늘 아래 꿈을 펼친다"], [33.5, "물음 하나 가슴에 품고"], [37.8, "서툰 걸음도 두렵지 않아"], ["후렴"], [47.5, "빛을 따라 걷는 길 위에서"], [52.7, "함께라서 더 멀리 가는 길"], [57.2, "어제의 나를 넘어 오늘을 노래해"], [62.0, "우리의 내일이 여기서 빛나리"], ["2절"], [84.9, "푸른 잔디 위 흩어진 웃음"], [90.7, "도서관 창에 기댄 오후"], [95.4, "넘어진 날엔 손을 내밀고"], [99.8, "다시 일어나 하늘을 본다"], [105.1, "작은 불씨가 모여서"], [109.5, "꺼지지 않는 등불이 되네"], ["후렴"], [119.3, "빛을 따라 걷는 길 위에서"], [124.3, "함께라서 더 멀리 가는 길"], [128.8, "어제의 나를 넘어 오늘을 노래해"], [133.6, "우리의 내일이 여기서 빛나리"], ["브리지"], [139.3, "시간이 흘러 저마다의 길 위에서"], [147.5, "이 노래를 다시 부를 때"], [152.6, "기억해 줘, 함께 빛났던 날들"], [157.5, "우리는 언제나 여기서 시작돼"], ["마지막 후렴"], [167.0, "빛을 따라 걷는 길 위에서"], [171.9, "함께라서 더 멀리 가는 길"], [176.4, "어제의 나를 넘어 내일을 노래해"], [181.1, "우리의 이름이 영원히 빛나리"], [196.6, "룩스 인 쿠아에렌도, 빛을 따라서"], [209, null]];

/* =============== crest =============== */
function crestSVG(p){
  const G='url(#'+p+'g)';
  let leaves='',stems='',i=0;
  for(const side of [-1,1]){
    let d='';
    for(let k=0;k<=40;k++){const th=.3+k*(2.05/40);const x=200+side*150*Math.sin(th),y=252+150*Math.cos(th);d+=(k?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);}
    stems+=`<path class="draw" pathLength="1" d="${d}" fill="none" stroke="${G}" stroke-width="2.4" stroke-linecap="round"/>`;
    for(let k=0;k<12;k++){
      const th=.42+k*(1.85/11), x=200+side*150*Math.sin(th), y=252+150*Math.cos(th);
      const tang=Math.atan2(-Math.sin(th),side*Math.cos(th))*180/Math.PI;
      const rx=14-k*.45;
      for(const o of [-1,1]){
        const a=tang+o*side*34;
        leaves+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"><ellipse class="leaf" style="--i:${i++}" cx="${(rx*.85).toFixed(1)}" cy="0" rx="${rx.toFixed(1)}" ry="${(rx*.4).toFixed(1)}" fill="${G}" stroke="#6b5220" stroke-width=".7"/></g>`;
      }
    }
  }
  const star=(cx,cy,R,r,n)=>{let s='';for(let k=0;k<2*n;k++){const a=-Math.PI/2+k*Math.PI/n,rr=k%2?r:R;s+=(k?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1);}return s+'Z';};
  let rays='';for(let k=0;k<16;k++){const a=k*Math.PI/8,r0=19,r1=k%2?31:39;rays+=`M${(200+r0*Math.cos(a)).toFixed(1)} ${(224+r0*Math.sin(a)).toFixed(1)}L${(200+r1*Math.cos(a)).toFixed(1)} ${(224+r1*Math.sin(a)).toFixed(1)}`;}
  const shield='M110 125H290V245C290 320 245 360 200 386C155 360 110 320 110 245Z';
  const inner='M120 135H280V245C280 313 240 349 200 372C160 349 120 313 120 245Z';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480" role="img" aria-label="맥케이 대학교 문장">
<defs>
<linearGradient id="${p}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e6a8"/><stop offset=".45" stop-color="#c9a44c"/><stop offset=".7" stop-color="#8f6d27"/><stop offset="1" stop-color="#e8cf8a"/></linearGradient>
<radialGradient id="${p}n" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#26497a"/><stop offset="1" stop-color="#0b1c36"/></radialGradient>
<linearGradient id="${p}s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff8dc" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="${p}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf3dc"/><stop offset="1" stop-color="#e3d0a0"/></linearGradient>
<clipPath id="${p}c"><path d="${shield}"/></clipPath>
<path id="${p}arc" d="M52 150A150 150 0 0 1 348 150"/>
<path id="${p}rb" d="M70 421Q200 449 330 421"/>
</defs>
${stems}${leaves}
<path class="fillg" d="${shield}" fill="url(#${p}n)"/>
<path class="fillg" d="M120 135H280V178H120Z" fill="#0a1830"/>
<g class="fillg" fill="${G}"><path d="${star(160,157,9,3.6,5)}"/><path d="${star(200,157,9,3.6,5)}"/><path d="${star(240,157,9,3.6,5)}"/></g>
<g class="rays"><path d="${rays}" stroke="${G}" stroke-width="2.2" stroke-linecap="round"/><path d="${star(200,224,22,8,8)}" fill="${G}"/><circle cx="200" cy="224" r="4.5" fill="#0b1c36"/></g>
<g class="fillg"><path d="M200 280C188 272 166 270 148 276V318C166 312 188 314 200 322Z" fill="url(#${p}p)" stroke="${G}" stroke-width="2"/><path d="M200 280C212 272 234 270 252 276V318C234 312 212 314 200 322Z" fill="url(#${p}p)" stroke="${G}" stroke-width="2"/>
<path d="M158 286C172 283 185 284 194 289M158 296C172 293 185 294 194 299M158 306C172 303 185 304 194 309M242 286C228 283 215 284 206 289M242 296C228 293 215 294 206 299M242 306C228 303 215 304 206 309" stroke="#a9873c" stroke-width="1.2" fill="none"/></g>
<path class="draw" pathLength="1" d="M120 178H280" stroke="${G}" stroke-width="2.4" fill="none"/>
<path class="draw" pathLength="1" d="${inner}" fill="none" stroke="${G}" stroke-width="1.6"/>
<path class="draw" pathLength="1" d="${shield}" fill="none" stroke="${G}" stroke-width="7" stroke-linejoin="round"/>
<g clip-path="url(#${p}c)"><rect class="shine" x="-150" y="90" width="120" height="320" fill="url(#${p}s)" opacity="0"/></g>
<text class="ttl" font-family="Cinzel,Georgia,serif" font-weight="700" font-size="25" letter-spacing="3" fill="${G}"><textPath href="#${p}arc" startOffset="50%" text-anchor="middle">McKAY UNIVERSITY</textPath></text>
<g class="rib"><path d="M64 404L28 410L43 425L30 441L62 434Z" fill="#0d2240" stroke="${G}" stroke-width="1.6"/><path d="M336 404L372 410L357 425L370 441L338 434Z" fill="#0d2240" stroke="${G}" stroke-width="1.6"/>
<path d="M64 400Q200 428 336 400L340 432Q200 460 60 432Z" fill="#14305a" stroke="${G}" stroke-width="2"/></g>
<text class="motto" font-family="Cinzel,Georgia,serif" font-weight="600" font-size="15.5" letter-spacing="2.5" fill="#ecd593"><textPath href="#${p}rb" startOffset="50%" text-anchor="middle">LUX · IN · QUAERENDO</textPath></text>
<text class="est" x="200" y="472" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="13" letter-spacing="5" fill="${G}">EST · MMXXVI</text>
</svg>`;
}
$$('[data-crest]').forEach(el=>{el.innerHTML=crestSVG('c'+el.dataset.crest);});

/* The founder's study: original full-colour 2D professor artwork. */
/* =============== audio =============== */
let audio=null, audioURL='', themeBytes=null;
try{
  audioURL='assets/campus-20261026/anthem.mp3';
  audio=new Audio(audioURL);audio.loop=false;audio.preload='auto';audio.volume=.85;
}catch(e){console.warn('theme audio',e);}
const fmt=s=>{s=Math.max(0,s|0);return (s/60|0)+':'+String(s%60).padStart(2,'0');};
function setPP(){
  const silentFilm=musicOff&&document.body.classList.contains('cine');const on=silentFilm?$('#filmPause')?.getAttribute('aria-pressed')!=='true':audio&&!audio.paused;
  $('#pp').innerHTML=on?'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z"/></svg>':'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11l9-5.5z"/></svg>';
  $('#pp').setAttribute('aria-label',on?'영상과 음악 일시정지':'영상과 음악 재생');
}
function play(){ if(!audio) return; audio.play().then(setPP).catch(()=>{if(mode==='tour'&&audio.paused&&document.getElementById('filmPause')?.getAttribute('aria-pressed')!=='true'){musicOff=true;updOff();TOURAPI.music?.(false);}setPP();}); }
// anthem sections (song seconds) — jumping to one also moves the campus film to the matching shot
const SECS=[['전주',0],['1절',12.4],['후렴',46.7],['간주',66.5],['2절',84.1],['후렴',118.5],['브리지',138.5],['마지막 후렴',166.2],['후주',196]];
const secAt=t=>{let i=0;while(i<SECS.length-1&&t>=SECS[i+1][1]-.05)i++;return i;};
// musicOff: anthem switched off — the film then runs on its own clock; otherwise the film follows the song (pause = pause)
let musicOff=false,scrubbing=false;const TOURAPI={seek:null,music:null,pos:null,finish:null};
// where the film/song is now: the song clock, or the film clock while the anthem is switched off
function songTime(){const p=musicOff&&TOURAPI.pos?TOURAPI.pos():null;return p!=null?p:audio?audio.currentTime:0;}
const songDur=()=>Number.isFinite(audio?.duration)&&audio.duration>0?audio.duration:window.McKayFilm.END;
if(audio){const duration=()=>{window.McKayFilm.setDuration(audio.duration);$('#plSeek').setAttribute('aria-valuemax',String(songDur()));};audio.addEventListener('loadedmetadata',duration);audio.addEventListener('durationchange',duration);audio.addEventListener('ended',()=>{TOURAPI.finish?.();setPP();});}
function paintBar(t){const p=(t/songDur()*100).toFixed(2)+'%';$('#plBar').style.width=p;$('#plKnob').style.left=p;}
// scrubbing: move song and film together without changing play/pause
function scrubSeek(t){if(!audio)return;t=Math.max(0,Math.min(t,songDur()-.5));if(!musicOff)audio.currentTime=t;TOURAPI.seek&&TOURAPI.seek(t);}
function seekSong(t){if(!audio)return;t=Math.max(0,Math.min(t,songDur()-.5));
  if(!musicOff){audio.currentTime=t;if(audio.paused)play();}
  TOURAPI.seek&&TOURAPI.seek(t);updOff();}
function setMusic(on){if(!audio)return;musicOff=!on;if(on){TOURAPI.music&&TOURAPI.music(true);play();}else{audio.pause();setPP();TOURAPI.music&&TOURAPI.music(false);}updOff();}
function updOff(){const b=$('#off');b.setAttribute('aria-pressed',String(musicOff));b.setAttribute('aria-label',musicOff?'교가 켜기':'교가 끄기');b.querySelector('span').textContent=musicOff?'교가 켜기':'교가 끄기';b.querySelector('.w').style.display=musicOff?'none':'';b.querySelector('.x').style.display=musicOff?'':'none';}
$('#pp').onclick=()=>{ if(!audio) return; if(musicOff){if(document.body.classList.contains('cine'))$('#filmPause')?.click();else setMusic(true);return;} audio.paused?play():(audio.pause(),setPP()); };
$('#off').onclick=()=>setMusic(musicOff);
$('#nextSec').onclick=()=>{const i=secAt(songTime());if(i<SECS.length-1)seekSong(SECS[i+1][1]);};
$('#prevSec').onclick=()=>{const t=songTime(),i=secAt(t);seekSong(t-SECS[i][1]>2.5||i===0?SECS[i][1]:SECS[i-1][1]);};
{const bar=$('#plSeek'),tip=$('#plTip');
 SECS.forEach(([n,t],i)=>{if(!i)return;const k=document.createElement('i');k.className='tk';k.style.left=(t/window.McKayFilm.END*100).toFixed(2)+'%';bar.appendChild(k);});
 const at=e=>{const r=bar.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*songDur();};
 const showTip=t=>{tip.textContent=SECS[secAt(t)][0]+' · '+fmt(t);tip.style.left=(t/songDur()*100).toFixed(2)+'%';};
 let drag=false,last=0;
 const scrubTo=(t,final)=>{showTip(t);paintBar(t);const now=performance.now();if(final||now-last>50){last=now;scrubSeek(t);}};
 bar.addEventListener('pointerdown',e=>{drag=true;scrubbing=true;try{bar.setPointerCapture(e.pointerId);}catch(_){}bar.classList.add('drag');scrubTo(at(e),true);});
 bar.addEventListener('pointermove',e=>{if(drag)scrubTo(at(e));else showTip(at(e));});
 const end=e=>{if(!drag)return;drag=false;scrubTo(at(e),true);scrubbing=false;bar.classList.remove('drag');};
 bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end);
 bar.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();scrubSeek(songTime()+5);}else if(e.key==='ArrowLeft'){e.preventDefault();scrubSeek(songTime()-5);}});}
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,select,[contenteditable="true"],[role="slider"]'))return;
  if(e.key===' '&&!(e.target.closest&&e.target.closest('button,a'))){e.preventDefault();$('#pp').click();}
  else if(e.key==='PageDown'||(e.key==='ArrowRight'&&e.shiftKey)){e.preventDefault();$('#nextSec').click();}
  else if(e.key==='PageUp'||(e.key==='ArrowLeft'&&e.shiftKey)){e.preventDefault();$('#prevSec').click();}});
if(!audio){ $('#player').hidden=true; }

/* lyrics */
const lyrEl=$('#lyr'); const lyrLines=[];
LYR.forEach((r,ix)=>{
  if(r.length===1){const li=document.createElement('li');li.className='sec';const b=document.createElement('button');b.type='button';b.textContent=r[0];
    let nt=0;for(let j=ix+1;j<LYR.length;j++){if(LYR[j].length===2){nt=LYR[j][0];break;}}b.title=r[0]+'부터 듣기';b.onclick=()=>seekSong(Math.max(0,nt-.8));li.appendChild(b);lyrEl.appendChild(li);return;}
  if(r[1]===null) return;
  let next=null; for(let j=ix+1;j<LYR.length;j++){ if(LYR[j].length===2){next=LYR[j][0];break;} }
  const li=document.createElement('li');li.className='ln';li.textContent=r[1];lyrEl.appendChild(li);
  lyrLines.push({a:r[0],b:Math.min(next??r[0]+6,r[0]+9),el:li});
});
function updLyrics(t){
  for(const L of lyrLines){
    const p=Math.min(1,Math.max(0,(t-L.a)/(L.b-L.a-0.25)));
    const now=t>=L.a&&t<L.b;
    L.el.classList.toggle('now',now); L.el.classList.toggle('done',t>=L.b);
    L.el.style.setProperty('--p',(now?p*100:t>=L.b?100:0).toFixed(1)+'%');
    if(now && !L.seen && !$('#anthemV').hidden){ L.seen=true; L.el.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'}); }
    if(!now) L.seen=false;
  }
}
$('#aPlay').onclick=()=>{ if(!audio) return; audio.currentTime=0; play(); };

/* download: zip inside Claude viewer (mp3 not on its list), plain mp3 file elsewhere */
function crc32(u8){let c,t=crc32.t;if(!t){t=crc32.t=new Uint32Array(256);for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}}c=0xFFFFFFFF;for(let i=0;i<u8.length;i++)c=t[(c^u8[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
function zipOne(name,data){
  const nm=new TextEncoder().encode(name), crc=crc32(data), sz=data.length;
  const lh=new DataView(new ArrayBuffer(30)); lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(8,0,true);lh.setUint32(14,crc,true);lh.setUint32(18,sz,true);lh.setUint32(22,sz,true);lh.setUint16(26,nm.length,true);
  const ch=new DataView(new ArrayBuffer(46)); ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0x0800,true);ch.setUint32(16,crc,true);ch.setUint32(20,sz,true);ch.setUint32(24,sz,true);ch.setUint16(28,nm.length,true);ch.setUint32(42,0,true);
  const cdOff=30+nm.length+sz, cdLen=46+nm.length;
  const end=new DataView(new ArrayBuffer(22)); end.setUint32(0,0x06054b50,true);end.setUint16(8,1,true);end.setUint16(10,1,true);end.setUint32(12,cdLen,true);end.setUint32(16,cdOff,true);
  return new Blob([lh,nm,data,ch,nm,end],{type:'application/zip'});
}
$('#aDown').onclick=async()=>{
  const msg=$('#aMsg');
  if(!themeBytes){msg.textContent='음원 준비 중';try{const response=await fetch(audioURL);if(!response.ok)throw new Error('audio unavailable');themeBytes=new Uint8Array(await response.arrayBuffer());}catch(_){msg.textContent='음원을 불러오지 못했습니다. 다시 시도해 주세요.';return;}}
  const fname='McKay-교가-빛을따라걷는길.mp3';
  let dl=null;
  if(window.claude&&typeof window.claude.use==='function'){ msg.textContent='내려받기 준비 중…'; try{dl=await window.claude.use('downloads');}catch(e){dl=null;} }
  if(dl){
    try{ await dl.save({filename:'McKay-교가.zip',data:zipOne(fname,themeBytes)}); msg.textContent='저장했습니다. 압축 파일 안에 MP3가 들어 있습니다.'; }
    catch(e){ msg.textContent=e&&e.code==='declined'?'내려받기를 취소했습니다.':'이 화면에서는 내려받기를 쓸 수 없습니다.'; }
    return;
  }
  const a=document.createElement('a'); a.href=audioURL; a.download=fname; document.body.appendChild(a); a.click(); a.remove();
  msg.textContent='MP3 파일을 내려받았습니다.';
};

/* =============== sheets & drawer =============== */
function fillLinks(box,h){
  box.innerHTML='';
  h.links.forEach(L=>{
    const el=document.createElement(L.u?'a':'div'); el.className='dest';
    if(L.u){el.href=L.u;el.target='_blank';el.rel='noopener noreferrer';}
    el.innerHTML=`<span class="t"></span><span class="d"></span>${L.u?'<span class="u"></span><span class="ar" aria-hidden="true">↗</span>':''}`;
    el.querySelector('.t').textContent=L.t;
    if(L.p){const s=document.createElement('span');s.className='pend';s.textContent=L.p;el.querySelector('.t').appendChild(s);}
    el.querySelector('.d').textContent=L.d;
    if(L.u){el.querySelector('.u').textContent=L.u.replace('https://','');el.setAttribute('aria-label',L.t+' (새 탭에서 열기)');}
    box.appendChild(el);
  });
}
const gGrid=$('#gGrid');
const quick=document.createElement('div');quick.id='newSpaces';quick.setAttribute('aria-label','새 공간 바로가기');
quick.innerHTML='<span>새로운 공간</span>'+[['mathesis','마테시스 홀'],['student','아고라 홀'],['library','히파티아 홀'],['residence','린든 홀'],['wellbeing','헤이븐 홀'],['garden','학문의 정원'],['study','3D 서재']].map(([k,n])=>`<button type="button" data-visit="${k}">${n}</button>`).join('');
document.body.appendChild(quick);
quick.querySelectorAll('button').forEach(b=>b.onclick=()=>{closeSheets();visit(b.dataset.visit);});
const surroundingsButton=document.createElement('button');surroundingsButton.textContent='학교 주변';surroundingsButton.onclick=()=>viewSurroundings('surroundings');quick.append(surroundingsButton);

[...ORDER,...Object.keys(HALLS).filter(k=>!ORDER.includes(k))].forEach(k=>{
  const h=HALLS[k]; const c=document.createElement('article'); c.className='card';c.dataset.campusId=k;
  c.innerHTML=`<div class="d-tag"></div><h3></h3><p class="cl"></p><button type="button" class="go">3D 캠퍼스에서 이 건물 보기 →</button><div></div>`;
  c.querySelector('.d-tag').textContent=h.tag; c.querySelector('h3').textContent=h.ko+' · '+h.sub; c.querySelector('.cl').textContent=h.lead;
  c.querySelector('.go').onclick=()=>{closeSheets();visit(k);};
  fillLinks(c.lastElementChild,h); gGrid.appendChild(c);
});
let lastFocus=null;const sheetInert=new Map();
function clearSheetInert(){for(const [el,was] of sheetInert)el.inert=was;sheetInert.clear();}
function openSheet(id){closeDrawer();const alreadyOpen=$$('.veil').some(v=>!v.hidden);if(!alreadyOpen)lastFocus=document.activeElement;clearSheetInert();$$('.veil').forEach(v=>v.hidden=v.id!==id);const active=$('#'+id);for(const el of document.body.children){if(el===active||el.tagName==='SCRIPT')continue;sheetInert.set(el,el.inert);el.inert=true;}setNav(id==='guideV'?'guide':'anthem');active.querySelector('.x')?.focus();if(id==='anthemV'&&audio)updLyrics(audio.currentTime);}
function closeSheets(){const was=$$('.veil').some(v=>!v.hidden);$$('.veil').forEach(v=>v.hidden=true);clearSheetInert();setNav(mode==='tour'?'tour':'free');if(was&&lastFocus?.isConnected&&!lastFocus.closest('[hidden]'))lastFocus.focus();}
addEventListener('keydown',e=>{if(e.key!=='Tab')return;const active=$$('.veil').find(v=>!v.hidden);if(!active)return;const controls=[...active.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]')].filter(el=>!el.disabled&&!el.hidden&&el.getClientRects().length);const first=controls[0],last=controls[controls.length-1];if(e.shiftKey&&(document.activeElement===first||!active.contains(document.activeElement))){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}});
$$('.veil').forEach(v=>{v.addEventListener('click',e=>{if(e.target===v||e.target.closest('[data-close]'))closeSheets();});});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')){closeSheets();closeDrawer();}});
function openDrawer(k){
  $('#drawer').scrollTop=0;const h=HALLS[k]; $('#dTag').textContent=h.tag; $('#dTitle').textContent=h.ko; $('#dEn').textContent=h.en+' · '+h.sub; $('#dLead').textContent=h.lead;
  fillLinks($('#dList'),h);
  const act=$('#dAct'); act.innerHTML='';
  if(k==='main'||k==='music'){const b=document.createElement('button');b.className='btn pri';b.type='button';b.textContent='♪ 교가 듣기';b.onclick=()=>openSheet('anthemV');act.appendChild(b);}
  if(k==='study'||k==='research'){const b=document.createElement('button');b.className='btn pri';b.type='button';b.textContent='3D 서재 안으로';b.onclick=()=>visit('study');act.appendChild(b);}
  const b2=document.createElement('button');b2.className='btn';b2.type='button';b2.textContent='모든 공간 보기';b2.onclick=()=>openSheet('guideV');act.appendChild(b2);
  $('#drawer').hidden=false;window.McKayJourney?.arrive(k);
}
function closeDrawer(){ $('#drawer').hidden=true; }
$('#dClose').onclick=closeDrawer;

/* nav */
let mode='intro';
function setNav(a){ $$('#nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.act===a))); }
$$('#nav button').forEach(b=>b.onclick=()=>{
  const a=b.dataset.act;
  if(a==='guide') openSheet('guideV');
  else if(a==='anthem') openSheet('anthemV');
  else if(a==='tour'){ closeSheets(); window.McKayVisit.tour(true); }
  else { closeSheets(); startFree(); }
});
$('#brand').onclick=e=>{e.preventDefault();closeSheets();closeDrawer();startTour();};
$('#skipTour').onclick=()=>window.McKayVisit.stop();

/* =============== 3D =============== */
const renderParams=new URLSearchParams(location.search);
const HAS3D=renderParams.get('view')!=='film2d' && typeof THREE!=='undefined' && THREE.OrbitControls && THREE.Sky;
let renderer=null;
// Some integrated graphics and embedded browsers reject the high-performance context.
// Retry with conservative context attributes before offering the illustrated player.
if(HAS3D){
 const configurations=renderParams.get('render')==='compat'?[{antialias:false,powerPreference:'default'}]:[{antialias:true,powerPreference:'high-performance'},{antialias:false,powerPreference:'default'}];
 for(const config of configurations){try{renderer=new THREE.WebGLRenderer({canvas:$('#gl'),...config,preserveDrawingBuffer:FILM});break;}catch(e){renderer=null;}}
}
document.body.dataset.renderMode=renderer?'3d':'2d';
const renderMode=document.createElement('div');renderMode.id='renderMode';renderMode.setAttribute('role','status');
const renderLabel=document.createElement('strong');renderLabel.textContent=renderer?'실시간 3D':'2D 대체 화면';renderMode.append(renderLabel);
if(!renderer){const retry=document.createElement('a'),url=new URL(location.href);if(url.searchParams.get('view')==='film2d')url.searchParams.set('view','people');url.searchParams.set('render','compat');retry.href=url.href;retry.textContent='3D 다시 열기';renderMode.append(retry);}
document.body.append(renderMode);
let startTour=()=>{}, startFree=()=>{}, visit=k=>openDrawer(k), setTOD=()=>{}, viewSurroundings=()=>{};
if(!renderer){
  document.body.classList.add('illustrated-tour');
  const d=document.createElement('div');d.id='nogl';d.innerHTML='<img src="assets/campus-20261026/campus.webp" alt="McKay 가상 캠퍼스"><canvas id="illustratedFilm" aria-label="교가에 맞춰 이어지는 캠퍼스 영상"></canvas><div class="fallback-welcome"><span>McKAY UNIVERSITY / CAMPUS FILM</span><h1>질문에서 시작해<br>배움으로 이어지다.</h1><p>빛이 머무는 캠퍼스에서 연구자의 서재까지<br>교가의 마지막 여운까지 캠퍼스를 함께 걸어 보세요.</p><button id="fallbackPlay" type="button">캠퍼스 영상 보기 ▶</button><button id="fallbackGuide" type="button">공간 안내 ↗</button></div>';document.body.appendChild(d);
  const toolsPanel=document.createElement('div');toolsPanel.id='sceneTools';toolsPanel.innerHTML='<label class="chapter-control"><span>장면</span><select id="chapterSelect" aria-label="투어 장면 바로가기"></select></label><button id="filmPause" type="button" aria-pressed="false">투어 일시정지</button><button id="fullScreen" type="button">전체화면</button><a href="/">소개로</a><span id="qualityStatus" role="status">일러스트 영상</span>';document.body.appendChild(toolsPanel);
  const F=window.McKayFilm,shots=F.shots(),canvas=$('#illustratedFilm'),film=F.createIllustration(canvas,reduce);
  const renderHelp=document.createElement('p');renderHelp.className='render-help';renderHelp.textContent=renderParams.get('view')==='film2d'?'일러스트 영상이 선택되어 있습니다. 3D 다시 열기에서 캠퍼스의 인물을 확인할 수 있습니다.':'이 브라우저에서 3D를 시작하지 못해 일러스트를 표시하고 있습니다. 3D 다시 열기를 이용해 주세요.';d.querySelector('.fallback-welcome').append(renderHelp);
  let position=F.START,paused=false,index=-1,last=performance.now(),lastPaint=0;
  const size=()=>{const scale=Math.min(devicePixelRatio||1,2,1920/innerWidth);canvas.width=Math.round(innerWidth*scale);canvas.height=Math.round(innerHeight*scale);film.render(position,true);};size();addEventListener('resize',size);
  shots.forEach((s,i)=>{const option=document.createElement('option');option.value=i;option.textContent=String(i+1).padStart(2,'0')+' '+s.k;$('#chapterSelect').append(option);});
  function title(i){index=i;const s=shots[i];$('#chapterSelect').value=i;$('#l3e').textContent=s.e;$('#l3k').textContent=s.k;$('#l3k').classList.toggle('sc',!!s.sc);$('#l3s').textContent=s.s;window.McKayCaptions.fit();$('#l3').classList.add('on');}
  function pause(on){paused=on;if(audio&&!musicOff){if(on)audio.pause();else play();}$('#filmPause').textContent=on?'투어 계속 보기':'투어 일시정지';$('#filmPause').setAttribute('aria-pressed',String(on));setPP();}
  startTour=(keep)=>{closeDrawer();closeSheets();mode='tour';setNav('tour');document.body.classList.add('cine');position=keep?Math.max(F.START,audio?.currentTime||F.START):F.START;index=-1;paused=false;if(!musicOff&&audio&&!keep)audio.currentTime=F.START;pause(false);$('#hint').hidden=true;$('#filmEnd')?.remove();};
  startFree=()=>{film.stop();mode='free';setNav('free');document.body.classList.remove('cine');$('#l3').classList.remove('on');$('#filmEnd')?.remove();};
  viewSurroundings=key=>{const v=window.McKaySurroundings.views[key];if(!v)return;if($('#surroundingsSelect'))$('#surroundingsSelect').value=key;startFree();closeDrawer();d.classList.add('landscape-preview');d.querySelector('img').src='assets/surroundings-20261102/'+v.poster+'.webp';d.querySelector('img').alt=v.title;$('#qualityStatus').textContent=v.title+' / 2D 미리보기';};
  visit=k=>{if(!Object.hasOwn(HALLS,k))return;startFree();d.classList.remove('landscape-preview');const art=k==='study'?'study':k==='research'?'research-house':'campus';d.querySelector('img').src=HALLS[k].poster||'assets/campus-20261026/'+art+'.webp';d.querySelector('img').alt=HALLS[k].ko+' 공간 일러스트';openDrawer(k);};
  $('#fallbackGuide').onclick=()=>openSheet('guideV');$('#fallbackPlay').onclick=()=>window.McKayVisit.tour(true);
  $('#filmPause').onclick=()=>{if(mode==='tour')pause(!paused);};
  $('#chapterSelect').onchange=e=>{const s=shots[Number(e.target.value)];if(!s)return;if(mode!=='tour'){window.McKayVisit.tour(true,s.t);return}position=s.t;$('#filmEnd')?.remove();if(audio&&!musicOff)audio.currentTime=s.t;pause(false);};
  $('#fullScreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch(_){$('#qualityStatus').textContent='전체화면을 지원하지 않는 브라우저입니다';}};
  addEventListener('fullscreenchange',()=>{$('#fullScreen').textContent=document.fullscreenElement?'전체화면 종료':'전체화면';});
  TOURAPI.seek=t=>{if(mode!=='tour')startTour(true);$('#filmEnd')?.remove();position=Math.max(F.START,Math.min(F.END-.01,t));};
  TOURAPI.pos=()=>mode==='tour'?position:null;
  TOURAPI.music=on=>{if(mode==='tour'){if(on&&audio)audio.currentTime=position;paused=false;$('#filmPause').textContent='투어 일시정지';$('#filmPause').setAttribute('aria-pressed','false');setPP();}};
  if(audio){audio.addEventListener('play',()=>{if(mode==='tour'){paused=false;$('#filmPause').textContent='투어 일시정지';$('#filmPause').setAttribute('aria-pressed','false');}});audio.addEventListener('pause',()=>{if(mode==='tour'&&!musicOff){paused=true;$('#filmPause').textContent='투어 계속 보기';$('#filmPause').setAttribute('aria-pressed','true');}});}
  TOURAPI.finish=()=>{if(mode==='tour')end();};
  function end(){paused=true;position=F.END;film.stop();window.McKayFilmUI.showEnd({replay:()=>startTour(),explore:startFree});}
  function frame(now){const dt=Math.min(.25,(now-last)/1000);last=now;if(mode==='tour'&&!document.hidden){if(!musicOff&&audio)position=Math.max(F.START,audio.currentTime);else if(!paused)position+=dt;if(now-lastPaint>=(mobile?32:15)){lastPaint=now;const f=film.render(Math.min(position,F.END),paused||scrubbing||(!musicOff&&!!audio?.paused));if(f.i!==index)title(f.i);document.body.classList.toggle('founder-scene',!!f.shot.founder);if((musicOff?position>=F.END:audio?.ended)&&!$('#filmEnd'))end();}}requestAnimationFrame(frame);}requestAnimationFrame(frame);
}else{
const T=THREE;
const rnd=(()=>{let s=20261009>>>0;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};})();
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const ease=t=>.5-.5*Math.cos(Math.PI*t);
function hash(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return lerp(lerp(hash(xi,yi),hash(xi+1,yi),u),lerp(hash(xi,yi+1),hash(xi+1,yi+1),u),v);}
const fbm=(x,y)=>vnoise(x,y)*.5+vnoise(x*2.1,y*2.1)*.27+vnoise(x*4.3,y*4.3)*.15+vnoise(x*8.7,y*8.7)*.08;

renderer.setPixelRatio(Math.min(devicePixelRatio||1,mobile?1.5:2));
renderer.outputEncoding=T.sRGBEncoding;
// Render the 2D artwork into the film canvas so exports include the same scene.
const FOUNDER_ART=(()=>{
  const stage=new T.Scene();stage.background=new T.Color(0x101b2a);
  const lens=new T.OrthographicCamera(-1,1,1,-1,.1,10);lens.position.z=1;
  const pictures=new Map(),media=window.McKayFilmMedia.create(reduce);
  window.McKayFilm.shots().filter(s=>s.founder).forEach(s=>{const texture=new T.TextureLoader().load(window.McKayFilm.source(s));texture.encoding=T.sRGBEncoding;
    const picture=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:texture,toneMapped:false,transparent:true,depthTest:false,depthWrite:false}));picture.userData.poster=texture;stage.add(picture);pictures.set(s.founder,picture);});
  function place(s,aspect,u,opacity,order){const p=pictures.get(s.founder);if(!p)return false;const im=media.frame(s,p.userData.poster.image),moving=!!im?.videoWidth;const iw=im?.videoWidth||im?.width,ih=im?.videoHeight||im?.height;if(!iw||!ih)return false;if(moving){if(!p.userData.videoTexture){p.userData.videoTexture=new T.VideoTexture(im);p.userData.videoTexture.encoding=T.sRGBEncoding;p.userData.videoTexture.minFilter=T.LinearFilter;}p.material.map=p.userData.videoTexture;}else p.material.map=p.userData.poster;const imageAspect=iw/ih,m=moving?{zoom:1,x:0,y:0}:window.McKayFilm.motion(s,u,reduce);p.scale.set((aspect>imageAspect?imageAspect/aspect:1)*m.zoom,(aspect>imageAspect?1:aspect/imageAspect)*m.zoom,1);p.position.set(m.x,m.y,0);if(aspect<1.25){p.scale.set(m.zoom,aspect/imageAspect*m.zoom,1);p.position.set(m.x,.3+m.y,0);}p.material.opacity=opacity;p.renderOrder=order;p.visible=true;return true;}
  return {sync:(time,playing)=>media.sync(time,playing),stop:()=>media.stop(),render(aspect,index,elapsed,still=false){const s=SHOTS[index],previous=SHOTS[index-1],u=elapsed/s.d;for(const p of pictures.values())p.visible=false;if(!place(s,aspect,u,1,1))return false;renderer.render(stage,lens);return true;}};
})();
const FILM_FADE=(()=>{const stage=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,.1,10);lens.position.z=1;const material=new T.MeshBasicMaterial({color:0x08111d,transparent:true,opacity:0,depthTest:false,depthWrite:false,toneMapped:false});stage.add(new T.Mesh(new T.PlaneGeometry(2,2),material));return time=>{const opacity=reduce?0:window.McKayFilm.fade(time);if(opacity<.002)return;material.opacity=opacity;const clear=renderer.autoClear;renderer.autoClear=false;renderer.render(stage,lens);renderer.autoClear=clear;};})();
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.toneMappingExposure=.45;
renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap;
const MAXANI=renderer.capabilities.getMaxAnisotropy();
const scene=new T.Scene();
const camera=new T.PerspectiveCamera(40,1,.08,6000);
scene.fog=new T.FogExp2(0xd9a986,.0011);

/* =============== world: photo materials, terrain, mountains, architecture, trees =============== */
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')];}
function ctex(c,rep,srgb=true){const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=MAXANI;if(rep)t.repeat.set(rep,rep);return t;}
function worldTex(draw,px,meters){const [c,g]=canvas(px,px);draw(g,px);const t=ctex(c);t.repeat.set(1/meters,1/meters);return t;}
const dmy=new T.Object3D();
const pick=a=>a[rnd()*a.length|0];
const timeU={value:0};

/* ---- photo textures (Poly Haven, CC0) ---- */
const TXL=new T.TextureLoader();const TXU=window.__TEX||{};
function ptex(name,tile,srgb=true){const t=TXL.load(TXU[name]||('tex/'+name+'.jpg'));t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=MAXANI;t.repeat.set(1/tile,1/tile);return t;}
function pbr(base,tile,o={},rough){const m=new T.MeshStandardMaterial(Object.assign({map:ptex(base+'_d',tile),normalMap:ptex(base+'_n',tile,false),roughness:.9,envMapIntensity:.55},o));if(rough)m.roughnessMap=ptex(base+'_r',tile,false);return m;}
const M={
  brick:pbr('brick',2.1,{color:0xe6d2c8,normalScale:new T.Vector2(1.2,1.2)},true),
  stone:pbr('stone',2.8,{color:0xf3ebdc,roughness:.86}),
  plinth:pbr('plinth',3.2,{color:0xcfc7b6,roughness:.9}),
  trim:pbr('plaster',2.2,{color:0xf1eadb,roughness:.78,normalScale:new T.Vector2(.5,.5)}),
  slate:pbr('slate',2.4,{color:0x59606b,roughness:.62,envMapIntensity:.8}),
  roofFlat:pbr('plinth',4,{color:0x77797c,roughness:.95}),
  copper:new T.MeshStandardMaterial({color:0x5f9a86,roughness:.48,metalness:.35,envMapIntensity:.9}),
  iron:new T.MeshStandardMaterial({color:0x101113,roughness:.5,metalness:.35,envMapIntensity:.5}),
  gold:new T.MeshStandardMaterial({color:0xd8b048,roughness:.22,metalness:1}),
  dark:new T.MeshStandardMaterial({color:0x14171c,roughness:.8}),
  door:new T.MeshStandardMaterial({color:0x1c2b3e,roughness:.45,metalness:.1}),
  wood:pbr('bark',1.5,{color:0x9a7a5c,roughness:.8}),
  pave:pbr('pave',1.7,{color:0xd9cbb4,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
  cobble:pbr('cobble',2.6,{color:0xd7d0c4,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
  walk:pbr('walk',2.2,{color:0xc8b8a4,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
  bark:pbr('bark',1.1,{color:0xb8a898,roughness:.95,envMapIntensity:.3})
};
// paving photos are dark; lift them to a pale sandstone / limestone so walks read as walks
M.pave.color.setRGB(4.4,4.1,3.6);M.walk.color.setRGB(4.6,4.3,3.9);M.cobble.color.setRGB(2.5,2.4,2.2);
M.brick.color.setRGB(1.34,1.10,1.06);M.slate.color.setRGB(.18,.27,.42);M.plinth.color.setRGB(1.05,1.0,.92);
const brickPlainMat=M.brick;
const winMats=[];

/* ---- geometry helpers ---- */
// box with world-scaled UVs (metres), v offset by y0 so courses line up between stacked boxes
function boxGeo(w,h,d,y0=0){const g=new T.BoxGeometry(w,h,d);const uv=g.attributes.uv;const dims=[[d,h,1],[d,h,1],[w,d,0],[w,d,0],[w,h,1],[w,h,1]];
  for(let f=0;f<6;f++){const [a,b,v]=dims[f];for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*a,uv.getY(i)*b+(v?y0:0));}}return g;}
function mergeGeos(list){
  let nv=0,ni=0;list.forEach(g=>{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;});
  const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=new Float32Array(nv*2),idx=new Uint32Array(ni);let ov=0,oi=0;
  for(const g of list){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;pos.set(p.array,ov*3);nor.set(n.array,ov*3);if(u)uv.set(u.array,ov*2);
    if(g.index){const a=g.index.array;for(let i=0;i<a.length;i++)idx[oi+i]=a[i]+ov;oi+=a.length;}else{for(let i=0;i<p.count;i++)idx[oi+i]=ov+i;oi+=p.count;}ov+=p.count;}
  const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(pos,3));o.setAttribute('normal',new T.BufferAttribute(nor,3));o.setAttribute('uv',new T.BufferAttribute(uv,2));o.setIndex(new T.BufferAttribute(idx,1));return o;}
const tb=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z);

/* The skyline is computed in world space. Radiance is already display-referred. */
const snowMap=ptex('snow_d',1);
const dayPhase={value:0},leafPhase={value:1};
function colourMountains(k){leafPhase.value=k;}
const skyWind={value:0};
const weather={hour:dayPhase,season:leafPhase,wind:skyWind};
const atmosphere=`
uniform float hour,season;
float hashMo(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.11369,.13787));v+=dot(v,v.yzx+19.19);
 return fract((v.x+v.y)*v.z);
}
float hazeNoise(vec2 p){
 vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
 return mix(mix(hashMo(i),hashMo(i+vec2(1,0)),a.x),mix(hashMo(i+vec2(0,1)),hashMo(i+vec2(1,1)),a.x),a.y);
}
float layers(vec2 p){
 mat2 R=mat2(1.76,1.23,-1.23,1.76);
 float n=.52*hazeNoise(p);p=R*p+2.5;
 n+=.26*hazeNoise(p);p=R*p+6.8;
 n+=.13*hazeNoise(p);p=R*p-2.2;
 return n+.09*hazeNoise(p);
}
vec3 timeColor(vec3 day,vec3 eve,vec3 night){
 return mix(mix(day,eve,clamp(hour,0.,1.)),night,clamp(hour-1.,0.,1.));
}
float grain(){return (hashMo(floor(gl_FragCoord.xy))-.5)/265.;}
`;
const vault=new T.Mesh(new T.SphereGeometry(10,40,24),new T.ShaderMaterial({
 uniforms:weather,side:T.BackSide,depthWrite:false,fog:false,toneMapped:false,
 vertexShader:`varying vec3 dir;
 void main(){dir=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`,
 fragmentShader:atmosphere+`
 varying vec3 dir;uniform float wind;
 void main(){
 vec3 ray=normalize(dir);
 float h=max(ray.y,0.);
 vec3 light=normalize(vec3(-.335,mix(.68,.221,min(hour,1.)),-1.));
 float d=length(ray-light);
 float band=1.-smoothstep(1.,2.,hour);
 vec3 air=timeColor(vec3(.91,.96,.99),vec3(1.,.76,.51),vec3(.19,.25,.39));
 vec3 mid=timeColor(vec3(.38,.71,.93),vec3(.39,.41,.68),vec3(.07,.112,.23));
 vec3 top=timeColor(vec3(.06,.33,.65),vec3(.045,.115,.31),vec3(.015,.031,.096));
 vec3 skyC=mix(air,mid,smoothstep(.035,.365,h));
 skyC=mix(skyC,top,smoothstep(.163,.565,h));
 skyC=mix(skyC,top*.69,smoothstep(.64,1.,h));
 vec2 p=ray.xz/(h+.047)*1.23+vec2(5.,.6);
 p.y*=1.65;p.x+=wind*.005;
 float n=layers(p);float wisps=layers(p*3.8+n*1.21);
 float cloud=(n*.69+wisps*.31);
 float alpha=smoothstep(.45,.66,cloud)*smoothstep(.048,.19,h);
 vec3 shade=timeColor(vec3(.99,.99,1.),vec3(1.,.695,.49),vec3(.21,.255,.4));
 shade=mix(shade,timeColor(vec3(.71,.83,.92),vec3(.36,.30,.435),vec3(.09,.12,.235)),smoothstep(.47,.78,cloud)*.91);
 skyC=mix(skyC,shade,alpha*.86);
 skyC+=band*(vec3(1.,.59,.28)*.32*exp(-d*4.9)+vec3(1.,.65,.31)*.71*exp(-d*18.));
 skyC=mix(skyC,vec3(1.,1.,.88),band*(1.-smoothstep(.016,.0176,d))*(1.-alpha*.5));
 vec2 disc=ray.xy-vec2(.223,.307);
 float lunar=length(disc);
 float dark=smoothstep(1.1,1.96,hour)*smoothstep(.65,1.,-ray.z);
 skyC+=vec3(.18,.28,.48)*exp(-lunar*12.)*dark;
 skyC=mix(skyC,vec3(.92,.954,1.)*(.88+.12*layers(disc*236.)),dark*(1.-smoothstep(.0183,.0198,lunar))*(1.-alpha*.45));
 gl_FragColor=vec4(skyC+grain(),1.);
 }`
}));
vault.renderOrder=980;vault.frustumCulled=false;scene.add(vault);

function groundH(x,z){
 const r=Math.hypot(x,z);if(r<=430)return 0;
 const a=Math.atan2(x,-z);
 const crest=(c,w,offset)=>{const t=(r-c-offset)/w;return Math.exp(-t*t);};
 const meander=165*Math.sin(4*a-.6)+74*Math.sin(9*a+.4);
 const h=crest(750,173,.38*meander)*(68+37*Math.sin(6*a-.33))
    +crest(1210,250,-meander*.63)*(156-66*Math.sin(5*a+.5))
    +crest(1830,300,meander)*(275+65*Math.sin(8*a+1.5))
    +crest(2680,504,-meander)*(472+104*Math.sin(6*a-1.3));
 const rough=fbm(x*.0024+3,z*.0024+1)-.5;
 return sstep(430,646,r)*Math.max(0,h*(.968+rough*.63)+(9+Math.min(80,r*.038))*(fbm(x*.0126,z*.0126)-.42));
}
const peaks=`
 varying vec3 wp;
 varying vec3 norm;
 varying float crown;
`;
const ridgeMaterial=new T.ShaderMaterial({uniforms:weather,toneMapped:false,
 vertexShader:peaks+`
 void main(){
  wp=position;norm=normal;crown=0.;
  #ifdef USE_INSTANCING
    wp=(instanceMatrix*vec4(wp,1.)).xyz;
    crown=1.;norm=normalize(vec3(0.,1.,0.)+normal*.4);
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,
 fragmentShader:atmosphere+peaks+`
 void main(){
  float r=length(wp.xz),dist=length(cameraPosition-wp);
  float farAmt=smoothstep(530.,3020.,dist);
  float sunlit=clamp(dot(normalize(norm),normalize(vec3(-.88,.34,.3))),0.,1.);
  vec2 uv=wp.xz+vec2(.4,-.85)*wp.y;
  float cells=layers(uv*.0085);
  float patches=layers(uv*.054);
  float tree=hazeNoise(uv*.27);
  float mixN=clamp(.56*cells+.34*patches+.1*tree,0.,1.);
  vec3 forest=mix(vec3(.09,.185,.20),vec3(.30,.46,.25),smoothstep(.31,.66,mixN));
  if(season<.5) forest+=vec3(.12,.104,.051);
  if(season>1.5) forest=mix(vec3(.115,.15,.164),vec3(.424,.238,.134),smoothstep(.31,.68,mixN));
  if(season>2.5) forest=mix(vec3(.20,.27,.32),vec3(.86,.90,.94),smoothstep(.22,.61,mixN+.075*norm.y));
  vec3 c=forest*(.67+.52*sunlit+.24*(tree-.45)+.50*(patches-.46));
  c+=vec3(.065,.047,.026)*crown*sunlit;
  c*=timeColor(vec3(1.03,1.06,1.03),vec3(.96,.79,.85),vec3(.14,.24,.41));
  vec3 fog=timeColor(vec3(.72,.825,.89),vec3(.95,.64,.49),vec3(.13,.17,.27));
  vec3 veil=timeColor(vec3(.29,.485,.58),vec3(.31,.285,.40),vec3(.05,.085,.159));
  c=mix(c,veil,.34+.60*smoothstep(510.,1950.,dist));
  float mist=clamp(.04+.68*farAmt+.24*(1.-smoothstep(.00,.19,wp.y/r))+.064*(cells-.5),0.,.87);
  gl_FragColor=vec4(mix(c,fog,mist)+grain(),1.);
 }`
});
// Use a finer angular grid on the ridgelines closest to the visitor.
const mtnGeo=new T.PlaneGeometry(1,1,mobile?428:660,mobile?114:179);
{const p=mtnGeo.attributes.position;for(let i=0;i<p.count;i++){
  const a=(.5-p.getX(i))*Math.PI*2,r=424+3370*Math.pow(.5-p.getY(i),1.62);
  const x=r*Math.sin(a),z=-r*Math.cos(a);
  p.setXYZ(i,x,groundH(x,z)-.17,z);
 }mtnGeo.computeVertexNormals();}
const mountains=new T.Mesh(mtnGeo,ridgeMaterial);scene.add(mountains);
{
 const puffs=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),ridgeMaterial,5200);
 const mx=new T.Matrix4();
 for(let i=0;i<puffs.count;i++){
   const a=rnd()*Math.PI*2,r=548+526*rnd(),sx=1.25+rnd()*2.91,sy=sx*(.95+rnd()*.84);
   const x=r*Math.sin(a),z=-r*Math.cos(a);
   mx.makeScale(sx,sy,sx).setPosition(x,groundH(x,z),z);puffs.setMatrixAt(i,mx);
 }
 puffs.frustumCulled=false;scene.add(puffs);
}

/* campus ground: two grass photos blended by noise + macro tone */
const grassA=ptex('grass_d',3.2),grassN=ptex('grass_n',3.2,false),grassB=ptex('grass2_d',4.5),leavesG=ptex('leaves_d',3),snowG=ptex('snow_d',3.5),snowGN=ptex('snow_n',3.5,false);
const groundGeo=new T.PlaneGeometry(1600,1600,mobile?120:200,mobile?120:200);groundGeo.rotateX(-Math.PI/2);
{const p=groundGeo.attributes.position,uv=groundGeo.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,Math.hypot(x,z)>445?-1:0);uv.setXY(i,x,-z);}groundGeo.computeVertexNormals();}
const grassTex=grassA;
const gU={uB:{value:grassB},uL:{value:leavesG},uS:{value:snowG},uSeason:{value:2}};
const ground=new T.Mesh(groundGeo,new T.MeshStandardMaterial({map:grassA,normalMap:grassN,normalScale:new T.Vector2(.8,.8),roughness:1,envMapIntensity:.35,color:0xf2f6ea}));
ground.material.onBeforeCompile=sh=>{Object.assign(sh.uniforms,gU);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vWxz;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWxz=(modelMatrix*vec4(position,1.)).xz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D uB,uL,uS;uniform float uSeason;varying vec2 vWxz;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`)
   .replace('#include <map_fragment>',`#include <map_fragment>
    if(length(vWxz)>430.) discard;
    float n1=vn(vWxz*.045)*.6+vn(vWxz*.13)*.4, n2=vn(vWxz*.008+7.);
    diffuseColor.rgb*=vec3(.74,1.16,.5);
    vec3 gb=texture2D(uB,vWxz/4.5).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,gb*vec3(.62,.95,.42),smoothstep(.4,.8,n1)*.3);
    diffuseColor.rgb*=mix(.9,1.08,n2)*vec3(mix(1.,.93,n2),1.,mix(.95,1.05,n2));
    
    if(uSeason>2.5){vec3 sn=texture2D(uS,vWxz/3.5).rgb;diffuseColor.rgb=sn*vec3(1.,1.01,1.04)*(.92+.08*n1);}`);};
ground.receiveShadow=true;scene.add(ground);

function flat(w,d,mat,x,z,y=.04,rot=0){const m=new T.Mesh(new T.PlaneGeometry(w,d),mat);m.rotation.x=-Math.PI/2;m.rotation.z=rot;m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m;}
function paveMesh(geo,y,mat=M.pave){geo.rotateX(-Math.PI/2);const p=geo.attributes.position,uv=geo.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i),-p.getZ(i));const m=new T.Mesh(geo,mat);m.position.y=y;m.receiveShadow=true;scene.add(m);return m;}
const CURB=[],PAVED=[];
function paveRect(x0,z0,x1,z1,y=.05,mat=M.pave,curb=true){const g=new T.PlaneGeometry(Math.abs(x1-x0),Math.abs(z1-z0));g.translate((x0+x1)/2,-(z0+z1)/2,0);
  if(curb){const xa=Math.min(x0,x1),xb=Math.max(x0,x1),za=Math.min(z0,z1),zb=Math.max(z0,z1);PAVED.push([xa,za,xb,zb]);CURB.push([xa,za,xb,za],[xa,zb,xb,zb],[xa,za,xa,zb],[xb,za,xb,zb]);}
  return paveMesh(g,y,mat);}
paveRect(-7,240,7,-48);                         // boulevard (herringbone)
paveRect(-122,15,122,25,.052,M.walk);            // cross walk
paveRect(-46,-60,46,-46,.054,M.cobble);          // forecourt
paveRect(-104,22,-96,70,.051,M.walk); paveRect(52,80,58,98,.051,M.walk); paveRect(-60,-12,-58,0,.051,M.walk);
paveRect(58,-12,60,0,.051,M.walk); paveRect(56,82,122,88,.052,M.walk);
paveRect(-3,-94,3,-150,.05,M.walk); paveRect(-160,-100,160,-94,.05,M.walk);      // north service walks
paveRect(-170,25,-122,19,.052,M.walk);  paveRect(140,-40,150,-12,.051,M.walk);   // to student union / greenhouse
{const g=new T.CircleGeometry(27,64);g.translate(0,-20,0);paveMesh(g,.06,M.cobble);}
{const g=new T.RingGeometry(27,28.4,64);g.translate(0,-20,0);const m=paveMesh(g,.065,M.plinth);}
// granite curbs along every walk
{const segs=[];const inside=(x,z)=>Math.hypot(x,z-20)<28.8||PAVED.some(([a,b,c,d])=>x>a+.2&&x<c-.2&&z>b+.2&&z<d-.2);
 for(const [a,b,c,d] of CURB){const L=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(L/1.5));for(let i=0;i<n;i++){const x0=a+(c-a)*i/n,z0=b+(d-b)*i/n,x1=a+(c-a)*(i+1)/n,z1=b+(d-b)*(i+1)/n;if(!inside((x0+x1)/2,(z0+z1)/2))segs.push([x0,z0,x1,z1]);}}
 const ci=new T.InstancedMesh(new T.BoxGeometry(1,.16,.3),new T.MeshStandardMaterial({color:0x8a857c,roughness:.85}),segs.length);
 segs.forEach(([a,b,c,d],i)=>{const L=Math.hypot(c-a,d-b);dmy.position.set((a+c)/2,.07,(b+d)/2);dmy.rotation.set(0,Math.atan2(c-a,d-b)+Math.PI/2,0);dmy.scale.set(L,1,1);dmy.updateMatrix();ci.setMatrixAt(i,dmy.matrix);});
 ci.receiveShadow=true;scene.add(ci);}
// manicured lawns (mown stripes) framing the boulevard, the halls and the north quad
const lawnTex=(()=>{const [c,g]=canvas(512,512);for(let i=0;i<8;i++){g.fillStyle=i%2?'#395e37':'#466d35';g.fillRect(0,i*64,512,64);}
  for(let k=0;k<26000;k++){g.fillStyle=`rgba(${rnd()<.5?'30,60,15':'170,210,110'},.10)`;g.fillRect(rnd()*512,rnd()*512,1.5,3);}return ctex(c);})();
const lawnMat=new T.MeshStandardMaterial({map:lawnTex,roughness:1,envMapIntensity:.3,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
function lawn(x0,z0,x1,z1){const w=Math.abs(x1-x0),d=Math.abs(z1-z0),g=new T.PlaneGeometry(w,d);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/16,uv.getY(i)*d/16);
  const m=new T.Mesh(g,lawnMat);m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,.03,(z0+z1)/2);m.receiveShadow=true;scene.add(m);}
for(const sx of [-1,1]){lawn(sx*12,30,sx*62,112);lawn(sx*12,-42,sx*50,10);lawn(sx*64,30,sx*122,60);}
lawn(-60,-140,-38,-104);lawn(38,-140,60,-104);lawn(-160,-92,-140,-40);lawn(130,-92,150,-64);
// walk along any line (world x,z)
function walkLine(x0,z0,x1,z1,w=3.4,mat=M.walk){const L=Math.hypot(x1-x0,z1-z0),g=new T.PlaneGeometry(L,w);g.rotateZ(Math.atan2(-(z1-z0),x1-x0));g.translate((x0+x1)/2,-(z0+z1)/2,0);return paveMesh(g,.056,mat);}
const EXTRA_BENCH=[],EXTRA_LAMP=[];
// diagonal "desire lines" across the boulevard lawns, meeting at a small round bed
for(const sx of [-1,1]){walkLine(sx*12,108,sx*62,34);walkLine(sx*12,34,sx*62,108);
  {const g=new T.CircleGeometry(4.2,40);g.translate(sx*37,-71,0);paveMesh(g,.058,M.cobble);}
  EXTRA_BENCH.push([sx*31,66,sx>0?-2.2:2.2],[sx*43,76,sx>0?.95:-.95]);EXTRA_LAMP.push([sx*37,60],[sx*37,82]);}
// diagonals across the hall lawns toward the plaza
for(const sx of [-1,1]){walkLine(sx*14,-40,sx*48,8);EXTRA_BENCH.push([sx*24,-26,sx>0?-2.4:2.4]);}
// to the athletics ground, the dorm rows, the lake shore and the west lawn
walkLine(122,22,160,40);walkLine(-100,70,-112,96);
for(const sx of [-1,1]){walkLine(sx*128,-100,sx*128,-170,3);walkLine(sx*128,-112,sx*150,-112,2.6);walkLine(sx*128,-152,sx*150,-152,2.6);EXTRA_LAMP.push([sx*126,-130],[sx*126,-160]);}
walkLine(-122,22,-150,44,3);walkLine(150,-12,175,30,3);
EXTRA_LAMP.push([-104,80],[118,30],[140,32]);

/* ---- windows: real frames, muntins, sills; instanced glass that lights at night ---- */
const interiorTex=(()=>{const [c,g]=canvas(128,256);const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#fff3d8');gr.addColorStop(.35,'#ffd9a0');gr.addColorStop(1,'#7a4a24');g.fillStyle=gr;g.fillRect(0,0,128,256);
  for(const sx of [0,1]){const x0=sx?98:0;const cg=g.createLinearGradient(x0,0,x0+30,0);cg.addColorStop(sx?1:0,'rgba(120,40,30,.85)');cg.addColorStop(sx?0:1,'rgba(150,60,40,.35)');g.fillStyle=cg;g.fillRect(x0,0,30,256);
    for(let k=0;k<4;k++){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x0+k*7+2,0,2,256);}}
  g.fillStyle='rgba(60,30,15,.55)';g.fillRect(36,170,56,10);g.fillRect(44,140,8,30);
  return ctex(c);})();
const glassMat=new T.MeshStandardMaterial({color:0x375371,roughness:.04,metalness:.75,envMapIntensity:1.35,emissive:0xffffff,emissiveMap:interiorTex,emissiveIntensity:.06});
glassMat.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n#ifdef USE_COLOR\n totalEmissiveRadiance*=vColor;\n#endif');};
winMats.push(glassMat);
const frameMat=new T.MeshStandardMaterial({color:0xd9be94,roughness:.55,envMapIntensity:.5});
function archShape(w,h,inset=0){const s=new T.Shape(),r=w/2-inset;s.moveTo(-r,inset);s.lineTo(r,inset);s.lineTo(r,h-w/2);s.absarc(0,h-w/2,r,0,Math.PI,false);s.lineTo(-r,inset);return s;}
function lancetShape(w,h,inset=0){const s=new T.Shape(),r=w/2-inset;s.moveTo(-r,inset);s.lineTo(r,inset);s.lineTo(r,h-w*.75);s.quadraticCurveTo(r,h-w*.2,0,h-inset*1.5);s.quadraticCurveTo(-r,h-w*.2,-r,h-w*.75);s.lineTo(-r,inset);return s;}
// unit windows: 1 m wide, 1 m tall (scaled per instance), origin bottom-centre, facing +z
const WGEO=(()=>{const F=.07,D=.16,out={};
  {const parts=[tb(1,F,D,0,F/2,D/2),tb(1,F,D,0,1-F/2,D/2),tb(F,1,D,-.5+F/2,.5,D/2),tb(F,1,D,.5-F/2,.5,D/2),tb(.035,1,.05,0,.5,.05),tb(1,.03,.05,0,.36,.05),tb(1,.03,.05,0,.68,.05),tb(.03,1,.05,-.25,.5,.04),tb(.03,1,.05,.25,.5,.04),tb(1.18,.07,.3,0,-.035,.13),tb(1.14,.11,.2,0,1.07,.09)];
   out.rect={frame:mergeGeos(parts),glass:new T.PlaneGeometry(1,1).translate(0,.5,.02)};}
  for(const [k,fn] of [['arch',archShape],['lancet',lancetShape]]){const H=1;const outer=fn(1,H,0);outer.holes.push(fn(1,H,F));
    const fr=new T.ExtrudeGeometry(outer,{depth:D,bevelEnabled:false,curveSegments:16});
    const mull=[tb(.035,H*.8,.05,0,H*.4,.05),tb(1,.03,.05,0,H*.33,.05),tb(1,.03,.05,0,H*.62,.05),tb(1.18,.07,.3,0,-.035,.13)];
    const gl=new T.ShapeGeometry(fn(1,H,0),16);gl.translate(0,0,.02);
    const uv=gl.attributes.uv,p=gl.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)+.5,p.getY(i));
    out[k]={frame:mergeGeos([fr,...mull]),glass:gl};}
  return out;})();
const WINQ={rect:[],arch:[],lancet:[]};
function addWin(g,shape,x,y,z,ry,w,h,lit){WINQ[shape].push({g,x,y,z,ry,w,h,lit});}
// windows across one facade (local coords of group g): centre cx,cz; facing angle ry; length L; floors
function facadeWins(g,o,cx,cz,ry,L,y0){const {floors,fh,shape='rect',ww=1.5,wh=2.5,sp=3.4,lit=.5,skipMid=false}=o;
  const n=Math.max(1,Math.floor((L-2)/sp)),st=L/n,nx=Math.cos(ry),nz=-Math.sin(ry),ox=Math.sin(ry),oz=Math.cos(ry);
  for(let f=0;f<floors;f++)for(let i=0;i<n;i++){const u=-L/2+st*(i+.5);if(skipMid&&f===0&&Math.abs(u)<st*.6)continue;
    addWin(g,shape,cx+nx*u+ox*.02,y0+f*fh+(fh-wh)*.42,cz+nz*u+oz*.02,ry,ww,wh,rnd()<lit);}}
function finalizeWindows(){const col=new T.Color();
  for(const k of Object.keys(WINQ)){const L=WINQ[k];if(!L.length)continue;
    const fi=new T.InstancedMesh(WGEO[k].frame,frameMat,L.length),gi=new T.InstancedMesh(WGEO[k].glass,glassMat,L.length);const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();
    L.forEach((w,i)=>{w.g.updateMatrixWorld(true);m.compose(new T.Vector3(w.x,w.y,w.z),q.setFromEuler(e.set(0,w.ry,0)),new T.Vector3(w.w,w.h,1));m.premultiply(w.g.matrixWorld);fi.setMatrixAt(i,m);gi.setMatrixAt(i,m);
      if(w.lit){const r=rnd();col.setRGB(1.82,.89+r*.27,.42+r*.14).multiplyScalar(.7+rnd()*.5);}else col.setRGB(.066,.22,.50);gi.setColorAt(i,col);});
    fi.castShadow=true;fi.receiveShadow=true;gi.receiveShadow=true;scene.add(fi,gi);}}

/* ---- architecture ---- */
const pickables=[]; const anchors={};
function box(w,h,d,mats,x,y,z,parent,y0){const m=new T.Mesh(boxGeo(w,h,d,y0===undefined?y:y0),mats);m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;(parent||scene).add(m);return m;}
const QUO=[];
// a proper building block: plinth, walls, string courses, cornice, quoins, windows on all sides, door
function block(kind,w,h,d,x,z,parent,y=0,roof=true,o={}){
  const wall=kind==='stone'||kind==='library'?M.stone:M.brick;
  const single=kind==='library'||kind==='chapel';const fl=single?1:(o.floors||Math.max(1,Math.round(h/4.6))),fh=h/fl;
  box(w+.8,1,d+.8,M.plinth,x,y,z,parent);
  const b=box(w,h,d,wall,x,y+1,z,parent);
  for(let f=1;f<fl;f++) box(w+.24,.22,d+.24,M.trim,x,y+1+f*fh-.12,z,parent);
  if(roof){box(w+.7,.45,d+.7,M.trim,x,y+1+h,z,parent);box(w+1.1,.3,d+1.1,M.trim,x,y+1.45+h,z,parent);}
  else box(w+.5,.4,d+.5,M.trim,x,y+1+h-.1,z,parent);
  if(wall===M.brick&&!o.noQuoin)for(const [sx,sz] of [[-1,-1],[1,-1],[-1,1],[1,1]])for(let yy=0;yy<h-.5;yy+=.9){const big=(yy/.9|0)%2;QUO.push([parent,x+sx*(w/2-(big?.45:.3)+.06),y+1+yy+.2,z+sz*(d/2+.06),big?.95:.65,.36,.12],[parent,x+sx*(w/2+.06),y+1+yy+.2,z+sz*(d/2-(big?.3:.45)+.06),.12,.36,big?.65:.95]);}
  if(kind==='glass') return b;
  const W={floors:fl,fh,lit:o.lit??.5,shape:kind==='brickArch'||kind==='library'||o.arch?'arch':kind==='chapel'?'lancet':'rect',
    ww:kind==='library'?3:kind==='chapel'?2.2:1.5,wh:kind==='library'?fh*.72:kind==='chapel'?fh*.7:Math.min(2.6,fh*.56),sp:kind==='library'?5.2:kind==='chapel'?5.6:3.3};
  const yb=y+1;
  facadeWins(parent,{...W,skipMid:o.door!==false},x,z+d/2,0,w,yb);facadeWins(parent,W,x,z-d/2,Math.PI,w,yb);
  facadeWins(parent,W,x+d*0+w/2,z,Math.PI/2,d,yb);facadeWins(parent,W,x-w/2,z,-Math.PI/2,d,yb);
  if(o.door!==false){box(2.4,3.4,.3,M.door,x,yb,z+d/2+.05,parent);box(3.4,.5,.6,M.trim,x,yb+3.4,z+d/2+.2,parent);box(.35,3.4,.45,M.trim,x-1.4,yb,z+d/2+.15,parent);box(.35,3.4,.45,M.trim,x+1.4,yb,z+d/2+.15,parent);
    box(4.4,.3,2,M.plinth,x,y+.7,z+d/2+1.2,parent);box(4.4,.3,1.2,M.plinth,x,y+.4,z+d/2+1.9,parent);}
  return b;
}
function finalizeQuoins(){const q=new T.InstancedMesh(boxGeo(1,1,1),M.stone,QUO.length);QUO.forEach(([g,x,y,z,w,h,d],i)=>{g.updateMatrixWorld(true);dmy.position.set(x,y,z);dmy.rotation.set(0,0,0);dmy.scale.set(w,h,d);dmy.updateMatrix();dmy.matrix.premultiply(g.matrixWorld);q.setMatrixAt(i,dmy.matrix);});q.castShadow=true;q.receiveShadow=true;scene.add(q);}
function gable(w,d,rise,x,y,z,parent,rotY=0,wall=M.brick,o={}){
  const s=new T.Shape();s.moveTo(-d/2-.7,0);s.lineTo(d/2+.7,0);s.lineTo(0,rise);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:w+1.2,bevelEnabled:false});g.translate(0,0,-(w+1.2)/2);g.rotateY(Math.PI/2);
  const m=new T.Mesh(g,[wall,M.slate]);m.position.set(x,y,z);m.rotation.y=rotY;m.castShadow=m.receiveShadow=true;(parent||scene).add(m);
  // ridge cap, chimneys, dormers
  const grp=new T.Group();grp.position.set(x,y,z);grp.rotation.y=rotY;(parent||scene).add(grp);
  box(w+1.3,.3,.5,M.slate,0,rise-.12,0,grp);
  if(o.chim!==false)for(const sx of [-1,1]){box(1.6,rise*.7+2.2,1.1,M.brick,sx*(w/2-1.6),rise*.45,-d*.12,grp);box(1.9,.3,1.4,M.trim,sx*(w/2-1.6),rise*1.15+2.2,-d*.12,grp);
    for(const k of [-.4,.4]){const pot=new T.Mesh(new T.CylinderGeometry(.16,.2,.7,10),M.brick);pot.position.set(sx*(w/2-1.6)+k,rise*1.15+2.85,-d*.12);grp.add(pot);}}
  if(o.dormers){const n=Math.max(1,Math.floor((w-6)/7));for(let i=0;i<n;i++){const u=-w/2+3+(w-6)*(i+.5)/n;for(const sz of [1,-1]){
    const dg=new T.Group();dg.position.set(u,rise*.28,sz*d*.26);dg.rotation.y=sz>0?0:Math.PI;grp.add(dg);
    box(2.2,1.9,2.4,M.trim,0,0,0,dg);const rs=new T.Shape();rs.moveTo(-1.45,0);rs.lineTo(1.45,0);rs.lineTo(0,1.1);rs.closePath();const rg=new T.ExtrudeGeometry(rs,{depth:2.7,bevelEnabled:false});rg.translate(0,0,-1.35);const rm=new T.Mesh(rg,M.slate);rm.position.y=1.9;rm.castShadow=true;dg.add(rm);
    addWin(dg,'rect',0,.2,1.22,0,1.1,1.5,rnd()<.4);}}}
  return m;
}
function column(x,y,z,h,parent,r=.65){const g=new T.Group();const pts=[];for(let i=0;i<=12;i++){const t=i/12;pts.push(new T.Vector2(r*(1-.12*t)*(1+.03*Math.sin(t*Math.PI)),t*h));}
  const c=new T.Mesh(new T.LatheGeometry(pts,24),M.trim);c.castShadow=true;g.add(c);
  const cap=new T.Mesh(boxGeo(r*2.7,.5,r*2.7),M.trim);cap.position.y=h-.25;g.add(cap);const ech=new T.Mesh(new T.CylinderGeometry(r*1.25,r*.92,.4,24),M.trim);ech.position.y=h-.68;g.add(ech);
  const base=cap.clone();base.position.y=.25;g.add(base);const tor=new T.Mesh(new T.TorusGeometry(r*1.02,.12,8,24),M.trim);tor.rotation.x=Math.PI/2;tor.position.y=.62;g.add(tor);
  g.position.set(x,y,z);(parent||scene).add(g);return g;}
function pediment(w,rise,depth,x,y,z,parent){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,rise);s.closePath();const pg=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false});pg.translate(0,0,-depth/2);const pm=new T.Mesh(pg,M.trim);pm.position.set(x,y,z);pm.castShadow=true;(parent||scene).add(pm);
  const rs=new T.Shape();rs.moveTo(-w/2-.4,0);rs.lineTo(w/2+.4,0);rs.lineTo(0,rise+.35);rs.closePath();const rg=new T.ExtrudeGeometry(rs,{depth:depth+.6,bevelEnabled:false});rg.translate(0,0,-(depth+.6)/2);const rm=new T.Mesh(rg,M.slate);rm.position.set(x,y+.25,z-.1);rm.castShadow=true;(parent||scene).add(rm);
  return pm;}
function group(id,x,z,rotY=0){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rotY;g.userData.hall=id;scene.add(g);if(id)pickables.push(g);return g;}

// The outer fillets of the lantern and the stone curtain wall cast their own shadows.
// Lit planes for the narrow pools of wall light share a single draw call.
function dressHall(g){
 const navy=new T.MeshStandardMaterial({color:0x11283a,roughness:.59,envMapIntensity:.36});
 const brass=new T.MeshStandardMaterial({color:0xd9953e,metalness:.57,roughness:.32,emissive:0x874916,emissiveIntensity:.43});
 const flame=new T.MeshStandardMaterial({color:0xffcd79,emissive:0xffa344,roughness:.34});
 flame.userData.lamp=true;winMats.push(flame);
 const copper=new T.MeshStandardMaterial({color:0x396d70,metalness:.42,roughness:.52,envMapIntensity:.58});
 const inlay=new T.MeshStandardMaterial({color:0x7b4e35,roughness:.84});
 const stone=M.trim,glints=[],pools=[];
 function add(p,geo,m,x,y,z){const mesh=new T.Mesh(geo,m);mesh.position.set(x,y,z);p.add(mesh);return mesh;}
 function rim(p,m,x,y,z,r,w,arc=Math.PI*2){
   return add(p,new T.TorusGeometry(r,w,6,40,arc),m,x,y,z);
 }
 function bar(p,m,x,y,z,x1,y1,z1,w,depth=w){
   const v=new T.Vector3(x1-x,y1-y,z1-z);
   const o=add(p,new T.BoxGeometry(w,v.length(),depth),m,(x+x1)/2,(y+y1)/2,(z+z1)/2);
   o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;
 }
 function light(x,y,z,w,h){pools.push(new T.PlaneGeometry(w,h).translate(x,y+h*.5,z));}
 function halo(x,y,z,r){glints.push(new T.PlaneGeometry(r,r).translate(x,y,z));}
 function rosette(p,x,y,z,r){
  add(p,new T.CircleGeometry(r,36),navy,x,y,z);
  rim(p,stone,x,y,z,r,.125*r);rim(p,brass,x,y,z+.075,r*.84,r*.055);
  for(let k=0;k<8;k++){
   const a=k*Math.PI*.25;
   const petal=add(p,new T.CircleGeometry(1,10),k%2===0?flame:copper,x+Math.sin(a)*r*.54,y+Math.cos(a)*r*.54,z+.07);
   petal.scale.set(r*.122,r*.26,1);petal.rotation.z=-a;
  }
  rim(p,brass,x,y,z+.09,r*.245,r*.045);
  add(p,new T.CircleGeometry(r*.18,16),flame,x,y,z+.1);
 }
 // Bell chamber with four open arches. The bell is visible from every direction.
 const profile=[[.04,-1.55],[2.32,-1.55],[2.3,-1.33],[2.07,-1.28],[1.73,-.94],[1.35,-.08],[1.02,.88],[.84,1.12],[.21,1.35],[0,1.35]];
 add(g,new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a,b)),32),brass,0,59.06,0);
 add(g,new T.SphereGeometry(.39,12,8),flame,0,57.36,0);
 box(.44,2.75,.44,brass,0,59.7,0,g);
 for(const y of [57.64,58.02,59.8]){const t=rim(g,flame,0,y,0,y===57.64?2.33:y===58.02?1.9:1.11,.045);t.rotation.x=Math.PI/2;}
 for(let f=0;f<4;f++){
  const p=new T.Group();p.rotation.y=f*Math.PI/2;g.add(p);
  for(const [y,w,h,z,m] of [[43.18,11.95,.5,5.79,navy],[43.73,12.54,.19,6.18,brass],[44.55,12.65,.18,6.28,inlay],[45,13.18,.25,6.39,navy],[54.16,12.12,.26,5.99,navy],[54.80,13.02,.15,6.36,brass],[55.08,12.98,.21,6.39,copper],[61.95,12.1,.3,5.98,brass],[62.69,13.16,.36,6.41,navy],[63.14,13.33,.13,6.54,brass]])box(w,h,.43,m,0,y,z,p);
  for(let j=-6;j<=6;j++){
    box(.36,.43,.44,stone,.87*j,43.38,5.95,p);
    box(.34,.37,.48,stone,.88*j,62.18,6.25,p);
  }
  for(const s of [-1,1]){
    // deep corners behind the clock
    box(.93,8.85,.6,stone,s*5.35,45.26,5.81,p);
    box(.26,8.3,.29,brass,s*5.37,45.54,6.06,p);
    box(.58,6.5,.65,stone,s*4.25,55.26,5.09,p);
    box(.14,5.86,.25,brass,s*4.24,55.4,5.44,p);
    for(const y of [45.5,53.56,56.9,61.38])box(1.1,.36,.78,stone,s*(y>54?4.27:5.34),y,5.7,p);
    for(const y of [46.32,53.04]){
      const jewel=box(.86,.86,.24,navy,s*4.18,y-.43,5.82,p);jewel.rotation.z=Math.PI/4;
      const tip=box(.56,.56,.2,brass,s*4.18,y-.28,5.96,p);tip.rotation.z=Math.PI/4;
    }
    for(const y of [28.73,33.98,39.23]){
     box(.44,4.91,.39,M.stone,s*4.25,y+.05,5.56,p);
     box(.72,.23,.53,stone,s*4.25,y+.12,5.68,p);
     box(.66,.23,.53,stone,s*4.25,y+4.82,5.68,p);
    }
    bar(p,brass,s*6.16,63.25,6.16,0,83.32,0,.23);
    add(p,new T.CylinderGeometry(.27,.65,3.4,8),copper,s*5.64,65.02,5.64);
    add(p,new T.SphereGeometry(.26,8,5),brass,s*5.64,66.81,5.64);
    bar(p,brass,s*5.64,66.72,5.64,s*5.64,68.33,5.64,.086);
    box(1.3,.56,1.32,stone,s*5.64,63.22,5.64,p);
  }
  for(const [r,w,z,m] of [[4.1,.34,5.06,stone],[3.74,.135,5.19,brass],[3.54,.088,5.15,flame]])rim(p,m,0,57.82,z,r,w,Math.PI);
  rim(p,navy,0,49.7,5.81,4.34,.31);rim(p,brass,0,49.7,6.00,4.27,.132);
  for(const s of [-1,1]){
   box(.4,2.63,.46,stone,s*4.04,55.25,5.03,p);
   box(.14,2.72,.14,brass,s*3.74,55.25,5.18,p);
   box(.16,2.72,.15,flame,s*3.52,55.25,5.16,p);
  }
  // Slate dormer with a copper surround at the base of the steeple.
  const a=new T.Group();a.position.set(0,63.35,6.15);a.rotation.x=-.29;p.add(a);
  for(const s of [-1,1]){
   bar(a,copper,s*2.54,.04,0,0,3.28,0,.38,.42);
   bar(a,brass,s*2.17,.04,.15,0,2.94,.15,.09);
  }
  rosette(a,0,1.14,.14,.69);
  for(let j=-2;j<=2;j++)bar(p,copper,j*2.02,63.32,6.21,0,83.2,.11,.094);
 }
 for(const s of [-1,1]){
   for(const z of [-1,1]){
    for(const y of [28.7,33.95,39.2])box(1.18,.34,1.18,M.trim,5.38*s,y,5.38*z,g);
   }
   light(s*4.2,29.1,6.03,3.72,13.99);light(s*5.2,45.69,6.36,2.26,8.02);
   light(s*4.92,55.38,5.94,2.9,6.68);halo(s*3.45,57.4,5.55,5.4);
 }
 halo(0,59.1,2.41,9.4);
 // Central banner between the two vertically stacked rows of tower windows.
 function pennant(x,y,z,w,h){
  const s=new T.Shape();s.moveTo(-w/2,h);s.lineTo(w/2,h);s.lineTo(w/2,.74);s.lineTo(0,0);s.lineTo(-w/2,.74);s.closePath();
  add(g,new T.ExtrudeGeometry(s,{depth:.085,bevelEnabled:false}),navy,x,y,z);
  for(const e of [-1,1]){
    box(.062,h-.79,.06,brass,x+e*(w*.5-.14),y+.81,z+.11,g);
    bar(g,brass,x+e*(w*.5-.14),y+.83,z+.11,x,y+.19,z+.11,.07);
  }
  box(w+.8,.12,.16,brass,x,y+h,z+.1,g);
  for(let k=0;k<3;k++){
    const loop=rim(g,brass,x,y+h*.69,z+.2,w*.33,.06);
    loop.scale.y=.45;loop.rotation.z=k*Math.PI/3;
  }
  add(g,new T.CircleGeometry(w*.065,10),flame,x,y+h*.69,z+.205);
  box(.068,h*.33,.042,brass,x,y+h*.16,z+.14,g);
 }
 pennant(0,30.61,5.88,2.43,11.32);
 // Keep the wing masonry, then add recessed spandrels and projecting corbels.
 function gallery(x,z,w,top,n){
  box(w+.44,.45,.6,navy,x,top-.36,z+.18,g);
  box(w+.87,.21,.77,brass,x,top+.18,z+.36,g);
  box(w+1.06,.29,.82,stone,x,top+.45,z+.4,g);
  box(w+1.46,.2,.95,navy,x,top+.74,z+.49,g);
  for(let i=0;i<n*3;i++)box(.26,.49,.47,stone,x+(i+.5-n*1.5)*w/(n*3),top-.31,z+.47,g);
  for(let i=0;i<=n;i+=3){
   const u=x+(i/n-.5)*w;
   box(.94,top-1.61,.52,M.brick,u,.96,z+.15,g);
   box(.56,top-2.05,.52,M.stone,u,1.03,z+.22,g);
   for(const y of [1.09,top-1.28,top-.89])box(1.13,.37,.91,stone,u,y,z+.39,g);
   light(u,1.52,z+.62,4.67,top-2.26);
  }
  for(let j=1;j<3;j++){
   const y=1+(top-1)*j/3;
   box(w,.25,.29,inlay,x,y-.34,z+.09,g);
   box(w,.11,.44,stone,x,y-.06,z+.13,g);
  }
 }
 for(const s of [-1,1]){
  gallery(s*33,10,32,17,9);gallery(s*52,15,12,17,3);
  const x=s*52;
  box(13.22,1.25,1.03,M.brick,x,17.64,15.07,g);
  box(14.05,.25,1.16,stone,x,18.78,15.35,g);
  box(14.6,.17,1.21,brass,x,19.04,15.4,g);
  for(const e of [-1,1]){
   bar(g,navy,x+e*12.95,18.7,15.77,x,26.06,15.77,.42,.49);
   bar(g,stone,x+e*12.65,18.39,15.83,x,25.55,15.83,.34,.39);
   bar(g,brass,x+e*12.45,18.07,15.79,x,25.15,15.79,.12,.46);
   box(.62,3.49,.54,stone,x+e*1.67,1,15.56,g);
   box(.31,2.72,.12,flame,x+e*.92,1.51,15.24,g);
   box(.07,2.72,.12,brass,x+e*.92,1.51,15.34,g);
  }
  box(4.42,.39,1.18,navy,x,4.87,15.77,g);box(4.82,.22,1.39,stone,x,5.21,15.74,g);
  rosette(g,x,21.62,15.74,1.99);halo(x,21.62,16.18,5.75);
  bar(g,brass,x,25.37,15.65,x,27.58,15.65,.14);
  add(g,new T.SphereGeometry(.29,10,6),brass,x,26.68,15.62);
  pennant(s*13.25,8.83,11.7,2.35,10.74);
  light(s*13.25,1.01,11.55,7,16.68);
  for(const k of [19.5,30.1,40.85]){
    box(.45,1.1,.58,navy,k*s,5.73,10.42,g);
    box(.31,.83,.44,flame,k*s,5.87,10.55,g);halo(s*k,6.19,10.86,4.7);
  }
  for(let i=0;i<20;i++){
   const u=x+s*(i-9.5)*.58;
   box(.27,.26,.43,stone,u,18.49,15.61,g);
  }
 }
 box(35.5,.48,.57,navy,0,20.64,11.18,g);
 box(35.67,.31,.61,brass,0,21.51,11.53,g);
 for(let i=-15;i<=15;i++)box(.32,.51,.51,stone,i*1.1,20.75,11.39,g);
 // Carved pediment and tall glazed vestibule on the principal axis.
 for(const e of [-1,1]){
  bar(g,stone,0,17.89,18.43,e*12.97,13.32,18.43,.4,.46);
  bar(g,brass,0,17.46,18.44,e*12.52,13.08,18.44,.15,.2);
  for(let i=0;i<9;i++){
    const x=(i*.91+2.02)*e;
    const h=(10.32-Math.abs(x))*.307;
    box(.13,h,.16,brass,x,13.69,18.25,g);
  }
  for(const x of [10.8,9.66])box(.18,1.13,.24,brass,x*e,11.89,18.03,g);
  box(.41,4.86,.45,M.stone,e*1.85,1.82,11.71,g);
  for(const dx of [.45,1.18]){
    box(.58,3.75,.09,flame,dx*e,2.29,11.54,g);
    for(let i=0;i<6;i++)box(.63,.07,.11,navy,dx*e,2.63+i*.61,11.62,g);
  }
 }
 box(25.78,.25,.52,stone,0,13.21,18.27,g);
 box(24.28,.15,.44,brass,0,11.75,18.19,g);
 rosette(g,0,15.16,18.41,1.33);
 rim(g,stone,0,6.64,11.78,1.95,.22,Math.PI);
 add(g,new T.CircleGeometry(1.77,28,0,Math.PI),flame,0,6.64,11.58);
 for(let i=0;i<9;i++){
   const a=i*Math.PI/8;bar(g,navy,0,6.64,11.66,Math.cos(a)*1.8,6.64+Math.sin(a)*1.8,11.66,.095);
 }
 for(let i=0;i<6;i++){
   const x=-9+3.6*i;
   for(const y of [2.55,10.66,11.04]){const t=rim(g,brass,x,y,15,.64,.077);t.rotation.x=Math.PI/2;}
   box(1.75,.25,1.72,navy,x,11.42,15,g);
   for(let f=0;f<12;f++){
    const a=f*Math.PI/6;bar(g,stone,x+.605*Math.cos(a),2.65,15+.605*Math.sin(a),x+.542*Math.cos(a),10.59,15+.542*Math.sin(a),.071);
   }
   light(x,2.48,15.78,2.44,8.54);halo(x,2.58,15.77,3.86);
 }
 for(let i=-2;i<=2;i++){
   const x=i*3.6;
   box(.1,1.08,.1,brass,x,10.69,15.21,g);box(.56,.81,.55,flame,x,9.92,15.21,g);
   for(const y of [9.84,10.72])box(.75,.12,.76,navy,x,y,15.21,g);
   halo(x,10.37,15.72,4.3);
 }
 // Soft light falloff generated once in local wall coordinates.
 for(const [geos,isBeam] of [[pools,true],[glints,false]]){
   const [c,q]=canvas(128,128),image=q.createImageData(128,128);
   for(let y=0;y<128;y++)for(let x=0;x<128;x++){
    const dx=(x-63.5)/64,dy=(y-63.5)/64,t=1-y/128;
    const a=isBeam?Math.pow(1-t,1.72)*Math.exp(-dx*dx/(.031+.62*t))*Math.min(1,(1-t)*25):Math.pow(Math.max(0,1-Math.hypot(dx,dy)),2.55);
    image.data.set([255,143,38,Math.round(255*a)],4*(x+128*y));
   }
   q.putImageData(image,0,0);
   const lightMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{hour:dayPhase,f:{value:new T.CanvasTexture(c)},strength:{value:isBeam?.50:.35}},
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform sampler2D f;uniform float hour,strength;
      void main(){vec4 c=texture2D(f,v);gl_FragColor=vec4(c.rgb,c.a*strength*smoothstep(.1,1.23,hour));}`});
   const wallLight=new T.Mesh(mergeGeos(geos),lightMat);wallLight.raycast=()=>{};g.add(wallLight);
 }
}

/* Founders' Hall + clock tower */
let clockTex,clockCtx;
{
  const g=group('main',0,-72);
  block('brickArch',34,20,22,0,0,g,0,true,{floors:4,door:false}); gable(34,22,8,0,22.75,0,g,0,M.brick,{dormers:true,chim:false});
  for(const sx of [-1,1]){ block('brick',32,16,18,sx*33,1,g,0,true,{floors:3,door:false}); gable(32,18,7,sx*33,18.75,1,g,0,M.brick,{dormers:true}); block('brick',12,16,24,sx*52,3,g,0,true,{floors:3}); gable(12,24,7,sx*52,18.75,3,g,Math.PI/2,M.brick,{chim:false}); }
  // portico
  box(26,1.2,8,M.plinth,0,0,14.5,g); for(let k=0;k<4;k++) box(14,.3,1.1,M.plinth,0,1.2-k*.3,19+k*1.1,g);
  box(22,.6,6,M.stone,0,1.2,14,g);
  for(let i=0;i<6;i++) column(-9+i*3.6,1.8,15,10,g,.6);
  box(24,1.4,7,M.trim,0,11.8,14.5,g); pediment(24.8,4.2,7,0,13.2,14.5,g);
  box(3,4.6,.3,M.door,0,1.8,11.15,g);box(4,.6,.5,M.trim,0,6.4,11.2,g);
  // tower
  block('brick',11,21,11,0,0,g,22.5,false,{floors:4,door:false,lit:.3});
  box(12.4,1.2,12.4,M.trim,0,44,0,g);
  box(11.6,9,11.6,M.stone,0,45.2,0,g);
  box(12.6,1,12.6,M.trim,0,54.2,0,g);
  for(const [px,pz] of [[-5,-5],[5,-5],[-5,5],[5,5]]) column(px,55.2,pz,7,g,.55);
  
  {}
  box(12.8,1,12.8,M.trim,0,62.2,0,g);
  const spire=new T.Mesh(new T.ConeGeometry(8.6,20,4),M.slate);spire.rotation.y=Math.PI/4;spire.position.set(0,73.2,0);spire.castShadow=true;g.add(spire);
  for(const sx of [-1,1])for(const sz of [-1,1]){const pin=new T.Mesh(new T.ConeGeometry(.6,4,8),M.slate);pin.position.set(sx*5.6,65.2,sz*5.6);g.add(pin);}
  const fin=new T.Mesh(new T.CylinderGeometry(.12,.12,5,6),M.gold);fin.position.set(0,85,0);g.add(fin);
  const orb=new T.Mesh(new T.SphereGeometry(.7,16,12),M.gold);orb.position.set(0,84,0);g.add(orb);
  const [c,ctx]=canvas(512,512);clockTex=new T.CanvasTexture(c);clockTex.encoding=T.sRGBEncoding;clockTex.anisotropy=MAXANI;clockCtx=ctx;
  const cm=new T.MeshStandardMaterial({map:clockTex,transparent:true,roughness:.5,emissive:0xfff2d6,emissiveMap:clockTex,emissiveIntensity:.1});
  winMats.push(cm); cm.userData.clock=true;
  for(let k=0;k<4;k++){const p=new T.Mesh(new T.CircleGeometry(4.2,48),cm);const a=k*Math.PI/2;p.position.set(Math.sin(a)*5.85,49.7,Math.cos(a)*5.85);p.rotation.y=a;g.add(p);
    const ring=new T.Mesh(new T.TorusGeometry(4.3,.18,8,48),M.gold);ring.position.copy(p.position);ring.rotation.y=a;g.add(ring);}
  // Copper detailing, a lettered portico and architectural lighting.
  const rail=[],bands=[];
  for(const direction of [-1,1]){
    for(const axis of [-1,1]){
      rail.push(tb(.18,7.1,.18,direction*5.52,58.71,axis*5.52));
      rail.push(tb(.31,2.4,.31,direction*5.67,56.3,axis*5.67));
      bands.push(tb(.55,20,.55,direction*5.55,33.5,axis*5.55));
    }
    for(let n=-7;n<=7;n++){
      rail.push(tb(.095,1.58,.095,n*.72,56.02,direction*5.72));
      rail.push(tb(.095,1.58,.095,direction*5.72,56.02,n*.72));
    }
    rail.push(tb(11.7,.16,.16,0,56.84,direction*5.72));
    rail.push(tb(.16,.16,11.7,direction*5.72,56.84,0));
    for(const level of [43.78,45.08,54.3,62.9]){
      rail.push(tb(12.85,.17,.22,0,level,direction*6.29));
      rail.push(tb(.22,.17,12.85,direction*6.29,level,0));
    }
    for(const level of [1.85,2.82,3.8,4.78,5.78])rail.push(tb(1.42,.08,.14,direction*.74,level,11.38));
    rail.push(tb(.09,4.65,.19,direction*.12,4.1,11.42));
  }
  const bronze=new T.MeshStandardMaterial({color:0xc49759,roughness:.34,metalness:.68,envMapIntensity:1.2});
  g.add(new T.Mesh(mergeGeos(rail),bronze),new T.Mesh(mergeGeos(bands),M.trim));
  const [label,pen]=canvas(1536,112);
  pen.fillStyle='#102737';pen.fillRect(0,0,label.width,label.height);
  pen.fillStyle='#ffe1a3';pen.font='bold 77px Georgia, serif';
  pen.textAlign='center';pen.textBaseline='middle';pen.fillText('M c K A Y   U N I V E R S I T Y',768,58,1440);
  const labelMap=new T.CanvasTexture(label);labelMap.encoding=T.sRGBEncoding;
  const signMat=new T.MeshStandardMaterial({map:labelMap,emissive:0xffe3bb,emissiveMap:labelMap,roughness:.63});
  signMat.userData.clock=true;winMats.push(signMat);
  const brass=new T.Mesh(new T.PlaneGeometry(17.7,1.24),signMat);
  brass.position.set(0,12.52,18.065);g.add(brass);

  dressHall(g);
  anchors.main=new T.Vector3(0,90,-72);
}
function drawClock(d){
 const g=clockCtx;d=d||new Date();
 g.setTransform(2,0,0,2,256,256);
 const circle=(r,color,w)=>{g.beginPath();g.arc(0,0,r,0,Math.PI*2);if(w){g.lineWidth=w;g.strokeStyle=color;g.stroke();}else{g.fillStyle=color;g.fill();}};
 const enamel=g.createRadialGradient(-33,-55,0,0,0,124);
 enamel.addColorStop(0,'#28445a');enamel.addColorStop(.6,'#0c2133');enamel.addColorStop(1,'#04101d');
 g.clearRect(-128,-128,256,256);circle(128,enamel);
 circle(121,'#edaf50',6);circle(114,'#ffdf8d',1.3);circle(99,'#ce913a',1.5);
 circle(66,'#e3a64f',1.7);circle(60,'#b9894b',1);circle(32,'#886a40',1);
 g.font='bold 24px Georgia, serif';g.textAlign='center';g.textBaseline='middle';
 const rn=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
 for(let i=0;i<60;i++){
  g.save();g.rotate(i*Math.PI/30);g.fillStyle='#ffd887';
  g.fillRect(i%5?-1:-2.5,-112,i%5?2:5,i%5?5:11);
  if(i%5===0){
   g.save();g.translate(0,-82);if(i>15&&i<45)g.rotate(Math.PI);
   g.fillStyle='#ffe3a3';g.fillText(rn[i/5],0,0,38);g.restore();
   g.fillStyle='#997549';g.beginPath();g.moveTo(0,-56);g.lineTo(2,-40);g.lineTo(0,-23);g.lineTo(-2,-40);g.fill();
  }
  g.restore();
 }
 const hand=(a,l,w)=>{g.save();g.rotate(a);g.fillStyle='#fff0ae';g.strokeStyle='#120e1e';
  g.lineWidth=2;g.beginPath();g.moveTo(0,-l);g.lineTo(w,-l+19);g.lineTo(w*.55,14);g.lineTo(-w*.55,14);g.lineTo(-w,-l+19);g.closePath();g.stroke();g.fill();g.restore();};
 hand((d.getHours()%12+d.getMinutes()/60)*Math.PI/6,58,6.5);
 hand((d.getMinutes()+d.getSeconds()/60)*Math.PI/30,92,4.6);
 circle(9,'#de9230');circle(5,'#fff0bc');clockTex.needsUpdate=true;
}

drawClock();

/* Explore — domed observatory hall (limestone) */
{
  const g=group('explore',-86,-8);
  block('stone',40,12,26,0,0,g,0,true,{floors:2,arch:true,door:false}); block('stone',18,8,30,-24,0,g,0,true,{floors:2,door:false});
  const drum=new T.Mesh(new T.CylinderGeometry(9.5,9.5,4.5,48),M.stone);drum.position.set(0,16,0);drum.castShadow=true;g.add(drum);
  for(let k=0;k<16;k++){const a=k/16*Math.PI*2;const pl=new T.Mesh(boxGeo(.7,4.5,.5),M.trim);pl.position.set(Math.cos(a)*9.6,16,Math.sin(a)*9.6);pl.rotation.y=-a;g.add(pl);}
  const dome=new T.Mesh(new T.SphereGeometry(9.4,48,24,0,Math.PI*2,0,Math.PI/2),M.copper);dome.position.set(0,18.25,0);dome.castShadow=true;g.add(dome);
  for(let k=0;k<12;k++){const rib=new T.Mesh(new T.TorusGeometry(9.45,.12,6,32,Math.PI/2),M.copper);rib.position.set(0,18.25,0);rib.rotation.set(0,k/12*Math.PI*2,Math.PI/2);g.add(rib);}
  const slit=new T.Mesh(new T.BoxGeometry(1.4,9.6,9.6),M.dark);slit.position.set(0,23,2.4);slit.rotation.x=-.5;g.add(slit);
  const lan=new T.Mesh(new T.CylinderGeometry(1.2,1.4,2.4,16),M.trim);lan.position.set(0,28.3,0);g.add(lan);
  box(16,1,6,M.plinth,0,0,15.5,g);for(let i=0;i<4;i++)column(-6+i*4,1,15.5,9.5,g,.5);box(17,1.2,7,M.trim,0,10.5,15.5,g);pediment(17,3,7,0,11.7,15.5,g);
  box(2.4,3.6,.3,M.door,0,1,13.1,g);
  anchors.explore=new T.Vector3(-86,34,-8);
}
/* Design — glass studio + brick block */
const glassFac=(()=>{const cw=128,ch=128,cols=8,rows=4,W=cols*cw,H=rows*ch;const [c,g]=canvas(W,H),[e,ge]=canvas(W,H);ge.fillStyle='#000';ge.fillRect(0,0,W,H);
  for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){const x0=q*cw,y0=r*ch,gr=g.createLinearGradient(0,y0,0,y0+ch),t=(rnd()-.5)*14;gr.addColorStop(0,`rgb(${150+t|0},${176+t|0},${196+t|0})`);gr.addColorStop(1,`rgb(${48+t|0},${66+t|0},${88+t|0})`);g.fillStyle=gr;g.fillRect(x0,y0,cw,ch);
    if(rnd()<.6){ge.fillStyle=rnd()<.7?'#fff1d6':'#e6eefc';ge.globalAlpha=.55+rnd()*.45;ge.fillRect(x0,y0+6,cw,ch-30);ge.globalAlpha=1;ge.fillStyle='rgba(0,0,0,.35)';for(let k=0;k<3;k++)ge.fillRect(x0+rnd()*cw*.8,y0+ch*.45,10+rnd()*20,ch*.4);}
    g.fillStyle='#38414c';g.fillRect(x0,y0+ch-22,cw,22);g.fillStyle='#c9ced4';for(let k=0;k<=4;k++)g.fillRect(x0+k*cw/4-1.5,y0,3,ch);g.fillRect(x0,y0+ch-24,cw,3);}
  return {map:ctex(c),em:ctex(e)};})();
function glassMatFor(w,h){const map=glassFac.map.clone(),em=glassFac.em.clone();map.needsUpdate=em.needsUpdate=true;map.repeat.set(w/32,h/16);em.repeat.copy(map.repeat);const m=new T.MeshStandardMaterial({map,emissiveMap:em,emissive:0xffffff,emissiveIntensity:.3,roughness:.12,metalness:.6,envMapIntensity:1.5});winMats.push(m);return m;}
{
  const g=group('design',88,-8);
  {const gm=glassMatFor(40,16),gs=glassMatFor(22,16);const b=new T.Mesh(new T.BoxGeometry(40,16,22),[gs,gs,M.roofFlat,M.roofFlat,gm,gm]);b.position.set(4,8.8,0);b.castShadow=b.receiveShadow=true;g.add(b);box(40.6,.8,22.6,M.plinth,4,0,0,g);
   for(let i=0;i<=10;i++){box(.25,16,.3,M.iron,4-20+i*4,.8,11.1,g);box(.25,16,.3,M.iron,4-20+i*4,.8,-11.1,g);}}
  block('brick',16,24,18,-18,4,g,0,true,{floors:5,door:false});
  box(46,.8,30,M.iron,6,17.2,0,g);
  box(14,.6,8,M.iron,4,5,14,g); for(const px of [-2,10]) box(.4,5,.4,M.iron,px,0,17.5,g);
  anchors.design=new T.Vector3(88,32,-8);
}
/* Learn — library with portico */
{
  const g=group('learn',88,92,-Math.PI/2);
  block('library',48,14,26,0,0,g,0,true,{door:false,lit:.85}); box(49,1.6,27,M.trim,0,15.5,0,g); box(44,1.2,22,M.trim,0,17.1,0,g);
  box(28,1.2,10,M.plinth,0,0,18,g); box(26,.8,8,M.stone,0,1.2,17.5,g); for(let k=0;k<3;k++) box(16,.3,1,M.plinth,0,.9-k*.3,23.4+k*1,g);
  for(let i=0;i<6;i++) column(-10+i*4,2,19,11,g,.7);
  box(26,1.4,8,M.trim,0,13,18.5,g); pediment(26.8,4.4,8,0,14.4,18.5,g);
  box(3,5,.3,M.door,0,2,13.2,g);
  const dome=new T.Mesh(new T.SphereGeometry(6,32,16,0,Math.PI*2,0,Math.PI/2),M.copper);dome.position.set(0,18.3,0);dome.castShadow=true;g.add(dome);
  anchors.learn=new T.Vector3(88,30,92);
}
/* Reflect — lakeside chapel-library */
{
  const g=group('reflect',-88,92,Math.PI/2);
  block('chapel',36,12,16,0,0,g,0,false,{noQuoin:false,door:false,lit:.9}); gable(36,16,10,0,13,0,g,0,M.brick,{chim:false});
  for(let i=0;i<6;i++){for(const sz of [-1,1])box(1,9,1.2,M.brick,-15+i*6,1,sz*8.5,g);}
  block('brick',8,22,8,20,0,g,0,false,{door:false,lit:.2}); box(9,1,9,M.trim,20,23,0,g);
  const sp=new T.Mesh(new T.ConeGeometry(6,14,4),M.slate);sp.rotation.y=Math.PI/4;sp.position.set(20,31,0);sp.castShadow=true;g.add(sp);
  const cross=new T.Mesh(new T.SphereGeometry(.5,12,8),M.gold);cross.position.set(20,38.4,0);g.add(cross);
  const rose=new T.Mesh(new T.CircleGeometry(2.6,32),new T.MeshStandardMaterial({color:0x3a2d52,emissive:0xff9a48,emissiveIntensity:.3,roughness:.3}));winMats.push(rose.material);rose.position.set(-18.45,17,0);rose.rotation.y=-Math.PI/2;g.add(rose);
  const rr=new T.Mesh(new T.TorusGeometry(2.7,.25,8,32),M.stone);rr.position.copy(rose.position);rr.rotation.y=-Math.PI/2;g.add(rr);
  box(2.2,4.2,.3,M.door,-18.2,1,0,g).rotation.y=Math.PI/2;
  anchors.reflect=new T.Vector3(-88,40,92);
}
/* residence halls & gymnasium */
for(const [x,z,r] of [[-160,-120,0],[-160,-160,0],[160,-120,0],[160,-160,0],[-170,-60,Math.PI/2]]){const g=group(null,x,z,r);block('dorm',52,16,14,0,0,g,0,true,{floors:4,lit:.6});gable(52,14,6,0,18.75,0,g,0,M.brick,{dormers:true});}
{const g=group(null,0,-150);block('stone',70,10,30,0,0,g,0,true,{floors:2,arch:true});const v=new T.Mesh(new T.CylinderGeometry(16,16,70,40,1,true,0,Math.PI),M.slate);v.rotation.z=Math.PI/2;v.rotation.y=Math.PI/2;v.scale.set(1,1,.45);v.position.set(0,12,0);v.castShadow=true;g.add(v);
 for(const sx of [-1,1]){const e=new T.Mesh(new T.CircleGeometry(16,40,0,Math.PI),M.stone);e.scale.set(1,.45,1);e.position.set(sx*35.02,12,0);e.rotation.y=sx*Math.PI/2;g.add(e);}}

/* ---- ancillary buildings ---- */
// porter's lodge by the gate
{const g=group(null,26,152,0);block('brick',10,5,8,0,0,g,0,true,{floors:1,lit:.8});gable(10,8,4,0,6.75,0,g,0,M.brick,{chim:true});}
// bookshop & café flanking the boulevard
for(const sx of [-1,1]){const g=group(null,sx*44,132,sx*Math.PI/2*-1);block('brick',22,9,12,0,0,g,0,true,{floors:2,lit:.8});gable(22,12,5,0,10.75,0,g,0,M.brick,{dormers:true});
  const aw=new T.Mesh(new T.BoxGeometry(14,.15,2.4),new T.MeshStandardMaterial({color:sx<0?0x24384f:0x5a2427,roughness:.8}));aw.position.set(0,4.1,7.2);aw.rotation.x=.25;aw.castShadow=true;g.add(aw);}
// student union & dining hall
{const g=group(null,-160,40,Math.PI/2);block('brickArch',40,12,20,0,0,g,0,true,{floors:2,lit:.75});gable(40,20,8,0,14.75,0,g,0,M.brick,{dormers:true});
 box(14,1,6,M.plinth,0,0,12.5,g);for(let i=0;i<4;i++)column(-5.25+i*3.5,1,13,8,g,.45);box(15,1,6.5,M.trim,0,9,12.8,g);pediment(15,2.6,6.5,0,10,12.8,g);}
// Victorian glasshouse (botanic conservatory)
{const g=group(null,150,-50,0);const gm=new T.MeshPhysicalMaterial({color:0xdfeef0,roughness:.05,metalness:0,transmission:.0,transparent:true,opacity:.38,envMapIntensity:1.6,side:T.DoubleSide});
 box(30,1,14,M.plinth,0,0,0,g);const body=new T.Mesh(new T.BoxGeometry(28,6,12),gm);body.position.set(0,4,0);g.add(body);
 const vault=new T.Mesh(new T.CylinderGeometry(6,6,28,24,1,true,0,Math.PI),gm);vault.rotation.z=Math.PI/2;vault.rotation.y=Math.PI/2;vault.position.set(0,7,0);g.add(vault);
 const cdome=new T.Mesh(new T.SphereGeometry(5,24,12,0,Math.PI*2,0,Math.PI/2),gm);cdome.position.set(0,12.5,0);g.add(cdome);
 for(let i=0;i<=14;i++){box(.12,6,.12,frameMat,-14+i*2,1,6,g);box(.12,6,.12,frameMat,-14+i*2,1,-6,g);const rib=new T.Mesh(new T.TorusGeometry(6,.07,4,24,Math.PI),frameMat);rib.position.set(-14+i*2,7,0);rib.rotation.y=Math.PI/2;g.add(rib);}
 const inner=new T.Mesh(new T.SphereGeometry(4,10,8),new T.MeshStandardMaterial({color:0x3f6f35,roughness:.9}));inner.scale.set(3,1,1.1);inner.position.set(0,4,0);g.add(inner);}
// faculty cottages
for(const [x,z,r] of [[-218,-20,Math.PI/2],[-218,10,Math.PI/2],[218,-60,-Math.PI/2]]){const g=group(null,x,z,r);block('brick',12,6,9,0,0,g,0,true,{floors:2,lit:.7});gable(12,9,5,0,7.75,0,g,0,M.brick,{});}
// boathouse on the lake
{const g=group(null,-100,154,-.5);const wd=pbr('bark',2,{color:0x6d5440,roughness:.85});box(10,5,7,wd,0,0,0,g,0);gable(10,7,3.5,0,5,0,g,0,wd,{chim:false});box(10,.3,8,wd,0,-.2,6,g);}
// grandstand by the track
{const g=group(null,240,60,-Math.PI/2);for(let k=0;k<7;k++)box(56,.5,1.1,M.plinth,0,k*.55,-k*1.1+3,g);const rf=new T.Mesh(new T.BoxGeometry(58,.3,7),M.slate);rf.position.set(0,6.4,-1);rf.rotation.x=-.12;rf.castShadow=true;g.add(rf);for(let i=0;i<6;i++)box(.3,6,.3,M.iron,-27+i*10.8,0,-4,g);}

/* ---- north quad (along the north walk) & international house ---- */
// Science Hall — brick laboratories with a rooftop observatory turret, facing the north walk
{const g=group('science',-110,-66,Math.PI);
 block('brick',40,14,20,-5,0,g,0,true,{floors:3,lit:.7}); gable(40,20,7,-5,16.75,0,g,0,M.brick,{dormers:true,chim:false});
 block('stone',11,20,11,20,1,g,0,true,{floors:4,door:false,lit:.5});
 const drum=new T.Mesh(new T.CylinderGeometry(4.3,4.3,2.6,40),M.stone);drum.position.set(20,23.3,1);drum.castShadow=true;g.add(drum);
 const dm=new T.Mesh(new T.SphereGeometry(4.2,40,20,0,Math.PI*2,0,Math.PI/2),M.copper);dm.position.set(20,24.6,1);dm.castShadow=true;g.add(dm);
 const sl=new T.Mesh(new T.BoxGeometry(.9,4.4,4.4),M.dark);sl.position.set(20,26.6,2.2);sl.rotation.x=-.55;g.add(sl);
 for(const sx of [-17,-11,1,7]){const st=new T.Mesh(new T.CylinderGeometry(.45,.55,4.2,12),M.copper);st.position.set(sx,22.5,-3);st.castShadow=true;g.add(st);const cap=new T.Mesh(new T.ConeGeometry(.8,.7,12),M.copper);cap.position.set(sx,24.9,-3);g.add(cap);}
 box(12,.3,3,M.plinth,-5,0,12.4,g);}
// Concert Hall — temple-fronted auditorium with a fly tower
{const g=group('music',110,-68,Math.PI);
 block('stone',34,16,28,0,0,g,0,true,{floors:2,arch:true,door:false,lit:.6}); gable(28,34,8,0,18.75,0,g,Math.PI/2,M.stone,{chim:false});
 box(18,12,12,M.stone,0,17,-9,g);box(18.8,.8,12.8,M.trim,0,29,-9,g);
 box(30,1.4,10,M.plinth,0,0,19,g);for(let k=0;k<4;k++)box(22,.35,1.1,M.plinth,0,1.05-k*.35,24.6+k*1.1,g);
 for(let i=0;i<8;i++)column(-12.25+i*3.5,1.4,19.5,12,g,.62);
 box(30,1.6,9,M.trim,0,13.4,19,g);pediment(30.6,5,9,0,15,19,g);
 for(const px of [-6,0,6])box(2.6,5.2,.3,M.door,px,1.4,14.15,g);
 const lyre=new T.Mesh(new T.TorusGeometry(1.3,.16,8,32),M.gold);lyre.position.set(0,17,23.6);g.add(lyre);}
// Museum of Art — rotunda between two top-lit galleries
{const g=group('museum',-85,-160,0);
 for(const sx of [-1,1]){block('stone',22,10,18,sx*20,0,g,0,true,{floors:1,lit:.3,door:false});box(16,1.2,10,glassMatFor(16,6),sx*20,12.2,0,g);}
 const rot=new T.Mesh(new T.CylinderGeometry(10,10,15,48),M.stone);rot.position.set(0,8.5,0);rot.castShadow=rot.receiveShadow=true;g.add(rot);
 box(21.4,.8,21.4,M.plinth,0,0,0,g);const rc=new T.Mesh(new T.CylinderGeometry(10.6,10.6,1.2,48),M.trim);rc.position.set(0,16.4,0);g.add(rc);
 for(let k=0;k<20;k++){const a=k/20*Math.PI*2;const pl=new T.Mesh(boxGeo(.8,13,.5),M.trim);pl.position.set(Math.cos(a)*10.1,8.5,Math.sin(a)*10.1);pl.rotation.y=-a;g.add(pl);}
 const dm=new T.Mesh(new T.SphereGeometry(10.2,48,24,0,Math.PI*2,0,Math.PI/2),M.trim);dm.scale.y=.8;dm.position.set(0,17,0);dm.castShadow=true;g.add(dm);
 const lan=new T.Mesh(new T.CylinderGeometry(1.5,1.8,3,16),M.stone);lan.position.set(0,26.5,0);g.add(lan);const lc=new T.Mesh(new T.ConeGeometry(2,1.6,16),M.copper);lc.position.set(0,28.8,0);g.add(lc);
 box(18,1.2,8,M.plinth,0,0,13.5,g);for(let k=0;k<3;k++)box(14,.35,1.1,M.plinth,0,.85-k*.35,18+k*1.1,g);
 for(let i=0;i<6;i++)column(-7.5+i*3,1.2,14,10,g,.55);box(19,1.3,8,M.trim,0,11.2,13.5,g);pediment(19.6,3.6,8,0,12.5,13.5,g);
 box(3,4.6,.3,M.door,0,1.2,10.05,g);}
// Hall of Engineering — glass studio, brick stair towers, saw-tooth workshop behind
{const g=group('engineering',85,-162,0);
 {const gm=glassMatFor(36,14),gs=glassMatFor(18,14);const b=new T.Mesh(new T.BoxGeometry(36,14,18),[gs,gs,M.roofFlat,M.roofFlat,gm,gm]);b.position.set(0,7.8,2);b.castShadow=b.receiveShadow=true;g.add(b);box(36.6,.8,18.6,M.plinth,0,0,2,g);box(37,.6,19,M.iron,0,14.8,2,g);
  for(let i=0;i<=9;i++)box(.25,14,.3,M.iron,-18+i*4,.8,11.1,g);}
 for(const sx of [-1,1])block('brick',8,18,10,sx*22,2,g,0,true,{floors:4,door:false,lit:.4});
 box(34,7,16,M.brick,0,0,-15,g);
 for(let i=0;i<5;i++){const s=new T.Shape();s.moveTo(0,0);s.lineTo(6.8,0);s.lineTo(0,3.4);s.closePath();const sg=new T.ExtrudeGeometry(s,{depth:16,bevelEnabled:false});sg.translate(0,0,-8);const m=new T.Mesh(sg,[M.slate,glassMatFor(4,3)]);m.position.set(-17+i*6.8,7,-15);m.castShadow=true;g.add(m);}
 const mast=new T.Mesh(new T.CylinderGeometry(.12,.2,9,8),M.iron);mast.position.set(22,23.4,2);g.add(mast);
 box(10,.3,4,M.plinth,0,0,13,g);box(4,4,.3,M.door,0,.8,11.2,g);}
// International House — guest house for visiting researchers, west lawn
{const g=group('intl',-215,52,Math.PI);
 block('brick',30,9,14,0,0,g,0,true,{floors:2,lit:.85}); gable(30,14,5.5,0,10.75,0,g,0,M.brick,{dormers:true});
 box(10,.8,4,M.plinth,0,0,9,g);for(let i=0;i<4;i++)column(-3.6+i*2.4,.8,9.6,5.4,g,.35);box(10.4,.8,4.4,M.trim,0,6.2,9,g);
 const aw=new T.Mesh(new T.BoxGeometry(8,.12,2),new T.MeshStandardMaterial({color:0x1d4a3a,roughness:.8}));aw.position.set(12,3.6,8);aw.rotation.x=.25;g.add(aw);}
// walks into the new buildings
paveRect(-113,-94,-107,-79,.051,M.walk);paveRect(107,-94,113,-81,.051,M.walk);
paveRect(-88,-140,-82,-100,.051,M.walk);paveRect(82,-147,88,-100,.051,M.walk);
paveRect(-213,25,-170,19,.052,M.walk);paveRect(-218,41,-212,25,.051,M.walk);
// the founder's study window (2nd floor, west of the portico): always lit
{const fw=new T.Mesh(new T.PlaneGeometry(1.42,2.5),new T.MeshBasicMaterial({color:0xffd9a0,fog:false,toneMapped:false}));fw.position.set(-15.11,8.25,-60.95);scene.add(fw);
 const fl=new T.PointLight(0xffb060,0,22,2);fl.position.set(-15.1,8.3,-58.2);scene.add(fl);scene.userData.founderLight=fl;}

/* running track */
{
  const tr=new T.Shape();const rr=36,L=50;
  tr.moveTo(-L/2,-rr);tr.lineTo(L/2,-rr);tr.absarc(L/2,0,rr,-Math.PI/2,Math.PI/2);tr.lineTo(-L/2,rr);tr.absarc(-L/2,0,rr,Math.PI/2,Math.PI*1.5);
  const hole=new T.Path();const r2=28;hole.moveTo(-L/2,-r2);hole.lineTo(L/2,-r2);hole.absarc(L/2,0,r2,-Math.PI/2,Math.PI/2);hole.lineTo(-L/2,r2);hole.absarc(-L/2,0,r2,Math.PI/2,Math.PI*1.5);tr.holes.push(hole);
  const m=new T.Mesh(new T.ShapeGeometry(tr,32),new T.MeshStandardMaterial({color:new T.Color(0x8a3a28).convertSRGBToLinear(),roughness:.95}));m.rotation.x=-Math.PI/2;m.rotation.z=Math.PI/2;m.position.set(195,.05,60);m.receiveShadow=true;scene.add(m);
  {const stad=r=>{const p=new T.Path();p.moveTo(-L/2,-r);p.lineTo(L/2,-r);p.absarc(L/2,0,r,-Math.PI/2,Math.PI/2);p.lineTo(-L/2,r);p.absarc(-L/2,0,r,Math.PI/2,Math.PI*1.5);return p;};
   const lm=new T.MeshStandardMaterial({color:0xf4f1ea,roughness:.8,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),parts=[];
   for(let k=0;k<=6;k++){const r=28+k*8/6,sh=new T.Shape(stad(r+.06).getPoints(64));sh.holes.push(new T.Path(stad(r-.06).getPoints(64)));parts.push(new T.ShapeGeometry(sh));}
   for(const [x,w] of [[0,.5],[-L/2+.3,.12]]){const sh=new T.Shape();sh.moveTo(x-w/2,-36);sh.lineTo(x+w/2,-36);sh.lineTo(x+w/2,-28);sh.lineTo(x-w/2,-28);sh.closePath();parts.push(new T.ShapeGeometry(sh));}
   for(let k=0;k<6;k++){const r=28+(k+.5)*8/6,a=-Math.PI/2+k*.09,x=L/2+Math.cos(a)*r,y=Math.sin(a)*r;const sh=new T.Shape();sh.moveTo(x-.06,y-.6);sh.lineTo(x+.06,y-.6);sh.lineTo(x+.06,y+.6);sh.lineTo(x-.06,y+.6);sh.closePath();parts.push(new T.ShapeGeometry(sh));}
   const lines=new T.Mesh(mergeGeos(parts),lm);lines.rotation.copy(m.rotation);lines.position.set(195,.07,60);lines.receiveShadow=true;scene.add(lines);}
  const [c,g]=canvas(1024,1416);const pxm=1024/52;for(let i=0;i<12;i++){g.fillStyle=i%2?'#4a7a35':'#55873e';g.fillRect(0,i*118,1024,118);}
  for(let k=0;k<20000;k++){g.fillStyle=`rgba(${rnd()<.5?'20,40,10':'140,180,90'},.08)`;g.fillRect(rnd()*1024,rnd()*1416,2,3);}
  const X=x=>512+x*pxm,Y=z=>708+z*pxm;g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=.12*pxm;
  g.strokeRect(X(-17.5),Y(-30),35*pxm,60*pxm);g.beginPath();g.moveTo(X(-17.5),Y(0));g.lineTo(X(17.5),Y(0));g.stroke();g.beginPath();g.arc(X(0),Y(0),5*pxm,0,7);g.stroke();
  for(const sg of [-1,1]){g.strokeRect(X(-10),sg<0?Y(-30):Y(30-8),20*pxm,8*pxm);g.strokeRect(X(-5),sg<0?Y(-30):Y(30-3),10*pxm,3*pxm);g.beginPath();g.arc(X(0),Y(sg*22),.25*pxm,0,7);g.fill();}
  g.fillStyle='#fff';g.beginPath();g.arc(X(0),Y(0),.3*pxm,0,7);g.fill();
  const fl=flat(52,72,new T.MeshStandardMaterial({map:ctex(c),roughness:1}),195,60,.06);fl.material.map.repeat.set(1,1);fl.material.map.anisotropy=MAXANI;
}

/* gate, sign, flag */
let signCtx,signTex,flagCtx,flagTex;
{
  const g=group('gate',0,168);
  // piers: two grand ashlar piers for the carriage gate, two smaller for the pedestrian gates
  const gl=new T.MeshStandardMaterial({color:0x2a2418,emissive:0xffd08a,emissiveIntensity:.2,roughness:.2,transparent:true,opacity:.9});gl.userData.lamp=true;winMats.push(gl);
  for(const sx of [-1,1]){
    box(3.2,.6,3.2,M.plinth,sx*8.6,0,0,g);box(2.6,7.6,2.6,M.stone,sx*8.6,.6,0,g);box(2.9,.35,2.9,M.trim,sx*8.6,3.2,0,g);
    box(3.0,.5,3.0,M.trim,sx*8.6,8.2,0,g);box(2.4,.3,2.4,M.trim,sx*8.6,8.7,0,g);
    // lantern on top
    const L=new T.Group();L.position.set(sx*8.6,9,0);g.add(L);
    const base=new T.Mesh(new T.CylinderGeometry(.35,.5,.35,8),M.iron);base.position.y=.18;L.add(base);
    const glass=new T.Mesh(new T.CylinderGeometry(.42,.32,1.1,8),gl);glass.position.y=.9;L.add(glass);
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2;const r=new T.Mesh(new T.BoxGeometry(.05,1.15,.05),M.iron);r.position.set(Math.cos(a)*.4,.9,Math.sin(a)*.4);L.add(r);}
    const roof=new T.Mesh(new T.ConeGeometry(.6,.6,8),M.iron);roof.position.y=1.75;L.add(roof);const fin=new T.Mesh(new T.SphereGeometry(.09,8,6),M.gold);fin.position.y=2.1;L.add(fin);
    // crest plaque on pier face
    // pedestrian pier
    box(2.1,.5,2.1,M.plinth,sx*14,0,0,g);box(1.7,4.8,1.7,M.stone,sx*14,.5,0,g);box(2.0,.35,2.0,M.trim,sx*14,5.3,0,g);
    const urn=new T.Mesh(new T.LatheGeometry([[0,0],[.35,0],[.3,.15],[.5,.5],[.45,.8],[.25,.95],[.32,1.05],[0,1.1]].map(([x,y])=>new T.Vector2(x,y)),16),M.trim);urn.position.set(sx*14,5.65,0);g.add(urn);
  }
  // wrought-iron gate leaf: hinge at origin, extends along +x, crown rising toward the centre
  function leaf(W,H0,H1){const parts=[];const n=Math.round(W/.17);
    for(let i=0;i<=n;i++){const x=i/n*W,h=H0+(H1-H0)*Math.sin(i/n*Math.PI/2);parts.push(new T.CylinderGeometry(.022,.022,h,5).translate(x,h/2+.15,0));
      if(i%2===0)parts.push(new T.ConeGeometry(.06,.22,6).translate(x,h+.26,0));}
    for(const y of [.15,.55,2.1,2.3])parts.push(new T.BoxGeometry(W,.07,.07).translate(W/2,y,0));
    for(let k=0;k<=24;k++){const u=k/24,x=u*W,h=H0+(H1-H0)*Math.sin(u*Math.PI/2);if(k<24){const u2=(k+1)/24,x2=u2*W,h2=H0+(H1-H0)*Math.sin(u2*Math.PI/2);const L=Math.hypot(x2-x,h2-h);parts.push(new T.BoxGeometry(L,.07,.07).rotateZ(Math.atan2(h2-h,x2-x)).translate((x+x2)/2,(h+h2)/2+.05,0));}}
    for(const x of [0,W])parts.push(new T.BoxGeometry(.1,H0+.3,.1).translate(x,(H0+.3)/2,0));
    // scrolls between the two lower rails
    for(let k=0;k<Math.floor(W/.7);k++){parts.push(new T.TorusGeometry(.17,.022,5,14).translate(.35+k*.7,1.32,0));}
    // dog bars
    for(let k=0;k<Math.floor(W/.34);k++)parts.push(new T.ConeGeometry(.04,.3,5).rotateZ(Math.PI).translate(.17+k*.34,.4,0));
    return mergeGeos(parts.map(p=>p.index?p:p));}
  const leafG=leaf(7.1,3.6,5.0),pedG=leaf(2.6,2.8,2.8);
  for(const sx of [-1,1]){
    const lf=new T.Mesh(leafG,M.iron);lf.position.set(sx*7.25,0,-.2);lf.rotation.y=sx>0?Math.PI-1.35:1.35;lf.castShadow=true;g.add(lf);
    const pg=new T.Mesh(pedG,M.iron);pg.position.set(sx*13.05,0,-.2);pg.rotation.y=sx>0?Math.PI-1.2:1.2;pg.scale.x=1;pg.castShadow=true;g.add(pg);
    // crest medallion on each leaf
  }
  // overthrow: filigree arch carrying the name board
  {const arcs=[];const R=8.6;for(const [r,yy] of [[R,0],[R-.55,0]]){const c=new T.TorusGeometry(r,.075,6,64,Math.PI);c.scale(1,.36,1);c.translate(0,8.7+yy,0);arcs.push(c);}
   for(let k=1;k<12;k++){const a=k/12*Math.PI;const x=Math.cos(a)*(R-.27),y=8.7+Math.sin(a)*(R-.27)*.36;arcs.push(new T.TorusGeometry(.19,.03,5,14).translate(x,y,0));}
   arcs.push(new T.BoxGeometry(17.2,.1,.1).translate(0,8.75,0));
   const crestRing=new T.TorusGeometry(.55,.06,6,24).translate(0,12.2,0);arcs.push(crestRing);arcs.push(new T.ConeGeometry(.12,.6,6).translate(0,13.05,0));
   const m=new T.Mesh(mergeGeos(arcs),M.gold.clone());m.material.color.setHex(0x9a7a3a);m.material.metalness=.8;m.material.roughness=.4;m.castShadow=true;g.add(m);}
  const [c,ctx]=canvas(1024,192);signCtx=ctx;signTex=new T.CanvasTexture(c);signTex.encoding=T.sRGBEncoding;signTex.anisotropy=MAXANI;
  const sm=new T.MeshStandardMaterial({map:signTex,roughness:.6,metalness:.2});
  const sign=new T.Mesh(new T.BoxGeometry(10.4,1.95,.22),[M.iron,M.iron,M.iron,M.iron,sm,sm]);sign.position.set(0,10.15,0);g.add(sign);for(const sx of [-1,1]){const ch=new T.Mesh(new T.CylinderGeometry(.025,.025,.7,4),M.iron);ch.position.set(sx*4.6,11.4,0);g.add(ch);}
  const pole=new T.Mesh(new T.CylinderGeometry(.12,.16,17,8),M.iron);pole.position.set(22,8.5,-12);g.add(pole);
  const [fc,fctx]=canvas(512,320);flagCtx=fctx;flagTex=new T.CanvasTexture(fc);flagTex.encoding=T.sRGBEncoding;
  const fg=new T.PlaneGeometry(6,3.8,24,12);fg.translate(3,0,0);
  const flag=new T.Mesh(fg,new T.MeshStandardMaterial({map:flagTex,side:T.DoubleSide,roughness:.8}));flag.position.set(22.1,15,-12);flag.castShadow=true;g.add(flag);
  flag.userData.base=fg.attributes.position.array.slice();
  scene.userData.flag=flag;
  anchors.gate=new T.Vector3(0,20,168);
}
function drawSign(img){
  const g=signCtx,W=1024,H=192;
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a3560');gr.addColorStop(1,'#0c1d38');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.strokeStyle='#c9a44c';g.lineWidth=6;g.strokeRect(10,10,W-20,H-20);
  if(img){g.drawImage(img,38,18,130,156);g.drawImage(img,W-168,18,130,156);}
  g.fillStyle='#ecd593';g.textAlign='center';g.textBaseline='middle';g.font='700 66px Cinzel, Georgia, serif';g.fillText('McKAY UNIVERSITY',W/2,82);
  g.font='44px "Pinyon Script", "Snell Roundhand", cursive';g.fillStyle='#f3ecdb';g.fillText('Lux in Quaerendo  ·  Est. 2026',W/2,146);
  signTex.needsUpdate=true;
  const f=flagCtx;f.fillStyle='#11284a';f.fillRect(0,0,512,320);f.fillStyle='#c8a24b';f.fillRect(0,0,512,14);f.fillRect(0,306,512,14);
  if(img) f.drawImage(img,256-110,30,220,264);
  flagTex.needsUpdate=true;
}
drawSign(null);
{const img=new Image();img.onload=()=>{drawSign(img);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>drawSign(img));};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(crestSVG('t'));}

/* ---- perimeter: stone plinth, brick piers, wrought-iron railings all round the campus ---- */
const FENCE={x0:-250,x1:250,z0:-215,z1:168};
{
  const runs=[[-250,168,-15,168],[15,168,250,168],[250,168,250,-108],[250,-128,250,-215],[250,-215,6,-215],[-6,-215,-250,-215],[-250,-215,-250,-96],[-250,-80,-250,168]];
  const piers=[],plinths=[],pick=[],rails=[];
  for(const [a,b,c,d] of runs){const L=Math.hypot(c-a,d-b),n=Math.ceil(L/11),dx=(c-a)/L,dz=(d-b)/L,ang=Math.atan2(dx,dz);
    for(let i=0;i<=n;i++){const t=i/n*L;piers.push([a+dx*t,b+dz*t]);}
    plinths.push([(a+c)/2,(b+d)/2,L,ang]);rails.push([(a+c)/2,(b+d)/2,L,ang]);
    for(let t=.6;t<L-.6;t+=.24){if(t%11<.8||t%11>10.2)continue;pick.push([a+dx*t,b+dz*t,ang]);}}
  const pI=new T.InstancedMesh(boxGeo(1.1,3,1.1),M.brick,piers.length),cI=new T.InstancedMesh(boxGeo(1.4,.35,1.4),M.trim,piers.length),bI=new T.InstancedMesh(new T.SphereGeometry(.32,12,8),M.trim,piers.length);
  piers.forEach(([x,z],i)=>{dmy.rotation.set(0,0,0);dmy.scale.set(1,1,1);dmy.position.set(x,1.5,z);dmy.updateMatrix();pI.setMatrixAt(i,dmy.matrix);dmy.position.y=3.17;dmy.updateMatrix();cI.setMatrixAt(i,dmy.matrix);dmy.position.y=3.6;dmy.updateMatrix();bI.setMatrixAt(i,dmy.matrix);});
  const lI=new T.InstancedMesh(boxGeo(1,.7,.55),M.plinth,plinths.length);plinths.forEach(([x,z,L,a],i)=>{dmy.position.set(x,.35,z);dmy.rotation.set(0,a+Math.PI/2,0);dmy.scale.set(L,1,1);dmy.updateMatrix();lI.setMatrixAt(i,dmy.matrix);});
  const rI=new T.InstancedMesh(new T.BoxGeometry(1,.06,.06),M.iron,rails.length*2);rails.forEach(([x,z,L,a],i)=>{for(const k of [0,1]){dmy.position.set(x,k?2.25:.95,z);dmy.rotation.set(0,a+Math.PI/2,0);dmy.scale.set(L,1,1);dmy.updateMatrix();rI.setMatrixAt(i*2+k,dmy.matrix);}});
  const spG=mergeGeos([new T.CylinderGeometry(.022,.022,1.75,5).translate(0,1.575,0),new T.ConeGeometry(.05,.16,6).translate(0,2.5,0)]);
  const kI=new T.InstancedMesh(spG,M.iron,pick.length);pick.forEach(([x,z,a],i)=>{dmy.position.set(x,0,z);dmy.rotation.set(0,a,0);dmy.scale.set(1,1,1);dmy.updateMatrix();kI.setMatrixAt(i,dmy.matrix);});
  for(const o of [pI,cI,bI,lI,rI,kI]){o.castShadow=true;o.receiveShadow=true;scene.add(o);}
  // hedge inside the railings
  const hedgeTex=(()=>{const [c,g]=canvas(256,256);g.fillStyle='#2c4520';g.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const l=40+rnd()*60;g.fillStyle=`hsl(${95+rnd()*25},${30+rnd()*25}%,${l*.5}%)`;g.beginPath();g.ellipse(rnd()*256,rnd()*256,3+rnd()*3,1.5+rnd()*1.5,rnd()*3,0,7);g.fill();}return ctex(c);})();
  const hedgeMat=new T.MeshStandardMaterial({map:hedgeTex,color:0x5f7a50,roughness:.95,envMapIntensity:.3});hedgeTex.repeat.set(.5,.5);
  M.hedge=hedgeMat;
}
const HEDGES=[[-46,-61.5,46,-61.5],[-46,-44.5,-12,-44.5],[12,-44.5,46,-44.5],[-63,163,-17,163],[17,163,63,163]];
{const hI=new T.InstancedMesh(boxGeo(1,1.3,1.2),M.hedge,HEDGES.length);HEDGES.forEach(([a,b,c,d],i)=>{const L=Math.hypot(c-a,d-b);dmy.position.set((a+c)/2,.65,(b+d)/2);dmy.rotation.set(0,Math.atan2(c-a,d-b)+Math.PI/2,0);dmy.scale.set(L,1,1);dmy.updateMatrix();hI.setMatrixAt(i,dmy.matrix);});hI.castShadow=hI.receiveShadow=true;scene.add(hI);}

/* lake */
const WAVES=[];{for(let i=0;i<22;i++){const f=2+i*1.1,an=rnd()*Math.PI*2;WAVES.push([Math.round(Math.cos(an)*f),Math.round(Math.sin(an)*f),.6/f,rnd()*6.28]);}}
const waterNormal=(()=>{const N=256,[c,g]=canvas(N,N),im=g.createImageData(N,N),h=new Float32Array(N*N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*Math.PI*2,v=y/N*Math.PI*2;let a=0;for(const [p,q,w,ph] of WAVES)a+=Math.sin(u*p+v*q+ph)*w;h[y*N+x]=a;}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=h[y*N+(x+1)%N]-h[y*N+(x+N-1)%N],dy=h[((y+1)%N)*N+x]-h[((y+N-1)%N)*N+x];const nx=-dx*2,ny=-dy*2,nz=1,l=Math.hypot(nx,ny,nz),i=(y*N+x)*4;im.data[i]=(nx/l*.5+.5)*255;im.data[i+1]=(ny/l*.5+.5)*255;im.data[i+2]=(nz/l*.5+.5)*255;im.data[i+3]=255;}
  g.putImageData(im,0,0);const t=ctex(c,null,false);t.repeat.set(34,34);return t;})();
const waterMat=new T.MeshStandardMaterial({color:0x10303f,roughness:.1,metalness:.85,normalMap:waterNormal,normalScale:new T.Vector2(.18,.18),envMapIntensity:1.2});
{const geo=new T.CircleGeometry(1,72);const m=new T.Mesh(geo,waterMat);m.rotation.x=-Math.PI/2;m.scale.set(58,36,1);m.position.set(-150,.12,128);scene.add(m);
 const bank=new T.Mesh(new T.RingGeometry(1,1.05,72),M.plinth);bank.rotation.x=-Math.PI/2;bank.scale.set(58,36,1);bank.position.set(-150,.14,128);scene.add(bank);
 const rocks=new T.InstancedMesh(new T.DodecahedronGeometry(1,1),pbr('plinth',2,{color:0x9c968c}),70);for(let i=0;i<70;i++){const a=rnd()*Math.PI*2,k=1.03+rnd()*.05;dmy.position.set(-150+Math.cos(a)*58*k,.1,128+Math.sin(a)*36*k);dmy.rotation.set(rnd()*3,rnd()*3,rnd()*3);const s=.4+rnd()*.9;dmy.scale.set(s*1.3,s*.6,s);dmy.updateMatrix();rocks.setMatrixAt(i,dmy.matrix);}rocks.castShadow=rocks.receiveShadow=true;scene.add(rocks);
 const dock=box(4,.4,16,pbr('bark',2,{color:0x7a5a3c,roughness:.9}),-112,0,118);}

/* fountain */
const fountain=new T.Group();fountain.position.set(0,0,20);scene.add(fountain);
{const basin=new T.Mesh(new T.CylinderGeometry(7.2,7.6,1,64,1,true),M.stone);basin.position.y=.5;fountain.add(basin);
 const rim=new T.Mesh(new T.TorusGeometry(7.3,.38,10,72),M.stone);rim.rotation.x=Math.PI/2;rim.position.y=1;fountain.add(rim);
 const wat=new T.Mesh(new T.CircleGeometry(7.1,48),waterMat);wat.rotation.x=-Math.PI/2;wat.position.y=.75;fountain.add(wat);
 const pts=[[0,0],[1,0],[.9,.6],[.55,.9],[.5,2.6],[.75,3.1],[2.6,3.4],[2.5,3.8],[.4,3.9],[.32,5.2],[.6,5.4],[.1,5.9],[0,5.9]].map(([a,b])=>new T.Vector2(a,b));
 const t1=new T.Mesh(new T.LatheGeometry(pts,32),M.stone);fountain.add(t1);
 fountain.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});}
const DROPS=mobile?350:700;
const dropGeo=new T.BufferGeometry();const dropPos=new Float32Array(DROPS*3),dropVel=new Float32Array(DROPS*3),dropAge=new Float32Array(DROPS);
for(let i=0;i<DROPS;i++)dropAge[i]=-rnd()*2;
dropGeo.setAttribute('position',new T.BufferAttribute(dropPos,3));
const dropMat=new T.PointsMaterial({color:0xe8f4ff,size:.22,transparent:true,opacity:.75,depthWrite:false});
fountain.add(new T.Points(dropGeo,dropMat));

// A continuous trefoil above the fountain mirrors the bronze sculpture in the gallery.
{
 const gold=new T.MeshStandardMaterial({color:0xffc15b,metalness:.72,roughness:.29,emissive:0x9c481d,emissiveIntensity:.12});
 gold.userData.clock=true;winMats.push(gold);
 const curve=[];
 for(let k=0;k<144;k++){
  const a=k*Math.PI/72;
  curve.push(new T.Vector3(1.37*(Math.sin(a)+2*Math.sin(2*a)),10.36+1.37*(Math.cos(a)-2*Math.cos(2*a)),-1.45*Math.sin(3*a)));
 }
 const centerLine=new T.CatmullRomCurve3(curve,true);
 const sculpture=new T.Mesh(new T.TubeGeometry(centerLine,180,.56,14,true),gold);
 sculpture.rotation.y=-.16;sculpture.castShadow=true;sculpture.receiveShadow=true;fountain.add(sculpture);
 const lamp=new T.MeshStandardMaterial({color:0xffebc5,emissive:0xffc073,emissiveIntensity:.45,roughness:.4});
 lamp.userData.lamp=true;winMats.push(lamp);
 const lights=[],rims=[];
 for(let i=0;i<24;i++){
   const a=i*Math.PI/12, x=Math.sin(a)*7.36,z=Math.cos(a)*7.36;
   lights.push(new T.SphereGeometry(.124,8,6).translate(x,1.36,z));
   rims.push(new T.BoxGeometry(.16,.7,.66).rotateY(a).translate(x,.62,z));
 }
 fountain.add(new T.Mesh(mergeGeos(lights),lamp),new T.Mesh(mergeGeos(rims),bronzeFinish()));
 function bronzeFinish(){return new T.MeshStandardMaterial({color:0x935b34,metalness:.64,roughness:.49})}
}
/* glow sprite texture */
const glowTex=(()=>{const [c,g]=canvas(64,64);const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,240,210,1)');gr.addColorStop(.25,'rgba(255,205,140,.55)');gr.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new T.CanvasTexture(c);})();

/* Victorian lamp posts & benches */
const lampPts=[];
for(let z=150;z>-46;z-=16){if(Math.abs(z-20)<34)continue;lampPts.push([-9,z],[9,z]);}
for(let x=-114;x<=114;x+=16){if(Math.abs(x)<34)continue;lampPts.push([x,13],[x,27]);}
for(let k=0;k<10;k++){const a=k/10*Math.PI*2+.31;lampPts.push([Math.cos(a)*31,20+Math.sin(a)*31]);}
for(let x=-150;x<=150;x+=20){if(Math.abs(x)<14)continue;lampPts.push([x,-91.5],[x,-102.5]);}
lampPts.push(...EXTRA_LAMP);
const lampGeo=mergeGeos([new T.CylinderGeometry(.24,.3,.5,12).translate(0,.25,0),new T.CylinderGeometry(.16,.22,.6,12).translate(0,.8,0),new T.CylinderGeometry(.07,.1,3.4,8).translate(0,2.7,0),new T.TorusGeometry(.12,.03,6,12).rotateX(Math.PI/2).translate(0,4.3,0),
  new T.CylinderGeometry(.22,.1,.12,8).translate(0,4.45,0),new T.ConeGeometry(.34,.38,8).translate(0,5.27,0),new T.SphereGeometry(.06,8,6).translate(0,5.5,0)]);
const poleI=new T.InstancedMesh(lampGeo,M.iron,lampPts.length);
const lanternMat=new T.MeshStandardMaterial({color:0x8d7a58,emissive:0xffcf8a,emissiveIntensity:.2,roughness:.2,transparent:true,opacity:.92});winMats.push(lanternMat);lanternMat.userData.lamp=true;
const lanternI=new T.InstancedMesh(new T.CylinderGeometry(.3,.2,.6,8).translate(0,4.82,0),lanternMat,lampPts.length);
const glowP=new Float32Array(lampPts.length*3);
lampPts.forEach(([x,z],i)=>{dmy.position.set(x,0,z);dmy.rotation.set(0,0,0);dmy.scale.set(1,1,1);dmy.updateMatrix();poleI.setMatrixAt(i,dmy.matrix);lanternI.setMatrixAt(i,dmy.matrix);glowP.set([x,4.85,z],i*3);});
poleI.castShadow=true;scene.add(poleI,lanternI);
const glowGeo=new T.BufferGeometry();glowGeo.setAttribute('position',new T.BufferAttribute(glowP,3));
const glowMat=new T.PointsMaterial({map:glowTex,size:5.5,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0,color:0xffd8a0});
scene.add(new T.Points(glowGeo,glowMat));
{const benchPts=[];for(let z=146;z>-40;z-=16){if(Math.abs(z-20)<36)continue;benchPts.push([-10.6,z+8,Math.PI/2],[10.6,z+8,-Math.PI/2]);}
 benchPts.push(...EXTRA_BENCH);
 for(let k=0;k<8;k++){const a=k/8*Math.PI*2+.7;benchPts.push([Math.cos(a)*25.6,20+Math.sin(a)*25.6,-a-Math.PI/2]);}
 const woodG=mergeGeos([tb(1.8,.05,.12,0,.45,-.18),tb(1.8,.05,.12,0,.45,0),tb(1.8,.05,.12,0,.45,.18),tb(1.8,.12,.04,0,.68,-.27),tb(1.8,.12,.04,0,.86,-.29)]);
 const ironG=mergeGeos([tb(.06,.45,.5,-.8,.22,0),tb(.06,.45,.5,.8,.22,0),tb(.06,.55,.06,-.8,.7,-.27),tb(.06,.55,.06,.8,.7,-.27),tb(.06,.06,.5,-.8,.6,-.05),tb(.06,.06,.5,.8,.6,-.05)]);
 const bw=new T.InstancedMesh(woodG,pbr('bark',1,{color:0x8a6a4a,roughness:.7}),benchPts.length),bi=new T.InstancedMesh(ironG,M.iron,benchPts.length);
 benchPts.forEach(([x,z,a],i)=>{dmy.position.set(x,0,z);dmy.rotation.set(0,a,0);dmy.scale.set(1,1,1);dmy.updateMatrix();bw.setMatrixAt(i,dmy.matrix);bi.setMatrixAt(i,dmy.matrix);});
 bw.castShadow=bi.castShadow=true;scene.add(bw,bi);scene.userData.benches=benchPts;}

// A collegiate walk from the fountain to the rotunda. Batch static fittings by material.
const readingLawns=[[-23,-18],[25,-11],[34,-38],[-24,55],[29,68]];
{
  const dark=[],metal=[],red=[],cloth=[],mats=[];
  const rod=(batch,xyz,tip,r)=>{
    const a=new T.Vector3(...xyz),b=new T.Vector3(...tip),d=b.clone().sub(a),v=a.add(b).multiplyScalar(.5);
    const g=new T.CylinderGeometry(r,r,d.length(),8);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));
    batch.push(g.translate(v.x,v.y,v.z));
  };
  const solid=(parts,settings,shadows=true)=>{
    const mesh=new T.Mesh(mergeGeos(parts),new T.MeshStandardMaterial(settings));
    mesh.castShadow=shadows;mesh.receiveShadow=true;scene.add(mesh);
    parts.forEach(p=>p.dispose());return mesh;
  };
  const [c,ctx]=canvas(384,896);
  ctx.fillStyle='#0b2a55';ctx.fillRect(0,0,384,896);
  ctx.fillStyle=ctx.strokeStyle='#efc97d';ctx.lineWidth=7;ctx.strokeRect(19,15,346,852);
  for(const y of [35,750,770])ctx.fillRect(12,y,360,9);
  ctx.beginPath();ctx.moveTo(68,152);ctx.lineTo(316,152);ctx.lineTo(316,301);ctx.quadraticCurveTo(316,390,192,441);ctx.quadraticCurveTo(68,390,68,301);ctx.closePath();ctx.stroke();
  ctx.textAlign='center';ctx.font='bold 202px Georgia,serif';ctx.fillText('M',192,345);
  ctx.fillStyle='#fff6e1';ctx.font='bold 72px Georgia,serif';ctx.fillText('McKAY',192,568,310);
  ctx.font='bold 38px Georgia,serif';ctx.fillText('UNIVERSITY',192,632,307);
  const tex=new T.CanvasTexture(c);tex.encoding=T.sRGBEncoding;tex.anisotropy=Math.min(4,MAXANI);
  for(const k of [-1,1])for(const [offset,z,h] of [[10.9,-39,9.4],[11.6,-23,8.3],[22,-48.5,11.9],[42,-48.5,11.9],[11.4,52,9],[11.4,79,9],[11.4,106,9]]){
    const x=k*offset,w=h*.179,len=w*2.33;
    dark.push(tb(.84,.32,.84,x,.16,z),tb(.55,.68,.55,x,.55,z));
    rod(dark,[x,.45,z],[x,h+.33,z],.095);
    for(const y of [.92,1.1,h-.36,h+.22])metal.push(new T.CylinderGeometry(.15,.15,.095,10).translate(x,y,z));
    metal.push(new T.SphereGeometry(.19,10,8).translate(x,h+.43,z));
    rod(metal,[x+k*.25,h,z],[x-k*(w+.5),h,z],.06);
    const g=new T.PlaneGeometry(w,len,12,15),p=g.attributes.position;
    for(let i=0;i<p.count;i++){
      const s=p.getX(i)/w,d=.5-p.getY(i)/len;
      p.setXYZ(i,x-k*(w/2+.24)+p.getX(i),h-.057-len*d+(1-Math.abs(2*s))*w*.28*Math.pow(d,8),z+Math.sin(s*11+.72*d)*(.018+.087*d)+.09*d*d);
    }
    g.computeVertexNormals();cloth.push(g);
  }
  const banners=solid(cloth,{map:tex,roughness:.85,side:T.DoubleSide});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    banners.material.onBeforeCompile=shader=>{
      shader.uniforms.quadTime=timeU;
      shader.vertexShader='uniform float quadTime;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z += (1.0-uv.y)*0.085*sin(1.64*quadTime+position.x*1.6+position.y*1.2);');
    };
  }
  // Bicycles parked at the open ends of the quadrangle.
  for(const [x,z] of [[-14,-44.5],[15,-44.5],[-16,53],[16,53]]){
    for(let i=0;i<3;i++){
      const u=x+(i-1)*.79,front=z-.51,rear=z+.51;
      const a=[u,.365,rear],b=[u,.365,front],bb=[u,.34,z+.03],seat=[u,.86,z+.17],neck=[u,.88,z-.42];
      for(const q of [front,rear]){
        dark.push(new T.TorusGeometry(.327,.024,5,19).rotateY(Math.PI/2).translate(u,.365,q));
        for(let j=0;j<4;j++){
          const t=j*Math.PI/4,dy=.325*Math.cos(t),dz=.325*Math.sin(t);
          rod(metal,[u,.365+dy,q+dz],[u,.365-dy,q-dz],.0048);
        }
      }
      for(const [p,q] of [[a,bb],[a,seat],[bb,seat],[seat,neck],[neck,bb],[b,neck]])rod(i===1?metal:red,p,q,.025);
      dark.push(tb(.16,.065,.23,u,.938,z+.17),tb(.51,.043,.055,u,1.02,z-.4));
      rod(dark,neck,[u,1.02,z-.4],.024);rod(dark,bb,[u-.14,.03,z+.12],.016);
      rod(dark,[u+.13,.04,front],[u+.13,.77,front],.029);
      rod(dark,[u+.13,.77,front],[u+.13,.77,z+.06],.029);
      rod(dark,[u+.13,.77,z+.06],[u+.13,.04,z+.06],.029);
    }
  }
  const [rug,pen]=canvas(128,128);
  pen.fillStyle='#f0d5a1';pen.fillRect(0,0,128,128);pen.fillStyle='rgba(148,42,29,.58)';
  for(let i=0;i<128;i+=32){pen.fillRect(i,0,16,128);pen.fillRect(0,i,128,16)}
  const weave=new T.CanvasTexture(rug);weave.encoding=T.sRGBEncoding;
  for(const [x,z] of readingLawns){
    mats.push(new T.PlaneGeometry(2.85,2.32).rotateX(-Math.PI/2).translate(x,.049,z));
    dark.push(tb(.36,.095,.24,x+1.13,.107,z+.25));metal.push(tb(.29,.052,.2,x+1.1,.18,z+.25));
  }
  // Mast-mounted opal festoons. A single emissive mesh shares the campus time of day.
  const lights=[];
  for(const side of [-1,1]){
    for(const [x0,y0,z0,x1,y1,z1,n] of [
      [10.9,9.04,-39,11.6,7.94,-23,10],[22,11.54,-48.5,42,11.54,-48.5,12],
      [11.4,8.64,52,11.4,8.64,79,15],[11.4,8.64,79,11.4,8.64,106,15]
    ]){
      const pos=t=>[side*(x0+(x1-x0)*t),y0+(y1-y0)*t-4*t*(1-t)*n*.134,z0+(z1-z0)*t];
      for(let j=1;j<=n;j++){
        const pt=pos(j/n);rod(dark,pos((j-1)/n),pt,.024);
        if(j===n)continue;
        const [x,y,z]=pt;
        rod(metal,pt,[x,y-.21,z],.051);
        lights.push(new T.SphereGeometry(.163,8,6).translate(x,y-.32,z))
      }
    }
  }
  const bulbs=solid(lights,{color:0xffeed2,emissive:0xffb958,emissiveIntensity:.14,roughness:.32},false);
  bulbs.material.userData.lamp=true;
  winMats.push(bulbs.material);
  solid(mats,{map:weave},false);
  solid(dark,{color:0x1a2e3b,roughness:.56,metalness:.32});
  solid(metal,{color:0xe1af59,roughness:.42,metalness:.4});
  solid(red,{color:0xb5422d,roughness:.4,metalness:.15});
}

const EXPANSION=window.McKayExpansion({T,scene,M,box,block,gable,group,column,anchors,walkLine,pbr,mobile,mergeGeos,winMats});
const DISTRICT=window.McKayStudentDistrict.build({T,scene,M,group,anchors,walkLine,winMats});
EXPANSION.batch(DISTRICT.grounds);
const LANDSCAPE=window.McKayLandscape({T,scene,M,winMats,mobile,mergeGeos});
const SURROUNDINGS=window.McKaySurroundings.build({T,scene,groundH,mergeGeos,winMats,mobile});
scene.updateMatrixWorld(true);finalizeWindows();finalizeQuoins();
// Original static building meshes can share draw calls without losing their picking groups.
scene.children.filter(g=>g.isGroup&&HALLS[g.userData.hall]&&!EXPANSION.groups.includes(g)).forEach(EXPANSION.batch);

/* ---- trees: branching wood + alpha leaf cards, several species, instanced ---- */
function leafTex(kind){const N=256,[c,g]=canvas(N,N);g.clearRect(0,0,N,N);
  const n=kind==='needle'?0:kind==='ginkgo'?150:kind==='maple'?120:190;
  const leaf=(x,y,s,a)=>{g.save();g.translate(x,y);g.rotate(a);const l=140+rnd()*115|0,hu=(rnd()-.5)*24;g.fillStyle=`rgb(${l*.94+hu|0},${l|0},${l*.84-hu|0})`;g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=2;g.beginPath();
    if(kind==='ginkgo'){g.moveTo(0,0);g.arc(0,0,s,-Math.PI*.82,-Math.PI*.18);g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.22)';g.fillRect(-s*.04,-s*.9,s*.08,s*.7);}
    else if(kind==='maple'){for(let k=0;k<10;k++){const r=k%2?s*.42:s,aa=k/10*Math.PI*2-Math.PI/2;g.lineTo(Math.cos(aa)*r,Math.sin(aa)*r);}g.closePath();g.fill();}
    else{g.ellipse(0,0,s*.45,s,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=1;g.beginPath();g.moveTo(0,-s);g.lineTo(0,s);g.stroke();}
    g.restore();};
  if(kind==='needle'){g.strokeStyle='rgb(150,160,130)';g.lineWidth=3;g.beginPath();g.moveTo(10,N/2);g.lineTo(N-10,N/2);g.stroke();
    for(let i=0;i<520;i++){const t=10+rnd()*(N-20),side=rnd()<.5?-1:1,len=(18+rnd()*26)*(1-Math.abs(t-N/2)/N*.6);const l=150+rnd()*100|0;g.strokeStyle=`rgb(${l*.85|0},${l},${l*.8|0})`;g.lineWidth=1.6;g.beginPath();g.moveTo(t,N/2);g.lineTo(t+len*.35,N/2+side*len);g.stroke();}}
  else{g.strokeStyle='rgba(120,100,80,.8)';g.lineWidth=2.5;for(let k=0;k<5;k++){g.beginPath();g.moveTo(N/2,N/2);g.lineTo(N/2+(rnd()-.5)*N*.8,N/2+(rnd()-.5)*N*.8);g.stroke();}
    for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*N*.42;leaf(N/2+Math.cos(a)*r,N/2+Math.sin(a)*r,kind==='ginkgo'?8+rnd()*4:kind==='maple'?9+rnd()*4:6+rnd()*3.5,rnd()*7);}}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=MAXANI;return t;}
const LEAF={broad:leafTex('broad'),ginkgo:leafTex('ginkgo'),maple:leafTex('maple'),needle:leafTex('needle')};
const SPECIES={
  b:{tex:'ginkgo',H:12,trunk:.62,r:.32,k0:3,depth:2,el:[.5,.7],lr:[.42,.5],up:.10,wob:.25,cards:6,cs:2.1,cr:1.1},
  g:{tex:'ginkgo',H:13,trunk:.5,r:.36,k0:3,depth:2,el:[.6,.8],lr:[.5,.55],up:.08,wob:.3,cards:6,cs:2.3,cr:1.3},
  m:{tex:'maple',H:9,trunk:.38,r:.3,k0:3,depth:2,el:[.95,.9],lr:[.72,.6],up:.03,wob:.4,cards:6,cs:2.1,cr:1.3},
  n:{tex:'broad',H:12,trunk:.4,r:.42,k0:4,depth:2,el:[1.0,.95],lr:[.75,.6],up:.03,wob:.45,cards:6,cs:2.3,cr:1.4}
};
const _up=new T.Vector3(0,1,0);
function seg(a,b,r0,r1,sides){const d=new T.Vector3().subVectors(b,a),L=d.length();const g=new T.CylinderGeometry(r1,r0,L,sides,1,true);g.translate(0,L/2,0);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(_up,d.normalize()));g.translate(a.x,a.y,a.z);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.max(.6,r0*7),uv.getY(i)*L);return g;}
function growTree(sp,seed){let s=seed*9301+49297;const R=()=>{s=(s*9301+49297)%233280;return s/233280;};
  const wood=[],tips=[];
  function branch(p,dir,len,rad,depth){const n=depth===0?5:3,sl=len/n;let cur=p.clone(),d=dir.clone();
    for(let i=0;i<n;i++){d.x+=(R()-.5)*sp.wob*(depth?1:.3);d.z+=(R()-.5)*sp.wob*(depth?1:.3);d.y+=depth?sp.up:.2;d.normalize();
      const nx=cur.clone().addScaledVector(d,sl);const r0=rad*(1-i/n*.6),r1=Math.max(.03,rad*(1-(i+1)/n*.6));
      wood.push(seg(cur,nx,r0,r1,depth===0?8:depth===1?5:3));
      if(depth<sp.depth){const startOK=depth>0||(i+1)/n>=sp.trunk;const kids=depth===0?(startOK?sp.k0:0):(R()<.75?2:1);
        for(let k=0;k<kids;k++){const az=R()*Math.PI*2+k*2.1,el=sp.el[depth]*(.75+R()*.5);
          const nd=new T.Vector3(Math.cos(az)*Math.sin(el),Math.cos(el),Math.sin(az)*Math.sin(el)).lerp(d,.2).normalize();
          const cl=(depth===0?sp.H:len)*sp.lr[depth]*(.7+R()*.5)*(depth===0?(1.15-(i+1)/n*.55):1);
          branch(nx.clone(),nd,cl,r1*.6,depth+1);}}
      if(depth===sp.depth&&(i===n-1||i===1))tips.push(nx.clone());
      cur=nx;}
    if(depth===0)tips.push(cur.clone().add(new T.Vector3(0,.4,0)));}
  branch(new T.Vector3(0,0,0),new T.Vector3(0,1,0),sp.H*(sp===SPECIES.b?.85:.7),sp.r,0);
  const ctr=tips.reduce((a,b)=>a.add(b),new T.Vector3()).multiplyScalar(1/tips.length);
  const cards=[];
  for(const tp of tips){for(let k=0;k<sp.cards;k++){const c=tp.clone().add(new T.Vector3((R()-.5)*2,(R()-.35)*1.6,(R()-.5)*2).multiplyScalar(sp.cr));
    const sz=sp.cs*(.75+R()*.5);const g=new T.PlaneGeometry(sz,sz);g.rotateX((R()-.5)*Math.PI);g.rotateY(R()*Math.PI*2);g.rotateZ((R()-.5)*1.2);g.translate(c.x,c.y,c.z);
    const nrm=c.clone().sub(ctr).add(new T.Vector3(0,.8,0)).normalize();const na=g.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,nrm.x,nrm.y,nrm.z);cards.push(g);}}
  return {wood:mergeGeos(wood),leaf:mergeGeos(cards),top:Math.max(...tips.map(t=>t.y))};}
function conifer(seed){let s=seed*7919+13;const R=()=>{s=(s*9301+49297)%233280;return s/233280;};const H=14+R()*4,wood=[seg(new T.Vector3(),new T.Vector3(0,H,0),.32,.05,7)],cards=[];
  for(let y=1.8;y<H;y+=.75){const w=(1-(y-1.8)/(H-1.8))*3.4+.4,n=5+Math.round(w*2);for(let k=0;k<n;k++){const a=k/n*Math.PI*2+R();const L=w*(.8+R()*.4);
    const g=new T.PlaneGeometry(L,L*.38);g.translate(L/2,0,0);g.rotateX(Math.PI/2+(R()-.5)*.6);g.rotateZ(-.35-R()*.3);g.rotateY(a);g.translate(0,y,0);
    const nrm=new T.Vector3(Math.cos(-a),.7,Math.sin(-a)).normalize();const na=g.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,nrm.x,nrm.y,nrm.z);cards.push(g);}}
  return {wood:mergeGeos(wood),leaf:mergeGeos(cards),top:H};}
function swayMat(o){const m=new T.MeshStandardMaterial(Object.assign({color:0xffffff,roughness:.85,envMapIntensity:.35},o));m.onBeforeCompile=sh=>{sh.uniforms.uTime=timeU;sh.vertexShader='uniform float uTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec2 ip=vec2(instanceMatrix[3][0],instanceMatrix[3][2]);
#else
 vec2 ip=vec2(0.);
#endif
 float hh=max(position.y-2.,0.)*.08;
 float sw=sin(uTime*1.3+ip.x*.07+ip.y*.05)*.025+sin(uTime*2.7+ip.y*.13+position.x)*.008;
 transformed.x+=sw*hh*hh*6.;transformed.z+=sw*.6*hh*hh*6.;`);};return m;}
const leafMats={};for(const k of Object.keys(LEAF))leafMats[k]=swayMat({map:LEAF[k],alphaTest:.42,side:T.DoubleSide,roughness:.75});
const woodMat=M.bark;
const VAR=mobile?2:3;
const TREEGEO={};for(const k of Object.keys(SPECIES)){TREEGEO[k]=[];for(let v=0;v<VAR;v++)TREEGEO[k].push(growTree(SPECIES[k],v*31+k.charCodeAt(0)));}
TREEGEO.c=[];for(let v=0;v<VAR;v++)TREEGEO.c.push(conifer(v*17+5));

const foot=[[0,-72,64,22],[-86,-8,36,22],[88,-8,32,20],[88,92,22,36],[-88,92,14,26],[0,-150,40,20],[-160,-140,32,34],[160,-140,32,34],[-170,-60,12,32],[195,60,44,44],[-150,128,64,42],[0,168,42,8],
  [26,152,8,7],[-44,132,9,14],[44,132,9,14],[-160,40,13,23],[150,-50,18,10],[-218,-20,8,10],[-218,10,8,10],[218,-60,8,10],[-100,154,8,8],[240,60,8,32],
  [-110,-66,30,14],[110,-68,20,22],[-85,-157,34,16],[85,-160,30,22],[-215,52,17,9],[-110,-86,4,8],[110,-86,4,8],[-85,-120,4,22],[85,-122,4,24],[-192,22,24,4],[-215,33,4,9]];
foot.push(...(window.McKayDistrictData?.footprints||[]));
const onPath=(x,z)=>(Math.abs(x)>11&&Math.abs(x)<64&&z>-44&&z<114)||(Math.abs(x)<10&&z>-50&&z<180)||(Math.abs(z-20)<9&&Math.abs(x)<126)||Math.hypot(x,z-20)<34||(Math.abs(x)<6&&z<-90&&z>-152)||(Math.abs(z+97)<6&&Math.abs(x)<162);
const onFence=(x,z)=>(Math.abs(Math.abs(x)-250)<4&&z<172&&z>-219)||(Math.abs(z-168)<4&&Math.abs(x)<254)||(Math.abs(z+215)<4&&Math.abs(x)<254);
const blocked=(x,z,pad=4)=>window.McKaySurroundings?.occupied(x,z,pad)||(x>-225&&x<225&&z<-218&&z>-390)||onPath(x,z)||onFence(x,z)||foot.some(([cx,cz,hw,hd])=>Math.abs(x-cx)<hw+pad&&Math.abs(z-cz)<hd+pad);
const trees=[];
const GINKGO=[0xdba318,0xcf960f,0xe4b329],MAPLE=[0xb43a1c,0xa53117,0xc4561f,0x9c2f1c],GREEN=[0x4d7a33,0x456f2d,0x5a8538,0x3f6a2b,0x67893b],PINE=[0x2f4a2c,0x35532f,0x2a4428];
for(let z=160;z>-44;z-=10){if(Math.abs(z-20)<36)continue;for(const x of [-14,14])trees.push({x:x+(rnd()-.5),z:z+(rnd()-.5)*2,s:.9+rnd()*.15,k:'b',c:pick(GINKGO)});}
for(let x=-118;x<=118;x+=11){if(Math.abs(x)<36)continue;for(const z of [8,32]){const mp=rnd()<.5;trees.push({x,z,s:.85+rnd()*.2,k:mp?'m':'n',c:pick(mp?MAPLE:GREEN)});}}
for(let gI=0;gI<(mobile?50:105);gI++){
  const a=rnd()*Math.PI*2,r=46+Math.pow(rnd(),.8)*(mobile?420:600);const gx=Math.cos(a)*r,gz=Math.sin(a)*r;
  const kind=rnd();const k=r>330&&rnd()<.55?'c':kind<.2?'g':kind<.45?'m':'n';const n=3+(rnd()*8|0);
  for(let j=0;j<n;j++){const aa=rnd()*Math.PI*2,rr=rnd()*16;const x=gx+Math.cos(aa)*rr,z=gz+Math.sin(aa)*rr;if(blocked(x,z))continue;
    const kk=k==='c'||rnd()<.75?k:'n';trees.push({x,z,s:.75+rnd()*.45,k:kk,c:kk==='c'?pick(PINE):kk==='g'?pick(GINKGO):kk==='m'?pick(MAPLE):pick(GREEN)});}}
for(let i=0;i<(mobile?180:440);i++){const a=rnd()*Math.PI*2,r=385+Math.pow(rnd(),1.6)*300;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(window.McKaySurroundings?.occupied(x,z,6))continue;trees.push({x,z,s:.9+rnd()*.5,k:rnd()<.6?'c':'n',c:0});trees[trees.length-1].c=trees[trees.length-1].k==='c'?pick(PINE):pick(GREEN);}
// Maples at the two courts, behind the forecourt path. Keep a clear view down the centre.
for(const e of [-1,1]){
 for(const [x,z,s,k,c] of [
  [23,-34,.86,'m',0xd05d1d],[28,-36,.83,'n',0x726020],[32,-33,1.03,'m',0xb53512],
  [51,-29,.99,'g',0xef8a17],[56,-26,1.26,'m',0xc74917],[60,-34,1.12,'n',0x665418],
  [38,-14,.79,'m',0xb23413],[43,-17,.94,'g',0xdc8917],
  [58,2,.88,'m',0xe65516],[39,5,.82,'m',0xa93217]
 ])trees.push({x:e*x,z:z+hash(x,e)*2,s:s*(.92+hash(z,e)*.13),k,c});
}
// Low planting along the outer side of the arcade. This shares geometry in every season.
{
 const shrubs=[];
 for(const e of [-1,1]){
  for(let i=0;i<68;i++){
   const x=e*(15+i*.454),z=-43.68+hash(i,e)*.6;
   shrubs.push([x,z,.34+hash(i+111,e)*.51]);
  }
  for(let j=0;j<28;j++)for(const edge of [17.64,19.05]){
    shrubs.push([edge*e+hash(j,edge)*.4,-34.55+j*.53,.32+hash(j,e)*.43]);
  }
 }
 const m=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),M.hedge,shrubs.length);
 shrubs.forEach(([x,z,r],i)=>{
  dmy.rotation.set(0,hash(x,z)*6.28,0);dmy.scale.set(1.4*r,1.26*r,r);dmy.position.set(x,r*.82,z);dmy.updateMatrix();m.setMatrixAt(i,dmy.matrix);
  m.setColorAt(i,new T.Color().setRGB(.68+hash(x,z)*.65,.71+hash(z,x)*.33,.5));
 });
 m.castShadow=m.receiveShadow=true;scene.add(m);
}

// instancing: one wood + one leaf mesh per (species, variant)
const treeMeshes=[];
{
 const edge=trees.filter(t=>Math.hypot(t.x,t.z)>440);
 const fringe=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),ridgeMaterial,edge.length*4);
 edge.forEach((tree,i)=>{
  for(let j=0;j<4;j++){
   const x=tree.x+7*(hash(i,j)-.5),z=tree.z+7*(hash(j,i)-.5),r=2.4+2.1*hash(i+1,j);
   dmy.rotation.set(0,i,0);dmy.scale.set(r,r*(1.2+hash(i,j+1)),r);dmy.position.set(x,groundH(x,z)+r*.57,z);
   dmy.updateMatrix();fringe.setMatrixAt(i*4+j,dmy.matrix);
  }
 });
 fringe.frustumCulled=false;scene.add(fringe);
 for(let i=trees.length-1;i>=0;i--)if(Math.hypot(trees[i].x,trees[i].z)>440)trees.splice(i,1);
}
{const buckets={};trees.forEach((t,i)=>{t.v=i%VAR;const key=t.k+t.v;(buckets[key]=buckets[key]||[]).push(t);});
 const col=new T.Color();
 for(const key of Object.keys(buckets)){const L=buckets[key],k=key[0],v=+key.slice(1),G=TREEGEO[k][v];
   const wI=new T.InstancedMesh(G.wood,woodMat,L.length),lI=new T.InstancedMesh(G.leaf,leafMats[k==='c'?'needle':SPECIES[k].tex],L.length);
   L.forEach((t,i)=>{const y=groundH(t.x,t.z);dmy.position.set(t.x,y-.05,t.z);dmy.rotation.set(0,hash(t.x,t.z)*6.28,0);dmy.scale.setScalar(t.s);dmy.updateMatrix();wI.setMatrixAt(i,dmy.matrix);lI.setMatrixAt(i,dmy.matrix);
     col.setHex(t.c).offsetHSL(0,0,(hash(t.z,t.x)-.5)*.08);lI.setColorAt(i,col);t.mesh=lI;t.wmesh=wI;t.idx=i;});
   lI.userData.treeSpecies=k;wI.userData.treeWood=true;wI.castShadow=lI.castShadow=true;lI.receiveShadow=true;scene.add(wI,lI);treeMeshes.push(lI);}}
let crownI={instanceColor:{needsUpdate:false}};
/* flower beds round the fountain & forecourt */
{const n=mobile?500:1400;const fI=new T.InstancedMesh(new T.IcosahedronGeometry(.13,0),new T.MeshStandardMaterial({roughness:.7}),n);const C=[0xd23b52,0xf0c43c,0xf3f0ea,0x8a4bc4,0xe0784a];const col=new T.Color();
 for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=29+rnd()*2.4,fx=i<n*.7?Math.cos(a)*r:(rnd()-.5)*30,fz=i<n*.7?20+Math.sin(a)*r:-46.5-rnd()*1.6;dmy.position.set(fx,.25+rnd()*.15,fz);dmy.rotation.set(0,0,0);dmy.scale.setScalar(.7+rnd()*.6);dmy.updateMatrix();fI.setMatrixAt(i,dmy.matrix);fI.setColorAt(i,col.setHex(C[(i/7|0)%C.length]));}
 scene.add(fI);scene.userData.flowers=fI;}

/* season hook for the world */
const SEA={
  b:[[0xe0679a,0xe97aa8,0xd85c8c,0xf092b8],[0x4a8a32,0x55943a,0x417f2e],null,[0x9a8a78,0x8c7c6c]],
  g:[[0xa9cc58,0x9cc24c,0xb8d66a],[0x4f8a2c,0x5a9433],null,[0x9a8a78,0x8c7c6c]],
  m:[[0xe58aae,0xdd7aa2,0xf0a0c0,0x8cbc4a],[0x3b7a2f,0x47863a,0x336d2a],null,[0x9a8a78,0x8c7c6c]],
  n:[[0x8cbc55,0x7fae4a,0x9ac863,0x6fa040],[0x3b7a2f,0x47863a,0x336d2a,0x40772f],null,[0x9a8a78,0x8c7c6c]],
  c:[[0x3b5a33,0x405f36],[0x2f4a2c,0x35532f],null,[0x8e9a90,0x9aa59c,0x7f8b80]]
};
function seasonWorld(k){
  const col=new T.Color();
  trees.forEach((t,i)=>{const pal=SEA[t.k][k];col.setHex(pal?pal[Math.floor(hash(i,7)*pal.length)]:t.c).offsetHSL(0,0,(hash(i,3)-.5)*.07);t.mesh.setColorAt(t.idx,col);});
  treeMeshes.forEach(m=>{m.instanceColor.needsUpdate=true;m.visible=true;});
  // winter: bare deciduous crowns (leaf cards hidden), conifers keep needles dusted with snow
  leafMats.broad.visible=leafMats.ginkgo.visible=leafMats.maple.visible=k!==3;
  gU.uSeason.value=k;
  ground.material.normalMap=k===3?snowGN:grassN;ground.material.color.setHex(k===0?0xeef6dc:k===1?0xe6f0d6:k===3?0xffffff:0xf6f2e2);ground.material.needsUpdate=true;
  colourMountains(k);SURROUNDINGS.setSeason(k);lawnMat.color.setHex(k===2?0xfbe2a8:0xffffff);lawnMat.map=k===3?snowG:lawnTex;lawnMat.needsUpdate=true;
  M.slate.color.setRGB(...(k===3?[.91,.93,.95]:[.18,.27,.42]));M.slate.map=k===3?snowMap:M.slate.userData.map||(M.slate.userData.map=M.slate.map);M.slate.needsUpdate=true;
  M.roofFlat.color.setHex(k===3?0xe8eef2:0x77797c);
  M.hedge.color.setHex(k===3?0xcfd6d8:k===2?0xd8c8a0:0xffffff);
  waterMat.color.setHex(k===3?0xa9c3d2:0x10303f);waterMat.roughness=k===3?.35:.1;waterMat.metalness=k===3?.3:.85;waterMat.normalScale.set(k===3?.05:.18,k===3?.05:.18);
  scene.userData.flowers.visible=k===0||k===1;
}
M.slate.userData.map=M.slate.map;
colourMountains(2);

// keep camera paths clear of tree crowns
function clearTrees(pts){const zero=new T.Matrix4().makeScale(0,0,0);let n=0;
  trees.forEach(t=>{for(const p of pts){if(p.y<t.s*17+3&&Math.hypot(t.x-p.x,t.z-p.z)<7*t.s){t.mesh.setMatrixAt(t.idx,zero);t.wmesh.setMatrixAt(t.idx,zero);t.mesh.instanceMatrix.needsUpdate=t.wmesh.instanceMatrix.needsUpdate=true;n++;break;}}});return n;}

/* =============== people: articulated figures (instanced per body part): walk / run / football / stretch / sit / read =============== */
// body is built at 1.72 m; every part's geometry starts at its joint and hangs along -y. Thigh rx < 0 swings the leg forward.
const lathe=(P,seg=20,sz=.6)=>{const g=new T.LatheGeometry(P.map(([y,r])=>new T.Vector2(r,y)),seg);g.scale(1,1,sz);return g;};
// Rounded cloth profiles join at the same radius. No exposed ball-shaped joints.
const limb=(r0,r1,L,seg=16)=>lathe([[-L-r1*.28,0],[-L-r1*.16,r1*.7],[-L,r1],[-L*.76,r1+(r0-r1)*.3],[-L*.35,r0*.97],[-.025,r0],[.012,r0*.86],[.03,0]],seg,.91);
// Shared skull envelope keeps every hairstyle outside the scalp at every azimuth.
const skullPoint=(x,y,z)=>{
 if(y<0){const k=Math.pow(-y,1.4);x*=1-.24*k;z*=z>0?1-.05*k:1-.24*k;}
 if(z<0)z*=1.06;
 return new T.Vector3(x*.078,y*.108+.112,z*.094+.01);
};
const headGeo=(()=>{const g=new T.SphereGeometry(1,32,24),p=g.attributes.position,v=new T.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const q=skullPoint(v.x,v.y,v.z);
  // Brow bridge, cheek and chin transitions are part of the face surface.
  if(v.z>0)q.z+=v.z*(.013*Math.exp(-(v.x*v.x)/.022)*Math.exp(-((v.y+.14)**2)/.045)+.004*Math.exp(-(v.x*v.x)/.027)*Math.exp(-((v.y-.09)**2)/.13)+.004*Math.exp(-((v.y+.15)**2)/.11)*Math.exp(-((Math.abs(v.x)-.4)**2)/.09)+.004*Math.exp(-((v.y+.78)**2)/.03)*Math.exp(-(v.x*v.x)/.13));
  p.setXYZ(i,q.x,q.y,q.z);
 }g.computeVertexNormals();
 const ears=[-1,1].map(sx=>new T.SphereGeometry(1,12,10).scale(.009,.021,.014).rotateZ(-sx*.08).translate(sx*.077,.109,.003));
 return mergeGeos([g,...ears]);})();
const hairCap=(o={})=>{
 const N=48,R=20,pos=[],idx=[],smooth=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q);};
 const boundary=phi=>{const a=Math.acos(Math.cos(phi));return 1.16+.48*smooth(.45,1.30,a)+.42*smooth(1.75,Math.PI,a)-.12*Math.exp(-((a-1.55)**2)/.035);};
 // A complete outer shell, inner shell and joined hairline. No clipped planes or hidden scalp vertices.
 for(let layer=0;layer<2;layer++)for(let j=0;j<=R;j++)for(let i=0;i<=N;i++){
  const phi=i/N*Math.PI*2,u=j/R,theta=u*boundary(phi),sn=Math.sin(theta),y=Math.cos(theta),x=sn*Math.sin(phi),z=sn*Math.cos(phi);
  const q=skullPoint(x,y,z),side=1-smooth(.18,.72,Math.cos(phi));
  const radial=(layer?1.032:1.085)+(o.long?.025:0)+.018*Math.max(0,y);
  q.x*=radial;q.z=(q.z-.01)*radial+.01;q.y=(q.y-.112)*(layer?1.035:1.09)+.112;
  if(o.long){
   const fall=smooth(.46,1,u)*side;const edge=.112+Math.cos(boundary(phi))*.108*(layer?1.035:1.09);
   q.y+=(-.062+.012*Math.cos(phi)-edge)*fall;
   const yy=Math.max(-1,Math.min(1,(q.y-.112)/.108)),envelope=Math.sqrt(1-yy*yy);
   const rr=Math.max(sn*(layer?1.10:1.15),envelope*(layer?1.21:1.25));
   q.x=Math.sin(phi)*rr*.078;q.z=Math.cos(phi)*rr*.100+.01;
  }
  pos.push(q.x,q.y,q.z);
 }
 const row=N+1,layerCount=(R+1)*row;
 for(let layer=0;layer<2;layer++)for(let j=0;j<R;j++)for(let i=0;i<N;i++){
  const a=layer*layerCount+j*row+i,b=a+row;
  if(layer)idx.push(a,a+1,b,b,a+1,b+1);else idx.push(a,b,a+1,b,b+1,a+1);
 }
 for(let i=0;i<N;i++){const a=R*row+i,b=a+layerCount;idx.push(a,a+1,b,b,a+1,b+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
 // Average the duplicated azimuth seam so the back and front have identical shading continuity.
 const normal=g.attributes.normal;
 for(let layer=0;layer<2;layer++)for(let j=0;j<=R;j++){
  const a=layer*layerCount+j*row,b=a+N,n=new T.Vector3().fromBufferAttribute(normal,a).add(new T.Vector3().fromBufferAttribute(normal,b)).normalize();normal.setXYZ(a,n.x,n.y,n.z);normal.setXYZ(b,n.x,n.y,n.z);
 }
 const parts=[g];
 if(o.tail){parts.push(new T.SphereGeometry(1,18,14).scale(.037,.091,.035).rotateX(-.2).translate(0,.04,-.111));parts.push(new T.SphereGeometry(1,14,10).scale(.032,.026,.034).translate(0,.109,-.094));}
 if(o.bun)parts.push(new T.SphereGeometry(1,20,16).scale(.044,.041,.037).translate(0,.193,-.086));
 return mergeGeos(parts);
};
const relaxedHand=(side)=>{
 const parts=[new T.SphereGeometry(1,14,10).scale(.029,.034,.017).translate(0,-.032,0)];
 // Four softly curled fingers and an inward thumb are mirrored as a pair.
 for(let k=0;k<4;k++){
  const x=side*(-.022+k*.0145),L=[.034,.043,.040,.031][k];
  parts.push(new T.CapsuleGeometry(.007,L-.014,4,8).rotateX(-.22).translate(x,-.058-L*.36,.004));
 }
 parts.push(new T.CapsuleGeometry(.010,.022,4,10).rotateZ(-side*.48).rotateX(-.2).translate(-side*.030,-.036,.012));
 return mergeGeos(parts);
};
const softPack=(w,h,d)=>{const r=.025,x=-w/2,y=-h/2,q=new T.Shape();q.moveTo(x+r,y);q.lineTo(x+w-r,y);q.quadraticCurveTo(x+w,y,x+w,y+r);q.lineTo(x+w,y+h-r);q.quadraticCurveTo(x+w,y+h,x+w-r,y+h);q.lineTo(x+r,y+h);q.quadraticCurveTo(x,y+h,x,y+h-r);q.lineTo(x,y+r);q.quadraticCurveTo(x,y,x+r,y);return new T.ExtrudeGeometry(q,{depth:d-.02,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:3,curveSegments:4,steps:1}).translate(0,0,-d/2+.01);};
const faceGeo=(()=>{
 const pieces=[],colors=[];
 const add=(g,hex)=>{pieces.push(g);const c=new T.Color(hex).convertSRGBToLinear();for(let i=0;i<g.attributes.position.count;i++)colors.push(c.r,c.g,c.b);};
 for(const sx of [-1,1]){
  add(new T.SphereGeometry(1,12,10).scale(.010,.0034,.0025).translate(sx*.027,.126,.101),0xe5d9c7);
  add(new T.SphereGeometry(1,8,6).scale(.0034,.0030,.0016).translate(sx*.027,.126,.103),0x302a25);
  add(new T.SphereGeometry(1,8,6).scale(.0115,.0016,.002).rotateZ(-sx*.06).translate(sx*.027,.137,.101),0x4b392f);
 }
 add(new T.SphereGeometry(1,10,6).scale(.014,.0014,.002).translate(0,.077,.106),0x805344);
 const g=mergeGeos(pieces);g.setAttribute('color',new T.Float32BufferAttribute(colors,3));return g;
})();
const HPG={
  pelvis:lathe([[-.115,.10],[-.075,.144],[-.035,.146],[0,.14],[.06,.128]],24,.65),
  torso:lathe([[-.1,.164],[-.055,.165],[0,.16],[.08,.15],[.18,.143],[.3,.166],[.38,.18],[.44,.177],[.48,.153],[.51,.098],[.525,.052]],28,.63),
  neck:lathe([[-.025,.049],[0,.044],[.035,.040],[.067,.038],[.077,.036]],20,.88).translate(0,0,.006),
  head:headGeo,
  hair0:hairCap(),hair1:hairCap({long:.135}),hair2:hairCap({tail:1}),hair3:hairCap({bun:1}),
  uarm:limb(.05,.041,.27),farm:limb(.041,.033,.25),
  handL:relaxedHand(1),handR:relaxedHand(-1),
  eyes:faceGeo,
  glasses:mergeGeos([...[-1,1].map(s=>new T.TorusGeometry(.021,.0018,4,14).translate(s*.027,.126,.108)),new T.BoxGeometry(.013,.002,.002).translate(0,.128,.108)]),
  straps:mergeGeos([-1,1].map(s=>new T.BoxGeometry(.025,.34,.014).rotateZ(s*.12).translate(s*.127,.29,.097))),
  thigh:limb(.081,.056,.43),shin:limb(.056,.038,.42),
  shoe:mergeGeos([new T.SphereGeometry(1,12,8).scale(.048,.042,.125).translate(0,-.04,.05),new T.CapsuleGeometry(.05,.15,4,12).rotateX(Math.PI/2).scale(1,.18,1).translate(0,-.075,.05)]),
  pack:mergeGeos([softPack(.255,.33,.115),softPack(.19,.13,.035).translate(0,-.07,-.067)]),
  skirt:new T.CylinderGeometry(.165,.29,.38,24,1,true).translate(0,-.17,0),
  book:new T.BoxGeometry(.17,.03,.23),
  hem:lathe([[0,.152],[.12,.141],[.16,.139]],22,.64).translate(0,-.1,0)
};
window.McKayGait.setSoleProfile(Array.from({length:HPG.shoe.attributes.position.count},(_,i)=>[HPG.shoe.attributes.position.getY(i),HPG.shoe.attributes.position.getZ(i)]));
const PARTS=['pelvis','torso','neck','head','uarmL','uarmR','farmL','farmR','handL','handR','thighL','thighR','shinL','shinR','shoeL','shoeR','pack','skirt','book','hem','eyes','glasses','straps'];
const PGEO={pelvis:'pelvis',torso:'torso',neck:'neck',head:'head',uarmL:'uarm',uarmR:'uarm',farmL:'farm',farmR:'farm',handL:'handL',handR:'handR',thighL:'thigh',thighR:'thigh',shinL:'shin',shinR:'shin',shoeL:'shoe',shoeR:'shoe',pack:'pack',skirt:'skirt',book:'book',hem:'hem',eyes:'eyes',glasses:'glasses',straps:'straps'};
const clothMat=new T.MeshStandardMaterial({roughness:.82,envMapIntensity:.4}),skinMat=new T.MeshStandardMaterial({roughness:.55,envMapIntensity:.4}),
      hairMat=new T.MeshStandardMaterial({roughness:.5,envMapIntensity:.5}),shoeMat=new T.MeshStandardMaterial({roughness:.35,metalness:.1,envMapIntensity:.6});
const PMAT={pelvis:clothMat,torso:clothMat,neck:skinMat,head:skinMat,uarmL:clothMat,uarmR:clothMat,farmL:clothMat,farmR:clothMat,handL:skinMat,handR:skinMat,thighL:clothMat,thighR:clothMat,shinL:clothMat,shinR:clothMat,shoeL:shoeMat,shoeR:shoeMat,pack:clothMat,skirt:clothMat,book:clothMat,hem:clothMat};
const SKIN=[0xf0d0b8,0xe8c4a6,0xdcb08c,0xcf9c78,0xb88262,0x8f5c40,0x6e4430],HAIR=[0x16100c,0x1e1510,0x2c1d12,0x4a3220,0x6e5034,0x9a7a52,0x0e0e10,0x857e74],
      TOPS=[0x1f2c48,0x6e2a2e,0xb89a74,0xe9e3d6,0x2f4a36,0x34363c,0x4d6e94,0x9a7438,0xf2f0ea,0x5a4a6e,0x8a8f96,0x6e5038,0x3c4a5c,0xc9b8a0],
      LEGS=[0x1d2a40,0x22252b,0x3a3c42,0x8a7a5c,0x2b3a55,0x4a3a2c,0x15171a,0x6a6a6e],SHOES=[0x111111,0x3a2a1c,0xe8e4dc,0x5a3a24,0x1d2433],PACKS=[0x1a2a44,0x3d3d3d,0x6a2d24,0x2e4a30,0xa08050],
      KIT=[[0x1c3a6e,0xf2f2f2],[0x8a1c24,0x161616]],RUNKIT=[0xe0e0e0,0x1d2a40,0xb83a2a,0x2a6a4a,0xf0c040];
const ROUTES=[[[-3.5,160],[-3.5,-44]],[[3.5,-44],[3.5,160]],[[-118,17],[118,17]],[[118,23],[-118,23]],[[-100,24],[-100,68]],[[55,86],[118,86]],[[-40,-53],[40,-53]],[[0,-96],[0,-148]],[[-150,-97],[150,-97]],[[-168,22],[-124,22]],[[145,-14],[145,-38]],[[-2,230],[-2,150]]];
const FOUNT={x:0,z:20,r:9.6};
const folk=[];
// athletics: oval track along z, centre (195,60), straights at x=195±32, bends centred z=60±25
const TRACK={cx:195,cz:60,half:25,r:32};const TRACK_LEN=4*TRACK.half+2*Math.PI*TRACK.r;
function trackPos(s,lane){const r=TRACK.r+lane,h=TRACK.half,L1=2*h,Lc=Math.PI*r,P=2*L1+2*Lc;s=((s%P)+P)%P;
  if(s<L1)return [TRACK.cx+r,TRACK.cz+h-s,Math.PI];s-=L1;
  if(s<Lc){const a=s/r;return [TRACK.cx+Math.cos(a)*r,TRACK.cz-h-Math.sin(a)*r,Math.PI+a];}s-=Lc;
  if(s<L1)return [TRACK.cx-r,TRACK.cz-h+s,0];s-=L1;
  const a=s/r;return [TRACK.cx-Math.cos(a)*r,TRACK.cz+h+Math.sin(a)*r,a];}
const PITCH={cx:195,cz:60,hx:17.5,hz:30};
const ball={x:PITCH.cx,z:PITCH.cz,vx:0,vz:0,y:.11,vy:0,spin:0};
{
  const NW=mobile?44:96;
  for(let i=0;i<NW;i++){const circ=i%8===0;const R=ROUTES[i%ROUTES.length];folk.push({act:'walk',circ,R,u:rnd(),sp:1.1+rnd()*.45,dir:rnd()<.5?1:-1,off:(rnd()-.5)*2.6,ph:rnd()*6});}
  const spots=[[0,20,15],[0,20,-15],[14,20,13],[-16,20,13.5],[-24,-52,0],[22,-52,0],[30,60,0],[-34,70,0],[60,40,0],[-60,44,0],[0,-120,0],[-130,30,0],[150,-25,0],[40,150,0],[-40,148,0],[-70,-40,0],[70,-36,0]];
  spots.slice(0,mobile?8:17).forEach(([x,z,r],k)=>{let cx=x,cz=z;if(r){const a=k*1.7;cx=Math.cos(a)*r;cz=20+Math.sin(a)*r;}
    const n=2+(rnd()*3|0);for(let j=0;j<n;j++){const a=j/n*Math.PI*2+rnd()*.4,d=.75+rnd()*.25;folk.push({act:'talk',x:cx+Math.cos(a)*d,z:cz+Math.sin(a)*d,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),ph:rnd()*6,lead:j===0});}});
  (scene.userData.benches||[]).forEach(([x,z,a])=>{if(rnd()<(mobile?.35:.6)){const n=rnd()<.35?2:1;for(let j=0;j<n;j++){const o=n===2?(j?.45:-.45):0;folk.push({act:'sit',x:x+Math.cos(a)*o,z:z-Math.sin(a)*o,yaw:a,ph:rnd()*6,read:rnd()<.4});}}});
  for(let i=0,tries=0;i<(mobile?4:12)&&tries<400;tries++){const x=(rnd()-.5)*220,z=(rnd()-.5)*220+20;if(blocked(x,z,3)||Math.hypot(x,z-20)<36)continue;folk.push({act:'read',x,z,yaw:rnd()*6.28,ph:rnd()*6});i++;}
  for(let i=0;i<(mobile?5:9);i++)folk.push({act:'run',dist:rnd()*TRACK_LEN,lane:-2.4+(i%6)*.95,sp:3.6+rnd()*1.6,ph:rnd()*6,kit:pick(RUNKIT)});
  const FORM=[[0,-.88],[-.55,-.45],[.55,-.45],[-.35,-.08],[.35,-.08]];
  for(const team of [0,1])FORM.forEach(([fx,fz],k)=>{const sgn=team?-1:1;folk.push({act:'play',team,home:[PITCH.cx+fx*PITCH.hx,PITCH.cz+fz*PITCH.hz*sgn],x:PITCH.cx+fx*PITCH.hx,z:PITCH.cz+fz*PITCH.hz*sgn,yaw:team?Math.PI:0,ph:rnd()*6,spd:0,kick:0,keeper:k===0});});
  for(let i=0;i<(mobile?2:5);i++)folk.push({act:'stretch',x:PITCH.cx-PITCH.hx-4.5,z:PITCH.cz-8+i*3.2,yaw:Math.PI/2,ph:rnd()*6,kind:i%3});
}
for(const [x,z] of readingLawns){
 for(const k of [-1,1])folk.push({act:'read',x:x+.59*k,z:z-.5,yaw:-k*.22,ph:x*.36+k});
}
for(const [x,z] of [[-7.2,-31],[6,-44],[15,-13],[-19,44]]){
 for(let i=0;i<3;i++){
   const a=2*Math.PI*i/3+x;
   folk.push({act:'talk',x:x+.83*Math.cos(a),z:z+.83*Math.sin(a),yaw:-Math.PI*.5-a,ph:z+i*1.7,lead:i===0});
 }
}
const lifeStats=window.McKayCampusLife.populate(folk,mobile);
const districtLife=window.McKayStudentDistrict?.populate(folk,mobile)||{added:0};
const surroundingsLife=window.McKaySurroundings?.populate(folk,mobile)||{added:0};
for(const p of folk)if(p.act==='walk')p.sp*=.90;
PMAT.eyes=new T.MeshStandardMaterial({roughness:.82,vertexColors:true});PMAT.glasses=shoeMat;PMAT.straps=clothMat;
const NP=folk.length;
scene.userData.life={...lifeStats,district:districtLife.added,surroundings:surroundingsLife.added,total:NP};
const PI_={};
for(const k of PARTS){PI_[k]=new T.InstancedMesh(HPG[PGEO[k]],PMAT[k],NP);PI_[k].castShadow=true;PI_[k].receiveShadow=true;PI_[k].frustumCulled=false;scene.add(PI_[k]);}
const LIMB_LINKS=[['uarmL','farmL',.27],['uarmR','farmR',.27],['thighL','shinL',.43],['thighR','shinR',.43]];
const ARM_PROFILE=[[.025,0],[.015,.042],[-.035,.051],[-.13,.046],[-.23,.039],[-.27,.037],[-.31,.039],[-.38,.037],[-.46,.029],[-.52,.027],[-.53,0]];
const LEG_PROFILE=[[.02,0],[.005,.064],[-.06,.079],[-.16,.075],[-.29,.06],[-.39,.051],[-.43,.051],[-.48,.053],[-.57,.056],[-.70,.046],[-.82,.034],[-.85,.033],[-.862,0]];
for(const [upper,lower,length] of LIMB_LINKS){window.McKaySkin.attach(T,PI_[upper],length===.27?ARM_PROFILE:LEG_PROFILE,length);PI_[lower].visible=false;}
const HAIRI=[0,1,2,3].map(k=>{const m=new T.InstancedMesh(HPG['hair'+k],hairMat,NP);m.castShadow=true;m.frustumCulled=false;scene.add(m);return m;});
const ballMesh=(()=>{const [c,g]=canvas(256,128);g.fillStyle='#f4f4f0';g.fillRect(0,0,256,128);g.fillStyle='#161616';for(let i=0;i<10;i++){const x=(i%5)*52+(i<5?0:26)+14,y=i<5?34:94;g.beginPath();for(let k=0;k<5;k++){const a=k/5*Math.PI*2;g.lineTo(x+Math.cos(a)*12,y+Math.sin(a)*12);}g.fill();}
  const m=new T.Mesh(new T.SphereGeometry(.11,20,14),new T.MeshStandardMaterial({map:ctex(c),roughness:.45}));m.castShadow=true;scene.add(m);return m;})();
// goals at each end of the pitch
for(const sg of [-1,1]){const gz=PITCH.cz+sg*PITCH.hz,wm=new T.MeshStandardMaterial({color:0xf4f4f4,roughness:.4});
  for(const sx of [-1,1]){const post=new T.Mesh(new T.CylinderGeometry(.06,.06,2.2,8),wm);post.position.set(PITCH.cx+sx*3.6,1.1,gz);post.castShadow=true;scene.add(post);}
  const bar=new T.Mesh(new T.CylinderGeometry(.06,.06,7.2,8),wm);bar.rotation.z=Math.PI/2;bar.position.set(PITCH.cx,2.2,gz);bar.castShadow=true;scene.add(bar);
  const net=new T.Mesh(new T.PlaneGeometry(7.2,2.2),new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.18,side:T.DoubleSide}));net.position.set(PITCH.cx,1.1,gz+sg*1.4);net.rotation.x=sg*.45;scene.add(net);}
{const col=new T.Color();
 folk.forEach((p,i)=>{const fem=rnd()<.5;p.fem=fem;p.s=(fem?.93:1.0)+(rnd()-.5)*.08;
  const sporty=p.act==='run'||p.act==='play'||p.act==='stretch';
  p.skirt=!sporty&&fem&&rnd()<.35;p.hair=fem?(sporty?2:pick([1,1,2,3])):0;p.pack=p.act==='walk'&&rnd()<.4;p.book=p.act==='read'||(p.act==='sit'&&p.read);p.coat=!sporty&&rnd()<.45;
  const skin=pick(SKIN),hair=rnd()<.08&&!fem?0x9a9a98:pick(HAIR);
  let top=pick(TOPS),leg=p.skirt?pick([0x2a2a33,0x6e2a2e,0x3b4a3a,0xc2a27a]):pick(LEGS),shoe=pick(SHOES),sleeve=rnd()<.18?skin:top,shortLeg=false;
  if(p.act==='play'){top=KIT[p.team][0];leg=KIT[p.team][1];sleeve=skin;shortLeg=true;shoe=0x111111;if(p.keeper){top=0x3a7a3a;sleeve=top;}}
  if(p.act==='run'||p.act==='stretch'){top=p.kit||pick(RUNKIT);leg=0x1a1a1e;sleeve=skin;shortLeg=rnd()<.6;shoe=pick([0xe8e4dc,0x2a6aa0,0xd04a3a]);}
  const set=(k,c)=>PI_[k].setColorAt(i,col.setHex(c).convertSRGBToLinear());
  set('pelvis',leg);set('torso',top);set('hem',top);set('neck',skin);set('head',skin);HAIRI.forEach(m=>m.setColorAt(i,col.setHex(hair).convertSRGBToLinear()));
  p.glasses=!sporty&&i%5===0;set('eyes',0xffffff);set('glasses',0x39352e);set('straps',0x303642);
  set('uarmL',top);set('uarmR',top);set('farmL',sleeve);set('farmR',sleeve);set('handL',skin);set('handR',skin);
  set('thighL',p.skirt?skin:leg);set('thighR',p.skirt?skin:leg);const sh=p.skirt?(rnd()<.5?0x2a2a30:skin):shortLeg?skin:leg;set('shinL',sh);set('shinR',sh);
  set('shoeL',shoe);set('shoeR',shoe);set('pack',pick(PACKS));set('skirt',leg);set('book',pick([0x7a2a22,0x1f3a5a,0x2f4a30,0xd8cbb0]));});}
{const c=new T.Color();for(const [upper,lower] of LIMB_LINKS)for(let i=0;i<NP;i++){PI_[lower].getColorAt(i,c);PI_[upper].setLowerColorAt(i,c);}}
const crowd=window.McKayCrowd.create(folk,{trackPos,trackLength:TRACK_LEN,pitch:PITCH});
scene.userData.life.navigation='predictive-avoidance';
const _e=new T.Euler(),_q=new T.Quaternion(),_v=new T.Vector3(),_sc=new T.Vector3(),ZERO=new T.Matrix4().makeScale(0,0,0);
const MM={};for(const k of PARTS.concat(['root']))MM[k]=new T.Matrix4();
function jm(out,parent,x,y,z,rx=0,ry=0,rz=0){_e.set(rx,ry,rz,'YXZ');_q.setFromEuler(_e);_v.set(x,y,z);_sc.set(1,1,1);out.compose(_v,_q,_sc);if(parent)out.premultiply(parent);return out;}
// Solve the actual hip-knee-ankle chain against planted world-space foot targets.
const IK={hip:new T.Vector3(),ankle:new T.Vector3(),knee:new T.Vector3(),axis:new T.Vector3(),pole:new T.Vector3(),x:new T.Vector3(),y:new T.Vector3(),z:new T.Vector3(),basis:new T.Matrix4(),q:new T.Quaternion(),scale:new T.Vector3()};
function groundLeg(side,sign,p,foot){
 const k=IK,s=p.s,L1=.43*s,L2=.42*s;
 k.hip.set(sign*.088,-.04,0).applyMatrix4(MM.pelvis);
 k.ankle.set(foot.x,foot.y,foot.z);k.axis.copy(k.ankle).sub(k.hip);
 const distance=k.axis.length(),d=Math.max(.01,Math.min(L1+L2-.0001,distance));k.axis.normalize();
 k.pole.set(Math.sin(p.yaw),0,Math.cos(p.yaw));k.pole.addScaledVector(k.axis,-k.pole.dot(k.axis)).normalize();
 const along=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-along*along));
 k.knee.copy(k.hip).addScaledVector(k.axis,along).addScaledVector(k.pole,h);k.scale.set(s,s,s);
 const bone=(out,a,b)=>{k.y.copy(a).sub(b).normalize();k.x.crossVectors(k.y,k.pole).normalize();k.z.crossVectors(k.x,k.y).normalize();k.basis.makeBasis(k.x,k.y,k.z);k.q.setFromRotationMatrix(k.basis);out.compose(a,k.q,k.scale);};
 bone(MM['thigh'+side],k.hip,k.knee);bone(MM['shin'+side],k.knee,k.ankle);
 _e.set(foot.pitch||0,foot.yaw,0,'YXZ');k.q.setFromEuler(_e);MM['shoe'+side].compose(k.ankle,k.q,k.scale);
}
// gait cycle; leg = [hip rx, knee rx, hip rz, ankle factor]
function gait(ph,run,amp=1){
  const s=Math.sin(ph),sw=k=>Math.max(0,Math.sin(ph+k));
  if(!run){const A=.29*amp;return {y:.93,lean:.025*amp,twist:-.045*s*amp,roll:.012*s*amp,head:[.015,.025*s*amp],
      aL:[A*s,.055,-.19-.12*Math.max(0,s)*amp],aR:[-A*s,-.055,-.19-.12*Math.max(0,-s)*amp],
      lL:[-A*s,.04+.96*sw(-Math.PI*.6)*amp,0,.75],lR:[A*s,.04+.96*sw(Math.PI*.4)*amp,0,.75]};}
  const A=.72*amp;return {y:.88+.08*Math.abs(Math.sin(ph)),lean:.2,twist:-.14*s,roll:.04*s,head:[-.14,.03*s],
    aL:[.8*s,.2,-1.5],aR:[-.8*s,-.2,-1.5],lL:[-A*s-.18,.3+1.7*sw(-Math.PI*.55),0,.55],lR:[A*s-.18,.3+1.7*sw(Math.PI*.45),0,.55]};}
function poseFor(p,t){
  const ph=p.ph;
  if(p.act==='walk'){const pose=gait(ph,false,Math.min(1.15,(p.moveSpeed||0)/1.3));if(p.pair){const glance=Math.max(0,Math.sin(t*.48+p.ph*.12));pose.head=[.035,Math.sign(p.off)*.3*glance];pose.twist+=Math.sign(p.off)*.025*glance;}return pose;}
  if(p.act==='run')return p.moveSpeed<2?gait(ph,false,Math.min(1,(p.moveSpeed||0)/1.5)):gait(ph,true,Math.min(1,p.moveSpeed/4));
  if(p.act==='play'){const sp=p.spd;
    if(p.kick>0){const u=1-p.kick/.45;const sw=u<.45?u/.45*.95:.95-(u-.45)/.55*2.2;return {y:.92,lean:.12,twist:-.15,head:[.3,0],aL:[-.5,.7,-.4],aR:[.35,-.5,-.4],lL:[-.1,.25],lR:[sw,u<.45?1.3:.3,0,.8]};}
    if(sp>3.2)return gait(ph,true,Math.min(1,sp/5));if(sp>.25)return gait(ph,false,Math.min(1.2,sp/1.4));
    return {y:.9,lean:.14,twist:.05*Math.sin(t+ph),head:[.08,0],aL:[-.15,.2,-.45],aR:[-.15,-.2,-.45],lL:[-.28,.45,.06],lR:[-.2,.4,-.06]};}
  if(p.act==='stretch'){const u=(Math.sin(t*.8+ph)+1)/2;
    if(p.kind===0)return {y:.95,lean:-.05,twist:0,head:[-.2,0],aL:[-2.9,.3+.2*u,0],aR:[-2.9,-.3-.2*u,0],lL:[0,.05],lR:[0,.05]};
    if(p.kind===1)return {y:.83,lean:.95+.3*u,twist:0,head:[.25,0],aL:[-1.3,.2,0],aR:[-1.3,-.2,0],lL:[.15,.02],lR:[.15,.02]};
    return {y:.62,lean:.2,twist:0,head:[.05,0],aL:[-.3,.4,-.3],aR:[-.3,-.4,-.3],lL:[-1.45,1.75,0,.2],lR:[.75,.25,0,.4]};}
  if(p.act==='sit'){const b=p.book;return {y:.5,lean:-.1,twist:0,head:[b?.42:.05+.05*Math.sin(t*.4+ph),b?0:.25*Math.sin(t*.23+ph)],
      aL:b?[-.55,.12,-1.25]:[-.42,.1,-.75],aR:b?[-.55,-.12,-1.25]:[-.42,-.1,-.75],lL:[-1.5,1.48],lR:[-1.5,1.55]};}
  if(p.act==='read')return {y:.14,lean:-.05,twist:0,head:[.5,0],aL:[-.6,.15,-1.2],aR:[-.6,-.15,-1.2],lL:[-1.48,0,0,0],lR:[-1.35,.35,0,0]};
  const g=Math.sin(t*1.7+ph);const ges=p.lead?Math.max(0,Math.sin(t*.9+ph)):0;
  return {y:.95,lean:.0,twist:.05*Math.sin(t*.5+ph),head:[.04*Math.sin(t*1.1+ph),.2*Math.sin(t*.37+ph)],
    aL:[-.1-ges*.7,.1,-.2-ges*.9],aR:[.05+.03*g,-.1,-.12],lL:[.04,.06,.04],lR:[-.08,.1,-.04]};
}
function updMatch(dt,t){
  ball.x+=ball.vx*dt;ball.z+=ball.vz*dt;const f=Math.exp(-dt*.9);ball.vx*=f;ball.vz*=f;
  ball.vy-=9.8*dt;ball.y+=ball.vy*dt;if(ball.y<.11){ball.y=.11;ball.vy=Math.abs(ball.vy)>1?-ball.vy*.45:0;}
  if(Math.abs(ball.x-PITCH.cx)>PITCH.hx-.5){ball.vx=-ball.vx*.5;ball.x=PITCH.cx+Math.sign(ball.x-PITCH.cx)*(PITCH.hx-.5);}
  if(Math.abs(ball.z-PITCH.cz)>PITCH.hz-.5){ball.vz=-ball.vz*.5;ball.z=PITCH.cz+Math.sign(ball.z-PITCH.cz)*(PITCH.hz-.5);}
  ball.spin+=Math.hypot(ball.vx,ball.vz)*dt/.11;
  for(const team of [0,1]){const mine=folk.filter(p=>p.act==='play'&&p.team===team);let best=null,bd=1e9;for(const p of mine){if(p.keeper)continue;const d=Math.hypot(p.x-ball.x,p.z-ball.z);if(d<bd){bd=d;best=p;}}
    const fwd=team?-1:1;
    for(const p of mine){let tx,tz;
      if(p===best){tx=ball.x-Math.sin(p.yaw)*.25;tz=ball.z-Math.cos(p.yaw)*.25;}
      else if(p.keeper){tx=p.home[0]+(ball.x-PITCH.cx)*.25;tz=p.home[1];}
      else{tx=p.home[0]*.6+ball.x*.4+Math.sin(t*.3+p.ph)*2;tz=p.home[1]*.55+ball.z*.45;}
      const dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);const want=p===best?Math.min(5.6,d*2.2):Math.min(2.6,d*.8);
      p.spd=lerp(p.spd,d>.3?want:0,1-Math.exp(-dt*3));
      if(d>.05&&p.spd>.05){p.x+=dx/d*p.spd*dt;p.z+=dz/d*p.spd*dt;const ty=Math.atan2(dx,dz);let dy=ty-p.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));p.yaw+=dy*Math.min(1,dt*6);}
      else{const ty=Math.atan2(ball.x-p.x,ball.z-p.z);let dy=ty-p.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));p.yaw+=dy*Math.min(1,dt*3);}
      if(p.kick>0)p.kick-=dt;
      if(p===best&&Math.hypot(p.x-ball.x,p.z-ball.z)<.75&&Math.hypot(ball.vx,ball.vz)<3.5&&!(p.kick>0)){
        const shoot=Math.abs(ball.z-(PITCH.cz+fwd*PITCH.hz))<16&&rnd()<.6;
        const ax=(shoot?PITCH.cx+(rnd()-.5)*6:PITCH.cx+(rnd()-.5)*PITCH.hx*1.4)-ball.x,az=(shoot?PITCH.cz+fwd*PITCH.hz:ball.z+fwd*(6+rnd()*10))-ball.z,al=Math.hypot(ax,az)||1,pw=shoot?13:7+rnd()*6;
        ball.vx=ax/al*pw;ball.vz=az/al*pw;ball.vy=rnd()<.3?3.5:0;p.kick=.45;p.spd*=.3;p.yaw=Math.atan2(ax,az);}
      if(Math.abs(ball.z-PITCH.cz)>PITCH.hz-.6&&Math.abs(ball.x-PITCH.cx)<3.4){ball.x=PITCH.cx;ball.z=PITCH.cz;ball.vx=ball.vz=0;}
    }}
  ballMesh.position.set(ball.x,ball.y,ball.z);ballMesh.rotation.set(ball.spin,Math.atan2(ball.vx,ball.vz),0,'YXZ');
}
function updPeople(dt,t){
  updMatch(dt,t);
  crowd.step(dt);
  folk.forEach((p,i)=>{const {x,z}=p,yaw=p.yaw||0;
    const feet=p.act==='walk'?window.McKayGait.update(p,dt):null;
    const P=poseFor(p,t);
    if(feet){
     P.y=feet.pelvis;
     const a=feet.feet[0],b=feet.feet[1],swing=((a.x-b.x)*Math.sin(yaw)+(a.z-b.z)*Math.cos(yaw))/p.s;
     const moving=Math.min(1,(p.moveSpeed||0)/.5);
     p.armSwing=(p.armSwing||0)+(swing*.58*moving-(p.armSwing||0))*(1-Math.exp(-dt*10));
     P.aL[0]=p.armSwing;P.aR[0]=-p.armSwing;P.aL[2]=-.16-.3*Math.max(0,-p.armSwing);P.aR[2]=-.16-.3*Math.max(0,p.armSwing);
     P.head[1]+=Math.max(-.16,Math.min(.16,(p.turnRate||0)*.07));
     P.twist=-swing*.10*moving;P.roll=swing*.018*moving;
    }
    const s=p.s;const af=l=>l[3]??1;
    _e.set(0,yaw,0);_q.setFromEuler(_e);_v.set(x,p.ground||0,z);_sc.set(s,s,s);MM.root.compose(_v,_q,_sc);
    jm(MM.pelvis,MM.root,feet?feet.sway:0,P.y,0,0,-(P.twist||0)*.5,P.roll||0);
    jm(MM.torso,MM.pelvis,0,.03+(feet?Math.max(0,Math.min(.018,.94-P.y)):0),0,P.lean,P.twist,-(P.roll||0)*.6);
    jm(MM.neck,MM.torso,0,.5,0,-.06-P.lean*.4,0,0);
    const gazeYaw=Math.max(-.50,Math.min(.50,P.head[1]-(P.twist||0)*.8)),gazePitch=P.head[0];
    p.gazeYaw=(p.gazeYaw??gazeYaw)+(gazeYaw-(p.gazeYaw??gazeYaw))*(1-Math.exp(-dt*8));
    p.gazePitch=(p.gazePitch??gazePitch)+(gazePitch-(p.gazePitch??gazePitch))*(1-Math.exp(-dt*8));
    jm(MM.head,MM.neck,0,.050,0,p.gazePitch,p.gazeYaw,-(P.roll||0)*.35);MM.head.scale(_sc.set(1.10,1.06,1.06));
    jm(MM.uarmL,MM.torso,.178,.44,0,P.aL[0],0,P.aL[1]);jm(MM.farmL,MM.uarmL,0,-.27,0,P.aL[2]);jm(MM.handL,MM.farmL,0,-.25,0);
    jm(MM.uarmR,MM.torso,-.178,.44,0,P.aR[0],0,P.aR[1]);jm(MM.farmR,MM.uarmR,0,-.27,0,P.aR[2]);jm(MM.handR,MM.farmR,0,-.25,0);
    jm(MM.thighL,MM.pelvis,.088,-.04,0,P.lL[0],0,P.lL[2]||0);jm(MM.shinL,MM.thighL,0,-.43,0,P.lL[1]);jm(MM.shoeL,MM.shinL,0,-.42,0,-(P.lL[0]+P.lL[1])*af(P.lL));
    jm(MM.thighR,MM.pelvis,-.088,-.04,0,P.lR[0],0,P.lR[2]||0);jm(MM.shinR,MM.thighR,0,-.43,0,P.lR[1]);jm(MM.shoeR,MM.shinR,0,-.42,0,-(P.lR[0]+P.lR[1])*af(P.lR));
    if(feet){groundLeg('L',1,p,feet.feet[0]);groundLeg('R',-1,p,feet.feet[1]);}
    for(const k of ['pelvis','torso','neck','head','uarmL','uarmR','farmL','farmR','handL','handR','thighL','thighR','shinL','shinR','shoeL','shoeR'])PI_[k].setMatrixAt(i,MM[k]);
    for(const [upper,lower] of LIMB_LINKS)PI_[upper].setBendAt(i,MM[upper],MM[lower]);
    HAIRI.forEach((m,k)=>m.setMatrixAt(i,p.hair===k?MM.head:ZERO));
    PI_.eyes.setMatrixAt(i,MM.head);PI_.glasses.setMatrixAt(i,p.glasses?MM.head:ZERO);PI_.straps.setMatrixAt(i,p.pack?MM.torso:ZERO);
    PI_.pack.setMatrixAt(i,p.pack?jm(MM.pack,MM.torso,0,.28,-.15):ZERO);
    PI_.hem.setMatrixAt(i,p.coat&&!p.skirt&&p.act!=='sit'&&p.act!=='read'?MM.torso:ZERO);
    PI_.skirt.setMatrixAt(i,p.skirt?jm(MM.skirt,MM.pelvis,0,.04,0,p.act==='walk'||p.act==='talk'?0:p.act==='sit'?-.9:-1.2):ZERO);
    PI_.book.setMatrixAt(i,p.book?jm(MM.book,MM.handL,-.1,-.08,.05,-.9,0,0):ZERO);
  });
  for(const [upper] of LIMB_LINKS)PI_[upper].flushBends();
  for(const k of PARTS)PI_[k].instanceMatrix.needsUpdate=true;HAIRI.forEach(m=>m.instanceMatrix.needsUpdate=true);
}
window.__folk=folk;

/* =============== McKay — the founder: detailed figure, his study (own scene), bronze statue =============== */
const G_=(a,s)=>Math.exp(-(a*a)/(s*s));
function mkHeadGeo(){
  const g=new T.SphereGeometry(1,80,60),p=g.attributes.position,v=new T.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);let {x,y,z}=v;const fr=Math.max(0,z),ax=Math.abs(x);
    if(y<0){const k=Math.pow(-y,1.35);x*=1-.3*k;z*=z>0?1-.06*k:1-.3*k;}
    if(z<0)z*=1.07; if(y>.35)x*=1-.08*(y-.35);
    x*=1-.06*fr*G_(y-.1,.5);                                   // narrower face than skull
    z+=fr*( .075*G_(y-.21,.08)*G_(x,.6)                         // brow ridge
           -.075*G_(ax-.33,.13)*G_(y-.07,.075)                   // eye sockets
           +.34*G_(x,.075)*G_(y+.13,.19)*(.35+.65*sstep(.12,-.3,y)) // nose
           +.05*G_(ax-.48,.14)*G_(y+.04,.12)                     // cheekbones
           -.03*G_(ax-.3,.12)*G_(y+.3,.12)                       // cheek hollow (sharp)
           -.012*G_(y+.5,.025)*G_(x,.2)+.018*G_(y+.44,.04)*G_(x,.18)+.016*G_(y+.57,.04)*G_(x,.16)   // mouth & lips
           +.1*G_(y+.8,.12)*G_(x,.3));                           // chin
    x+=Math.sign(x)*fr*.018*G_(ax-.11,.05)*G_(y+.29,.06);       // nostril wings
    x+=Math.sign(x)*.04*G_(y+.62,.14)*sstep(-.3,.4,z);          // strong jawline
    p.setXYZ(i,x*.074,y*.105,z*.095);}
  g.computeVertexNormals();return g;}
const hairNorTex=(()=>{const [c,g]=canvas(256,256);g.fillStyle='rgb(128,128,255)';g.fillRect(0,0,256,256);
  for(let i=0;i<1400;i++){const x=rnd()*256,l=40+rnd()*120;g.strokeStyle=`rgba(${rnd()<.5?90:170},128,255,.5)`;g.lineWidth=1+rnd();g.beginPath();g.moveTo(x,rnd()*256);g.lineTo(x+(rnd()-.5)*6,rnd()*256+l);g.stroke();}
  return ctex(c,null,false);})();
function mkHairGeo(){
  const g=new T.SphereGeometry(1,72,44,0,Math.PI*2,0,Math.PI*.64),p=g.attributes.position,v=new T.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);let {x,y,z}=v;const ax=Math.abs(x);
    let s=1.05+.09*Math.max(0,y)+.03*Math.max(0,-x)*Math.max(0,y);
    const hl=.46+.3*ax*ax,front=sstep(.15,.4,z)*sstep(hl+.07,hl-.05,y), ear=sstep(.62,.78,ax)*sstep(.16,.02,y)*sstep(-.45,-.25,z), nape=sstep(-.05,-.2,y)*sstep(-.35,-.15,z);
    const temple=sstep(.5,.7,ax)*sstep(.35,.15,y)*sstep(0,.25,z);
    s=lerp(s,.9,Math.min(1,front+ear+nape+temple));
    s-=.012*G_(x+.32,.05)*sstep(0,.6,y);s+=.012*(vnoise(Math.atan2(x,z)*9,y*3)-.5)*sstep(-.2,.3,y);                                      // side parting
    if(y<0){const k=Math.pow(-y,1.35);x*=1-.3*k;z*=z>0?1:1-.3*k;} if(z<0)z*=1.07;
    p.setXYZ(i,x*s*.074,y*s*.105+.004,z*s*.095);}
  g.computeVertexNormals();return g;}
function frontZ(y){const P=[[0,.148],[.08,.15],[.2,.153],[.3,.168],[.38,.182],[.43,.186],[.47,.16],[.5,.085],[.52,.06]];for(let i=1;i<P.length;i++)if(y<=P[i][0]){const t=(y-P[i-1][0])/(P[i][0]-P[i-1][0]);return lerp(P[i-1][1],P[i][1],t)*.62;}return .05;}
function polyGeo(pts){const g=new T.BufferGeometry();const v=[];for(let i=1;i<pts.length-1;i++)v.push(...pts[0],...pts[i],...pts[i+1]);g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g;}
function onFront(x,y,off){return [x,y,frontZ(y)*Math.sqrt(Math.max(.2,1-(x/.17)**2))+off];}
function mkHand(skin,grip){
  const h=new T.Group(),seg=[];
  h.add(new T.Mesh(new T.SphereGeometry(1,18,12).scale(.039,.047,.017).translate(0,-.047,0),skin));
  const C=grip==='pen'?[[.55,.6,.4],[.8,.9,.6],[1.25,1.35,.9],[1.3,1.4,1.]]:grip==='rest'?[[.25,.35,.2],[.3,.38,.22],[.35,.42,.25],[.4,.45,.3]]:[[.12,.1,.1],[.12,.1,.1],[.15,.12,.1],[.18,.14,.1]];
  [[-.025,.0085,.046],[-.0085,.0092,.052],[.0085,.009,.049],[.024,.008,.04]].forEach(([x,r,l],i)=>{let par=h;const L=[l*.48,l*.3,l*.24];
    for(let k=0;k<3;k++){const j=new T.Group();j.position.set(k?0:x,k?-L[k-1]:-.09,0);j.rotation.x=C[i][k];par.add(j);j.add(new T.Mesh(new T.CapsuleGeometry(r*(1-k*.1),Math.max(.002,L[k]-r*1.6),3,8).translate(0,-L[k]/2,0),skin));par=j;}});
  {let par=h;const tb=new T.Group();tb.position.set(-.034,-.03,.012);tb.rotation.set(grip==='pen'?-.7:-.3,0,.75);h.add(tb);par=tb;
   for(let k=0;k<2;k++){const j=new T.Group();j.position.y=k?-.03:0;j.rotation.x=grip==='pen'?.3:.15;par.add(j);j.add(new T.Mesh(new T.CapsuleGeometry(.0105,.022,3,8).translate(0,-.016,0),skin));par=j;}}
  return h;}
function makeFigure(o){
  const M_=o.mats,J={};const add=(par,geo,mat,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;par.add(m);return m;};
  const grp=(par,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);par.add(g);return g;};
  J.root=new T.Group();J.pelvis=grp(J.root,0,.95,0);J.torso=grp(J.pelvis,0,.03,0);J.neck=grp(J.torso,0,.5,0);J.head=grp(J.neck,0,.055,0);
  add(J.pelvis,new T.SphereGeometry(1,24,16).scale(.162,.12,.11),M_.suit);
  // jacket body, skirt, shoulders
  {const P=[[0,.148],[.08,.15],[.2,.153],[.3,.168],[.38,.182],[.43,.186],[.47,.16],[.5,.085],[.52,.06]].map(([y,r])=>new T.Vector2(r,y));const g=new T.LatheGeometry(P,48);g.scale(1,1,.62);add(J.torso,g,M_.suit);}
  add(J.torso,new T.CylinderGeometry(.155,.172,.24,40,1,true).scale(1,1,.68).translate(0,-.1,0),M_.suit);
  for(const sx of [-1,1])add(J.torso,new T.SphereGeometry(1,20,14).scale(.062,.042,.066),M_.suit,sx*.165,.445,0);
  // shirt V, tie, lapels, buttons, pocket square
  add(J.torso,polyGeo([onFront(-.062,.486,.003),onFront(.062,.486,.003),onFront(0,.24,.003)]),M_.shirt);
  add(J.torso,new T.CylinderGeometry(.06,.064,.05,24,1,true).rotateX(-.18),M_.shirt,0,.515,.006);for(const sx of [-1,1])add(J.torso,polyGeo(sx>0?[onFront(.004,.5,.008),onFront(.036,.507,.007),onFront(.022,.479,.008)]:[onFront(-.004,.5,.008),onFront(-.022,.479,.008),onFront(-.036,.507,.007)]),M_.shirt);
  add(J.torso,polyGeo([onFront(-.016,.468,.009),onFront(.016,.468,.009),onFront(.012,.445,.009),onFront(-.012,.445,.009)]),M_.tie);
  add(J.torso,polyGeo([onFront(-.011,.445,.008),onFront(.011,.445,.008),onFront(.024,.26,.008),onFront(0,.235,.008),onFront(-.024,.26,.008)]),M_.tie);
  for(const sx of [-1,1]){const L=[onFront(sx*.064,.488,.007),onFront(sx*.118,.43,.007),onFront(sx*.1,.4,.007),onFront(sx*.052,.215,.007),onFront(sx*.006,.235,.007)];add(J.torso,polyGeo(sx>0?L:L.reverse()),M_.lapel);}
  for(const y of [.2,.12])add(J.torso,new T.CylinderGeometry(.008,.008,.004,12).rotateX(Math.PI/2),M_.button,0,y,frontZ(y)+.008);
  add(J.torso,polyGeo([onFront(.08,.375,.009),onFront(.125,.375,.009),onFront(.1,.395,.009)]),M_.shirt);
  // jacket collar standing behind the neck
  {const c=new T.CylinderGeometry(.062,.08,.085,32,1,true,Math.PI*.55,Math.PI*.9);c.rotateX(-.35);add(J.torso,c,M_.lapel,0,.52,-.014);const w=new T.CylinderGeometry(.058,.066,.1,32,1,true,Math.PI*.5,Math.PI);w.rotateX(-.3);add(J.torso,w,M_.shirt,0,.535,-.01);}
  // neck & head
  add(J.neck,new T.CylinderGeometry(.049,.054,.1,24).translate(0,.03,.008),M_.skin);
  const hd=grp(J.head,0,.104,.016);J.headMesh=hd;
  add(hd,mkHeadGeo(),M_.skin);add(hd,mkHairGeo(),M_.hair);
  for(const sx of [-1,1]){const e=add(hd,new T.SphereGeometry(1,16,12).scale(.007,.024,.014),M_.skin,sx*.069,-.006,-.008);e.rotation.set(0,sx*.25,sx*.12);
    add(hd,new T.SphereGeometry(.0095,16,12),M_.eye,sx*.0305,.0075,.066);add(hd,new T.SphereGeometry(.005,12,8),M_.iris,sx*.0305,.004,.0745);
    const lid=add(hd,new T.SphereGeometry(.0108,16,8,0,Math.PI*2,0,Math.PI*.62),M_.skin,sx*.0305,.0075,.066);lid.rotation.x=.5+(o.lid||0);
    const br=add(hd,new T.CapsuleGeometry(.0022,.022,3,6).rotateZ(Math.PI/2),M_.brow,sx*.0225,.0235,.0915);br.rotation.set(0,sx*.32,sx*-.1);const cr=add(hd,new T.CapsuleGeometry(.0011,.016,3,6).rotateZ(Math.PI/2),M_.brow,sx*.022,.0085,.0905);cr.rotation.set(0,sx*.32,sx*.08);}
  // arms
  for(const [k,sx] of [['L',1],['R',-1]]){const sh=grp(J.torso,sx*.178,.432,0);J['sh'+k]=sh;add(sh,new T.CylinderGeometry(.054,.047,.3,24).translate(0,-.15,0),M_.suit);add(sh,new T.SphereGeometry(.047,16,10),M_.suit,0,-.3,0);
    const el=grp(sh,0,-.3,0);J['el'+k]=el;add(el,new T.CylinderGeometry(.046,.043,.24,24).translate(0,-.12,0),M_.suit);
    add(el,new T.CylinderGeometry(.041,.041,.03,20).translate(0,-.25,0),M_.shirt);
    if(sx>0&&o.watch)add(el,new T.TorusGeometry(.037,.006,6,20).rotateX(Math.PI/2).translate(0,-.232,0),M_.gold);
    const wr=grp(el,0,-.262,0);J['wr'+k]=wr;const hand=mkHand(M_.skin,k==='R'?o.gripR:o.gripL);wr.add(hand);J['hand'+k]=hand;}
  // legs
  for(const [k,sx] of [['L',1],['R',-1]]){const hp=grp(J.pelvis,sx*.09,-.04,0);J['hip'+k]=hp;add(hp,new T.CapsuleGeometry(.074,.3,6,16).translate(0,-.225,0),M_.suit);
    const kn=grp(hp,0,-.45,0);J['kn'+k]=kn;add(kn,new T.CapsuleGeometry(.058,.32,6,16).translate(0,-.215,0),M_.suit);
    const an=grp(kn,0,-.43,0);J['an'+k]=an;add(an,new T.SphereGeometry(1,20,12).scale(.048,.036,.13).translate(0,-.035,.05),M_.shoe);add(an,new T.BoxGeometry(.1,.015,.27).translate(0,-.068,.05),M_.sole);}
  return J;}
function poseFigure(J,P){
  J.pelvis.position.y=P.y;J.torso.rotation.set(P.lean||0,P.twist||0,0);J.neck.rotation.set(P.neck||0,0,0);J.head.rotation.set(P.head[0],P.head[1],P.head[2]||0);
  for(const k of ['L','R']){const a=P['a'+k];J['sh'+k].rotation.set(a[0],a[3]||0,a[1]);J['el'+k].rotation.set(a[2],0,0);J['wr'+k].rotation.set(a[4]||0,a[5]||0,a[6]||0);
    const l=P['l'+k];J['hip'+k].rotation.set(l[0],0,l[2]||0);J['kn'+k].rotation.set(l[1],0,0);J['an'+k].rotation.set(-(l[0]+l[1])*(l[3]??1),0,0);}}

/* ---- materials ---- */
const woolD=ptex('wool_d',.35),woolN=ptex('wool_n',.35,false);
const linC=h=>new T.Color(h).convertSRGBToLinear();
const FIGMAT={
  suit:new T.MeshStandardMaterial({color:linC('#2a2d34'),map:woolD,normalMap:woolN,normalScale:new T.Vector2(.6,.6),roughness:.78,envMapIntensity:.3}),
  lapel:new T.MeshStandardMaterial({color:linC('#212329'),map:woolD,roughness:.6,side:T.DoubleSide}),
  shirt:new T.MeshStandardMaterial({color:linC('#f2f1ec'),roughness:.6,side:T.DoubleSide}),
  tie:new T.MeshStandardMaterial({color:linC('#1c2847'),roughness:.38,metalness:.05,side:T.DoubleSide}),
  button:new T.MeshStandardMaterial({color:0x111111,roughness:.3}),
  skin:new T.MeshStandardMaterial({color:linC('#d8a789'),roughness:.48,envMapIntensity:.3}),
  hair:new T.MeshStandardMaterial({color:linC('#8e8d89'),roughness:.5,metalness:.05,normalMap:hairNorTex,normalScale:new T.Vector2(.8,.8),envMapIntensity:.5}),
  brow:new T.MeshStandardMaterial({color:linC('#4a4643'),roughness:.7}),
  eye:new T.MeshStandardMaterial({color:linC('#cfc4b8'),roughness:.2}),iris:new T.MeshStandardMaterial({color:linC('#2a1d14'),roughness:.1}),
  shoe:new T.MeshStandardMaterial({color:linC('#16110e'),roughness:.18,metalness:.1}),sole:new T.MeshStandardMaterial({color:0x0b0b0b,roughness:.7}),
  gold:new T.MeshStandardMaterial({color:0xd6b25a,roughness:.25,metalness:1})};

/* ---- bronze statue of the founder before Founders' Hall ---- */
{
  const bronze=new T.MeshStandardMaterial({color:0x7a5a34,roughness:.36,metalness:.85,envMapIntensity:1.1});
  const BM={};for(const k of Object.keys(FIGMAT))BM[k]=bronze;
  const g=new T.Group();g.position.set(0,0,-38);scene.add(g);
  box(2.6,.5,2.6,M.plinth,0,0,0,g);box(1.8,2.2,1.8,M.stone,0,.5,0,g);box(2.1,.35,2.1,M.trim,0,2.7,0,g);
  const [pc,pg]=canvas(512,160);pg.fillStyle='#3a2a18';pg.fillRect(0,0,512,160);pg.strokeStyle='#d0a85a';pg.lineWidth=6;pg.strokeRect(8,8,496,144);pg.fillStyle='#e8c879';pg.textAlign='center';
  pg.font='600 54px Cinzel, Georgia, serif';pg.fillText('McKAY',256,78);pg.font='26px Cinzel, Georgia, serif';pg.fillText('FOUNDER  ·  LUX IN QUAERENDO',256,124);
  const plaque=new T.Mesh(new T.PlaneGeometry(1.3,.4),new T.MeshStandardMaterial({map:ctex(pc),metalness:.6,roughness:.4}));plaque.position.set(0,1.75,.91);g.add(plaque);
  document.fonts&&document.fonts.ready.then(()=>{pg.fillStyle='#3a2a18';pg.fillRect(0,0,512,160);pg.strokeRect(8,8,496,144);pg.fillStyle='#e8c879';pg.font='600 54px Cinzel, Georgia, serif';pg.fillText('McKAY',256,78);pg.font='26px Cinzel, Georgia, serif';pg.fillText('FOUNDER  ·  LUX IN QUAERENDO',256,124);plaque.material.map.needsUpdate=true;});
  const J=makeFigure({mats:BM,gripL:'rest',gripR:'open'});J.root.position.set(0,3.05,0);J.root.scale.setScalar(1.22);g.add(J.root);
  const bk=new T.Mesh(new T.BoxGeometry(.04,.26,.19),bronze);bk.position.set(.03,-.06,.05);J.handL.add(bk);
  poseFigure(J,{y:.95,lean:-.02,twist:-.06,neck:0,head:[-.1,.18,0],aL:[.04,.1,-.55,0,0,0,0],aR:[-.35,-.12,-.35,0],lL:[-.1,.04,0],lR:[.18,.02,-.03]});
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
}

/* True 3D research study. STUDY.on switches to its separately lit interior. */
const STUDY={on:false};

/* birds */
const birds=[];
{const wg=new T.BufferGeometry();wg.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,0,1.6,0,-.5,0,0,-.9]),3));wg.computeVertexNormals();
 const bm=new T.MeshBasicMaterial({color:0x1b1d22,side:T.DoubleSide});
 for(let i=0;i<14;i++){const b=new T.Group();const l=new T.Mesh(wg,bm),r=new T.Mesh(wg,bm);r.scale.x=-1;b.add(l,r);b.userData={l,r,ph:rnd()*6,rad:110+rnd()*40,h:62+rnd()*18,off:i*.09+rnd()*.05,sp:.045+rnd()*.01};scene.add(b);birds.push(b);}}


/* stars & moon */
const starGeo=new T.BufferGeometry();{const n=2200,p=new Float32Array(n*3);for(let i=0;i<n;i++){const u=rnd()*Math.PI*2,v=Math.acos(rnd()*.95);p.set([Math.sin(v)*Math.cos(u)*3000,Math.cos(v)*3000,Math.sin(v)*Math.sin(u)*3000],i*3);}starGeo.setAttribute('position',new T.BufferAttribute(p,3));}

const starMat=new T.PointsMaterial({color:0xfff6e6,size:1.33,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false});{const sp=new T.Points(starGeo,starMat);sp.renderOrder=2;scene.add(sp);}

/* sky & lights */
const sky=new T.Sky();sky.scale.setScalar(4500);
const sun=new T.DirectionalLight(0xffffff,2);sun.castShadow=true;
sun.shadow.mapSize.set(mobile?1024:2048,mobile?1024:2048);
Object.assign(sun.shadow.camera,{left:-240,right:240,top:240,bottom:-240,near:10,far:900});sun.shadow.bias=-.0004;sun.shadow.normalBias=.082;sun.shadow.radius=1.6;
scene.add(sun,sun.target);
const hemi=new T.HemisphereLight(0xffffff,0x444444,.6);scene.add(hemi);
const pmrem=new T.PMREMGenerator(renderer);const envScene=new T.Scene();let envRT=null;
function rebuildEnv(){envScene.add(sky);const rt=pmrem.fromScene(envScene,.04);envScene.remove(sky);if(envRT)envRT.dispose();envRT=rt;scene.environment=rt.texture;}

const PRESET=[
 {elev:52,az:20,turb:3,ray:1,mie:.004,g:.8,exp:.42,sc:0xffe8ca,si:2.7,le:52,la:20,hs:0xf0e4ce,hg:0x766346,hi:.86,fog:0xbfcfdf,fd:.0005,night:0,cl:0xffffff,co:.6},
 {elev:6.2,az:297,turb:5.8,ray:2.95,mie:.007,g:.85,exp:.40,sc:0xffbc86,si:3.18,le:19,la:290,hs:0xb3cffa,hg:0x745563,hi:.81,fog:0xba97ab,fd:.00079,night:.68,cl:0xffe0c8,co:.55},
 {elev:-4.5,az:282,turb:1.5,ray:.5,mie:.002,g:.7,exp:.33,sc:0x98b6fa,si:.67,le:38,la:320,hs:0x709bea,hg:0x30243b,hi:.57,fog:0x253145,fd:.0009,night:1,cl:0x6c7a9a,co:.07}
];
let todS=0,todTarget=0,lastEnvS=-9,lastEnvT=0;
const cA=new T.Color(),cB=new T.Color();
function mixC(a,b,t){return cA.setHex(a).lerp(cB.setHex(b),t);}
const sunV=new T.Vector3(),sunLightVector=new T.Vector3();
function applyTOD(s){
  dayPhase.value=s;
  const i=Math.min(1,Math.floor(s)),t=s-i,A=PRESET[i],B=PRESET[i+1],L=k=>k==='az'||k==='la'?A[k]+(((B[k]-A[k]+540)%360)-180)*t:lerp(A[k],B[k],t);
  const u=sky.material.uniforms;u.turbidity.value=L('turb');u.rayleigh.value=L('ray');u.mieCoefficient.value=L('mie');u.mieDirectionalG.value=L('g');
  sunV.setFromSphericalCoords(1,T.MathUtils.degToRad(90-L('elev')),T.MathUtils.degToRad(L('az')));u.sunPosition.value.copy(sunV);
  renderer.toneMappingExposure=L('exp')*1.18;
  const lv=sunLightVector.setFromSphericalCoords(1,T.MathUtils.degToRad(90-L('le')),T.MathUtils.degToRad(L('la')));
  sun.position.copy(lv).multiplyScalar(420).add(sun.target.position);sun.color.copy(mixC(A.sc,B.sc,t));sun.intensity=L('si');
  hemi.color.copy(mixC(A.hs,B.hs,t));hemi.groundColor.copy(mixC(A.hg,B.hg,t));hemi.intensity=L('hi');
  scene.fog.color.copy(mixC(A.fog,B.fog,t));scene.fog.density=L('fd');
  const night=L('night');
  winMats.forEach(m=>{m.emissiveIntensity=m.userData.lamp?lerp(.14,2.6,sstep(.24,.78,night)):m.userData.clock?lerp(.07,.82,night):lerp(.135,1.92,Math.pow(night,1.05));});
  glowMat.opacity=sstep(.28,.7,night)*.95;starMat.opacity=sstep(.66,1,night)*.73;


  dropMat.opacity=.75-night*.35;
  const now=performance.now();
  if(Math.abs(s-lastEnvS)>.15&&(mode==='tour'?shotT<.09:now-lastEnvT>1800)){rebuildEnv();lastEnvS=s;lastEnvT=now;}
}
setTOD=k=>{todTarget=k;$$('.seg [data-tod]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tod===k)));};
$$('.seg [data-tod]').forEach(b=>b.onclick=()=>{userTOD=true;setTOD(+b.dataset.tod);});
let userTOD=false;

/* ---- seasons: 0 spring · 1 summer · 2 autumn · 3 winter ---- */
const flakeTex=(()=>{const mk=(draw)=>{const [c,g]=canvas(32,32);draw(g);const t=new T.CanvasTexture(c);return t;};
  return {snow:mk(g=>{const gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);}),
    petal:mk(g=>{g.fillStyle='#fff';g.beginPath();g.ellipse(16,16,13,7,.6,0,7);g.fill();})};})();
const FLK=mobile?1600:4200;
const flGeo=new T.BufferGeometry(),flPos=new Float32Array(FLK*3),flCol=new Float32Array(FLK*3),flPh=new Float32Array(FLK);
for(let i=0;i<FLK;i++){flPos[i*3]=(rnd()-.5)*300;flPos[i*3+1]=rnd()*90;flPos[i*3+2]=(rnd()-.5)*300;flPh[i]=rnd()*6.28;}
flGeo.setAttribute('position',new T.BufferAttribute(flPos,3));flGeo.setAttribute('color',new T.BufferAttribute(flCol,3));
const flMat=new T.PointsMaterial({size:.55,map:flakeTex.snow,vertexColors:true,transparent:true,depthWrite:false,alphaTest:.02});
const flPts=new T.Points(flGeo,flMat);flPts.frustumCulled=false;flPts.visible=false;scene.add(flPts);
let season=1,flSpeed=0,flSway=0;
function setSeason(k){
  season=k;$$('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.season===k)));
  seasonWorld(k);
  dropMat.visible=k!==3;
  flPts.visible=k!==1;
  flMat.map=k===3?flakeTex.snow:flakeTex.petal;flMat.size=k===3?.95:.75;flMat.needsUpdate=true;
  flSpeed=k===3?1.6:k===0?.9:1.4;flSway=k===3?.6:1.4;
  const tint=k===0?[[1,.78,.85],[1,.9,.93],[.98,.7,.8]]:k===2?[[.95,.62,.15],[.85,.4,.15],[.92,.75,.25],[.7,.3,.12]]:[[1,1,1]];
  for(let i=0;i<FLK;i++){const c=tint[i%tint.length];flCol.set(c,i*3);}
  flGeo.attributes.color.needsUpdate=true;
  // autumn: fewer leaves than snow / petals
  flGeo.setDrawRange(0,k===2?Math.floor(FLK*.25):FLK);
}
function updFlakes(dt,t){
  if(!flPts.visible)return;
  const cx=camera.position.x,cz=camera.position.z,top=Math.max(40,Math.min(camera.position.y+25,140));
  for(let i=0;i<FLK;i++){const o=i*3;let y=flPos[o+1]-dt*flSpeed*(1+(i%5)*.12);
    flPos[o]+=dt*(1.2+Math.sin(t*.7+flPh[i])*flSway);flPos[o+2]+=dt*Math.cos(t*.9+flPh[i])*flSway*.6;
    if(y<0)y+=top;flPos[o+1]=y;
    const dx=flPos[o]-cx,dz=flPos[o+2]-cz;if(dx>150)flPos[o]-=300;else if(dx<-150)flPos[o]+=300;if(dz>150)flPos[o+2]-=300;else if(dz<-150)flPos[o+2]+=300;}
  flGeo.attributes.position.needsUpdate=true;
}
$$('[data-season]').forEach(b=>b.onclick=()=>setSeason(+b.dataset.season));
if(!FILM)setSeason(1);
applyTOD(todS);rebuildEnv();

/* ---- camera & modes ---- */
const controls=new T.OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.dampingFactor=.07;controls.maxPolarAngle=1.74;controls.minDistance=18;controls.maxDistance=620;
controls.autoRotateSpeed=.35;controls.enabled=false;controls.target.set(0,10,0);
controls.addEventListener('start',()=>{controls.autoRotate=false;});
let interiorFree=false,tourPaused=false,quality='balanced',qualityAuto=true;
const qualityConfig={eco:{dpr:1,shadow:1024},balanced:{dpr:1.5,shadow:2048},high:{dpr:2,shadow:4096}};
function applyQuality(k,manual=false){
 quality=qualityConfig[k]?k:'balanced';const c=qualityConfig[quality];LANDSCAPE.setQuality(quality);SURROUNDINGS.setQuality(quality);
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,c.dpr));
 for(const light of [sun,EXPANSION.studyLight]){light.shadow.mapSize.set(c.shadow,c.shadow);if(light.shadow.map){light.shadow.map.dispose();light.shadow.map=null;}light.shadow.needsUpdate=true;}
 if(manual){qualityAuto=false;try{localStorage.setItem('mckay-campus-quality',quality);}catch(_){}}
 const select=$('#quality');if(select)select.value=quality;
 const note=$('#qualityStatus');if(note)note.textContent=quality==='high'?'고화질':quality==='eco'?'저사양':'기본 화질';
 resize();
}
const toolsPanel=document.createElement('div');toolsPanel.id='sceneTools';
toolsPanel.innerHTML='<label for="quality">화질</label><select id="quality"><option value="eco">저사양</option><option value="balanced">기본</option><option value="high">고화질</option></select><button id="filmPause" type="button" aria-pressed="false">투어 일시정지</button><button id="leaveStudy" type="button" hidden>캠퍼스로 나가기</button><a href="/goods.html">굿즈</a><button id="fullScreen" type="button">전체화면</button><a href="/">소개로</a><span id="qualityStatus" role="status"></span>';
document.body.appendChild(toolsPanel);
const peopleViewButton=document.createElement('button');peopleViewButton.id='peopleView';peopleViewButton.type='button';peopleViewButton.textContent='사람들 가까이';toolsPanel.append(peopleViewButton);
peopleViewButton.onclick=()=>viewPeople();
$('#quality').onchange=e=>applyQuality(e.target.value,true);
$('#filmPause').onclick=()=>{if(mode!=='tour')return;tourPaused=!tourPaused;if(audio&&tourSync){if(tourPaused)audio.pause();else play();}$('#filmPause').textContent=tourPaused?'투어 계속 보기':'투어 일시정지';$('#filmPause').setAttribute('aria-pressed',String(tourPaused));setPP();};
$('#leaveStudy').onclick=()=>{startFree();visit('research');};
let selectedQuality=mobile?'eco':'balanced';try{const saved=localStorage.getItem('mckay-campus-quality');if(qualityConfig[saved]){selectedQuality=saved;qualityAuto=false;}}catch(_){}
applyQuality(selectedQuality);


const V=(x,y,z)=>new T.Vector3(x,y,z);
// each shot starts at a song second (t); the tour is driven by the anthem's clock when it plays
const TOUR0=window.McKayFilm.START;let TOUR_END=window.McKayFilm.END;
const SHOTS=window.McKayFilm.shots(V);
SHOTS.forEach((s,i)=>{s.t0=s.t-TOUR0;s.d=(i<SHOTS.length-1?SHOTS[i+1].t:TOUR_END)-s.t;});
const chapterBox=document.createElement('label');chapterBox.className='chapter-control';chapterBox.innerHTML='<span>장면</span><select id="chapterSelect" aria-label="투어 장면 바로가기"><option value="">장면 바로가기</option>'+SHOTS.map((s,i)=>`<option value="${i}">${String(i+1).padStart(2,'0')} ${s.k}</option>`).join('')+'</select>';toolsPanel.prepend(chapterBox);
$('#chapterSelect').onchange=e=>{if(e.target.value==='')return;const i=Number(e.target.value);if(mode!=='tour'&&SHOTS[i]){window.McKayVisit.tour(true,SHOTS[i].t0);return;}if(!Number.isInteger(i)||!SHOTS[i])return;closeSheets();startTour(true);tourT=SHOTS[i].t0;if(audio&&tourSync){audio.currentTime=SHOTS[i].t;play();}cutTo(i);};
$('#fullScreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch(_){$('#qualityStatus').textContent='이 브라우저에서는 전체화면을 지원하지 않습니다';}};
addEventListener('fullscreenchange',()=>{$('#fullScreen').textContent=document.fullscreenElement?'전체화면 종료':'전체화면';});

let shotI=0,shotT=0,tourT=0,tourSync=false,studyT=0;let TOUR_LEN=TOUR_END-TOUR0;
// sky over the tour: afternoon → sunset at the second chorus → blue hour for the founder and the finale
const TODK=[[0,.1],[56,.23],[110,.54],[129,.74],[156,.82],[190,.98],[TOUR_LEN,1.31]];
addEventListener('mckay-film-duration',()=>{TOUR_END=window.McKayFilm.END;TOUR_LEN=TOUR_END-TOUR0;SHOTS[SHOTS.length-1].d=TOUR_END-SHOTS[SHOTS.length-1].t;TODK[TODK.length-1][0]=TOUR_LEN;});
function tourTOD(t){let i=0;while(i<TODK.length-2&&t>=TODK[i+1][0])i++;const [a,x]=TODK[i],[b,y]=TODK[i+1];return lerp(x,y,ease(clamp((t-a)/(b-a),0,1)));}
const camPos=V(0,0,0),camTgt=V(0,0,0);
function evalShot(s,u){
  if(s.t>=190){window.McKayFilm.flyThrough(SHOTS,SHOTS.indexOf(s),u,camPos,camTgt);return;}
  if(s.o){const a=lerp(s.o.a0,s.o.a1,u);camPos.set(s.o.c.x+Math.cos(a)*s.o.r,s.o.h+u*4,s.o.c.z+Math.sin(a)*s.o.r);camTgt.copy(s.o.c);}
  else{camPos.lerpVectors(s.a,s.b,u);camTgt.lerpVectors(s.ta,s.tb,u);
    const bow=Math.sin(Math.PI*u);
    const x=s.b.x-s.a.x,z=s.b.z-s.a.z,mag=Math.hypot(x,z)||1;
    camPos.x-=z/mag*(s.arc||0)*bow;camPos.z+=x/mag*(s.arc||0)*bow;camPos.y+=(s.lift||0)*bow;
  }
}
{const pts=[];SHOTS.forEach(s=>{if(s.in)return;for(let k=0;k<=24;k++){evalShot(s,k/24);pts.push(camPos.clone());for(const u of [.15,.3,.45,.6])pts.push(camPos.clone().lerp(camTgt,u));}});clearTrees(pts);}
const l3=$('#l3');let l3Timer=0;
function lowerThird(s){l3.classList.remove('on');clearTimeout(l3Timer);l3Timer=setTimeout(()=>{$('#l3e').textContent=s.e;$('#l3k').textContent=s.k;$('#l3k').classList.toggle('sc',!!s.sc&&!/[가-힣]/.test(s.k));$('#l3s').textContent=s.s;window.McKayCaptions.fit();l3.classList.add('on');},250);}
function cutTo(i,dip=true){shotI=i;shotT=0;$('#chapterSelect').value=String(i);$('#cut').classList.remove('dip');document.body.classList.toggle('founder-scene',!!SHOTS[i].founder);lowerThird(SHOTS[i]);}
function cancelFlight(){fly=null;document.body.classList.remove('flying');}
let fly=null;
startTour=function(keep){
  cancelFlight();
  closeDrawer();interiorFree=false;tourPaused=false;$('#filmPause').textContent='투어 일시정지';$('#filmPause').setAttribute('aria-pressed','false');$('#leaveStudy').hidden=true;document.body.classList.remove('inside-study');mode='tour';setNav('tour');document.body.classList.add('cine');controls.enabled=false;controls.autoRotate=false;tourT=0;
  // lock the tour to the anthem: (re)start the song where the tour begins
  tourSync=!!audio&&!musicOff;
  tourT=keep&&tourSync?Math.max(0,audio.currentTime-TOUR0):0;
  if(tourSync&&!keep){if(Math.abs(audio.currentTime-TOUR0)>.05)audio.currentTime=TOUR0;if(audio.paused)play();}
  window.McKayFilmUI?.closeEnd();
  if(!userTOD)todS=todTarget=tourTOD(0);
  let first=0;while(first<SHOTS.length-1&&tourT>=SHOTS[first+1].t0)first++;cutTo(first,false);$('#hint').hidden=true;
};
let hintShown=false;
startFree=function(fromTour){
  cancelFlight();
  clearTimeout(l3Timer);FOUNDER_ART.stop();document.body.classList.remove('founder-scene');camera.fov=innerWidth<innerHeight?58:40;camera.updateProjectionMatrix();mode='free';interiorFree=false;$('#leaveStudy').hidden=true;document.body.classList.remove('inside-study');controls.enablePan=true;controls.minDistance=18;controls.maxDistance=620;controls.maxPolarAngle=1.74;setNav('free');document.body.classList.remove('cine');l3.classList.remove('on');STUDY.on=false;
  if(scene.userData.founderLight)scene.userData.founderLight.intensity=0;
  controls.enabled=true;controls.autoRotate=false;
  if(!fromTour){
    const tall=innerHeight>innerWidth;
    camera.position.set(tall?0:-2,tall?28:26,tall?91:82);
    controls.target.set(0,tall?36:38,-72);
    camera.fov=tall?49:40;camera.updateProjectionMatrix();
  }
  else{controls.target.copy(camTgt);}
  controls.update();
  if(!userTOD)setTOD(Math.round(todS));
  if(!hintShown){hintShown=true;$('#hint').hidden=true;}
};
function viewPeople(){
 startFree();closeDrawer();closeSheets();fly=null;controls.autoRotate=false;controls.minDistance=2.5;controls.maxDistance=40;
 const walkers=folk.filter(p=>p.act==='walk'&&Math.abs(p.x)<7&&p.z>38&&p.z<130);
 const person=walkers.sort((a,b)=>Math.abs(a.z-65)-Math.abs(b.z-65))[0]||folk.find(p=>p.act==='walk');
 const x=person?.x||3.5,z=person?.z||65;
 const agent=crowd.agents.find(a=>a.p===person),routePoint=agent?.route?window.McKayCrowd.sample(agent.route,agent.progress):null;
 const facing=person?.yaw??(routePoint?Math.atan2(routePoint.dx*agent.dir,routePoint.dz*agent.dir):0),side=2.6,front=4.0;
 camera.position.set(x+Math.sin(facing)*front+Math.cos(facing)*side,1.75,z+Math.cos(facing)*front-Math.sin(facing)*side);controls.target.set(x,1.05,z);controls.update();
 $('#hint').hidden=false;$('#hint').textContent='드래그로 시점을 바꾸고 휠로 인물 가까이 이동할 수 있습니다.';
}
window.McKayPeopleView=viewPeople;
viewSurroundings=key=>{const v=window.McKaySurroundings.views[key];if(!v)return;if($('#surroundingsSelect'))$('#surroundingsSelect').value=key;startFree();closeDrawer();closeSheets();fly=null;controls.autoRotate=false;controls.minDistance=8;controls.maxDistance=900;const damp=controls.enableDamping;controls.enableDamping=false;controls.update();camera.position.set(...v.p);controls.target.set(...v.t);controls.update();controls.enableDamping=damp;$('#hint').hidden=false;$('#hint').textContent=v.title+' — 드래그로 주변을 둘러보세요';};
/* finale photograph */
function showFinale(){window.McKayFilmUI.showEnd({replay:()=>startTour(),explore:()=>startFree(true)});}
/* fly to a building */
const VIEWS={main:[V(-2,26,82),V(0,38,-72)],explore:[V(-30,34,52),V(-86,14,-8)],design:[V(34,30,50),V(88,12,-8)],learn:[V(20,26,150),V(84,12,92)],reflect:[V(-30,26,150),V(-90,14,92)],
  science:[V(-140,34,-140),V(-110,10,-66)],music:[V(140,34,-140),V(110,12,-68)],museum:[V(-55,30,-100),V(-85,12,-160)],engineering:[V(55,30,-100),V(85,10,-162)],intl:[V(-185,24,0),V(-215,8,52)],research:[V(-158,40,-211),V(-104,8,-264)],garden:[V(-44,35,-208),V(0,5,-261)],botanica:[V(144,30,-211),V(100,8,-261)],commons:[V(200,26,-210),V(171,6,-248)],study:[V(3.4,2.1,3.1),V(-1.1,1.7,-1.6)]};
for(const p of window.McKayDistrictData.places)VIEWS[p.id]=[V(...p.view),V(...p.target)];
visit=function(k,peek=false){
  if(!VIEWS[k])return;
  if(k==='study'){
    startFree();closeDrawer();interiorFree=true;STUDY.on=true;fly=null;
    document.body.classList.add('inside-study');$('#leaveStudy').hidden=false;
    camera.position.copy(VIEWS.study[0]);controls.target.copy(VIEWS.study[1]);
    controls.minDistance=.7;controls.maxDistance=6;controls.maxPolarAngle=1.7;controls.enablePan=false;controls.autoRotate=false;controls.update();window.McKayJourney?.arrive(k);return;
  }
  if(mode!=='free'||interiorFree||controls.maxDistance<110)startFree(false);
  controls.enablePan=true;
  const [p,t]=VIEWS[k];fly={k,peek,t:0,p0:camera.position.clone(),t0:controls.target.clone(),p1:p,t1:t};
  controls.enabled=false;controls.autoRotate=false;document.body.classList.add('flying');closeDrawer();
};
function updFly(dt){
  fly.t=reduce?1:Math.min(1,fly.t+dt/2.4);const u=ease(fly.t);
  camera.position.lerpVectors(fly.p0,fly.p1,u);camera.position.y+=Math.sin(Math.PI*u)*40;
  controls.target.lerpVectors(fly.t0,fly.t1,u);camera.lookAt(controls.target);
  if(fly.t>=1){const {k,peek}=fly;fly=null;controls.enabled=true;document.body.classList.remove('flying');if(peek)window.McKayJourney.arrive(k);else openDrawer(k);}
}
/* pins */
let destinationPin=null;
let orderedPins=ORDER;
const pinEls={};
window.addEventListener('campus-arrive',event=>{pinEls[destinationPin]?.classList.remove('is-destination');destinationPin=event.detail.id;pinEls[destinationPin]?.classList.add('is-destination');orderedPins=pinEls[destinationPin]?[destinationPin,...ORDER.filter(k=>k!==destinationPin)]:ORDER;});
ORDER.forEach(k=>{const h=HALLS[k];const b=document.createElement('button');b.type='button';b.className='pin';b.innerHTML=`<i>${h.n}</i><b></b><small></small>`;b.querySelector('b').textContent=h.ko;b.querySelector('small').textContent=h.en.replace('Hall of ','').toUpperCase();b.setAttribute('aria-label',h.ko+' 안내판 열기');b.onclick=()=>visit(k);$('#pins').appendChild(b);pinEls[k]=b;});
const pv=new T.Vector3();
function updPins(){
  if(document.body.classList.contains('quiet-pins'))return;
  const w=innerWidth,h=innerHeight,occupied=[];
  for(const k of orderedPins){pv.copy(anchors[k]).project(camera);const el=pinEls[k];
    if(interiorFree||pv.z>1||pv.z<-1||Math.abs(pv.x)>1-178/w||pv.y>1-218/h||pv.y< -1+275/h||occupied.length>=(w<720?3:6)||occupied.some(p=>Math.abs(p[0]-pv.x)*w<390&&Math.abs(p[1]-pv.y)*h<90)){el.style.opacity=0;el.style.pointerEvents='none';el.tabIndex=-1;el.setAttribute('aria-hidden','true');continue;}
    occupied.push([pv.x,pv.y]);el.style.opacity=1;el.style.pointerEvents='';el.tabIndex=0;el.removeAttribute('aria-hidden');el.style.transform=`translate(${((pv.x*.5+.5)*w).toFixed(1)}px,${((-pv.y*.5+.5)*h).toFixed(1)}px) translate(-50%,calc(-100% - 22px))`;}
}
/* picking */
const ray=new T.Raycaster(),ndc=new T.Vector2();let downAt=null;
renderer.domElement.addEventListener('pointerdown',e=>{downAt=[e.clientX,e.clientY];});
renderer.domElement.addEventListener('pointerup',e=>{
  if(mode!=='free'||interiorFree||!downAt||fly)return;if(Math.hypot(e.clientX-downAt[0],e.clientY-downAt[1])>6)return;
  ndc.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(ndc,camera);
  const hit=ray.intersectObjects(pickables,true)[0];if(!hit)return;let o=hit.object;while(o&&!o.userData.hall)o=o.parent;
  if(o&&HALLS[o.userData.hall])visit(o.userData.hall);
});
renderer.domElement.addEventListener('pointermove',e=>{if(mode!=='free'||interiorFree||e.buttons)return;ndc.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(ndc,camera);const hit=ray.intersectObjects(pickables,true)[0];let o=hit&&hit.object;while(o&&!o.userData.hall)o=o.parent;renderer.domElement.style.cursor=o&&HALLS[o.userData.hall]?'pointer':'';});

/* resize */
function resize(){if(FILM){renderer.setPixelRatio(1);renderer.setSize(1920,1080,false);camera.aspect=16/9;camera.fov=38;camera.updateProjectionMatrix();return;}const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h&&mode==='free'&&!interiorFree?49:w<h?58:40;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();

/* initial camera (behind intro) */
evalShot(SHOTS[0],0);camera.position.copy(camPos);camera.lookAt(camTgt);

/* ---- loop ---- */
const shadowFocus=new T.Vector3();
const clock=new T.Clock();let lastSec=-1,perfSeconds=0,perfFrames=0;
const flag=scene.userData.flag;
function frame(){
  const rdt=Math.min(.25,clock.getDelta()),dt=Math.min(.05,rdt),t=clock.elapsedTime;timeU.value=t;if(!reduce)skyWind.value+=dt;
  if(document.hidden||document.body.classList.contains("on-plaza")||document.body.classList.contains("in-atrium")||document.body.classList.contains("feature-open")){requestAnimationFrame(frame);return;}
  if(mode==='tour'){
    if(tourSync&&audio)tourT=Math.max(0,audio.currentTime-TOUR0);else if(!tourPaused)tourT+=rdt;
    let i=shotI;while(i<SHOTS.length-1&&tourT>=SHOTS[i+1].t0)i++;while(i>0&&tourT<SHOTS[i].t0)i--;
    if(i!==shotI)cutTo(i,!scrubbing);
    const s=SHOTS[shotI];shotT=tourT-s.t0;const u=clamp(shotT/s.d,0,1);
    STUDY.on=!!s.in;if(STUDY.on)studyT=tourT-SHOTS.find(x=>x.in).t0;
    const phase=s.t>=190?u:window.McKayFilm.cameraEase(u);evalShot(s,phase);camera.position.copy(camPos);camera.lookAt(camTgt);
    const baseFov=lerp(s.lens||40,s.end||s.lens||40,phase);
    const vAngle=baseFov*Math.PI/360;
    const vfov=FILM||camera.aspect>=1.25?baseFov:Math.min(76,360/Math.PI*Math.atan(Math.tan(vAngle)*1.25/camera.aspect));
    if(Math.abs(camera.fov-vfov)>.008){camera.fov=vfov;camera.updateProjectionMatrix();}
    if(!userTOD){todTarget=todS=tourTOD(tourT);}
    if(scene.userData.founderLight)scene.userData.founderLight.intensity=SHOTS[shotI].founder?6:0;
    if(tourSync?audio?.ended:tourT>=TOUR_LEN)TOURAPI.finish();
  }else if(mode==='free'){
    if(fly)updFly(rdt);else controls.update();if(interiorFree){camera.position.x=clamp(camera.position.x,-4.7,4.7);camera.position.z=clamp(camera.position.z,-3.7,3.7);camera.position.y=clamp(camera.position.y,1.1,4.1);camera.lookAt(controls.target);}
  }
  if(Math.abs(todTarget-todS)>.001){todS+=clamp(todTarget-todS,-rdt*.6,rdt*.6);}
  if(!STUDY.on){if(mode==='tour'){const s=SHOTS[shotI];if(s.o)shadowFocus.copy(s.o.c);else shadowFocus.copy(s.ta).lerp(s.tb,.5);}else shadowFocus.copy(controls.target);const span=mode==='tour'&&camera.position.y<60&&SHOTS[shotI].t>0&&SHOTS[shotI].t<190?116:240;
  const ortho=sun.shadow.camera;if(ortho.right!==span){Object.assign(ortho,{left:-span,right:span,bottom:-span,top:span});ortho.updateProjectionMatrix();}
  const step=2*span/sun.shadow.mapSize.x;sun.target.position.set(Math.round(shadowFocus.x/step)*step,0,Math.round(shadowFocus.z/step)*step);sun.target.updateMatrixWorld();}
  applyTOD(todS);LANDSCAPE.update(todS);
  sim(dt,t);if(!reduce)EXPANSION.update(t);
  const seconds=mode==='tour'?Math.floor(tourT):new Date().getSeconds()+1000;
  if(seconds!==lastSec){lastSec=seconds;drawClock(mode==='tour'?new Date(2026,11,23,10,10,seconds):new Date());}
  if(mode==='free'&&!STUDY.on)updPins();
  renderStage(rdt,t);
  requestAnimationFrame(frame);
}
function renderStage(dt,t){
  // A close-up clipping plane wastes depth precision in wide campus views.
  // Scale it with clearance so roads and layered terrain do not shimmer.
  const clearance=Math.max(0,camera.position.y-groundH(camera.position.x,camera.position.z));
  const near=STUDY.on?.08:clamp(clearance*.025,.08,4);
  if(Math.abs(camera.near-near)>.001){camera.near=near;camera.updateProjectionMatrix();}
  FOUNDER_ART.sync(TOUR0+tourT,mode==='tour'&&!tourPaused&&!scrubbing&&(!tourSync||!audio?.paused));
  const founderShot=mode==='tour'&&SHOTS[shotI].founder;
  const exposure=renderer.toneMappingExposure;
  if(founderShot&&FOUNDER_ART.render(camera.aspect,shotI,shotT,tourPaused||scrubbing)){}
  else if(STUDY.on){renderer.toneMappingExposure=.8;EXPANSION.room.environment=scene.environment;renderer.render(EXPANSION.room,camera);renderer.toneMappingExposure=exposure;}
  else renderer.render(scene,camera);
  if(mode==='tour'&&!tourPaused&&!scrubbing)FILM_FADE(TOUR0+tourT);
  if(qualityAuto&&mode!=='intro'&&!document.hidden&&t>8){perfSeconds+=dt;perfFrames++;if(perfSeconds>5){if(perfFrames/perfSeconds<24&&quality!=='eco'){applyQuality('eco');$('#qualityStatus').textContent='원활한 재생을 위해 화질 자동 조절';}qualityAuto=false;}}

}
function sim(dt,t){
  timeU.value=t;
  // water ripples
  waterNormal.offset.x=t*.012;waterNormal.offset.y=t*.007;
  // fountain
  for(let i=0;i<DROPS;i++){dropAge[i]+=dt;const j=i*3;
    if(dropAge[i]>=1.7||dropAge[i]<0&&dropAge[i]+dt>=0){const a=rnd()*Math.PI*2,c=i%3===0;dropAge[i]=0;
      dropPos[j]=0;dropPos[j+1]=c?5.6:3.6;dropPos[j+2]=0;const sp=c?.6:2.3+rnd()*.5;dropVel[j]=Math.cos(a)*sp;dropVel[j+1]=c?6+rnd()*1.2:2.4+rnd()*.6;dropVel[j+2]=Math.sin(a)*sp;}
    if(dropAge[i]<0){dropPos[j+1]=-50;continue;}
    dropVel[j+1]-=9.8*dt;dropPos[j]+=dropVel[j]*dt;dropPos[j+1]+=dropVel[j+1]*dt;dropPos[j+2]+=dropVel[j+2]*dt;if(dropPos[j+1]<.8)dropAge[i]=1.7;}
  dropGeo.attributes.position.needsUpdate=true;
  updPeople(dt,t);updFlakes(dt,t);
  birds.forEach(b=>{const d=b.userData;const a=t*d.sp+d.off*6;b.position.set(Math.cos(a)*d.rad,d.h+Math.sin(t*.5+d.ph)*4,-20+Math.sin(a)*d.rad*.7);b.rotation.y=-a;const f=Math.sin(t*9+d.ph)*.55;d.l.rotation.z=f;d.r.rotation.z=-f;});

  if(flag){const p=flag.geometry.attributes.position,b=flag.userData.base;for(let i=0;i<p.count;i++){const x=b[i*3];p.setZ(i,Math.sin(x*1.3-t*4.2)*.32*(x/6)+Math.sin(x*2.1-t*6.3+b[i*3+1])*.08*(x/6));}p.needsUpdate=true;flag.geometry.computeVertexNormals();}
}
if(!FILM) requestAnimationFrame(frame);

TOURAPI.finish=()=>{if(mode!=='tour')return;tourT=TOUR_LEN;evalShot(SHOTS[SHOTS.length-1],1);camera.position.copy(camPos);camera.lookAt(camTgt);startFree(true);showFinale();};
TOURAPI.seek=t=>{if(mode!=='tour'){startTour(true);}tourT=Math.max(0,Math.min(TOUR_LEN-.01,t-TOUR0));};
TOURAPI.pos=()=>mode==='tour'?TOUR0+tourT:null;
TOURAPI.music=on=>{if(mode!=='tour')return;if(on&&audio){audio.currentTime=TOUR0+tourT;tourSync=true;}else {tourSync=false;tourPaused=false;$('#filmPause').textContent='투어 일시정지';$('#filmPause').setAttribute('aria-pressed','false');}};
if(audio){audio.addEventListener('play',()=>{if(mode==='tour'&&tourSync){tourPaused=false;$('#filmPause').textContent='투어 일시정지';$('#filmPause').setAttribute('aria-pressed','false');}});audio.addEventListener('pause',()=>{if(mode==='tour'&&tourSync&&!musicOff){tourPaused=true;$('#filmPause').textContent='투어 계속 보기';$('#filmPause').setAttribute('aria-pressed','true');}});}
window.McKayLens={
 frame(p){
  if(!p||!Object.hasOwn(HALLS,p.place)||!Array.isArray(p.position)||!Array.isArray(p.target)||p.position.length!==3||p.target.length!==3||![...p.position,...p.target].every(Number.isFinite))throw new Error('Invalid viewpoint');
  closeSheets();startFree();fly=null;document.body.classList.remove('flying');closeDrawer();controls.enabled=true;controls.autoRotate=false;
  if(p.place==='study'){interiorFree=true;STUDY.on=true;document.body.classList.add('inside-study');$('#leaveStudy').hidden=false;controls.minDistance=.7;controls.maxDistance=6;controls.maxPolarAngle=1.7;controls.enablePan=false;}
  camera.position.set(...p.position);controls.target.set(...p.target);camera.fov=Math.max(30,Math.min(65,p.fov||46));camera.updateProjectionMatrix();controls.update();
  musicOff=true;if(audio)audio.pause();updOff();window.McKayJourney?.arrive(p.place);
 },
 capture(){
  const ratio=renderer.getPixelRatio(),size=renderer.getSize(new T.Vector2());
  try{renderer.setPixelRatio(Math.min(2,2048/Math.max(size.x,size.y)));renderStage(0,0);const out=document.createElement('canvas');out.width=renderer.domElement.width;out.height=renderer.domElement.height;out.getContext('2d').drawImage(renderer.domElement,0,0);return out;}
  finally{renderer.setPixelRatio(ratio);renderStage(0,0);}
 }
};
window.__campus={showFinale,scene,camera,renderer,controls,STUDY,SHOTS,HALLS,VIEWS,EXPANSION,LANDSCAPE,SURROUNDINGS,groundH,viewSurroundings,evalShot,camPos,camTgt,cutTo,clearTrees,setTOD,setSeason,selectTime:k=>{userTOD=true;setTOD(k)},startFree,startTour,visit,renderStage,frame,applyQuality,get mode(){return mode;}};
}

/* =============== intro =============== */
if(FILM){document.body.classList.add('film');}
const intro=$('#intro'),stage=$('#stage');
const dc=$('#dust'),dg=dc.getContext('2d');let dust=[];let dustOn=!reduce;
function dsize(){dc.width=innerWidth*Math.min(2,devicePixelRatio||1);dc.height=innerHeight*Math.min(2,devicePixelRatio||1);}
dsize();addEventListener('resize',dsize);
for(let i=0;i<(mobile?70:140);i++)dust.push({x:Math.random(),y:Math.random(),r:.4+Math.random()*1.6,s:.004+Math.random()*.012,p:Math.random()*6});
if(FILM)dustOn=false;
(function dl(t){if(!dustOn)return;const W=dc.width,H=dc.height;dg.clearRect(0,0,W,H);
  for(const d of dust){d.y-=d.s*.016;if(d.y<-.02)d.y=1.02;const a=.25+.55*(.5+.5*Math.sin(t*.002+d.p));dg.fillStyle=`rgba(236,213,147,${a.toFixed(3)})`;dg.beginPath();dg.arc(d.x*W+Math.sin(t*.0004+d.p)*12,d.y*H,d.r*(W/innerWidth),0,7);dg.fill();}
  requestAnimationFrame(dl);})(0);
let introTimers=[];
function finishIntro(){
  introTimers.forEach(clearTimeout);introTimers=[];
  $('#flash').classList.add('on');
  setTimeout(()=>{intro.classList.add('gone');dustOn=false;if(FILM)startTour(true);else showFeature(!musicOff,audio?.currentTime||0);},380);
  setTimeout(()=>{intro.hidden=true;},1600);
}
function enter(withSound){
  intro.classList.remove('rest');intro.classList.add('playing');
  const big=$('#bigCrest');big.classList.remove('play');void big.offsetWidth;big.classList.add('play');
  if(withSound&&audio){musicOff=false;audio.currentTime=0;play();}else{musicOff=true;}updOff();
  const T0=reduce?3.2:9.15;
  introTimers.push(setTimeout(()=>stage.classList.add('out'),T0*1000));
  introTimers.push(setTimeout(finishIntro,(T0+1.0)*1000));
}
$('#enter').onclick=()=>enter(true);
$('#enterMute').onclick=()=>enter(false);
$('#skip').onclick=()=>{  stage.classList.add('out'); finishIntro(); };
function showFeature(withMusic=true,at=0,auto=true){
 closeSheets();closeDrawer();
 if(mode==='tour')startFree(false);
 window.McKayFeature.open({muted:!withMusic,at,auto});
}
if(!FILM){
 startTour=()=>showFeature(true);
 TOURAPI.seek=()=>{};
 const launchMovie=withSound=>{
  introTimers.forEach(clearTimeout);introTimers=[];
  intro.hidden=true;intro.classList.add('gone');dustOn=false;
  startFree(false);showFeature(withSound);
 };
 $('#enter').onclick=()=>launchMovie(true);
 $('#enterMute').onclick=()=>launchMovie(false);
 $('#skip').onclick=()=>launchMovie(true);
}
window.McKayFilmClock=()=>({time:mode==='tour'?(TOURAPI.pos?.()??songTime()):songTime(),playing:mode==='tour'&&$('#filmPause')?.getAttribute('aria-pressed')!=='true'&&(musicOff||!audio?.paused)});
window.McKayVisit={
 get halls(){return HALLS},
 get audio(){return audio},
 music(on){setMusic(on)},
 tour(withMusic=true,at=0,auto=true){showFeature(withMusic,at,auto)},
 details:k=>{if(Object.hasOwn(HALLS,k)){closeSheets();openDrawer(k)}},
 hide:()=>{closeDrawer();closeSheets()},
 stop:()=>{if(audio)audio.pause();musicOff=true;updOff();startFree(false);closeDrawer();closeSheets()},
 direction(k){if(!Object.hasOwn(HALLS,k))return;
    closeSheets();closeDrawer();
    if(!renderer){startFree();$('#nogl')?.classList.remove('landscape-preview');window.McKayJourney.arrive(k)}
    else visit(k,true);
 },
 get mode(){return mode}
};
window.McKayNavigation={visit:k=>{if(!Object.hasOwn(HALLS,k))return;closeSheets();visit(k);}};
const exteriorSelect=document.createElement('select');exteriorSelect.id='surroundingsSelect';exteriorSelect.setAttribute('aria-label','학교 주변 풍경');exteriorSelect.innerHTML='<option value="">학교 주변 풍경</option>'+Object.entries(window.McKaySurroundings.views).map(([key,v])=>'<option value="'+key+'">'+v.title+'</option>').join('');exteriorSelect.onchange=e=>viewSurroundings(e.target.value);$('#sceneTools').append(exteriorSelect);
const entryParams=new URLSearchParams(location.search),entryPlace=entryParams.get('visit'),entryView=entryParams.get('view');
if(!FILM && (entryView!=='intro'||!renderer)){
  introTimers.forEach(clearTimeout);introTimers=[];musicOff=true;if(audio)audio.pause();updOff();intro.hidden=true;intro.classList.add('gone');dustOn=false;startFree();
  if(entryPlace&&Object.hasOwn(HALLS,entryPlace))visit(entryPlace);
  else if(entryView==='anthem')openSheet('anthemV');
  else if(entryView==='guide')openSheet('guideV');
  else if(entryView==='people'&&renderer)window.McKayPeopleView();
  else if(Object.hasOwn(window.McKaySurroundings.views,entryView))viewSurroundings(entryView);
}else $('#enter').focus();
const entryTime=entryParams.get('time');if(renderer&&['0','1','2'].includes(entryTime))$('.seg [data-tod="'+entryTime+'"]').click();

/* player ticker */
(function tick(){
  if(audio){const t=songTime(),d=songDur();if(!scrubbing)paintBar(t);$('#plSub').textContent=(musicOff?'꺼짐':SECS[secAt(t)][0])+' · '+fmt(t)+' / '+fmt(d);$('#plSeek').setAttribute('aria-valuenow',String(t|0));if(!$('#anthemV').hidden)updLyrics(t);}
  setTimeout(tick,120);
})();
if(audio){audio.addEventListener('play',setPP);audio.addEventListener('pause',setPP);}
})();
