import {firebaseConfig} from './firebase-config.js';
export const configurado=!!(firebaseConfig.apiKey&&firebaseConfig.projectId&&firebaseConfig.appId);
let auth=null,firestore=null,ref=null,unsub=null,api=null;
async function preparar(){
 if(!configurado)throw new Error('Preencha firebase-config.js.');
 if(api)return;
 const [a,b,c]=await Promise.all([
  import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),
  import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js'),
  import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js')]);
 api={...b,...c};const app=a.initializeApp(firebaseConfig);auth=b.getAuth(app);firestore=c.getFirestore(app);ref=c.doc(firestore,'demos','shaks-coffee');
}
async function ouvir(onData){unsub?.();unsub=api.onSnapshot(ref,s=>{if(s.exists()&&s.data().estado)onData(s.data().estado)},e=>onData(null,e))}
export async function ligarFirebase(email,senha,onData){await preparar();await api.signInWithEmailAndPassword(auth,email,senha);await ouvir(onData)}
export async function ligarVisitanteFirebase(onData){await preparar();await api.signInAnonymously(auth);await ouvir(onData)}
export async function guardarRemoto(transform){if(!api)throw new Error('Firebase não ligado.');return api.runTransaction(firestore,async tx=>{const snap=await tx.get(ref);if(!snap.exists())throw new Error('Inicie a base de demonstração com uma conta de gestor.');const novo=structuredClone(snap.data().estado);const res=transform(novo);if(res===false)return false;tx.update(ref,{estado:novo,atualizadoEm:new Date().toISOString()});return true})}
export async function iniciarRemoto(estado){if(!api)throw new Error('Firebase não ligado.');const snap=await api.getDoc(ref);if(!snap.exists())await api.setDoc(ref,{estado,atualizadoEm:new Date().toISOString()})}
export async function desligarFirebase(){unsub?.();unsub=null;if(auth)await api.signOut(auth)}
