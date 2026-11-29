/* Data & logika bersama Sistem Hotel + Website (DATA CONTOH, fiktif) */
/* Nama yang tampil di demo publik. Ganti di sini untuk versi khusus klien. */
const HOTEL_NAME='Cempaka House Syariah';
const HOTEL_ADDR='Jl. Arifin Ahmad No. 58, Pekanbaru, Riau';
const HOTEL_WA='0811-7545-700';
const CAFE_NAME='Radja Koffie Platinum';
/* ---------- helper ---------- */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const addK=(k,n)=>key(addDays(parse(k),n));
const malam=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const TODAY=new Date(2026,10,28),TK=key(TODAY),BULAN0='2026-11-01';
const BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const HARI=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const tgl=k=>{const d=parse(k);return d.getDate()+' '+BLN[d.getMonth()]};
const tglPanjang=k=>{const d=parse(k);return d.getDate()+' '+['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'][d.getMonth()]+' '+d.getFullYear()};
const jamNow=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const rp=n=>(n<0?'− ':'')+'Rp '+Math.abs(Math.round(n)).toLocaleString('id-ID');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const numOf=v=>+String(v).replace(/\D/g,'')||0;
function bindRp(el){el.addEventListener('input',()=>{const n=el.value.replace(/\D/g,'');el.value=n?(+n).toLocaleString('id-ID'):''})}
const ROMAWI=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const yymmdd=k=>k.slice(2,4)+k.slice(5,7)+k.slice(8,10);
function terbilang(n){n=Math.floor(Math.abs(n));const s=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
  const f=x=>x<12?s[x]:x<20?f(x-10)+' belas':x<100?f(Math.floor(x/10))+' puluh '+f(x%10):x<200?'seratus '+f(x-100):x<1000?f(Math.floor(x/100))+' ratus '+f(x%100)
   :x<2000?'seribu '+f(x-1000):x<1e6?f(Math.floor(x/1000))+' ribu '+f(x%1000):x<1e9?f(Math.floor(x/1e6))+' juta '+f(x%1e6):f(Math.floor(x/1e9))+' miliar '+f(x%1e9);
  const t=(n===0?'nol':f(n)).replace(/\s+/g,' ').trim();return t.charAt(0).toUpperCase()+t.slice(1)+' rupiah'}

/* ---------- master kamar (sesuai daftar kamar hotel; tarif publik) ---------- */
const TYPES={'SPR':{n:'Superior',h:325000,kap:2,net:253775},'SPR TW':{n:'Superior Twin',h:325000,kap:2,net:253775},
  'DLX':{n:'Deluxe',h:400000,kap:2,net:309350},'DLX TW':{n:'Deluxe Twin',h:400000,kap:2,net:309350},
  'G DLX':{n:'Grand Deluxe',h:475000,kap:3,net:367000},'EXC':{n:'Executive',h:725000,kap:3,net:560000}};
const ROOMS=[['101','DLX'],['102','DLX'],['103','DLX TW'],['104','DLX TW'],['105','SPR TW'],['106','SPR'],['107','SPR TW'],['108','SPR'],['109','SPR'],['110','SPR'],
 ['201','G DLX'],['202','G DLX'],['203','DLX TW'],['204','SPR'],['205','DLX'],['206','SPR'],['207','DLX'],['208','SPR'],['209','EXC'],['210','SPR']]
 .map(([no,code])=>({no,code,tipe:TYPES[code].n,harga:TYPES[code].h,kap:TYPES[code].kap}));
