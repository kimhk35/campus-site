export const worlds=[
 {id:'inquiry',name:'탐구의 세계',en:'DISCOVER',symbol:'π',color:'#8bbbd6',copy:'수학의 역사에서 직접 움직이는 실험으로'},
 {id:'design',name:'설계의 세계',en:'CREATE',symbol:'Δ',color:'#e6bc7a',copy:'교육학의 관점을 수업과 평가로'},
 {id:'research',name:'연구의 세계',en:'RESEARCH',symbol:'?',color:'#c7b4e9',copy:'질문을 세우고 근거를 연결하는 연구소'},
 {id:'life',name:'일상의 세계',en:'GROW',symbol:'✳',color:'#a8c9aa',copy:'학교의 하루와 삶의 리듬을 돌보는 정원'},
 {id:'campus',name:'연결의 광장',en:'CONNECT',symbol:'∞',color:'#ead5a6',copy:'모든 공간이 만나고 다시 출발하는 캠퍼스'}
];
export const universeSites=[
 {sub:'mathesis',name:'MATHESIS',world:'inquiry',desc:'수학자와 개념의 역사를 따라 생각이 탄생한 순간을 만납니다.',tag:'수학사 아틀라스'},
 {sub:'atelier',name:'Math Atelier',world:'inquiry',desc:'도형과 함수의 조건을 직접 바꾸며 수학의 관계를 발견합니다.',tag:'움직이는 수학 실험실'},
 {sub:'pedagogy',name:'McKay Pedagogy',world:'design',desc:'교육학의 관점으로 수업 사례를 살펴보고 수업안과 활동지를 만듭니다.',tag:'교수설계 작업실'},
 {sub:'sujak',name:'수작 SUJAK',world:'design',desc:'수학 그림을 그리고 수업과 평가에 필요한 자료를 구성합니다.',tag:'수학 그림 편집기'},
 {sub:'pdfgrader',name:'McKAY 채점실',world:'design',desc:'PDF 수행평가를 루브릭과 원문 근거에 연결해 검토합니다.',tag:'PDF Grader'},
 {sub:'method',name:'연구방법 길잡이',world:'research',desc:'연구 질문에 알맞은 방법을 찾고 설계와 분석의 흐름을 살펴봅니다.',tag:'연구 설계'},
 {sub:'sllm',name:'교사 공동연구 sLLM',world:'research',desc:'교실 실행연구와 교수학적 소형 언어 모델 비교 연구를 연결합니다.',tag:'교육 AI 공동연구'},
 {sub:'ideas',name:'McKay Ideas',world:'research',desc:'AI와 수학교육 칼럼의 주장과 근거 및 반론을 연결해 읽습니다.',tag:'생각의 지도'},
 {sub:'botanica',name:'BOTANICA',world:'life',desc:'식물을 키우고 교배하며 나만의 작은 식물 왕국을 가꿉니다.',tag:'식물 왕국 게임'},
 {sub:'deskmate',name:'Deskmate',world:'life',desc:'업무분장과 시간표부터 학사일정까지 학교 업무를 돕습니다.',tag:'학교 업무 도우미'},
 {sub:'finance',name:'McKay Finance',world:'life',desc:'수입과 고정비 및 가용금액을 살펴보며 일상의 재정을 관리합니다.',tag:'개인 재정 관리'},
 {sub:'campus',name:'McKay Campus',world:'campus',desc:'탐구와 설계 및 배움과 성찰을 공간으로 만나는 3D 캠퍼스입니다.',tag:'세계로 들어가는 입구'}
].map(site=>({...site,url:`https://${site.sub}.mathmckay.kr`}));
const external='target="_blank" rel="noopener noreferrer"';
const siteLink=(site,label=site.name)=>`<a href="${site.url}" ${external}>${label}<span aria-hidden="true">↗</span></a>`;

export function universeNetwork(){return `<section class="un-network" id="un-network" aria-labelledby="un-network-title" tabindex="-1">
 <header class="un-heading"><div><p class="un-eyebrow">ONE NEXUS / TWELVE DESTINATIONS</p><h2 id="un-network-title">하나의 질문에서<br>더 큰 세계로.</h2></div><p>mathmckay.kr에서 시작하는 McKay Universe.<br>연구와 교실과 일상을 잇는 12개의 공간을 만나세요.</p></header>
 <div class="un-map" aria-label="McKay Universe의 다섯 영역"><div class="un-center"><small>THE HEART OF OUR UNIVERSE</small><a href="https://mathmckay.kr/#/home">McKay <em>Nexus</em></a><span>질문이 모이고 배움이 이어지는 중심</span></div><div class="un-worlds">${worlds.map(w=>`<button type="button" data-un-world="${w.id}" aria-pressed="false" aria-controls="un-sites" style="--world:${w.color}"><span class="un-world-symbol" aria-hidden="true">${w.symbol}</span><small>${w.en}</small><strong>${w.name}</strong><span>${w.copy}</span><b>${universeSites.filter(s=>s.world===w.id).length}개 공간 →</b></button>`).join('')}</div></div>
 <div class="un-toolbar"><label for="un-search">어느 공간으로 떠나볼까요?<input id="un-search" type="search" placeholder="사이트 이름이나 주제로 검색" aria-controls="un-sites" autocomplete="off"></label><button type="button" data-un-reset>전체 공간 보기</button><p data-un-status role="status" aria-live="polite">12개의 공간</p></div>
 <div class="un-sites" id="un-sites">${universeSites.map((s,i)=>`<article data-un-site="${s.sub}" style="--world:${worlds.find(w=>w.id===s.world).color}"><div><span class="un-number">${String(i+1).padStart(2,'0')}</span><span class="un-tag">${s.tag}</span></div><h3>${s.name}</h3><p>${s.desc}</p><small>${s.sub}.mathmckay.kr</small>${siteLink(s,'공간 열기')}</article>`).join('')}</div><p class="un-empty" data-un-empty hidden>검색 결과가 없습니다. 다른 검색어를 입력하거나 전체 공간을 선택해 주세요.</p>
 <section class="un-paths" aria-labelledby="un-paths-title"><p class="un-eyebrow">FOLLOW YOUR QUESTION</p><h3 id="un-paths-title">하나의 활동을 여러 공간으로 이어 보세요</h3><div>${[
 ['수업을 준비하는 길','역사에서 질문을 찾고 수업을 설계한 뒤 자료와 평가로 이어갑니다.',['mathesis','pedagogy','sujak','pdfgrader']],
 ['연구를 발전시키는 길','문제의식을 읽고 연구방법을 정한 뒤 교육 AI 공동연구를 살펴봅니다.',['ideas','method','sllm']],
 ['하루를 가꾸는 길','학교 업무를 정리하고 생활을 돌보며 작은 정원에서 쉬어 갑니다.',['deskmate','finance','botanica']]
 ].map(([title,desc,ids])=>`<article><h4>${title}</h4><p>${desc}</p><ol>${ids.map(id=>`<li>${siteLink(universeSites.find(s=>s.sub===id))}</li>`).join('')}</ol></article>`).join('')}</div></section>
 <p class="un-note">각 공간은 새 탭에서 열립니다. 필요한 로그인은 해당 사이트에서 진행합니다.</p></section>`;}

