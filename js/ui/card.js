import {esc,svgImg} from '../utils.js';
export const card=(p,{center=false,actions=''}={})=>{const d=p.data,n=(d.fotos||[]).length;
 return `<article class="bg-white rounded-2xl border border-bor overflow-hidden h-full flex flex-col ${center?'shadow-xl ring-2 ring-nar':'shadow'}">
 <div class="relative"><img src="${esc(d.fotos?.[0]||d.bosquejo||svgImg('Sin imagen','#6CC24A'))}" class="w-full h-44 object-cover" alt="Portada de ${esc(d.equipo)}" loading="lazy">
 <span class="absolute top-2 left-2 bg-mar text-white text-xs font-bold px-2 py-1 rounded-full">${esc(d.equipo)}</span>
 <span class="absolute top-2 right-2 bg-white/90 text-xs font-bold px-2 py-1 rounded-full">${n}/4 fotos</span>
 ${d.video?'<span class="absolute bottom-2 right-2 bg-nar text-white text-xs font-bold px-2 py-1 rounded-full">▶ Video</span>':''}</div>
 <div class="p-4 flex-1 flex flex-col gap-2"><p class="text-sm font-bold text-eco">📍 ${esc(d.territorio)}</p><h3 class="font-extrabold leading-snug">${esc(d.producto)}</h3>
 <div class="flex flex-wrap gap-1">${(d.materiales||[]).map(m=>`<span class="text-xs bg-sur border border-bor rounded-full px-2 py-0.5">${esc(m)}</span>`).join('')}</div>
 <div class="mt-auto flex flex-col gap-2 pt-2"><button class="btn" data-open="${esc(p.id)}">Ver ficha completa</button>${actions}</div></div></article>`};
