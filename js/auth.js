import {sb} from './supabase.js';
import {$,openModal,closeModal,toast} from './utils.js';
export const getUser=async()=>(await sb.auth.getSession()).data.session?.user||null;
export const signOut=()=>sb.auth.signOut();
export const getPerfil=async id=>(await sb.from('gestores').select('*').eq('id',id).maybeSingle()).data;
export function onUserChange(cur,cb){let id=cur?.id;sb.auth.onAuthStateChange((_,s)=>{const u=s?.user||null;if(u?.id!==id){id=u?.id;cb(u)}})}
const base=()=>location.href.replace(/[?#].*$/,'').replace(/[^/]*$/,'');
const ERR={'Invalid login credentials':'Correo o contraseña incorrectos.','Email not confirmed':'Confirma tu correo antes de iniciar sesión (revisa tu bandeja).','User already registered':'Ese correo ya está registrado.'};
const tr=m=>ERR[m]||(/rate limit/i.test(m)?'Demasiados intentos. Espera unos minutos.':m);
const P={mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',lock:'<rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'};
const svg=(n,c='')=>`<svg class="${c}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const fld=(id,l,type,ac,icon,h='',pw=false)=>`<label class="lbl" for="${id}">${l}</label>${h?`<p class="hint">${h}</p>`:''}<div class="ifield">${svg(icon,'ico')}<input id="${id}" type="${type}" autocomplete="${ac}" class="inp ${pw?'pw':''}">${pw?`<button type="button" class="eye" data-eye="${id}" aria-label="Mostrar contraseña">${svg('eye')}</button>`:''}</div>`;
const shell=(t,p,title,sub,body)=>`<div class="authg"><aside class="aside"><div class="aart"><i></i><i></i><i></i></div><div><p class="eyebrow2" style="color:#fff;opacity:.85">Red de gestores · Fase II</p><h2 class="serif" style="margin-top:6px">${t}</h2><p class="ap">${p}</p></div></aside><div class="aform"><h2 class="serif atitle">${title}</h2><p class="asub">${sub}</p><form id="af" novalidate>${body}</form></div></div>`;
const MSG='<div id="msg" class="amsg" role="alert"></div>';
export function openAuth(mode='in'){
 const html=mode==='rec'?shell('Recupera tu acceso','Te enviaremos un enlace para que crees una nueva contraseña.','¿Olvidaste tu contraseña?','Escribe el correo de tu cuenta y te enviaremos el enlace.',
   fld('em','Correo electrónico','email','email','mail')+MSG+`<button class="btn w-full mt-4" id="go" type="submit">Enviar enlace</button><div class="aswitch"><span>¿Ya la recordaste?</span><button type="button" data-mode="in" class="alink">Iniciar sesión</button></div>`)
 :mode==='up'?shell('Únete a la red de gestores','Crea tu cuenta para publicar y editar las propuestas de tu equipo.','Crea tu cuenta','Llena tus datos. Solo toma un minuto.',
   fld('nm','Nombre completo','text','name','user','Nombre y apellido. Se mostrará en tu panel de gestor.')+fld('em','Correo electrónico','email','email','mail','Usa un correo que revises: ahí llegan la confirmación y la recuperación de contraseña.')+fld('tel','Número de teléfono','tel','tel','phone','Solo números. Si es de otro país, empieza con +.')+
   fld('pw','Crea una contraseña','password','new-password','lock','Mínimo 8 caracteres. Mezcla letras y números.',true)+fld('pw2','Confirma tu contraseña','password','new-password','lock','',true)+`<div class="rules" id="rules"></div>`+MSG+
   `<button class="btn w-full mt-4" id="go" type="submit">Crear mi cuenta</button><div class="aswitch"><span>¿Ya tienes cuenta?</span><button type="button" data-mode="in" class="btn-w">Iniciar sesión</button></div>`)
 :shell('Bienvenido de nuevo, gestor','Sube y mantén al día las propuestas de tu equipo.','Iniciar sesión','Ingresa con tu correo y contraseña.',
   fld('em','Correo electrónico','email','email','mail')+fld('pw','Contraseña','password','current-password','lock','',true)+`<div class="text-right"><button type="button" data-mode="rec" class="alink">¿Olvidaste tu contraseña?</button></div>`+MSG+
   `<button class="btn w-full mt-2" id="go" type="submit">Iniciar sesión</button><div class="aswitch"><span>¿Aún no tienes cuenta?</span><button type="button" data-mode="up" class="btn-w">Registrarme</button></div>`);
 const s=openModal(html,'auth');
 s.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>openAuth(b.dataset.mode));
 s.querySelectorAll('[data-eye]').forEach(b=>b.onclick=()=>{const i=$('#'+b.dataset.eye),v=i.type==='password';i.type=v?'text':'password';b.setAttribute('aria-label',v?'Ocultar contraseña':'Mostrar contraseña')});
 const msg=(t,ok)=>{$('#msg').textContent=t||'';$('#msg').className='amsg'+(t?(ok?' ok':' err'):'')};
 const rules=()=>{const r=$('#rules');if(!r)return;const a=$('#pw').value,b=$('#pw2').value,l=(ok,t)=>`<span class="${ok?'okr':''}">${ok?'✓':'○'} ${t}</span>`;r.innerHTML=l(a.length>=8,'8 o más caracteres')+l(!!b&&a===b,'Las contraseñas coinciden')};
 if(mode==='up'){$('#pw').addEventListener('input',rules);$('#pw2').addEventListener('input',rules);rules()}
 if(innerWidth>=768)setTimeout(()=>$('#nm,#em')?.focus(),60);
 $('#af').onsubmit=async e=>{e.preventDefault();msg('');const b=$('#go'),t0=b.textContent,email=$('#em').value.trim();b.disabled=true;b.textContent='Un momento…';
  try{
   if(mode==='rec'){if(!email)throw new Error('Escribe tu correo.');const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:base()+'restablecer.html'});if(error)throw error;msg('Si el correo está registrado, recibirás un enlace. Revisa también el spam.',true)}
   else if(mode==='up'){const nombre=$('#nm').value.trim(),tel=$('#tel').value.replace(/[\s()-]/g,''),pw=$('#pw').value;
    if(nombre.split(/\s+/).length<2)throw new Error('Escribe tu nombre completo (nombre y apellido).');
    if(!/^\S+@\S+\.\S+$/.test(email))throw new Error('Correo no válido.');
    if(!/^\+?\d{7,15}$/.test(tel))throw new Error('Teléfono no válido (solo números, de 7 a 15 dígitos).');
    if(pw.length<8)throw new Error('La contraseña debe tener al menos 8 caracteres.');
    if(pw!==$('#pw2').value)throw new Error('Las contraseñas no coinciden.');
    const {data,error}=await sb.auth.signUp({email,password:pw,options:{data:{nombre_completo:nombre,telefono:tel},emailRedirectTo:base()+'panel.html'}});
    if(error)throw error;if(data.user&&!data.user.identities?.length)throw new Error('Ese correo ya está registrado.');
    if(data.session){closeModal();toast('¡Bienvenido, '+nombre.split(' ')[0]+'!')}else msg('Cuenta creada. Revisa tu correo para confirmarla y luego inicia sesión.',true)}
   else{if(!email||!$('#pw').value)throw new Error('Escribe tu correo y tu contraseña.');const {error}=await sb.auth.signInWithPassword({email,password:$('#pw').value});if(error)throw error;closeModal();toast('¡Bienvenido!')}
  }catch(err){msg(tr(err.message))}b.disabled=false;b.textContent=t0}}
