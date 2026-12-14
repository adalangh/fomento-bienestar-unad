export const REDES=[
 {k:'facebook',n:'Facebook',bg:'#1877F2',svg:'<path fill="#fff" d="M14 8h2V5h-2.5C11 5 10 6.5 10 8.5V10H8v3h2v6h3v-6h2.2l.4-3H13V8.7c0-.5.2-.7.9-.7z"/>'},
 {k:'instagram',n:'Instagram',bg:'radial-gradient(circle at 30% 107%,#fdf497 0,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285AEB 90%)',svg:'<rect x="5" y="5" width="14" height="14" rx="4.5" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16" cy="8" r=".9" fill="#fff"/>'},
 {k:'tiktok',n:'TikTok',bg:'#000',svg:'<path fill="#fff" d="M15.5 4c.3 2 1.5 3.2 3.5 3.4v2.6c-1.3 0-2.5-.4-3.5-1.1v5.4a5 5 0 11-5-5c.3 0 .6 0 .9.1v2.7a2.4 2.4 0 101.5 2.2V4z"/>'},
 {k:'youtube',n:'YouTube',bg:'#FF0000',svg:'<rect x="4.5" y="7" width="15" height="10" rx="3" fill="#fff"/><path d="M10.5 9.7v4.6l4-2.3z" fill="#FF0000"/>'},
 {k:'x',n:'X',bg:'#000',svg:'<path d="M7 7l10 10M17 7L7 17" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'},
 {k:'whatsapp',n:'WhatsApp',bg:'#25D366',svg:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" transform="translate(2.4 2.4) scale(.8)"/>'},
 {k:'web',n:'Sitio web',bg:'#0B3568',svg:'<circle cx="12" cy="12" r="7.5" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M4.5 12h15M12 4.5c3 3.2 3 11.8 0 15M12 4.5c-3 3.2-3 11.8 0 15" fill="none" stroke="#fff" stroke-width="1.4"/>'}];
export const icon=(r,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${r.svg}</svg>`;
export const safeUrl=u=>/^https?:\/\/\S+$/i.test(u||'')?u:'';
export function normalizar(k,v){v=(v||'').trim();if(!v)return '';
 if(k==='whatsapp'&&/^[+\d\s()-]{7,}$/.test(v))return 'https://wa.me/'+v.replace(/\D/g,'');
 if(!/^https?:\/\//i.test(v))v='https://'+v.replace(/^\/+/,'');
 try{const u=new URL(v);return u.hostname.includes('.')?u.href:''}catch{return ''}}
