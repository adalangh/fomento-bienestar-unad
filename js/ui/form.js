import {$,esc,openModal,closeModal,toast,compress} from '../utils.js';
import {saveProp,uploadImage} from '../api.js';
let IM={};
const upBox=(k,l,multi)=>`<label class="lbl">${l}</label><input type="file" accept="image/*" class="inp" data-up="${k}" ${multi?'multiple':''}><div id="pv-${k}" class="mt-2"></div>`;
const rd=f=>new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(f)});
function pv(k){const el=$('#pv-'+k);if(k==='fotos'){el.innerHTML=`<p class="text-sm font-semibold">${IM.fotos.length} de 4</p><div class="grid grid-cols-4 gap-2">${IM.fotos.map((f,i)=>`<div class="relative"><img src="${esc(f.url)}" class="h-20 w-full object-cover rounded" alt=""><button type="button" class="absolute -top-1 -right-1 bg-nar text-white w-7 h-7 rounded-full" data-rm="${i}" aria-label="Quitar foto">×</button></div>`).join('')}</div>`;
 el.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{IM.fotos.splice(+b.dataset.rm,1);pv('fotos')})}
 else el.innerHTML=IM[k]?`<img src="${esc(IM[k].url)}" class="h-28 rounded border border-bor" alt="Vista previa">`:''}
