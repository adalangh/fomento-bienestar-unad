import {$,toast,esc} from '../utils.js';
import {getUser,onUserChange,openAuth,getPerfil} from '../auth.js';
import {listMine,removeProp} from '../api.js';
import {renderHeader} from '../ui/header.js';
import {card} from '../ui/card.js';
import {openViewer} from '../ui/viewer.js';
import {openForm} from '../ui/form.js';
import {openProfile,openPassword} from '../ui/profile.js';
let user=await getUser(),list=[],pf=null;
onUserChange(user,u=>{user=u;boot()});
async function boot(){renderHeader($('#hdr'),user,'panel');const app=$('#app');
 if(!user){app.innerHTML=`<div class="text-center max-w-md mx-auto py-10"><h2 class="serif text-3xl font-semibold mb-2">Módulo de gestores</h2><p class="mb-6 text-sm">Ingresa o regístrate para agregar y editar tus propuestas.</p><div class="flex gap-2"><button class="btn-w flex-1" id="login">Ingresar</button><button class="btn flex-1" id="reg">Registrarme</button></div></div>`;
  $('#login').onclick=()=>openAuth('in');$('#reg').onclick=()=>openAuth('up');return}
 pf=await getPerfil(user.id);const nm=pf?.nombre_completo||user.email;
 app.innerHTML=`<div class="flex items-center gap-4 flex-wrap pb-6 border-b border-bor"><div class="avatar" aria-hidden="true">${esc(nm.trim()[0]?.toUpperCase()||'G')}</div>
 <div class="flex-1 min-w-[200px]"><p class="eyebrow2">Gestor</p><h2 class="serif text-2xl font-semibold">${esc(nm)}</h2><p class="text-sm opacity-75">${esc(pf?.correo||user.email)}${pf?.telefono?' · '+esc(pf.telefono):''}</p></div>
 <div class="flex gap-2 flex-wrap"><button class="btn-w" id="perf">Editar perfil</button><button class="btn-w" id="pass">Contraseña</button></div></div>
 <div class="flex items-center justify-between gap-2 my-6"><h2 class="serif text-2xl font-semibold">Mis propuestas</h2><button class="btn" id="nuevo">+ Subir propuesta</button></div><div id="grid" class="gridcat" style="margin-top:0"></div>`;
 $('#nuevo').onclick=()=>openForm(null,user,load);$('#perf').onclick=()=>openProfile(user,pf,boot);$('#pass').onclick=openPassword;
 $('#grid').innerHTML='<div class="sk"></div>'.repeat(4);load()}
async function load(){try{list=await listMine(user.id)}catch(e){return toast(e.message)}
 $('#grid').innerHTML=list.length?list.map((p,i)=>card(p,{ref:String(list.length-i).padStart(3,'0'),actions:`<div class="flex gap-2"><button class="btn2 flex-1" data-edit="${p.id}">Editar</button><button class="btn-w flex-1" style="color:#b42318;border-color:#b42318" data-del="${p.id}">Eliminar</button></div>`})).join(''):'<p class="col-span-full text-center py-12">Aún no tienes propuestas. Crea la primera.</p>'}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-open],[data-edit],[data-del]');if(!b||!$('#grid'))return;const id=b.dataset.open||b.dataset.edit||b.dataset.del,p=list.find(x=>x.id==id);if(!p)return;
 if(b.dataset.open)openViewer(p,{user,onChange:load});if(b.dataset.edit)openForm(p,user,load);
 if(b.dataset.del&&confirm('¿Eliminar esta propuesta?')){try{await removeProp(id);toast('Propuesta eliminada');load()}catch(err){toast(err.message)}}});
boot();