const room=no=>ROOMS.find(r=>r.no===no);
const roomLabel=no=>{const r=room(no);return `${r.no} · ${r.code}`};
const SRC=['Walk-in','Telepon/WA','Traveloka','Korporat','Direksi','Website'];
const CORPS=['PT Sinar Contoh','CV Maju Contoh','Yayasan Contoh Sehat'];
const CARA=['Tunai','Transfer BSI','QR EDC'];
const EXBED=100000;
/* paket acara & catering (dari katalog/promosi hotel; harga per pax/kotak) */
const PAKET=[
 {id:'WED',n:'Paket Wedding',h:95000,u:'pax',ruang:true,jam:'6–7 jam',isi:'Buffet prasmanan 2 protein (ayam & ikan), pendamping, sayur, dessert, minuman & pelengkap',
  bonus:[[300,['Minuman dingin','Soto 150 pax','Kue tampah','Kopi sanger 70 cup']],[200,['Minuman dingin','Soto 100 pax','Kopi sanger 50 cup']],[100,['Minuman dingin','Miso kampung 50 pax','Kue tampah']]]},
 {id:'WEDK',n:'Paket Wedding + Free Kamar',h:110000,u:'pax',ruang:true,jam:'8–10 jam',freeRoom:true,isi:'Buffet 2 protein (daging & ayam/ikan), pendamping, sayur, dessert, minuman. Gratis menginap 1 malam kamar Grand Deluxe',
  bonus:[[300,['Minuman dingin','Soto 150 pax','Kue tampah','Kopi sanger 70 cup']],[200,['Minuman dingin','Soto 200 pax','Kopi sanger 100 cup']],[100,['Minuman dingin','Soto medan 100 pax','Kue tampah']]]},
 {id:'MCB',n:'Paket Coffee Break + Ruangan',h:40000,u:'pax',ruang:true,jam:'1–3 jam',isi:'Ruangan meeting 1–3 jam + coffee break. Cocok untuk rapat internal, pelatihan singkat, gathering komunitas, workshop ringan, presentasi',bonus:[]},
 {id:'NK',n:'Catering Nasi Kotak Ayam',h:45000,u:'box',antar:true,isi:'Nasi putih, lauk ayam (pilih satu), sayur (pilih satu), sambal, kerupuk, acar. Minimal 10 box, pesan paling lambat H-1, antar ke seluruh kota (ongkir dikonfirmasi). Cocok untuk hajatan, sunatan/aqiqah, pernikahan, pengajian/syukuran, makan siang kantor, event kampus/komunitas',bonus:[]},
 {id:'PRS',n:'Catering Prasmanan',h:55000,u:'pax',mulai:true,isi:'Mulai Rp 55.000–70.000/pax tergantung menu (dikonfirmasi). Nasi, ayam, ikan, sayur, sambal, kerupuk, acar, minuman manis, buah potong/dessert. Termasuk peralatan saji & pemanas makanan. Minimal 50 pax, booking paling lambat H-2. Bisa custom menu',bonus:[]}];
const NK_LAUK=['Ayam goreng','Ayam bakar','Ayam bumbu kuning'],NK_SAYUR=['Tumis sayur','Lodeh','Capcay'];
const PRS_OPT={nasi:['Nasi putih','Nasi uduk','Nasi kuning'],ayam:['Ayam bakar','Ayam goreng','Ayam bumbu kuning'],ikan:['Ikan fillet asam manis','Ikan balado'],sayur:['Lodeh','Tumis buncis','Capcay'],minum:['Es teh','Sirup']};
const prsMenu=i=>[i.nasi,i.ayam,i.ikan,i.sayur,'sambal, kerupuk, acar',i.minum,'buah potong/dessert'].join(', ')+(i.staf?' · staf penyaji (harga dikonfirmasi)':'');
const PAKET_TERMASUK=['Smart TV, sound system, speaker, mic, proyektor','Kursi & meja','Kapasitas hingga 300+ pax','Dokumentasi standar','Diskon 15% semua tipe kamar untuk tamu acara yang menginap'];
const pkOf=id=>PAKET.find(p=>p.id===id);
const bonusOf=(pk,qty)=>{const t=(pkOf(pk).bonus||[]).find(([min])=>qty>=min);return t?t[1]:[]};
const evTotal=e=>sum(e.items,i=>i.qty*i.harga);
const evBonus=e=>e.items.flatMap(i=>bonusOf(i.pk,i.qty));
const evRuang=items=>items.some(i=>pkOf(i.pk).ruang)?'Meeting Room':'—';
const evClash=(tgl,items,except)=>evRuang(items)==='Meeting Room'?S.events.find(e=>e.id!==except&&e.tgl===tgl&&e.ruang==='Meeting Room'&&!e.batal):null;
/* paket wedding + free kamar: buat reservasi Grand Deluxe gratis 1 malam di tanggal acara */
function freeRoomFor(e){const rm=ROOMS.find(r=>r.code==='G DLX'&&isFree(r.no,e.tgl,addK(e.tgl,1)));if(!rm)return null;
  const r={id:S.nid++,nama:e.pemesan,hp:e.hp||'—',ktp:'—',room:rm.no,room0:rm.no,in:e.tgl,out:addK(e.tgl,1),status:'dipesan',src:e.src==='Website'?'Website':'Telepon/WA',rate:rm.harga,
    disc:{t:'pct',v:100},bf:true,orang:2,ciJam:'14:00',coJam:'12:00',moves:[],exts:[],payMode:'Tunai',free:'Free paket wedding',eventId:e.id};S.res.push(r);e.resId=r.id;return r}
const ROLE={own:{sapa:'Bang',petugas:'Pemilik'},dir:{sapa:'Direksi / Manager',petugas:'Manager'},fin:{sapa:'Finance',petugas:'Finance'},
  fo:{sapa:'Dewi (Front office)',petugas:'Dewi (FO)'},hk:{sapa:'Rahmat (Housekeeping)',petugas:'Rahmat (HK)'},kas:{sapa:'Fitri (Kasir cafe)',petugas:'Fitri (Kasir)'}};
