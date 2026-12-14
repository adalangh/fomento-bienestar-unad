export const $=(s,r=document)=>r.querySelector(s);
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const svgImg=(t,c)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="${c}"/><text x="300" y="210" font-family="sans-serif" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">${t}</text></svg>`);
export function toast(m){const t=document.createElement('div');t.className='fixed left-1/2 -translate-x-1/2 bottom-6 z-50 bg-mar text-white px-4 py-2 rounded-lg shadow';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),3000)}
export function openModal(html,cls=''){let m=$('#modal');if(!m){m=document.createElement('div');m.id='modal';m.className='modal';m.innerHTML='<div class="sheet" id="sheet"></div>';document.body.append(m)}
 $('#sheet').className='sheet '+cls;$('#sheet').innerHTML=`<button class="x" data-close aria-label="Cerrar">×</button>`+html;m.classList.add('open');document.body.style.overflow='hidden';return $('#sheet')}
export function closeModal(){$('#modal')?.classList.remove('open');document.body.style.overflow=''}
const NET=[[/facebook\.com|fb\.watch|fb\.com/,'Facebook'],[/instagram\.com/,'Instagram'],[/tiktok\.com/,'TikTok'],[/youtu\.?be/,'YouTube'],[/vimeo\.com/,'Vimeo'],[/drive\.google\.com/,'Google Drive']];
export function embed(u){u=String(u||'').trim();if(!/^https?:\/\//i.test(u))return '<p class="text-sm" style="opacity:.7">El enlace del video no es válido.</p>';
 const fr=(src,cls='aspect-video w-full')=>`<iframe class="vframe ${cls}" src="${src}" title="Video del equipo" allowfullscreen loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>`;let m,h='';
 if(m=u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/))h=fr('https://www.youtube.com/embed/'+m[1]);
 else if(m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/))h=fr('https://player.vimeo.com/video/'+m[1]);
 else if(m=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))h=fr(`https://drive.google.com/file/d/${m[1]}/preview`);
 else if(m=u.match(/instagram\.com\/(?:[\w.]+\/)?(p|reels?|tv)\/([\w-]+)/))h=fr(`https://www.instagram.com/${m[1]==='reels'?'reel':m[1]}/${m[2]}/embed`,'vport');
 else if(m=u.match(/tiktok\.com\/.*\/video\/(\d+)/))h=fr('https://www.tiktok.com/embed/v2/'+m[1],'vport tt');
 else if(/facebook\.com|fb\.watch|fb\.com/.test(u))h=fr('https://www.facebook.com/plugins/video.php?show_text=false&href='+encodeURIComponent(u),/\/reel/.test(u)?'vport':'aspect-video w-full');
 else if(/\.(mp4|webm|mov|ogg)(\?|$)/i.test(u))h=`<video class="w-full" src="${esc(u)}" controls playsinline></video>`;
 let host='';try{host=new URL(u).hostname.replace(/^www\./,'')}catch{}
 const name=(NET.find(([r])=>r.test(u))||[0,host])[1];
 return h+`<a class="vlink" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${h?'Abrir el video en '+esc(name):'Ver el video en '+esc(name)} ↗</a>`+(h&&/facebook|instagram|tiktok/.test(u)?'<p class="hint" style="margin-top:6px">Si el video no se ve aquí, es porque la publicación no es pública. Usa el enlace de arriba.</p>':'')}
export const img=(s,a)=>s?`<img src="${esc(s)}" data-lb="${esc(s)}" class="rounded-lg border border-bor w-full max-h-64 object-contain bg-sur" alt="${a}">`:'<p class="text-sm opacity-60">Sin imagen</p>';
document.addEventListener('click',e=>{
 if(e.target.closest('[data-close]'))closeModal();
 const z=e.target.closest('[data-lb]');if(z){const o=document.createElement('div');o.className='fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-3';o.innerHTML=`<img src="${esc(z.dataset.lb)}" class="max-h-full max-w-full rounded" alt="">`;o.onclick=()=>o.remove();document.body.append(o)}});
addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
export async function compress(file,max=1600,q=.82,square=false){
 if(!file.type.startsWith('image/')||file.type==='image/svg+xml')return file;
 try{const b=await createImageBitmap(file);let sx=0,sy=0,sw=b.width,sh=b.height;
  if(square){const m=Math.min(sw,sh);sx=(sw-m)/2;sy=(sh-m)/2;sw=sh=m}
  const r=Math.min(1,max/Math.max(sw,sh)),c=document.createElement('canvas');c.width=Math.round(sw*r);c.height=Math.round(sh*r);
  c.getContext('2d').drawImage(b,sx,sy,sw,sh,0,0,c.width,c.height);
  const blob=await new Promise(res=>c.toBlob(res,'image/jpeg',q));if(!blob)return file;
  return new File([blob],file.name.replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'})}catch{return file}}
