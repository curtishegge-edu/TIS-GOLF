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
  const match=location.hash.match(/^#\/([0-4])(?:\/([0-7]))?$/);
  return match?[Number(match[1]),match[2]===undefined?null:Number(match[2])]:[null,null];
}
const links=keys=>keys.map(k=>'<a href="'+sources[k][1]+'">'+sources[k][0]+'</a>').join(' · ');
function render(){
 const [r,s]=locationState();
 if(r===null){ main.innerHTML='<h1>Who are you learning as?</h1><div class="grid">'+roles.map((name,i)=>'<a class="card" href="'+route(i)+'"><strong>'+name+'</strong><small>'+['Plan a practice and give feedback','Learn your first shots','Build consistency','Make competitive decisions','Support your junior golfer'][i]+'</small></a>').join('')+'</div>';return; }
 const history=attempts.filter(a=>a.profile===r&&a.section===0).sort((a,b)=>b.time-a.time);
 main.innerHTML='<div class="bar"><a href="'+(s===null?'#':route(r))+'">'+(s===null?'All profiles':'← Course sections')+'</a><label>Learning as <select id="profile">'+roles.map((x,i)=>'<option value="'+i+'" '+(i===r?'selected':'')+'>'+x+'</option>').join('')+'</select></label></div>';
 main.querySelector('select').onchange=e=>location.hash=route(e.target.value,s===null?undefined:s);
 if(s===null){
 main.insertAdjacentHTML('beforeend','<h1>Your course</h1><article><strong>Quiz progress</strong><p>'+Number(history.length>0)+' of 1 available quiz completed · '+history.length+' attempts'+(history.length?' · Best '+Math.max(...history.map(a=>a.score))+'/5':'')+'</p><progress max="1" value="'+Number(history.length>0)+'"></progress>'+ (history.length?'<details><summary>Attempt history</summary>'+history.map(a=>'<p>Introduction · '+a.score+'/5 · '+new Date(a.time).toLocaleString()+'</p>').join('')+'</details>':'')+'</article><div class="grid">'+sections.map((x,i)=>'<a class="card" href="'+route(r,i)+'"><small>Section '+(i+1)+' · '+(i===0?'Lesson and quiz':i===2||i===4?'Practice activities':'Outline')+'</small><strong>'+x+'</strong>'+outlines[i]+'</a>').join('')+'</div>');return;
 }
 main.insertAdjacentHTML('beforeend','<h1>'+sections[s]+'</h1>');
 if(s===0){
 const l=lessons[r];
 main.insertAdjacentHTML('beforeend','<p class="lead">'+l[0]+'</p><h2>From tee to green</h2><p>A hole normally starts in the teeing area and ends when the ball drops into the cup on the putting green. A round can be 18 holes or fewer. In regular stroke play you add strokes made and penalty strokes (Rules 1.1 and 3.1a).</p><p>In 1457 Scotland’s Parliament banned golf and football to encourage archery practice. That law is the earliest known written mention of golf in Scotland. In 1744 golfers in Leith recorded 13 articles for competition. Other clubs later adapted them.</p><h2>Your lesson</h2><p>'+l[1]+'</p><h3>At school practice</h3><p>'+l[2]+'</p><article><h3>'+l[3]+'</h3><p>'+l[4]+'</p></article><p>'+links(['rules','score','history','articles',r===2||r===3?'strategy':'junior'])+'</p><h2>Check your understanding</h2><div id="quiz"></div>');
 showQuiz(r);
 } else {
 main.insertAdjacentHTML('beforeend','<p class="lead">'+outlines[s]+'</p>');
 if(s===2||s===4)for(const skill of (s===2?skills.slice(0,1):skills.slice(1)))main.insertAdjacentHTML('beforeend','<article><h2>'+skill[0]+'</h2><p>'+skill[r+1]+'</p></article>');
 if(s===6)main.insertAdjacentHTML('beforeend','<p>'+links(Object.keys(sources))+'</p>');
 main.insertAdjacentHTML('beforeend','<p>Full lesson and quiz in development.</p>');
 }
 if(s<7)main.insertAdjacentHTML('beforeend','<p><a class="link" href="'+route(r,s+1)+'">Next · '+sections[s+1]+' →</a></p>');
}
function showQuiz(r){
 const root=document.querySelector('#quiz'),q=quizzes[r],result=sessionResults.get(r);
 if(result){
 root.innerHTML='<h3>Score · '+result.score+'/5</h3>'+q.map(([question,choices,correct,why],i)=>'<p><strong>'+question+'</strong><br>Your answer: '+choices[result.answers[i]]+'<br>Correct answer: '+choices[correct]+'. '+why+'</p>').join('')+'<button>Retry quiz</button>';
 root.querySelector('button').onclick=()=>{sessionResults.delete(r);drafts.delete(r);showQuiz(r);root.querySelector('input').focus()};return;
 }
 const picks=drafts.get(r)||[];
 root.innerHTML='<form>'+q.map(([question,choices],i)=>'<fieldset><legend>'+(i+1)+'. '+question+'</legend>'+choices.map((x,j)=>'<label><input required type="radio" name="q'+i+'" value="'+j+'" '+(picks[i]===j?'checked':'')+'>'+x+'</label>').join('')+'</fieldset>').join('')+'<button>Submit quiz</button></form>';
 const form=root.querySelector('form');
 form.onchange=e=>{picks[Number(e.target.name.slice(1))]=Number(e.target.value);drafts.set(r,picks)};
 form.onsubmit=async e=>{
 e.preventDefault();const button=form.querySelector('button');if(button.disabled)return;button.disabled=true;
 const answers=q.map((_,i)=>Number(form.elements['q'+i].value));
 const record={id:crypto.randomUUID(),profile:r,section:0,score:answers.filter((v,i)=>v===q[i][2]).length,time:Date.now(),answers};
 const epoch=accountEpoch;
 try{await saveAttempt(record);if(epoch!==accountEpoch)return;sessionResults.set(r,record);if(locationState()[0]===r&&locationState()[1]===0)showQuiz(r);statusLine.textContent='Quiz attempt saved.'}
 catch{statusLine.textContent='Could not save your attempt. Check your connection and submit again.';button.disabled=false}
 };
}
let accountEpoch=0;
function resetAccountView(){accountEpoch++;sessionResults.clear();drafts.clear();statusLine.textContent='';render()}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});render();
