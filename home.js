'use strict';
// Short illustrated introductions. Topic IDs point to the same decks used in the library.
const picks = [
 {art:'henry',topic:'henry',q:'Who was Henry VIII’s first wife?',answer:'Catherine of Aragon',reverse:'catherine',
  why:'They married in 1509. Henry’s attempt to end the marriage helped bring about the break with Rome.'},
 {art:'will',topic:'macbeth',q:'What sound interrupts Macbeth after Duncan’s murder?',answer:'Knocking at the gate',
  why:'The sound breaks the silence and hints that the outside world is about to discover the crime.'},
 {art:'mountain',topic:'uk-landscapes',q:'What does relief describe in geography?',answer:'The height and shape of land',
  why:'Relief includes how steep the slopes are and the difference in height between high and low points.'},
 {art:'emile',topic:'education',q:'How does school build solidarity for Durkheim?',answer:'Through shared values',
  why:'Studying a common history can build a sense of belonging. Pupils also learn to cooperate beyond their families.'},
 {art:'nightingale',topic:'medicine',q:'How did Nightingale change hospital care?',answer:'Cleaner, better ventilated wards',
  why:'She used evidence to push for reform and helped make nursing a profession through formal training.'},
 {art:'dickens',topic:'carol',q:'Why does Dickens stress that Marley is dead?',answer:'To make his return a shock',
  why:'The narrator insists that there is no doubt about the death. That certainty makes Marley’s appearance as a ghost unsettling.'},
 {art:'mexico',topic:'cities',q:'Why is Mexico City a megacity?',answer:'Over 10 million people',
  why:'A megacity has at least ten million inhabitants in its wider urban area. The city’s official boundary may be smaller.'},
 {art:'marx',topic:'stratification',q:'Which two classes did Marx identify under capitalism?',answer:'Bourgeoisie and proletariat',
  why:'The bourgeoisie own the means of production. The proletariat sell their labour for a wage.'}
];
const people = [
 {name:'Florence Nightingale',art:'nightingale',topic:'medicine',clue:'I used hospital statistics to argue for cleaner wards. Who am I?',
  fact:'Nightingale used evidence to press for better sanitation. Her nursing school opened at St Thomas’ Hospital in 1860.',others:['Mary Seacole','Elizabeth Garrett Anderson']},
 {name:'Charles Dickens',art:'dickens',topic:'carol',clue:'I sent three Christmas spirits to visit a miser called Scrooge. Who am I?',
  fact:'Dickens uses the spirits in A Christmas Carol to show Scrooge the consequences of ignoring poverty.',others:['J. B. Priestley','William Wordsworth']},
 {name:'Karl Marx',art:'marx',topic:'stratification',clue:'I argued that capitalism pits the owners of production against wage workers. Who am I?',
  fact:'Marx called these groups the bourgeoisie and the proletariat. He saw conflict between their economic interests.',others:['Émile Durkheim','Max Weber']},
 {name:'Catherine of Aragon',art:'catherine',topic:'henry',clue:'I married Arthur Tudor before becoming queen in 1509. My daughter was Mary. Who am I?',
  fact:'Catherine was Henry VIII’s first wife. The Pope’s refusal to annul their marriage contributed to the break with Rome.',others:['Anne Boleyn','Jane Seymour']},
 {name:'William Shakespeare',art:'will',topic:'macbeth',clue:'I wrote a tragedy in which a Scottish nobleman hears three prophecies and becomes king. Who am I?',
  fact:'Shakespeare opens Macbeth with the witches. Their predictions help to bring Macbeth’s ambition to the surface.',others:['Charles Dickens','J. B. Priestley']},
 {name:'Émile Durkheim',art:'emile',topic:'education',clue:'I saw school as a miniature society where children learn to cooperate. Who am I?',
  fact:'Durkheim argued that education passes on shared values. He called the bond between members of society social solidarity.',others:['Karl Marx','Max Weber']},
 {name:'Henry VIII',art:'henry',topic:'henry',clue:'The Act of Supremacy made me head of the Church of England in 1534. Who am I?',
  fact:'Henry VIII gained authority over the English Church at the expense of the Pope. Parliament gave the change legal force.',others:['Henry VII','Edward VI']}
];
const numberLabel=n=>String(n).padStart(2,'0');
const sparkle=`<svg aria-hidden="true" viewBox="0 0 72 88"><path d="M35 3C31 30 27 38 3 43Q32 47 35 85Q40 48 69 43C45 40 39 29 35 3Z" stroke="currentColor" stroke-width="4" fill="#ffce37" stroke-linejoin="round"/></svg>`;
const inkStar=`<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 2v76M2 40h76M13 13l54 54M13 67l54-54" stroke="currentColor" stroke-width="12"/></svg>`;
const pencilLine=`<svg aria-hidden="true" viewBox="0 0 274 22" preserveAspectRatio="none"><path d="M3 17C57 3 217 -2 270 11M47 20Q171 8 244 15" stroke="currentColor" stroke-width="6" stroke-linecap="round" fill="none"/></svg>`;
const rays=`<svg viewBox="0 0 95 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M9 40 16 5M32 51 63 14M47 73 90 59"/></svg>`;
const clip=`<svg viewBox="0 0 42 85" fill="none" stroke="#5274a7" stroke-width="4" aria-hidden="true" stroke-linecap="round"><path d="M7 39V18C7-2 38-4 38 18V61C38 86 4 86 4 62V32M16 17V60C16 69 27 68 27 59V24"/></svg>`;

