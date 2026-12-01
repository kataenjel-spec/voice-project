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
    { id: "basic", name: "Paket Basic", price: 1500000,
      desc: "MC 2 jam, rundown dasar, 1x briefing online",
      tagline: "Pas untuk acara sederhana dan intim",
      durasi: "Hingga 2 jam", cocok: "Acara keluarga, arisan, syukuran",
      isi: ["MC profesional hingga 2 jam", "Rundown acara dasar", "1x briefing online sebelum acara", "Pembawaan acara santai dan interaktif"],
      bonus: [],
      syarat: ["DP 50% untuk mengunci tanggal", "Pelunasan maksimal H-1", "Biaya transport di luar kota ditanggung klien"] },
    { id: "standard", name: "Paket Standard", price: 2500000, badge: "Paling Diminati",
      desc: "MC 4 jam, penyusunan rundown, briefing, interaksi & games",
      tagline: "Pilihan seimbang untuk acara yang lebih meriah",
      durasi: "Hingga 4 jam", cocok: "Pernikahan, wisuda, family gathering",
      isi: ["MC profesional hingga 4 jam", "Penyusunan rundown bersama klien", "Briefing online dan technical meeting singkat", "Interaksi tamu dan games"],
      bonus: ["Konsultasi susunan acara via WhatsApp"],
      syarat: ["DP 50% untuk mengunci tanggal", "Pelunasan maksimal H-1", "Biaya transport di luar kota ditanggung klien"] },
    { id: "premium", name: "Paket Premium", price: 4000000,
      desc: "MC seharian, rundown lengkap, script, technical meeting, dokumentasi",
      tagline: "Layanan lengkap dari persiapan sampai acara selesai",
      durasi: "Seharian penuh", cocok: "Pernikahan besar, acara perusahaan, seminar",
      isi: ["MC profesional seharian penuh", "Rundown lengkap dan script MC", "Technical meeting dengan vendor", "Pendampingan penuh di hari acara"],
      bonus: ["Dokumentasi foto saat MC bertugas", "Revisi rundown tanpa batas"],
      syarat: ["DP 50% untuk mengunci tanggal", "Pelunasan maksimal H-1", "Akomodasi di luar kota ditanggung klien"] }
  ],
  eventTypes: ["Pernikahan","Wisuda","Family Gathering","Seminar / Workshop","Grand Opening / Peresmian","Acara Perusahaan","Acara Sekolah / Kampus","Pelatihan Public Speaking","Lainnya"]
};
