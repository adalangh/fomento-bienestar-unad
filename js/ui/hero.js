import {$} from '../utils.js';
import {openAuth} from '../auth.js';
const stat=(n,l)=>`<div class="bg-white/15 backdrop-blur rounded-xl px-4 py-3 text-center min-w-[96px]"><p class="text-2xl font-extrabold">${n}</p><p class="text-xs">${l}</p></div>`;
export function renderHero(el,{list,demo},user){
 const eq=new Set(list.map(p=>p.data.equipo)).size,te=new Set(list.map(p=>(p.data.territorio||'').trim().toLowerCase()).filter(Boolean)).size;
 el.innerHTML=`<section class="relative overflow-hidden bg-gradient-to-br from-mar via-mar to-cel text-white">
 <i class="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-nar/80"></i><i class="absolute top-24 -right-4 w-24 h-24 rounded-full bg-ecol/80"></i><i class="absolute -bottom-12 -left-8 w-40 h-40 rounded-full bg-eco/70"></i>
 <div class="relative max-w-6xl mx-auto px-4 py-10 sm:py-16">
 <p class="inline-block bg-white/15 rounded-full px-3 py-1 text-xs font-bold mb-4">Fase II · Red de Gestores Integrales de Bienestar</p>
 <h2 class="text-3xl sm:text-5xl font-extrabold leading-tight max-w-3xl">Ideas que transforman residuos en bienestar</h2>
 <p class="mt-4 max-w-2xl text-base sm:text-lg opacity-95">Conoce los productos y emprendimientos que los estudiantes de la UNAD crean con plástico, cartón y tela reutilizados para mejorar sus territorios.</p>
 <div class="mt-6 flex flex-wrap gap-3"><a href="#vitrina" class="btn">Explorar propuestas</a>
 ${user?'<a href="panel.html" class="btn" style="background:#fff;color:#0B3568">Ir a mi panel</a>':'<button id="heroReg" class="btn" style="background:#fff;color:#0B3568">Registrarme como gestor</button>'}</div>
 ${demo?'':`<div class="mt-8 flex flex-wrap gap-3">${stat(list.length,'propuestas')}${stat(eq,'equipos')}${stat(te,'territorios')}</div>`}</div></section>
 <section class="max-w-6xl mx-auto px-4 pt-8"><div class="grid sm:grid-cols-3 gap-3">${[['1','Explora','Mira las fichas, fotos y videos de cada propuesta.','bg-cel'],['2','Regístrate','Crea tu cuenta de gestor con tus datos de contacto.','bg-eco'],['3','Publica y edita','Sube tu producto y mantén tu ficha al día.','bg-nar']].map(([n,t,d,c])=>`<div class="bg-white border border-bor rounded-2xl p-4 flex gap-3"><span class="${c} text-white font-extrabold w-9 h-9 rounded-full flex items-center justify-center shrink-0">${n}</span><div><h3 class="font-extrabold">${t}</h3><p class="text-sm">${d}</p></div></div>`).join('')}</div></section>`;
 $('#heroReg',el)?.addEventListener('click',()=>openAuth('up'))}
