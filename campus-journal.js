const J=window.McKayJourney,$=s=>document.querySelector(s),dialog=$('#journalDialog');
const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const normalize=text=>String(text).normalize('NFKC').toLocaleLowerCase().replace(/\s+/g,' ').trim();
let mode='',current='',baseline='',readerIds=[],readerIndex=0,fontSize=19,returnFocus=null;
for(const p of J.places){const option=make('option',p.name);option.value=p.id;$('#journalPlace').append(option);}
$('#journalPlace').value='study';
function prompt(){const p=J.byId[$('#journalPlace').value];$('#journalQuestion').textContent=p.question;$('#journalWrite').textContent=J.read().notes[p.id]?.trim()?'이 공간의 기록 이어 쓰기 ↗':'이 공간에 기록하기 ↗';}
function dirty(){return mode==='edit'&&$('#journalDraft').value!==baseline;}
function show(next,title){if(!dialog.open)returnFocus=document.activeElement;mode=next;$('#journalDialogTitle').textContent=title;$('#journalReader').hidden=next!=='read';$('#journalEditor').hidden=next!=='edit';$('#journalTransfer').hidden=next!=='export';$('#journalDiscard').hidden=true;if(!dialog.open)dialog.showModal();}
function close(){if(dirty()){$('#journalDiscard').hidden=false;$('#journalKeep').focus();return;}finish();}
function finish(){mode='';dialog.close();if(returnFocus?.isConnected)returnFocus.focus();else $('#journalWrite').focus();}
function write(id){current=id;const p=J.byId[id];baseline=J.read().notes[id]||'';show('edit',p.name+'의 생각');$('#journalDialogKicker').textContent='WRITE YOUR NEXT QUESTION';$('#journalEditorQuestion').textContent=p.question;$('#journalDraft').value=baseline;$('#journalEditorStatus').textContent='';$('#journalConflict').hidden=true;$('#journalLength').textContent=baseline.length+' / 1500';$('#journalSave').disabled=false;$('#journalDraft').focus();}
function readAt(index){readerIndex=index;current=readerIds[index];const p=J.byId[current];show('read',p.name);$('#journalDialogKicker').textContent='FIELD NOTE / '+p.number;$('#journalReaderQuestion').textContent=p.question;$('#journalReaderText').textContent=J.read().notes[current]||'이 기록은 다른 창에서 지워졌습니다.';$('#journalReaderText').style.fontSize=fontSize+'px';$('#journalReaderText').scrollTop=0;$('#journalPosition').textContent=(index+1)+' / '+readerIds.length;$('#journalPrevious').disabled=index===0;$('#journalNext').disabled=index===readerIds.length-1;}
export function renderJournal(){
 const data=J.read(),all=J.places.filter(p=>data.notes[p.id]?.trim()),terms=normalize($('#journalSearch').value).split(' ').filter(Boolean),group=$('#journalGroup').value;
 const found=all.filter(p=>(group==='all'||p.group===group)&&terms.every(term=>normalize(p.name+' '+p.en+' '+data.notes[p.id]).includes(term)));
 const list=$('#folioJournal');list.replaceChildren();$('#journalExport').disabled=!all.length;$('#printJournal').disabled=!found.length;$('#journalCount').textContent=found.length+' / '+all.length+'개의 기록';prompt();
 if(!found.length){const box=make('div',undefined,'journal-empty');box.append(make('span',all.length?'NO MATCHING NOTES':'THE FIRST PAGE IS YOURS'),make('h3',all.length?'아직 이 단어를 담은 기록이 없어요.':'첫 문장을 기다리는 책장.'),make('p',all.length?'검색어나 분야를 바꾸면 다른 생각을 만날 수 있어요.':'위의 질문 카드에서 마음에 드는 공간을 골라 보세요. 한 문장이 쌓여 나만의 캠퍼스가 됩니다.'));if(all.length){const reset=make('button','모든 기록 보기');reset.onclick=()=>{$('#journalSearch').value='';$('#journalGroup').value='all';renderJournal();$('#journalSearch').focus();};box.append(reset);}list.append(box);return;}
 for(const p of found){const article=make('article',undefined,'folio-note'),read=make('button','집중해서 읽기 ↗','journal-read'),text=make('p',data.notes[p.id]);read.type='button';read.setAttribute('aria-label',p.name+' 기록 집중해서 읽기');read.onclick=()=>{readerIds=found.map(x=>x.id);readAt(readerIds.indexOf(p.id));$('#journalReaderText').focus();};const edit=make('button','이어 쓰기','journal-quiet');edit.type='button';edit.setAttribute('aria-label',p.name+' 기록 이어 쓰기');edit.onclick=()=>write(p.id);const actions=make('div',undefined,'journal-note-actions');actions.append(read,edit);article.append(make('span','FIELD NOTE / '+p.number),make('h3',p.name),text,actions);list.append(article);}
}
$('#printJournal').onclick=()=>window.print();
$('#journalPlace').onchange=prompt;
$('#journalAnother').onclick=()=>{const select=$('#journalPlace');select.selectedIndex=(select.selectedIndex+1)%J.places.length;prompt();};
$('#journalWrite').onclick=()=>write($('#journalPlace').value);
$('#journalSearch').oninput=renderJournal;$('#journalGroup').onchange=renderJournal;
$('#journalClose').onclick=close;$('#journalCancel').onclick=close;dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
$('#journalKeep').onclick=()=>{$('#journalDiscard').hidden=true;$('#journalDraft').focus();};$('#journalDiscardConfirm').onclick=finish;
$('#journalDraft').oninput=()=>{$('#journalLength').textContent=$('#journalDraft').value.length+' / 1500';$('#journalEditorStatus').textContent='';};
$('#journalEditor').onsubmit=e=>{e.preventDefault();const text=$('#journalDraft').value;if(!text.trim()){$('#journalEditorStatus').textContent='남겨 둘 생각을 한 글자 이상 적어 주세요.';$('#journalDraft').focus();return;}if((J.read().notes[current]||'')!==baseline){$('#journalConflict').hidden=false;$('#journalSave').disabled=true;return;}if(!J.note(current,text)){$('#journalEditorStatus').textContent='기록을 저장하지 못했습니다. 작성한 글을 복사해 보관해 주세요.';return;}baseline=J.read().notes[current]||'';$('#journalNotice').textContent=J.byId[current].name+'의 생각을 저장했습니다.';finish();};
$('#journalEdit').onclick=()=>write(current);
$('#journalPrevious').onclick=()=>{if(readerIndex>0)readAt(readerIndex-1);};$('#journalNext').onclick=()=>{if(readerIndex<readerIds.length-1)readAt(readerIndex+1);};
function resize(delta){fontSize=Math.max(16,Math.min(26,fontSize+delta));$('#journalReaderText').style.fontSize=fontSize+'px';$('#journalTypeSmall').disabled=fontSize===16;$('#journalTypeLarge').disabled=fontSize===26;}
$('#journalTypeSmall').onclick=()=>resize(-1);$('#journalTypeLarge').onclick=()=>resize(1);
$('#journalExport').onclick=()=>{const notes=J.read().notes,parts=['McKAY CAMPUS / MY QUESTION JOURNAL',''];for(const p of J.places){if(notes[p.id]?.trim())parts.push(p.number+' — '+p.name,p.question,'',notes[p.id],'','────────────────────────','');}show('export','나의 질문 노트 전체 기록');$('#journalDialogKicker').textContent='KEEP YOUR THOUGHTS';$('#journalExportText').value=parts.join('\n');$('#journalCopyStatus').textContent='';$('#journalExportText').focus();};
$('#journalCopy').onclick=async()=>{const button=$('#journalCopy');button.disabled=true;let timer;try{await Promise.race([navigator.clipboard.writeText($('#journalExportText').value),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),1500);})]);$('#journalCopyStatus').textContent='전체 기록을 복사했습니다.';}catch(_){$('#journalExportText').focus();$('#journalExportText').select();$('#journalCopyStatus').textContent='텍스트를 선택했습니다. 기기의 복사 기능으로 보관해 주세요.';}finally{clearTimeout(timer);button.disabled=false;}};
addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue='';}});
addEventListener('storage',()=>{if(mode==='edit'&&(J.read().notes[current]||'')!==baseline){$('#journalConflict').hidden=false;$('#journalSave').disabled=true;}});
