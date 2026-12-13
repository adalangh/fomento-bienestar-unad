import {$,toast} from '../utils.js';
import {sb} from '../supabase.js';
import {renderHeader} from '../ui/header.js';
import {openAuth} from '../auth.js';
renderHeader($('#hdr'),null,'');
const box=$('#box');let shown=false;
const bad=()=>{box.innerHTML='<h2 class="font-extrabold text-xl mb-2">Enlace no válido o vencido</h2><p class="text-sm mb-4">Solicita uno nuevo para cambiar tu contraseña.</p><button class="btn w-full" id="again">Recuperar contraseña</button>';$('#again').onclick=()=>openAuth('rec')};
function form(){if(shown)return;shown=true;
 box.innerHTML=`<h2 class="font-extrabold text-xl mb-1">Crea tu nueva contraseña</h2><label class="lbl" for="pw">Nueva contraseña (mínimo 8)</label><input id="pw" type="password" autocomplete="new-password" class="inp">
 <label class="lbl" for="pw2">Confirmar contraseña</label><input id="pw2" type="password" autocomplete="new-password" class="inp"><p id="msg" class="text-sm text-red-600 mt-2 h-5" role="alert"></p><button class="btn w-full mt-2" id="go">Guardar contraseña</button>`;
 $('#go').onclick=async()=>{const a=$('#pw').value,m=$('#msg');
  if(a.length<8)return m.textContent='Mínimo 8 caracteres.';if(a!==$('#pw2').value)return m.textContent='Las contraseñas no coinciden.';
  const {error}=await sb.auth.updateUser({password:a});if(error)return m.textContent=error.message;
  toast('Contraseña actualizada');setTimeout(()=>location.href='panel.html',1200)}}
sb.auth.onAuthStateChange(e=>{if(e==='PASSWORD_RECOVERY')form()});
setTimeout(async()=>{if(!shown){(await sb.auth.getSession()).data.session?form():bad()}},2500);
