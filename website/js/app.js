/* Cempaka House Syariah · konsep website.
   Data kamar/pesanan memakai hotel-data.js yang sama dengan demo sistem hotel
   (localStorage 'demo-hotel-v4'), jadi booking dari sini muncul di demo hotel.html. */
const WA='628117545700';
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const HARI_P=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const fullTgl=k=>{const d=parse(k);return HARI_P[d.getDay()]+', '+d.getDate()+' '+BLN[d.getMonth()]+' '+d.getFullYear()};
const svg=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const star=`<svg class="star" aria-hidden="true"><use href="#i-star"/></svg>`;
const kodeAcak=p=>p+'-'+(1000+Math.floor(Math.random()*9000));
const hpOk=v=>v.replace(/\D/g,'').length>=9;

/* ================= KAMAR ================= */
const TIPE=[
 {n:'Superior',codes:['SPR','SPR TW'],img:'thumb-superior',d:'Nyaman dan terjangkau, pas untuk perjalanan dinas atau transit.',tw:'Ada versi Twin (2 tempat tidur)'},
 {n:'Deluxe',codes:['DLX','DLX TW'],img:'thumb-deluxe',d:'Lebih luas dan lebih nyaman.',tw:'Ada versi Twin (2 tempat tidur)'},
 {n:'Grand Deluxe',codes:['G DLX'],img:'thumb-grand-deluxe',d:'Lebih lega, lebih terang: jendela besar dengan pemandangan ke luar dan cahaya alami.'},
 {n:'Executive',codes:['EXC'],img:'thumb-executive',d:'Eksklusif dan luas, dengan mini living room (area duduk terpisah). Cocok untuk tamu VIP, eksekutif, atau keluarga.'}
];
const hargaTipe=t=>TYPES[t.codes[0]].h;
const jmlKamar=t=>ROOMS.filter(r=>t.codes.includes(r.code)).length;
$('#roomTypes').innerHTML=TIPE.map(t=>`<article class="room">
  <div class="room-pic"><img src="assets/img/${t.img}.webp" width="240" height="240" loading="lazy" alt="Foto kamar ${t.n}"></div>
  <div><h3>${t.n}</h3><p>${t.d}</p>
  <p class="price num">${rp(hargaTipe(t))} <small>/ malam</small></p>
  <span class="tag">${jmlKamar(t)} kamar${t.tw?' · '+t.tw:''}</span>
  <button class="btn btn-line btn-sm" type="button" data-book="${t.n}">Cek tanggal</button></div></article>`).join('')
 +`<div class="room-feature"><div class="room-pic-lg"><img src="assets/img/kamar-grand-deluxe.webp" width="1200" height="675" loading="lazy" alt="Kamar Grand Deluxe: tempat tidur besar dengan bed runner merah, cermin oval dan jendela besar"></div>
   <p class="help" style="font-size:.975rem">Foto: kamar Grand Deluxe. Semua kamar bersuasana hangat dengan kayu terang dan tempat tidur bersih.</p></div>`;

/* ================= DIALOG ALUR ================= */
const dlg=$('#flow');
$('#flowX').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
function openFlow(title,steps,cur){
  $('#flowT').textContent=title;
  $('#flowSteps').innerHTML=steps.map((s,i)=>`<li class="${i<cur?'done':''}" ${i===cur?'aria-current="step"':''}>${i+1}. ${s}</li>`).join('');
  if(!dlg.open)dlg.showModal();
  $('#flowBody').scrollTop=0;
}
const body=h=>{$('#flowBody').innerHTML=`<div>${h}</div>`};

/* ================= BOOKING KAMAR ================= */
const B={in:addK(TK,1),out:addK(TK,2),tamu:2,room:null,nama:'',hp:'',email:'',cat:'',plan:'Lunas',cara:'QRIS',pref:null};
const RSTEPS=['Pilih kamar','Data tamu','Pembayaran','Selesai'];
const nights=()=>malam(B.in,B.out);
const qIn=$('#qIn'),qOut=$('#qOut');
qIn.min=TK;qIn.value=B.in;qOut.min=addK(B.in,1);qOut.value=B.out;
qIn.addEventListener('change',()=>{if(!qIn.value)return;qOut.min=addK(qIn.value,1);if(!qOut.value||qOut.value<=qIn.value)qOut.value=addK(qIn.value,1)});
$('#quick').addEventListener('submit',e=>{e.preventDefault();
  if(!qIn.value||!qOut.value){$('#qErr').textContent='Pilih tanggal masuk dan tanggal keluar.';return}
  if(qIn.value<TK){$('#qErr').textContent='Tanggal masuk tidak boleh sebelum hari ini.';qIn.focus();return}
  if(qOut.value<=qIn.value){$('#qErr').textContent='Tanggal keluar harus setelah tanggal masuk.';qOut.focus();return}
  $('#qErr').textContent='';Object.assign(B,{in:qIn.value,out:qOut.value,tamu:+$('#qG').value,room:null});pilihKamar()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(!b)return;
  B.pref=b.dataset.book||null;B.in=qIn.value||B.in;B.out=qOut.value>qIn.value?qOut.value:addK(B.in,1);pilihKamar()});

