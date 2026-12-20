const P={bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',user:'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',search:'m21 21-4.3-4.3M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16',sl:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4',clock:'M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20',cal:'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2',ok:'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3',warn:'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0M12 9v4M12 17h.01',home:'m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10',bm:'m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z',send:'m22 2-7 20-4-9-9-4zM22 2 11 13',shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10M9 12l2 2 4-4',x:'M18 6 6 18M6 6l12 12',ext:'M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',back:'m12 19-7-7 7-7M19 12H5',link:'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7',cap:'M22 10 12 5 2 10l10 5zM6 12v5c3 2 9 2 12 0v-5',pen:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',trash:'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',bolt:'m13 2-9 12h7l-1 8 9-12h-7z',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6',bellp:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M12 9v4M10 11h4M10.3 21a1.94 1.94 0 0 0 3.4 0',qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1',dl:'M12 3v12M7 10l5 5 5-5M5 21h14',copy:'M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const DAY=864e5,NOW=new Date(),T0=new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate());
const iso=n=>{if(n===null)return null;const d=new Date(T0.getFullYear(),T0.getMonth(),T0.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const CATS=['Akademik','Beasiswa','Lomba','Kegiatan','Organisasi'];
const BS=[['kampus','Dalam Kampus'],['luar','Luar Kampus']];
const SCOPED=['Beasiswa','Kegiatan','Lomba'];
const bsOf=i=>i&&SCOPED.includes(i.cat)?(i.bs==='luar'?'luar':'kampus'):null;
const PRODI=['Semua Prodi','Administrasi Publik','Agroteknologi','Akuntansi Syari’ah','Aqidah dan Filsafat Islam (Filsafat Agama)','Bahasa dan Sastra Arab','Bimbingan dan Konseling Islam','Biologi','Ekonomi Syari’ah','Fisika','Hukum Ekonomi Syari’ah (Muamalah)','Hukum Keluarga (Ahwal Syakhsiyah)','Hukum Pidana Islam','Hukum Tata Negara (Siyasah)','Ilmu Al-Qur’an dan Tafsir','Ilmu Hadist','Ilmu Hukum','Ilmu Komunikasi','Ilmu Perpustakaan dan Informasi Islam','Ilmu Politik','Kimia','Komunikasi Penyiaran Islam','Manajemen','Manajemen Dakwah','Manajemen Haji dan Umroh','Manajemen Keuangan Syari’ah','Manajemen Pendidikan Islam','Matematika','Pendidikan Profesi Guru','Pendidikan Agama Islam','Pendidikan Bahasa Arab','Pendidikan Bahasa Inggris','Pendidikan Biologi','Pendidikan Fisika','Pendidikan Guru MI','Pendidikan Islam Anak Usia Dini','Pendidikan Kimia','Pendidikan Matematika','Pengembangan Masyarakat Islam','Perbandingan Madzhab','Psikologi','Sastra Inggris','Sejarah Peradaban Islam','Sosiologi','Studi Agama-Agama','Tadris Bahasa Indonesia','Tasawuf Psikoterapi','Teknik Elektro','Teknik Informatika'];
const MON=['januari','februari','maret','april','mei','juni','juli','agustus','september','oktober','november','desember'];
/* ===== PENGATURAN FIREBASE: kalau perlu, tempel ulang firebaseConfig kamu di sini ===== */
const firebaseConfig = {
  apiKey: "AIzaSyA4zC03yv5tWuZzwmnA1wjBSBRRqHvO9w8",
  authDomain: "infosaring.firebaseapp.com",
  projectId: "infosaring",
  storageBucket: "infosaring.firebasestorage.app",
  messagingSenderId: "992210977257",
  appId: "1:992210977257:web:c7daf0080d8a3a06f48b78"
};
/* Email akun admin (verifikator). Akun lain yang login dianggap mahasiswa biasa.
   Tulis dengan huruf kecil, dan samakan dengan daftar di firestore.rules. */
const ADMIN_EMAILS = ["justjr95@gmail.com"];
/* ===== akhir pengaturan ===== */
const SHARED=['is-items','is-hidden','is-edits','is-approved'],C={},cp=v=>JSON.parse(JSON.stringify(v));
let FS=null;
const USER=()=>{try{return firebase.auth().currentUser}catch(e){return null}};
const LISTED=()=>{const u=USER();return !!u&&ADMIN_EMAILS.map(x=>x.toLowerCase()).includes((u.email||'').toLowerCase())};
const ADMIN=()=>LISTED()&&USER().emailVerified;
/* Data antrean berasal dari pengguna: paksa tipe dan nilainya sebelum ditampilkan */
const str=v=>typeof v==='string'?v:'';
const safeUrl=v=>/^https?:\/\/\S+$/i.test(str(v).trim())?str(v).trim():'';
const cleanQ=(r,docId)=>{const id=Number(docId);if(!r||typeof r!=='object'||!Number.isSafeInteger(id))return null;
 const prodi=(Array.isArray(r.prodi)?r.prodi:[]).filter(p=>PRODI.includes(p));
 return{id,uid:str(r.uid),name:str(r.name),role:str(r.role),title:str(r.title),src:str(r.src),sum:str(r.sum),url:safeUrl(r.url),
 cat:CATS.includes(r.cat)?r.cat:'Akademik',prodi:prodi.length?prodi:['Semua Prodi'],
 deadline:/^\d{4}-\d{2}-\d{2}$/.test(str(r.deadline))?r.deadline:null,
 pub:/^\d{4}-\d{2}-\d{2}$/.test(str(r.pub))?r.pub:null,
 flags:(Array.isArray(r.flags)?r.flags:[]).filter(Array.isArray).map(f=>[str(f[0]),str(f[1])]),
 verif:r.verif==='ok'?'ok':'cek',bs:r.bs==='luar'?'luar':'kampus'}};
const uname=u=>u?(u.displayName||(u.email||'').split('@')[0]):'';
const initials=n=>String(n||'?').trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const authErr=e=>({'auth/invalid-email':'Format email tidak valid.','auth/user-not-found':'Email atau kata sandi salah.','auth/wrong-password':'Email atau kata sandi salah.','auth/invalid-credential':'Email atau kata sandi salah.','auth/invalid-login-credentials':'Email atau kata sandi salah.','auth/email-already-in-use':'Email ini sudah terdaftar. Silakan masuk.','auth/weak-password':'Kata sandi minimal 6 karakter.','auth/too-many-requests':'Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.','auth/network-request-failed':'Tidak ada koneksi internet.','auth/operation-not-allowed':'Login email belum diaktifkan di Firebase Console.'}[e&&e.code]||'Terjadi kesalahan. Coba lagi.');
const fail=e=>{console.warn(e);alert('Gagal menyimpan ke server. Periksa internet lalu coba lagi.')};
const ping=()=>window.dispatchEvent(new Event('is-sync'));
const syncQ=v=>{if(!FS)return fail('offline');const old=C.q||[],om=new Map(old.map(r=>[String(r.id),JSON.stringify(r)])),keepIds=new Set();
 v.forEach(r=>{const id=String(r.id),j=JSON.stringify(r);keepIds.add(id);if(om.get(id)!==j)FS.collection('queue').doc(id).set({v:j}).catch(fail)});
 if(ADMIN())old.forEach(r=>{if(!keepIds.has(String(r.id)))FS.collection('queue').doc(String(r.id)).delete().catch(fail)});C.q=cp(v)};
const load=(k,d)=>{if(k==='is-qseed')return true;if(k==='is-queue')return C.q?cp(C.q):d;if(SHARED.includes(k))return k in C?cp(C[k]):d;
 try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}};
const save=(k,v)=>{if(k==='is-qseed')return;if(k==='is-queue')return syncQ(v);
 if(SHARED.includes(k)){C[k]=cp(v);if(!FS)return fail('offline');return FS.collection('store').doc(k).set({v:JSON.stringify(v)}).catch(fail)}
 try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
try{firebase.initializeApp(firebaseConfig);FS=firebase.firestore();
 SHARED.forEach(k=>FS.collection('store').doc(k).onSnapshot(d=>{if(d.exists){try{C[k]=JSON.parse(d.data().v)}catch(e){}}else delete C[k];ping()},e=>console.warn(e)));
 let qu=null,nu=null;firebase.auth().onAuthStateChanged(u=>{if(qu){qu();qu=null}if(nu){nu();nu=null}delete C.q;delete C.n;
  delete C.ud;
  if(u)FS.collection('users').doc(u.uid).get().then(d=>{C.ud=d.exists?d.data():{};ping()}).catch(e=>{console.warn(e);C.ud={};ping()});
  if(u)nu=FS.collection('notif').where('uid','==',u.uid).onSnapshot(s=>{C.n=s.docs.map(d=>{const r=d.data()||{};return{id:d.id,type:r.type==='approved'?'approved':'rejected',title:str(r.title),msg:str(r.msg),itemId:Number(r.itemId)||0,ts:Number(r.ts)||0,read:r.read===true}}).sort((a,b)=>b.ts-a.ts);ping()},e=>console.warn(e));
  if(u&&ADMIN())qu=FS.collection('queue').onSnapshot(s=>{C.q=s.docs.map(d=>{try{return cleanQ(JSON.parse(d.data().v),d.id)}catch(e){return null}}).filter(Boolean).sort((a,b)=>a.id-b.id);ping()},e=>console.warn(e));ping()});
}catch(e){console.warn('Firebase gagal dimuat',e)}
let nid=1;
const mk=(o)=>({id:nid++,code:'INF-'+NOW.getFullYear()+'-'+String(800+nid*7).padStart(4,'0'),pub:iso(0),prodi:['Semua Prodi'],ok:true,acct:'',loc:'',req:[],...o});
/* Ubah ke true hanya untuk uji coba tampilan */
const PAKAI_CONTOH=false;
const BASE=!PAKAI_CONTOH?[]:[
  mk({title:'Beasiswa BAZNAS Jawa Barat untuk Mahasiswa Berprestasi & Kurang Mampu',cat:'Beasiswa',d:0,src:'Kemahasiswaan UIN',srcFull:'Bagian Kemahasiswaan & Alumni UIN SGD',acct:'@kemahasiswaan.uinsgd',loc:'Gedung Student Center Lt. 1, Kampus 1 Cibiru',sum:'Program beasiswa bantuan biaya UKT semester ganjil dan pembinaan karakter bagi mahasiswa aktif UIN SGD Bandung ber-KTP Jawa Barat dengan IPK minimal 3.25 serta surat keterangan tidak mampu dari kelurahan.',req:['KTP Jawa Barat','IPK ≥ 3.25','SKTM Kelurahan'],target:'Seluruh Fakultas & Program Studi (S1 Aktif Semester 2–6)'}),
  mk({title:'Pendaftaran Sidang Munaqasyah Gelombang IV',cat:'Akademik',d:2,src:'Bagian Akademik Pusat',sum:'Pendaftaran sidang munaqasyah untuk mahasiswa semester akhir. Berkas diserahkan ke bagian akademik.',req:['Semester akhir']}),
  mk({title:'Lomba Inovasi UI/UX Nasional ISCO',cat:'Lomba',d:10,src:'Hima Informatika',ok:false,prodi:['Teknik Informatika'],sum:'Lomba desain UI/UX tingkat nasional untuk mahasiswa. Sumber belum diverifikasi admin.'}),
  mk({title:'Kuliah Umum: AI & Etika Akademik bersama Pakar ITB',cat:'Kegiatan',d:14,src:'Fakultas Sains & Teknologi',prodi:['Agroteknologi','Biologi','Fisika','Kimia','Matematika','Teknik Elektro','Teknik Informatika'],sum:'Kuliah umum terbuka untuk mahasiswa Sains & Teknologi.'}),
  mk({title:'Pendaftaran KKN Mandiri Periode Genap',cat:'Kegiatan',d:-12,src:'LP2M UIN SGD',sum:'Pendaftaran sudah ditutup.'})
].map(i=>({...i,deadline:iso(i.d),srcFull:i.srcFull||i.src,url:'https://uinsgd.ac.id'}));
const dstr=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const allItems=()=>{const ov=load('is-edits',{}),hid=load('is-hidden',[]);return [...BASE,...load('is-items',[])].filter(i=>!hid.includes(i.id)).map(i=>i.id>1e12&&!i.pm?{...i,pub:dstr(i.id)}:i).map(i=>ov[i.id]?{...i,...ov[i.id]}:i)};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s);
const left=i=>i.deadline?Math.round((new Date(i.deadline+'T00:00:00')-T0)/DAY):null;
const fmt=s=>s?new Date(s+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'Tidak dicantumkan';
const hrs=()=>Math.max(0,Math.ceil((new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate(),23,59)-new Date())/36e5));
function st(i){const d=left(i);
 if(d===null)return{k:'none',t:'Terbuka',dp:'Tenggat tidak dicantumkan',ic:'cal'};
 if(d<0)return{k:'berakhir',t:'Berakhir',dp:'Telah Ditutup ('+fmt(i.deadline)+')',ic:'x'};
 if(d===0)return{k:'mendesak',t:'Mendesak',dp:`<b>Hari ini, 23:59 WIB</b> <small>(Tersisa ${hrs()} jam lagi)</small>`,ic:'clock'};
 if(d<=3)return{k:'segera',t:'Segera',dp:d+' Hari lagi ('+fmt(i.deadline)+')',ic:'cal'};
 return{k:'terbuka',t:'Terbuka',dp:d+' Hari lagi ('+fmt(i.deadline)+')',ic:'cal'}}
const rank=i=>{const d=left(i);return d===null?5e3:d<0?1e4-d:d};
const vt=i=>i.ok?`<span class="vt">${ic('ok')} ${esc(i.src)}</span>`:`<span class="vt cek">${ic('warn')} ${esc(i.src)} (Perlu dicek)</span>`;
const pr=i=>i.prodi.includes('Semua Prodi')?'Semua Prodi':i.prodi.length>2?i.prodi.slice(0,2).join(', ')+' +'+(i.prodi.length-2)+' lainnya':i.prodi.join(', ');

const catTag=i=>{const b=bsOf(i);return `<span class="cats"><span class="cat">${esc(i.cat)}</span>${b==='luar'?'<span class="cat luar">Luar Kampus</span>':b==='kampus'?'<span class="cat kmp">Dalam Kampus</span>':''}</span>`};
function toast(m){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2800)}

