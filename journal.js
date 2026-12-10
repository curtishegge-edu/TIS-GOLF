let cloudPractice=[],sendPractice=null;
const practiceKey=(r,key)=>'tis.practice.'+practiceOwner+'.'+r+'.'+key;
const practiceTopics=()=>[...skillSlugs,...Object.keys(guideSections)];
function localRows(r,key){try{return JSON.parse(localStorage.getItem(practiceKey(r,key))||'[]')}catch{return []}}
function journalRows(r,key){
 const rows=new Map();
 for(const topic of key?[key]:practiceTopics()){
  for(const [i,row] of localRows(r,topic).entries()){
   if(typeof row==='string')rows.set(topic+i,{topic,legacy:row,time:0});
   else rows.set(row.id,row);
  }
 }
 for(const row of cloudPractice)if(row.profile===r&&(!key||row.topic===key))rows.set(row.id,row);
 return [...rows.values()].sort((a,b)=>b.time-a.time);
}
function drawJournal(root,r,key){
 if(!root)return;
 root.replaceChildren();const prior=new Map();
 for(const row of journalRows(r,key).reverse()){
  const li=document.createElement('li'),link=document.createElement('a');
  link.href=route(r,guideSections[row.topic]??4,row.topic);
  link.textContent=guides[row.topic]?.[0]||technique[skillSlugs.indexOf(row.topic)]?.[0]||'Practice planner';
  li.append(link,' · ');
  if(row.legacy)li.append(row.legacy);
  else{
   li.append(new Date(row.time).toLocaleDateString()+' · '+row.task);
   if(r!==4){const id=JSON.stringify([row.topic,row.task.trim().toLowerCase(),row.conditions.trim().toLowerCase()]);
    const score=row.hits+'/'+row.total;li.append(' · '+row.conditions+' · '+(prior.has(id)?'Previous '+prior.get(id)+' → today ':'')+score);prior.set(id,score)}
  }
  root.prepend(li);
 }
 if(!root.children.length)root.textContent='Your saved practice sessions will appear here.';
}
function practiceLog(r){
 const parent=r===4;
 return '<details><summary>'+(parent?'Add a reflection':'Record a practice result')+'</summary><form id="practice"><label>'+(parent?'What did my child want to tell me today?':'Task, distance and target')+' <input required maxlength="160" name="task"></label>'+(parent?'':'<label>Conditions (surface, slope or wind) <input required maxlength="100" name="conditions"></label><label>Successes <input required type="number" min="0" name="hits"></label><label>Attempts <input required type="number" min="1" name="total"></label>')+'<button>Save</button></form><p>Guest records stay in this browser. Signed-in sessions also try to save to your account.</p><ul id="entries"></ul></details>';
}
function bindLog(r,key){
 const f=document.querySelector('#practice');drawJournal(document.querySelector('#entries'),r,key);
 f.onsubmit=async e=>{
  e.preventDefault();const fields=f.elements;
  if(r!==4&&+fields.hits.value>+fields.total.value){fields.hits.setCustomValidity('Successes cannot exceed attempts');fields.hits.reportValidity();fields.hits.setCustomValidity('');return}
  const row={id:crypto.randomUUID(),time:Date.now(),profile:r,topic:key,task:fields.task.value.trim(),conditions:fields.conditions?.value.trim()||'',hits:Number(fields.hits?.value||0),total:Number(fields.total?.value||0)};
  const owner=practiceOwner;let local=false;
  try{localStorage.setItem(practiceKey(r,key),JSON.stringify([...localRows(r,key),row]));local=true}catch{}
  if(local){drawJournal(document.querySelector('#entries'),r,key);f.reset()}
  try{if(sendPractice)await sendPractice(row);else if(!local)throw Error();if(owner===practiceOwner)statusLine.textContent=sendPractice?'Practice saved to your account.':'Practice saved on this device.'}
  catch{if(owner===practiceOwner)statusLine.textContent=local?'Saved on this device. Account sync is unavailable.':'Could not save this session.'}
 };
}
