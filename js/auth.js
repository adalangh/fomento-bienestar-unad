import {sb} from './supabase.js';
import {$,openModal,closeModal,toast,esc} from './utils.js';
export const getUser=async()=>(await sb.auth.getSession()).data.session?.user||null;
export const signOut=()=>sb.auth.signOut();
export const getPerfil=async id=>(await sb.from('gestores').select('*').eq('id',id).maybeSingle()).data;
export function onUserChange(cur,cb){let id=cur?.id;sb.auth.onAuthStateChange((_,s)=>{const u=s?.user||null;if(u?.id!==id){id=u?.id;cb(u)}})}
const base=()=>location.href.replace(/[^/]*$/,'').replace(/[?#].*$/,'');
const ERR={'Invalid login credentials':'Correo o contraseña incorrectos.','Email not confirmed':'Confirma tu correo antes de ingresar (revisa tu bandeja).','User already registered':'Ese correo ya está registrado.'};
const tr=m=>ERR[m]||(/rate limit/i.test(m)?'Demasiados intentos. Espera unos minutos.':m);
const fld=(id,l,type='text',ac='',h='')=>`<label class="lbl" for="${id}">${l}</label>${h?`<p class="hint">${h}</p>`:''}<input id="${id}" type="${type}" autocomplete="${ac}" class="inp">`;
const tabs=m=>`<div class="flex border-b border-bor mb-3">${[['in','Ingresar'],['up','Registrarme']].map(([k,t])=>`<button data-mode="${k}" class="flex-1 py-3 font-bold border-b-2 ${m===k?'border-nar text-nar':'border-transparent'}">${t}</button>`).join('')}</div>`;
export function openAuth(mode='in'){
 const s=openModal(mode==='rec'?`<h2 class="font-extrabold text-xl mb-1">Recuperar contraseña</h2><p class="text-sm mb-2">Te enviaremos un enlace al correo para crear una nueva.</p>${fld('em','Correo','email','email')}
  <button class="btn w-full mt-4" id="go">Enviar enlace</button><button data-mode="in" class="w-full py-3 text-sm font-bold underline">Volver a ingresar</button><p id="msg" class="text-sm mt-1" role="alert"></p>`
 :mode==='up'?`<h2 class="font-extrabold text-xl mb-1">Registro de gestores</h2><p class="text-sm mb-1">Crea tu cuenta para subir y editar propuestas.</p>${tabs('up')}
  ${fld('nm','Nombre completo','text','name','Nombre y apellido. Se mostrará en tu panel de gestor.')}${fld('em','Correo electrónico','email','email','Usa un correo que revises: ahí llegan la confirmación y la recuperación de contraseña.')}${fld('tel','Número de teléfono','tel','tel','Solo números. Si es de otro país, empieza con +.')}${fld('pw','Crea una contraseña','password','new-password','Mínimo 8 caracteres. Mezcla letras y números para que sea más segura.')}${fld('pw2','Confirma tu contraseña','password','new-password','Escríbela otra vez para asegurarnos de que es la misma.')}
  <p id="match" class="text-xs mt-1 h-4"></p><label class="text-sm"><input type="checkbox" id="sh"> Mostrar contraseñas</label>
  <button class="btn w-full mt-3" id="go">Crear cuenta</button><p id="msg" class="text-sm mt-2 text-red-600" role="alert"></p>`
 :`<h2 class="font-extrabold text-xl mb-1">Acceso para gestores</h2>${tabs('in')}${fld('em','Correo electrónico','email','email')}${fld('pw','Contraseña','password','current-password')}
  <label class="text-sm"><input type="checkbox" id="sh"> Mostrar contraseña</label>
  <button class="btn w-full mt-3" id="go">Ingresar</button><button data-mode="rec" class="w-full py-3 text-sm font-bold underline">¿Olvidaste tu contraseña?</button><p id="msg" class="text-sm text-red-600" role="alert"></p>`);
 s.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>openAuth(b.dataset.mode));
 const msg=(t,ok)=>{$('#msg').textContent=t;$('#msg').className='text-sm mt-2 '+(ok?'text-eco font-semibold':'text-red-600')};
 $('#sh')?.addEventListener('change',e=>s.querySelectorAll('#pw,#pw2').forEach(i=>i.type=e.target.checked?'text':'password'));
 const chk=()=>{const m=$('#match');if(!m||!$('#pw2').value){m&&(m.textContent='');return}const ok=$('#pw').value===$('#pw2').value;m.textContent=ok?'✓ Las contraseñas coinciden':'✗ Las contraseñas no coinciden';m.className='text-xs mt-1 h-4 '+(ok?'text-eco':'text-red-600')};
 $('#pw2')?.addEventListener('input',chk);mode==='up'&&$('#pw').addEventListener('input',chk);
 const b=$('#go');b.onclick=async()=>{msg('');const email=$('#em').value.trim();b.disabled=true;
  try{
   if(mode==='rec'){if(!email)throw new Error('Escribe tu correo.');const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:base()+'restablecer.html'});if(error)throw error;msg('Si el correo está registrado, recibirás un enlace. Revisa también el spam.',true)}
   else if(mode==='up'){const nombre=$('#nm').value.trim(),tel=$('#tel').value.replace(/[\s()-]/g,''),pw=$('#pw').value;
    if(nombre.split(/\s+/).length<2)throw new Error('Escribe tu nombre completo (nombre y apellido).');
    if(!/^\S+@\S+\.\S+$/.test(email))throw new Error('Correo no válido.');
    if(!/^\+?\d{7,15}$/.test(tel))throw new Error('Teléfono no válido (solo números, 7 a 15 dígitos).');
    if(pw.length<8)throw new Error('La contraseña debe tener al menos 8 caracteres.');
    if(pw!==$('#pw2').value)throw new Error('Las contraseñas no coinciden.');
    const {data,error}=await sb.auth.signUp({email,password:pw,options:{data:{nombre_completo:nombre,telefono:tel},emailRedirectTo:base()+'panel.html'}});
    if(error)throw error;if(data.user&&!data.user.identities?.length)throw new Error('Ese correo ya está registrado.');
    if(data.session){closeModal();toast('¡Bienvenido, '+nombre.split(' ')[0]+'!')}else msg('Cuenta creada. Revisa tu correo para confirmarla y luego ingresa.',true)}
   else{const {error}=await sb.auth.signInWithPassword({email,password:$('#pw').value});if(error)throw error;closeModal()}
  }catch(e){msg(tr(e.message))}b.disabled=false}}
