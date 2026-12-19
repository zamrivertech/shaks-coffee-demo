import {firebaseConfig} from './firebase-config.js';
export const configurado=Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
let auth=null,db=null,api=null,privateRef=null,offPrivate=null,offOrders=null;
export async function prepararFirebase(){
 if(!configurado)throw Error('Configuração Firebase em falta.');
 if(api)return {auth,db,api};
 const [appModule,authModule,dbModule]=await Promise.all([
  import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'),
  import('https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js'),
  import('https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js')]);
 api={...authModule,...dbModule};
 const app=appModule.getApps().length?appModule.getApp():appModule.initializeApp(firebaseConfig);
 auth=authModule.getAuth(app);db=dbModule.getFirestore(app);
 privateRef=dbModule.doc(db,'demos','shaks-coffee');
 return {auth,db,api};
}
export async function ligarFirebase(email,senha,onData){
 await prepararFirebase();
 await api.signInWithEmailAndPassword(auth,email,senha);
 if(auth.currentUser.uid!=='XWxjr2kgfpQSEleJApYSfr9OEl03')throw Error('Esta sincronização privada é reservada ao proprietário.');
 offPrivate?.();offPrivate=api.onSnapshot(privateRef,s=>{if(s.exists()&&s.data().estado)onData(s.data().estado);},e=>onData(null,e));
}
// O frontend de clientes usa APENAS o catálogo público e os seus próprios pedidos.
// Esta função foi intencionalmente desativada para evitar expor o documento privado.
export async function ligarVisitanteFirebase(){throw Error('Utilize cliente.html para encomendas online seguras.');}
export async function guardarRemoto(transform){
 if(!api||auth.currentUser?.uid!=='XWxjr2kgfpQSEleJApYSfr9OEl03')throw Error('Proprietário Firebase não autenticado.');
 return api.runTransaction(db,async tx=>{
  const snap=await tx.get(privateRef);if(!snap.exists())throw Error('Inicialize o documento do proprietário.');
  const novo=structuredClone(snap.data().estado);
  const res=transform(novo);if(res===false)return false;
  tx.update(privateRef,{estado:novo,atualizadoEm:new Date().toISOString()});return true;
 });
}
export async function iniciarRemoto(estado){
 if(!api||auth.currentUser?.uid!=='XWxjr2kgfpQSEleJApYSfr9OEl03')throw Error('Proprietário Firebase não autenticado.');
 const snap=await api.getDoc(privateRef);
 if(!snap.exists())await api.setDoc(privateRef,{estado,atualizadoEm:new Date().toISOString()});
}
export function ouvirEncomendasOnline(cb){
 if(!api||auth.currentUser?.uid!=='XWxjr2kgfpQSEleJApYSfr9OEl03')throw Error('Acesso reservado ao proprietário.');
 offOrders?.();offOrders=api.onSnapshot(api.collection(db,'pedidos_online_demo'),snap=>cb(snap.docs.map(s=>({id:s.id,...s.data()}))),e=>cb(null,e));
}
export async function publicarCatalogo(dados){
 if(!api||auth.currentUser?.uid!=='XWxjr2kgfpQSEleJApYSfr9OEl03')throw Error('Acesso reservado ao proprietário.');
 const produtos=dados.produtos.filter(p=>p.ativo).map(p=>({id:p.id,nome:p.nome,cat:p.cat,preco:Number(p.preco),emoji:p.emoji||'🍽️'}));
 const zonas=dados.zonas.map(z=>({id:z.id,nome:z.nome,taxa:Number(z.taxa),minutos:Number(z.minutos)}));
 await api.setDoc(api.doc(db,'publico','catalogo'),{produtos,zonas,atualizadoEm:new Date().toISOString()});
}
export async function estadoEncomendaOnline(id,estado){
 if(!api||auth.currentUser?.uid!=='XWxjr2kgfpQSEleJApYSfr9OEl03')return;
 await api.updateDoc(api.doc(db,'pedidos_online_demo',id),{estado,atualizadoEm:new Date().toISOString()});
}
export async function desligarFirebase(){offPrivate?.();offOrders?.();offPrivate=null;offOrders=null;if(auth&&api)await api.signOut(auth)}
