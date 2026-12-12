/* GoPerto v4: presentable client-side authorization demo.
   THIS IS NOT SECURITY: all data and JS are public in a GitHub Pages deployment.
   Real enforcement belongs on an authenticated backend with tenant-scoped queries. */
'use strict';
(function(){
const PUBLIC_PAGES=new Set(['public','myaccount']);
const ADMIN_PAGES=new Set(['admin','businesses','monitor','stockmodes']);
const BIZ_PAGES=new Set(['dashboard','pos','sales','orders','cash','profit','products','ingredients','recipes','purchases','suppliers','customers','loyalty','offers','documents','requests','employees','shifts','attendance','biometric','staff','settings']);
const STAFF_MODULE={
 dashboard:'allowDashboard',pos:'allowPOS',orders:'allowOrders',sales:'allowSales',cash:'allowCash',profit:'allowReports',
 products:'allowProducts',ingredients:'allowInventory',recipes:'allowInventory',purchases:'allowInventory',suppliers:'allowInventory',
 customers:'allowCustomers',loyalty:'allowLoyalty',offers:'allowMarketing',documents:'allowDocuments',requests:'allowMarketing',
 employees:'allowHR',shifts:'allowHR',attendance:'allowHR',biometric:'allowHR',staff:'allowStaffAdmin',settings:'allowSettings'
};
const STAFF_DEFAULTS={allowDashboard:false,allowCash:false,allowProducts:false,allowCustomers:false,allowLoyalty:false,allowMarketing:false,allowDocuments:false,allowStaffAdmin:false,allowSettings:false,allowSalesVoid:false,allowCashAdjust:false,allowManageOrders:false,allowAttendanceEdit:false,allowDeviceManage:false,allowExpenses:false,allowManageEmployees:false};
const PRESET={
 'caixa@demo.test':{allowCash:true,allowManageOrders:true},
 'mesa@demo.test':{},
 'gestora@demo.test':{allowDashboard:true,allowCash:true,allowProducts:true,allowCustomers:true,allowLoyalty:true,allowMarketing:true,allowDocuments:true,allowManageOrders:true,allowAttendanceEdit:true,allowDeviceManage:true,allowCashAdjust:true,allowExpenses:true,allowManageEmployees:true,allowSalesVoid:true}
};
for(const s of db.staffAccounts){
 const preset=PRESET[s.email]||{};
 for(const [name,v] of Object.entries(STAFF_DEFAULTS))if(s[name]===undefined)s[name]=preset[name]??v;
}
save();
const actor=()=>{
 if(!session)return 'guest';
 if(session.staffAccountId)return 'staff';
 return ['admin','business','customer','ferragem','village','resident'].includes(session.role)?session.role:'guest';
};
const who=()=>session?.staffAccountId?db.staffAccounts.find(x=>x.id===session.staffAccountId):null;
const has=flag=>{const u=who();return !!(u&&u.active&&u[flag]);};
const allowedPage=p=>{
 const a=actor();
 if(a==='guest')return p==='login';
 if(a==='customer')return PUBLIC_PAGES.has(p);
 if(a==='ferragem')return ['ferragem-home','ferragem-pos','ferragem-products','ferragem-sales','ferragem-stock','ferragem-reports'].includes(p);
 if(a==='village')return ['village-home','village-units','village-charges','village-payments','village-reports'].includes(p);
 if(a==='resident')return p==='village-resident';
 if(a==='admin')return ADMIN_PAGES.has(p)||p==='public';
 if(a==='business')return (BIZ_PAGES.has(p)&&modeAllowed(p))||p==='public';
 if(a==='staff')return !!who()?.active&&p in STAFF_MODULE&&has(STAFF_MODULE[p])&&modeAllowed(p);
 return false;
};
const landing=()=>{
 const a=actor();if(a==='admin')return 'admin';if(a==='customer')return 'public';if(a==='business')return 'dashboard';if(a==='ferragem')return 'ferragem-home';if(a==='village')return 'village-home';if(a==='resident')return 'village-resident';
 if(a==='staff')return ['orders','pos','sales','cash','products','ingredients','customers','loyalty','offers','employees','attendance','profit'].find(allowedPage)||'login';
 return 'login';
};
const deny=(message='Não tem permissão para esta operação.')=>{toast(message);return false};
const pageForTable=t=>({businesses:'businesses',products:'products',ingredients:'ingredients',recipes:'recipes',purchases:'purchases',suppliers:'suppliers',customers:'customers',employees:'employees',shifts:'shifts',offers:'offers',requests:'requests'}[t]);
const canAction=act=>{
 const [a,t,k]=String(act||'').split(':');const r=actor();
 if(['logout','close','menu'].includes(a))return true;
 if(a==='go')return allowedPage(t);
 if(r==='guest')return false;
 if(r==='customer'){
  if(a==='fav'||a==='request')return true;
  if(a==='doc')return !!db.documents.find(d=>d.id===t&&d.customerId===session.customerId);
  // Points redemption is initiated from customer's wallet, for the logged in customer only.
  if(a==='redeem')return true;
  return false;
 }
 if(r==='admin')return (['add','edit','delete'].includes(a)&&t==='businesses')||(a==='go'&&allowedPage(t));
 if(r==='business'){if(a==='go')return allowedPage(t);if(['add','edit','delete'].includes(a)&&t==='businesses')return false;return !['stockmodes','deviceRoot'].includes(a);}
 if(r!=='staff'||!who()?.active)return false;
 if(['add','edit','delete'].includes(a)){
  const p=pageForTable(t);if(!p||!allowedPage(p))return false;
  if(t==='employees'||t==='shifts')return has('allowManageEmployees');
  if(t==='requests')return has('allowMarketing');
  return true;
 }
 if(a==='tileadd'||a==='cartadd'||a==='cartremove')return allowedPage('pos');
 if(a==='detail'||a==='receipt')return allowedPage('sales');
 if(a==='void')return allowedPage('sales')&&has('allowSalesVoid');
 if(['ordernew','orderadd','orderplus','orderminus','orderedit'].includes(a)){
  if(!allowedPage('orders'))return false;
  if(a==='orderedit'){const o=db.orders.find(x=>x.id===t);return !!o&&(has('allowManageOrders')||o.employeeId===who().employeeId)&&!['Concluído','Cancelado'].includes(o.status)}
  return true;
 }
 if(a==='orderstatus')return allowedPage('orders')&&has('allowManageOrders');
 if(a==='ordertopos')return allowedPage('orders')&&allowedPage('pos');
 if(a==='cashnew'||a==='cashdel')return allowedPage('cash')&&has('allowCashAdjust');
 if(a==='profitfilter')return allowedPage('profit');
 if(['expensenew','expensedel'].includes(a))return allowedPage('profit')&&has('allowExpenses');
 if(a==='att')return allowedPage('attendance')&&has('allowAttendanceEdit');
 if(a==='attendanceprint')return allowedPage('attendance');
 if(a==='device')return allowedPage('biometric')&&has('allowDeviceManage');
 if(['staffnew','staffedit','staffdel'].includes(a))return allowedPage('staff')&&has('allowStaffAdmin');
 if(['points','stamp'].includes(a))return allowedPage('loyalty');
 if(['docadd','docdel'].includes(a))return allowedPage('documents');
 if(a==='doc')return allowedPage('documents');
 if(a==='request')return allowedPage('requests');
 if(['export','import','reset'].includes(a))return allowedPage('settings');
 return false;
};
// Make primary action handler authoritative for simulated UI, including synthetic calls.
const previousAction=handleAction;
handleAction=function(act){if(!canAction(act))return deny();return previousAction(act)};
// Role-scoped render; avoids rendering unauthorized page contents even when navigation is forced.
const previousRender=render;
render=function(){
 if(session?.staffAccountId&&!who()?.active){session=null;sessionStorage.removeItem('goperto_session');page='login';}
 if(!allowedPage(page))page=landing();
 previousRender();
 const a=actor();
 // Remove role-switch dropdown: public demo accounts must sign in/out rather than impersonate each other.
 const select=document.getElementById('quick-role');
 if(select)select.outerHTML=`<span class="pill">${esc(a==='admin'?'🛡 Super Admin':a==='business'?'☕ Gestor Shaks':a==='staff'?'👤 '+who().name:'Cliente')}</span>`;
 // Remove automatic account-switch buttons; the email/password form is the visible login flow.
 if(a==='guest')document.querySelectorAll('[data-login]').forEach(n=>n.remove());
 // Hide inaccessible navigation AND its section heading when empty.
 document.querySelectorAll('.sidebar .section').forEach(h=>{
  let current=h.nextElementSibling,count=0;
  while(current&&!current.classList.contains('section')&&!current.classList.contains('sidefooter')){
   const next=current.nextElementSibling;
   if(current.dataset.page&&!allowedPage(current.dataset.page))current.remove();else count++;
   current=next;
  }
  if(!count)h.remove();
 });
 // Suppress forbidden action buttons in the content of permitted pages.
 document.querySelectorAll('[data-act]').forEach(n=>{
  if(!canAction(n.dataset.act))n.remove();
 });
 // Customer links should never link to a business dashboard.
 if(a==='customer')document.querySelectorAll('[data-page]').forEach(n=>{if(!allowedPage(n.dataset.page))n.remove()});
 // Staff cannot assign their own POS sales to another employee.
 if(a==='staff'&&page==='pos'){
  const employeeSelect=document.querySelector('#sale-form [name="employeeId"]');
  if(employeeSelect){employeeSelect.value=who().employeeId;employeeSelect.querySelectorAll('option').forEach(opt=>{if(opt.value!==who().employeeId)opt.remove()});}
 }
 // No staff salary records unless employee view explicitly granted; even HR role is a demo only.
 if(a==='staff'&&page==='employees'&&!has('allowManageEmployees')){
  document.querySelectorAll('[data-act^="add:employees"],[data-act^="edit:employees"],[data-act^="delete:employees"]').forEach(n=>n.remove());
 }
};
// Prevent delegated navigation before the old document handler sees it.
document.addEventListener('click',e=>{
 const node=e.target.closest('[data-page],[data-login],[data-act]');if(!node)return;
 if(node.dataset.login){e.preventDefault();e.stopImmediatePropagation();deny('Entre usando o email e a palavra-passe.');return;}
 if(node.dataset.page&&!allowedPage(node.dataset.page)){e.preventDefault();e.stopImmediatePropagation();deny();return;}
 if(node.dataset.act&&!canAction(node.dataset.act)){e.preventDefault();e.stopImmediatePropagation();deny();return;}
},true);
// Validate forms by their purpose, not by what a user could manually unhide.
const FORM_PERMISSION={
 'crud-form':f=>allowedPage(pageForTable(f.dataset.table))&& (actor()!=='staff'||!['employees','shifts'].includes(f.dataset.table)||has('allowManageEmployees')),
 'sale-form':f=>allowedPage('pos')&&(actor()!=='staff'||new FormData(f).get('employeeId')===who()?.employeeId),
 'loyalty-form':f=>actor()==='customer'?f.dataset.kind==='redeem'&&new FormData(f).get('customerId')===session.customerId&&new FormData(f).get('operation')==='redeem':allowedPage('loyalty'),
 'config-form':()=>actor()==='business',
 'document-form':()=>allowedPage('documents'),
 'request-form':()=>actor()==='customer'||allowedPage('requests'),
 'cash-form':()=>allowedPage('cash')&&(actor()==='business'||has('allowCashAdjust')),
 'expense-form':()=>allowedPage('profit')&&(actor()==='business'||has('allowExpenses')),
 'order-form':f=>allowedPage('orders')&&(actor()!=='staff'||has('allowManageOrders')||new FormData(f).get('employeeId')===who()?.employeeId)&&(actor()==='business'||!orderEditId||has('allowManageOrders')||db.orders.find(o=>o.id===orderEditId)?.employeeId===who()?.employeeId),
 'staff-form':()=>actor()==='business'||allowedPage('staff')&&has('allowStaffAdmin')
};
document.addEventListener('submit',e=>{
 const f=e.target;if(f.id==='login-form')return;
 const ok=FORM_PERMISSION[f.id];if(ok&&!ok(f)){e.preventDefault();e.stopImmediatePropagation();deny();return;}
 // Any unknown form from internal modules is denied unless expressly mapped.
 if(!ok&&f.id&&!f.id.startsWith('suite-')){e.preventDefault();e.stopImmediatePropagation();deny();}
},true);
document.addEventListener('change',e=>{
 const x=e.target;
 if(x.id==='quick-role'){e.preventDefault();e.stopImmediatePropagation();return;}
 if(x.classList.contains('stock-mode')&&actor()!=='admin'){e.preventDefault();e.stopImmediatePropagation();deny();return;}
 if(x.id==='attendance-month'&&!allowedPage('attendance')){e.preventDefault();e.stopImmediatePropagation();deny();return;}
},true);
// Fix existing login handler so disabled staff accounts don't remain in loginUsers fallback.
const prevLoginSwitch=switchRole;
switchRole=function(r){if(!['admin','business','customer'].includes(r))return deny();prevLoginSwitch(r)};
// Make sign-in fresh and role-specific; staff accounts never inherit managerial session keys.
document.addEventListener('submit',e=>{
 if(e.target.id!=='login-form')return;
 const f=new FormData(e.target),email=String(f.get('email')||'').trim().toLowerCase(),pass=String(f.get('password')||'');
 const u=db.staffAccounts.find(x=>String(x.email).toLowerCase()===email);
 if(u){e.preventDefault();e.stopImmediatePropagation();if(!u.active||pass!=='demo123')return deny('Conta inativa ou palavra-passe incorreta.');session={role:'business',name:u.name,staffAccountId:u.id};sessionStorage.setItem('goperto_session',JSON.stringify(session));page=landing();render();return;}
 if(!loginUsers.find(x=>!x.staffLogin&&x.email===email&&x.password===pass)){
  e.preventDefault();e.stopImmediatePropagation();deny('Credenciais incorretas.');return;
 }
},true);
// Update permission editor to describe meaningful privileges and keep the existing six flags.
const baseStaffModal=staffModal;
staffModal=function(u=null){baseStaffModal(u);const grid=document.querySelector('#staff-form .permission-grid');if(!grid)return;
 const extra=[['allowDashboard','Visão geral financeira'],['allowCash','Consultar caixa'],['allowCashAdjust','Movimentar caixa'],['allowProducts','Gerir catálogo / preços'],['allowCustomers','Gerir clientes'],['allowLoyalty','Gerir pontos e carimbos'],['allowMarketing','Ofertas / pedidos de clientes'],['allowDocuments','Documentos físicos'],['allowManageOrders','Gerir estados dos pedidos'],['allowSalesVoid','Anular vendas'],['allowAttendanceEdit','Editar presenças'],['allowDeviceManage','Simular estado biométrico'],['allowExpenses','Gerir despesas'],['allowManageEmployees','Editar colaboradores / turnos'],['allowStaffAdmin','Gerir contas e permissões'],['allowSettings','Dados da demo']];
 grid.insertAdjacentHTML('beforeend',extra.map(([k,label])=>`<label class="checkperm"><input type="checkbox" name="${k}" ${u?.[k]?'checked':''}> ${label}</label>`).join(''));
};
// Update role-bound UI after overrides are installed.
render();
})();
