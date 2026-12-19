import {prepararFirebase} from './firebase.js';
const $=q=>document.querySelector(q), app=$('#clienteApp');
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mt=n=>new Intl.NumberFormat('pt-MZ',{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n||0))+' MT';
let db,api,auth,user=null,menu={produtos:[],zonas:[]},carrinho=[],pedidos=[],authMode='login',erro='',offOrders=null,authReady=false;
const aviso=(s)=>{erro=s;render();};
function cab(){return `<div class="client-header"><img src="assets/shaks-logo.png" alt="Shaks Coffee"><div><strong>Encomendas online</strong><small>DEMONSTRAÇÃO · sem pagamentos reais</small></div><a href="index.html" class="btn secondary">Gestão</a></div>`;}
function btn(label,a,extra=''){return `<button class="btn" data-action="${a}" ${extra}>${label}</button>`}
function render(){
 const total=carrinho.reduce((a,r)=>a+r.qtd*(menu.produtos.find(p=>p.id===r.id)?.preco||0),0);
 app.innerHTML=`${cab()}<div class="client-content">${erro?`<div class="notice">${esc(erro)}</div>`:''}
 <div class="client-intro"><h1>O sabor da Shaks Coffee, onde estiver.</h1><p>Encomende online, acompanhe o estado e escolha entrega ou levantamento. Produtos e pagamentos fictícios.</p></div>
 <div class="grid2 client-layout"><section class="card"><h2>Menu</h2>${menu.produtos.length?`<div class="grid2">${menu.produtos.map(p=>`<button class="product" data-action="add" data-id="${esc(p.id)}"><div class="photo">${esc(p.emoji||'🍽️')}</div><div class="info"><strong>${esc(p.nome)}</strong><small>${esc(p.cat)} · ${mt(p.preco)}</small></div></button>`).join('')}</div>`:'<p class="muted">O catálogo ainda não foi publicado pelo proprietário. Consulte a área de gestão.</p>'}</section>
 <section class="card"><h2>Carrinho</h2>${carrinho.length?carrinho.map(r=>{const p=menu.produtos.find(p=>p.id===r.id);return `<div class="cartline"><span>${esc(p?.nome||r.id)}<br><small>${mt(p?.preco||0)} × ${r.qtd}</small></span><div class="row">${btn('−','menos',`data-id="${esc(r.id)}"`)}<b>${r.qtd}</b>${btn('+','add',`data-id="${esc(r.id)}"`)}</div></div>`}).join(''):'<p class="muted">Selecione produtos no menu.</p>'}
 <div class="summary">Produtos: <b>${mt(total)}</b></div>
 ${user?`<p class="notice">Sessão: ${esc(user.email)} ${btn('Sair','logout')}</p><form id="checkout"><div class="formgrid"><div class="field"><label>Nome</label><input name="nome" maxlength="100" required></div><div class="field"><label>Telefone</label><input name="telefone" maxlength="35" required></div><div class="field"><label>Tipo de pedido</label><select name="tipo"><option value="entrega">Entrega</option><option value="levantamento">Levantamento</option></select></div><div class="field"><label>Zona</label><select name="zona">${menu.zonas.map(z=>`<option value="${esc(z.id)}">${esc(z.nome)} · ${mt(z.taxa)} · ${z.minutos} min (estimativa)</option>`).join('')}</select></div><div class="field"><label>Morada / referência</label><input name="morada" maxlength="240" placeholder="Ex.: bairro, rua, ponto de referência"></div><div class="field"><label>Pagamento (confirmação manual)</label><select name="metodo"><option value="mpesa">M-Pesa</option><option value="emola">e-Mola</option><option value="numerario">Numerário na entrega</option></select></div></div><p class="tiny">A taxa de entrega será confirmada pelo restaurante. Não introduza dados reais neste demo.</p><button class="btn" ${!carrinho.length?'disabled':''}>Enviar encomenda</button></form>`:
 `<div class="notice">Para encomendar online, registe-se ou entre com uma conta Firebase. Pode consultar o menu sem entrar.</div><form id="authForm"><h3>${authMode==='signup'?'Criar conta':'Entrar'}</h3><div class="field"><label>Email</label><input name="email" type="email" required></div><div class="field"><label>Palavra-passe</label><input name="senha" type="password" minlength="6" required></div><button class="btn">${authMode==='signup'?'Registar':'Entrar'}</button> ${btn(authMode==='signup'?'Já tenho conta':'Criar conta','toggle-auth')}</form>`}
 </section></div>
 ${user?`<section class="card"><h2>As minhas encomendas</h2>${pedidos.length?pedidos.map(o=>`<div class="cartline"><div><strong>Pedido ${esc(o.id)}</strong><br><small>${new Date(o.criadoEm).toLocaleString('pt-PT')} · ${esc(o.tipo)}</small></div><span class="badge">${esc(o.estado)}</span></div>`).join(''):'<p class="muted">Ainda não tem encomendas.</p>'}</section>`:''}
 <p class="tiny">DEMONSTRAÇÃO — valores, moradas, pagamentos e prazos não constituem serviços comerciais.</p></div>`;
}
async function carregar(){try{
 const sdk=await prepararFirebase();({api,db,auth}=sdk);
 api.onAuthStateChanged(auth,u=>{user=u;authReady=true;offOrders?.();offOrders=null;if(u){const q=api.query(api.collection(db,'pedidos_online_demo'),api.where('uid','==',u.uid));offOrders=api.onSnapshot(q,s=>{pedidos=s.docs.map(x=>({id:x.id,...x.data()})).sort((a,b)=>b.criadoEm.localeCompare(a.criadoEm));render()},e=>aviso('Não foi possível consultar os pedidos: '+e.message));}else pedidos=[];render();});
 api.onSnapshot(api.doc(db,'publico','catalogo'),snap=>{menu=snap.exists()?snap.data():{produtos:[],zonas:[]};render()},e=>aviso('Catálogo: '+e.message));
 }catch(e){aviso('Firebase indisponível: '+e.message)}}
