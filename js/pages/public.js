import {$} from '../utils.js';
import {getUser,onUserChange} from '../auth.js';
import {listAll} from '../api.js';
import {renderHeader} from '../ui/header.js';
import {renderHero} from '../ui/hero.js';
import {mountGallery} from '../ui/gallery.js';
import {openViewer} from '../ui/viewer.js';
let user=await getUser(),res={list:[],demo:true};
const draw=()=>{renderHeader($('#hdr'),user,'public');renderHero($('#hero'),res,user)};
onUserChange(user,u=>{user=u;draw()});
const g=mountGallery($('#gallery'),{onOpen:id=>openViewer(res.list.find(p=>p.id==id),{user,onChange:load})});
async function load(){res=await listAll();$('#demo').classList.toggle('hidden',!res.demo);g.setList(res.list);draw()}
load();
