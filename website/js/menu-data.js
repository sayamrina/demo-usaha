/* Menu Radja Koffie Platinum — disalin dari buku menu cetak (MENU RKP NEW, 23 hlm).
   Nama & harga persis seperti tercetak (termasuk ejaan). Deskripsi diambil dari teks di menu. */
const MENU_GROUPS=[
 {id:'makan',n:'Makanan',cats:['nusantara','nasi-goreng','noodle','seafood','japanese','spaghetti','steak','burger','nasi-komplit']},
 {id:'snack',n:'Snack & Dessert',cats:['snack','dessert']},
 {id:'minum',n:'Minuman',cats:['coffee','signature','coffee-flavor','manual-brewing','non-coffee','mocktail','tea','traditional','smoothies','milkshake','juice']}
];
/* img: banner foto dari menu (sudah memuat judul kategori); null = tanpa foto */
const MENU_CATS={
 'nusantara':{n:'Nusantara Series',img:'menu-nusantara',items:[
  ['Ikan Gurame',55000,'Pilih olahan: bakar / asam manis'],
  ['Nasi Gulai Kapau Dendeng Balado / Cabe Ijo',45000,'Daging dendeng khas Minang dengan gulai kapau'],
  ['Ikan Kakap / Kerapu',27000,'Pilih olahan: bakar / asam manis','ons'],
  ['Sop Iga',53000,'']]},
 'nasi-goreng':{n:'Nasi Goreng Series',img:'menu-nasi-goreng',items:[
  ['Nasi Goreng Mak Cek',44000,'Bumbu rempah khas Melayu, isian sosis, bakso, topping tenderloin steak'],
  ['Nasi Goreng Cempaka',40000,'Topping udang, chicken crispy, telur'],
  ['Nasi Goreng Kambing',45000,'Topping sate daging kambing'],
  ['Nasi Goreng Kampung',37000,'Orek tempe, topping ayam fillet crispy, acar']]},
 'noodle':{n:'Noodle Series',img:'menu-noodle',items:[
  ['Mie Aceh Tenderloin',45000,'Dengan tenderloin dan acar'],
  ['Mie Aceh Katsu',40000,'Dengan chicken katsu dan acar'],
  ['Mie Yamin Katsu',37000,'Dengan katsu ayam']]},
 'seafood':{n:'Seafood Series',img:'menu-seafood',items:[
  ['Toofood Coy',38000,'Seafood, capcay, tofu, nasi'],
  ['Tomyam Seafood',43000,'Sup asam pedas dengan aneka seafood']]},
 'japanese':{n:'Japanese Series',img:'menu-japanese',items:[
  ['Mie Ramen',48000,'Kuah kari Jepang'],
  ['Slice Beef',39000,'Pilih sauce: Yakiniku / BBQ / Black Paper'],
  ['Nasi Katsu Broccoli',39000,'Ayam katsu, kuah kari Jepang, brokoli, nasi']]},
 'spaghetti':{n:'Spaghetti Series',img:'menu-spaghetti',items:[
  ['Spaghetti Carbonara Chicken',40000,'Saus krim, telur, keju, roti garlic, dada ayam'],
  ['Spaghetti Aglio Olio Beef',45000,'Bubuk cabai, roti garlic, tenderloin'],
  ['Spaghetti Bolognase',38000,'Saus bolognese daging sapi, keju, roti garlic']]},
 'steak':{n:'Steak Series',img:'menu-steak',items:[
  ['Tenderloin Steak',105000,'"Wagyu Steak" grilled, saus bakar, mix vegetables & kentang'],
  ['Chicken Steak',56000,'Dada ayam grilled, saus bakar, mix vegetables & kentang'],
  ['Chicken Steak Crispy',49000,'Dada ayam goreng, saus barbeque, mix vegetables & kentang']]},
 'burger':{n:'Burger Series',img:'menu-burger',items:[
  ['Radja Burger',43000,'Isian daging, sayuran, keju mozzarella, mix vegetables & kentang goreng'],
  ['Roti Bakar Pizza',31000,'Saus concase, isian sosis, bakso, mozzarella']]},
 'nasi-komplit':{n:'Menu Nasi Komplit',img:'menu-nasi-komplit',items:[
  ['Ayam Rica Kemangi',37000,'Ayam bumbu rica yang pedas dipadukan dengan daun kemangi'],
  ['Ayam Cabe Ijo',37000,'Ayam cabe ijo khas Radja Koffie Platinum'],
  ['Ayam Bakar',37000,'Bumbu bakar khas Platinum yang ditaburi irisan cabe dan bawang'],
  ['Iga Bakar Madu',69000,'Daging iga yang empuk dengan bumbu kaya rempah'],
  ['Cakalang Suir Mercon',35000,'Perpaduan ikan cakalang berkualitas dan racikan pilihan'],
  ['Ayam Cabe Geprek',37000,'Tekstur crispy yang renyah dan sambal pedas yang pas']]},
 'snack':{n:'Snack & Dimsum Series',img:'menu-snack',items:[
  ['Risoles Mentai / Mayo',25000,''],['Lumpia',22000,''],['Kentang Goreng',22000,''],['Ubi Goreng',20000,''],['Pisang Kipas',25000,''],
  ['Tempe Mendoan',20000,''],['Lumpia Kari Pedas',22000,''],['Roti Bakar Milo',22000,''],['Roti Bakar Coklat Keju',22000,''],
  ['Roti Bakar Srikaya',22000,''],['Dimsum Ayam',27000,''],['Dimsum Kepiting',30000,''],['Mantau Srikaya',25000,'']]},
 'dessert':{n:'Dessert Series',img:null,items:[['Ice Cream Cempaka',30000,'']]},
 'coffee':{n:'Coffee Series',img:'menu-coffee',items:[
  ['Affogato',30000,''],['Americano',20000,''],['Avocado Coffee',33000,''],['Sanger Special',25000,''],['Cappucinno',25000,''],
  ['Coffee Latte',25000,''],['Coffee Radja',18000,''],['Kopi Susu',25000,''],['Kopi Susu Gula Aren',30000,'']]},
 'signature':{n:'Signature Series',img:null,items:[['Kopi Susu Cempaka',33000,'']]},
 'coffee-flavor':{n:'Coffee Flavor Series',img:'menu-coffee-flavor',items:[
  ['Latte Caramel',28000,''],['Latte Hazelnut',28000,''],['Latte Butterscotch',28000,''],['Latte Banana',28000,'']]},
 'manual-brewing':{n:'Manual Brewing Series',img:null,items:[['Japanese',30000,''],['V-60',30000,''],['Vietnam drip',28000,'']]},
 'non-coffee':{n:'Non Coffee Series',img:'menu-non-coffee',items:[
  ['Matcha Latte / Taro',22000,''],['Chocolate Mint',30000,''],['Chocolate Ori',25000,''],['Chocolate Banana',27000,''],
  ['Chocolate Caramel',28000,''],['Lottus Cempaka',35000,'Biskuit Lotus + karamel'],['Red Velvet',22000,'']]},
 'mocktail':{n:'Mocktail Series',img:'menu-mocktail',items:[
  ['Lemon Squash',30000,''],['Strawberry Squash',30000,''],['Mango Squash',30000,''],['Passion Fruit Squash',30000,'']]},
 'tea':{n:'Tea Series',img:'menu-tea',items:[['Teh Ori',15000,''],['Teh Tarik',20000,''],['Lemon Tea',22000,''],['Leci Tea',25000,'']]},
 'traditional':{n:'Traditional Series',img:null,items:[['Herbal',25000,''],['Honeymoon',28000,''],['Sanas Cempaka',30000,'']]},
 'smoothies':{n:'Smoothies Series',img:'menu-smoothies',items:[['Mango',32000,''],['Strawberry',32000,'']]},
 'milkshake':{n:'Milkshake Series',img:null,items:[['Chocolatte',35000,''],['Strawberry',35000,''],['Vanilla',35000,'']]},
 'juice':{n:'Juice Series',img:'menu-juice',items:[
  ['Avocado / Pokat',28000,''],['Cucumbar / Timun',22000,''],['Carrot / Wortel',22000,''],['Dragon Fruit / Naga',25000,''],
  ['Green Apple / Apel Hijau',25000,''],['Mango / Mangga',25000,''],['Naga-Sirsak (NAGSIR)',28000,''],['Orange Sunkist',28000,''],
  ['Soursop / Sirsak',25000,''],['Strawberry',28000,''],['Watermelon / Semangka',22000,''],['Wortel-Tomat (WARTO)',28000,''],['Pineapple / Nenas',22000,'']]}
};
/* Paket makan (hlm 4–6) */
const PAKET_MAKAN=[
 {n:'Paket Makan Siang untuk Ber 2',h:98000,img:'paket-ber2',isi:'Nasi putih, gurame / ayam bakar, lalapan segar, sambal & acar, minuman (Coffee Radja / Orange Juice / Tea).',ket:'Khusus makan siang · S&K berlaku'},
 {n:'Paket Makan Siang untuk Ber 4',h:171000,img:'paket-ber4',isi:'Nasi putih, dendeng cabe ijo / balado, gulai kapau, lalapan segar, kerupuk, minuman (Coffee Radja / Orange Juice / Iced Tea).',ket:'Khusus makan siang · S&K berlaku'},
 {n:'Paket Makan untuk Bersepuluh',h:590000,img:'paket-ber10',isi:'Family style untuk 10 orang. Menu lengkap, cocok untuk acara keluarga.',ket:'Untuk 10 orang'}
];
/* Paket wedding & akad. aktif:false = promo lama yang sudah berakhir (disimpan, tidak ditampilkan). pk = kode paket di sistem hotel. */
const WEDDING=[
 {id:'WED',pk:'WED',aktif:true,n:'Paket Wedding',h:95000,u:'pax',jam:'6–7 jam',isi:['Buffet prasmanan 2 protein (ayam & ikan)','Pendamping, sayur, dessert & minuman','Ruangan 6–7 jam'],
  bonus:{100:['Minuman dingin','Miso kampung 50 pax','Kue tampah'],200:['Minuman dingin','Soto 100 pax','Kopi sanger 50 cup'],300:['Minuman dingin','Soto 150 pax','Kue tampah','Kopi sanger 70 cup']}},
 {id:'WEDK',pk:'WEDK',aktif:true,n:'Paket Wedding + Free Kamar',h:110000,u:'pax',jam:'8–10 jam',isi:['Buffet 2 protein (daging & ayam/ikan)','Pendamping, sayur, dessert & minuman','Ruangan 8–10 jam','Gratis menginap 1 malam di kamar Grand Deluxe'],
  bonus:{100:['Minuman dingin','Soto medan 100 pax','Kue tampah'],200:['Minuman dingin','Soto 200 pax','Kopi sanger 100 cup'],300:['Minuman dingin','Soto 150 pax','Kue tampah','Kopi sanger 70 cup']}},
 /* promo lama, berakhir 20 Okt 2025 — JANGAN ditampilkan sebagai aktif */
 {id:'FLAT50',aktif:false,n:'Paket 50 pax',flat:4000000,pax:50,jam:'4–5 jam',sampai:'2025-10-20'},
 {id:'FLAT100',aktif:false,n:'Paket 100 pax',flat:7000000,pax:100,jam:'6–7 jam',sampai:'2025-10-20'},
 {id:'FLAT100K',aktif:false,n:'Paket 100 pax + Free Kamar Grand Deluxe',flat:9500000,pax:100,jam:'8–10+ jam',isi:['Menu daging & ayam/ikan','Aneka soup/soto'],sampai:'2025-10-20'}
];
const DP_ACARA=500000; /* DP tetap untuk wedding & acara di ruangan */
