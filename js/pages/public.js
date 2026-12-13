import {$} from '../utils.js';
import {getUser,onUserChange} from '../auth.js';
import {listAll} from '../api.js';
import {renderHeader} from '../ui/header.js';
import {renderHero} from '../ui/hero.js';
import {mountGallery} from '../ui/gallery.js';
import {openViewer} from '../ui/viewer.js';
let user=await getUser(),res={list:[],demo:true},first=true;
const draw=()=>{renderHeader($('#hdr'),user,'public');renderHero($('#hero'),res,user)};
onUserChange(user,u=>{user=u;draw()});
const open=id=>{const p=res.list.find(x=>x.id==id);if(p)openViewer(p,{user,onChange:load})};
const g=mountGallery($('#gallery'),{onOpen:open});
async function load(){g.setLoading();res=await listAll();$('#demo').classList.toggle('hidden',!res.demo);g.setList(res.list);draw();
 if(first){first=false;const m=location.hash.match(/^#p=(.+)$/);if(m)open(decodeURIComponent(m[1]))}}
draw();load();
