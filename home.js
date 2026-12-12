'use strict';
const samples = [
  ['history','Who was Henry VIII’s first wife?','Catherine of Aragon','They married in 1509. Henry’s attempt to end their marriage led to the break with Rome.','henry'],
  ['geography','What does relief describe?','The shape of the land','Relief includes differences in height and the steepness of slopes.','uk-landscapes'],
  ['english','Who kills King Duncan in Macbeth?','Macbeth','He murders Duncan in his sleep. Lady Macbeth helps plan the crime and frames the guards.','macbeth'],
  ['sociology','What is the hidden curriculum?','Unwritten lessons','School routines teach values as well as subjects. Waiting for permission to speak can teach respect for authority.','education']
];
function star(fill='currentColor'){
 return `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 2v76M2 40h76M13 13l54 54M13 67l54-54" stroke="${fill}" stroke-width="12"/></svg>`
}
const sparkle = `<svg aria-hidden="true" viewBox="0 0 72 88"><path d="M35 3C31 30 27 38 3 43Q32 47 35 85Q40 48 69 43C45 40 39 29 35 3Z" stroke="currentColor" stroke-width="4" fill="#ffce37" stroke-linejoin="round"/></svg>`;
function demoFront(n){
 const [s,q]=samples[n];
 return `<span class="quiz-meta"><span>${icon(s,18)}${info[s].name}</span><b>0${n+1} / 04</b></span>
 <span class="quiz-art">${n===0?portrait('henry'):subjectArt(s,'sample-'+s)}</span><span class="quiz-question">${q}</span><span class="quiz-flip">${icon('flip',17)} Flip card</span>`
}
function demoBack(n){
 const [s,,answer,why]=samples[n];
 return `<span class="quiz-meta"><span>${icon('tick',18)} Answer</span><b>0${n+1} / 04</b></span>
 <span class="quiz-answer">${n===0?portrait('catherine'):star()}<strong>${answer}</strong><span>${why}</span></span><span class="quiz-flip">${icon('flip',17)} Flip back</span>`
}
function demoMarkup(n){
 return `<span class="quiz-side quiz-front" aria-hidden="true">${demoFront(n)}</span><span class="quiz-side quiz-reverse" aria-hidden="true">${demoBack(n)}</span>`
}
function demoDeck(){
 return `<div class="showcase" aria-label="Try a flashcard" role="group">
 <div class="ambient" aria-hidden="true">
 <div class="orbit"></div><div class="orbit second"></div>
 <div class="corner-star">${star('#ff714d')}</div><div class="sparkle">${sparkle}</div>
 <svg class="rays" viewBox="0 0 95 90" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M9 40 16 5M32 51 63 14M47 73 90 59"/></svg>
 <div class="sketch">Flip me!<svg viewBox="0 0 122 78"><path d="M4 6Q-1 64 49 65C90 65 78 20 59 35S68 96 115 39M88 49L117 36 114 62" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
 </div>
 <div class="showcase-deck">
 <div class="leaf leaf-a" aria-hidden="true"></div><div class="leaf leaf-b" aria-hidden="true"></div>
 <div class="quiz-paper history"><button class="quiz-turn" type="button" aria-pressed="false" aria-label="${samples[0][1]} Flip for answer">${demoMarkup(0)}</button></div>
 </div>
 <button type="button" class="peek-next" title="Next sample" aria-label="Next sample">${icon('right',24)}</button>
 <span role="status" class="demo-status sr"></span></div>`
}
function tile(s){
 const d=forSubject(s);
 return `<a href="#/flashcards/${s}" class="tile ${s}">
 <div class="tile-top">${icon(s,21)} ${info[s].board}<span>${icon('arrow',19)}</span></div>
 <h3>${info[s].name}</h3>
 <p>${d.length} topics <b>·</b> ${cards.filter(c=>c.d.subject===s).length} cards</p>
 ${subjectArt(s,'subject-'+s)}
 <span class="sr">View topics</span></a>`
}
function paperSheet(p,i){
 return `<div class="exam-sheet sheet-${i} ${p.subject}"><div class="print-strip"><strong>${info[p.subject].board} · GCSE</strong>${icon(p.subject,27)}</div>
 <strong class="print-name">${info[p.subject].name}</strong><b>${p.paper} · ${p.code}</b><p>${esc(p.title)}</p>
 <div class="print-block"><b>June ${p.year}</b><span></span><span></span><span></span></div><div class="barcode"></div></div>`
}
function home(){
 const recent=resumeCard();
 return `<div class="landing">
 <section class="intro"><div class="wrap intro-inner">
 <div class="lead">
 <div class="kicker">${icon('hat',23)} Year 11 <i></i> GCSE revision</div>
 <h1>Big exams.<br><em>Small <span>cards.<svg aria-hidden="true" viewBox="0 0 274 22" preserveAspectRatio="none"><path d="M3 17C57 3 217 -2 270 11M47 20Q171 8 244 15" stroke="#ffc633" stroke-width="6" stroke-linecap="round" fill="none"/></svg></span></em></h1>
 <p>Revise four GCSE subjects with ${cards.length} flashcards and ${papers.length} past papers, all in one place.</p>
 <div class="actions">${link(recent?'study/'+recent.d.id:'flashcards',(recent?'Resume revision':'Start revising')+icon('arrow',21),'btn primary start')}${button('<span class="play"><svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14"><path fill="currentColor" d="M4 2Q4 1 5 1.6L14 7Q15.4 8 14 9L5 14.4Q4 15 4 14Z"/></svg></span> Watch trailer','trailer','watch')}</div>
 </div>${demoDeck()}</div></section>
 <section class="wrap pick" aria-label="Subjects"><div class="section-top"><h2>Pick a subject</h2>
 ${link('study/mix',icon('shuffle',18)+'Quick shuffle','text-link')}</div>
 <div class="tiles">${subjects.map(tile).join('')}</div></section>
 <section class="practice"><div class="wrap exam-pitch">
 <div class="fan" aria-hidden="true"><div class="fan-stage">
 ${['geography','sociology','history'].map((s,i)=>paperSheet(papers.find(p=>p.subject===s&&p.paper==='Paper 1'),i)).join('')}
 <div class="red-check"><svg viewBox="0 0 132 86"><path d="M119 24C103 -4 10 16 9 54C7 92 119 77 122 36C124 10 55 6 33 20M42 45L60 61 94 24" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="tape"></div></div></div>
 <div class="feature-copy"><div class="kicker">${icon('paper',21)} Exam practice</div><h2>Ready for the<br><em>real thing?</em></h2>
 <p>Pick from ${papers.length} official question papers. Check your answers against the mark scheme and find the topics to revisit.</p>
 ${link('papers','Browse past papers'+icon('arrow',20),'btn primary')}</div>
 </div></section>
 <section class="wrap sprint"><div class="sprint-panel">
 <div aria-hidden="true" class="sprint-decor"><span>${sparkle}</span><span>${star()}</span>${heroArt()}</div>
 <div class="sprint-copy"><div class="kicker">${icon('shuffle',20)} Quick shuffle</div><h2>Got five minutes?</h2>
 <p>Try ten random cards from across all four subjects.</p>${link('study/mix','Shuffle 10 cards'+icon('arrow',20),'btn')}</div></div></section></div>`
}
function openFilm(){
 dialog('Deck Eleven in 16 seconds',`<video playsinline controls preload="metadata" poster="assets/trailer-cover.jpg" aria-label="Deck Eleven revision advert" aria-describedby="film-script" src="assets/deck-eleven.mp4"></video><p id="film-script" class="sr">Music plays. Who was Henry VIII’s first wife? Catherine of Aragon. They married in 1509. Explore 719 cards for History, Sociology, Geography and English, switch to dark mode or try 33 past papers with official mark schemes. The QR code opens this homepage.</p><a class="film-link" href="assets/deck-eleven.mp4" download="Deck-Eleven.mp4">Download trailer ${icon('arrow',16)}</a>`,'film');
 pop.querySelector('video').play().catch(()=>{});
}
let stopHome;
function mountHome(page){
 stopHome?.(); stopHome=null;
 if(page!=='home')return;
 const demo=$('.showcase'), turn=$('.quiz-turn'),demoPaper=$('.quiz-paper'),next=$('.peek-next');
 let index=0,answer=false;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 const motion=()=>!reduce.matches;
 function describe(){
   const [subject,q,a,why]=samples[index];
   const text=answer?a+'. '+why:q;
   turn.setAttribute('aria-pressed',String(answer));
   turn.setAttribute('aria-label',text+(answer?' Flip back':' Flip for answer'));
   $('.demo-status').textContent=info[subject].name+'. '+text;
 }
 turn.onclick=()=>{answer=!answer;turn.classList.toggle('is-back',answer);describe()};
 next.onclick=()=>{
   index=(index+1)%samples.length;answer=false;
   turn.style.transition='none';turn.classList.remove('is-back');
   demoPaper.className='quiz-paper '+samples[index][0];
   turn.innerHTML=demoMarkup(index);
   void turn.offsetWidth;turn.style.transition='';
   if (motion()&&demoPaper.animate) demoPaper.animate([{opacity:.25,transform:'translate(10%,2%) rotate(11deg)'},{opacity:1,transform:'rotate(5deg)'}],{duration:300,easing:'cubic-bezier(.23,1,.32,1)'});
   describe()
 };
 const sketch=$('.sketch'),fan=$('.fan'), leafA=$('.leaf-a'),leafB=$('.leaf-b'), star=$('.corner-star'),spark=$('.sparkle'),sprint=$('.sprint'),art=$('.sprint-decor .collage'), sheets=$$('.exam-sheet');
 const clamp=(v)=>Math.max(0,Math.min(1,v));
 let frame=0,watch;
 function draw(){
  frame=0;
  const h=window.innerHeight, pos=demo.getBoundingClientRect(), paper=fan.getBoundingClientRect(), end=sprint.getBoundingClientRect();
  const top=motion()?clamp((window.scrollY-Math.max(0,pos.top+window.scrollY-h*.32))/(pos.height*1.25)):0;
  const spread=motion()?clamp((h-paper.top)/(Math.min(h*.66,paper.height*.96))):1;
  const reveal=motion()?clamp((h-end.top)/Math.min(h*.60,end.height*.84)):1;
  sketch.style.opacity=1-clamp((top-.06)*4);
  leafA.style.transform='rotate('+(-14-top*18)+'deg) translate('+(-8-top*9)+'%,'+top*6+'%)';
  leafB.style.transform='rotate('+(-5-top*7)+'deg) translate(-4%,'+(2+top*6)+'%)';
  star.style.transform='rotate('+(11+top*105)+'deg) translateY('+top*18+'%)';
  spark.style.transform='translateY('+(-top*90)+'%) rotate('+(-13-top*33)+'deg)';
  sheets.forEach((sheet,i)=>{
    const side=[-1,1,0][i];
    sheet.style.transform='translate('+side*spread*38+'%,'+(12*(1-spread)+Math.abs(side)*6)+'%) rotate('+(-4+side*spread*18)+'deg)';
  });
  art.style.transform='translate3d(0,'+((1-reveal)*24)+'%,0) rotate('+(-4+reveal*8)+'deg)';
  $('.red-check').classList.toggle('checked',spread>.76);
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 if('IntersectionObserver' in window){
  watch=new IntersectionObserver(items=>{
    items.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('on-stage');watch.unobserve(target)}})
  },{threshold:0.01});
  for(const el of $$('.tile,.feature-copy,.sprint-panel')){el.classList.add('arrive');watch.observe(el)}
 }
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
 reduce.addEventListener('change',draw);draw();
 stopHome=()=>{cancelAnimationFrame(frame);watch?.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);reduce.removeEventListener('change',draw)}
}
