import {$,esc,openModal,closeModal,toast,compress} from '../utils.js';
import {saveProp,uploadImage} from '../api.js';
import {REDES,icon,normalizar} from './redes.js';
let IM={};
const rd=f=>new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(f)});
const up=(it,uid)=>it?(it.file?uploadImage(it.file,uid):it.url):'';
const REQ=[['equipo',1,'Escribe el nombre de tu equipo.'],['problematica',1,'Cuéntanos qué problema identificaste.'],['producto',1,'Describe el producto o solución que propones.'],['materiales',1,'Elige al menos un material.'],['derivado',1,'Indica en qué producto se transforma el material.'],['territorio',1,'Indica la comunidad o territorio que beneficias.'],['empresa',2,'Escribe el nombre de tu empresa o marca.'],['oferta',2,'Cuéntanos qué ofrece tu empresa.']];
const sec=(n,t,h,body)=>`<section class="sec"><div class="sech2"><span>${n}</span><h3>${t}</h3></div>${h?`<p class="hint">${h}</p>`:''}${body}</section>`;
const fg=(f,label,hint,ctrl,req=1,msg='Este campo es obligatorio.')=>`<div class="fg" data-f="${f}"><label class="lbl" for="${f}">${label} ${req?'<span class="req">*</span>':'<span class="opt">(opcional)</span>'}</label>${hint?`<p class="hint">${hint}</p>`:''}${ctrl}<p class="err">${msg}</p></div>`;
const txt=(n,v,max,area,ph='')=>(area?`<textarea id="${n}" name="${n}" class="inp" rows="3" maxlength="${max}" placeholder="${ph}">${esc(v)}</textarea>`:`<input id="${n}" name="${n}" class="inp" maxlength="${max}" placeholder="${ph}" value="${esc(v)}">`)+`<small class="cnt" data-c="${n}"></small>`;
const pills=(n,o,s=[])=>`<div class="pills">${o.map(x=>`<label class="pill"><input type="checkbox" class="sr" name="${n}" value="${x}" ${s.includes(x)?'checked':''}><span>${x}</span></label>`).join('')}</div>`;
const drop=(k,t)=>`<label class="drop" for="up-${k}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F37021" stroke-width="2" stroke-linecap="round"><path d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/></svg><b>${t}</b><small>Toca para elegir una foto o tomarla con la cámara</small></label><input id="up-${k}" type="file" accept="image/*" class="sr" data-up="${k}"><div id="pv-${k}"></div>`;
function pv(k){const el=$('#pv-'+k);if(!el)return;
 if(k==='fotos'){el.innerHTML=`<div class="slots mt-2">${[0,1,2,3].map(i=>IM.fotos[i]?`<div class="slot"><img src="${esc(IM.fotos[i].url)}" alt="Foto ${i+1}"><button type="button" class="rm" data-rm="${i}" aria-label="Quitar foto ${i+1}">×</button></div>`:`<div class="slot">${i===IM.fotos.length?'<label for="up-fotos" aria-label="Agregar foto">+</label>':i+1}</div>`).join('')}</div><p class="progt">${IM.fotos.length} de 4 fotos</p>`;
  el.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{IM.fotos.splice(+b.dataset.rm,1);pv('fotos')})}
 else{el.innerHTML=IM[k]?`<div class="prev"><img src="${esc(IM[k].url)}" alt="Vista previa"><button type="button" class="rm" data-rm1="${k}" aria-label="Quitar imagen">×</button></div>`:'';el.querySelector('[data-rm1]')?.addEventListener('click',()=>{IM[k]=null;pv(k)})}}