function status(r){load();
  if(!isFree(r.no,B.in,B.out))return'Sudah dipesan';
  if(B.in===TK&&(S.roomSt[r.no]==='OOO'||stayOf(r.no)))return'Tidak tersedia';
  return null}
const stayBar=()=>`<div class="stay"><span>${tgl(B.in)} – ${tgl(B.out)} · ${nights()} malam · ${B.tamu} tamu</span><button class="btn btn-line btn-sm" type="button" data-step="tgl">Ubah tanggal</button></div>`;
function bindStay(){$$('[data-step=tgl]').forEach(b=>b.onclick=ubahTanggal)}
function ubahTanggal(){openFlow('Pesan kamar',RSTEPS,0);
  body(`<h2>Ubah tanggal</h2><form id="uF" novalidate class="form-grid">
    <div class="two"><div class="field"><label for="uI">Tanggal masuk</label><input id="uI" type="date" min="${TK}" value="${B.in}"></div>
    <div class="field"><label for="uO">Tanggal keluar</label><input id="uO" type="date" min="${addK(B.in,1)}" value="${B.out}"></div></div>
    <div class="field"><label for="uG">Tamu</label><select id="uG">${[1,2,3,4].map(n=>`<option value="${n}" ${n==B.tamu?'selected':''}>${n} orang</option>`).join('')}</select></div>
    <p class="err" id="uE" role="alert"></p><button class="btn btn-dark" type="submit">Lihat kamar</button></form>`);
  const I=$('#uI'),O=$('#uO');I.onchange=()=>{O.min=addK(I.value,1);if(O.value<=I.value)O.value=addK(I.value,1)};I.focus();
  $('#uF').onsubmit=e=>{e.preventDefault();if(!I.value||!O.value||O.value<=I.value||I.value<TK){$('#uE').textContent='Tanggal keluar harus setelah tanggal masuk, dan tanggal masuk mulai hari ini.';return}
    Object.assign(B,{in:I.value,out:O.value,tamu:+$('#uG').value});qIn.value=B.in;qOut.value=B.out;pilihKamar()}}
function pilihKamar(){
  openFlow('Pesan kamar',RSTEPS,0);
  const order=B.pref?[...TIPE].sort((a,b)=>(b.n===B.pref)-(a.n===B.pref)):TIPE;
  const all=ROOMS.map(r=>({r,why:status(r)}));const free=all.filter(x=>!x.why).length;
  body(`<h2>Pilih kamar</h2>${stayBar()}
   <p class="help" style="margin-top:10px">${free} dari ${ROOMS.length} kamar tersedia. Kamar yang sudah dipesan tetap ditampilkan. <span class="sim-badge">Status kamar: data contoh</span></p>
   ${order.map(t=>{const list=all.filter(x=>t.codes.includes(x.r.code));const f=list.filter(x=>!x.why).length;
     return `<section class="rgroup" aria-label="${t.n}"><h3>${t.n} <span>${rp(hargaTipe(t))} / malam · ${f} tersedia</span></h3><div class="rlist">${list.map(({r,why})=>`
      <div class="rrow ${why?'off':''}"><span class="no num">${r.no}</span>
       <div><b>Kamar ${r.no} · ${r.tipe}</b><small>Lantai ${r.no[0]} · total ${rp(r.harga*nights())}</small><br>
       <span class="badge ${why?'bk':'ok'}">${why||'Tersedia'}</span></div>
       ${why?`<button class="btn btn-sm" type="button" disabled>Penuh</button>`:`<button class="btn btn-dark btn-sm" type="button" data-room="${r.no}" aria-label="Pilih kamar ${r.no} ${r.tipe}">Pilih</button>`}</div>`).join('')}</div></section>`}).join('')}`);
  bindStay();
  $$('[data-room]').forEach(b=>b.onclick=()=>{B.room=b.dataset.room;dataTamu()});
}
const ringkasKamar=()=>{const r=room(B.room);return `<div class="summary"><h3>Ringkasan</h3>
  <div class="ln"><span>Kamar</span><b>${r.no} · ${r.tipe}</b></div>
  <div class="ln"><span>Masuk</span><b>${fullTgl(B.in)}, 14.00</b></div>
  <div class="ln"><span>Keluar</span><b>${fullTgl(B.out)}, 12.00</b></div>
  <div class="ln"><span>${nights()} malam × ${rp(r.harga)}</span><b class="num">${rp(nights()*r.harga)}</b></div></div>`};
