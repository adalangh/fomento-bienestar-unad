import {$,toast} from '../utils.js';
import {getUser,onUserChange,openAuth} from '../auth.js';
import {listMine,removeProp} from '../api.js';
import {renderHeader} from '../ui/header.js';
import {card} from '../ui/card.js';
import {openViewer} from '../ui/viewer.js';
import {openForm} from '../ui/form.js';
let user=await getUser(),list=[];
onUserChange(user,u=>{user=u;boot()});
async function boot(){renderHeader($('#hdr'),user,'panel');const app=$('#app');
 if(!user){app.innerHTML=`<div class="bg-white border border-bor rounded-2xl p-6 text-center max-w-md mx-auto"><h2 class="font-extrabold text-xl mb-2">Módulo de gestores</h2><p class="mb-4 text-sm">Inicia sesión para agregar y editar tus propuestas.</p><button class="btn w-full" id="login">Iniciar sesión</button></div>`;
  $('#login').onclick=openAuth;return}
 app.innerHTML=`<div class="flex items-center justify-between gap-2 mb-5"><h2 class="font-extrabold text-xl">Mis propuestas</h2><button class="btn" id="nuevo">+ Subir propuesta</button></div><div id="grid" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>`;
 $('#nuevo').onclick=()=>openForm(null,user,load);load()}
async function load(){try{list=await listMine(user.id)}catch(e){return toast(e.message)}
 $('#grid').innerHTML=list.length?list.map(p=>card(p,{actions:`<div class="flex gap-2"><button class="btn2 flex-1" data-edit="${p.id}">Editar</button><button class="btn2 flex-1" style="background:#b42318" data-del="${p.id}">Eliminar</button></div>`})).join(''):'<p class="col-span-full text-center py-10">Aún no tienes propuestas. Crea la primera.</p>'}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-open],[data-edit],[data-del]');if(!b)return;const id=b.dataset.open||b.dataset.edit||b.dataset.del,p=list.find(x=>x.id==id);
 if(b.dataset.open)openViewer(p,{user,onChange:load});if(b.dataset.edit)openForm(p,user,load);
 if(b.dataset.del&&confirm('¿Eliminar esta propuesta?')){try{await removeProp(id);toast('Propuesta eliminada');load()}catch(err){toast(err.message)}}});
boot();