export function campusPortraits(){return `<section class="un-portraits" aria-labelledby="un-portraits-title"><header><p class="un-eyebrow">CAMPUS / RESEARCH HOUSE / STUDY</p><h2 id="un-portraits-title">넓은 세계에서<br>깊은 한 가지 질문으로.</h2><p>함께 배우는 캠퍼스에서 삶과 연구가 이어지는 집으로.<br>그리고 생각이 깊어지는 한 사람의 서재로 들어갑니다.</p></header><figure class="un-panorama"><img src="/assets/campus-20261026/campus.webp" width="1672" height="941" loading="lazy" alt="노을 아래 시계탑을 중심으로 오일러 홀과 뇌터 홀 및 가우스 홀과 파스칼 홀이 이어지는 가상 캠퍼스"><figcaption><span>01 / THE CAMPUS</span><h3>함께 배우는 학문의 정원</h3><p>광장에서 만난 질문은 서로 다른 공간을 지나 새로운 배움으로 이어집니다.</p></figcaption></figure><div class="un-portrait-pair"><figure><img src="/assets/campus-20261026/research-house.webp" width="1672" height="941" loading="lazy" alt="유리 복도로 연결된 서재와 연구소가 정원을 사이에 두고 마주한 집"><figcaption><span>02 / THE RESEARCH HOUSE</span><h3>삶과 연구가 이어지는 집</h3><p>일상의 관찰이 연구의 출발점이 되고 연구의 발견이 다시 삶으로 돌아옵니다.</p></figcaption></figure><figure><img src="/assets/campus-20261026/study.webp" width="1536" height="1024" loading="lazy" alt="책과 수학교육 연구 자료가 놓인 책상과 연구 설계 보드가 있는 따뜻한 서재"><figcaption><span>03 / THE STUDY</span><h3>하나의 질문에 머무는 서재</h3><p>책을 읽고 자료를 분석하며 다음 수업과 연구의 가능성을 차분하게 다듬습니다.</p></figcaption></figure></div><p class="un-note">세 이미지는 McKay의 배움과 연구 세계를 표현한 가상 공간입니다.</p></section>`;}

export function universeInvitation(){return `<section class="un-invitation"><img src="/assets/campus-20261026/campus.webp" width="1672" height="941" loading="lazy" alt="황금빛 노을이 물든 McKay 가상 캠퍼스"><div><p class="un-eyebrow">EXPAND YOUR McKAY UNIVERSE</p><h2>12개의 공간.<br>끝없이 이어지는 배움.</h2><p>수학 탐구에서 수업 설계로.<br>연구실에서 학교와 일상으로.</p><nav><a href="/#/universe" data-library-link>Universe 탐험하기 →</a><a href="/#/campus-guide" data-library-link>세 장면으로 만나는 캠퍼스 →</a></nav></div></section>`;}

export function mountUniverseNetwork(root=document){
 const host=root.querySelector('.un-network');if(!host||host.dataset.mounted)return;host.dataset.mounted='true';
 const input=host.querySelector('#un-search');let world='all';
 const update=()=>{const terms=input.value.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean);let count=0;
  host.querySelectorAll('[data-un-site]').forEach(card=>{const s=universeSites.find(x=>x.sub===card.dataset.unSite);const text=[s.name,s.sub,s.desc,s.tag,worlds.find(w=>w.id===s.world).name].join(' ').normalize('NFKC').toLowerCase();const visible=(world==='all'||s.world===world)&&terms.every(t=>text.includes(t));card.hidden=!visible;if(visible)count++;});
  host.querySelectorAll('[data-un-world]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.unWorld===world)));
  host.querySelector('[data-un-status]').textContent=`${world==='all'?'전체 공간':worlds.find(w=>w.id===world).name} / ${count}개`;
  host.querySelector('[data-un-empty]').hidden=count>0;
 };
 input.addEventListener('input',update);
 host.addEventListener('click',e=>{const choice=e.target.closest('[data-un-world]');if(choice){world=world===choice.dataset.unWorld?'all':choice.dataset.unWorld;update();}if(e.target.closest('[data-un-reset]')){world='all';input.value='';update();input.focus();}});
}