function dataTamu(){openFlow('Pesan kamar',RSTEPS,1);
  body(`<h2>Data tamu</h2>${stayBar()}<div class="flow-grid"><form id="dF" class="form-grid" novalidate style="margin:0">
    <div class="field"><label for="dN">Nama lengkap</label><input id="dN" autocomplete="name" value="${esc(B.nama)}" required></div>
    <div class="field"><label for="dH">No. WhatsApp</label><input id="dH" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xx-xxxx-xxxx" value="${esc(B.hp)}" required></div>
    <div class="field"><label for="dM">Email (boleh kosong)</label><input id="dM" type="email" autocomplete="email" value="${esc(B.email)}"></div>
    <div class="field"><label for="dC">Catatan (boleh kosong)</label><input id="dC" value="${esc(B.cat)}" placeholder="Mis. datang malam"></div>
    <p class="help">KTP ditunjukkan saat check-in.</p><p class="err" id="dE" role="alert"></p>
    <button class="btn btn-dark" type="submit">Lanjut ke pembayaran</button>
    <button class="btn btn-line" type="button" id="gantiK">Ganti kamar</button></form>${ringkasKamar()}</div>`);
  bindStay();$('#gantiK').onclick=pilihKamar;$('#dN').focus();
  $('#dF').onsubmit=e=>{e.preventDefault();B.nama=$('#dN').value.trim();B.hp=$('#dH').value.trim();B.email=$('#dM').value.trim();B.cat=$('#dC').value.trim();
    if(!B.nama){$('#dE').textContent='Isi nama lengkap.';$('#dN').focus();return}
    if(!hpOk(B.hp)){$('#dE').textContent='Isi nomor WhatsApp yang benar, minimal 9 angka.';$('#dH').focus();return}
    if(B.email&&!$('#dM').checkValidity()){$('#dE').textContent='Format email belum benar, contoh: nama@email.com.';$('#dM').focus();return}
    bayarKamar()}}
const totalB=()=>nights()*room(B.room).harga;
const dpB=()=>Math.round(totalB()*.3/1000)*1000;
const caraOpts=(name,cur)=>`<div class="opt">${[['QRIS','Scan dari aplikasi bank / dompet digital'],['Virtual Account','Transfer ke nomor VA'],['Kartu','Kartu debit / kredit']].map(([v,s])=>`<label><input type="radio" name="${name}" value="${v}" ${v===cur?'checked':''}><span><b>${v==='Kartu'?'Kartu debit / kredit':v}</b><small>${s}</small></span></label>`).join('')}</div>`;
function bayarKamar(){openFlow('Pesan kamar',RSTEPS,2);const t=totalB();
  body(`<h2>Pembayaran</h2>${stayBar()}<div class="flow-grid"><form id="pF" class="form-grid" style="margin:0">
    <fieldset style="border:0;padding:0;margin:0"><legend class="lbl">Bayar berapa?</legend><div class="opt">
     <label><input type="radio" name="plan" value="Lunas" ${B.plan==='Lunas'?'checked':''}><span><b>Lunas ${rp(t)}</b><small>Tidak perlu bayar lagi di hotel</small></span></label>
     <label><input type="radio" name="plan" value="DP" ${B.plan==='DP'?'checked':''}><span><b>DP ${rp(dpB())}</b><small>30% dulu (aturan contoh), sisanya saat check-in</small></span></label></div></fieldset>
    <fieldset style="border:0;padding:0;margin:0"><legend class="lbl">Cara bayar</legend>${caraOpts('cara',B.cara)}</fieldset>
    <button class="btn btn-dark" type="submit">Bayar sekarang</button>
    <p class="sim-note"><span class="sim-badge">Simulasi</span> Versi asli memakai payment gateway resmi yang dipilih bersama pihak hotel.</p></form>
    ${ringkasKamar()}</div>`);
  bindStay();
  $('#pF').onsubmit=e=>{e.preventDefault();B.plan=$('[name=plan]:checked').value;B.cara=$('[name=cara]:checked').value;
    simBayar({amt:B.plan==='DP'?dpB():t,cara:B.cara,steps:RSTEPS,step:2,title:'Pesan kamar',back:bayarKamar,onPaid:simpanKamar})}}
