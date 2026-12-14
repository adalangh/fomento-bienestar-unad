import {sb} from './supabase.js';
import {BUCKET} from './config.js';
// Traduce entre las columnas de public.propuestas y el objeto "data" que usa la interfaz
const fromRow=r=>({id:r.id,owner_id:r.owner_id,created:r.created_at,data:{equipo:r.equipo,fecha:r.fecha,integrantes:r.integrantes||[],redes:r.redes||{},problematica:r.problematica,producto:r.solucion,materiales:r.materiales||[],material_otro:r.material_otro,derivado:r.producto_derivado,territorio:r.territorio,bosquejo:r.bosquejo_producto_url,fotos:r.fotos_producto||[],video:r.video_url,empresa:r.empresa_nombre,oferta:r.empresa_que_ofrece,valores:r.valores||[],colores:r.colores||[],elementos:r.elementos_logo||[],representa:r.representa_elemento,logo1:r.primera_idea_url,logo2:r.bosquejo_final_url}});
const toRow=d=>({equipo:d.equipo||'',fecha:d.fecha||null,integrantes:d.integrantes||[],redes:d.redes||{},problematica:d.problematica||'',solucion:d.producto||'',materiales:d.materiales||[],material_otro:d.material_otro||null,producto_derivado:d.derivado||'',territorio:d.territorio||'',bosquejo_producto_url:d.bosquejo||null,fotos_producto:d.fotos||[],video_url:d.video||null,empresa_nombre:d.empresa||'',empresa_que_ofrece:d.oferta||'',valores:d.valores||[],colores:d.colores||[],elementos_logo:d.elementos||[],representa_elemento:d.representa||null,primera_idea_url:d.logo1||null,bosquejo_final_url:d.logo2||null});
export async function listAll(){const {data,error}=await sb.from('propuestas').select('*').order('created_at',{ascending:false});
 if(error)throw error;return {list:(data||[]).map(fromRow)}}
export async function listMine(uid){const {data,error}=await sb.from('propuestas').select('*').eq('owner_id',uid).order('created_at',{ascending:false});
 if(error)throw error;return (data||[]).map(fromRow)}
export async function saveProp(data,id,user){const row=toRow(data);
 const r=id?await sb.from('propuestas').update(row).eq('id',id):await sb.from('propuestas').insert({...row,owner_id:user.id,owner_email:user.email});if(r.error)throw r.error}
export async function removeProp(id){const {error}=await sb.from('propuestas').delete().eq('id',id);if(error)throw error}
export async function uploadImage(file,uid){const path=`${uid}/${Date.now()}-${Math.random().toString(36).slice(2)}-${file.name.replace(/[^\w.]/g,'_')}`;
 const {error}=await sb.storage.from(BUCKET).upload(path,file);if(error)throw error;return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl}
export async function updatePerfil(uid,v){const {error}=await sb.from('gestores').update(v).eq('id',uid);if(error)throw error}
