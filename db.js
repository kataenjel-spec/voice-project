// Lapisan data: pakai Supabase jika diisi di config.js, kalau tidak pakai localStorage (mode demo)
(function () {
  const C = window.APP_CONFIG;
  const sb = (C.supabaseUrl && C.supabaseKey && window.supabase)
    ? window.supabase.createClient(C.supabaseUrl, C.supabaseKey) : null;
  const CITIES = ["Surabaya", "Malang", "Jember", "Banyuwangi"];
  const JENIS = ["Engagement", "Akad / Resepsi"];
  const rd = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const wr = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const defaults = () => {
    const nm = ["Paket Basic", "Paket Standard", "Paket Premium"], hg = [1500000, 2500000, 4000000], o = [];
    CITIES.forEach(kota => JENIS.forEach(jenis => [1, 2, 3].forEach(n => o.push({
      id: kota + "|" + jenis + "|" + n, kota, jenis, urutan: n, nama: nm[n - 1], harga: hg[n - 1], badge: n === 2 ? "Paling Diminati" : "",
      deskripsi: "Edit deskripsi paket ini di dashboard admin", durasi: "", cocok: "", isi: "Isi paket 1\nIsi paket 2", bonus: "",
      syarat: "DP 50% untuk mengunci tanggal", aktif: true }))));
    return o;
  };
  window.DB = {
    demo: !sb, cities: CITIES, jenis: JENIS,
    async list() {
      if (sb) { const { data, error } = await sb.from("orders").select("*").order("created_at", { ascending: false }); if (error) throw error; return data; }
      return rd("mc_orders") || [];
    },
    async add(o) {
      if (sb) { const { error } = await sb.from("orders").insert(o); if (error) throw error; return; }
      const a = rd("mc_orders") || []; a.unshift({ ...o, id: crypto.randomUUID(), created_at: new Date().toISOString() }); wr("mc_orders", a);
    },
    async update(id, patch) {
      if (sb) { const { error } = await sb.from("orders").update(patch).eq("id", id); if (error) throw error; return; }
      wr("mc_orders", (rd("mc_orders") || []).map(r => r.id === id ? { ...r, ...patch } : r));
    },
    async remove(id) {
      if (sb) { const { error } = await sb.from("orders").delete().eq("id", id); if (error) throw error; return; }
      wr("mc_orders", (rd("mc_orders") || []).filter(r => r.id !== id));
    },
    async packages() {
      if (sb) { const { data, error } = await sb.from("packages").select("*").order("kota").order("jenis").order("urutan"); if (error) throw error; return data; }
      let a = rd("mc_packages"); if (!a) { a = defaults(); wr("mc_packages", a); } return a;
    },
    async savePackage(p) {
      if (sb) { const { error } = await sb.from("packages").upsert(p, { onConflict: "kota,jenis,urutan" }); if (error) throw error; return; }
      const a = await this.packages(), i = a.findIndex(x => x.kota === p.kota && x.jenis === p.jenis && x.urutan === p.urutan);
      if (i >= 0) a[i] = { ...a[i], ...p }; else a.push({ id: crypto.randomUUID(), ...p }); wr("mc_packages", a);
    },
    async login(email, pass) {
      if (!sb) return true;
      const { error } = await sb.auth.signInWithPassword({ email, password: pass }); if (error) throw error; return true;
    },
    async hasSession() { if (!sb) return true; const { data } = await sb.auth.getSession(); return !!data.session; },
    async logout() { if (sb) await sb.auth.signOut(); }
  };
})();
