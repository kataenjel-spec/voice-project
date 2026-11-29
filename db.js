// Lapisan data: pakai Supabase jika diisi, kalau tidak pakai localStorage (mode demo)
(function () {
  const C = window.APP_CONFIG;
  const sb = (C.supabaseUrl && C.supabaseKey && window.supabase)
    ? window.supabase.createClient(C.supabaseUrl, C.supabaseKey) : null;
  const LS = "mc_orders";
  const local = () => { try { return JSON.parse(localStorage.getItem(LS) || "[]"); } catch (e) { return []; } };
  const save = a => localStorage.setItem(LS, JSON.stringify(a));

  window.DB = {
    demo: !sb,
    async list() {
      if (sb) { const { data, error } = await sb.from("orders").select("*").order("created_at", { ascending: false }); if (error) throw error; return data; }
      return local();
    },
    async add(o) {
      if (sb) { const { error } = await sb.from("orders").insert(o); if (error) throw error; return; }
      const a = local(); a.unshift({ ...o, id: crypto.randomUUID(), created_at: new Date().toISOString() }); save(a);
    },
    async update(id, patch) {
      if (sb) { const { error } = await sb.from("orders").update(patch).eq("id", id); if (error) throw error; return; }
      save(local().map(r => r.id === id ? { ...r, ...patch } : r));
    },
    async remove(id) {
      if (sb) { const { error } = await sb.from("orders").delete().eq("id", id); if (error) throw error; return; }
      save(local().filter(r => r.id !== id));
    },
    async login(email, pass) {
      if (!sb) return true;
      const { error } = await sb.auth.signInWithPassword({ email, password: pass }); if (error) throw error; return true;
    },
    async hasSession() { if (!sb) return true; const { data } = await sb.auth.getSession(); return !!data.session; },
    async logout() { if (sb) await sb.auth.signOut(); }
  };
})();
