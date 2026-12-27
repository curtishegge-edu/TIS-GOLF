const main=document.querySelector('main'), statusLine=document.querySelector('#status');
const guestKey='schoolGolf.guest.v1';
let guest=[];
try { guest=JSON.parse(localStorage.getItem(guestKey)||'[]'); } catch {}
let attempts=guest, saveAttempt=async record=>{
  const next=[...guest,record];
  localStorage.setItem(guestKey,JSON.stringify(next));
  guest=next; attempts=guest;
};
const sessionResults=new Map(), drafts=new Map();
const route=(r,s,key)=>'#/'+r+(s===undefined?'':'/'+s)+(key?'/'+key:'');
function locationState(){
  const match=location.hash.match(/^#\/([0-4])(?:\/(10|[0-9]))?(?:\/([a-z-]+))?$/);
  return match?[Number(match[1]),match[2]===undefined?null:Number(match[2]),match[3]]:[null,null];
}
const links=keys=>keys.map(k=>'<a href="'+sources[k][1]+'">'+sources[k][0]+'</a>').join(' · ');
function journalDownloads(){
 return '<article id="performance-journal"><h2>Golf Performance Journal</h2><p>Plan, train, play and reflect with the TIS Golf 2027 journal: 24 practice records, eight round records, Full Swing launch-monitor tracking, progress reviews and drills.</p><nav class="field-links" aria-label="Golf Performance Journal downloads"><a class="card" href="TIS-Golf-Performance-Journal-A5.pdf" download><strong>Download A5 journal</strong><small>Students · 104 pages · PDF</small></a><a class="card" href="TIS-Golf-Performance-Journal-A4-Cut-and-Stack.pdf" download><strong>Download A4 print version</strong><small>Coaches · 26 duplex sheets · PDF</small></a><a class="card" href="TIS-Golf-Print-Guide.pdf" download><strong>Photocopier print guide</strong><small>One-page printing and binding instructions</small></a></nav></article>';
}
function render(){
 const [r,s,key]=locationState();
 if(r===null){ main.innerHTML='<section class="course-intro"><div><h1>TIS Golf Training Course</h1><p>Welcome to TIS Golf. If you’re picking up a club for the first time, we’ll walk you through your first practice and your first hole. If you already play, you’ll find drills to sharpen your shots and learn how to choose a club and target under pressure. Coaches can plan team practices, and parents can learn what to expect when their child steps onto the first tee.</p><div class="athletics-credit"><img src="tigers-athletics.webp" alt=""><span>Part of TIS Tigers Athletics</span></div></div></section><h2>Who are you learning as?</h2><div class="grid">'+roles.map((name,i)=>'<a class="card" href="'+route(i)+'"><strong>'+name+'</strong><small>'+['Plan a practice and give feedback','Learn your first shots','Build consistency','Make competitive decisions','Support your junior golfer'][i]+'</small></a>').join('')+'</div>'+journalDownloads();return; }
 const history=attempts.filter(a=>a.profile===r && quizBank[a.section]).sort((a,b)=>b.time-a.time);
 const completed=new Set(history.map(a=>a.section));
 main.innerHTML='<div class="bar"><a href="'+(s===null?'#':route(r))+'">'+(s===null?'All profiles':'← Course sections')+'</a><label>Learning as <select id="profile">'+roles.map((x,i)=>'<option value="'+i+'" '+(i===r?'selected':'')+'>'+x+'</option>').join('')+'</select></label></div>';
 main.querySelector('#profile').onchange=e=>location.hash=route(e.target.value,s===null?undefined:s,key);
 if(s===null){
 const cards = sectionOrder.map((id, position) =>
   '<a class="card" href="' + route(r, id) + '"><strong>' + sections[id] + '</strong>' +
   '<small>Section ' + (position + 1) + ' · ' + (id===testId ? 'Practical assessment · 60 points per player' : completed.has(id) ? 'Latest quiz '+history.find(a=>a.section===id).score+'/5' : 'Lesson and quiz') +
   '</small><div>' + outlines[id] + '</div></a>'
 ).join('');
 const progress = '<article><strong>Quiz progress</strong><p>'+completed.size+' of '+quizBank.filter(Boolean).length+' quizzes submitted · '+history.length+' attempts'+'</p><progress max="'+quizBank.filter(Boolean).length+'" value="'+completed.size+'"></progress>'+ (history.length?'<details><summary>Attempt history</summary>'+history.map(a=>'<p>'+sections[a.section]+' · '+a.score+'/5 · '+new Date(a.time).toLocaleString()+'</p>').join('')+'</details>':'')+'</article>';
 main.insertAdjacentHTML('beforeend', '<h1>Your course</h1>'+fieldLink(r,destinations[r],starts[r])+'<h2>What are you practising today?</h2><nav class="field-links"><a class="card" href="'+route(r,2)+'">Mental game</a>'+skillSlugs.map((key,i)=>fieldLink(r,key,technique[i][0])).join('')+ '<a class="card" href="'+route(r,testId)+'">Golf Skills Test</a></nav>'+journalDownloads()+'<h2>Course sections</h2><div class="grid">' + cards + '</div>' + progress+'<article><h2>My practice</h2><ul id="journal"></ul></article>');drawJournal(document.querySelector('#journal'),r);
 return;
 }
 if(key){main.insertAdjacentHTML('beforeend','<p><a href="'+route(r,s)+'">'+sections[s]+'</a></p>');if(fieldPage(r,s,key))return}
 main.insertAdjacentHTML('beforeend','<h1>'+sections[s]+'</h1>');
 main.insertAdjacentHTML('beforeend',fieldMenu(r,s));
 const paragraph=(title,body)=>'<h3>'+title+'</h3><p>'+body+'</p>';
 const opening=s===testId||s===etiquetteId?"":paragraph(...profileReadings[s][r]);
 if(s===0){
 const l=lessons[r];
 main.insertAdjacentHTML('beforeend','<p class="lead">'+l[0]+'</p>'+opening+'<details><summary>A short history of golf</summary><p>A Scottish law from 1457 gives us an early written record of golf. In 1744 golfers in Leith recorded 13 articles for competition. Today players use the Rules of Golf published by The R&amp;A and USGA.</p></details><h2>Your lesson</h2><p>'+l[1]+'</p><h3>At school practice</h3><p>'+l[2]+'</p><article><h3>'+l[3]+'</h3><p>'+l[4]+'</p></article><p>'+links(['rules','score','history','articles',r===2||r===3?'strategy':'junior'])+'</p><h2>Check your understanding</h2><p>Choose the best answer for each question or situation.</p><div id="quiz"></div>');
 } else if(s===etiquetteId){
  main.insertAdjacentHTML('beforeend',etiquettePage(r));
 } else if(s===testId){
  main.insertAdjacentHTML('beforeend',skillsTest(r));
 } else {
 const lesson=workshops[s][r];
 const resource=s===6?'<article>'+paragraph(...resourceCards[r])+'</article>':'';
 const flightDiagram='<figure aria-label="Chip shot diagram"><svg viewBox="0 0 400 115" width="100%" style="max-width:550px" role="img" aria-label="Side view: the chip flies to its first bounce, then rolls along the green to a finish zone"><rect x="294" y="65" width="90" height="25" fill="#f7dfe0"/><path d="M15 90 H385" stroke="#222"/><path d="M24 86 Q96 0 167 86" fill="none" stroke="#c1282e" stroke-width="3"/><path d="M167 86 H337" stroke="#222" stroke-width="3" stroke-dasharray="6 4"/><circle cx="167" cy="86" r="4" fill="#c1282e"/><text x="50" y="37">Flight</text><text x="190" y="76">Rollout</text><text x="126" y="110">First bounce</text><text x="312" y="58">Finish</text></svg><figcaption>For a chip, choose both a first-bounce spot and a finish zone. The example shows the two parts of the shot. Distances vary with the club and surface.</figcaption></figure>';
 const stations=s===4?technique.map(([title],i)=>'<article>'+paragraph(title,shotInstruction[i][r])+(i===1?flightDiagram:'')+paragraph(['Try this with your group','Your first practice game','Work on consistency','Put it to the test','Try this with your child'][r],skills[i+1][r+1])+'</article>').join(''):'';
 
 main.insertAdjacentHTML('beforeend','<p class="lead">'+lesson.goal+'</p>'+opening+resource+stations+
 (s===2?paragraph('Practice game',skills[0][r+1]):'')+
 '<article>'+paragraph('Try it at your next session',lesson.activity)+'</article><p>'+links(referencesBySection[s])+'</p><h2>Check your understanding</h2><p>Choose the best answer for each question or situation.</p><div id="quiz"></div>');
 }
 if(s===fitnessId)document.querySelector('#quiz').previousElementSibling.previousElementSibling.insertAdjacentHTML('beforebegin',warmup);
 if(quizBank[s])showQuiz(r,s);
 const next=sectionOrder[sectionOrder.indexOf(s)+1];
 if(next!==undefined)main.insertAdjacentHTML('beforeend','<p><a class="link" href="'+route(r,next)+'">Next · '+sections[next]+' →</a></p>');
}
function sectionQuestions(role,section){
 return quizBank[section][role];
}
function showQuiz(r,s){
 const key=r+'/'+s;
 const root=document.querySelector('#quiz'),q=sectionQuestions(r,s),result=sessionResults.get(key);
 if(result){
 root.innerHTML='<h3>Score · '+result.score+'/5</h3>'+q.map(([question,choices,correct,why],i)=>'<p><strong>'+question+'</strong><br>Your answer: '+choices[result.answers[i]]+'<br>Correct answer: '+choices[correct]+'<br>'+why+'</p>').join('')+'<button>Retry quiz</button>';
 root.querySelector('button').onclick=()=>{sessionResults.delete(key);drafts.delete(key);showQuiz(r,s);root.querySelector('input').focus()};return;
 }
 const picks=drafts.get(key)||[];
 root.innerHTML='<form>'+q.map(([question,choices],i)=>'<fieldset><legend>'+(i+1)+'. '+question+'</legend>'+choices.map((x,j)=>'<label><input required type="radio" name="q'+i+'" value="'+j+'" '+(picks[i]===j?'checked':'')+'>'+x+'</label>').join('')+'</fieldset>').join('')+'<button>Submit quiz</button></form>';
 const form=root.querySelector('form');
 form.onchange=e=>{picks[Number(e.target.name.slice(1))]=Number(e.target.value);drafts.set(key,picks)};
 form.onsubmit=async e=>{
 e.preventDefault();const button=form.querySelector('button');if(button.disabled)return;button.disabled=true;
 const answers=q.map((_,i)=>Number(form.elements['q'+i].value));
 const record={id:crypto.randomUUID(),profile:r,section:s,score:answers.filter((v,i)=>v===q[i][2]).length,time:Date.now(),answers};
 const epoch=accountEpoch;
 try{await saveAttempt(record);if(epoch!==accountEpoch)return;sessionResults.set(key,record);if(locationState()[0]===r&&locationState()[1]===s&&document.querySelector('#quiz'))showQuiz(r,s);statusLine.textContent='Quiz attempt saved.'}
 catch{
   if(epoch!==accountEpoch)return;
   sessionResults.set(key,record);
   if(locationState()[0]===r&&locationState()[1]===s&&document.querySelector('#quiz'))showQuiz(r,s);
   statusLine.textContent='Your score is shown for this session. Progress could not be saved. Check the connection or ask the course administrator to check the Firestore rules.';
 }
 };
}
let accountEpoch=0;
function resetAccountView(){accountEpoch++;sessionResults.clear();drafts.clear();statusLine.textContent='';render()}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});render();
