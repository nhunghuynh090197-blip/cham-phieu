const C='oke-v61',L='oke-lib',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'],OK=['cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
const P='https://cdnjs.cloudflare.com/ajax/libs/',LIB=[P+'xlsx/0.18.5/xlsx.full.min.js',P+'mammoth/1.6.0/mammoth.browser.min.js',P+'pdf.js/3.11.174/pdf.min.js',P+'pdf.js/3.11.174/pdf.worker.min.js',P+'jszip/3.10.1/jszip.min.js',P+'jspdf/2.5.1/jspdf.umd.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(Promise.all([caches.open(C).then(c=>c.addAll(F).then(()=>Promise.all(['BoGD_A4.pdf','NuaTo_24TN_6DS.pdf','Phieu_NuaTo_24TN_6DS_kem_de.docx','NuaTo_32TN_4DS.pdf','Phieu_NuaTo_32TN_4DS_kem_de.docx','OKE_cat_phach.pdf','OKE_cat_phach_tu_luan.pdf'].map(f=>c.add('phieu_in/'+f).catch(()=>c.add(f)).catch(()=>{}))))),caches.open(L).then(c=>Promise.all(LIB.map(u=>c.match(u).then(r=>r||c.add(u)).catch(()=>{}))))]))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==L).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
if(u.origin===location.origin){const net=fetch(e.request,{cache:'no-cache'}).then(res=>{if(res.ok&&!res.redirected){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res});
const old=()=>caches.match(e.request,{ignoreSearch:true});
/* mạng yếu quá 4 giây hoặc trang lỗi thì dùng bản đã lưu */
e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).then(res=>res.ok&&!res.redirected?res:old().then(r=>r||res)).catch(()=>old().then(r=>r||net)));e.waitUntil(net.catch(()=>{}));return}
if(OK.includes(u.hostname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(L).then(c=>c.put(e.request,cp))}return res})))});