const MENU=[['Kopi hitam',10000,'Minuman'],['Kopi sanger',15000,'Minuman'],['Kopi susu',15000,'Minuman'],['Teh manis',8000,'Minuman'],['Teh tarik',12000,'Minuman'],['Jus alpukat',18000,'Minuman'],['Air mineral',5000,'Minuman'],
 ['Nasi goreng',25000,'Makanan'],['Mie Aceh',25000,'Makanan'],['Nasi gurih',22000,'Makanan'],['Roti bakar',15000,'Makanan'],['Kentang goreng',18000,'Makanan']];
const NAMES=['Muhammad Yusuf','Cut Rahmah','Teuku Fadli','Nurhayati','Fauziah','Ridwan','Mukhlis','Salmiah','Abdul Hadi','Nurul Akmal','Rosnani','Iskandar','Maimunah','Junaidi','Safrida','Husaini','Ainul Mardhiah','Darwis','Khadijah','Syahrul','Nurlela','Azwar','Marlina','Saifullah','Rahmawati','Bukhari','Hasnah','Zulkifli','Hasballah','Mawardi','Yusniar','Rusli','Amiruddin','Nurjannah','Taufik','Halimah','Murdani','Sulaiman','Rahmi','Ilyas'];
const maskKtp=v=>{const d=String(v).replace(/\D/g,'');return d.length<8?'—':d.slice(0,4)+'••••••••'+d.slice(-4)};

/* ---------- logika reservasi / malam / tagihan ---------- */
const endOut=r=>r.status==='selesai'?r.outActual:r.out;
function roomAt(r,k){let x=r.room0;(r.moves||[]).forEach(m=>{if(m.d<=k)x=m.to});return x}
function nightsOf(r,end){const a=[];for(let k=r.in;k<(end||endOut(r));k=addK(k,1))a.push(k);return a}
const discOf=(r,pub)=>r.disc.t==='pct'?Math.round(pub*r.disc.v/100):Math.min(pub,r.disc.v);
function nightInfo(r,k){const pub=r.rate;
  if(r.src==='Traveloka'&&k<r.otaOut)return{pub,disc:pub-r.net,net:r.net,pihak:'Traveloka'};
  const disc=discOf(r,pub);return{pub,disc,net:pub-disc,pihak:r.src==='Korporat'?r.corp:'tamu'}}
const active=r=>r.status==='dipesan'||r.status==='menginap';
function isFree(no,a,b,except){return !S.res.some(r=>active(r)&&r.id!==except&&nightsOf(r,r.out).some(k=>k>=a&&k<b&&roomAt(r,k)===no))}
function resAtNight(no,k){return S.res.find(r=>r.status!=='batal'&&r.in<=k&&k<endOut(r)&&roomAt(r,k)===no)}
const stayOf=no=>S.res.find(r=>r.room===no&&r.status==='menginap');
const arrOf=no=>S.res.find(r=>r.room===no&&r.status==='dipesan'&&r.in===TK);
const chargesOf=id=>S.charges.filter(c=>c.resId===id);
const paysOf=id=>S.pays.filter(p=>p.resId===id);
const paidOf=r=>sum(paysOf(r.id),p=>p.amt);
const srcOf=r=>r.src||'Walk-in';
const totalPlan=r=>sum(nightsOf(r,r.out),k=>nightInfo(r,k).net);
const payStatus=r=>{if(r.free)return'Free paket';const p=paidOf(r),t=sum(nightsOf(r,r.out).filter(k=>nightInfo(r,k).pihak==='tamu'),k=>nightInfo(r,k).net);return t<=0?(r.src==='Traveloka'?'Prabayar OTA':r.src==='Korporat'?'Piutang korporat':'Lunas'):p>=t?'Lunas':p>0?'DP':'Belum bayar'};
const KODE={CAFE:CAFE_NAME,EXBED:'Extra bed',UPG:'Upgrade',LAIN:'Lainnya'};
/* tagihan per tamu: kalau masih menginap dihitung seolah check-out hari ini */
function invoiceOf(r){
  const end=r.status==='selesai'?r.outActual:(r.out<=TK?r.out:(TK>r.in?TK:addK(r.in,1)));
  const groups=[];nightsOf(r,end).forEach(k=>{const ni=nightInfo(r,k),rm=roomAt(r,k),g=groups[groups.length-1];
    if(g&&g.room===rm&&g.pihak===ni.pihak&&g.net===ni.net)g.qty++;else groups.push({room:rm,...ni,qty:1})});
  const lines=groups.map(g=>{const ota=g.pihak==='Traveloka';return{desc:`${room(g.room).tipe} (${room(g.room).code}) · R.${g.room}${ota?' · Traveloka':''}`,qty:g.qty,harga:ota?g.net:g.pub,
    discPct:ota?0:(r.disc.t==='pct'?r.disc.v:0),discRp:ota?0:g.disc*g.qty,sub:g.net*g.qty,pihak:g.pihak,kamar:true}});
  chargesOf(r.id).forEach(c=>lines.push({desc:`${KODE[c.kode]}: ${c.ket}`,qty:1,harga:c.amt,discPct:0,discRp:0,sub:c.amt,pihak:c.pihak,kode:c.kode,paidNow:c.paidNow}));
  const subtotal=sum(lines,l=>l.sub),taxable=sum(lines.filter(l=>l.pihak!=='Traveloka'),l=>l.sub);
  const rate=S.tax&&S.tax.on?S.tax.pct/100:0,tax=Math.round(taxable*rate);
  const trav=sum(lines.filter(l=>l.pihak==='Traveloka'),l=>l.sub);
  const corp=Math.round(sum(lines.filter(l=>l.pihak!=='Traveloka'&&l.pihak!=='tamu'&&l.pihak!=='Komplimen'),l=>l.sub)*(1+rate));
  const grand=subtotal+tax,tamu=grand-trav-corp,paid=paidOf(r);
  return{end,n:malam(r.in,end),lines,subtotal,tax,grand,trav,corp,tamu,paid,sisa:tamu-paid}}
