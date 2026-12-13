import {$} from '../utils.js';
import {card} from './card.js';
export function mountGallery(root,{onOpen}){
 root.innerHTML=`<div class="flex flex-wrap gap-2 mb-5"><input id="q" type="search" class="inp flex-1 min-w-[200px]" placeholder="Buscar equipo, producto, territorio…" aria-label="Buscar">
 <select id="mat" class="inp !w-auto" aria-label="Material"><option value="">Todos los materiales</option><option>Plástico</option><option>Cartón</option><option>Tela</option><option>Otro</option></select></div>
 <div class="relative"><button id="prev" class="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-mar text-white shadow" aria-label="Anterior">‹</button>
 <div id="vp" class="overflow-hidden py-4" style="touch-action:pan-y"><div id="track" class="track flex"></div></div>
 <button id="next" class="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-mar text-white shadow" aria-label="Siguiente">›</button></div>
 <div id="dots" class="flex justify-center gap-2 mt-2"></div><p id="empty" class="hidden text-center py-10 font-semibold">No hay propuestas con esos filtros.</p>`;
 let list=[],idx=0;const pv=()=>innerWidth>=1024?3:innerWidth>=640?2:1;
 const filt=()=>{const q=$('#q',root).value.toLowerCase(),m=$('#mat',root).value;
  return list.filter(p=>{const d=p.data;return(!m||(d.materiales||[]).includes(m))&&(!q||[d.equipo,d.producto,d.territorio,d.problematica].join(' ').toLowerCase().includes(q))})};
 function render(){const L=filt(),v=pv(),max=Math.max(0,L.length-v);idx=Math.min(idx,max);const c=v===3?idx+1:-1;
  $('#empty',root).classList.toggle('hidden',L.length>0);
  $('#track',root).innerHTML=L.map((p,i)=>`<div class="slide px-2 shrink-0" style="width:${100/v}%;transform:scale(${i===c||v<3?1:.94})">${card(p,{center:i===c})}</div>`).join('');
  $('#track',root).style.transform=`translateX(-${idx*100/v}%)`;
  $('#dots',root).innerHTML=Array.from({length:max+1},(_,i)=>`<button data-dot="${i}" aria-label="Ir a ${i+1}" class="p-2"><i class="block w-2.5 h-2.5 rounded-full ${i===idx?'bg-nar':'bg-bor'}"></i></button>`).join('')}
 const go=n=>{idx=Math.max(0,idx+n);render()};
 $('#prev',root).onclick=()=>go(-1);$('#next',root).onclick=()=>go(1);
 $('#q',root).oninput=$('#mat',root).onchange=()=>{idx=0;render()};
 root.addEventListener('click',e=>{const o=e.target.closest('[data-open]'),d=e.target.closest('[data-dot]');if(o)onOpen(o.dataset.open);if(d){idx=+d.dataset.dot;render()}});
 let x0=0;const vp=$('#vp',root);vp.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
 vp.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)go(dx<0?1:-1)});
 addEventListener('resize',render);
 return {setList(l){list=l;idx=0;render()}}}
