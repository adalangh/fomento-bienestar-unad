import {esc,openModal,closeModal,embed,img,toast,$} from '../utils.js';
import {removeProp} from '../api.js';
import {openForm} from './form.js';
const fld=(l,v)=>`<div class="mb-3"><p class="text-xs font-bold text-nar">${l}</p><p>${esc(v)||'—'}</p></div>`;
export function openViewer(p,{user,onChange}){const d=p.data,own=user&&p.owner_id===user.id;
 const mats=(d.materiales||[]).concat(d.material_otro?[d.material_otro]:[]).join(', ');
 const panes=[
 fld('Problemática identificada',d.problematica)+fld('Producto o solución',d.producto)+fld('Material',mats)+fld('Producto derivado',d.derivado)+fld('Comunidad o territorio',d.territorio)+`<p class="text-xs font-bold text-nar mb-1">Bosquejo del producto</p>${img(d.bosquejo,'Bosquejo')}`,
 fld('Empresa o marca',d.empresa)+fld('Qué ofrece',d.oferta)+`<p class="text-xs font-bold text-nar">Valores</p><ol class="list-decimal ml-5 mb-3">${(d.valores||[]).map(v=>`<li>${esc(v)}</li>`).join('')}</ol><p class="text-xs font-bold text-nar mb-1">Colores</p><div class="flex flex-wrap gap-3 mb-3">${(d.colores||[]).map(c=>`<div class="flex items-center gap-2"><i class="w-9 h-9 rounded-lg border border-bor" style="background:${esc(c.hex)}"></i><span class="text-sm">${esc(c.desc)}</span></div>`).join('')}</div>`+fld('Elementos del logo',(d.elementos||[]).join(', '))+fld('Qué representa el elemento principal',d.representa)+`<div class="grid sm:grid-cols-2 gap-3"><div><p class="text-xs font-bold text-nar mb-1">Primera idea</p>${img(d.logo1,'Primera idea')}</div><div><p class="text-xs font-bold text-nar mb-1">Bosquejo final</p>${img(d.logo2,'Logo final')}</div></div>`,
 (d.video?embed(d.video):'<p class="text-sm opacity-60 mb-3">Sin video</p>')+`<p class="text-xs font-bold text-nar mt-4 mb-1">Galería (${(d.fotos||[]).length}/4)</p><div class="grid grid-cols-2 gap-3">${(d.fotos||[]).map(f=>img(f,'Foto del producto')).join('')}</div>`];
 const s=openModal(`<h2 class="font-extrabold text-xl pr-10">${esc(d.equipo)}</h2><p class="text-sm mb-3">${esc(d.fecha)}</p>
 <div class="flex border-b border-bor mb-4 overflow-x-auto" role="tablist">${['Ideación','Identidad y logo','Fotos y video'].map((t,i)=>`<button role="tab" aria-selected="${i==0}" class="tab px-3 py-3 text-sm font-bold border-b-2 border-transparent whitespace-nowrap" data-tab="${i}">${t}</button>`).join('')}</div>
 ${panes.map((h,i)=>`<section data-pane="${i}" class="${i?'hidden':''}">${h}</section>`).join('')}
 ${own?'<div class="flex gap-2 mt-5"><button class="btn2 flex-1" id="edBtn">Editar</button><button class="btn flex-1" id="delBtn">Eliminar</button></div>':''}`);
 s.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{s.querySelectorAll('.tab').forEach(x=>x.setAttribute('aria-selected',x===b));s.querySelectorAll('[data-pane]').forEach(e=>e.classList.toggle('hidden',e.dataset.pane!==b.dataset.tab))});
 if(own){$('#edBtn').onclick=()=>openForm(p,user,onChange);
  $('#delBtn').onclick=async()=>{if(!confirm('¿Eliminar esta propuesta?'))return;try{await removeProp(p.id);closeModal();toast('Propuesta eliminada');onChange()}catch(e){toast(e.message)}}}}