app.addEventListener('click',async ev=>{const b=ev.target.closest('[data-action]');if(!b)return;ev.preventDefault();const a=b.dataset.action,pid=b.dataset.id;
 try{if(a==='toggle-auth'){authMode=authMode==='login'?'signup':'login';erro='';render()}
 else if(a==='add'){const e=carrinho.find(x=>x.id===pid);if(e)e.qtd++;else if(menu.produtos.some(p=>p.id===pid))carrinho.push({id:pid,qtd:1});render()}
 else if(a==='menos'){const e=carrinho.find(x=>x.id===pid);if(e){e.qtd--;if(e.qtd<=0)carrinho=carrinho.filter(x=>x!==e)}render()}
 else if(a==='logout')await api.signOut(auth);
 }catch(e){aviso(e.message)}});
app.addEventListener('submit',async ev=>{ev.preventDefault();const f=ev.target;if(!f?.id)return;const d=Object.fromEntries(new FormData(f).entries());try{
 if(f.id==='authForm'){if(authMode==='signup')await api.createUserWithEmailAndPassword(auth,d.email,d.senha);else await api.signInWithEmailAndPassword(auth,d.email,d.senha);erro='';render()}
 if(f.id==='checkout'){if(!user||!carrinho.length)throw Error('Inicie sessão e escolha produtos.');if(d.tipo==='entrega'&&!d.morada.trim())throw Error('Indique a morada para a entrega.');
  const itens=carrinho.map(i=>({id:i.id,qtd:i.qtd}));if(itens.some(i=>!Number.isInteger(i.qtd)||i.qtd<1||i.qtd>30))throw Error('Quantidade inválida.');
  await api.addDoc(api.collection(db,'pedidos_online_demo'),{uid:user.uid,nome:d.nome.trim(),telefone:d.telefone.trim(),morada:d.tipo==='entrega'?d.morada.trim():'Levantamento no restaurante',zona:d.tipo==='entrega'?d.zona:'',tipo:d.tipo,metodo:d.metodo,itens,estado:'novo',criadoEm:new Date().toISOString()});carrinho=[];erro='Encomenda enviada! O restaurante deverá confirmar o pedido e o pagamento manualmente.';render();}
 }catch(e){aviso('Não foi possível concluir: '+e.message)}});
render();carregar();