const up=(it,uid)=>it?(it.file?uploadImage(it.file,uid):it.url):'';
export function openForm(p,user,onSaved){const d=p?.data||{};closeModal();
 IM={bosquejo:d.bosquejo?{url:d.bosquejo}:null,logo1:d.logo1?{url:d.logo1}:null,logo2:d.logo2?{url:d.logo2}:null,fotos:(d.fotos||[]).map(url=>({url}))};
 const ck=(n,o,s=[])=>o.map(x=>`<label class="inline-flex items-center gap-1 mr-4 py-1 text-sm"><input type="checkbox" name="${n}" value="${x}" ${s.includes(x)?'checked':''} class="w-5 h-5"> ${x}</label>`).join('');
 const v=x=>esc(x??''),cl=d.colores||[{},{},{}],vl=d.valores||[];
 openModal(`<h2 class="font-extrabold text-xl pr-10">${p?'Editar':'Nueva'} propuesta</h2><p id="stepLbl" class="text-sm mb-2">Paso 1 de 2 · Ficha de ideación</p>
 <form id="f" onsubmit="return false"><div id="s1">
 <label class="lbl">Nombre del equipo</label><input name="equipo" class="inp" value="${v(d.equipo)}">
 <label class="lbl">Fecha</label><input name="fecha" type="date" class="inp" value="${v(d.fecha)}">
 <label class="lbl">1. Problemática identificada</label><textarea name="problematica" class="inp" rows="2">${v(d.problematica)}</textarea>
 <label class="lbl">2. Producto o solución propuesta</label><textarea name="producto" class="inp" rows="2">${v(d.producto)}</textarea>
 <label class="lbl">3. Material que utilizarán</label>${ck('materiales',['Plástico','Cartón','Tela','Otro'],d.materiales||[])}<input name="material_otro" class="inp mt-2" placeholder="Otro material" value="${v(d.material_otro)}">
 <label class="lbl">4. Producto derivado del material</label><input name="derivado" class="inp" value="${v(d.derivado)}">
 <label class="lbl">5. Comunidad o territorio de impacto</label><input name="territorio" class="inp" value="${v(d.territorio)}">
 ${upBox('bosquejo','6. Bosquejo del producto final')}${upBox('fotos','Galería del producto terminado (hasta 4 fotos)',1)}
 <label class="lbl">Enlace del video de elaboración</label><input name="video" type="url" class="inp" placeholder="YouTube, Vimeo, Drive o enlace directo" value="${v(d.video)}">
 <button type="button" class="btn w-full mt-5" id="go2">Siguiente</button></div>
 <div id="s2" class="hidden">
 <label class="lbl">1. Nombre de la empresa o marca</label><input name="empresa" class="inp" value="${v(d.empresa)}">
 <label class="lbl">¿Qué ofrece o qué necesidad atiende?</label><textarea name="oferta" class="inp" rows="2">${v(d.oferta)}</textarea>
 <label class="lbl">3 valores que la guían</label>${[0,1,2].map(i=>`<input name="valor${i}" class="inp mb-1" placeholder="Valor ${i+1}" value="${v(vl[i])}">`).join('')}
 <label class="lbl">2. Colores elegidos y qué comunica cada uno</label>${[0,1,2].map(i=>`<div class="flex gap-2 mb-1"><input type="color" name="hex${i}" value="${cl[i]?.hex||['#0B3568','#009FE3','#F37021'][i]}" class="h-11 w-14 shrink-0"><input name="cdesc${i}" class="inp" placeholder="¿Qué comunica?" value="${v(cl[i]?.desc)}"></div>`).join('')}
 <label class="lbl">3. Elementos del logo</label>${ck('elementos',['Ícono','Curvas','Líneas','Figuras','Letras','Otro'],d.elementos||[])}
 <label class="lbl">¿Qué representa el elemento principal?</label><input name="representa" class="inp" value="${v(d.representa)}">
 ${upBox('logo1','4. Primera idea del logo')}${upBox('logo2','5. Bosquejo final del logo')}
 <div class="flex gap-2 mt-5"><button type="button" class="btn2 flex-1" id="back">Atrás</button><button type="button" class="btn flex-1" id="save">Guardar</button></div></div></form>`);
 ['bosquejo','fotos','logo1','logo2'].forEach(pv);
 document.querySelectorAll('[data-up]').forEach(i=>i.onchange=async()=>{const k=i.dataset.up;
  for(const f0 of i.files){if(k==='fotos'&&IM.fotos.length>=4){toast('Máximo 4 fotos');break}const f=await compress(f0),url=await rd(f);if(k==='fotos')IM.fotos.push({url,file:f});else IM[k]={url,file:f}}i.value='';pv(k)});
 const v1=()=>{const f=$('#f');for(const [n,l] of [['equipo','el nombre del equipo'],['problematica','la problemática'],['producto','el producto o solución'],['derivado','el producto derivado'],['territorio','el territorio']])if(!f[n].value.trim())return 'Completa '+l+'.';return f.querySelector('[name=materiales]:checked')||f.material_otro.value.trim()?'':'Elige al menos un material.'};
 const step=n=>{$('#s1').classList.toggle('hidden',n!==1);$('#s2').classList.toggle('hidden',n!==2);$('#stepLbl').textContent=n===1?'Paso 1 de 2 · Ficha de ideación':'Paso 2 de 2 · Identidad y logo'};
 $('#go2').onclick=()=>{const e=v1();e?toast(e):step(2)};$('#back').onclick=()=>step(1);
 $('#save').onclick=async()=>{const f=$('#f'),g=n=>f[n].value,all=n=>[...f.querySelectorAll(`[name=${n}]:checked`)].map(x=>x.value),b=$('#save');
  const e1=v1(),e2=e1||(f.empresa.value.trim()&&f.oferta.value.trim()?'':'Completa el nombre de la empresa y lo que ofrece.');if(e2){if(e1)step(1);return toast(e2)}
  b.disabled=true;b.textContent='Guardando…';
  try{const data={equipo:g('equipo'),fecha:g('fecha'),problematica:g('problematica'),producto:g('producto'),materiales:all('materiales'),material_otro:g('material_otro'),derivado:g('derivado'),territorio:g('territorio'),video:g('video'),empresa:g('empresa'),oferta:g('oferta'),valores:[0,1,2].map(i=>g('valor'+i)),colores:[0,1,2].map(i=>({hex:g('hex'+i),desc:g('cdesc'+i)})),elementos:all('elementos'),representa:g('representa'),
   bosquejo:await up(IM.bosquejo,user.id),logo1:await up(IM.logo1,user.id),logo2:await up(IM.logo2,user.id),fotos:await Promise.all(IM.fotos.map(it=>up(it,user.id)))};
   await saveProp(data,p?.id,user);closeModal();toast('Propuesta guardada');onSaved()}
  catch(e){toast(e.message||'No se pudo guardar');b.disabled=false;b.textContent='Guardar'}}}
