import {$} from '../utils.js';
import {card} from './card.js';
const MATS=['Plástico','Cartón','Tela','Otro'],STEP=12;
export function mountGallery(root,{onOpen}){
 root.innerHTML=`<div class="toolbar"><div class="trow"><div class="ctabs" id="chips"></div><div class="tsearch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B3568" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="q" type="search" class="inp" placeholder="Buscar" aria-label="Buscar"></div>
 <select id="sort" class="inp tsort" aria-label="Ordenar"><option value="new">Más recientes</option><option value="old">Más antiguos</option><option value="az">Equipo A–Z</option></select></div></div>
 <p id="count" class="text-xs font-bold mt-4" style="letter-spacing:.14em;text-transform:uppercase;opacity:.7"></p><div id="grid" class="gridcat"></div>
 <div class="text-center mt-8"><button id="more" class="btn-w hidden">Ver más</button></div><p id="empty" class="hidden text-center py-14 font-bold">No encontramos propuestas con esos filtros.</p>`;
 let list=[],mat='',shown=STEP;
 const match=p=>{const d=p.data,q=$('#q',root).value.toLowerCase();return(!mat||(d.materiales||[]).includes(mat))&&(!q||[d.equipo,d.producto,d.territorio,d.problematica].join(' ').toLowerCase().includes(q))};
 function render(){let L=list.filter(match);const s=$('#sort',root).value;if(s==='old')L=[...L].reverse();if(s==='az')L=[...L].sort((a,b)=>a.data.equipo.localeCompare(b.data.equipo,'es'));
  $('#chips',root).innerHTML=[['','Todo',list.length],...MATS.map(m=>[m,m,list.filter(p=>(p.data.materiales||[]).includes(m)).length])].map(([k,t,n])=>`<button class="ctab ${k===mat?'on':''}" data-mat="${k}">${t}<small>${n}</small></button>`).join('');
  $('#count',root).textContent=`${L.length} ${L.length===1?'pieza':'piezas'}`;
  $('#grid',root).innerHTML=L.slice(0,shown).map(p=>card(p,{ref:String(list.length-list.indexOf(p)).padStart(3,'0')})).join('');
  $('#more',root).classList.toggle('hidden',L.length<=shown);$('#empty',root).textContent=list.length?'No encontramos propuestas con esos filtros.':'Aún no hay propuestas publicadas. Los gestores registrados pueden subir la primera.';$('#empty',root).classList.toggle('hidden',L.length>0)}
 root.addEventListener('click',e=>{const o=e.target.closest('[data-open]'),c=e.target.closest('[data-mat]');
  if(o)onOpen(o.dataset.open);if(c){mat=c.dataset.mat;shown=STEP;render()}if(e.target.id==='more'){shown+=STEP;render()}});
 root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.open)onOpen(e.target.dataset.open)});
 $('#q',root).oninput=()=>{shown=STEP;render()};$('#sort',root).onchange=render;
 return {setList(l){list=l;render()},setLoading(){$('#grid',root).innerHTML='<div class="sk"></div>'.repeat(8)}}}
