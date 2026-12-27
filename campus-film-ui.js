(function(){
'use strict';
const F=window.McKayFilm,panel=document.querySelector('#sceneTools');if(!F||!panel)return;
const shots=F.shots(),acts=[{t:0,n:'01',title:'배움의 문을 열다'},{t:84.1,n:'02',title:'배움과 생활을 잇다'},{t:139.5,n:'03',title:'한 사람의 배움에 머물다'},{t:167,n:'04',title:'함께 더 멀리'}];
const bar=document.createElement('div');bar.id='filmChapter';bar.setAttribute('aria-hidden','true');bar.innerHTML='<span class="film-act"></span><small></small><div><i></i></div>';document.body.append(bar);
const titles=document.createElement('button');titles.type='button';titles.id='filmTitles';titles.textContent='장면 자막';titles.setAttribute('aria-pressed','true');panel.append(titles);
titles.onclick=()=>{const off=document.body.classList.toggle('hide-film-titles');titles.setAttribute('aria-pressed',String(!off));};
const focus=document.createElement('button');focus.id='filmFocus';focus.type='button';focus.textContent='몰입 화면';focus.setAttribute('aria-pressed','false');panel.append(focus);
const resume=document.createElement('button');resume.id='filmResume';resume.type='button';resume.textContent='▶ 영상 계속 보기';resume.hidden=true;resume.onclick=()=>document.querySelector('#filmPause')?.click();document.body.append(resume);
const exit=document.createElement('button');exit.id='filmFocusExit';exit.type='button';exit.textContent='조작 버튼 보기';document.body.append(exit);
function immersive(on){document.body.classList.toggle('film-focus',on);focus.setAttribute('aria-pressed',String(on));(on?exit:focus).focus();}
focus.onclick=()=>immersive(true);exit.onclick=()=>immersive(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('film-focus')&&!document.querySelector('dialog[open]')){e.preventDefault();immersive(false);}});
setInterval(()=>{if(!document.body.classList.contains('cine')){resume.hidden=true;return;}const clock=window.McKayFilmClock?.();resume.hidden=clock?.playing!==false||!!document.querySelector('#filmEnd');const time=clock?.time??Number(document.querySelector('#plSeek').getAttribute('aria-valuenow')),frame=F.at(time);let act=acts[0];for(const a of acts)if(time>=a.t)act=a;bar.querySelector('.film-act').textContent=act.n+' / '+act.title;bar.querySelector('small').textContent=String(frame.i+1).padStart(2,'0')+' / '+String(shots.length);bar.querySelector('i').style.width=(frame.u*100).toFixed(2)+'%';},100);
function closeEnd(){const d=document.querySelector('#filmEnd');if(d){d.close();d.remove();}}
function showEnd({replay,explore}){if(document.querySelector('#filmEnd'))return;const d=document.createElement('dialog');d.id='filmEnd';d.className='film-ending';d.setAttribute('aria-labelledby','filmEndTitle');d.innerHTML='<div class="ending-art"></div><div class="ending-copy"><p class="ending-overline">LUX IN QUAERENDO</p><div class="ending-rule"></div><h2 id="filmEndTitle">한 사람의 배움에서<br>더 넓은 세계로.</h2><p class="ending-name">McKay University</p><p class="ending-note">질문은 계속됩니다.<br>이제 당신의 속도로 캠퍼스를 걸어 보세요.</p><div class="ending-actions"><button id="filmExplore" type="button">캠퍼스 둘러보기 ↗</button><button id="filmReplay" type="button">처음부터 다시 보기 ↺</button></div></div>';document.body.append(d);d.querySelector('#filmExplore').onclick=()=>{closeEnd();explore();};d.querySelector('#filmReplay').onclick=()=>{closeEnd();replay();};d.addEventListener('cancel',e=>{e.preventDefault();closeEnd();explore();});d.showModal();}
window.McKayFilmUI={showEnd,closeEnd};
})();
