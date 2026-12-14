import {esc,openModal,closeModal,embed,img,toast,$} from '../utils.js';
import {removeProp} from '../api.js';
import {openForm} from './form.js';
import {REDES,icon,safeUrl} from './redes.js';
const fld=(l,v)=>`<div class="mb-4"><p class="lbl" style="margin:0 0 3px;color:#F37021">${l}</p><p class="text-sm" style="line-height:1.65">${esc(v)||'—'}</p></div>`;
export function openViewer(p,{user,onChange}){const d=p.data,own=user&&p.owner_id===user.id;
 const photos=(d.fotos||[]).filter(Boolean),n=photos.length;
 const mats=(d.materiales||[]).concat(d.material_otro?[d.material_otro]:[]);
 const ints=(d.integrantes||[]).filter(Boolean),socs=REDES.filter(r=>safeUrl(d.redes?.[r.k]));
 const carousel=n?`<div class="cwrap"><div class="car" id="car">${photos.map((u,i)=>`<div class="cs"><img src="${esc(u)}" data-lb="${esc(u)}" alt="Foto ${i+1} de ${esc(d.equipo)}" ${i?'loading="lazy"':''}></div>`).join('')}</div>
  ${n>1?`<button class="cnav l" id="cprev" aria-label="Foto anterior">‹</button><button class="cnav r" id="cnext" aria-label="Foto siguiente">›</button><span class="cnt2" id="ccnt">1 / ${n}</span>`:''}</div>
  ${n>1?`<div class="vthumbs">${photos.map((u,i)=>`<img src="${esc(u)}" data-th="${i}" class="${i?'':'on'}" alt="Miniatura ${i+1}">`).join('')}</div>`:''}`
  :'<div class="cwrap"><div class="car"><div class="cs nop">Este equipo aún no sube fotos del producto terminado.</div></div></div>';
 const panes=[
 `<div class="mb-4"><p class="lbl" style="margin:0 0 6px;color:#F37021">Integrantes</p>${ints.length?`<ul class="ints">${ints.map(x=>`<li><i>${esc(x.trim()[0]?.toUpperCase()||'?')}</i>${esc(x)}</li>`).join('')}</ul>`:'<p class="text-sm" style="opacity:.6">Aún no se han registrado los integrantes.</p>'}</div>`+
  fld('Problemática identificada',d.problematica)+fld('Producto o solución',d.producto)+fld('Material',mats.join(', '))+fld('Producto derivado',d.derivado)+fld('Comunidad o territorio',d.territorio)+`<p class="lbl" style="color:#F37021">Bosquejo del producto</p>${img(d.bosquejo,'Bosquejo del producto')}`,
 `<p class="serif text-2xl font-semibold mb-3">${esc(d.empresa)||'—'}</p>`+fld('Qué ofrece',d.oferta)+`<p class="lbl" style="color:#F37021;margin-top:0">Valores</p><ol class="list-decimal ml-5 mb-4 text-sm" style="line-height:1.7">${(d.valores||[]).filter(Boolean).map(v=>`<li>${esc(v)}</li>`).join('')}</ol>
  <p class="lbl" style="color:#F37021">Paleta de colores</p>${(d.colores||[]).map((c,i)=>`<div class="ccard"><i style="background:${esc(c.hex)}"></i><div><b>Color ${i+1} · ${esc(String(c.hex||'').toUpperCase())}</b><p>${esc(c.desc)||'Sin descripción.'}</p></div></div>`).join('')}
  <div style="margin-top:1rem">${fld('Elementos del logo',(d.elementos||[]).join(', '))}${fld('Qué representa el elemento principal',d.representa)}</div>
  <div class="grid grid-cols-2 gap-3"><div><p class="lbl" style="color:#F37021;margin-top:0">Primera idea del logo</p>${img(d.logo1,'Primera idea del logo')}</div><div><p class="lbl" style="color:#F37021;margin-top:0">Bosquejo final del logo</p>${img(d.logo2,'Logo final')}</div></div>`,
 d.video?embed(d.video):'<p class="text-sm" style="opacity:.6">Este equipo aún no agrega un video de elaboración.</p>'];
 const s=openModal(`${carousel}<button class="sdown" id="sdown" type="button">Ver descripción <span aria-hidden="true">↓</span></button>
 <div class="mt-5" id="desc"><p class="pteam">${esc(d.empresa||'Propuesta')}</p><h2 class="serif vtitle">${esc(d.equipo)}</h2><p class="text-sm mt-2" style="opacity:.75">${esc(d.territorio)}${d.fecha?' · '+esc(d.fecha):''}</p>
 <div class="flex flex-wrap gap-2 mt-3 mb-4">${mats.map(m=>`<span class="mchip">${esc(m)}</span>`).join('')}</div>
 ${socs.length?`<p class="lbl" style="margin:0 0 8px;color:#F37021">Redes sociales</p><div class="socs">${socs.map(r=>`<a class="soc" style="background:${r.bg}" href="${esc(d.redes[r.k])}" target="_blank" rel="noopener noreferrer" aria-label="${r.n} de ${esc(d.equipo)}" title="${r.n}">${icon(r)}</a>`).join('')}</div>`:''}
 <div class="flex border-b border-bor mb-4 overflow-x-auto" role="tablist">${['Ideación','Identidad y logo','Video'].map((t,i)=>`<button role="tab" aria-selected="${i==0}" class="tab" data-tab="${i}">${t}</button>`).join('')}</div>
 ${panes.map((h,i)=>`<section data-pane="${i}" class="${i?'hidden':''}">${h}</section>`).join('')}
 <div class="flex flex-wrap gap-2 mt-6"><button class="btn-w flex-1" id="shBtn">Compartir</button>${own?'<button class="btn2 flex-1" id="edBtn">Editar</button><button class="btn flex-1" id="delBtn">Eliminar</button>':''}</div></div>`);
 s.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{s.querySelectorAll('.tab').forEach(x=>x.setAttribute('aria-selected',x===b));s.querySelectorAll('[data-pane]').forEach(e=>e.classList.toggle('hidden',e.dataset.pane!==b.dataset.tab))});
 if(n>1){const car=$('#car'),idx=()=>Math.round(car.scrollLeft/car.clientWidth),go=i=>car.scrollTo({left:Math.max(0,Math.min(n-1,i))*car.clientWidth,behavior:'smooth'}),th=[...s.querySelectorAll('[data-th]')];
  car.addEventListener('scroll',()=>{const i=idx();$('#ccnt').textContent=`${i+1} / ${n}`;th.forEach((t,j)=>t.classList.toggle('on',i===j))},{passive:true});
  $('#cprev').onclick=()=>go(idx()-1);$('#cnext').onclick=()=>go(idx()+1);th.forEach(t=>t.onclick=()=>go(+t.dataset.th))}
 const m=$('#modal'),sd=$('#sdown'),short=()=>m.scrollHeight<=m.clientHeight+80;m.scrollTop=0;requestAnimationFrame(()=>sd.classList.toggle('off',short()));
 m.onscroll=()=>{const b=$('#sdown');if(b)b.classList.toggle('off',m.scrollTop>50||short())};sd.onclick=()=>$('#desc').scrollIntoView({behavior:'smooth',block:'start'});
 $('#shBtn').onclick=async()=>{const url=location.href.split('#')[0]+'#p='+p.id,t=`${d.equipo}: ${d.producto}`;
  if(navigator.share){try{await navigator.share({title:t,url})}catch{}}else{try{await navigator.clipboard.writeText(url);toast('Enlace copiado')}catch{toast(url)}}};
 if(own){$('#edBtn').onclick=()=>openForm(p,user,onChange);
  $('#delBtn').onclick=async()=>{if(!confirm('¿Eliminar esta propuesta?'))return;try{await removeProp(p.id);closeModal();toast('Propuesta eliminada');onChange()}catch(e){toast(e.message)}}}}
