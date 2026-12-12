'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const paths={
 geography:'<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.2" ry="9.4"/><path d="M3 9h18M3 15h18"/>',
 english:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>' ,
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 right:'<path d="m9 6 6 6-6 6"/>',
 left:'<path d="m15 6-6 6 6 6"/>',
 exit:'<path d="M14 4h6v6M20 4 9 15M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 search:'<circle cx="10.7" cy="10.7" r="7.6"/><path d="m16.5 16.5 4.7 4.7"/>',
 bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.4L5 21V4a1 1 0 0 1 1-1Z"/>',
 cards:'<path d="m5.6 16.4-.6-.15a2 2 0 0 1-1.6-1.6L1.9 6.9a2 2 0 0 1 1.6-2.4l11-2.1a2 2 0 0 1 2.3 1.7l.15.9"/><rect x="6.2" y="8" width="15.6" height="12" rx="2.2" transform="rotate(7 14 14)"/>',
 paper:'<path d="M14 2.5H6a2 2 0 0 0-2 2v15A2 2 0 0 0 6 22h12a2 2 0 0 0 2-2V8.5L14 2.5ZM14 3v6h6M8 13h8M8 17h6"/>',
 hat:'<path d="m1.5 9 10.5-5 10.5 5L12 14 1.5 9Zm4 2v5q6.5 5.4 13 0v-5m4-2v7"/>',
 sociology:'<circle cx="10" cy="8" r="4"/><path d="M2.5 20v-1A5 5 0 0 1 7.5 14h5a5 5 0 0 1 5 5v1M16 4a4 4 0 0 1 0 8m2 2.5q4 1 4 5.5"/>',
 history:'<path d="m2 8 10-5 10 5v1H2V8Zm3 4v6m4.5-6v6m5-6v6m4.5-6v6M2 21h20"/>',
 shuffle:'<path d="M3 5h2c7 0 7 14 14 14h2m-3-3 3 3-3 3M3 19h2q3 0 5-4m4-6q2-4 5-4h2m-3-3 3 3-3 3"/>',
 flip:'<path d="M3 11a9 9 0 0 1 15-6l2 2m1 6a9 9 0 0 1-15 6l-2-2M20 2v5h-5M4 22v-5h5"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',
 tick:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'
};
const icon=(name,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
const info={sociology:{name:'Sociology',board:'AQA',code:'8192'}, history:{name:'History',board:'Edexcel',code:'1HI0'}, geography:{name:'Geography',board:'Edexcel A',code:'1GA0'}, english:{name:'English',board:'AQA',code:'8700 / 8702'}};
const subjects=Object.keys(info);
const decks=subjects.flatMap(subject=>library[subject].map(d=>({...d,subject})));
const cards=decks.flatMap(d=>d.cards.map(([q,a],index)=>({id:d.id+'-'+index,q,a,index,d})));
const cardById=new Map(cards.map(c=>[c.id,c]));
const deckById=id=>decks.find(d=>d.id===id);
const forDeck=d=>cards.filter(c=>c.d===d);
const forSubject=s=>decks.filter(d=>d.subject===s);
const esc=s=>String(s).replace(/[<>&"']/g,t=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[t]));
const main=$('main'),pop=$('#popup'),storageKey='deck-eleven-v1';
let state={saved:[],known:[],progress:{},last:null},canSave=true,session=null,noticeTimer,paperYear='',paperCode='';
try{const prev=JSON.parse(localStorage.getItem(storageKey)); if(prev&&Array.isArray(prev.known)&&Array.isArray(prev.saved)&&prev.progress){state=prev; for(const k of ['saved','known'])state[k]=state[k].filter(id=>cardById.has(id))}}catch{canSave=false}
const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{canSave=false}};
function toast(message){
 let el=$('#toast');clearTimeout(noticeTimer);el.textContent=message;el.classList.add('show');noticeTimer=setTimeout(()=>el.classList.remove('show'),2300)
}
function savedLabel(){
 const el=$('.saved-link');el.innerHTML=icon('bookmark',19)+'<span>Saved</span>'+(state.saved.length?'<b>'+state.saved.length+'</b>':'');
 el.setAttribute('aria-label','Saved cards, '+state.saved.length)
}
$('#search').innerHTML=icon('search',23);savedLabel();
const button=(text,action,cls='',title='')=>`<button type="button" class="${cls}" data-action="${action}" ${title?'aria-label="'+title+'" title="'+title+'"':''}>${text}</button>`;
const link=(href,text,cls='')=>`<a href="#/${href}" class="${cls}">${text}</a>`;
const route=()=>location.hash.slice(2).split('/');
const crumb=(path,title)=>link(path,icon('back',17)+esc(title),'back');
const subjectIcon=s=>`<span class="subject-icon ${s}">${icon(s,25)}</span>`;
const known=d=>forDeck(d).filter(c=>state.known.includes(c.id)).length;
const resumeCard=()=>cardById.get(state.last);
function home(){
 const recent=resumeCard();
 return `<section class="hero" data-enter><div class="wrap">
 <div class="hero-intro">
 <div class="hero-copy">
 <div class="eyebrow">${icon('hat',22)} Year 11</div>
 <h1>GCSE revision,<br><span>made <span class="under">simple.<svg aria-hidden="true" viewBox="0 0 260 18" preserveAspectRatio="none"><path d="M3 13Q114 -6 254 8Q261 12 252 14Q150 8 12 18Q1 18 3 13" fill="#ffce40"/></svg></span></span></h1>
 <p>Revise Sociology, History, Geography and English with flashcards and real exam papers.</p>
 <div class="actions">${link('flashcards',icon('cards',21)+'Study flashcards','btn primary')}${link('papers',icon('paper',20)+'Past papers','btn')}</div>
 </div>
 <div class="hero-art">${heroArt()}</div></div>
 <div class="shelf"><div class="section-top"><h2>Your subjects</h2>
 ${recent?link('study/'+recent.d.id,'Continue '+esc(recent.d.name)+icon('arrow',17),'text-link recent'):link('study/mix',icon('shuffle',18)+'Quick shuffle','text-link')}</div>
 <div class="subjects">${subjects.map(s=>`<a href="#/flashcards/${s}" class="subject ${s}">${subjectArt(s,s)}<div class="subject-info">
 <div class="subject-label">${subjectIcon(s)} <span>${info[s].board}</span></div>
 <h3>${info[s].name}</h3>
 <p>${forSubject(s).length} topics <span>·</span> ${cards.filter(c=>c.d.subject===s).length} flashcards</p>
 <div class="explore">View topics ${icon('arrow',19)}</div></div></a>`).join('')}</div></div>
 </div></section>`
}
function pageTitle(title,description,aside=''){
 return `<div class="page-head"><div><h1>${title}</h1><p>${description}</p></div>${aside}</div>`
}
function tabs(page,s){
 return `<nav aria-label="Filter by subject" class="tabs">${['all',...subjects.filter(k=>page!=='papers'||papers.some(p=>p.subject===k))].map(k=>`<a href="#/${page}${k==='all'?'':'/'+k}" ${k===(s||'all')?'aria-current="page"':''}>${info[k]?.name||'All subjects'}</a>`).join('')}</nav>`
}
function flashcards(s){
 const filtered=s?[s]:subjects;
 return `<section class="wrap library page">${pageTitle('Flashcards','Choose a topic or try ten random cards '+(s?'from '+info[s].name:'across all four subjects')+'.',link('study/'+(s||'mix'),icon('shuffle',18)+'Quick shuffle','btn primary'))}
 ${tabs('flashcards',s)}
 ${filtered.map(k=>`<div class="deck-group ${k}"><div class="group-title">${subjectIcon(k)}<h2>${info[k].name}</h2><span>${info[k].board} ${info[k].code}</span></div>
 <div class="decks">${forSubject(k).map(d=>{
 const count=known(d),last=state.progress[d.id];
 return `<a href="#/study/${d.id}" class="deck">
 <div class="deck-line"><span>${esc(d.paper)}</span>${icon('arrow',21)}</div>
 <h3>${esc(d.name)}</h3><p>${esc(d.summary)}</p>
 <div class="deck-bottom"><span>${icon('cards',17)}${d.cards.length} flashcards</span><span>${count?count+' learned':last!=null?'Resume':'Start'}</span></div>
 <div class="progress"><i style="--progress:${100*count/d.cards.length}%"></i></div></a>`
 }).join('')}</div></div>`).join('')}</section>`
}
function external(url,text,cls=''){
 return `<a target="_blank" rel="noopener noreferrer" class="${cls}" href="${esc(url)}">${text}${icon('exit',15)}</a>`
}
const papers=library.papers.slice().sort((a,b)=>b.year-a.year || subjects.indexOf(a.subject)-subjects.indexOf(b.subject));
function paperList(s){
 const available=papers.filter(p=>!s||p.subject===s);
 const years=Array.from(new Set(available.map(p=>p.year)));
 const codes=Array.from(new Set(available.map(p=>p.code)));
 if(!codes.includes(paperCode))paperCode='';
 if(!years.includes(+paperYear))paperYear='';
 return `<section class="wrap page papers">${pageTitle('Past papers','Open a question paper, then check your answers with the official mark scheme.')}
 <div class="paper-filters">${tabs('papers',s)}
 <div class="selects"><select id="year" aria-label="Filter by exam year"><option value="">All years</option>${years.map(y=>`<option ${y==paperYear?'selected':''}>${y}</option>`).join('')}</select>
 <select aria-label="Filter by paper" id="paper"><option value="">All papers</option>${codes.map(code=>{const p=available.find(x=>x.code===code);return `<option value="${code}" ${code===paperCode?'selected':''}>${p.code} · ${esc(p.title)}</option>`}).join('')}</select></div></div>
 <div id="exams" aria-live="polite"></div></section>`
}
function renderExams(s){
 const results=papers.filter(p=>(!s||s===p.subject)&&(!paperYear||+paperYear===p.year)&&(!paperCode||paperCode===p.code));
 const examNote=s==='english'?'These papers predate the 2026 English Language question changes.':s==='geography'?'The Resources link opens the map and data booklet within each paper.':results.some(p=>p.code==='1HI0/P4'||p.code==='1HI0/B3')?'For History Paper 2, practise both the Cold War and Henry VIII booklets.':'';
 $('#exams').innerHTML=`<div class="paper-note"><b>${results.length} ${results.length===1?'paper':'papers'}</b><span>${examNote}</span></div>`+
 Array.from(new Set(results.map(p=>p.year))).map(y=>`<h2>June ${y}</h2><div class="exam-list">${results.filter(p=>p.year===y).map(p=>`
 <article class="exam ${p.subject}">${subjectIcon(p.subject)}<div class="exam-name"><span>${info[p.subject].board} ${info[p.subject].name} · ${p.paper} · ${p.code}</span><h3>${esc(p.title)}</h3></div><div class="paper-links">
 ${external(p.url,'Question paper','paper-link')}${external(p.mark,'Mark scheme','paper-link')}${p.insert?external(p.insert,p.subject==='history'?'Sources':p.subject==='english'?'Insert':'Resources','paper-link'):''}</div></article>`).join('')}</div>`).join('')+
 (!results.length?`<div class="empty"><h2>No papers match those filters</h2>${button('Clear filters','clear-papers','btn')}</div>`:'')
}
function bookButton(c){
 const active=state.saved.includes(c.id);
 return `<button class="iconbtn book ${active?'marked':''}" data-save="${c.id}" aria-label="${active?'Remove saved card':'Save card'}" title="${active?'Remove saved card':'Save card'}" aria-pressed="${active}">${icon('bookmark',22)}</button>`
}
function saved(){
 const list=state.saved.map(id=>cardById.get(id)).reverse();
 return `<section class="wrap page saved">${pageTitle('Saved cards',canSave?'Your bookmarked questions are saved on this browser.':'Bookmarks are only available during this visit.',list.length?link('study/saved',icon('cards',19)+'Study saved cards','btn primary'):'')}
 ${list.length?`<div class="saved-list">${list.map(c=>`<div class="saved-row ${c.d.subject}"><a href="#/study/saved/${c.id}">${subjectIcon(c.d.subject)}<div><span>${info[c.d.subject].name} · ${esc(c.d.name)}</span><h2>${esc(c.q)}</h2></div></a>${bookButton(c)}</div>`).join('')}</div>`:`<div class="empty">${icon('bookmark',38)}<h2>No saved cards yet</h2><p>Tap the bookmark on a flashcard to keep it here.</p>${link('flashcards','Browse flashcards','btn primary')}</div>`}</section>`
}

function shuffle(arr){
 const result=[...arr];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result
}
function study(id,start){
 const deck=deckById(id),isSaved=id==='saved',mixed=subjects.includes(id)||id==='mix';
 if(!deck&&!isSaved&&!mixed)return flashcards();
 let list=deck?forDeck(deck):isSaved?state.saved.map(key=>cardById.get(key)).reverse():shuffle(cards.filter(c=>id==='mix'||c.d.subject===id)).slice(0,10);
 if(!list.length)return saved();
 const pos=start?list.findIndex(c=>c.id===start):deck?state.progress[id]:0;
 session={id,deck,isSaved,mixed,list,i:pos>=0&&pos<list.length?pos:0,flipped:false,shuffled:false,done:false,
   label:deck?.name||(isSaved?'Saved cards':'Quick shuffle'),back:isSaved?'saved':'flashcards'+(deck?'/'+deck.subject:subjects.includes(id)?'/'+id:'')};
 return `<section class="wrap study page"><div class="study-bar">${crumb(session.back,isSaved?'Saved cards':'Flashcards')}${button(icon('shuffle',17)+'Shuffle','shuffle','btn small')}</div>
 <div id="session"></div></section>`
}
function showCard(focus){
 const s=session,c=s.list[s.i],container=$('#session');
 s.flipped=false;s.done=false;
 $('.study-bar [data-action=shuffle]').hidden=s.list.length<2;
 if(s.deck){state.progress[s.deck.id]=c.index;state.last=c.id;persist();if(route()[2]&&route()[2]!==c.id)history.replaceState(null,'','#/study/'+s.deck.id)}
 const title=esc(s.label),person=info[c.d.subject],sub=s.deck?person.name+' · '+esc(c.d.paper):person.name+' · '+esc(c.d.name);
 const starred=state.known.includes(c.id);
 container.innerHTML=`<div class="study-title ${c.d.subject}"><p>${sub}</p><h1>${title}</h1></div>
 <div class="counter"><span>Card ${s.i+1} of ${s.list.length}</span><span>${s.list.filter(item=>state.known.includes(item.id)).length} learned</span></div>
 <div class="progress"><i style="--progress:${(s.i+1)*100/s.list.length}%"></i></div>
 <div class="flip-area ${c.d.subject}">
 <div class="flip-inner">
 <button class="face front" data-action="flip"><span class="badge">Question</span><span class="card-text">${esc(c.q)}</span><span class="flip-hint">${icon('flip',17)} Flip for answer</span></button>
 <button class="face reverse" tabindex="-1" aria-hidden="true" data-action="flip"><span class="badge">Answer</span><span class="card-text">${esc(c.a)}</span><span class="flip-hint">${icon('flip',17)} Flip for question</span></button>
 </div>${bookButton(c)}</div>
 <div class="study-controls">
 <button class="btn prev" data-action="prev" ${s.i===0?'disabled':''}>${icon('left',20)}<span>Previous</span></button>
 ${button(icon('flip',19)+'Flip card','flip','btn primary flip-main')}
 ${button((s.i===s.list.length-1?'Finish':'Next')+icon('right',20),'next','btn next')}</div>
 <div class="rating"><button data-action="known" aria-pressed="${starred}" class="btn small known ${starred?'selected':''}">${icon(starred?'tick':'check',18)}${starred?'Learned':'Mark as learned'}</button></div>
 <p class="hint"><kbd>←</kbd> <kbd>→</kbd> Move between cards <kbd>Space</kbd> Flip card</p>
 <span class="sr" role="status" id="announce"></span>`;
 $('#announce').textContent='Card '+(s.i+1)+' of '+s.list.length+'. '+c.q;
 if(focus){const el=container.querySelector('[data-action="'+focus+'"]:not([disabled])')||$('.front');el.focus({preventScroll:true})}
}
function flip(){
 const s=session;if(!s||s.done)return;
 const area=$('.flip-area'),t=s.flipped?$('.front'):$('.reverse'),old=s.flipped?$('.reverse'):$('.front');
 s.flipped=!s.flipped;area.classList.toggle('flipped',s.flipped);
 t.removeAttribute('aria-hidden');t.tabIndex=0;
 if(document.activeElement===old)t.focus({preventScroll:true});
 old.tabIndex=-1;old.setAttribute('aria-hidden','true');
 $('#announce').textContent=s.flipped?s.list[s.i].a:s.list[s.i].q
}
function nextCard(step,focus){
 const s=session;if(!s||s.done||s.i+step<0)return;
 if(s.i+step>=s.list.length){finish();return}
 s.i+=step;showCard(focus);if($('.flip-area').getBoundingClientRect().top<0)$('.counter').scrollIntoView({block:'start'})
}
function finish(){
 const s=session;s.done=true;$('.study-bar [data-action=shuffle]').hidden=true;
 const count=s.list.filter(c=>state.known.includes(c.id)).length;
 if(s.deck){delete state.progress[s.deck.id];if(resumeCard()?.d===s.deck)state.last=null;persist()}
 $('#session').innerHTML=`<div class="finished"><div>${icon('tick',48)}</div><h1>End of the deck</h1>
 <p>You’ve marked ${count} of ${s.list.length} cards as learned.</p>
 <div class="actions">${count<s.list.length?button('Review remaining '+(s.list.length-count),'review','btn primary'):''}
 ${button(s.mixed?'New shuffle':'Study again','restart','btn '+(count===s.list.length?'primary':''))}</div>${link(s.back,s.isSaved?'Back to saved cards':'Choose another topic','text-link')}</div>`;
 $('.finished h1').tabIndex=-1;$('.finished h1').focus()
}
function toggleSave(el){
 const id=el.dataset.save,on=state.saved.includes(id);
 if(on)state.saved=state.saved.filter(k=>k!==id);else state.saved.push(id);
 persist();savedLabel();toast((on?'Removed from saved':'Card saved')+(canSave?'':' for this visit'));
 if(route()[0]==='saved'){main.innerHTML=saved();return}
 const label=on?'Save card':'Remove saved card';
 el.setAttribute('aria-label',label);el.title=label;el.setAttribute('aria-pressed',!on);el.classList.toggle('marked',!on)
}
function setKnown(){
 const c=session.list[session.i],on=state.known.includes(c.id);
 if(on)state.known=state.known.filter(k=>k!==c.id);else state.known.push(c.id);
 persist();const b=$('.known');b.classList.toggle('selected',!on);b.setAttribute('aria-pressed',!on);b.innerHTML=icon(on?'check':'tick',18)+(on?'Mark as learned':'Learned');
 $('.counter span:last-child').textContent=session.list.filter(item=>state.known.includes(item.id)).length+' learned';
 toast((on?'Ready for more practice':'Marked as learned')+(canSave?'':' for this visit'))
}
function dialog(title,content,cls=''){
 pop.className=cls;
 pop.innerHTML=`<div class="modal-head"><h2 id="dialog-title">${title}</h2>${button(icon('x',22),'close','iconbtn','Close dialog')}</div>${content}`;
 if(!pop.open)pop.showModal()
}
function showSearch(){
 dialog('Search revision materials',`<label class="searchbox">${icon('search',22)}<input type="search" autocomplete="off" placeholder="Search topics, cards and papers" aria-label="Search topics, cards and papers"></label><div id="matches"></div>`,'search-modal');
 const input=$('.searchbox input');input.focus();input.addEventListener('input',()=>searchFor(input.value));searchFor('')
}
function searchFor(q){
 let query=q.toLowerCase().trim().split(/\s+/).filter(Boolean);const matches=str=>query.every(v=>str.toLowerCase().includes(v));
 const topics=decks.filter(d=>matches(info[d.subject].name+' '+d.name+' '+d.summary));
 const results=query.length?cards.filter(c=>matches(c.q+' '+c.a+' '+c.d.name+' '+c.d.subject)):[];
 const docs=query.length?papers.filter(p=>matches([p.title,p.year,p.code,p.subject,p.paper,info[p.subject].board].join(' '))):[];
 const group=(name,arr)=>arr.length?'<h3>'+name+'</h3>'+arr.join(''):'';
 const item=(href,label,meta)=>link(href,'<div><strong>'+esc(label)+'</strong><small>'+esc(meta)+'</small></div>'+icon('right',17),'result');
 $('#matches').innerHTML=group('Topics',topics.map(d=>item('study/'+d.id,d.name,info[d.subject].name+' · '+d.cards.length+' flashcards')))+
 group('Past papers',docs.map(p=>external(p.url,'<div><strong>'+esc(p.title)+'</strong><small>'+info[p.subject].board+' · '+p.code+' · June '+p.year+'</small></div>','result')))+
 group('Flashcards',results.map(c=>item('study/'+c.d.id+'/'+c.id,c.q,info[c.d.subject].name+' · '+c.d.name)))||'<p class="no-matches">No matches. Try a different name, date or keyword.</p>';
 $('#matches').scrollTop=0
}
function sources(){
 const list=[
 ['AQA GCSE Sociology (8192)','https://www.aqa.org.uk/subjects/sociology/gcse/sociology-8192'],
 ['Pearson Edexcel GCSE History (1HI0)','https://qualifications.pearson.com/en/qualifications/edexcel-gcses/history-2016.html'],
 ['Pearson Edexcel GCSE Geography A (1GA0)','https://qualifications.pearson.com/en/qualifications/edexcel-gcses/geography-a-2016.html'],
 ['AQA GCSE English Language (8700)','https://www.aqa.org.uk/subjects/english/gcse/english-8700'],
 ['AQA GCSE English Literature (8702)','https://www.aqa.org.uk/subjects/english/gcse/english-8702'],
 ['Henry VIII, Hans Holbein the Younger, 1540','https://commons.wikimedia.org/wiki/File:Holbein%2C_Hans_%28II%29_-_Henry_VIII_-_Galleria_Nazionale_d%27Arte_Antica%2C_Rome.jpg','Galleria Nazionale d’Arte Antica, Rome. Public domain.'],
 ['March on Washington, Marion S. Trikosko, 1963','https://commons.wikimedia.org/wiki/File:Young_women_with_signs_raised_behind_them_at_the_March_on_Washington,_1963_37230u.tiff','U.S. News & World Report Magazine Photograph Collection, Library of Congress. Public domain.'],
 ['London Protest, Selena Sheridan, 2010','https://commons.wikimedia.org/wiki/File:London_Protest_2010_-_5164008987.jpg',external('https://creativecommons.org/licenses/by/2.0/','CC BY 2.0')+'. Cropped, converted to monochrome and adjusted for contrast.'],
 ['Matterhorn, narya, 2016','https://commons.wikimedia.org/wiki/File:Matterhorn_suisse.jpg','CC0. Cropped and converted to monochrome.'],
 ['The Chandos portrait of William Shakespeare','https://commons.wikimedia.org/wiki/File:Shakespeare.jpg','Attributed to John Taylor, National Portrait Gallery, London. Public domain.'],
 ['Brandenburger Tor, QueenElisabeththeThird, 2019','https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_2019.jpg','CC0. Cropped and converted to monochrome.']
 ];
 dialog('Sources & credits',`<div class="prose"><p>Deck Eleven is an independent study resource for Year 11. The flashcards use original wording. Exam papers and mark schemes open on the exam boards’ websites and remain their property.</p><h3>Courses</h3>
 ${list.map(([title,url,note],i)=>(i===5?'<h3>Artwork and photography</h3>':'')+'<div>'+external(url,title)+(note?'<small>'+note+'</small>':'')+'</div>').join('')}
 <h3>Typefaces</h3><div>${external('assets/dmsans-licence.txt','DM Sans')} and ${external('assets/familjengrotesk-licence.txt','Familjen Grotesk')} under the SIL Open Font License.</div></div>`)
}
function privacy(){dialog('Privacy',`<div class="prose"><p>Deck Eleven stores your bookmarks, learned cards and last position in this browser. There’s no account or syncing between devices.</p><p>Clearing this site’s data removes your progress. Other people using the same browser profile can see it.</p><p>GitHub Pages hosts this website. Paper and source links open external sites with their own privacy policies.</p>${button('Clear my study data','reset','btn small')}</div>`)}
const actions={
 flip,prev:()=>nextCard(-1,'prev'),next:()=>nextCard(1,'next'),known:setKnown,privacy,sources,
 close:()=>pop.close(),
 shuffle:()=>{const s=session;const before=s.list[s.i];s.list=shuffle(s.list);if(s.list.length>1&&s.list[0]===before)s.list.push(s.list.shift());s.i=0;showCard();toast('Cards shuffled')},
 restart:()=>{const s=session;session=null;main.innerHTML=study(s.id);if(session){session.i=0;showCard('flip')}},
 review:()=>{$('.study-bar [data-action=shuffle]').hidden=false;const s=session;s.list=s.list.filter(c=>!state.known.includes(c.id));s.i=0;showCard('flip')},
 'clear-papers':()=>{paperYear=paperCode='';render()},
 reset:()=>dialog('Clear study data?',`<div class="prose"><p>This will remove your saved cards, learned cards and positions on this browser.</p><div class="actions">${button('Cancel','close','btn')}${button('Clear data','confirm-reset','btn primary')}</div></div>`),
 'confirm-reset':()=>{state={saved:[],known:[],progress:{},last:null};persist();savedLabel();pop.close();render();toast('Study data cleared')}
};
function render(initial=false){
 const [part,id,card]=route(),s=subjects.includes(id)?id:null;
 if(pop.open)pop.close();
 const page=['flashcards','study','saved','papers'].includes(part)?part:'home';
 if(page!=='papers'||(s||'')!==document.body.dataset.paperSubject){paperYear='';paperCode=''}
 document.body.dataset.paperSubject=s||'';
 session=null;

 main.innerHTML=page==='study'?study(id,card):page==='flashcards'?flashcards(s):page==='saved'?saved():page==='papers'?paperList(s):home();
 if(session)showCard();
 if(page==='papers')renderExams(s);
 const nav=page==='study'?(id==='saved'?'saved':'flashcards'):page;
 $$('[data-page]').forEach(a=>{if(a.dataset.page===nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=(page==='home'?'GCSE revision for Year 11':$('main h1').textContent)+' | Deck Eleven';
 document.body.dataset.view=page;
 if(!initial)main.focus({preventScroll:true});
 window.scrollTo(0,0)
}
$('#search').onclick=showSearch;
window.addEventListener('hashchange',()=>render());
document.addEventListener('click',e=>{
 if(e.target.closest('.skip')){e.preventDefault();main.focus();return}
 const link=e.target.closest('a'),trigger=e.target.closest('[data-action]'),save=e.target.closest('[data-save]');
 if(link&&pop.open)pop.close();
 if(link?.getAttribute('href')===location.hash&&location.hash&&!e.ctrlKey&&!e.metaKey)render();
 if(save)toggleSave(save);
 if(trigger)actions[trigger.dataset.action]?.();
 if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close()}
});
document.addEventListener('change',e=>{
 if(e.target.id==='year'||e.target.id==='paper'){
 paperYear=$('#year').value;paperCode=$('#paper').value;renderExams(route()[1])
 }
});
document.addEventListener('keydown',e=>{
 if(pop.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,textarea'))return;
 if(e.key==='/'){e.preventDefault();showSearch();return}
 if(!session||session.done)return;
 if(e.code==='Space'&&!e.repeat){if(e.target.matches('button:focus-visible:not([data-action="flip"]),a:focus-visible'))return;e.preventDefault();flip()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();nextCard(e.key==='ArrowLeft'?-1:1,'flip')}
});
let startPoint;
main.addEventListener('touchstart',e=>{startPoint=e.target.closest('.flip-area')?e.touches[0]:null},{passive:true});
main.addEventListener('touchend',e=>{if(!startPoint)return;const x=e.changedTouches[0].clientX-startPoint.clientX,y=e.changedTouches[0].clientY-startPoint.clientY;startPoint=null;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.6){if(e.cancelable)e.preventDefault();nextCard(x<0?1:-1)}},{passive:false});
render(true);
