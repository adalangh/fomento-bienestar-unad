import {$,esc} from '../utils.js';
export function renderHero(el,{list},user){
 const eq=new Set(list.map(p=>p.data.equipo)).size,te=new Set(list.map(p=>(p.data.territorio||'').trim().toLowerCase()).filter(Boolean)).size;
 const covers=list.slice(0,3).map(p=>p.data.fotos?.[0]||p.data.bosquejo||'');
 const st=(n,l)=>`<div><b>${n}</b><small>${l}</small></div>`,word=['Plástico','Cartón','Tela','Reutiliza','Transforma','Bienestar'].map(w=>`${w}<span>✦</span>`).join('');
 el.innerHTML=`<section class="hero2"><div class="wrap hgrid"><div>
 <p class="eyebrow2">Nueva colección · Fase II</p>
 <h2 class="htitle2">Diseños que nacen de lo <em>reutilizado</em></h2>
 <p class="hsub2">Descubre los productos y emprendimientos que estudiantes de la UNAD crean con plástico, cartón y tela reutilizados para transformar sus territorios.</p>
 <div class="mt-6"><a href="#vitrina" class="btn2">Ver la colección</a></div>
 <div class="hst">${list.length?st(list.length,'propuestas')+st(eq,'equipos')+st(te,'territorios'):''}</div></div>
 <div class="arches" aria-hidden="true">${[0,1,2].map(i=>`<div class="arch">${covers[i]?`<img src="${esc(covers[i])}" alt="">`:''}</div>`).join('')}</div></div></section>
 <div class="marq" aria-hidden="true"><div>${word}${word}${word}${word}</div></div>`;}