(function(){
const S={tab:'home',cat:'Semua',bs:'Semua',qr:null,pend:0,fresh:new Set(),prodi:'Semua Prodi',q:'',hide:false,detail:null,saved:new Set(load('is-saved',[])),remind:new Set(load('is-remind',[])),
 u:{mode:'masuk',name:'',email:'',pw:'',err:'',busy:false},uid:null,after:null,
 f:{raw:'',title:'',cat:'Akademik',bs:'kampus',pub:'',date:'',nodate:false,prodi:['Semua Prodi'],src:'',url:'',agree:false},items:allItems()};
function hashPend(){const m=location.hash.match(/^#info-(\d+)$/);S.pend=m?+m[1]:0}
function tryOpen(){if(S.pend&&S.items.some(i=>i.id===S.pend)){S.detail=S.pend;S.tab='detail';S.pend=0;return true}return false}
const infoLink=id=>location.href.split('#')[0]+(id?'#info-'+id:'');
function markRead(){(C.n||[]).filter(n=>!n.read).forEach(n=>{S.fresh.add(n.id);if(FS)FS.collection('notif').doc(n.id).update({read:true}).catch(e=>console.warn(e))})}
const BN=()=>'Notification' in window;
function bnotify(title,body,tag,id){try{const n=new Notification(title,{body,tag,icon:'logo.png'});n.onclick=()=>{window.focus();if(id&&S.items.some(i=>i.id===id)){S.detail=id;go('detail')}else go('notif');n.close()}}catch(e){console.warn(e)}}
function checkDue(){if(!BN()||Notification.permission!=='granted')return;
 const done=load('is-bnotif',{}),t=iso(0),nd={};Object.keys(done).forEach(k=>{if(k.startsWith('n:')||done[k]===t)nd[k]=done[k]});let ch=false;
 dueRem().forEach(i=>{const k='d:'+i.id;if(nd[k]===t)return;nd[k]=t;ch=true;const d=left(i);bnotify(d===0?'Hari ini tenggat terakhir':'Tenggat '+d+' hari lagi',i.title,'due-'+i.id,i.id)});
 (C.n||[]).filter(n=>!n.read).forEach(n=>{const k='n:'+n.id;if(nd[k])return;nd[k]=1;ch=true;bnotify(n.type==='approved'?'Info kamu terverifikasi dan tayang':'Info kamu belum bisa tayang',n.title,'v-'+n.id,n.type==='approved'?n.itemId:0)});
 if(ch)save('is-bnotif',nd)}
function askNotif(){if(BN()&&Notification.permission==='default')Notification.requestPermission().then(()=>{checkDue();render()}).catch(e=>console.warn(e))}
setInterval(checkDue,36e5);
window.addEventListener('is-sync',()=>{S.items=allItems();const u=USER();tryOpen();checkDue();if(S.tab==='notif')markRead();
 if(u&&C.ud&&S.uid!==u.uid){S.uid=u.uid;(C.ud.saved||[]).forEach(x=>S.saved.add(x));(C.ud.remind||[]).forEach(x=>S.remind.add(x));keep()}
 if(!u)S.uid=null;
 if(u&&S.tab==='akun'&&S.after){const t=S.after;S.after=null;return go(t)}
 render()});
const keep=()=>{save('is-saved',[...S.saved]);save('is-remind',[...S.remind]);const u=USER();
 if(u&&FS)FS.collection('users').doc(u.uid).set({name:uname(u),email:u.email||'',saved:[...S.saved],remind:[...S.remind],updated:Date.now()},{merge:true}).catch(e=>console.warn(e))};
const queuePush=q=>{const a=load('is-queue',[]);a.push(q);save('is-queue',a)};
function card(i){const s=st(i);
 return `<article class="card ${s.k}"><button class="open" data-a="open" data-id="${i.id}" aria-label="Buka detail: ${esc(i.title)}">
 <div class="h">${catTag(i)}<span class="st ${s.k}">${s.k==='mendesak'?ic('warn')+' ':''}${s.t}</span></div>
 <h3>${esc(i.title)}</h3><div class="dp ${s.k}">${ic(s.ic)}<span>${s.dp}</span></div>
 <div class="ft">${vt(i)}<span>${ic('users')} ${esc(pr(i))}</span></div></button></article>`}

function home(){
 const q=S.q.toLowerCase();
 const l=S.items.filter(i=>(S.cat==='Semua'||i.cat===S.cat)&&(!SCOPED.includes(S.cat)||S.bs==='Semua'||bsOf(i)===S.bs)&&(S.prodi==='Semua Prodi'||i.prodi.includes('Semua Prodi')||i.prodi.includes(S.prodi))&&(!q||(i.title+i.src).toLowerCase().includes(q))&&(!S.hide||left(i)===null||left(i)>=0)).sort((a,b)=>rank(a)-rank(b));
 const u=S.items.filter(i=>left(i)===0).length;
 return `<section class="hero"><span class="pill">${ic('cap')} UIN Sunan Gunung Djati Bandung</span><p class="sys">Sistem Terintegrasi</p>
 <h1>Info<span>Saring</span></h1><p>Pilah informasi kampus, jangan ketinggalan tenggat penting akademik dan kegiatan.</p>
 ${u?`<button class="alert" data-a="urgent"><span class="ico">${ic('clock')}</span>${u} Pengumuman Mendesak Hari Ini<em>Cek ↓</em></button>`:''}</section>
 <div class="srch"><label class="sb">${ic('search')}<input id="q" type="search" placeholder="Cari beasiswa, lomba, kegiatan, organisasi..." value="${esc(S.q)}" aria-label="Cari pengumuman"></label>
 <button class="fb" data-a="hide" aria-pressed="${S.hide}" aria-label="Sembunyikan yang sudah berakhir" title="Sembunyikan yang sudah berakhir">${ic('sl')}</button></div>
 <div class="chips" role="group" aria-label="Kategori">${['Semua',...CATS].map(c=>`<button class="chip" data-a="cat" data-v="${c}" aria-pressed="${c===S.cat}">${c}</button>`).join('')}</div>
 ${SCOPED.includes(S.cat)?`<div class="chips sub" role="group" aria-label="Asal ${S.cat.toLowerCase()}">${[['Semua','Semua '+S.cat],...BS].map(b=>`<button class="chip sm" data-a="bs" data-v="${b[0]}" aria-pressed="${b[0]===S.bs}">${b[1]}</button>`).join('')}</div>`:''}<div class="tp"><span class="ico">${ic('pin')}</span><div><small>Target Prodi</small>${S.prodi==='Semua Prodi'?'Semua Jurusan & Prodi':esc(S.prodi)}</div>
 <select data-a="prodi" aria-label="Ganti target prodi">${PRODI.map(p=>`<option ${p===S.prodi?'selected':''}>${p}</option>`).join('')}</select></div>
 <div class="sortl"><span>${ic('clock')} Diurutkan dari tenggat terdekat</span><span>${l.filter(i=>i.ok).length} Terverifikasi</span></div>
 <div id="list" class="cgrid">${l.length?l.map(card).join(''):'<div class="empty">Belum ada info yang cocok.<br>Ubah kategori, prodi, atau kata kunci, atau kirim info baru lewat tab Kirim.</div>'}</div>
 <p class="hint" style="text-align:center;margin:20px 0"><a href="#admin" style="color:var(--g);font-weight:600">Masuk sebagai admin</a></p>`}

function detail(){const i=S.items.find(x=>x.id===S.detail);if(!i){S.tab='home';return home()}
 const s=st(i),d=left(i),sv=S.saved.has(i.id),rm=S.remind.has(i.id);
 return `<div class="narrow"><div class="dh"><button class="ib" data-a="back" aria-label="Kembali">${ic('back')}</button><h1>Detail Pengumuman</h1></div>
 <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><button class="back" data-a="back">${ic('back')} Kembali ke Beranda</button><span class="st ${s.k}">${s.t}</span></div>
 ${d===0?`<div class="cd">${ic('clock')} Tersisa ${hrs()} Jam Lagi <small>Hari Ini Tutup</small></div>`:d!==null&&d>0?`<div class="cd ok">${ic('cal')} Tersisa ${d} hari lagi</div>`:''}
 <article class="panel"><div class="h" style="display:flex;justify-content:space-between">${catTag(i)}</div>
 <h2 class="t" style="font-size:24px;margin-top:12px">${esc(i.title)}</h2>
 <div class="box">${ic('cal')} Dipublikasikan: ${fmt(i.pub)}<br>${ic('cal')} Tenggat Pendaftaran:<div class="big ${d!==null&&d>3?'ok':''}">${d===0?'Hari ini, '+new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})+' • 23:59 WIB':fmt(i.deadline)}</div>
 <small style="color:var(--mute);font-weight:700">SASARAN MAHASISWA</small><br>${esc(i.target||(i.prodi.includes('Semua Prodi')?'Semua Prodi':i.prodi.join(', ')))}</div>
 <div class="sh">Ringkasan Resmi</div><div class="sum">${esc(i.sum)}</div>
 ${i.req.length?`<p class="lab">SYARAT KUNCI TRIAGE:</p><div class="wr">${i.req.map(r=>`<span class="vt">${ic('ok')} ${esc(r)}</span>`).join('')}</div>`:''}<button class="cta sec2" style="margin-top:14px" data-a="qr" data-id="${i.id}">${ic('qr')} QR Code tautan asli</button></article>
 <article class="panel"><div style="display:flex;justify-content:space-between;align-items:center"><span class="lab" style="margin:0">SUMBER INFORMASI</span><span class="vt ${i.ok?'':'cek'}">${ic(i.ok?'ok':'warn')} ${i.ok?'Terverifikasi':'Perlu dicek'}</span></div>
 <div class="who" style="margin:12px 0"><span class="logo">SGD</span><div><b>${esc(i.srcFull)}</b><small>${i.ok?(bsOf(i)==='luar'?'Penyelenggara dari luar kampus':'Akun Resmi Kampus'):'Sumber belum diverifikasi admin'}</small></div></div>
 ${i.acct||i.loc?`<div class="box">${i.acct?`<div>@ ${esc(i.acct.replace('@',''))}</div>`:''}${i.loc?`<div>${ic('pin')} ${esc(i.loc)}</div>`:''}</div>`:''}
 <div class="warnb">${ic('warn')}<span>Cek pengumuman asli sebelum mendaftar. InfoSaring hanya menyaring dan merangkum jadwal agar Anda tidak terlambat.</span></div></article>
 <div class="bar acts"><a class="cta" style="text-decoration:none" href="${esc(safeUrl(i.url)||'https://uinsgd.ac.id')}" target="_blank" rel="noopener">Buka Pengumuman Asli ${ic('ext')}</a>
 <div class="row"><button class="cta sec2" data-a="remind" data-id="${i.id}" aria-pressed="${rm}">${ic('bellp')} ${rm?'Pengingat Aktif':'Ingatkan Saya'}</button><button class="cta sec2" data-a="save" data-id="${i.id}" aria-pressed="${sv}">${ic('bm')} ${sv?'Tersimpan':'Simpan'}</button></div></div></div>`}

function saved(){const l=S.items.filter(i=>S.saved.has(i.id)).sort((a,b)=>rank(a)-rank(b));
 return `<div class="eyebrow">${ic('bm')} DAFTAR PANTAUAN</div><h2 class="t">Simpanan</h2><p class="lead">Info yang kamu simpan, diurutkan dari tenggat terdekat.</p>
 <div class="cgrid">${l.length?l.map(card).join(''):'<div class="empty">Belum ada yang disimpan.<br>Buka detail pengumuman lalu tekan Simpan.</div>'}</div>`}

function form(){const f=S.f;
 return `<div class="narrow"><div class="eyebrow">${ic('send')} KONTRIBUSI INFO</div><h2 class="t">Kirim Informasi Kampus</h2>
 <p class="lead">Bantu sesama mahasiswa UIN SGD Bandung agar tidak tertinggal info penting dan batas waktu krusial.</p>
 <div class="banner"><span class="ico">${ic('ok')}</span><div><b>Terbuka untuk Ormawa & Mahasiswa</b><span>Informasi tervalidasi akan disiarkan ke beranda mahasiswa terkait dalam waktu maksimal 24 jam.</span></div></div>
 <details class="tidy"><summary>Rapikan dari teks pengumuman</summary><textarea class="inp" data-f="raw" placeholder="Tempel teks dari grup chat atau poster di sini">${esc(f.raw)}</textarea>
 <button class="cta sec2" data-a="tidy" type="button">Rapikan teks</button><p class="hint">Judul, kategori, tanggal, dan tautan terisi otomatis. Kamu masih bisa mengoreksinya.</p></details>
 <div class="panel"><label class="fl" for="f1">Judul Pengumuman *</label><input class="inp" id="f1" data-f="title" value="${esc(f.title)}" placeholder="Contoh: Pendaftaran Beasiswa Djarum Plus 2025"><p class="hint">Buat judul yang ringkas, akurat, dan mencantumkan instansi atau nama kegiatan.</p>
 <span class="fl">Kategori Informasi *</span><div class="grid2">${CATS.map(c=>`<button class="fc" data-a="fcat" data-v="${c}" aria-pressed="${f.cat===c}">${c}</button>`).join('')}</div>
 ${SCOPED.includes(f.cat)?`<span class="fl">Asal ${f.cat} *</span><div class="grid2">${BS.map(b=>`<button class="fc" data-a="fbs" data-v="${b[0]}" aria-pressed="${f.bs===b[0]}">${b[1]}</button>`).join('')}</div><p class="hint">Dalam Kampus: diselenggarakan UIN SGD, fakultas, atau organisasi kampus. Luar Kampus: dari pemerintah, perusahaan, yayasan, kampus lain, atau lembaga lain.</p>`:''}
 <label class="fl" for="f1p">Tanggal Publikasi Asli <span class="o">Opsional</span></label><input class="inp" type="date" id="f1p" data-f="pub" max="${iso(0)}" value="${esc(f.pub)}"><p class="hint">Tanggal pengumuman pertama kali diumumkan kampus. Kosongkan jika tidak tahu, nanti diisi tanggal tayang.</p>
 <label class="fl" for="f2">Tenggat Waktu Pendaftaran / Kegiatan <span class="o">Opsional</span></label><input class="inp" type="date" id="f2" data-f="date" value="${esc(f.date)}">
 <label class="ck"><input type="checkbox" data-f="nodate" ${f.nodate?'checked':''}><span>Tidak dicantumkan (tidak memiliki batas waktu tetap)</span></label>
 <span class="fl">Target Program Studi *</span><div class="wr sc">${PRODI.map(p=>`<button class="fc" data-a="fprodi" data-v="${p}" aria-pressed="${f.prodi.includes(p)}">${p}</button>`).join('')}</div><p class="hint">Pilih “Semua Prodi” jika pengumuman berlaku untuk seluruh mahasiswa kampus. Daftar prodi bisa digeser.</p>
 <label class="fl" for="f3">Nama Sumber Informasi *</label><input class="inp" id="f3" data-f="src" value="${esc(f.src)}" placeholder="Contoh: BEM Fakultas Sains & Teknologi">
 <label class="fl" for="f4">Tautan Pengumuman Asli (URL) *</label><input class="inp" id="f4" type="url" data-f="url" value="${esc(f.url)}" placeholder="https://uinsgd.ac.id/... atau tautan Instagram"><div class="qrrow"><button class="cta sec2 sm" type="button" data-a="scanqr">${ic('qr')} Pindai QR Code</button><button class="cta sec2 sm" type="button" data-a="pickqr">${ic('dl')} Unggah foto QR</button></div><input type="file" id="qrfile" accept="image/*" hidden><p class="hint">Punya QR Code dari poster atau pengumuman? Pindai atau unggah fotonya, tautan terisi otomatis. URL rujukan kredibel memudahkan pembaca mengonfirmasi keaslian kabar.</p></div>
 <div class="panel"><label class="ck"><input type="checkbox" data-f="agree" ${f.agree?'checked':''}><span>Informasi ini bersifat publik dan sah untuk mahasiswa UIN Sunan Gunung Djati.</span></label>
 <div class="sec">${ic('shield')}<span><b>Catatan Keamanan:</b> Jangan kirim data pribadi</span></div></div>
 <button class="cta" data-a="submit">${ic('send')} Kirim untuk Diperiksa</button><p class="hint" style="text-align:center;margin-bottom:12px">Kiriman akan diverifikasi oleh tim verifikator InfoSaring sebelum tampil di Beranda kampus.</p></div>`}

function account(){const u=USER(),m=S.u;
 if(u)return `<div class="narrow"><h2 class="t">Akun Saya</h2>
 <div class="panel"><div class="who"><span class="av" style="width:52px;height:52px;font-size:17px;background:var(--gl);color:var(--g)">${esc(initials(uname(u)))}</span><div><b style="font-size:17px">${esc(uname(u))}</b><small style="color:var(--mute)">${esc(u.email)}</small></div></div></div>
 <div class="stats"><div class="stat"><span class="ico">${ic('bm')}</span><div><b>${S.saved.size}</b>Disimpan</div></div><div class="stat"><span class="ico">${ic('bellp')}</span><div><b>${S.remind.size}</b>Pengingat</div></div></div>
 <div class="banner"><span class="ico">${ic('ok')}</span><div><b>Tersinkron ke akunmu</b><span>Simpanan dan pengingat ikut pindah saat kamu masuk dari perangkat lain. Kiriman info tercatat atas namamu.</span></div></div>
 ${ADMIN()?`<a class="cta sec2" style="text-decoration:none;margin-bottom:10px" href="#admin">${ic('shield')} Buka panel admin</a>`:''}
 <button class="cta sec2" data-a="ulogout" style="color:var(--red)">Keluar</button></div>`;
 const dft=m.mode==='daftar',lupa=m.mode==='lupa';
 return `<div class="narrow"><h2 class="t">${lupa?'Atur ulang kata sandi':dft?'Buat akun':'Masuk'}</h2>
 <p class="lead">${lupa?'Masukkan email akunmu. Tautan untuk membuat kata sandi baru akan dikirim ke email itu.':'Masuk untuk mengirim info kampus dan menyinkronkan simpanan serta pengingat di semua perangkatmu.'}</p>
 ${lupa?'':`<div class="seg" role="group" aria-label="Pilih masuk atau daftar" style="margin-bottom:14px"><button data-a="umode" data-v="masuk" aria-pressed="${!dft}">Masuk</button><button data-a="umode" data-v="daftar" aria-pressed="${dft}">Daftar</button></div>`}
 <div class="panel">${dft?`<label class="fl" for="un">Nama lengkap</label><input class="inp" id="un" data-u="name" autocomplete="name" value="${esc(m.name)}" placeholder="Nama sesuai KTM">`:''}
 <label class="fl" for="ue">Email</label><input class="inp" id="ue" type="email" data-u="email" autocomplete="email" value="${esc(m.email)}" placeholder="nama@email.com">
 ${lupa?'':`<label class="fl" for="up">Kata sandi</label><input class="inp" id="up" type="password" data-u="pw" autocomplete="${dft?'new-password':'current-password'}" value="${esc(m.pw)}">${dft?'<p class="hint">Minimal 6 karakter.</p>':''}`}
 <div class="err" role="alert">${esc(m.err)}</div>
 <div style="margin-top:14px"><button class="cta" data-a="usubmit" ${m.busy?'disabled':''}>${m.busy?'Memproses...':lupa?'Kirim tautan':dft?'Buat akun':'Masuk'}</button></div>
 <p class="hint" style="text-align:center;margin-top:12px">${lupa?'<button class="tlink" data-a="umode" data-v="masuk">Kembali ke halaman masuk</button>':dft?'':'<button class="tlink" data-a="umode" data-v="lupa">Lupa kata sandi?</button>'}</p></div></div>`}
function uauth(){const m=S.u,email=m.email.trim(),au=firebase.auth();
 if(!email)return m.err='Email belum diisi.',render();
 if(m.mode==='lupa'){m.busy=true;m.err='';render();
  return au.sendPasswordResetEmail(email).then(()=>{m.busy=false;m.mode='masuk';render();toast('Tautan atur ulang dikirim. Cek email kamu.')}).catch(e=>{m.busy=false;m.err=authErr(e);render()})}
 if(!m.pw)return m.err='Kata sandi belum diisi.',render();
 if(m.mode==='daftar'&&!m.name.trim())return m.err='Nama belum diisi.',render();
 m.busy=true;m.err='';render();
 const done=()=>{const n=uname(USER());S.u={mode:'masuk',name:'',email:'',pw:'',err:'',busy:false};ping();toast('Halo, '+n+'!')};
 const p=m.mode==='daftar'?au.createUserWithEmailAndPassword(email,m.pw).then(c=>c.user.updateProfile({displayName:m.name.trim()})):au.signInWithEmailAndPassword(email,m.pw);
 p.then(done).catch(e=>{m.busy=false;m.err=authErr(e);render()})}
function loginGate(){return `<div class="narrow"><h2 class="t">Kirim Informasi Kampus</h2><div class="panel" style="text-align:center">
 <span class="av" style="width:52px;height:52px;margin:0 auto 10px;background:var(--gl);color:var(--g)">${ic('user')}</span>
 <b style="display:block;font-size:17px">Masuk dulu untuk mengirim info</b><p class="lead" style="margin:6px 0 14px">Setiap kiriman dicatat atas nama pengirim agar tim verifikator bisa menghubungi bila ada yang perlu diperbaiki.</p>
 <button class="cta" data-a="ugoform">Masuk atau buat akun</button></div></div>`}

const dueRem=()=>S.items.filter(i=>S.remind.has(i.id)&&left(i)!==null&&left(i)>=0&&left(i)<=3).sort((a,b)=>rank(a)-rank(b));
function nbadge(){return(C.n||[]).filter(n=>!n.read).length+dueRem().length}
function bnBanner(){if(!BN())return'';const p=Notification.permission;
 if(p==='granted')return `<div class="banner"><span class="ico">${ic('ok')}</span><div><b>Notifikasi browser aktif</b><span>Kamu akan diberi tahu saat tenggat dekat atau kirimanmu diverifikasi, selama InfoSaring terbuka di browser.</span></div></div>`;
 if(p==='denied')return `<div class="warnb">${ic('warn')}<span>Notifikasi browser diblokir. Aktifkan lewat ikon gembok di sebelah alamat website, lalu muat ulang halaman.</span></div>`;
 return `<div class="panel"><b style="display:block">Aktifkan notifikasi browser</b><p class="lead" style="margin:4px 0 12px">Dapat pop-up saat tenggat tinggal 3 hari atau kirimanmu sudah diverifikasi admin.</p><button class="cta" data-a="bnon">${ic('bell')} Aktifkan notifikasi</button></div>`}
function notif(){const u=USER(),ns=C.n||[],rm=dueRem();
 const when=t=>t?new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'';
 const vr=!u?`<div class="panel" style="text-align:center"><b style="display:block;font-size:16px">Masuk untuk melihat status kirimanmu</b><p class="lead" style="margin:6px 0 14px">Kamu akan diberi tahu di sini saat info yang kamu kirim sudah diverifikasi atau perlu diperbaiki.</p><button class="cta" data-a="ulogin">Masuk atau buat akun</button></div>`
 :ns.length?ns.map(n=>{const ok=n.type==='approved',can=ok&&S.items.some(i=>i.id===n.itemId);
  const inner=`<span class="ico">${ic(ok?'ok':'warn')}</span><div><b>${ok?'Info kamu terverifikasi dan tayang':'Info kamu belum bisa tayang'}${S.fresh.has(n.id)?'<em class="new">Baru</em>':''}</b><span>${esc(n.title)}</span><small>${esc(n.msg)} ${when(n.ts)}</small></div>`;
  return can?`<button class="nrow approved" data-a="open" data-id="${n.itemId}">${inner}</button>`:`<div class="nrow ${ok?'approved':'rejected'}">${inner}</div>`}).join('')
 :'<div class="empty">Belum ada status kiriman.<br>Setelah kamu mengirim info lewat tab Kirim, hasil verifikasinya muncul di sini.</div>';
 return `<div class="narrow"><div class="eyebrow">${ic('bell')} NOTIFIKASI</div><h2 class="t">Notifikasi</h2><p class="lead">Status verifikasi info yang kamu kirim dan pengingat tenggat.</p>
 ${bnBanner()}
 <div class="sh">${ic('shield')} Status verifikasi kiriman</div>${vr}
 <div class="sh" style="margin-top:20px">${ic('clock')} Pengingat tenggat (3 hari atau kurang)</div>${rm.length?rm.map(i=>`<button class="nrow rm" data-a="open" data-id="${i.id}"><span class="ico">${ic('clock')}</span><div><b>${esc(i.title)}</b><small>${st(i).dp.replace(/<[^>]+>/g,'')}</small></div></button>`).join(''):'<div class="empty">Tidak ada pengingat yang mendekati tenggat.</div>'}</div>`}
function qrSvg(url){const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount(),m=3;let d='';
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+m} ${r+m}h1v1h-1z`;
 return{n,m,q,svg:`<svg viewBox="0 0 ${n+2*m} ${n+2*m}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}}
function qrTarget(){if(S.qr==='site')return{url:infoLink(0),t:'InfoSaring',sub:'Pindai untuk membuka beranda InfoSaring'};
 const i=S.items.find(x=>x.id===S.qr),u=i?safeUrl(i.url):'';return u?{url:u,t:i.title,sub:'Pindai untuk membuka pengumuman aslinya'}:null}
function qrModal(){const t=qrTarget();if(!t){S.qr=null;return''}
 let r;try{r=qrSvg(t.url)}catch(e){console.warn(e);return `<div class="modal qmodal"><div class="panel qrp"><b>QR Code gagal dibuat.</b><button class="cta sec2" style="margin-top:12px" data-a="qclose">Tutup</button></div></div>`}
 const local=S.qr==='site'&&(location.protocol==='file:'||/^(localhost|127\.)/.test(location.hostname));
 return `<div class="modal qmodal"><div class="panel qrp" role="dialog" aria-modal="true" aria-labelledby="qt"><div class="eyebrow" style="justify-content:center">${ic('qr')} QR CODE</div>
 <h2 class="t" id="qt" style="font-size:19px">${esc(t.t)}</h2><div class="qrbox">${r.svg}</div><p class="hint">${t.sub}</p>
 ${local?`<div class="warnb">${ic('warn')}<span>Website masih dibuka dari komputer sendiri. QR ini baru bisa dipindai orang lain setelah website di-online-kan.</span></div>`:''}
 <div class="lnk" style="margin:10px 0">${esc(t.url)}</div>
 <div class="two"><button data-a="qcopy">${ic('copy')} Salin tautan</button><button class="yes" data-a="qdl">${ic('dl')} Unduh PNG</button></div>
 <button class="cta sec2" style="margin-top:10px" data-a="qclose">Tutup</button></div></div>`}
function qrDownload(){const t=qrTarget();if(!t)return;
 try{const r=qrSvg(t.url),n=r.n+2*r.m,sc=Math.max(4,Math.floor(720/n)),cv=document.createElement('canvas');cv.width=cv.height=n*sc;
  const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#000';
  for(let a=0;a<r.n;a++)for(let b=0;b<r.n;b++)if(r.q.isDark(a,b))x.fillRect((b+r.m)*sc,(a+r.m)*sc,sc,sc);
  const nm='infosaring-qr-'+(S.qr==='site'?'situs':S.qr)+'.png';
  cv.toBlob(bl=>{const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.download=nm;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),3000)});
  toast('QR Code diunduh')}catch(e){console.warn(e);toast('Gagal mengunduh QR Code')}}
function qrCopy(){const t=qrTarget();if(!t)return;
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.url).then(()=>toast('Tautan disalin')).catch(()=>toast('Gagal menyalin. Salin manual dari tautan di atas.'));
 else toast('Salin manual dari tautan di atas.')}

let scanStream=null,scanRaf=0,scanEl=null;
function closeScan(){cancelAnimationFrame(scanRaf);if(scanStream){scanStream.getTracks().forEach(t=>t.stop());scanStream=null}if(scanEl){scanEl.remove();scanEl=null}}
function gotQR(text){const u=safeUrl(String(text||'').trim());
 if(!u){const n=Date.now();if(n-(gotQR.t||0)>2500){gotQR.t=n;toast('QR Code ini bukan tautan website')}return false}
 S.f.url=u;closeScan();render();toast('Tautan terisi dari QR Code');return true}
function openScan(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return toast('Kamera tidak tersedia. Pakai Unggah foto QR.');
 closeScan();scanEl=document.createElement('div');scanEl.className='modal qmodal';
 scanEl.innerHTML=`<div class="panel qrp" role="dialog" aria-modal="true" aria-label="Pindai QR Code"><h2 class="t" style="font-size:19px">Pindai QR Code</h2><div class="scanbox"><video playsinline muted></video></div><p class="hint">Arahkan kamera ke QR Code pada poster atau pengumuman.</p><button class="cta sec2" style="margin-top:10px" type="button">Batal</button></div>`;
 document.body.appendChild(scanEl);scanEl.querySelector('button').onclick=closeScan;
 const v=scanEl.querySelector('video'),cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
 navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}}).then(st=>{
  if(!scanEl){st.getTracks().forEach(t=>t.stop());return}
  scanStream=st;v.srcObject=st;v.play();
  const tick=()=>{if(!scanEl)return;
   if(v.readyState>=2&&v.videoWidth){cv.width=v.videoWidth;cv.height=v.videoHeight;cx.drawImage(v,0,0);const im=cx.getImageData(0,0,cv.width,cv.height),r=jsQR(im.data,im.width,im.height);if(r&&r.data&&gotQR(r.data))return}
   scanRaf=requestAnimationFrame(tick)};
  tick()}).catch(()=>{closeScan();toast('Kamera tidak bisa dibuka. Izinkan kamera atau pakai Unggah foto QR.')})}