function simBayar(o){openFlow(o.title,o.steps,o.step);
  const isi=o.cara==='QRIS'?`<div class="qr" role="img" aria-label="Kode QRIS contoh, tidak bisa dipakai"></div><p class="help center">Kode QRIS contoh, tidak bisa dipakai.</p>`
   :o.cara==='Virtual Account'?`<p class="help center">Transfer ke nomor Virtual Account (contoh):</p><p class="va">8808 0000 1234 5678</p>`
   :`<p class="help center">Di versi asli, data kartu diisi di halaman aman payment gateway.</p><p class="va">•••• •••• •••• 4242</p>`;
  body(`<div style="max-width:520px;margin:0 auto"><p class="center"><span class="sim-badge">Pembayaran simulasi</span></p><h2 class="center" style="margin-top:8px">${o.cara==='Kartu'?'Kartu debit / kredit':o.cara}</h2>
    <div class="ln tot" style="border:0"><span>Jumlah dibayar</span><b class="num">${rp(o.amt)}</b></div>${isi}
    <p class="help center">Tidak ada uang yang ditarik. Tekan tombol di bawah untuk pura-pura pembayaran berhasil.</p>
    <div class="act"><button class="btn btn-gold" type="button" id="paid">Tandai sudah dibayar</button><button class="btn btn-line" type="button" id="back">Kembali</button></div>
    <p class="err" id="pE" role="alert"></p></div>`);
  $('#back').onclick=o.back;$('#paid').onclick=()=>o.onPaid(o.amt,o.cara);$('#paid').focus()}
function simpanKamar(amt,cara){load();
  if(!isFree(B.room,B.in,B.out)){$('#pE').textContent='Kamar ini baru saja dipesan orang lain. Kembali dan pilih kamar lain.';return}
  const rm=room(B.room),kode=kodeAcak('CHS');
  const r={id:S.nid++,nama:B.nama,hp:B.hp,ktp:'—',orang:B.tamu,room:rm.no,room0:rm.no,in:B.in,out:B.out,status:'dipesan',src:'Website',kode,email:B.email,catatan:B.cat,
    rate:rm.harga,disc:{t:'rp',v:0},bf:true,ciJam:'14:00',coJam:'12:00',moves:[],exts:[],payMode:'Non-tunai'};
  S.res.push(r);S.pays.push({id:S.nid++,d:TK,jam:jamNow(),src:'kamar',kind:'dp',resId:r.id,amt,ket:'Booking website R.'+r.room+' · '+r.nama,cara:cara+' (website)'});save();
  selesai({title:'Pesan kamar',steps:RSTEPS,head:'Pembayaran berhasil',sub:`Kamar sudah dipesan atas nama <b>${esc(r.nama)}</b>.`,kode,
    rows:[['Kamar',`${rm.no} · ${rm.tipe}`],['Masuk',fullTgl(B.in)+', 14.00'],['Keluar',fullTgl(B.out)+', 12.00'],['Total',rp(totalB())],['Dibayar ('+cara+')',rp(amt)],['Sisa di hotel',rp(totalB()-amt)]],
    foot:'Tunjukkan kode booking dan KTP saat check-in.',wa:`Assalamualaikum, saya sudah booking kamar ${rm.no} (${rm.tipe}) kode ${kode}, ${tgl(B.in)}–${tgl(B.out)}.`});
  Object.assign(B,{room:null,pref:null})}
