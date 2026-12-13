import {esc,openModal,closeModal,embed,img,toast,$} from '../utils.js';
import {removeProp} from '../api.js';
import {openForm} from './form.js';
const fld=(l,v)=>`<div class="mb-4"><p class="lbl" style="margin:0 0 3px;color:#F37021">${l}</p><p class="text-sm" style="line-height:1.6">${esc(v)||'—'}</p></div>`;
export function openViewer(p,{user,onChange}){const d=p.data,own=user&&p.owner_id===user.id;
 const pics=[...new Set([...(d.fotos||[]),d.bosquejo,d.logo2,d.logo1].filter(Boolean))];
 const mats=(d.materiales||[]).concat(d.material_otro?[d.material_otro]:[]);
 const panes=[
 fld('Problemática identificada',d.problematica)+fld('Producto o solución',d.producto)+fld('Material',mats.join(', '))+fld('Producto derivado',d.derivado)+fld('Comunidad o territorio',d.territorio)+`<p class="lbl" style="color:#F37021">Bosquejo del producto</p>${img(d.bosquejo,'Bosquejo')}`,
 `<p class="serif text-2xl font-semibold">${esc(d.empresa)||'—'}</p>`+fld('Qué ofrece',d.oferta)+`<p class="lbl" style="color:#F37021;margin-top:0">Valores</p><ol class="list-decimal ml-5 mb-4 text-sm">${(d.valores||[]).filter(Boolean).map(v=>`<li>${esc(v)}</li>`).join('')}</ol><p class="lbl" style="color:#F37021">Paleta</p><div class="flex flex-wrap gap-3 mb-4">${(d.colores||[]).map(c=>`<div class="flex items-center gap-2"><i class="w-9 h-9 border border-bor" style="background:${esc(c.hex)}"></i><span class="text-sm">${esc(c.desc)}</span></div>`).join('')}</div>`+fld('Elementos del logo',(d.elementos||[]).join(', '))+fld('Qué representa el elemento principal',d.representa)+`<div class="grid grid-cols-2 gap-3"><div><p class="lbl" style="color:#F37021;margin-top:0">Primera idea</p>${img(d.logo1,'Primera idea')}</div><div><p class="lbl" style="color:#F37021;margin-top:0">Bosquejo final</p>${img(d.logo2,'Logo final')}</div></div>`,
 (d.video?embed(d.video):'<p class="text-sm opacity-60 mb-3">Sin video</p>')+`<p class="lbl" style="color:#F37021">Galería (${(d.fotos||[]).length}/4)</p><div class="grid grid-cols-2 gap-3">${(d.fotos||[]).map(f=>img(f,'Foto del producto')).join('')}</div>`];
 const s=openModal(`<div class="vgrid"><div>${pics.length?`<img id="vmain" class="vmain" src="${esc(pics[0])}" data-lb="${esc(pics[0])}" alt="Imagen de ${esc(d.equipo)}">`:'<div class="vmain"></div>'}
 ${pics.length>1?`<div class="vthumbs">${pics.map((u,i)=>`<img src="${esc(u)}" data-th="${i}" class="${i?'':'on'}" alt="Miniatura ${i+1}">`).join('')}</div>`:''}</div>
 <div><p class="pteam">${esc(d.equipo)}</p><h2 class="serif vtitle">${esc(d.producto)}</h2><p class="text-sm mt-2" style="opacity:.75">${esc(d.territorio)}${d.fecha?' · '+esc(d.fecha):''}</p>
 <div class="flex flex-wrap gap-2 mt-3 mb-4">${mats.map(m=>`<span class="mchip">${esc(m)}</span>`).join('')}</div>
 <div class="flex border-b border-bor mb-4 overflow-x-auto" role="tablist">${['Ideación','Identidad y logo','Fotos y video'].map((t,i)=>`<button role="tab" aria-selected="${i==0}" class="tab" data-tab="${i}">${t}</button>`).join('')}</div>
 ${panes.map((h,i)=>`<section data-pane="${i}" class="${i?'hidden':''}">${h}</section>`).join('')}
 <div class="flex flex-wrap gap-2 mt-6"><button class="btn-w flex-1" id="shBtn">Compartir</button>${own?'<button class="btn2 flex-1" id="edBtn">Editar</button><button class="btn flex-1" id="delBtn">Eliminar</button>':''}</div></div></div>`);
 s.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{s.querySelectorAll('.tab').forEach(x=>x.setAttribute('aria-selected',x===b));s.querySelectorAll('[data-pane]').forEach(e=>e.classList.toggle('hidden',e.dataset.pane!==b.dataset.tab))});
 s.querySelectorAll('[data-th]').forEach(t=>t.onclick=()=>{const m=$('#vmain');m.src=m.dataset.lb=pics[+t.dataset.th];s.querySelectorAll('[data-th]').forEach(x=>x.classList.toggle('on',x===t))});
 $('#shBtn').onclick=async()=>{const url=location.href.split('#')[0]+'#p='+p.id,t=`${d.equipo}: ${d.producto}`;
  if(navigator.share){try{await navigator.share({title:t,url})}catch{}}else{try{await navigator.clipboard.writeText(url);toast('Enlace copiado')}catch{toast(url)}}};
 if(own){$('#edBtn').onclick=()=>openForm(p,user,onChange);
  $('#delBtn').onclick=async()=>{if(!confirm('¿Eliminar esta propuesta?'))return;try{await removeProp(p.id);closeModal();toast('Propuesta eliminada');onChange()}catch(e){toast(e.message)}}}}
