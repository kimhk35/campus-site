import {renderJournal} from './campus-journal.js';
import {PRODUCTS} from './goods-data.js';
import {entries} from './campus-catalog.js';
import './campus-search.js?v=20261029-folio';
const J=window.McKayJourney,D=window.McKayDiscovery,$=s=>document.querySelector(s);
const groupNames={space:'공간',goods:'굿즈',mission:'미션',world:'Universe',photo:'촬영'};
function node(tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;}
function read(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(_){return {};}}
function empty(target,text,url,label){const box=node('div',text,'folio-empty');const a=node('a',label);a.href=url;box.append(a);target.append(box);}
function render(){
 const data=J.read(),stored=read('mckay-campus-goods-v1'),goods=PRODUCTS.filter(p=>stored[p.id]),finder=read('mckay-campus-finder-v1'),saved=entries.filter(e=>Array.isArray(finder.saved)&&finder.saved.includes(e.id));
 const notes=J.places.filter(p=>data.notes[p.id]?.trim()),visited=J.places.filter(p=>data.visits[p.id]),complete=D.missions.filter(m=>D.progress(m.id,data).complete);
 $('#folioVisits').textContent=visited.length;$('#folioBadges').textContent=complete.length;$('#folioNotes').textContent=notes.length;$('#folioGoods').textContent=goods.length;
 const active=D.byId[D.active()],mission=active&&!D.progress(active.id,data).complete?active:D.missions.filter(m=>!D.progress(m.id,data).complete).sort((a,b)=>D.progress(b.id,data).total-D.progress(a.id,data).total)[0]||D.missions[0],progress=D.progress(mission.id,data);
 $('#nextHeading').textContent=complete.length===5?'다섯 장을 모두 완성했어요.':active===mission?'이어 쓰는 '+mission.name+'.':'다음 장은 '+mission.name+'.';
 $('#nextCopy').textContent=complete.length===5?'남겨 둔 질문을 다시 읽거나 새로운 시선으로 캠퍼스를 걸어 보세요.':mission.line+' '+(progress.next?'아직 도장을 남기지 않은 공간에서 이어가세요.':'세 공간의 도장을 모았습니다. 질문 한 문장으로 배지를 완성하세요.');
 $('#nextLink').href=progress.next?D.link(mission.id,progress.next):'/discovery.html?mission='+mission.id;$('#nextLink').textContent=progress.next?J.byId[progress.next].name+'에서 이어가기 ↗':'미션 기록 펼치기 ↗';
 $('#nextStops').replaceChildren();for(const [i,id]of mission.stops.entries()){const a=node('a');a.href=D.link(mission.id,id);a.append(node('span',String(i+1).padStart(2,'0')),node('strong',J.byId[id].name),node('b',data.visits[id]?'✓ 방문 완료':'발견하러 ↗'));$('#nextStops').append(a);}
 $('#folioChapters').replaceChildren();for(const m of D.missions){const p=D.progress(m.id,data),a=node('a',undefined,'folio-chapter'+(p.complete?' done':''));a.href='/discovery.html?mission='+m.id;const seal=node('div');seal.innerHTML=D.badge(m);const meter=node('progress');meter.max=4;meter.value=p.total;meter.setAttribute('aria-label',m.name+' 완료 항목');a.append(seal,node('strong',m.name),node('small',p.complete?'배지 완성 ✓':p.total+' / 4 항목 완료'),meter);$('#folioChapters').append(a);}
 $('#folioPlaces').replaceChildren();for(const p of J.places){const date=data.visits[p.id],a=node('a',undefined,'folio-place'+(date?' visited':''));a.href=J.link(p.id);a.append(node('span',date?'✓':p.number),node('strong',p.name),node('small',date?new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(date)):'아직 남기지 않은 도장'));$('#folioPlaces').append(a);}
 $('#folioShelf').replaceChildren();if(!goods.length)empty($('#folioShelf'),'마음에 드는 굿즈의 하트를 눌러 나만의 책장을 채워 보세요.','/goods.html#collection','첫 번째 굿즈 고르기 ↗');for(const p of goods){const a=node('a',undefined,'folio-product'),img=node('img');a.href='/goods.html#item-'+p.id;img.src='/'+p.image;img.alt=p.name+' 2D 일러스트';img.width=1254;img.height=1254;img.loading='lazy';a.append(img,node('strong',p.name),node('small','보관한 디자인 열기 ↗'));$('#folioShelf').append(a);}
 $('#folioFavorites').replaceChildren();if(!saved.length)empty($('#folioFavorites'),'통합 검색의 별표로 좋아하는 공간과 장면을 모아 보세요.','/explore.html','공간부터 만나기 ↗');for(const e of saved){const a=node('a',undefined,'folio-favorite');a.href=e.url;if(e.external){a.target='_blank';a.rel='noopener noreferrer';}let visual;if(e.img){visual=node('img');visual.src=e.img;visual.alt='';visual.loading='lazy';visual.width=64;visual.height=64;}else visual=node('span',e.external?'↗':'◎');const copy=node('div');copy.append(node('strong',e.name),node('small',groupNames[e.group]+(e.external?' / 새 탭':'')));a.append(visual,copy);$('#folioFavorites').append(a);}
 renderJournal();
}
$('#folioFind').onclick=()=>document.querySelector('.campus-find-launch')?.click();
addEventListener('storage',render);addEventListener('campus-passport-change',render);addEventListener('campus-finder-change',render);addEventListener('pageshow',render);render();