function selesai(o){openFlow(o.title,o.steps,o.steps.length-1);
  body(`<div style="max-width:520px;margin:0 auto" class="center"><div class="done-ic">${svg('i-check')}</div><h2>${o.head}</h2><p class="help" style="font-size:1rem">${o.sub}</p>
   <p class="help" style="margin-top:16px">Kode booking</p><p class="kode num" id="kodeBooking">${o.kode}</p>
   <div class="summary" style="text-align:left;margin-top:14px">${o.rows.map(([a,b])=>`<div class="ln"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
   <p class="help" style="margin-top:12px">${o.foot}</p>
   <div class="act"><a class="btn btn-wa" href="${waLink(o.wa)}" target="_blank" rel="noopener">${svg('i-wa')}Kirim kode ke WhatsApp hotel</a><button class="btn btn-line" type="button" id="tutup">Selesai</button></div>
   <p class="sim-note">Konsep: pesanan ini tersimpan di data contoh yang sama dengan demo sistem hotel.</p></div>`);
  $('#tutup').onclick=()=>dlg.close()}

/* ================= MENU CAFE ================= */
$('#paketMakan').innerHTML=PAKET_MAKAN.map(p=>`<article><img src="assets/img/${p.img}.webp" width="600" height="848" loading="lazy" alt="Poster ${p.n}">
  <div class="pb"><h4>${p.n}</h4><p class="p num">${rp(p.h)} <small style="font-size:.85rem;color:var(--on-dark-muted)">/ paket</small></p><p class="ket">${p.isi}</p><p class="ket">${p.ket}</p></div></article>`).join('');
const prItem=it=>`${rp(it[1])}${it[3]?` <small>/ ${it[3]}</small>`:''}`;
const itemLi=(it,hl)=>`<li class="item"><b>${hl?hl(it[0]):esc(it[0])}</b><span class="pr num">${prItem(it)}</span>${it[2]?`<span class="d">${esc(it[2])}</span>`:''}</li>`;
const catHtml=(id,open)=>{const c=MENU_CATS[id];return `<details class="cat" id="m-${id}" ${open?'open':''}><summary><h3>${c.n}</h3><span class="cnt">${c.items.length} menu</span><svg class="chev" aria-hidden="true"><use href="#i-chev"/></svg></summary>
  <div class="cat-body ${c.img?'':'noimg'}">${c.img?`<div class="cat-banner"><img src="assets/img/${c.img}.webp" width="800" height="554" loading="lazy" alt="Foto hidangan ${c.n}"></div>`:''}<ul class="items" role="list">${c.items.map(it=>itemLi(it)).join('')}</ul></div></details>`};
$('#mTabs').innerHTML=MENU_GROUPS.map((g,i)=>`<button type="button" role="tab" id="t-${g.id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${g.n}</button>`).join('');
$('#mPanels').innerHTML=MENU_GROUPS.map((g,i)=>`<div role="tabpanel" id="p-${g.id}" aria-labelledby="t-${g.id}" ${i===0?'':'hidden'}>
  <nav class="chips" aria-label="Kategori ${g.n}">${g.cats.map(c=>`<a href="#m-${c}" data-cat="${c}">${MENU_CATS[c].n.replace(' Series','')}</a>`).join('')}</nav>
  ${g.cats.map((c,j)=>catHtml(c,j===0)).join('')}</div>`).join('');
const tabs=$$('#mTabs [role=tab]');
function selTab(t,focus){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.id.replace('t-','p-')).hidden=!on});if(focus)t.focus()}
tabs.forEach((t,i)=>{t.onclick=()=>selTab(t);t.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(k){e.preventDefault();selTab(tabs[(i+k+tabs.length)%tabs.length],true)}else if(e.key==='Home'){e.preventDefault();selTab(tabs[0],true)}else if(e.key==='End'){e.preventDefault();selTab(tabs[tabs.length-1],true)}}});
$('#mPanels').addEventListener('click',e=>{const a=e.target.closest('[data-cat]');if(!a)return;e.preventDefault();
  const d=$('#m-'+a.dataset.cat);d.open=true;d.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});d.querySelector('summary').focus({preventScroll:true})});
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
$('#mSearch').addEventListener('input',e=>{const q=norm(e.target.value.trim());const R=$('#mResults');
  if(q.length<2){R.hidden=true;$('#mPanels').hidden=false;return}
  const hl=s=>{const i=norm(s).indexOf(q);return i<0?esc(s):esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length))};
  const hits=Object.entries(MENU_CATS).map(([id,c])=>[c,c.items.filter(it=>norm(it[0]+' '+it[2]).includes(q))]).filter(([,l])=>l.length);
  const n=hits.reduce((s,[,l])=>s+l.length,0);
  R.innerHTML=n?`<p class="help" style="color:var(--on-dark-muted);padding:12px 4px 0" role="status">${n} menu cocok dengan "${esc(e.target.value.trim())}"</p>`+hits.map(([c,l])=>`<div class="cat" style="padding:8px 0"><h3 style="font-family:var(--display);font-size:1rem;letter-spacing:.04em;color:var(--gold);padding:6px 4px">${c.n}</h3><ul class="items" role="list">${l.map(it=>itemLi(it,hl)).join('')}</ul></div>`).join('')
   :`<p class="no-result" role="status">Belum ada menu dengan kata "${esc(e.target.value.trim())}". Coba kata lain, mis. kopi, ayam, atau jus.</p>`;
  R.hidden=false;$('#mPanels').hidden=true});

