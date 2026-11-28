/* Data & logika bersama Sistem Hotel + Website (DATA CONTOH, fiktif) */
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
const jamNow=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const rp=n=>'Rp '+Math.round(n).toLocaleString('id-ID');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const numOf=v=>+String(v).replace(/\D/g,'')||0;
function bindRp(el){el.addEventListener('input',()=>{const n=el.value.replace(/\D/g,'');el.value=n?(+n).toLocaleString('id-ID'):''})}

/* ---------- data contoh (fiktif) ---------- */
const ROOMS=[['101','Standar',250000],['102','Standar',250000],['103','Standar',250000],['104','Standar',250000],['105','Standar',250000],['106','Standar',250000],['107','Standar',250000],['108','Standar',250000],['109','Standar',250000],['110','Standar',250000],
 ['201','Deluxe',350000],['202','Deluxe',350000],['203','Deluxe',350000],['204','Deluxe',350000],['205','Keluarga',450000],['206','Keluarga',450000],
 ['207','Deluxe',350000],['208','Deluxe',350000],['209','Keluarga',450000],['210','Keluarga',450000]].map(([no,tipe,harga])=>({no,tipe,harga}));
const room=no=>ROOMS.find(r=>r.no===no);
const ROLE={own:{sapa:'Bang',petugas:'Pemilik'},fo:{sapa:'Dewi (Front office)',petugas:'Dewi (FO)'},hk:{sapa:'Rahmat (Housekeeping)',petugas:'Rahmat (HK)'},kas:{sapa:'Fitri (Kasir cafe)',petugas:'Fitri (Kasir)'}};
const MENU=[['Kopi hitam',10000,'Minuman'],['Kopi sanger',15000,'Minuman'],['Kopi susu',15000,'Minuman'],['Teh manis',8000,'Minuman'],['Teh tarik',12000,'Minuman'],['Jus alpukat',18000,'Minuman'],['Air mineral',5000,'Minuman'],
 ['Nasi goreng',25000,'Makanan'],['Mie Aceh',25000,'Makanan'],['Nasi gurih',22000,'Makanan'],['Roti bakar',15000,'Makanan'],['Kentang goreng',18000,'Makanan']];
const NAMES=['Muhammad Yusuf','Cut Rahmah','Teuku Fadli','Nurhayati','Fauziah','Ridwan','Mukhlis','Salmiah','Abdul Hadi','Nurul Akmal','Rosnani','Iskandar','Maimunah','Junaidi','Safrida','Husaini','Ainul Mardhiah','Darwis','Khadijah','Syahrul','Nurlela','Azwar','Marlina','Saifullah','Rahmawati','Bukhari','Hasnah','Zulkifli','Hasballah','Mawardi','Yusniar','Rusli','Amiruddin','Nurjannah','Taufik','Halimah','Murdani','Sulaiman','Rahmi','Ilyas'];
const maskKtp=v=>{const d=String(v).replace(/\D/g,'');return d.length<8?'—':d.slice(0,4)+'••••••••'+d.slice(-4)};

