(function(){
'use strict';
const places=[
 ['main','파운더스 홀','FOUNDERS HALL','connect',50,49,'campus','모든 길이 다시 만나는 캠퍼스의 중심입니다.','오늘 이곳에서 시작하고 싶은 질문은 무엇인가요?'],
 ['explore','오일러 홀','EULER HALL','learn',32,63,'campus','조건을 바꾸고 관계를 발견하는 실험의 공간입니다.','당연하게 여겼던 것 하나를 바꿔 보면 무엇이 달라질까요?'],
 ['design','뇌터 홀','NOETHER HALL','learn',68,63,'campus','아이디어를 수업의 경험으로 구체화하는 제작실입니다.','누군가가 직접 발견하도록 어떤 활동을 만들 수 있을까요?'],
 ['learn','가우스 홀','GAUSS HALL','learn',69,83,'campus','한 사람의 배움과 성장을 가까이에서 살펴봅니다.','학습자의 눈으로 보면 이 경험은 어떻게 보일까요?'],
 ['reflect','파스칼 홀','PASCAL HALL','research',31,83,'campus','주장과 근거를 나란히 놓는 호숫가의 서가입니다.','내 생각을 바꿀 만한 근거는 무엇일까요?'],
 ['research','튜링 홀','TURING HALL','research',27,17,'research-house','교실의 질문을 함께 검토하며 연구를 확장합니다.','함께 탐구하면 더 깊어질 질문은 무엇인가요?'],
 ['study','연구 서재','THE STUDY','research',12,17,'study','책과 기록 사이에서 하나의 질문에 오래 머뭅니다.','오늘의 생각에서 꼭 남겨 두고 싶은 한 문장은 무엇인가요?'],
 ['garden','학문의 정원','KNOWLEDGE GARDEN','life',50,17,'campus','황금 궤도 조형물 아래 여러 세계의 질문이 만납니다.','멀리 떨어져 보이던 두 생각을 연결해 볼까요?'],
 ['botanica','보타니카 온실','CONSERVATORY','life',72,17,'campus','식물과 빛 사이에서 관찰과 돌봄을 배웁니다.','천천히 들여다보니 새롭게 보이는 것은 무엇인가요?'],
 ['commons','시더 홀','CEDAR HALL','life',88,34,'campus','일상의 리듬을 돌보며 다음 탐구를 준비합니다.','좋은 배움을 지속하려면 어떤 쉼이 필요할까요?'],
 ['science','케플러 홀','KEPLER HALL','learn',29,46,'campus','실험과 관측으로 질문을 확인하는 작은 관측소입니다.','어떤 관찰을 통해 내 예상이 맞는지 알 수 있을까요?'],
 ['music','아리아 홀','ARIA HALL','arts',71,46,'campus','합창과 연주가 서로의 목소리를 하나로 잇습니다.','다른 목소리가 함께할 때 무엇이 새롭게 들리나요?'],
 ['museum','에셔 홀','ESCHER HALL','arts',37,32,'campus','수학과 예술이 만나는 형태의 갤러리입니다.','아름답다고 느끼는 형태에는 어떤 규칙이 숨어 있나요?'],
 ['engineering','브루넬 홀','BRUNEL HALL','learn',63,32,'campus','설계한 아이디어를 직접 만들어 보는 스튜디오입니다.','아이디어를 시험할 가장 작은 모형은 무엇일까요?'],
 ['intl','메리디언 홀','MERIDIAN HALL','connect',12,65,'campus','서로 다른 배경의 질문을 만나고 나누는 집입니다.','익숙한 문제를 다른 관점에서 설명해 볼까요?']
].map((p,i)=>({id:p[0],name:p[1],en:p[2],group:p[3],x:p[4],y:p[5],image:p[6],description:p[7],question:p[8],number:String(i+1).padStart(2,'0')}));
for(const p of window.McKayDistrictData?.places||[])places.push({id:p.id,name:p.ko,en:p.tag,group:p.group,x:p.map[0],y:p.map[1],image:'campus',poster:p.poster,description:p.lead,question:p.question,number:String(places.length+1).padStart(2,'0')});
const byId=Object.fromEntries(places.map(p=>[p.id,p]));
const routes={research:{name:'연구자의 길',stops:['research','study','reflect']},teaching:{name:'수업을 만드는 길',stops:['explore','design','learn']},rest:{name:'영감과 휴식의 길',stops:['garden','botanica','commons']},arts:{name:'예술과 발견의 길',stops:['museum','music','science']}};
routes.student={name:'학생의 하루',stops:['residence','student','library','wellbeing']};routes.mathesis={name:'수학의 역사를 만나는 길',stops:['mathesis','museum','library']};
const key='mckay-campus-passport-v1';
function read(){let input;try{input=JSON.parse(localStorage.getItem(key)||'{}');}catch(_){input={};}const out={visits:{},notes:{}};for(const p of places){const v=input?.visits?.[p.id],n=input?.notes?.[p.id];if(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}T/.test(v)&&Number.isFinite(Date.parse(v)))out.visits[p.id]=v;if(typeof n==='string')out.notes[p.id]=n.slice(0,1500);}return out;}
function update(id,type,value){if(!Object.hasOwn(byId,id)||!['visits','notes'].includes(type))return false;const data=read();if(value)data[type][id]=value;else delete data[type][id];try{localStorage.setItem(key,JSON.stringify(data));dispatchEvent(new CustomEvent('campus-passport-change'));return true;}catch(_){return false;}}
function link(id,route='',time='1'){if(!Object.hasOwn(byId,id))id='main';const q=new URLSearchParams({visit:id});if(Object.hasOwn(routes,route))q.set('route',route);if(['0','1','2'].includes(String(time)))q.set('time',String(time));return '/tour.html?'+q;}
function download(name,text){const url=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);}
window.McKayJourney={places,byId,routes,read,link,download,current:null,stamp:id=>update(id,'visits',new Date().toISOString()),unstamp:id=>update(id,'visits',null),note:(id,text)=>update(id,'notes',text.trim().slice(0,1500)),arrive(id){if(!Object.hasOwn(byId,id))return;this.current=id;dispatchEvent(new CustomEvent('campus-arrive',{detail:{id}}));}};
addEventListener('storage',e=>{if(e.key===key)dispatchEvent(new CustomEvent('campus-passport-change'));});
})();
