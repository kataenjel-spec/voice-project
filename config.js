// ====== PENGATURAN UTAMA — edit file ini saja untuk mengubah isi web ======
window.APP_CONFIG = {
  brand: "Nama Kamu",                         // nama kamu / brand
  tagline: "MC Profesional & Pemateri Public Speaking",
  whatsapp: "6281234567890",                  // nomor WA tanpa + dan tanpa 0 di depan
  instagram: "@usernamekamu",

  // Isi dari Supabase (Project Settings > API). Kosong = mode demo (data hanya di browser ini)
  supabaseUrl: "https://wnjcfsenuabhepxpeglr.supabase.co",
  supabaseKey: "sb_publishable_OwH_FRqcp3THHwA8-VkmZQ_2rCPqjPt",

  // 3 paket kamu. Ubah nama, harga, dan isi sesuai paket aslimu
  packages: [
    { id: "basic",    name: "Paket Basic",    price: 1500000, desc: "MC 2 jam, rundown dasar, 1x briefing online" },
    { id: "standard", name: "Paket Standard", price: 2500000, desc: "MC 4 jam, penyusunan rundown, briefing, interaksi & games" },
    { id: "premium",  name: "Paket Premium",  price: 4000000, desc: "MC seharian, rundown lengkap, script, technical meeting, dokumentasi" }
  ],

  eventTypes: ["Pernikahan","Wisuda","Family Gathering","Seminar / Workshop","Grand Opening / Peresmian","Acara Perusahaan","Acara Sekolah / Kampus","Pelatihan Public Speaking","Lainnya"]
};