/* piutang */
const arOpen=a=>!a.lunas;
function addAR(o){o.id=S.nid++;S.ar.push(o);return o}

/* ---------- data contoh ---------- */
let S;
function seed(){
  const R=mulberry32(28),ri=(a,b)=>Math.floor(a+R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)];
  const hp=()=>'08'+ri(11,53)+'-xxxx-'+ri(1000,9999),ktp=()=>'1471••••••••'+ri(1000,9999),ota=()=>'TVL-'+ri(1000000,9999999);
  const X={role:'own',roomSt:{},res:[],charges:[],kunci:[],pays:[],ar:[],kas:[],events:[],corpInv:[],cafe:[],beli:[],staff:[],hkLog:[],gajiPaid:null,nid:1,invSeq:0,corpSeq:24,tax:{on:false,pct:10}};
  S=X;
  ROOMS.forEach(r=>X.roomSt[r.no]='VC');
  const add=o=>{const rm=room(o.room);Object.assign(o,{id:X.nid++,room0:o.room0||o.room,src:o.src||'Walk-in',rate:rm?TYPES[room(o.room0||o.room).code].h:0,disc:o.disc||{t:'rp',v:0},bf:o.bf!==false,
    orang:o.orang||ri(1,2),hp:o.hp||hp(),ktp:o.ktp||ktp(),ciJam:o.ciJam||'14:00',coJam:o.coJam||'12:00',moves:o.moves||[],exts:o.exts||[],payMode:o.payMode||'Tunai'});
    if(o.src==='Traveloka'){o.ota=o.ota||ota();o.net=TYPES[room(o.room0).code].net;o.otaOut=o.otaOut||o.out;o.payMode='Piutang'}
    if(o.src==='Korporat'){o.corp=o.corp||CORPS[0];o.payMode='Piutang'}
    X.res.push(o);return o};
  const pay=o=>{o.id=X.nid++;o.jam=o.jam||pad(ri(8,20))+':'+pad(ri(0,59));X.pays.push(o);return o};
  const travAR=r=>addAR({d:r.in,pihak:'Traveloka',jenis:'Traveloka',resId:r.id,ket:`${r.ota} · R.${r.room} · ${malam(r.in,r.otaOut)} malam`,amt:malam(r.in,r.otaOut)*r.net,lunas:null});
  // riwayat 1–24 Nov
  ROOMS.forEach(rm=>{let d=new Date(2026,10,1);const lim=new Date(2026,10,25);
    while(d<lim){if(R()<0.55){const n=ri(1,3),out=addDays(d,n);if(out>lim)break;if(rm.no==='109'&&key(d)<'2026-11-23'&&key(out)>'2026-11-21'){d=addDays(d,1);continue}const x=R(),src=x<.35?'Walk-in':x<.6?'Telepon/WA':x<.9?'Traveloka':'Korporat';
      const r=add({nama:pick(NAMES),room:rm.no,in:key(d),out:key(out),outActual:key(out),status:'selesai',src,corp:src==='Korporat'?pick(CORPS):undefined,disc:src!=='Traveloka'&&R()<.3?{t:'rp',v:50000}:null,coJamActual:'11:'+pad(ri(0,59)),ciJam:pad(ri(12,20))+':'+pad(ri(0,59))});
      const iv=invoiceOf(r);
      if(src==='Traveloka'){const a=travAR(r);if(r.out<='2026-11-20')a.lunas={d:addK(r.out,4),cara:'Transfer BSI'}}
      else if(src==='Korporat'){const a=addAR({d:r.out,pihak:r.corp,jenis:'Korporat',resId:r.id,ket:`R.${r.room} · ${tgl(r.in)}–${tgl(r.out)} · ${r.nama}`,amt:iv.corp,lunas:null,items:iv.lines.map(l=>({desc:l.desc,qty:l.qty,harga:l.harga,sub:l.sub}))});
        if(r.out<='2026-11-15')a.lunas={d:addK(r.out,6),cara:'Transfer BSI'}}
      else{const c=R()<.5?'Tunai':R()<.6?'Transfer BSI':'QR EDC';r.payMode=c==='Tunai'?'Tunai':'Non-tunai';pay({d:r.out,src:'kamar',kind:'checkout',resId:r.id,amt:iv.tamu,cara:c,ket:`C/O R.${r.room} · ${r.nama}`})}
      d=out}else d=addDays(d,1)}});
  // tamu korporat yang belum dibayar (untuk contoh invoice korporat)
  {const r=add({nama:'Bukhari',room:'109',in:'2026-11-21',out:'2026-11-23',outActual:'2026-11-23',status:'selesai',src:'Korporat',corp:'PT Sinar Contoh',coJamActual:'11:30'});
   X.charges.push({id:X.nid++,resId:r.id,d:'2026-11-22',jam:'19:10',kode:'CAFE',ket:'Nasi goreng ×1, Kopi sanger ×2',amt:55000,pihak:r.corp});
   const iv=invoiceOf(r);addAR({d:r.out,pihak:r.corp,jenis:'Korporat',resId:r.id,ket:`R.109 · 21–23 Nov · Bukhari`,amt:iv.corp,lunas:null,items:iv.lines.map(l=>({desc:l.desc,qty:l.qty,harga:l.harga,sub:l.sub}))})}
  {const r=add({nama:'Murdani',room:'208',in:'2026-11-25',out:'2026-11-27',outActual:'2026-11-27',status:'selesai',coJamActual:'11:05'});pay({d:'2026-11-27',jam:'11:05',src:'kamar',kind:'checkout',resId:r.id,amt:invoiceOf(r).tamu,cara:'Tunai',ket:'C/O R.208 · Murdani'})}
  // sudah check-out hari ini
  {const r=add({nama:'Zulkifli',room:'102',in:'2026-11-25',out:TK,outActual:TK,status:'selesai',coJamActual:'11:20'});pay({d:TK,jam:'11:20',src:'kamar',kind:'checkout',resId:r.id,amt:invoiceOf(r).tamu,cara:'Tunai',ket:'C/O R.102 · Zulkifli'})}
  {const r=add({nama:'Hasnah',room:'110',in:'2026-11-26',out:TK,outActual:TK,status:'selesai',src:'Traveloka',coJamActual:'11:45',bf:false});travAR(r)}
  X.roomSt['102']='VD';X.roomSt['110']='VD';X.roomSt['204']='OOO';
  // sedang menginap
  const fadli=add({nama:'Teuku Fadli',room:'101',in:'2026-11-26',out:'2026-11-29',status:'menginap',disc:{t:'rp',v:50000},ciJam:'14:05'});
  pay({d:'2026-11-26',jam:'14:05',src:'kamar',kind:'dp',resId:fadli.id,amt:100000,cara:'Tunai',ket:'DP R.101 · Teuku Fadli'});X.roomSt['101']='VD';
  const rahmah=add({nama:'Cut Rahmah',room:'103',in:'2026-11-27',out:'2026-11-30',status:'menginap',src:'Traveloka',bf:false,ciJam:'15:20'});travAR(rahmah);
  const yusuf=add({nama:'Muhammad Yusuf',room:'104',in:'2026-11-26',out:'2026-11-29',status:'menginap',src:'Telepon/WA',orang:3,ciJam:'13:40'});
  X.charges.push({id:X.nid++,resId:yusuf.id,d:TK,jam:'09:40',kode:'EXBED',ket:'Extra bed R.104',amt:EXBED,pihak:'tamu',paidNow:'Tunai'});
  pay({d:TK,jam:'09:40',src:'kamar',kind:'extra',resId:yusuf.id,amt:EXBED,cara:'Tunai',ket:'EXBED R.104 · Muhammad Yusuf'});
  const hasb=add({nama:'Hasballah',room:'105',in:'2026-11-27',out:'2026-11-30',status:'menginap',src:'Korporat',corp:'PT Sinar Contoh',ciJam:'16:10'});
  const maw=add({nama:'Mawardi',room:'107',in:TK,out:'2026-11-29',status:'menginap',src:'Traveloka',ciJam:'13:10'});travAR(maw);
  const yus=add({nama:'Yusniar',room:'108',in:'2026-11-26',out:'2026-11-29',status:'menginap',src:'Walk-in',ciJam:'12:50',exts:[{d:TK,jam:'10:05',from:TK,to:'2026-11-29'}],payMode:'Tunai'});
  pay({d:'2026-11-26',jam:'12:50',src:'kamar',kind:'dp',resId:yus.id,amt:650000,cara:'Tunai',ket:'Bayar 2 malam R.108 · Yusniar'});
  const nur=add({nama:'Nurhayati',room:'201',in:'2026-11-27',out:TK,status:'menginap',src:'Direksi',disc:{t:'pct',v:100},ciJam:'15:45'});
  const rid=add({nama:'Ridwan',room0:'205',room:'202',in:'2026-11-25',out:TK,status:'menginap',src:'Walk-in',ciJam:'14:30',moves:[{d:'2026-11-26',jam:'09:30',from:'205',to:'202',jenis:'UPGRADE'}]});
  X.charges.push({id:X.nid++,resId:rid.id,d:'2026-11-26',jam:'09:30',kode:'UPG',ket:'DLX → G DLX, 2 malam × Rp 75.000',amt:150000,pihak:'tamu'});
  const rus=add({nama:'Rusli (keluarga)',room:'209',in:'2026-11-27',out:'2026-12-01',status:'menginap',src:'Telepon/WA',orang:3,ciJam:'14:55',payMode:'Non-tunai'});
  pay({d:'2026-11-25',jam:'10:20',src:'kamar',kind:'dp',resId:rus.id,amt:300000,cara:'Transfer BSI',ket:'DP R.209 · Rusli'});
  const hal=add({nama:'Halimah',room0:'204',room:'206',in:'2026-11-26',out:'2026-11-30',status:'menginap',src:'Telepon/WA',ciJam:'13:25',moves:[{d:'2026-11-27',jam:'10:15',from:'204',to:'206',jenis:'MOVE',ket:'AC kamar 204 rusak'}]});
  const ch=(r,d,jam,ket,amt,pihak)=>X.charges.push({id:X.nid++,resId:r.id,d,jam,kode:'CAFE',ket,amt,pihak:pihak||'tamu'});
  ch(fadli,'2026-11-27','19:42','Kopi sanger ×2, Nasi goreng ×1',55000);ch(yusuf,'2026-11-27','20:15','Mie Aceh ×2, Teh manis ×2',66000);
  ch(rid,'2026-11-26','08:10','Nasi gurih ×2, Kopi hitam ×2',64000);ch(hasb,'2026-11-27','20:30','Mie Aceh ×1, Teh tarik ×1',37000,'PT Sinar Contoh');
  [fadli,rahmah,yusuf,hasb,maw,yus,nur,rid,rus,hal].forEach((r,i)=>X.kunci.push({d:r.in,jam:r.ciJam,petugas:i%2?'Rizki (FO malam)':'Dewi (FO)',room:r.room0,tamu:r.nama,jenis:'Kartu baru',jml:r.orang>2?2:1}));
  X.kunci.push({d:'2026-11-27',jam:'10:16',petugas:'Dewi (FO)',room:'206',tamu:'Halimah',jenis:'Kartu baru (pindah kamar)',jml:1});
  X.kunci.push({d:'2026-11-26',jam:'09:31',petugas:'Dewi (FO)',room:'202',tamu:'Ridwan',jenis:'Kartu baru (upgrade)',jml:1});
  // datang hari ini & mendatang
  const fut=[['106','Fauziah',TK,'2026-11-30',100000,'Telepon/WA'],['203','Mukhlis',TK,'2026-11-29',0,'Traveloka'],['210','Salmiah',TK,'2026-12-01',0,'Telepon/WA'],
   ['101','Abdul Hadi','2026-11-29','2026-12-01',0,'Telepon/WA'],['205','Nurul Akmal','2026-11-29','2026-12-02',1200000,'Website'],['102','Iskandar','2026-11-30','2026-12-03',0,'Traveloka'],
   ['201','Rosnani','2026-12-01','2026-12-04',0,'Korporat'],['104','Junaidi','2026-12-03','2026-12-05',100000,'Telepon/WA'],['203','Safrida','2026-12-04','2026-12-07',360000,'Website'],
   ['202','Husaini','2026-12-05','2026-12-06',0,'Traveloka'],['209','Darwis','2026-12-06','2026-12-09',300000,'Telepon/WA'],['107','Khadijah','2026-12-07','2026-12-08',0,'Traveloka'],
   ['109','Amiruddin','2026-11-29','2026-12-01',0,'Traveloka'],['208','Nurjannah','2026-11-30','2026-12-02',195000,'Website'],['110','Taufik','2026-12-02','2026-12-05',0,'Telepon/WA']];
  fut.forEach(([no,g,i,o,dp,src])=>{const r=add({nama:g,room:no,in:i,out:o,status:'dipesan',src,corp:src==='Korporat'?'CV Maju Contoh':undefined});
    if(src==='Website')r.kode='HC-'+ri(1000,9999);
    if(dp){const web=src==='Website';pay({d:'2026-11-'+ri(22,27),src:'kamar',kind:'dp',resId:r.id,amt:dp,cara:web?'QRIS (website)':'Transfer BSI',ket:(web?'Booking website ':'DP ')+'R.'+no+' · '+g});r.payMode='Non-tunai'}});
  // nomor invoice (urut menurut tanggal check-in)
  X.res.filter(r=>r.status==='selesai'||r.status==='menginap').sort((a,b)=>a.in.localeCompare(b.in)||a.id-b.id).forEach(r=>r.inv=`CHS/${yymmdd(r.in)}/${pad(++X.invSeq).padStart(4,'0')}`);
  // event / meeting room
  const ev=(nama,pemesan,tgl,jam,items,ps,selesai,src)=>{const e={id:X.nid++,nama,pemesan,hp:hp(),tgl,jam,src:src||'Front office',items:items.map(([pk,qty,lauk,sayur])=>({pk,qty,harga:pkOf(pk).h,...(pk==='NK'?{lauk:lauk||'Ayam goreng',sayur:sayur||'Tumis sayur'}:pk==='PRS'?{nasi:'Nasi putih',ayam:'Ayam bakar',ikan:'Ikan balado',sayur:'Lodeh',minum:'Es teh',staf:qty>=100}:{})})),selesai:!!selesai};e.ruang=evRuang(e.items);X.events.push(e);
    if(src==='Website')e.kode='EV-'+ri(1000,9999);
    ps.forEach(([d,jam,amt,cara,kind])=>pay({d,jam,src:'event',kind,eventId:e.id,amt,cara,ket:(kind==='dp'?'DP event · ':'Pelunasan event · ')+nama}))};
  ev('Seminar Kesehatan (contoh)','Yayasan Contoh Sehat','2026-11-15','09:00',[['MCB',30],['NK',30,'Ayam bumbu kuning','Capcay']],[['2026-11-10','10:00',1000000,'Tunai','dp'],['2026-11-15','16:00',1550000,'Transfer BSI','pelunasan']],true);
  ev('Arisan Keluarga (contoh)','Ibu Maimunah','2026-11-28','12:00',[['NK',50,'Ayam bakar','Lodeh']],[['2026-11-25','11:00',1000000,'Transfer BSI','dp'],[TK,'12:40',1250000,'Tunai','pelunasan']],true);
  ev('Rapat Anggota Koperasi (contoh)','CV Maju Contoh','2026-11-30','09:00',[['MCB',60],['PRS',60]],[[TK,'09:15',1000000,'Transfer BSI','dp']]);
  ev('Pelatihan Kader (contoh)','Dinas Contoh','2026-12-03','08:30',[['MCB',25]],[]);
  ev('Syukuran Kantor (contoh)','PT Sinar Contoh','2026-11-30','11:30',[['NK',40,'Ayam goreng','Tumis sayur']],[['2026-11-27','14:00',500000,'Transfer BSI','dp']]);
  X.events[X.events.length-1].antar={alamat:'[Alamat kantor pemesan]',jam:'11:00'};
  ev('Akad & Resepsi Keluarga A (contoh)','Keluarga A (contoh)','2026-12-06','10:00',[['WED',250]],[['2026-11-24','15:00',7000000,'QRIS (website)','dp']],false,'Website');
  // cafe 1–27 Nov (total harian) & hari ini
  for(let d=new Date(2026,10,1);d<TODAY;d=addDays(d,1))pay({d:key(d),jam:'23:00',src:'cafe',kind:'cafe',amt:ri(55,140)*10000,ket:'Penjualan cafe (total harian)',cara:'Campuran'});
  [['07:15',[['Kopi hitam',2,10000],['Roti bakar',1,15000]],'Tunai'],['08:02',[['Nasi gurih',2,22000],['Teh manis',2,8000]],'QRIS'],['09:30',[['Kopi sanger',3,15000]],'Tunai']].forEach(([j,it,c])=>{
    const total=sum(it,x=>x[1]*x[2]);X.cafe.push({d:TK,jam:j,items:it,total,cara:c});pay({d:TK,jam:j,src:'cafe',kind:'cafe',amt:total,ket:'Cafe '+j,cara:c})});
  // pelunasan piutang lama
  X.ar.filter(a=>a.lunas).forEach(a=>{if(a.lunas.d>=TK)a.lunas.d=addK(TK,-1);pay({d:a.lunas.d,jam:'10:30',src:'piutang',kind:'pelunasan-piutang',arId:a.id,amt:a.amt,cara:a.lunas.cara,ket:'Pelunasan piutang '+a.pihak})});
  // kas FO: belanja kecil
  [['2026-11-27','08:20','keluar','Cafe/dapur','Gas elpiji 1 tabung',28000],['2026-11-27','13:05','keluar','Operasional','Sabun cuci & pewangi',45000],
   [TK,'08:30','keluar','Cafe/dapur','Gula & susu kental manis',62000],[TK,'10:10','keluar','Operasional','Air galon 2 buah',14000],[TK,'12:15','masuk','Lainnya','Titipan uang laundry tamu',30000]]
   .forEach(([d,jam,arah,kat,ket,amt])=>X.kas.push({id:X.nid++,d,jam,arah,kat,ket,amt}));
  // setor ke finance tiap malam (1–27 Nov) supaya saldo awal hari ini nol
  for(let k=BULAN0;k<TK;k=addK(k,1)){const s=kasSaldo(k,true);if(s>0)X.kas.push({id:X.nid++,d:k,jam:'22:00',arah:'keluar',kat:'Setor ke finance',ket:'Uang setor ke finance',amt:s})}
  // pembelian, karyawan
  [['2026-11-02','Cafe','Kopi bubuk Gayo','3 kg',540000],['2026-11-03','Hotel','Sabun, sampo, sikat gigi tamu','1 dus',650000],['2026-11-05','Hotel','Listrik token','1 kali',1500000],
   ['2026-11-08','Cafe','Gula pasir','10 kg',185000],['2026-11-10','Cafe','Beras','20 kg',290000],['2026-11-12','Hotel','Laundry seprai & handuk','1 minggu',420000],
   ['2026-11-15','Cafe','Telur ayam','2 papan',120000],['2026-11-18','Hotel','Air galon','10 galon',70000],['2026-11-20','Cafe','Susu kental manis','1 dus',230000],
   ['2026-11-22','Hotel','Gas elpiji','2 tabung',280000],['2026-11-25','Cafe','Mie kuning & bumbu Aceh','—',310000],['2026-11-27','Hotel','Laundry seprai & handuk','1 minggu',450000]
  ].forEach(([d,usaha,barang,jml,harga])=>X.beli.push({d,usaha,barang,jml,harga}));
  [['Dewi Safitri','Front office',2600000,[['2026-11-10',300000,'Keperluan sekolah anak']]],['Rizki Maulana','Front office (malam)',2600000,[]],
   ['Rahmat Hidayat','Housekeeping',2200000,[['2026-11-05',200000,'Pulang kampung'],['2026-11-21',150000,'Berobat']]],['Nurul Huda','Housekeeping',2200000,[]],
   ['Fitri Yani','Kasir cafe',2300000,[['2026-11-15',250000,'Bayar kontrakan']]],['Bayu Saputra','Juru masak cafe',2500000,[]]
  ].forEach(([nama,jab,gaji,kb],i)=>X.staff.push({id:i+1,nama,jab,gaji,kasbon:kb.map(([d,amt,ket])=>({d,amt,ket,lunas:false}))}));
  X.hkLog.push({d:TK,jam:'09:05',petugas:'Nurul (HK)',room:'205',ke:'VC'});
  return X;
}

