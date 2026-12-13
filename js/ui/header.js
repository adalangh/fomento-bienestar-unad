import {$} from '../utils.js';
import {openAuth,signOut} from '../auth.js';
export function renderHeader(el,user,active){
 const lk=(h,t,on)=>`<a href="${h}" class="navlk ${on?'on':''}">${t}</a>`;
 el.innerHTML=`<div class="annc">UNAD · PLAN DE FOMENTO DE BIENESTAR • RED DE GESTORES INTEGRALES DE BIENESTAR - FASE II</div>
 <div class="stripe"><i class="bg-mar"></i><i class="bg-cel"></i><i class="bg-eco"></i><i class="bg-nar"></i></div>
 <div class="nav"><div class="wrap navin"><a href="index.html" class="brand"><svg width="44" height="44" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 44c10 2 18-4 20-14-10-2-18 4-20 14z" fill="#1C8E4B"/><path d="M56 44c-10 2-18-4-20-14 10-2 18 4 20 14z" fill="#6CC24A"/><path d="M32 58V36" stroke="#1C8E4B" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="14" r="5" fill="#0B3568"/><circle cx="40" cy="14" r="5" fill="#F37021"/><path d="M14 34c2-10 8-14 14-14 3 0 4 2 4 4 0-2 1-4 4-4 6 0 12 4 14 14-6-4-12-4-18 2-6-6-12-6-18-2z" fill="#009FE3"/></svg>
 <span><b class="serif">Bienestar</b><small>Red de Gestores · Fase II</small></span></a>
 <nav class="navlks" aria-label="Principal">${lk('index.html#vitrina','Colección',active==='public')}${lk('panel.html','Mi panel',active==='panel')}</nav>
 <div class="navact">${user?'<button class="btn2" id="outBtn">Salir</button>':'<button class="btn2" id="inBtn">Ingresar como gestor</button><button class="btn" id="regBtn">Registrarme</button>'}</div></div></div>`;
 $('#inBtn',el)?.addEventListener('click',()=>openAuth('in'));
 $('#regBtn',el)?.addEventListener('click',()=>openAuth('up'));
 $('#outBtn',el)?.addEventListener('click',signOut)}
