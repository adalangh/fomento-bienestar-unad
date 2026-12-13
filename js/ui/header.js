import {$} from '../utils.js';
import {openAuth,signOut} from '../auth.js';
export function renderHeader(el,user,active){
 const nav=(href,t,on)=>`<a href="${href}" class="px-3 py-3 rounded-lg text-sm font-bold ${on?'bg-mar text-white':'text-mar'}">${t}</a>`;
 el.innerHTML=`<div class="h-2 flex"><i class="flex-1 bg-mar"></i><i class="flex-1 bg-cel"></i><i class="flex-1 bg-eco"></i><i class="flex-1 bg-nar"></i></div>
 <div class="hdr"><div class="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap">
 <a href="index.html" class="flex items-center gap-3 flex-1 min-w-[200px]"><svg width="48" height="48" viewBox="0 0 64 64" aria-label="Logo" class="shrink-0"><path d="M8 44c10 2 18-4 20-14-10-2-18 4-20 14z" fill="#1C8E4B"/><path d="M56 44c-10 2-18-4-20-14 10-2 18 4 20 14z" fill="#6CC24A"/><path d="M32 58V36" stroke="#1C8E4B" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="14" r="5" fill="#0B3568"/><circle cx="40" cy="14" r="5" fill="#F37021"/><path d="M14 34c2-10 8-14 14-14 3 0 4 2 4 4 0-2 1-4 4-4 6 0 12 4 14 14-6-4-12-4-18 2-6-6-12-6-18-2z" fill="#009FE3" opacity=".9"/></svg>
 <div><p class="text-[11px] font-bold text-nar">UNAD · Universidad Nacional Abierta y a Distancia</p><h1 class="font-extrabold text-[13px] sm:text-base leading-tight">PLAN DE FOMENTO DE BIENESTAR • RED DE GESTORES INTEGRALES DE BIENESTAR - FASE II</h1></div></a>
 <nav class="flex gap-1 items-center w-full sm:w-auto">${nav('index.html','Vitrina',active==='public')}${nav('panel.html','Mi panel',active==='panel')}
 <span class="ml-auto flex gap-2">${user?'<button class="btn2" id="outBtn">Salir</button>':'<button class="btn2" id="inBtn">Ingresar</button><button class="btn" id="regBtn">Registrarme</button>'}</span></nav></div></div>`;
 $('#inBtn',el)?.addEventListener('click',()=>openAuth('in'));
 $('#regBtn',el)?.addEventListener('click',()=>openAuth('up'));
 $('#outBtn',el)?.addEventListener('click',signOut)}