function seed(){
  const R=mulberry32(28),ri=(a,b)=>Math.floor(a+R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)];
  const hp=()=>'08'+ri(11,53)+'-xxxx-'+ri(1000,9999), ktp=()=>'1171••••••••'+ri(1000,9999);
  const S={role:'own',roomSt:{},res:[],charges:[],kunci:[],pays:[],cafe:[],beli:[],staff:[],hkLog:[],gajiPaid:null,nid:1};
  ROOMS.forEach(r=>S.roomSt[r.no]='siap');
  const add=o=>{o.id=S.nid++;o.ktp=o.ktp||ktp();o.hp=o.hp||hp();o.tamu=o.tamu||ri(1,3);o.dp=o.dp||0;S.res.push(o);return o};
  // riwayat tamu 1-24 Nov
  ROOMS.forEach(r=>{let d=new Date(2026,10,1);const lim=new Date(2026,10,25);
    while(d<lim){if(R()<0.5){const n=ri(1,3),out=addDays(d,n);if(out>lim)break;const g=pick(NAMES);
      add({nama:g,room:r.no,in:key(d),out:key(out),outActual:key(out),status:'selesai'});
      S.pays.push({d:key(out),src:'kamar',amt:n*r.harga,ket:'Sewa '+r.no+' · '+g,cara:pick(['Tunai','Transfer','QRIS'])});d=out}else d=addDays(d,1)}});
  // sudah check-out tadi pagi
  [['102','Zulkifli','2026-11-25'],['204','Hasnah','2026-11-26']].forEach(([no,g,i])=>{add({nama:g,room:no,in:i,out:TK,outActual:TK,status:'selesai'});
    S.pays.push({d:TK,src:'kamar',amt:malam(i,TK)*room(no).harga,ket:'Sewa '+no+' · '+g,cara:'Tunai'})});
  S.roomSt['102']='kotor';S.roomSt['204']='kotor';S.roomSt['106']='perbaikan';
  // sedang menginap
  const stay=[['101','Teuku Fadli','2026-11-26','2026-11-29',100000],['103','Cut Rahmah','2026-11-27','2026-11-30',0],['104','Muhammad Yusuf','2026-11-26','2026-11-29',200000],
    ['201','Nurhayati','2026-11-27',TK,100000],['202','Ridwan','2026-11-25',TK,0],
    ['107','Hasballah','2026-11-27','2026-11-30',100000],['108','Mawardi','2026-11-28','2026-11-29',0],['207','Yusniar','2026-11-26','2026-11-30',200000],['209','Rusli (keluarga)','2026-11-27','2026-12-01',300000]];
  stay.forEach(([no,g,i,o,dp],ix)=>{const r=add({nama:g,room:no,in:i,out:o,dp,status:'menginap'});
    if(dp)S.pays.push({d:addK(i,-3),src:'kamar',amt:dp,ket:'DP '+no+' · '+g,cara:'Transfer'});
    S.kunci.push({d:i,jam:['14:05','15:20','13:40','16:10','14:55','13:25','12:50','15:45','14:30'][ix],petugas:ix%2?'Rizki (FO malam)':'Dewi (FO)',room:no,tamu:g,jenis:'Kartu baru',jml:ix===2?2:1})});
  const cid=no=>S.res.find(r=>r.room===no&&r.status==='menginap').id;
  S.charges.push({resId:cid('101'),d:'2026-11-27',jam:'19:42',ket:'Cafe: Kopi sanger ×2, Nasi goreng ×1',amt:55000});
  S.charges.push({resId:cid('104'),d:'2026-11-27',jam:'20:15',ket:'Cafe: Mie Aceh ×2, Teh manis ×2',amt:66000});
  S.charges.push({resId:cid('202'),d:'2026-11-26',jam:'08:10',ket:'Cafe: Nasi gurih ×2, Kopi hitam ×2',amt:64000});
  // reservasi datang hari ini & mendatang
  [['105','Fauziah',TK,'2026-11-30',100000],['203','Mukhlis',TK,'2026-11-29',0],['206','Salmiah (keluarga)',TK,'2026-12-01',200000],
   ['101','Abdul Hadi','2026-11-29','2026-12-01',0],['205','Nurul Akmal','2026-11-29','2026-12-02',1350000,'Website'],['102','Iskandar','2026-11-30','2026-12-03',100000],
   ['201','Rosnani','2026-12-01','2026-12-04',0],['104','Junaidi','2026-12-03','2026-12-05',100000],['203','Safrida','2026-12-04','2026-12-07',350000,'Website'],
   ['202','Husaini','2026-12-05','2026-12-06',0],['206','Darwis','2026-12-06','2026-12-09',200000],['105','Khadijah','2026-12-07','2026-12-08',0],['103','Syahrul','2026-12-08','2026-12-11',100000],
   ['109','Amiruddin','2026-11-29','2026-12-01',100000],['208','Nurjannah','2026-11-30','2026-12-02',0,'Website'],['210','Taufik (keluarga)','2026-12-02','2026-12-05',450000],['110','Halimah','2026-12-04','2026-12-06',0]
  ].forEach(([no,g,i,o,dp,src])=>{const r=add({nama:g,room:no,in:i,out:o,dp,status:'dipesan',src:src||'Front office'});if(src)r.kode='HC-'+ri(1000,9999);
    if(dp)S.pays.push({d:'2026-11-'+ri(20,27),src:'kamar',amt:dp,ket:(src?'Booking website ':'DP ')+no+' · '+g,cara:src?'QRIS':'Transfer'})});
  // cafe 1-27 Nov (total harian)
  for(let d=new Date(2026,10,1);d<TODAY;d=addDays(d,1))S.pays.push({d:key(d),src:'cafe',amt:ri(55,140)*10000,ket:'Penjualan cafe (total harian)',cara:'Campuran'});
  // cafe hari ini
  [['07:15',[['Kopi hitam',2,10000],['Roti bakar',1,15000]],'Tunai'],['08:02',[['Nasi gurih',2,22000],['Teh manis',2,8000]],'QRIS'],['09:30',[['Kopi sanger',3,15000]],'Tunai']].forEach(([j,it,c])=>{
    const total=sum(it,x=>x[1]*x[2]);S.cafe.push({d:TK,jam:j,items:it,total,cara:c});S.pays.push({d:TK,src:'cafe',amt:total,ket:'Cafe '+j,cara:c})});
  // pembelian
  [['2026-11-02','Cafe','Kopi bubuk Gayo','3 kg',540000],['2026-11-03','Hotel','Sabun, sampo, sikat gigi tamu','1 dus',650000],['2026-11-05','Hotel','Listrik token','1 kali',1500000],
   ['2026-11-08','Cafe','Gula pasir','10 kg',185000],['2026-11-10','Cafe','Beras','20 kg',290000],['2026-11-12','Hotel','Laundry seprai & handuk','1 minggu',420000],
   ['2026-11-15','Cafe','Telur ayam','2 papan',120000],['2026-11-18','Hotel','Air galon','10 galon',70000],['2026-11-20','Cafe','Susu kental manis','1 dus',230000],
   ['2026-11-22','Hotel','Gas elpiji','2 tabung',280000],['2026-11-25','Cafe','Mie kuning & bumbu Aceh','—',310000],['2026-11-27','Hotel','Laundry seprai & handuk','1 minggu',450000]
  ].forEach(([d,usaha,barang,jml,harga])=>S.beli.push({d,usaha,barang,jml,harga}));
  // karyawan
  [['Dewi Safitri','Front office',2600000,[['2026-11-10',300000,'Keperluan sekolah anak']]],['Rizki Maulana','Front office (malam)',2600000,[]],
   ['Rahmat Hidayat','Housekeeping',2200000,[['2026-11-05',200000,'Pulang kampung'],['2026-11-21',150000,'Berobat']]],['Nurul Huda','Housekeeping',2200000,[]],
   ['Fitri Yani','Kasir cafe',2300000,[['2026-11-15',250000,'Bayar kontrakan']]],['Bayu Saputra','Juru masak cafe',2500000,[]]
  ].forEach(([nama,jab,gaji,kb],i)=>S.staff.push({id:i+1,nama,jab,gaji,kasbon:kb.map(([d,amt,ket])=>({d,amt,ket,lunas:false}))}));
  S.hkLog.push({d:TK,jam:'09:05',petugas:'Nurul (HK)',room:'205',ke:'siap'});
  return S;
}
const LS='demo-hotel-v3';
function load(){let x;try{x=JSON.parse(localStorage.getItem(LS))}catch(e){}if(!x||!x.res){x=seed();localStorage.setItem(LS,JSON.stringify(x))}return x}
let S=load();
const save=()=>localStorage.setItem(LS,JSON.stringify(S));