function paperSide(index,side){
 const {art,topic}=picks[index], s=deckById(topic).subject;
 return `<span class="side-sheet ${s}"><span class="side-label">${icon(s,22)} ${info[s].name}</span>
  ${printArt(art,side,true)}<span class="pencil-marks"></span><span class="swatch"></span></span>`;
}
function paperFront(index){
 const {topic,art,q}=picks[index],s=deckById(topic).subject;
 return `<span class="paper-heading ${s}"><span>${icon(s,19)}${info[s].name}</span>
  <b>${numberLabel(index+1)} / ${numberLabel(picks.length)}</b></span>
  ${printArt(art,'cover')}<span class="paper-question">${q}</span>
  <span class="paper-flip">${icon('flip',18)} Flip card</span>`;
}
function paperAnswer(index){
 const {art,reverse,answer,why,topic}=picks[index];
 return `<button type="button" class="answer-copy" aria-label="${esc(answer+'. '+why+' Flip back to the question')}">
   <span class="paper-heading"><span>${icon('tick',18)}Answer</span><b>${numberLabel(index+1)} / ${numberLabel(picks.length)}</b></span>
   ${printArt(reverse||art,'answer',true)}<strong>${answer}</strong><span class="reason">${why}</span>
   <span class="paper-flip">${icon('flip',16)} Flip back</span>
  </button>
  ${link('study/'+topic,'Study this topic'+icon('arrow',17),'topic-jump')}`;
}
function deskMarkup(){
 return `<div class="desk" role="group" aria-label="Illustrated flashcards">
 <div class="desk-stage">
  <span class="desk-loop" aria-hidden="true"><svg viewBox="0 0 688 480" fill="none"><path d="M104 98C257 -65 684 43 650 264C611 519 28 488 26 264C25 224 37 175 56 149" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="6 9"/></svg></span>
  <span class="desk-star" aria-hidden="true">${inkStar}</span>
  <span class="desk-rays" aria-hidden="true">${rays}</span>
  <span class="desk-sparkle" aria-hidden="true">${sparkle}</span>
  <span class="flip-note" aria-hidden="true">Flip me!<svg viewBox="0 0 122 78"><path d="M4 6Q-1 64 49 65C90 65 78 20 59 35S68 96 115 39M88 49L117 36 114 62" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  <button class="side-paper left-print" type="button" tabindex="-1" aria-label="Show previous card">${paperSide(picks.length-1,'left')}</button>
  <button class="side-paper right-print" type="button" tabindex="-1" aria-label="Show next card">${paperSide(1,'right')}</button>
  <div class="main-paper"><div class="rotor">
   <button class="paper-face paper-front" type="button" aria-label="${picks[0].q} Flip for answer">${paperFront(0)}</button>
   <div class="paper-face paper-back" inert aria-hidden="true">${paperAnswer(0)}</div>
  </div></div>
 </div>
 <div class="desk-controls">
  <button class="desk-prev" type="button" aria-label="Previous illustrated card" title="Previous card">${icon('left',20)}</button>
  <span class="desk-pips" aria-hidden="true">${picks.map((_,i)=>`<i class="${i===0?'current':''}"></i>`).join('')}</span>
  <button class="desk-next" type="button" aria-label="Next illustrated card" title="Next card">${icon('right',20)}</button>
 </div>
 <span class="sr desk-update" role="status" aria-atomic="true"></span></div>`;
}