/* ---------- kas FO (tunai) ---------- */
const foCash=p=>p.cara==='Tunai'&&(p.src==='kamar'||p.src==='event'||p.src==='piutang'||(p.src==='cafe'&&p.via==='kamar'));
function kasRows(k){
  const a=S.pays.filter(p=>p.d===k&&foCash(p)).map(p=>({jam:p.jam,ket:p.ket,kat:p.src==='event'?'Event':p.src==='piutang'?'Pelunasan piutang':'Kamar',cara:'Tunai',masuk:p.amt,keluar:0,pay:p}));
  const b=S.kas.filter(x=>x.d===k).map(x=>({jam:x.jam,ket:x.ket,kat:x.kat,cara:'Tunai',masuk:x.arah==='masuk'?x.amt:0,keluar:x.arah==='keluar'?x.amt:0,setor:x.kat==='Setor ke finance'}));
  return a.concat(b).sort((x,y)=>x.jam.localeCompare(y.jam))}
function kasSaldo(k,endOfDay){let s=0;for(let d=BULAN0;d<k;d=addK(d,1))kasRows(d).forEach(x=>s+=x.masuk-x.keluar);if(endOfDay)kasRows(k).forEach(x=>s+=x.masuk-x.keluar);return s}

const LS='demo-hotel-v4';
function load(){let x;try{x=JSON.parse(localStorage.getItem(LS))}catch(e){}if(!x||!x.res||!x.ar){x=seed();localStorage.setItem(LS,JSON.stringify(x))}S=x;return x}
load();
const save=()=>localStorage.setItem(LS,JSON.stringify(S));