function scanFile(f){if(!f)return;const img=new Image(),url=URL.createObjectURL(f);
 img.onload=()=>{const m=Math.min(1,1400/Math.max(img.width,img.height)),cv=document.createElement('canvas');cv.width=Math.round(img.width*m);cv.height=Math.round(img.height*m);
  const cx=cv.getContext('2d');cx.drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);
  const im=cx.getImageData(0,0,cv.width,cv.height),r=jsQR(im.data,im.width,im.height);
  if(r&&r.data)gotQR(r.data);else toast('QR Code tidak terbaca. Coba foto yang lebih jelas.')};
 img.onerror=()=>toast('Gambar tidak bisa dibuka');img.src=url}
function render(){
 const detailTab=S.tab==='detail';const me=USER();const nb=nbadge();
 const top=`<header class="top"><img class="lg" src="logo.png" alt="Logo UIN SGD"><div class="brand"><b>InfoSaring</b><span class="sgd">SGD</span><small>UIN Sunan Gunung Djati</small></div><button class="ib bell" data-a="bell" aria-label="Notifikasi${nb?', '+nb+' baru':''}">${ic('bell')}${nb?`<i class="dot">${nb>9?'9+':nb}</i>`:''}</button><button class="ib dark" data-a="akun" aria-label="${me?'Akun: '+esc(uname(me)):'Masuk atau daftar'}" style="font-size:12px;font-weight:800">${me?esc(initials(uname(me))):ic('user')}</button></header>`;
 const body=S.tab==='home'?home():detailTab?detail():S.tab==='saved'?saved():S.tab==='akun'?account():S.tab==='notif'?notif():USER()?form():loginGate();
 const nav=[['home','Beranda','home'],['saved','Simpanan','bm'],['form','Kirim','send']];
 $('#root').innerHTML=(detailTab?'':top)+`<main>${body}</main>`+(detailTab?'':`<nav class="bar nav" aria-label="Menu utama">${nav.map(n=>`<button class="nb" data-a="tab" data-v="${n[0]}" aria-current="${S.tab===n[0]}"><span>${ic(n[2])}</span>${n[1]}</button>`).join('')}</nav>`)+(S.qr?qrModal():'');
}
const go=(t)=>{S.tab=t;if(t==='notif'){S.fresh=new Set();markRead()}render();window.scrollTo(0,0)};