function tile(s){
 const all=cards.filter(c=>c.d.subject===s);
 const learned=all.filter(c=>state.known.includes(c.id)).length;
 return `<a href="#/flashcards/${s}" class="tile ${s}">
 <span class="folder-tab">${icon(s,19)}${info[s].board}</span>
 <span class="folder-body">
  <span class="folder-arrow">${icon('arrow',21)}</span>
  <strong>${info[s].name}</strong>
  <span class="stats">${forSubject(s).length} topics <b>·</b> ${all.length} cards</span>
  ${learned?`<span class="learned-count">${icon('check',15)}${learned} learned</span>`:''}
  ${subjectArt(s,'subject-'+s)}
  <span class="sr">View topics</span>
 </span></a>`
}
function paperSheet(p){
 return `<div class="exam-sheet ${p.subject}"><div class="print-strip"><strong>${info[p.subject].board} · GCSE</strong>${icon(p.subject,27)}</div>
 <strong class="print-name">${info[p.subject].name}</strong><b>${p.paper} · ${p.code}</b><p>${esc(p.title)}</p>
 <div class="print-block"><b>June ${p.year}</b><span></span><span></span><span></span></div><div class="barcode"></div></div>`;
}
function practice(){
 return `<section class="practice"><div class="wrap exam-pitch">
  <div class="fan" aria-hidden="true"><div class="fan-stage">
  ${['geography','sociology','history'].map(s=>paperSheet(papers.find(p=>p.subject===s&&p.paper==='Paper 1'))).join('')}
  <div class="red-check"><svg viewBox="0 0 132 86"><path d="M119 24C103 -4 10 16 9 54C7 92 119 77 122 36C124 10 55 6 33 20M42 45L60 61 94 24" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
  <div class="tape"></div></div></div>
  <div class="exams-copy"><div class="kicker">${icon('paper',21)} Exam practice</div>
   <h2>Past papers</h2>
   <p>Choose a subject for official question papers and mark schemes.</p>
   <div class="paper-choices">${subjects.map(s=>link('papers/'+s,icon(s,20)+info[s].name+'<span>'+papers.filter(p=>p.subject===s).length+' papers</span>'+icon('right',17),'paper-choice '+s)).join('')}</div>
   ${link('papers','All '+papers.length+' past papers'+icon('arrow',19),'text-link')}
  </div>
 </div></section>`
}
function home(){
 const recent=resumeCard();
 return `<div class="landing">
 <section class="intro" data-enter><div class="wrap intro-inner">
  <div class="lead">
   <div class="kicker">${icon('hat',23)} Year 11 <i></i> GCSE revision</div>
   <h1>Big exams.<br><em>Small <span>cards.${pencilLine}</span></em></h1>
   <p>Revise four GCSE subjects with ${cards.length} flashcards, then test yourself with ${papers.length} past papers.</p>
   <div class="actions">
    ${link(recent?'study/'+recent.d.id:'flashcards',(recent?'Resume revision':'Start revising')+icon('arrow',21),'btn primary start')}
    <button class="btn quiz-jump" type="button">${icon('bolt',20)}Quick quiz</button>
   </div>
   ${recent?`<p class="recent-topic">${icon('cards',16)} ${esc(recent.d.name)} · Card ${recent.index+1} of ${recent.d.cards.length}</p>`:''}
  </div>
  ${deskMarkup()}
 </div></section>
 <section class="wrap pick" aria-label="Subjects"><div class="section-top"><h2>Pick a subject</h2>
  ${link('study/mix',icon('shuffle',18)+'Shuffle 10 cards','text-link')}</div>
  <div class="tiles">${subjects.map(tile).join('')}</div>
 </section>
 <section class="wrap quiz-section" aria-labelledby="challenge-title">
  <div class="challenge" tabindex="-1">
   <div class="quiz-info"><div class="kicker">${icon('bolt',20)} Quick quiz</div>
    <h2 id="challenge-title">Who am I?</h2><div class="quiz-print" aria-hidden="true"></div>
   </div>
   <div class="quiz-work"></div>
  </div>
 </section>
 ${practice()}</div>`
}

// The illustrated examples and quiz keep their place when visiting a topic.
// Unlike normal study progress, both reset on a full reload.
let example=0,showingAnswer=false,quiz=null,stopHome;

