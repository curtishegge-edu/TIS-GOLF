const identity=document.querySelector('#identity'),authButton=document.querySelector('#auth');
let accountUser=null;
function updateIdentity(){
 identity.textContent=accountUser?(accountUser.displayName||'Google account'):
  locationState()[0]===null?'Joining as a guest? Stay on this page and choose a learning profile below.':'Learning as a guest';
}
updateIdentity();
window.addEventListener('hashchange',updateIdentity);
const guestSave=saveAttempt;
async function connectAccount(){
 const base='https://www.gstatic.com/firebasejs/11.10.0/';
 const [appSdk,authSdk,dbSdk]=await Promise.all(['app','auth','firestore'].map(name=>import(base+'firebase-'+name+'.js')));
 const app=appSdk.initializeApp(window.golfFirebaseConfig),auth=authSdk.getAuth(app),db=dbSdk.getFirestore(app);
 await authSdk.setPersistence(auth,authSdk.browserSessionPersistence);
 let unsubscribe=()=>{};
 authSdk.onAuthStateChanged(auth,user=>{
  unsubscribe();unsubscribe=()=>{};authButton.hidden=false;
  authButton.textContent=user?'Sign out':'Sign in with Google';
  accountUser=user;updateIdentity();
  authButton.onclick=async()=>{
   try{if(user)await authSdk.signOut(auth);else await authSdk.signInWithPopup(auth,new authSdk.GoogleAuthProvider())}
   catch{statusLine.textContent='Sign-in change did not finish. Check the browser popup setting and try again.'}
  };
  cloudPractice=[];sendPractice=null;practiceOwner=user?user.uid:'guest';attempts=user?[]:guest;saveAttempt=guestSave;resetAccountView();
  if(!user)return;
  const epoch=accountEpoch,collection=dbSdk.collection(db,'learners',user.uid,'attempts');
  saveAttempt=record=>dbSdk.setDoc(dbSdk.doc(collection,record.id),record);
  const records=dbSdk.collection(db,'learners',user.uid,'practice');
  sendPractice=row=>dbSdk.setDoc(dbSdk.doc(records,row.id),row);
  const stopPractice=dbSdk.onSnapshot(records,snapshot=>{
   if(epoch!==accountEpoch)return;cloudPractice=snapshot.docs.map(d=>d.data());
   const [r,,key]=locationState();drawJournal(document.querySelector('#journal'),r);drawJournal(document.querySelector('#entries'),r,key);
  },()=>{if(epoch===accountEpoch)statusLine.textContent='Practice history is available on this device. Cloud practice sync is unavailable.'});
  const stopQuiz=dbSdk.onSnapshot(collection,snapshot=>{
   if(epoch!==accountEpoch)return;
   attempts=snapshot.docs.map(d=>d.data());
   if(locationState()[1]===null)render();
  },()=>{if(epoch===accountEpoch)statusLine.textContent='Cloud history could not load. Check your connection or contact the course administrator.'});
  unsubscribe=()=>{stopPractice();stopQuiz()};
 });
}
if(window.golfFirebaseConfig)connectAccount().catch(()=>{statusLine.textContent='Google sign-in is unavailable. Guest practice is available on this browser.'});
