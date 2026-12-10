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
const route=(r,s)=>'#/'+r+(s===undefined?'':'/'+s);
function locationState(){
  const match=location.hash.match(/^#\/([0-4])(?:\/([0-8]))?$/);
  return match?[Number(match[1]),match[2]===undefined?null:Number(match[2])]:[null,null];
}
const links=keys=>keys.map(k=>'<a href="'+sources[k][1]+'">'+sources[k][0]+'</a>').join(' · ');
function render(){
 const [r,s]=locationState();
 if(r===null){ main.innerHTML='<section class="course-intro"><img class="team-mark" src="golf-team.webp" alt="TIS Golf team"><div><h1>TIS Golf Training Course</h1><p>Learn how to play a hole, practise your shots and keep score. Coaches and families can follow their own lessons to support junior golfers on the range and on the course.</p><div class="athletics-credit"><img src="tigers-athletics.webp" alt=""><span>Part of TIS Tigers Athletics</span></div></div></section><h2>Who are you learning as?</h2><div class="grid">'+roles.map((name,i)=>'<a class="card" href="'+route(i)+'"><strong>'+name+'</strong><small>'+['Plan a practice and give feedback','Learn your first shots','Build consistency','Make competitive decisions','Support your junior golfer'][i]+'</small></a>').join('')+'</div>';return; }
 const history=attempts.filter(a=>a.profile===r).sort((a,b)=>b.time-a.time);
 const completed=new Set(history.map(a=>a.section));
 main.innerHTML='<div class="bar"><a href="'+(s===null?'#':route(r))+'">'+(s===null?'All profiles':'← Course sections')+'</a><label>Learning as <select id="profile">'+roles.map((x,i)=>'<option value="'+i+'" '+(i===r?'selected':'')+'>'+x+'</option>').join('')+'</select></label></div>';
 main.querySelector('select').onchange=e=>location.hash=route(e.target.value,s===null?undefined:s);
 if(s===null){
 const cards = sectionOrder.map((id, position) =>
   '<a class="card" href="' + route(r, id) + '"><strong>' + sections[id] + '</strong>' +
   '<small>Section ' + (position + 1) + ' · ' + (completed.has(id) ? 'Completed' : 'Lesson and quiz') +
   '</small><div>' + outlines[id] + '</div></a>'
 ).join('');
 const progress = '<article><strong>Quiz progress</strong><p>'+completed.size+' of '+sections.length+' quizzes completed · '+history.length+' attempts'+(history.length?' · Best '+Math.max(...history.map(a=>a.score))+'/5':'')+'</p><progress max="'+sections.length+'" value="'+completed.size+'"></progress>'+ (history.length?'<details><summary>Attempt history</summary>'+history.map(a=>'<p>'+sections[a.section]+' · '+a.score+'/5 · '+new Date(a.time).toLocaleString()+'</p>').join('')+'</details>':'')+'</article>';
 main.insertAdjacentHTML('beforeend', '<h1>Your course</h1><div class="grid">' + cards + '</div>' + progress);
 return;
 }
 main.insertAdjacentHTML('beforeend','<h1>'+sections[s]+'</h1>');
 if(s===0){
 const l=lessons[r];
 main.insertAdjacentHTML('beforeend','<p class="lead">'+l[0]+'</p><h2>From tee to green</h2><p>A hole normally starts in the teeing area and ends when the ball drops into the cup on the putting green. A round can be 18 holes or fewer. In regular stroke play you add strokes made and penalty strokes (Rules 1.1 and 3.1a).</p><p>In 1457 Scotland’s Parliament banned golf and football to encourage archery practice. That law is the earliest known written mention of golf in Scotland. In 1744 golfers in Leith recorded 13 articles for competition. Other clubs later adapted them.</p><h2>Follow a ball around a hole</h2><p>The fairway is the shorter grass along the main route. Rough is longer grass beside it. A bunker is a specially prepared area of sand. As you walk a hole, notice how each surface changes the next task. A ball on the green can roll all the way to the cup. A ball outside the green may need a short flight before it rolls. At the driving range you can repeat one type of shot. On the course you play the next shot from the situation the previous one created.</p><h2>Your lesson</h2><p>'+l[1]+'</p><h3>At school practice</h3><p>'+l[2]+'</p><article><h3>'+l[3]+'</h3><p>'+l[4]+'</p></article><p>'+links(['rules','score','history','articles',r===2||r===3?'strategy':'junior'])+'</p><h2>Check your understanding</h2><p>Choose the best answer for each question or situation.</p><div id="quiz"></div>');
 } else {
 const lesson=workshops[s][r];
 const paragraph=(title,body)=>'<h3>'+title+'</h3><p>'+body+'</p>';
 const fundamentals=readings[s].map(([title,body])=>paragraph(title,body)).join('');
 const flightDiagram='<figure aria-label="Chip shot diagram"><svg viewBox="0 0 400 115" width="100%" style="max-width:550px" role="img" aria-label="Side view: the chip flies to its first bounce, then rolls along the green to a finish zone"><rect x="294" y="65" width="90" height="25" fill="#f7dfe0"/><path d="M15 90 H385" stroke="#222"/><path d="M24 86 Q96 0 167 86" fill="none" stroke="#c1282e" stroke-width="3"/><path d="M167 86 H337" stroke="#222" stroke-width="3" stroke-dasharray="6 4"/><circle cx="167" cy="86" r="4" fill="#c1282e"/><text x="50" y="37">Flight</text><text x="190" y="76">Rollout</text><text x="126" y="110">First bounce</text><text x="312" y="58">Finish</text></svg><figcaption>For a chip, choose both a first-bounce spot and a finish zone. The example shows the two parts of the shot. Distances vary with the club and surface.</figcaption></figure>';
 const stations=s===4?technique.map(([title,body],i)=>'<article>'+paragraph(title,body)+(i===1?flightDiagram:'')+paragraph(['Try this with your group','Your first practice game','Work on consistency','Put it to the test','Try this with your child'][r],skills[i+1][r+1])+'</article>').join(''):'';
 const decisions=lesson.cases.map(([scene,action,why])=>paragraph(scene,action+'. '+why)).join('');
 main.insertAdjacentHTML('beforeend','<p class="lead">'+lesson.goal+'</p>'+fundamentals+stations+
 (s===2?paragraph('Practice game',skills[0][r+1]):'')+
 '<h2>At team practice</h2>'+decisions+'<article>'+paragraph('Try it at your next session',lesson.activity)+'</article><p>'+links(referencesBySection[s])+'</p><h2>Check your understanding</h2><p>Choose the best answer for each question or situation.</p><div id="quiz"></div>');
 }
 showQuiz(r,s);
 const next=sectionOrder[sectionOrder.indexOf(s)+1];
 if(next!==undefined)main.insertAdjacentHTML('beforeend','<p><a class="link" href="'+route(r,next)+'">Next · '+sections[next]+' →</a></p>');
}
function sectionQuestions(role,section){
 if(section===0)return quizzes[role];
 const cases=workshops[section][role].cases;
 return cases.map(([scene,correct,explanation],i)=>{
   const alternatives=[1,2,3].map(offset=>cases[(i+offset)%cases.length][1]);
   const answerIndex=(section+role+i)%4;
   alternatives.splice(answerIndex,0,correct);
   return [scene,alternatives,answerIndex,explanation];
 });
}
function showQuiz(r,s){
 const key=r+'/'+s;
 const root=document.querySelector('#quiz'),q=sectionQuestions(r,s),result=sessionResults.get(key);
 if(result){
 root.innerHTML='<h3>Score · '+result.score+'/5</h3>'+q.map(([question,choices,correct,why],i)=>'<p><strong>'+question+'</strong><br>Your answer: '+choices[result.answers[i]]+'<br>Correct answer: '+choices[correct]+'. '+why+'</p>').join('')+'<button>Retry quiz</button>';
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
 try{await saveAttempt(record);if(epoch!==accountEpoch)return;sessionResults.set(key,record);if(locationState()[0]===r&&locationState()[1]===s)showQuiz(r,s);statusLine.textContent='Quiz attempt saved.'}
 catch{
   if(epoch!==accountEpoch)return;
   sessionResults.set(key,record);
   if(locationState()[0]===r&&locationState()[1]===s)showQuiz(r,s);
   statusLine.textContent='Your score is shown for this session. Progress could not be saved. Check the connection or ask the course administrator to check the Firestore rules.';
 }
 };
}
let accountEpoch=0;
function resetAccountView(){accountEpoch++;sessionResults.clear();drafts.clear();statusLine.textContent='';render()}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});render();