function beginQuiz(){
 const first=!quiz?people[0]:shuffle(people.filter(p=>p!==quiz.questions[0]))[0];
 const questions=[first,...shuffle(people.filter(p=>p!==first)).slice(0,4)];
 quiz={questions,choices:questions.map(p=>shuffle([p.name,...p.others])),selected:[],index:0};
}
function paintChallenge(shouldFocus=false){
 if(!quiz)beginQuiz();
 const {questions,index,choices,selected}=quiz;
 const panel=$('.quiz-work'), visual=$('.quiz-print');
 const total=questions.length,p=questions[index];
 const score=selected.reduce((sum,pick,i)=>sum+(pick===questions[i].name?1:0),0);
 if(!p){
   visual.innerHTML=heroArt();
   panel.innerHTML=`<div class="quiz-summary">
    <h3 class="quiz-focus" tabindex="-1">${score} out of ${total}</h3>
    <p>${score===total?'Every answer was right. Try another round or pick a topic.':'Choose a topic below to practise the questions you missed.'}</p>
    <div class="quiz-links">${questions.map((person,i)=>({person,right:selected[i]===person.name})).sort((a,b)=>Number(a.right)-Number(b.right)).map(({person,right})=>
     link('study/'+person.topic,`<span class="check-note ${right?'pass':'miss'}">${icon(right?'check':'x',15)}<span class="sr">${right?'Correct':'Review'}</span></span><span>${person.name}<small>${esc(deckById(person.topic).name)}</small></span>${icon('arrow',17)}`,'recap')).join('')}</div>
    <button type="button" class="btn primary again" data-round="restart">${icon('flip',19)}Try again</button></div>`;
 }else{
   const picked=selected[index], correct=picked===p.name;
   if(visual.dataset.person!==p.art || !visual.querySelector('.print-art')){
    visual.innerHTML=`<div class="portrait-note">${printArt(p.art,'who')}<span class="paperclip">${clip}</span></div><i>${sparkle}</i><i>${inkStar}</i>`;
    visual.dataset.person=p.art;
   }
   panel.innerHTML=`<div class="quiz-line"><span>Question ${index+1} of ${total}</span>
     <span class="quiz-dots" aria-hidden="true">${questions.map((person,i)=>`<b class="${selected[i]?(selected[i]===person.name?'pass':'miss'):i===index?'here':''}"></b>`).join('')}</span></div>
    ${!picked?`<h3 class="clue quiz-focus" tabindex="-1">${p.clue}</h3>
      <div class="quiz-choices">${choices[index].map((option,i)=>`<button type="button" data-option="${i}"><span>${'ABC'[i]}</span>${option}</button>`).join('')}</div>`:
    `<div class="explanation">
      <h3 class="quiz-focus" tabindex="-1"><span class="feedback ${correct?'pass':'miss'}">${icon(correct?'tick':'x',18)}${correct?'Correct':'You chose '+picked}</span>${p.name}</h3>
      <p>${p.fact}</p>
      <button type="button" class="btn primary" data-round="next">${index===total-1?'See results':'Next question'}${icon('arrow',18)}</button>
     </div>`}`;
 }
 if(shouldFocus){
   const focus=$('.quiz-focus');
   focus.focus({preventScroll:true});
   const pos=focus.getBoundingClientRect();
   if(pos.top<$('.nav').getBoundingClientRect().bottom||pos.top>window.innerHeight*.75)focus.scrollIntoView({block:'center'});
 }
}
function chooseOption(i){
 if(quiz.index>=quiz.questions.length || quiz.selected[quiz.index]!=null || !quiz.choices[quiz.index][i])return;
 quiz.selected[quiz.index]=quiz.choices[quiz.index][i];
 paintChallenge(true);
}
function nextQuestion(){
 if(!quiz.selected[quiz.index])return;
 quiz.index++;
 paintChallenge(true);
}

