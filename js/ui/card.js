import {esc,svgImg} from '../utils.js';
const MC={'Plástico':'#009FE3','Cartón':'#F37021','Tela':'#1C8E4B','Otro':'#0B3568'};
export const card=(p,{ref='',actions=''}={})=>{const d=p.data,f=d.fotos||[],a=f[0]||d.bosquejo||svgImg('Sin imagen','#6CC24A'),b=f[1]||'';
 const nuevo=p.created&&Date.now()-new Date(p.created)<14*864e5;
 return `<article class="pcard" data-open="${esc(p.id)}" tabindex="0" role="button" aria-label="Ver ficha de ${esc(d.equipo)}">
 <div class="pimg"><img class="i1" src="${esc(a)}" alt="Portada de ${esc(d.equipo)}" loading="lazy">${b?`<img class="i2" src="${esc(b)}" alt="" loading="lazy">`:''}
 ${nuevo?'<span class="ptag n">NUEVO</span>':''}${ref?`<span class="pref">N.º ${ref}</span>`:''}${d.video?'<span class="pvid" aria-label="Con video">▶</span>':''}<span class="pcta">Ver ficha completa</span></div>
 <div class="pmeta" style="padding-top:12px"><p class="pteam">${esc(d.equipo)}</p><h3 class="ptitle">${esc(d.producto)}</h3><p class="pterr">${esc(d.territorio)}</p>
 <p class="pmat">${(d.materiales||[]).map(m=>`<span><i class="dot" style="background:${MC[m]||'#0B3568'}"></i>${esc(m)}</span>`).join('')}</p>${actions?`<div class="mt-3">${actions}</div>`:''}</div></article>`};