export function openForm(p,user,onSaved){const d=p?.data||{};closeModal();
 IM={bosquejo:d.bosquejo?{url:d.bosquejo}:null,logo1:d.logo1?{url:d.logo1}:null,logo2:d.logo2?{url:d.logo2}:null,fotos:(d.fotos||[]).map(url=>({url}))};
 const cl=d.colores||[],vl=d.valores||[],hoy=new Date().toISOString().slice(0,10),dc=['#0B3568','#009FE3','#F37021'];
 openModal(`<h2 class="serif text-2xl font-semibold pr-10">${p?'Editar propuesta':'Nueva propuesta'}</h2>
 <div class="stp" id="stp"><div class="on"><b>1</b>Tu idea</div><hr><div><b>2</b>Tu marca</div></div>
 <div class="prog"><i id="pbar"></i></div><p class="progt" id="ptxt"></p>
 <form id="f" onsubmit="return false" novalidate><div id="s1">
 ${sec(1,'Tu equipo','Los campos con <span class="req">*</span> son obligatorios. Escribe con tus palabras: no hay respuestas correctas o incorrectas.',
  fg('equipo','Nombre del equipo','Como quieres que te conozcan en la colección.',txt('equipo',d.equipo,60))+fg('fecha','Fecha','',`<input id="fecha" name="fecha" type="date" class="inp" value="${esc(d.fecha||hoy)}">`,0)+fg('integrantes','Integrantes del equipo','Escribe el nombre completo de cada persona. Puedes agregar hasta 8.',`<div id="ints"></div><button type="button" class="btn-w" id="addInt" style="margin-top:6px">+ Agregar integrante</button>`,0))}
 ${sec(2,'El problema y tu solución','Piensa en tu comunidad: ¿qué situación quieres mejorar y cómo?',
  fg('problematica','¿Qué problema identificaron?','Cuenta qué situación afecta a la comunidad y por qué importa. Con 2 o 3 frases basta.',txt('problematica',d.problematica,400,1))+fg('producto','¿Qué producto o solución proponen?','Ponle nombre y explica para qué sirve.',txt('producto',d.producto,300,1)))}
 ${sec(3,'Materiales y territorio','Aquí contamos con qué lo harán y a quién beneficia.',
  fg('materiales','¿Qué material reutilizarán?','Marca todos los que apliquen.',pills('materiales',['Plástico','Cartón','Tela','Otro'],d.materiales||[])+`<input name="material_otro" class="inp" style="margin-top:8px" maxlength="60" placeholder="¿Otro material? Escríbelo aquí" value="${esc(d.material_otro||'')}">`,1,'Elige al menos un material.')+
  fg('derivado','¿En qué producto se transforma?','El objeto final que sale de ese material.',txt('derivado',d.derivado,200))+fg('territorio','Comunidad o territorio de impacto','Barrio, vereda, municipio o comunidad que se beneficia.',txt('territorio',d.territorio,120)))}
 ${sec(4,'Evidencias','Las imágenes hacen que tu propuesta destaque. Se optimizan solas para que no pesen.',
  fg('bosquejo','Bosquejo del producto final','Un dibujo o boceto de cómo se verá.',drop('bosquejo','Subir bosquejo'),0)+
  fg('fotos','Fotos del producto terminado','Hasta 4 fotos reales del producto ya terminado. Se recortan en formato cuadrado (1:1) para que todas se vean del mismo tamaño. Puedes quitar cualquiera con la ×.',drop('fotos','Subir fotos'),0)+
  fg('video','Video de elaboración','Pega el enlace de tu video. Funciona con YouTube, Vimeo, Google Drive, Facebook, Instagram y TikTok. Si es de una red social, la publicación debe ser pública para que todos puedan verla.',`<input id="video" name="video" type="url" inputmode="url" class="inp" placeholder="Pega aquí el enlace (https://…)" value="${esc(d.video||'')}"><div class="pills" style="margin-top:8px">${['YouTube','Vimeo','Drive','Facebook','Instagram','TikTok'].map(n=>`<span class="mchip">${n}</span>`).join('')}</div>`,0))}
 </div><div id="s2" class="hidden">
 ${sec(5,'Tu empresa o marca','Ahora imagina tu producto como un negocio.',
  fg('empresa','Nombre de la empresa o marca','',txt('empresa',d.empresa,80))+fg('oferta','¿Qué ofrece o qué necesidad atiende?','Lo que le prometes a tus clientes.',txt('oferta',d.oferta,300,1))+
  fg('valores','Tres valores que la guían','Una palabra o frase corta en cada casilla.',[0,1,2].map(i=>`<div class="vrow"><span>${i+1}</span><input name="valor${i}" class="inp" maxlength="40" value="${esc(vl[i]||'')}" aria-label="Valor ${i+1}"></div>`).join(''),0))}
 ${sec(6,'Colores del logo','Toca el cuadro para elegir cada color y explica con detalle qué transmite y por qué lo escogiste.',[0,1,2].map(i=>`<div class="crow"><input type="color" name="hex${i}" value="${cl[i]?.hex||dc[i]}" aria-label="Color ${i+1}"><textarea name="cdesc${i}" class="inp" rows="3" maxlength="300" placeholder="¿Qué comunica el color ${i+1}? Explica qué sentimiento o idea representa y por qué lo elegiste.">${esc(cl[i]?.desc||'')}</textarea></div>`).join(''))}
 ${sec(7,'Diseño del logo','Cuéntanos cómo será y sube tus bocetos.',
  fg('elementos','¿Qué elementos incluirá?','Marca los que apliquen.',pills('elementos',['Ícono','Curvas','Líneas','Figuras','Letras','Otro'],d.elementos||[]),0)+
  fg('representa','¿Qué representa el elemento principal?','Explica por qué lo escogieron.',txt('representa',d.representa,200),0)+
  fg('logo1','Primera idea del logo','El primer boceto, aunque no sea perfecto.',drop('logo1','Subir primera idea'),0)+
  fg('logo2','Bosquejo final del logo','Cómo quedó después de mejorarlo.',drop('logo2','Subir bosquejo final'),0))}
 ${sec(8,'Redes sociales','Toca el logo de la red, pega el enlace de tu perfil o página y listo. En la ficha solo se mostrarán las redes que agregues. Esto es aparte del video de elaboración.',`<div id="redesList"></div><p class="hint" style="margin:.8rem 0 .5rem">Toca un logo para agregar esa red:</p><div class="rpick" id="rpick">${REDES.map(r=>`<button type="button" class="soc" data-add="${r.k}" aria-label="Agregar ${r.n}" title="${r.n}">${icon(r,26)}</button>`).join('')}</div>`)}
 </div><div class="fbar"><button type="button" class="btn-w hidden" id="back">Atrás</button><button type="button" class="btn" id="go2">Siguiente: tu marca</button><button type="button" class="btn hidden" id="save">Guardar propuesta</button></div></form>`);
 const f=$('#f'),val=n=>n==='materiales'?!!(f.querySelector('[name=materiales]:checked')||f.material_otro.value.trim()):f[n].value.trim().length>0;
 const upd=()=>{const ok=REQ.filter(([n])=>val(n)).length,pc=Math.round(ok/REQ.length*100);$('#pbar').style.width=pc+'%';$('#ptxt').textContent=pc===100?'¡Ficha completa! Ya puedes guardarla.':`Tu ficha va en ${pc} % · faltan ${REQ.length-ok} campo${REQ.length-ok===1?'':'s'} obligatorio${REQ.length-ok===1?'':'s'}`;
  f.querySelectorAll('[data-c]').forEach(c=>{const i=f[c.dataset.c];c.textContent=`${i.value.length}/${i.maxLength}`});REQ.forEach(([n])=>{if(val(n))f.querySelector(`[data-f=${n}]`)?.classList.remove('bad')})};
 f.addEventListener('input',upd);f.addEventListener('change',upd);upd();
 const ints=$('#ints'),rows=()=>[...ints.children],
  num=()=>rows().forEach((r,i)=>{r.firstChild.textContent=i+1;r.querySelector('[data-rmi]').style.visibility=rows().length>1?'visible':'hidden'});
 const addInt=(v='')=>{if(rows().length>=8)return toast('Máximo 8 integrantes');const r=document.createElement('div');r.className='vrow';
  r.innerHTML=`<span></span><input name="integrante" class="inp" maxlength="80" autocomplete="off" placeholder="Nombre y apellido" value="${esc(v)}" aria-label="Integrante"><button type="button" class="rm1" data-rmi aria-label="Quitar integrante">×</button>`;
  r.querySelector('[data-rmi]').onclick=()=>{r.remove();num()};ints.append(r);num()};
 (d.integrantes?.length?d.integrantes:['']).forEach(addInt);$('#addInt').onclick=()=>{addInt();ints.lastChild.querySelector('input').focus()};
 const rl=$('#redesList'),addRed=(k,v='')=>{const r=REDES.find(x=>x.k===k),row=document.createElement('div');row.className='rrow';
  row.innerHTML=`<span class="soc sm" title="${r.n}">${icon(r,22)}</span><div style="flex:1"><label class="sr" for="red_${k}">Enlace de ${r.n}</label><input id="red_${k}" name="red_${k}" type="url" inputmode="url" class="inp" maxlength="200" placeholder="${k==='whatsapp'?'Número con indicativo o enlace':'Pega aquí el enlace de '+r.n}" value="${esc(v)}"></div><button type="button" class="rm1" aria-label="Quitar ${r.n}">×</button>`;
  row.querySelector('.rm1').onclick=()=>{row.remove();$(`[data-add=${k}]`).hidden=false};rl.append(row);$(`[data-add=${k}]`).hidden=true;return row};
 REDES.forEach(r=>{if(d.redes?.[r.k])addRed(r.k,d.redes[r.k])});
 $('#rpick').onclick=e=>{const b=e.target.closest('[data-add]');if(b)addRed(b.dataset.add).querySelector('input').focus()};
 ['bosquejo','fotos','logo1','logo2'].forEach(pv);
 document.querySelectorAll('[data-up]').forEach(i=>{if(i.dataset.up==='fotos')i.multiple=true;i.onchange=async()=>{const k=i.dataset.up;
  for(const f0 of i.files){if(k==='fotos'&&IM.fotos.length>=4){toast('Máximo 4 fotos');break}const c=await compress(f0,k==='fotos'?1200:1600,.85,k==='fotos'),url=await rd(c);if(k==='fotos')IM.fotos.push({url,file:c});else IM[k]={url,file:c}}i.value='';pv(k)}});
 let cur=1;const step=n=>{cur=n;$('#s1').classList.toggle('hidden',n!==1);$('#s2').classList.toggle('hidden',n!==2);$('#back').classList.toggle('hidden',n===1);$('#go2').classList.toggle('hidden',n!==1);$('#save').classList.toggle('hidden',n!==2);
  $('#stp').innerHTML=`<div class="${n===1?'on':'done'}"><b>${n===1?1:'✓'}</b>Tu idea</div><hr><div class="${n===2?'on':''}"><b>2</b>Tu marca</div>`;$('#modal').scrollTo({top:0,behavior:'smooth'})};
 const check=s=>{let first=null;for(const [n,st] of REQ){if(st>s)continue;if(!val(n)){const g=f.querySelector(`[data-f=${n}]`);g.classList.add('bad');first=first||{n,st,g}}}
  if(first){step(first.st);setTimeout(()=>{first.g.scrollIntoView({block:'center',behavior:'smooth'});first.g.querySelector('input,textarea')?.focus({preventScroll:true})},120);toast(REQ.find(r=>r[0]===first.n)[2]);return false}return true};
 $('#go2').onclick=()=>{if(check(1))step(2)};$('#back').onclick=()=>step(1);
 $('#save').onclick=async()=>{if(!check(2))return;const redes={},bad=[];REDES.forEach(r=>{const raw=(f['red_'+r.k]?.value||'').trim();if(!raw)return;const u=normalizar(r.k,raw);u?redes[r.k]=u:bad.push(r.n)});if(bad.length){step(2);return toast('Revisa el enlace de '+bad[0]+': no parece válido.')}const g=n=>f[n].value.trim(),all=n=>[...f.querySelectorAll(`[name=${n}]:checked`)].map(x=>x.value),b=$('#save');
  if(g('video')&&!/^https?:\/\//i.test(g('video'))){step(1);return toast('El enlace del video debe empezar por https://')}
  b.disabled=true;b.textContent='Guardando…';
  try{const data={equipo:g('equipo'),redes,fecha:g('fecha'),integrantes:[...f.querySelectorAll('[name=integrante]')].map(i=>i.value.trim()).filter(Boolean),problematica:g('problematica'),producto:g('producto'),materiales:all('materiales'),material_otro:g('material_otro'),derivado:g('derivado'),territorio:g('territorio'),video:g('video'),empresa:g('empresa'),oferta:g('oferta'),valores:[0,1,2].map(i=>g('valor'+i)),colores:[0,1,2].map(i=>({hex:f['hex'+i].value,desc:g('cdesc'+i)})),elementos:all('elementos'),representa:g('representa'),
   bosquejo:await up(IM.bosquejo,user.id),logo1:await up(IM.logo1,user.id),logo2:await up(IM.logo2,user.id),fotos:await Promise.all(IM.fotos.map(it=>up(it,user.id)))};
   await saveProp(data,p?.id,user);closeModal();toast('¡Propuesta guardada!');onSaved()}
  catch(e){toast(e.message||'No se pudo guardar');b.disabled=false;b.textContent='Guardar propuesta'}}}
