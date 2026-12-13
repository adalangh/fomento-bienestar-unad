import {$,esc,openModal,closeModal,toast} from '../utils.js';
import {sb} from '../supabase.js';
import {updatePerfil} from '../api.js';
export function openProfile(user,pf,onSaved){
 openModal(`<h2 class="serif text-2xl font-semibold mb-1">Mi perfil</h2><label class="lbl">Nombre completo</label><input id="pn" class="inp" value="${esc(pf?.nombre_completo)}" autocomplete="name">
 <label class="lbl">Correo (no editable)</label><input class="inp" value="${esc(user.email)}" disabled><label class="lbl">Teléfono</label><input id="pt" type="tel" class="inp" value="${esc(pf?.telefono)}" autocomplete="tel">
 <button class="btn w-full mt-5" id="ps">Guardar cambios</button><p id="pm" class="text-sm text-red-600 mt-2" role="alert"></p>`);
 $('#ps').onclick=async()=>{const n=$('#pn').value.trim(),t=$('#pt').value.replace(/[\s()-]/g,'');
  if(n.split(/\s+/).length<2)return $('#pm').textContent='Escribe nombre y apellido.';if(!/^\+?\d{7,15}$/.test(t))return $('#pm').textContent='Teléfono no válido.';
  try{await updatePerfil(user.id,{nombre_completo:n,telefono:t});closeModal();toast('Perfil actualizado');onSaved()}catch(e){$('#pm').textContent=e.message}}}
export function openPassword(){
 openModal(`<h2 class="serif text-2xl font-semibold mb-1">Cambiar contraseña</h2><label class="lbl">Nueva contraseña (mínimo 8)</label><input id="a" type="password" class="inp" autocomplete="new-password">
 <label class="lbl">Confirmar contraseña</label><input id="b" type="password" class="inp" autocomplete="new-password"><button class="btn w-full mt-5" id="ps">Actualizar</button><p id="pm" class="text-sm text-red-600 mt-2" role="alert"></p>`);
 $('#ps').onclick=async()=>{const a=$('#a').value;if(a.length<8)return $('#pm').textContent='Mínimo 8 caracteres.';if(a!==$('#b').value)return $('#pm').textContent='Las contraseñas no coinciden.';
  const {error}=await sb.auth.updateUser({password:a});if(error)return $('#pm').textContent=error.message;closeModal();toast('Contraseña actualizada')}}
