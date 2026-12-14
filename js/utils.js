export const $=(s,r=document)=>r.querySelector(s);
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const svgImg=(t,c)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="${c}"/><text x="300" y="210" font-family="sans-serif" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">${t}</text></svg>`);
export function toast(m){const t=document.createElement('div');t.className='fixed left-1/2 -translate-x-1/2 bottom-6 z-50 bg-mar text-white px-4 py-2 rounded-lg shadow';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),3000)}
export function openModal(html,cls=''){let m=$('#modal');if(!m){m=document.createElement('div');m.id='modal';m.className='modal';m.innerHTML='<div class="sheet" id="sheet"></div>';document.body.append(m)}
 $('#sheet').className='sheet '+cls;$('#sheet').innerHTML=`<button class="x" data-close aria-label="Cerrar">×</button>`+html;m.classList.add('open');document.body.style.overflow='hidden';return $('#sheet')}
export function closeModal(){$('#modal')?.classList.remove('open');document.body.style.overflow=''}
export function embed(u){let m;const f=s=>`<iframe class="w-full aspect-video rounded-lg" src="${s}" allowfullscreen></iframe>`;
 if(m=u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/))return f('https://www.youtube.com/embed/'+m[1]);
 if(m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/))return f('https://player.vimeo.com/video/'+m[1]);
 if(m=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/))return f(`https://drive.google.com/file/d/${m[1]}/preview`);
 return `<video class="w-full rounded-lg" src="${esc(u)}" controls playsinline></video>`}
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