/* ---------- logika kamar ---------- */
const ST={terisi:{l:'Terisi',c:'#2B47D6',s:'#E8ECFF',t:'#1C2F9E'},siap:{l:'Kosong siap',c:'#15803D',s:'#E3F6E8',t:'#166534'},kotor:{l:'Kotor',c:'#D92D20',s:'#FDE8E6',t:'#B42318'},
  bersih:{l:'Sedang dibersihkan',c:'#D97706',s:'#FEF3C7',t:'#92400E'},dipesan:{l:'Dipesan',c:'#0D9488',s:'#D9F3EF',t:'#115E59'},perbaikan:{l:'Perbaikan',c:'#667085',s:'#EAECF0',t:'#344054'}};
const stayOf=no=>S.res.find(r=>r.room===no&&r.status==='menginap');
const arrOf=no=>S.res.find(r=>r.room===no&&r.status==='dipesan'&&r.in===TK);
function rstat(no){if(stayOf(no))return'terisi';const s=S.roomSt[no];if(s!=='siap')return s;return arrOf(no)?'dipesan':'siap'}
const chargesOf=id=>S.charges.filter(c=>c.resId===id);
function folio(r){let n=Math.max(1,malam(r.in,TK));if(payStatus(r)==='Lunas')n=Math.max(n,malam(r.in,r.out));const h=room(r.room).harga,sewa=n*h,cs=chargesOf(r.id),cafe=sum(cs,c=>c.amt);return{n,h,sewa,cs,cafe,total:sewa+cafe,sisa:sewa+cafe-r.dp}}
function isFree(no,a,b,except){return !S.res.some(r=>r.room===no&&r.id!==except&&(r.status==='dipesan'||r.status==='menginap')&&r.in<b&&a<r.out)}
function roomLabel(no){const r=room(no);return `${r.no} · ${r.tipe}`}

const srcOf=r=>r.src||'Front office';
const totalPlan=r=>malam(r.in,r.out)*room(r.room).harga;
const payStatus=r=>r.dp>=totalPlan(r)?'Lunas':r.dp>0?'DP':'Belum bayar';