/* ================= WEDDING ================= */
const WAKTIF=WEDDING.filter(w=>w.aktif);
const TIER=[100,200,300];
const tierOf=pax=>[...TIER].reverse().find(t=>pax>=t);
$('#wedPk').innerHTML=WAKTIF.map((w,i)=>`<article class="pk ${i===1?'feat':''}">${i===1?'<span class="ribbon">Termasuk kamar</span>':''}<h3>${w.n}</h3>
  <p class="p num">${rp(w.h)} <small>/ ${w.u}</small></p><ul>${w.isi.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('');
$('#bonusRows').innerHTML=TIER.map(t=>`<tr><th scope="row">${t} pax</th>${WAKTIF.map(w=>`<td>${w.bonus[t].join(', ')}</td>`).join('')}</tr>`).join('');
$('#wfPk').innerHTML=WAKTIF.map((w,i)=>`<label><input type="radio" name="wfp" value="${w.id}" ${i===0?'checked':''}><span><b>${w.n}</b><small>${rp(w.h)}/pax · ruangan ${w.jam}</small></span></label>`).join('');
const wTgl=$('#wfTgl');wTgl.min=addK(TK,1);
$('#wfLater').onchange=e=>{wTgl.disabled=e.target.checked;if(e.target.checked)wTgl.value='';calcW()};
function wState(){const w=WEDDING.find(x=>x.id===$('[name=wfp]:checked').value);const pax=Math.max(0,Math.floor(+$('#wfPax').value||0));
  return{w,pax,tgl:$('#wfLater').checked?'':wTgl.value,nama:$('#wfNama').value.trim(),hp:$('#wfHp').value.trim(),cat:$('#wfCat').value.trim()}}
function calcW(){const s=wState(),t=s.w.h*s.pax,tier=tierOf(s.pax);
  $('#wfCalc').innerHTML=`<div class="ln"><span>${s.pax||0} pax × ${rp(s.w.h)}</span><b class="num">${rp(t)}</b></div>
   <div class="ln"><span>Bonus</span><b>${tier?s.w.bonus[tier].join(', '):'Belum ada (mulai 100 pax)'}</b></div>
   ${s.w.id==='WEDK'?'<div class="ln"><span>Kamar</span><b>Gratis 1 malam Grand Deluxe</b></div>':''}
   <div class="ln tot"><span>DP sekarang</span><b class="num">${rp(Math.min(DP_ACARA,t||DP_ACARA))}</b></div>`;
  $('#wfWa').href=waLink(`Assalamualaikum, saya ingin konsultasi ${s.w.n} untuk sekitar ${s.pax||'…'} tamu${s.tgl?', tanggal '+fullTgl(s.tgl):''}.${s.nama?' Nama: '+s.nama+'.':''}`)}
$('#wedForm').addEventListener('input',calcW);$('#wedForm').addEventListener('change',calcW);calcW();
$('#wedForm').addEventListener('submit',e=>{e.preventDefault();const s=wState(),E=$('#wfErr');
  if(s.pax<1){E.textContent='Isi perkiraan jumlah tamu, minimal 1 pax.';$('#wfPax').focus();return}
  if(!$('#wfLater').checked&&!s.tgl){E.textContent='Pilih tanggal acara, atau centang "Tanggal belum pasti".';wTgl.focus();return}
  if(s.tgl&&s.tgl<=TK){E.textContent='Tanggal acara paling cepat besok.';wTgl.focus();return}
  const items=[{pk:s.w.pk,qty:s.pax,harga:s.w.h}];load();
  if(s.tgl&&evClash(s.tgl,items)){E.textContent='Private Room sudah terpakai di tanggal itu. Pilih tanggal lain atau konsultasi via WhatsApp.';wTgl.focus();return}
  if(!s.nama){E.textContent='Isi nama pemesan.';$('#wfNama').focus();return}
  if(!hpOk(s.hp)){E.textContent='Isi nomor WhatsApp yang benar, minimal 9 angka.';$('#wfHp').focus();return}
  E.textContent='';const total=s.pax*s.w.h,dp=Math.min(DP_ACARA,total);
  pesanAcara({items,total,dp,label:s.w.n,nama:'Wedding · '+s.nama,pemesan:s.nama,hp:s.hp,tgl:s.tgl,jam:'',cat:[s.cat,s.tgl?'':'Tanggal menyusul','Jam dikonfirmasi'].filter(Boolean).join(' · '),
    free:s.w.id==='WEDK',rows:[['Paket',s.w.n],['Tanggal',s.tgl?fullTgl(s.tgl):'Menyusul'],['Jumlah',s.pax+' pax'],['Bonus',tierOf(s.pax)?s.w.bonus[tierOf(s.pax)].join(', '):'—']],back:()=>dlg.close()})});

/* ================= ACARA & CATERING ================= */
const OF={MCB:{n:'Paket Coffee Break + Ruangan',u:'pax',h:40000,min:1,hMin:1,dp:'tetap'},
          NK:{n:'Catering Nasi Kotak Ayam',u:'box',h:45000,min:10,hMin:1,dp:'persen'},
          PRS:{n:'Catering Prasmanan',u:'pax',h:55000,min:50,hMin:2,dp:'persen',mulai:true}};
const fill=(sel,arr)=>{$(sel).innerHTML=arr.map(x=>`<option>${x}</option>`).join('')};
fill('#ofLauk',NK_LAUK);fill('#ofSayur',NK_SAYUR);fill('#ofNasi',PRS_OPT.nasi);fill('#ofAyam',PRS_OPT.ayam);fill('#ofIkan',PRS_OPT.ikan);fill('#ofSyr',PRS_OPT.sayur);fill('#ofMinum',PRS_OPT.minum);
const kindOf=()=>$('[name=ofk]:checked').value;
function syncKind(){const k=kindOf(),o=OF[k];
  $('#ofQtyL').textContent=k==='NK'?'Jumlah kotak (box)':'Jumlah peserta (pax)';
  $('#ofQty').min=o.min;if(+$('#ofQty').value<o.min)$('#ofQty').value=o.min;
  $('#ofQtyH').textContent=k==='MCB'?'Ruangan 1–3 jam.':`Minimal ${o.min} ${o.u}.`;
  $('#ofTgl').min=addK(TK,o.hMin);$('#ofTglH').textContent=k==='MCB'?'':`Pesan paling lambat H-${o.hMin}, paling cepat ${fullTgl(addK(TK,o.hMin))}.`;
  $('#ofNK').hidden=k!=='NK';$('#ofPRS').hidden=k!=='PRS';calcO()}
function calcO(){const k=kindOf(),o=OF[k],q=Math.max(0,Math.floor(+$('#ofQty').value||0)),t=q*o.h;
  const staf=$('#ofStaf');staf.disabled=q<100;if(q<100)staf.checked=false;
  const dp=o.dp==='tetap'?Math.min(DP_ACARA,t):Math.round(t*.3/1000)*1000;
  $('#ofCalc').innerHTML=`<div class="ln"><span>${q} ${o.u} × ${rp(o.h)}${o.mulai?' (harga mulai)':''}</span><b class="num">${rp(t)}</b></div>
   ${k==='NK'?'<div class="ln"><span>Ongkir & air mineral</span><b>Dikonfirmasi via WhatsApp</b></div>':''}
   ${k==='PRS'?'<div class="ln"><span>Harga final (Rp 55.000–70.000/pax)</span><b>Dikonfirmasi sesuai menu</b></div>':''}
   <div class="ln tot"><span>DP sekarang${o.dp==='persen'?' (30%, aturan contoh)':''}</span><b class="num">${rp(dp)}</b></div>`;
  $('#ofPay').textContent='Bayar DP '+rp(dp);
  $('#ofWa').href=waLink(`Assalamualaikum, saya ingin pesan ${o.n}, ${q} ${o.u}${$('#ofTgl').value?', tanggal '+fullTgl($('#ofTgl').value):''}.`);return{k,o,q,t,dp}}
$('#ofKind').addEventListener('change',syncKind);$('#order').addEventListener('input',calcO);$('#order').addEventListener('change',calcO);syncKind();
$$('[data-order]').forEach(b=>b.onclick=()=>{$(`[name=ofk][value=${b.dataset.order}]`).checked=true;syncKind();$('#order').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});$('#ofQty').focus({preventScroll:true})});
$('#order').addEventListener('submit',e=>{e.preventDefault();const {k,o,q,t,dp}=calcO(),E=$('#ofErr'),tg=$('#ofTgl').value,nama=$('#ofNama').value.trim(),hp=$('#ofHp').value.trim();
  if(q<o.min){E.textContent=`Minimal pesan ${o.min} ${o.u}.`;$('#ofQty').focus();return}
  if(!tg){E.textContent='Pilih tanggal acara.';$('#ofTgl').focus();return}
  if(tg<addK(TK,o.hMin)){E.textContent=k==='MCB'?'Tanggal paling cepat besok.':`Pesanan ini harus dibuat paling lambat H-${o.hMin}. Pilih tanggal mulai ${fullTgl(addK(TK,o.hMin))}.`;$('#ofTgl').focus();return}
  if(!$('#ofJam').value){E.textContent='Isi jam acara.';$('#ofJam').focus();return}
  if(k==='NK'&&$('#ofAlamat').value.trim().length<8){E.textContent='Isi alamat antar yang lengkap.';$('#ofAlamat').focus();return}
  const extra=k==='NK'?{lauk:$('#ofLauk').value,sayur:$('#ofSayur').value,air:$('#ofAir').checked}:k==='PRS'?{nasi:$('#ofNasi').value,ayam:$('#ofAyam').value,ikan:$('#ofIkan').value,sayur:$('#ofSyr').value,minum:$('#ofMinum').value,staf:$('#ofStaf').checked}:{};
  const items=[{pk:k,qty:q,harga:o.h,...extra}];load();
  if(evClash(tg,items)){E.textContent='Private Room sudah terpakai di tanggal itu. Pilih tanggal lain.';$('#ofTgl').focus();return}
  if(!nama){E.textContent='Isi nama pemesan.';$('#ofNama').focus();return}
  if(!hpOk(hp)){E.textContent='Isi nomor WhatsApp yang benar, minimal 9 angka.';$('#ofHp').focus();return}
  E.textContent='';
  const rows=[['Pesanan',o.n],['Tanggal',fullTgl(tg)+' · '+$('#ofJam').value],['Jumlah',q+' '+o.u]];
  if(k==='NK')rows.push(['Isi',`${extra.lauk}, ${extra.sayur}${extra.air?', + air mineral':''}`],['Antar ke',esc($('#ofAlamat').value.trim())]);
  if(k==='PRS')rows.push(['Menu',prsMenu(extra)]);
  pesanAcara({items,total:t,dp,label:o.n,nama:$('#ofCat').value.trim()||o.n+' · '+nama,pemesan:nama,hp,tgl:tg,jam:$('#ofJam').value,cat:$('#ofCat').value.trim(),
    antar:k==='NK'?{alamat:$('#ofAlamat').value.trim(),jam:$('#ofJam').value}:null,rows,back:()=>dlg.close()})});

const ESTEPS=['Pembayaran DP','Selesai'];let EV={cara:'QRIS'};
function pesanAcara(x){openFlow('Pesan acara',ESTEPS,0);
  body(`<h2>${esc(x.label)}</h2><div class="flow-grid"><form id="eF" class="form-grid" style="margin:0">
    <fieldset style="border:0;padding:0;margin:0"><legend class="lbl">Cara bayar DP</legend>${caraOpts('ec',EV.cara)}</fieldset>
    <button class="btn btn-dark" type="submit">Bayar DP ${rp(x.dp)}</button><button class="btn btn-line" type="button" id="eBack">Kembali ke form</button></form>
    <div class="summary"><h3>Ringkasan</h3>${x.rows.map(([a,b])=>`<div class="ln"><span>${a}</span><b>${b}</b></div>`).join('')}
     <div class="ln"><span>Perkiraan total</span><b class="num">${rp(x.total)}</b></div><div class="ln tot"><span>DP</span><b class="num">${rp(x.dp)}</b></div></div></div>`);
  $('#eBack').onclick=x.back;
  $('#eF').onsubmit=e=>{e.preventDefault();EV.cara=$('[name=ec]:checked').value;
    simBayar({amt:x.dp,cara:EV.cara,steps:ESTEPS,step:0,title:'Pesan acara',back:()=>pesanAcara(x),onPaid:(amt,cara)=>simpanAcara(x,amt,cara)})}}
function simpanAcara(x,amt,cara){load();
  if(x.tgl&&evClash(x.tgl,x.items)){$('#pE').textContent='Private Room baru saja dipesan di tanggal itu. Kembali dan pilih tanggal lain.';return}
  const ev={id:S.nid++,nama:x.nama,pemesan:x.pemesan,hp:x.hp,tgl:x.tgl,jam:x.jam,src:'Website',kode:kodeAcak('EV'),items:x.items,catatan:x.cat,selesai:false};
  ev.ruang=evRuang(x.items);if(x.antar)ev.antar=x.antar;S.events.push(ev);
  S.pays.push({id:S.nid++,d:TK,jam:jamNow(),src:'event',kind:'dp',eventId:ev.id,amt,cara:cara+' (website)',ket:'DP acara website · '+ev.nama});
  const fr=x.free&&x.tgl?freeRoomFor(ev):null;save();
  const rows=[...x.rows,['Perkiraan total',rp(x.total)],['DP ('+cara+')',rp(amt)]];
  if(x.free)rows.push(['Kamar gratis',fr?`Kamar ${fr.room} · Grand Deluxe, ${tgl(fr.in)}`:'Diatur setelah tanggal pasti']);
  selesai({title:'Pesan acara',steps:ESTEPS,head:'DP diterima',sub:`Pesanan atas nama <b>${esc(x.pemesan)}</b> sudah tercatat. Tim kami akan menghubungi via WhatsApp untuk detail.`,kode:ev.kode,rows,
    foot:'Simpan kode ini untuk konfirmasi dan pelunasan.',wa:`Assalamualaikum, saya sudah bayar DP ${x.label}, kode ${ev.kode}.`})}

/* ================= NAV AKTIF ================= */
const navLinks=$$('.nav a');
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)navLinks.forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+en.target.id?'true':'false'))}),{rootMargin:'-45% 0px -50% 0px'});
['kamar','cafe','wedding','acara','lokasi'].forEach(id=>io.observe(document.getElementById(id)));
