/* One source of truth for the new campus buildings and their navigation. */
(function(root){
'use strict';
const base='assets/district-20261102/';
const places=[
 {id:'mathesis',n:'10',ko:'마테시스 홀',en:'Mathesis Hall',tag:'MATHESIS HALL',sub:'세계 수학관과 체험 전시',lead:'유리 돔 아래 중앙홀에서 수학의 역사와 문명을 만납니다. 박물관 입장 버튼으로 Mathesis의 실제 전시관과 체험관을 이어서 둘러볼 수 있습니다.',x:-96,z:-353,w:62,d:38,map:[30,8],group:'arts',question:'하나의 수학적 생각은 어떤 시대와 문명을 건너왔을까요?',view:[-142,34,-297],target:[-96,11,-353],links:[{t:'마테시스 홀 입장',d:'중앙홀과 세계 수학관 및 체험관과 명예의 전당',u:'https://mathesis.mathmckay.kr/museum/index.html'},{t:'Mathesis 뮤직비디오',d:'수학과 사람의 이야기를 담은 영상 감상',u:'https://mathesis.mathmckay.kr/music-videos/'}]},
 {id:'student',n:'11',ko:'아고라 홀',en:'Agora Hall',tag:'AGORA HALL',sub:'동아리와 식당 및 카페',lead:'동아리방과 학생자치 공간이 밝은 중앙 아트리움을 둘러쌉니다. 식당과 야외 카페 앞 광장은 수업 사이에 서로 만나 쉬는 곳입니다.',x:0,z:-351,w:52,d:32,map:[50,8],group:'connect',question:'함께 배우는 공동체에 내가 더하고 싶은 것은 무엇인가요?',view:[38,25,-296],target:[0,8,-351],links:[]},
 {id:'library',n:'12',ko:'히파티아 홀',en:'Hypatia Hall',tag:'HYPATIA HALL',sub:'열람실과 자료실 및 스터디룸',lead:'큰 창을 따라 서가와 조용한 열람석이 이어집니다. 개인의 깊은 읽기와 함께 토론하는 공부가 나란히 자리합니다.',x:99,z:-353,w:60,d:36,map:[70,8],group:'learn',question:'지금의 질문에 필요한 자료와 다른 관점은 무엇인가요?',view:[145,30,-294],target:[99,10,-353],links:[{t:'MATHESIS 수학사 아틀라스',d:'수학자와 정리 및 저작을 찾아 읽는 디지털 자료실',u:'https://mathesis.mathmckay.kr/'}]},
 {id:'residence',n:'13',ko:'린든 홀',en:'Linden Hall',tag:'LINDEN HALL',sub:'생활과 교류의 뜰',lead:'두 동의 린든 홀이 작은 안뜰과 공용 라운지로 이어집니다. 저녁 창가의 불빛과 산책길이 하루의 배움을 편안하게 마무리합니다.',x:-188,z:-351,w:48,d:32,map:[10,8],group:'life',question:'배움을 지속할 수 있는 나만의 생활 리듬은 무엇인가요?',view:[-225,26,-300],target:[-188,9,-351],links:[]},
 {id:'wellbeing',n:'14',ko:'헤이븐 홀',en:'Haven Hall',tag:'HAVEN HALL',sub:'상담과 휴식 및 학생 지원',lead:'안내와 상담 및 조용한 휴식 공간을 한곳에 모았습니다. 낮은 지붕과 작은 정원을 따라 편안히 쉬어 갈 수 있는 가상 캠퍼스 시설입니다.',x:187,z:-350,w:44,d:30,map:[90,8],group:'life',question:'어려운 순간에 누구와 어떤 도움을 나눌 수 있을까요?',view:[224,23,-299],target:[187,6,-350],links:[]}
].map(p=>({...p,poster:base+p.id+'.webp'}));
root.McKayDistrictData={places,byId:Object.fromEntries(places.map(p=>[p.id,p])),bounds:{x0:-220,x1:220,z0:-382,z1:-305},footprints:places.map(p=>[p.x,p.z,p.w/2+2,p.d/2+2]),duration:217.56};
})(typeof window!=='undefined'?window:globalThis);
