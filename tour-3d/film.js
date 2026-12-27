/* Shared film edit: one timeline for WebGL and the illustrated player. */
(function(){
'use strict';
const START=0;let END=217.56;
const EDIT=[
 {
  "t": 0,
  "a": [
   -405,
   235,
   430
  ],
  "b": [
   -260,
   185,
   350
  ],
  "ta": [
   0,
   18,
   -105
  ],
  "tb": [
   0,
   20,
   -130
  ],
  "e": "LUX IN QUAERENDO",
  "k": "McKay University",
  "sc": true,
  "s": "빛을 따라 걷는 길",
  "poster": "assets/surroundings-20261102/overview.webp"
 },
 {
  "t": 23,
  "media": "campusGate",
  "a": [
   0,
   5.2,
   222
  ],
  "b": [
   0,
   6.5,
   150
  ],
  "ta": [
   0,
   10,
   100
  ],
  "tb": [
   0,
   14,
   60
  ],
  "e": "McKAY GATE",
  "k": "맥케이 게이트",
  "s": "시계탑을 향해 난 첫 번째 길"
 },
 {
  "t": 33,
  "a": [
   7,
   3,
   112
  ],
  "b": [
   0,
   32,
   48
  ],
  "ta": [
   0,
   12,
   20
  ],
  "tb": [
   0,
   48,
   -72
  ],
  "e": "FOUNDERS HALL",
  "k": "파운더스 홀",
  "s": "시계탑 아래 여섯 기둥이 맞아 주는 곳",
  "h": "main"
 },
 {
  "t": 45.5,
  "media": "campusPlaza",
  "a": [
   18,
   3.1,
   46
  ],
  "b": [
   8,
   6.2,
   57
  ],
  "ta": [
   0,
   2,
   20
  ],
  "tb": [
   0,
   9,
   -66
  ],
  "e": "LUMEN PLAZA",
  "k": "루멘 광장",
  "s": "분수 너머로 보이는 파운더스 홀"
 },
 {
  "t": 56.5,
  "o": {
   "c": [
    -86,
    10,
    -8
   ],
   "r": 64,
   "h": 20,
   "a0": 0.05,
   "a1": 1.35
  },
  "e": "EULER HALL",
  "k": "오일러 홀",
  "s": "조건을 바꿔 가며 새로운 규칙을 찾는 실험실",
  "h": "explore"
 },
 {
  "t": 66.5,
  "o": {
   "c": [
    88,
    9,
    -8
   ],
   "r": 62,
   "h": 16,
   "a0": 1.65,
   "a1": 2.95
  },
  "e": "NOETHER HALL",
  "k": "뇌터 홀",
  "s": "한 가지 아이디어가 수업으로 태어나는 곳",
  "h": "design"
 },
 {
  "t": 76,
  "a": [
   -185,
   58,
   -202
  ],
  "b": [
   -150,
   36,
   -220
  ],
  "ta": [
   -99,
   8,
   -263
  ],
  "tb": [
   -104,
   6,
   -264
  ],
  "e": "TURING HALL",
  "k": "튜링 홀",
  "s": "교실에서 시작한 질문을 함께 푸는 연구실",
  "h": "research"
 },
 {
  "t": 80.2,
  "a": [
   -113,
   3.2,
   -226
  ],
  "b": [
   -102,
   3.4,
   -232
  ],
  "ta": [
   -104,
   1.4,
   -239
  ],
  "tb": [
   -99,
   2,
   -250
  ],
  "e": "CRYSTAL WALK",
  "k": "크리스털 워크",
  "s": "튜링 홀에서 서재로 이어지는 유리 회랑",
  "h": "research"
 },
 {
  "t": 84.1,
  "h": "student",
  "poster": "assets/district-20261102/student.webp",
  "a": [
   40,
   18,
   -301
  ],
  "b": [
   18,
   12,
   -316
  ],
  "ta": [
   0,
   7,
   -351
  ],
  "tb": [
   0,
   5,
   -343
  ],
  "e": "AGORA HALL",
  "k": "아고라 홀",
  "s": "학생들의 모임과 공연으로 활기찬 오후"
 },
 {
  "t": 90.7,
  "h": "library",
  "poster": "assets/district-20261102/library.webp",
  "a": [
   137,
   27,
   -303
  ],
  "b": [
   122,
   20,
   -316
  ],
  "ta": [
   99,
   10,
   -353
  ],
  "tb": [
   99,
   9,
   -348
  ],
  "e": "HYPATIA HALL",
  "k": "히파티아 홀",
  "s": "돔 아래 펼쳐진 서가와 창가의 열람석"
 },
 {
  "t": 95.4,
  "h": "wellbeing",
  "poster": "assets/district-20261102/wellbeing.webp",
  "a": [
   221,
   19,
   -305
  ],
  "b": [
   211,
   15,
   -319
  ],
  "ta": [
   187,
   5,
   -350
  ],
  "tb": [
   187,
   5,
   -345
  ],
  "e": "HAVEN HALL",
  "k": "헤이븐 홀",
  "s": "도움이 필요할 때 문을 두드리는 곳"
 },
 {
  "t": 99.8,
  "h": "residence",
  "poster": "assets/district-20261102/residence.webp",
  "a": [
   -224,
   26,
   -303
  ],
  "b": [
   -210,
   20,
   -318
  ],
  "ta": [
   -188,
   10,
   -351
  ],
  "tb": [
   -188,
   8,
   -346
  ],
  "e": "LINDEN HALL",
  "k": "린든 홀",
  "s": "하루의 끝에 돌아오는 기숙사"
 },
 {
  "t": 105.1,
  "a": [
   -35,
   22,
   -214
  ],
  "b": [
   23,
   17,
   -225
  ],
  "ta": [
   0,
   5,
   -261
  ],
  "tb": [
   0,
   4,
   -260
  ],
  "e": "GARDEN OF KNOWLEDGE",
  "k": "학문의 정원",
  "s": "황금 궤도를 따라 거니는 산책길",
  "h": "garden"
 },
 {
  "t": 110,
  "a": [
   63,
   22,
   -228
  ],
  "b": [
   122,
   24,
   -227
  ],
  "ta": [
   100,
   8,
   -261
  ],
  "tb": [
   100,
   9,
   -261
  ],
  "e": "BOTANICA CONSERVATORY",
  "k": "보타니카 온실",
  "s": "유리 지붕 아래에서 자라는 작은 숲",
  "h": "botanica"
 },
 {
  "t": 118.5,
  "h": "mathesis",
  "poster": "assets/district-20261102/mathesis.webp",
  "a": [
   -142,
   34,
   -297
  ],
  "b": [
   -119,
   23,
   -315
  ],
  "ta": [
   -96,
   12,
   -353
  ],
  "tb": [
   -96,
   11,
   -350
  ],
  "e": "MATHESIS HALL",
  "k": "마테시스 홀",
  "s": "수학의 역사를 따라 걷는 전시실"
 },
 {
  "t": 128.8,
  "a": [
   -196,
   7,
   176
  ],
  "b": [
   -160,
   13,
   150
  ],
  "ta": [
   -90,
   9,
   98
  ],
  "tb": [
   -88,
   12,
   92
  ],
  "e": "PASCAL HALL",
  "k": "파스칼 홀",
  "s": "생각을 가다듬고 근거를 살피는 곳",
  "h": "reflect"
 },
 {
  "t": 133.6,
  "o": {
   "c": [
    -85,
    10,
    -160
   ],
   "r": 58,
   "h": 18,
   "a0": 0.55,
   "a1": 1.45
  },
  "e": "ESCHER HALL",
  "k": "에셔 홀",
  "s": "곡선과 대칭을 조각으로 만나는 갤러리"
 },
 {
  "t": 139.5,
  "a": [
   -152,
   13,
   -226
  ],
  "b": [
   -132,
   8,
   -245
  ],
  "ta": [
   -130,
   8,
   -264
  ],
  "tb": [
   -130,
   5,
   -253
  ],
  "e": "THE STUDY",
  "k": "연구자의 서재",
  "s": "오래된 책과 필기 노트가 놓인 책상"
 },
 {
  "t": 147.5,
  "in": 1,
  "founder": "scholar",
  "tr": "dissolve",
  "a": [
   3.5,
   2.1,
   3
  ],
  "b": [
   2.4,
   1.8,
   2.1
  ],
  "ta": [
   -1.2,
   1.8,
   -1.7
  ],
  "tb": [
   -1.2,
   1.5,
   -1.9
  ],
  "e": "THE READING LAMP",
  "k": "창가의 불빛",
  "s": "연구가 시작되는 저녁"
 },
 {
  "t": 154.5,
  "in": 1,
  "founder": "portrait",
  "tr": "match",
  "a": [
   1.1,
   1.9,
   0.3
  ],
  "b": [
   0.6,
   1.6,
   -0.4
  ],
  "ta": [
   -0.5,
   0.99,
   -1.6
  ],
  "tb": [
   -0.4,
   0.99,
   -1.6
  ],
  "e": "A QUESTION ON PAPER",
  "k": "한 페이지의 질문",
  "s": "노트 위에 남은 동심원"
 },
 {
  "t": 160.5,
  "in": 1,
  "founder": "contemplation",
  "tr": "match",
  "a": [
   -1,
   1.8,
   2.6
  ],
  "b": [
   -0.3,
   1.8,
   2.4
  ],
  "ta": [
   4.8,
   2.3,
   -1
  ],
  "tb": [
   4.8,
   2.3,
   -1
  ],
  "e": "BACK AT THE DESK",
  "k": "다시 책상 앞에서",
  "s": "한 사람의 배움을 이해하기 위한 시간"
 },
 {
  "t": 167,
  "a": [
   -235,
   78,
   -274
  ],
  "b": [
   150,
   95,
   -245
  ],
  "ta": [
   -50,
   8,
   -350
  ],
  "tb": [
   25,
   8,
   -352
  ],
  "poster": "assets/district-20261102/overview.webp",
  "e": "THE GOLDEN HOUR",
  "k": "해 질 녘 캠퍼스",
  "s": "교정에 길게 드리운 나무 그림자"
 },
 {
  "t": 176.4,
  "media": "campusCommons",
  "a": [
   153,
   3.5,
   -221
  ],
  "b": [
   175,
   4.5,
   -222
  ],
  "ta": [
   171,
   1.8,
   -234
  ],
  "tb": [
   179,
   2.5,
   -236
  ],
  "e": "CEDAR HALL",
  "k": "시더 홀",
  "s": "하루를 정리하는 라운지",
  "h": "commons"
 },
 {
  "t": 181.1,
  "media": "campusLearning",
  "a": [
   34,
   3.5,
   128
  ],
  "b": [
   40,
   9,
   66
  ],
  "ta": [
   64,
   8,
   104
  ],
  "tb": [
   70,
   9,
   86
  ],
  "e": "GAUSS HALL",
  "k": "가우스 홀",
  "s": "저마다의 속도로 배우는 강의실",
  "h": "learn"
 },
 {
  "t": 190,
  "tr": "warm",
  "a": [
   -230,
   130,
   -160
  ],
  "b": [
   -160,
   180,
   70
  ],
  "ta": [
   0,
   18,
   -180
  ],
  "tb": [
   0,
   10,
   -130
  ],
  "e": "BEYOND THE TOWER",
  "k": "시계탑 너머",
  "s": "하늘에서 내려다본 저녁의 교정",
  "poster": "assets/surroundings-20261102/overview.webp"
 },
 {
  "t": 196.6,
  "tr": "warm",
  "a": [
   -160,
   180,
   70
  ],
  "b": [
   90,
   245,
   240
  ],
  "ta": [
   0,
   10,
   -130
  ],
  "tb": [
   0,
   8,
   -135
  ],
  "e": "LUX IN QUAERENDO",
  "k": "탐구 속의 빛",
  "s": "다시 파운더스 홀 앞에서",
  "poster": "assets/surroundings-20261102/overview.webp"
 },
 {
  "t": 209,
  "a": [
   90,
   245,
   240
  ],
  "b": [
   125,
   260,
   275
  ],
  "ta": [
   0,
   8,
   -135
  ],
  "tb": [
   0,
   8,
   -135
  ],
  "e": "LUX IN QUAERENDO",
  "k": "McKay University",
  "sc": true,
  "s": "빛을 따라 걷는 길",
  "outro": true,
  "poster": "assets/surroundings-20261102/overview.webp"
 }
];

// Locations in metres. The rig travels continuously through adjacent takes.
const lenses={
 0:{a:[-238,135,317],b:[-78,72,212],ta:[-8,21,-101],tb:[0,23,-64],arc:16,lift:2,lens:36,end:34},
 23:{a:[-4,4.1,214],b:[-2,5.4,165],ta:[0,10,115],tb:[0,12,68],arc:1.2,lift:.65,lens:40,end:39},
 33:{a:[-13,16,79],b:[-4.8,51,29],ta:[0,32,-72],tb:[0,51,-72],arc:-5,lift:1.8,lens:42,end:35},
 45.5:{a:[12,2.4,44],b:[4,4.1,42],ta:[0,4.8,20],tb:[0,9,13],arc:1.3,lift:.37,lens:44,end:41},
 56.5:{a0:.42,a1:1.06,lens:40,end:38},
 66.5:{a0:1.96,a1:2.65,lens:39,end:39},
 76:{a:[-170,47,-194],b:[-156,40,-203],ta:[-104,9,-262],tb:[-103,9,-262],arc:1.1,lens:40},
 80.2:{a:[-111,2.3,-225],b:[-104,2.5,-228],ta:[-105,2.1,-238],tb:[-105,2.1,-238],lens:43},
 84.1:{a:[39,15,-295],b:[25,13,-304],ta:[0,9,-351],tb:[0,9,-351],arc:1.5,lens:41},
 90.7:{a:[136,19,-298],b:[126,16,-305],ta:[99,10,-353],tb:[99,10,-353],arc:-1.3,lens:39},
 95.4:{arc:1.3,lens:40},99.8:{arc:1.9,lens:40},
 105.1:{a:[-23,15,-213],b:[-4,12,-215],ta:[0,5,-261],tb:[0,4,-261],arc:1.3,lens:40},
 110:{a:[76,14,-216],b:[108,13,-213],ta:[100,8,-261],tb:[100,8,-261],arc:1.1,lens:41},
 118.5:{a:[-146,24,-296],b:[-111,15,-303],ta:[-96,11,-353],tb:[-96,11,-353],arc:-3,lift:1.2,lens:41,end:39},
 128.8:{a:[-160,12,160],b:[-147,13,148],ta:[-90,8,98],tb:[-90,9,98],lens:37},
 133.6:{a0:.78,a1:1.19,lens:39},
 139.5:{a:[-149,9,-227],b:[-139,6,-240],ta:[-130,7,-264],tb:[-130,6,-264],arc:1.5,lens:38},
 147.5:{lens:46},154.5:{lens:43},160.5:{lens:44},
 167:{a:[-125,65,-196],b:[-38,49,-209],ta:[-33,9,-347],tb:[-4,8,-350],arc:-3,lift:2.8,lens:39},
 176.4:{a:[156,3.6,-218],b:[164,3.1,-220],ta:[171,3.6,-234],tb:[171,3.6,-234],lens:45},
 181.1:{a:[23,5.6,146],b:[34,10,139],ta:[64,8,104],tb:[65,8,104],arc:1.3,lens:43,end:40},
 190:{a:[-151,78,113],b:[-123,92,135],ta:[0,20,-95],tb:[0,19,-100],lens:37,end:37},
 196.6:{a:[-123,92,135],b:[-62,114,179],ta:[0,19,-100],tb:[0,16,-109],lens:37,end:37},
 209:{a:[-62,114,179],b:[-36,124,198],ta:[0,16,-109],tb:[0,15,-115],lens:37,end:37}
};
for(const shot of EDIT){
 const rig={...lenses[shot.t]};
 if(shot.o){shot.o={...shot.o,a0:rig.a0,a1:rig.a1};delete rig.a0;delete rig.a1}
 Object.assign(shot,rig);
}
// Opening and closing drone passes use Hermite interpolation through the edits.
function flyThrough(shots,index,u,eye,subject){
 const here=shots[index];
 if(here.t<190)return;
 const first=shots.findIndex(s=>s.t===190);
 for(const [from,to,target] of [['a','b',eye],['ta','tb',subject]]){
   const prev=index>first?shots[index-1]:null,next=shots[index+1];
   const a=here[from],b=here[to],d=here.d;
   const m0=prev?b.clone().sub(prev[from]).multiplyScalar(d/(prev.d+d)):b.clone().sub(a);
   const m1=next?next[to].clone().sub(a).multiplyScalar(d/(next.d+d)):b.clone().sub(a).multiplyScalar(.16);
   target.copy(a).lerp(b,u*u*(3-2*u)).addScaledVector(m0,u*(1-u)*(1-u)).addScaledVector(m1,u*u*(u-1));
 }
}


function shots(V=(...p)=>p){return EDIT.map(s=>{const q={...s};for(const k of ['a','b','ta','tb'])if(s[k])q[k]=V(...s[k]);if(s.o)q.o={...s.o,c:V(...s.o.c)};return q;});}
function setDuration(seconds){if(!Number.isFinite(seconds)||seconds<210||seconds>600)return false;if(Math.abs(END-seconds)<.001)return true;END=seconds;window.dispatchEvent(new CustomEvent('mckay-film-duration'));return true;}
const list=shots();
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
const cameraEase=t=>{t=clamp(t);return t*.72+smooth(t)*.28;};
function at(time){let i=0;while(i<list.length-1&&time>=list[i+1].t)i++;const shot=list[i],duration=(list[i+1]?.t||END)-shot.t;return {i,shot,duration,u:clamp((time-shot.t)/duration),elapsed:Math.max(0,time-shot.t)};}
const FOUNDER_STILL='assets/founder-20261101-still/founder-scholar.webp';
function source(s){if(s.t===0)return 'tour-3d/clocktower.webp';if(s.outro)return 'tour-3d/twilight.webp';if(s.t===33)return 'tour-3d/quad.webp';
 if(s.t===45.5)return 'tour-3d/plaza.png';
 if(s.t===105.1)return 'assets/surroundings-20261102/park.webp';
 if(s.t===110)return 'tour-3d/hall-botanica.webp';
 if(s.t===80.2||s.t===76)return 'assets/campus-20261026/research-house.webp';
 if(s.t===56.5||s.t===66.5||s.t===128.8||s.t===133.6)return 'tour-3d/portraits/'+(s.h||'museum')+'.webp';if(s.poster)return s.poster;if(s.founder)return FOUNDER_STILL;if(s.media)return 'assets/film-stable-20261102/community-poster.webp';return 'assets/campus-20261026/'+(s.t>=139.5&&s.t<147.5?'study':s.h==='research'?'research-house':'campus')+'.webp';}
function motion(s,u,reduced=false){if(reduced||s.founder)return {zoom:1,x:0,y:0};const e=smooth(u);return {zoom:1.018+e*.012,x:0,y:0};}
function dip(time){const f=at(time),next=list[f.i+1];return Math.max(f.shot.tr==='dip'?1-smooth(f.elapsed/.22):0,next?.tr==='dip'?1-smooth((f.duration-f.elapsed)/.22):0);}
function fade(time){const f=at(time),next=list[f.i+1],previous=list[f.i-1];if(f.shot.t>=196.6)return f.shot.outro?smooth((time-END+1.3)/1.3):0;const enter=previous&&!(previous.founder&&f.shot.founder)?1-smooth(f.elapsed/.37):0;const exit=next&&next.t!==196.6&&!(next.founder&&f.shot.founder)?1-smooth((f.duration-f.elapsed)/.36):0;return Math.max(Math.max(enter,exit)*.56,dip(time));}
function preload(){return [...new Set([...list.map(source),list[0].poster])].map(src=>{const im=new Image();im.src=src;return [src,im];});}
function createIllustration(canvas,reduced){const ctx=canvas.getContext('2d'),images=new Map(preload()),media=window.McKayFilmMedia.create(reduced,true);
 function paint(s,u,alpha,time){const key=time<8?'approach':s.t===33?'colonnade':s.t===45.5?'jets':s.outro?'close':null;
 const im=media.frame(key?{media:key}:s,images.get(time>=8&&s.t===0?s.poster:source(s))||images.get(source(s))),iw=im?.videoWidth||im?.naturalWidth,ih=im?.videoHeight||im?.naturalHeight;if(!iw||!ih)return false;const W=canvas.width,H=canvas.height;const safe=(s.founder||im.videoWidth)&&W/H<1.15;const m=im.videoWidth?{zoom:1,x:0,y:0}:motion(s,u,reduced);const scale=(safe?W/iw:Math.max(W/iw,H/ih))*m.zoom;const w=iw*scale,h=ih*scale;ctx.globalAlpha=alpha;if(safe){ctx.save();ctx.beginPath();ctx.rect(0,H*.065,W,H*.57);ctx.clip();const focus=.5;ctx.drawImage(im,W*.5-w*focus+m.x*W,H*(s.founder?.35:.42)-h/2+m.y*H,w,h);ctx.restore();}else ctx.drawImage(im,(W-w)/2+m.x*W,(H-h)/2+m.y*H,w,h);return true;}
 return {stop:()=>media.stop(),render(time,still=false){media.sync(time,!still);const f=at(time);ctx.globalAlpha=1;ctx.fillStyle='#101b2a';ctx.fillRect(0,0,canvas.width,canvas.height);const previous=list[f.i-1];let first=f.i,last=f.i;while(first>0&&source(list[first-1])===source(f.shot))first--;while(last<list.length-1&&source(list[last+1])===source(f.shot))last++;const u=clamp((time-list[first].t)/((list[last+1]?.t||END)-list[first].t));paint(f.shot,u,1,time);ctx.globalAlpha=reduced||still?0:fade(time);ctx.fillStyle='#050d18';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.globalAlpha=1;const g=ctx.createLinearGradient(0,canvas.height*.48,0,canvas.height);g.addColorStop(0,'rgba(5,13,24,0)');g.addColorStop(1,'rgba(5,13,24,.55)');ctx.fillStyle=g;ctx.fillRect(0,0,canvas.width,canvas.height);return f;}};
}
window.McKayFilm={START,get END(){return END;},setDuration,flyThrough,shots,at,source,motion,fade,smooth,cameraEase,createIllustration};
})();