function mountHome(page){
 stopHome?.();stopHome=null;
 if(page!=='home')return;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 const desk=$('.desk'), left=$('.left-print'), right=$('.right-print'), sheet=$('.main-paper'),
       rotor=$('.rotor'), front=$('.paper-front'),back=$('.paper-back'),status=$('.desk-update');
 const count=picks.length;
 let deal,swipeStart=null;
 function face(reveal,focus=false,snap=false){
   showingAnswer=reveal;
   if(snap)rotor.style.transition='none';
   rotor.classList.toggle('show-answer',reveal);
   front.inert=reveal;
   back.inert=!reveal;
   front.setAttribute('aria-hidden',String(reveal));
   back.setAttribute('aria-hidden',String(!reveal));
   if(snap){void rotor.offsetWidth;rotor.style.transition=''}
   if(focus)(reveal?$('.answer-copy'):front).focus({preventScroll:true});
 }
 function change(dir,animate=true){
   example=(example+dir+count)%count;
   const pick=picks[example];
   const keepFocus=sheet.contains(document.activeElement);
   deal?.cancel();
   left.innerHTML=paperSide((example+count-1)%count,'left');
   right.innerHTML=paperSide((example+1)%count,'right');
   front.innerHTML=paperFront(example);
   front.setAttribute('aria-label',pick.q+' Flip for answer');
   back.innerHTML=paperAnswer(example);
   $$('.desk-pips i').forEach((pip,i)=>pip.classList.toggle('current',i===example));
   face(dir===0&&showingAnswer,keepFocus,true);
   if(!dir)return;
   status.textContent='Card '+(example+1)+' of '+count+'. '+pick.q;
   if(animate&&!reduce.matches&&rotor.animate){
     deal=sheet.animate([{transform:'translateX('+(dir*12)+'%) rotate('+(dir*5)+'deg) scale(.96)',opacity:.72},{transform:'none',opacity:1}],{duration:240,easing:'cubic-bezier(.23,1,.32,1)'});
   }
 }
 if(example||showingAnswer)change(0,false);
 front.onclick=e=>face(true,true,e.detail===0);
 back.onclick=e=>{if(e.target.closest('button'))face(false,true,e.detail===0)};
 left.onclick=$('.desk-prev').onclick=e=>change(-1,e.detail>0);
 right.onclick=$('.desk-next').onclick=e=>change(1,e.detail>0);
 desk.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();change(e.key==='ArrowLeft'?-1:1,false)}
 };
 const stage=$('.desk-stage');
 stage.addEventListener('touchstart',e=>{swipeStart=e.touches.length===1?e.touches[0]:null},{passive:true});
 stage.addEventListener('touchcancel',()=>{swipeStart=null});
 stage.addEventListener('touchend',e=>{
   if(!swipeStart)return;
   const dx=e.changedTouches[0].clientX-swipeStart.clientX,dy=e.changedTouches[0].clientY-swipeStart.clientY;
   swipeStart=null;
   if(Math.abs(dx)>45&&Math.abs(dx)>1.55*Math.abs(dy)){
     if(e.cancelable)e.preventDefault();
     change(dx<0?1:-1);
   }
 },{passive:false});

 paintChallenge();
 $('.quiz-work').onclick=e=>{
   const b=e.target.closest('button');
   if(!b)return;
   if(b.dataset.option!=null)chooseOption(Number(b.dataset.option));
   if(b.dataset.round==='next')nextQuestion();
   if(b.dataset.round==='restart'){beginQuiz();paintChallenge(true)}
 };
 $('.quiz-jump').onclick=e=>{
   const el=$('.challenge');
   el.focus({preventScroll:true});
   el.scrollIntoView({block:'start',behavior:reduce.matches||!e.detail?'auto':'smooth'});
 };

 const fan=$('.fan'),sheets=$$('.exam-sheet'),tick=$('.red-check');
 const clamp=n=>Math.max(0,Math.min(1,n));
 let frame=0,last=-1,observer;
 function draw(){
   frame=0;
   const h=window.innerHeight, rect=fan.getBoundingClientRect();
   const spread=reduce.matches?1:clamp((h-rect.top)/Math.min(h*.64,rect.height*.98));
   if(spread===last)return;
   last=spread;
   sheets.forEach((sheet,i)=>{
     const side=[-1,1,0][i];
     sheet.style.transform='translate('+side*spread*40+'%,'+(12*(1-spread)+Math.abs(side)*6)+'%) rotate('+(-4+side*spread*18)+'deg)';
   });
   tick.classList.toggle('checked',spread>.82);
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw)};
 if('IntersectionObserver' in window){
   observer=new IntersectionObserver(entries=>{
     for(const entry of entries)if(entry.isIntersecting){
       entry.target.classList.add('in-view');
       observer.unobserve(entry.target);
     }
   },{threshold:.12});
   for(const el of $$('.tile,.challenge'))observer.observe(el);
 }
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule);
 reduce.addEventListener('change',draw);
 draw();
 stopHome=()=>{
   cancelAnimationFrame(frame);observer?.disconnect();deal?.cancel();
   window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);
   reduce.removeEventListener('change',draw);
 };
}
