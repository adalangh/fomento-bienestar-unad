import {$} from '../utils.js';
import {getUser,onUserChange} from '../auth.js';
import {listAll} from '../api.js';
import {renderHeader} from '../ui/header.js';
import {mountGallery} from '../ui/gallery.js';
import {openViewer} from '../ui/viewer.js';
let user=await getUser(),list=[];
renderHeader($('#hdr'),user,'public');
onUserChange(user,u=>{user=u;renderHeader($('#hdr'),user,'public')});
const g=mountGallery($('#gallery'),{onOpen:id=>openViewer(list.find(p=>p.id==id),{user,onChange:load})});
async function load(){const r=await listAll();list=r.list;$('#demo').classList.toggle('hidden',!r.demo);g.setList(list)}
load();
