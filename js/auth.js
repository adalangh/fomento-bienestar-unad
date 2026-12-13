import {sb} from './supabase.js';
import {$,openModal,closeModal,toast} from './utils.js';
export const getUser=async()=>(await sb.auth.getSession()).data.session?.user||null;
export const signOut=()=>sb.auth.signOut();
export function onUserChange(cur,cb){let id=cur?.id;sb.auth.onAuthStateChange((_,s)=>{const u=s?.user||null;if(u?.id!==id){id=u?.id;cb(u)}})}
export function openAuth(){openModal(`<h2 class="font-extrabold text-xl mb-2">Acceso para gestores</h2>
 <label class="lbl">Correo</label><input id="em" type="email" autocomplete="email" class="inp"><label class="lbl">Contraseña</label><input id="pw" type="password" autocomplete="current-password" class="inp">
 <div class="flex gap-2 mt-4"><button class="btn flex-1" id="doIn">Iniciar sesión</button><button class="btn2 flex-1" id="doUp">Crear cuenta</button></div><p id="aerr" class="text-sm text-red-600 mt-2"></p>`);
 const go=async up=>{const c={email:$('#em').value.trim(),password:$('#pw').value};
  const {data,error}=up?await sb.auth.signUp(c):await sb.auth.signInWithPassword(c);
  if(error){$('#aerr').textContent=error.message;return}
  if(data.session)closeModal();else toast('Revisa tu correo para confirmar la cuenta')};
 $('#doIn').onclick=()=>go(false);$('#doUp').onclick=()=>go(true)}
