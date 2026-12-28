import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore, collection, doc, onSnapshot, setDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

export function connect(config, handlers) {
  const app = initializeApp(config), auth = getAuth(app), db = getFirestore(app);
  let currentUser = null, generation = 0, unsubs = [];
  let daily = {}, measurements = [], loadedDaily = false, loadedMeasurements = false, cacheDaily = false, cacheMeasurements = false;
  function clean() {
    generation++;
    unsubs.forEach(fn => fn());
    unsubs = [];
    daily = {}; measurements = []; loadedDaily = false; loadedMeasurements = false;
  }
  function emit() {
    if (loadedDaily && loadedMeasurements && currentUser) {
      handlers.onData({daily:{...daily},measurements:measurements.slice()}, cacheDaily || cacheMeasurements);
    }
  }
  function userCollection(name) {
    if (!currentUser) throw new Error('No autenticado');
    return collection(db, 'users', currentUser.uid, name);
  }
  onAuthStateChanged(auth, user => {
    clean();
    currentUser = user;
    handlers.onAuth(user);
    if (!user) return;
    const g = generation;
    const handleError = () => { if (g === generation) handlers.onError(); };
    unsubs.push(onSnapshot(userCollection('daily'), {includeMetadataChanges:true}, snap => {
      if (g !== generation) return;
      daily = {};
      snap.forEach(d => { daily[d.id] = d.data(); });
      cacheDaily = snap.metadata.fromCache;
      loadedDaily = true;
      emit();
    }, handleError));
    unsubs.push(onSnapshot(userCollection('measurements'), {includeMetadataChanges:true}, snap => {
      if (g !== generation) return;
      measurements = [];
      snap.forEach(d => { measurements.push({...d.data(), date:d.id}); });
      cacheMeasurements = snap.metadata.fromCache;
      loadedMeasurements = true;
      emit();
    }, handleError));
  }, handlers.onError);
  return {
    login:(email,password)=>signInWithEmailAndPassword(auth,email,password),
    logout:()=>signOut(auth),
    writeDaily:(date,record)=>setDoc(doc(userCollection('daily'),date),record),
    deleteDaily:date=>deleteDoc(doc(userCollection('daily'),date)),
    writeMeasurement:(date,record)=>setDoc(doc(userCollection('measurements'),date),record)
  };
}