function tidy(){const raw=S.f.raw.trim();if(!raw)return toast('Tempel teks pengumuman dulu');
 const low=raw.toLowerCase(),f=S.f;f.title=raw.split('\n')[0].slice(0,120);
 const r=[['Organisasi',/oprec|open recruitment|open recruit|rekrutmen|calon (anggota|pengurus)|pendaftaran (anggota|pengurus|staf|staff)/],['Beasiswa',/beasiswa|bantuan biaya/],['Lomba',/lomba|kompetisi/],['Akademik',/akademik|krs|sidang|registrasi/],['Kegiatan',/seminar|webinar|kegiatan|workshop|kuliah umum|pelatihan/]].find(x=>x[1].test(low));if(r)f.cat=r[0];
 f.bs=/djarum|lpdp|tanoto|bank|eksternal|luar kampus|swasta|yayasan|bumn|astra|baznas|kemenag|kemdikbud|pemerintah|perusahaan/.test(low)?'luar':'kampus';
 let m=low.match(/(\d{1,2})\s+(januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)\s+(\d{4})/);
 if(m){f.date=`${m[3]}-${String(MON.indexOf(m[2])+1).padStart(2,'0')}-${m[1].padStart(2,'0')}`;f.nodate=false}
 else{m=low.match(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);if(m){f.date=`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;f.nodate=false}else{f.date='';f.nodate=true}}
 const u=raw.match(/https?:\/\/\S+/);if(u)f.url=u[0];
 render();toast('Teks dirapikan. Cek dulu sebelum dikirim.')}

const words=t=>new Set(t.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(/\s+/).filter(w=>w.length>3));
const dup=t=>{const a=words(t);if(!a.size)return null;return[...S.items,...load('is-queue',[])].find(o=>{const b=words(o.title);let n=0;a.forEach(w=>b.has(w)&&n++);return n/Math.min(a.size,b.size)>=.6})};

function submit(){const f=S.f;
 if(!f.title.trim())return toast('Judul belum diisi');
 if(!f.src.trim())return toast('Nama sumber belum diisi');
 if(!/^https?:\/\/\S+$/.test(f.url.trim()))return toast('Isi tautan asli yang diawali https://');
 if(!f.agree)return toast('Centang pernyataan informasi publik dulu');
 const flags=[],d=dup(f.title);
 if(d)flags.push(['Kemungkinan duplikat','Judul mirip dengan: '+d.title]);
 if(!f.date&&!f.nodate)flags.push(['Data belum lengkap','Batas waktu belum diisi dan tidak ditandai Tidak dicantumkan.']);
 const me=USER();if(!me)return go('akun');
 queuePush({id:Date.now(),name:uname(me),role:'Mahasiswa ('+(me.email||'')+')',uid:me.uid,cat:f.cat,bs:SCOPED.includes(f.cat)?f.bs:'kampus',title:f.title.trim(),prodi:[...f.prodi],pub:f.pub||null,deadline:f.nodate?null:(f.date||null),src:f.src.trim(),url:f.url.trim(),flags,verif:flags.length?'cek':'ok'});
 S.f={raw:'',title:'',cat:'Akademik',bs:'kampus',pub:'',date:'',nodate:false,prodi:['Semua Prodi'],src:'',url:'',agree:false};
 go('home');toast('Terkirim. Admin akan memeriksa dulu.')}

document.addEventListener('input',e=>{const uk=e.target.dataset.u;if(uk)S.u[uk]=e.target.value;const k=e.target.dataset.f;if(k){S.f[k]=e.target.type==='checkbox'?e.target.checked:e.target.value}
 if(e.target.id==='q'){S.q=e.target.value;const pos=e.target.selectionStart;render();const q=$('#q');q.focus();q.setSelectionRange(pos,pos)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.u&&!S.u.busy)uauth()});
document.addEventListener('change',e=>{if(e.target.dataset.a==='prodi'){S.prodi=e.target.value;render()}
 if(e.target.dataset.f==='nodate'||e.target.dataset.f==='agree'){S.f[e.target.dataset.f]=e.target.checked}});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-a],a[data-a]');if(!b||!b.closest('#root'))return;
 const a=b.dataset.a,id=+b.dataset.id,v=b.dataset.v;
 if(a==='tab')return go(v);
 if(a==='cat'){S.cat=v;S.bs='Semua'}
 else if(a==='hide')S.hide=!S.hide;
 else if(a==='open'){S.detail=id;return go('detail')}
 else if(a==='back'){if(/^#info-/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);return go('home')}
 else if(a==='urgent'){const t=S.items.find(i=>left(i)===0);if(t){S.detail=t.id;return go('detail')}}
 else if(a==='save'){S.saved.has(id)?S.saved.delete(id):S.saved.add(id);keep();toast(S.saved.has(id)?'Disimpan':'Dihapus dari simpanan')}
 else if(a==='remind'){S.remind.has(id)?S.remind.delete(id):S.remind.add(id);keep();if(S.remind.has(id))askNotif();toast(S.remind.has(id)?'Pengingat aktif. Kamu akan diingatkan menjelang tenggat':'Pengingat dimatikan')}
 else if(a==='bnon'){askNotif();return}
 else if(a==='bell')return go('notif');
 else if(a==='fcat')S.f.cat=v;
 else if(a==='fbs')S.f.bs=v;
 else if(a==='scanqr')return openScan();
 else if(a==='pickqr'){const fi=$('#qrfile');if(fi)fi.click();return}
 else if(a==='bs')S.bs=v;
 else if(a==='qr'){const it=S.items.find(x=>x.id===id);if(!it||!safeUrl(it.url))return toast('Info ini belum punya tautan asli');S.qr=id}
 else if(a==='qrsite')S.qr='site';
 else if(a==='qclose')S.qr=null;
 else if(a==='qdl')return qrDownload();
 else if(a==='qcopy')return qrCopy();
 else if(a==='ulogin'){S.after='notif';return go('akun')}
 else if(a==='fprodi'){const p=S.f.prodi;if(v==='Semua Prodi')S.f.prodi=['Semua Prodi'];else{const s=new Set(p);s.delete('Semua Prodi');s.has(v)?s.delete(v):s.add(v);S.f.prodi=s.size?[...s]:['Semua Prodi']}}
 else if(a==='akun')return go('akun');
 else if(a==='umode'){S.u.mode=v;S.u.err=''}
 else if(a==='usubmit')return uauth();
 else if(a==='ugoform'){S.after='form';return go('akun')}
 else if(a==='ulogout'){firebase.auth().signOut().then(()=>{S.saved=new Set();S.remind=new Set();save('is-saved',[]);save('is-remind',[]);go('home');toast('Kamu sudah keluar')});return}
 else if(a==='tidy')return tidy();
 else if(a==='submit')return submit();
 render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(scanEl)closeScan();else if(S.qr){S.qr=null;render()}}});
document.addEventListener('change',e=>{if(e.target.id==='qrfile'){scanFile(e.target.files[0]);e.target.value=''}});
document.addEventListener('click',e=>{if(S.qr&&e.target.classList&&e.target.classList.contains('qmodal')){S.qr=null;render()}});
window.addEventListener('hashchange',()=>{hashPend();if(tryOpen())render()});
hashPend();tryOpen();
render();

const refresh=()=>{S.items=allItems();checkDue();if(S.tab!=='form')render()};
window.addEventListener('focus',refresh);window.addEventListener('storage',refresh);

})();
(function(){
const QSEED=[
 {id:900,name:'Ahmad Fauzi',role:'Mahasiswa Sains & Teknologi',cat:'Kegiatan',title:'Webinar Nasional Cyber Security Hima IF',prodi:['Teknik Informatika'],d:8,src:'Hima Informatika (@himaif_uinsgd)',url:'https://www.instagram.com/himaif_uinsgd',flags:[['Kemungkinan duplikat','Sistem mendeteksi judul serupa pernah diajukan 3 hari lalu dari pengurus departemen kominfo fakultas.']],verif:'cek'},
 {id:901,name:'Siti Rahma',role:'DEMA UIN SGD',cat:'Akademik',title:'Bantuan Biaya Kuota Kuliah Semester Genap',prodi:['Semua Prodi'],d:null,src:'DEMA UIN SGD',url:'https://docs.google.com/forms',flags:[['Data belum lengkap','Tautan resmi surat edaran rektorat atau nomor surat keputusan belum dilampirkan oleh pengunggah.']],verif:'cek'},
 {id:902,name:'Kemahasiswaan FSH',role:'Fakultas Syariah & Hukum',cat:'Lomba',title:'Lomba Debat Hukum Nasional',prodi:['Ilmu Hukum'],d:15,src:'Surat Resmi Dekanat FSH',url:'https://uinsgd.ac.id',flags:[],verif:'ok'}];
const A={q:[],approved:load('is-approved',0),edit:null,del:null,rs:{}};
const authed=()=>ADMIN();
const notify=(x,type,itemId,msg)=>{if(!FS||!x||!x.uid)return;FS.collection('notif').add({uid:x.uid,type,title:x.title,itemId:itemId||0,msg:msg||'',ts:Date.now(),read:false}).catch(e=>{console.warn(e);toast('Notifikasi ke pengirim gagal disimpan. Periksa Firestore Rules untuk koleksi notif.')})};
function loadQ(){
  A.q=load('is-queue',[]);A.approved=load('is-approved',0)}
function panel(){
 const q=A.q;
 return `<div class="eyebrow">${ic('shield')} PORTAL KURASI KAMPUS</div><h2 class="t" style="font-size:26px">Panel Moderasi Admin</h2>
 <div class="stats"><div class="stat"><span class="ico">${ic('clock')}</span><div><b>${q.length}</b>Menunggu Review</div></div><div class="stat"><span class="ico">${ic('ok')}</span><div><b>${A.approved}</b>Disetujui Hari Ini</div></div></div>
 <div class="feed"><span style="background:none;font-size:13px;font-weight:500;padding:0">${ic('bolt')} UIN SGD Kampus 1 & 2 Feed</span><span>Sinkron Otomatis</span></div>
 ${q.length?'<div class="qgrid">'+q.map(x=>`<article class="card" style="border-top-color:var(--line)"><div class="who"><span class="av">${esc(x.name.split(' ').map(w=>w[0]).slice(0,2).join(''))}</span><div><b>${esc(x.name)}</b><small>${esc(x.role)}</small></div>${catTag(x)}</div>
 <h3>${esc(x.title)}</h3><div class="mt"><span>${ic('users')} ${esc(x.prodi.join(', '))}</span><span class="${x.deadline?'':'bad'}">${ic(x.deadline?'cal':'x')} ${x.deadline?fmt(x.deadline):'Tidak dicantumkan'}</span></div>
 <div class="lnk">${ic('link')} ${esc(x.src||'Sumber tidak diisi')}</div>
 ${x.flags.length?x.flags.map(f=>`<div class="flag"><b>${ic('warn')} ${esc(f[0])}</b>${esc(f[1])}</div>`).join(''):`<div class="flag okf">${ic('ok')} Semua data lengkap & terverifikasi</div>`}
 <p class="lab">VERIFIKASI KEASLIAN SUMBER</p><div class="seg"><button data-a="verif" data-id="${x.id}" data-v="ok" aria-pressed="${x.verif==='ok'}">${ic('ok')} Terverifikasi</button><button class="cekb" data-a="verif" data-id="${x.id}" data-v="cek" aria-pressed="${x.verif==='cek'}">${ic('warn')} Perlu dicek</button></div>
 <label class="fl" for="r${x.id}">Alasan jika ditolak <span class="o">Opsional</span></label><input class="inp" id="r${x.id}" data-r="${x.id}" value="${esc(A.rs[x.id]||'')}" placeholder="Contoh: tautan asli belum valid">
 <div class="two three"><button class="ed" data-a="edit" data-kind="q" data-id="${x.id}">${ic('pen')} Edit</button><button data-a="reject" data-id="${x.id}">${ic('x')} Tolak</button><button class="yes" data-a="approve" data-id="${x.id}">${ic('ok')} Setujui</button></div></article>`).join('')+'</div>':'<div class="empty">Tidak ada kiriman yang menunggu.<br>Kiriman baru dari tab Kirim muncul di sini.</div>'}
 ${published()}
 <div class="guide"><b>${ic('shield')} Panduan Kurasi InfoSaring</b>Pastikan setiap edaran mencantumkan penyelenggara resmi atau tautan ke portal akademik terdaftar (uin-sgd.ac.id) guna melindungi mahasiswa dari penipuan.</div>`}



const togP=(p,v)=>{if(v==='Semua Prodi')return['Semua Prodi'];const s=new Set(p);s.delete('Semua Prodi');s.has(v)?s.delete(v):s.add(v);return s.size?[...s]:['Semua Prodi']};
function published(){const l=allItems().sort((a,b)=>rank(a)-rank(b));
 return `<h2 class="t" style="font-size:20px;margin:26px 0 10px">Pengumuman Tayang (${l.length})</h2>`+(l.length?`<div class="qgrid">`+l.map(i=>{const s=st(i);return `<article class="card ${s.k}"><div class="h">${catTag(i)}<span class="st ${s.k}">${s.t}</span></div><h3 style="font-size:16px">${esc(i.title)}</h3><div class="mt"><span>${ic('cal')} ${i.deadline?fmt(i.deadline):'Tidak dicantumkan'}</span><span>${ic('users')} ${esc(pr(i))}</span></div><div class="ft">${vt(i)}</div><div class="two"><button class="ed" data-a="edit" data-kind="i" data-id="${i.id}">${ic('pen')} Edit</button><button data-a="del" data-id="${i.id}" style="color:var(--red)">${ic('trash')} ${A.del===i.id?'Yakin hapus?':'Hapus'}</button></div></article>`}).join('')+'</div>':'<div class="empty">Belum ada pengumuman tayang.</div>')}
function editor(){const e=A.edit;if(!e)return'';const f=e.f;
 return `<div class="modal"><div class="panel" role="dialog" aria-modal="true" aria-labelledby="et" style="max-width:560px;margin:0 auto">
 <h2 class="t" id="et" style="font-size:22px">Edit Informasi</h2>
 <label class="fl" for="e1">Judul Pengumuman</label><input class="inp" id="e1" data-e="title" value="${esc(f.title)}">
 <span class="fl">Kategori</span><div class="grid2">${CATS.map(c=>`<button class="fc" data-a="ecat" data-v="${c}" aria-pressed="${f.cat===c}">${c}</button>`).join('')}</div>
 ${SCOPED.includes(f.cat)?`<span class="fl">Asal ${f.cat}</span><div class="grid2">${BS.map(b=>`<button class="fc" data-a="ebs" data-v="${b[0]}" aria-pressed="${f.bs===b[0]}">${b[1]}</button>`).join('')}</div>`:''}
 <label class="fl" for="e1p">Tanggal Publikasi</label><input class="inp" type="date" id="e1p" data-e="pub" max="${iso(0)}" value="${esc(f.pub)}">
 <label class="fl" for="e2">Tenggat</label><input class="inp" type="date" id="e2" data-e="date" value="${esc(f.date)}">
 <label class="ck"><input type="checkbox" data-e="nodate" ${f.nodate?'checked':''}><span>Tidak dicantumkan</span></label>
 <span class="fl">Target Program Studi</span><div class="wr sc">${PRODI.map(p=>`<button class="fc" data-a="eprodi" data-v="${p}" aria-pressed="${f.prodi.includes(p)}">${p}</button>`).join('')}</div>
 <label class="fl" for="e3">Nama Sumber</label><input class="inp" id="e3" data-e="src" value="${esc(f.src)}">
 <label class="fl" for="e4">Tautan Pengumuman Asli</label><input class="inp" id="e4" data-e="url" value="${esc(f.url)}">
 <label class="fl" for="e5">Ringkasan</label><textarea class="inp" id="e5" rows="4" data-e="sum">${esc(f.sum)}</textarea>
 <span class="fl">Verifikasi sumber</span><div class="seg"><button data-a="eok" data-v="ok" aria-pressed="${f.ok}">${ic('ok')} Terverifikasi</button><button class="cekb" data-a="eok" data-v="cek" aria-pressed="${!f.ok}">${ic('warn')} Perlu dicek</button></div>
 <div class="two"><button data-a="ecancel">Batal</button><button class="yes" data-a="esave">Simpan perubahan</button></div></div></div>`}
function saveEdit(){const e=A.edit,f=e.f;
 if(!f.title.trim())return toast('Judul belum diisi');
 if(f.url.trim()&&!/^https?:\/\/\S+$/.test(f.url.trim()))return toast('Tautan harus diawali https://');
 const dl=f.nodate?null:(f.date||null);
 const b={title:f.title.trim(),cat:f.cat,bs:SCOPED.includes(f.cat)?f.bs:'kampus',deadline:dl,prodi:[...f.prodi],src:f.src.trim(),url:f.url.trim(),sum:f.sum.trim(),...(f.pub?{pub:f.pub,pm:1}:{})};
 if(e.kind==='q'){A.q=load('is-queue',[]);const x=A.q.find(r=>r.id===e.id);if(x){Object.assign(x,b,{verif:f.ok?'ok':'cek'});const done=b.url&&(dl||f.nodate);x.flags=x.flags.filter(g=>!(g[0]==='Data belum lengkap'&&done));save2()}}
 else{const ov=load('is-edits',{});ov[e.id]={...b,url:b.url||'https://uinsgd.ac.id',srcFull:b.src,ok:f.ok};save('is-edits',ov)}
 A.edit=null;render();toast('Perubahan disimpan')}
document.addEventListener('input',e=>{const rk=e.target.dataset.r;if(rk)A.rs[rk]=e.target.value;const k=e.target.dataset.e;if(k&&A.edit)A.edit.f[k]=e.target.type==='checkbox'?e.target.checked:e.target.value});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&A.edit){A.edit=null;render()}});
function loginView(){return `<main class="login"><div class="panel"><div class="eyebrow">${ic('shield')} AKSES TERBATAS</div><h2 class="t" style="font-size:24px">Masuk Admin</h2>
 <p class="lead">Halaman ini hanya untuk tim verifikator InfoSaring.</p>
 <label class="fl" for="u">Email admin</label><input class="inp" id="u" type="email" autocomplete="username"><label class="fl" for="pw">Kata sandi</label><input class="inp" id="pw" type="password" autocomplete="current-password">
 <div id="err" class="err" role="alert"></div><div style="margin-top:14px"><button class="cta" data-a="login">Masuk</button></div>
 <p class="hint">Masuk dengan akun admin yang terdaftar di Firebase.</p></div></main>`}
function render(){
 const ok=authed();
 $('#aroot').innerHTML=`<header class="top adm"><img class="lg" src="logo.png" alt="Logo UIN SGD"><div class="brand"><b>InfoSaring Admin</b><span class="sgd">Moderasi</span><small>UIN Sunan Gunung Djati</small></div><a class="tl" href="#mahasiswa">Situs mahasiswa</a>${USER()?'<button class="tl" data-a="logout">Keluar</button>':''}</header>`+(ok?`<main>${panel()}</main>`+editor():USER()?notAdmin():loginView())}
function notAdmin(){const u=USER();if(LISTED())return `<main class="login"><div class="panel"><h2 class="t" style="font-size:22px">Verifikasi email dulu</h2>
 <p class="lead">Kirim tautan verifikasi ke <b>${esc(u.email)}</b>, buka tautannya, lalu keluar dan masuk lagi.</p>
 <button class="cta" data-a="verify">Kirim tautan verifikasi</button>
 <div style="margin-top:10px"><button class="cta sec2" data-a="logout">Keluar</button></div></div></main>`;return `<main class="login"><div class="panel"><h2 class="t" style="font-size:22px">Akun ini bukan admin</h2>
 <p class="lead">Kamu masuk sebagai <b>${esc(u.email)}</b>. Panel moderasi hanya bisa dibuka oleh akun verifikator InfoSaring.</p>
 <a class="cta" style="text-decoration:none" href="#mahasiswa">Kembali ke situs mahasiswa</a>
 <div style="margin-top:10px"><button class="cta sec2" data-a="logout">Keluar dan masuk sebagai admin</button></div></div></main>`}
const save2=()=>{save('is-queue',A.q);save('is-approved',A.approved)};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='pw')$('[data-a=login]').click()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!b.closest('#aroot'))return;const a=b.dataset.a,id=+b.dataset.id,v=b.dataset.v;
 if(a==='login'){$('#err').textContent='Memeriksa...';firebase.auth().signInWithEmailAndPassword($('#u').value.trim(),$('#pw').value).then(()=>{if(authed())loadQ();render()}).catch(()=>{$('#err').textContent='Email atau kata sandi salah.'});return}
 if(a==='verify'){USER().sendEmailVerification().then(()=>toast('Tautan terkirim. Cek email kamu.')).catch(e=>toast(authErr(e)));return}
 if(a==='logout'){firebase.auth().signOut().then(()=>render());return}
 if(a==='edit'){const q=load('is-queue',[]);const s=b.dataset.kind==='q'?q.find(r=>r.id===id):allItems().find(r=>r.id===id);if(s){A.q=q;A.edit={kind:b.dataset.kind,id,f:{title:s.title,cat:s.cat,pub:s.pub||'',date:s.deadline||'',nodate:!s.deadline,prodi:[...s.prodi],src:s.src||'',url:s.url||'',sum:s.sum||'',bs:s.bs==='luar'?'luar':'kampus',ok:b.dataset.kind==='q'?s.verif==='ok':!!s.ok}}}return render()}
 if(a==='ecancel'){A.edit=null;return render()}
 if(a==='ecat'){A.edit.f.cat=v;return render()}
 if(a==='ebs'){A.edit.f.bs=v;return render()}
 if(a==='eprodi'){A.edit.f.prodi=togP(A.edit.f.prodi,v);return render()}
 if(a==='eok'){A.edit.f.ok=v==='ok';return render()}
 if(a==='esave')return saveEdit();
 if(a==='del'){if(A.del===id){const h=load('is-hidden',[]);h.push(id);save('is-hidden',h);A.del=null;toast('Pengumuman dihapus dari situs')}else A.del=id;A.q=load('is-queue',[]);return render()}
 A.q=load('is-queue',A.q);
 const x=A.q.find(r=>r.id===id);
 if(a==='verif'&&x){x.verif=v;save2()}
 else if(a==='approve'&&x){const it=load('is-items',[]),nid=Date.now();it.push(mk({id:nid,bs:SCOPED.includes(x.cat)?(x.bs==='luar'?'luar':'kampus'):'kampus',...(x.pub?{pub:x.pub,pm:1}:{}),title:x.title,cat:x.cat,deadline:x.deadline,prodi:x.prodi,src:x.src,srcFull:x.src,url:x.url,ok:x.verif==='ok',sum:x.sum||'Dikirim mahasiswa dan disetujui admin. Cek pengumuman asli untuk detail lengkap.'}));save('is-items',it);A.q=A.q.filter(r=>r.id!==id);A.approved++;save2();notify(x,'approved',nid,x.verif==='ok'?'Sumber terverifikasi admin.':'Tayang dengan label Perlu dicek.');toast('Disetujui dan tayang. Pengirim diberi notifikasi.')}
 else if(a==='reject'&&x){notify(x,'rejected',0,(A.rs[id]||'').trim()||'Data belum lengkap atau belum bisa diverifikasi. Silakan periksa lalu kirim ulang.');delete A.rs[id];A.q=A.q.filter(r=>r.id!==id);save2();toast('Ditolak. Pengirim diberi notifikasi.')}
 render()});
window.addEventListener('focus',()=>{if(authed()){A.q=load('is-queue',[]);render()}});
window.addEventListener('is-sync',()=>{A.q=load('is-queue',[]);A.approved=load('is-approved',0);render()});
if(authed())loadQ();
render();

})();

function route(){const a=location.hash==='#admin';document.body.classList.toggle('adm',a);$('#root').hidden=a;$('#aroot').hidden=!a;document.title=a?'InfoSaring Admin - Panel moderasi':'InfoSaring - Portal info kampus UIN SGD Bandung';window.scrollTo(0,0);window.dispatchEvent(new Event('focus'))}
window.addEventListener('hashchange',route);route();
