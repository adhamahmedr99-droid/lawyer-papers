/* =====================================================================
   fees-store.js — طبقة بيانات الأتعاب والعملاء
   ---------------------------------------------------------------------
   كل التعامل مع التخزين هنا. الواجهة في fees.js بتكلم Store بس، فلو
   اتحول لسيرفر بعدين: اكتب نفس الدوال دي بنداءات شبكة، والباقي ما يتغيرش.

   البيانات: localStorage على الجهاز، بمفتاح واحد، وفيها تصدير/استيراد ملف.
   الدوال كلها async عشان الاستبدال بسيرفر ما يغيرش أي مكان في الواجهة.
   ===================================================================== */
(function () {
  const KEY = "lawyer_fees_v1";

  const uid = (p) => (p || "id") + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  const num = (v) => {
    if (typeof v === "number") return isFinite(v) ? v : 0;
    const n = parseFloat(String(v == null ? "" : v).replace(/[^\d.-]/g, ""));
    return isFinite(n) ? n : 0;
  };
  const today = () => new Date().toISOString().slice(0, 10);

  function empty() { return { v: 1, clients: [] }; }
  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return empty();
      const d = JSON.parse(raw);
      if (!d || !Array.isArray(d.clients)) return empty();
      d.clients.forEach(normalize);
      return d;
    } catch (e) { return empty(); }
  }
  function write(d) { localStorage.setItem(KEY, JSON.stringify(d)); }

  function normalize(c) {
    c.cases = Array.isArray(c.cases) ? c.cases : [];
    c.payments = Array.isArray(c.payments) ? c.payments : [];
    c.reminders = Array.isArray(c.reminders) ? c.reminders : [];
    c.fee = c.fee && typeof c.fee === "object" ? c.fee : { amount: "", dueDate: "", terms: "", schedule: [] };
    c.fee.schedule = Array.isArray(c.fee.schedule) ? c.fee.schedule : [];
    return c;
  }

  function totals(c) {
    normalize(c);
    const agreed = num(c.fee.amount);
    const paid = c.payments.reduce((s, p) => s + num(p.amount), 0);
    const scheduled = c.fee.schedule.reduce((s, i) => s + num(i.amount), 0);
    const remaining = Math.max(0, agreed - paid);
    return { agreed, paid, remaining, scheduled, over: paid - agreed > 0 ? paid - agreed : 0 };
  }

  /* المتأخر: أول قسط غير مغطى بالم دفوع وعدّى تاريخه، وإلا تاريخ استحقاق الأتعاب */
  function overdueSince(c) {
    normalize(c);
    const t = totals(c);
    if (t.remaining <= 0) return null;
    const t0 = today();
    let paidLeft = t.paid;
    const insts = c.fee.schedule
      .filter((i) => num(i.amount) > 0 && i.due)
      .sort((a, b) => String(a.due).localeCompare(String(b.due)));
    for (const i of insts) {
      const amt = num(i.amount);
      if (paidLeft >= amt) { paidLeft -= amt; continue; }
      return i.due < t0 ? i.due : null;
    }
    if (c.fee.dueDate && c.fee.dueDate < t0) return c.fee.dueDate;
    return null;
  }

  function daysSince(d) {
    if (!d) return 0;
    const a = new Date(d + "T00:00:00"), b = new Date(today() + "T00:00:00");
    return Math.max(0, Math.round((b - a) / 86400000));
  }

  /* ترتيب القائمة: اللي عليه متأخر أولاً (الأقدم أولاً)، وبعده اللي عليه باقي، وبعده الباقي */
  function sortForChase(clients) {
    return clients.slice().sort((a, b) => {
      const oa = overdueSince(a), ob = overdueSince(b);
      if (oa && !ob) return -1;
      if (!oa && ob) return 1;
      if (oa && ob && oa !== ob) return oa < ob ? -1 : 1;
      const ra = totals(a).remaining, rb = totals(b).remaining;
      if ((ra > 0) !== (rb > 0)) return ra > 0 ? -1 : 1;
      return String(a.name || "").localeCompare(String(b.name || ""), "ar");
    });
  }

  const Store = {
    uid, num, today, totals, overdueSince, daysSince, sortForChase,
    newClient() {
      return { id: uid("cl"), name: "", phone: "", createdAt: today(), notes: "",
        cases: [], fee: { amount: "", dueDate: "", terms: "", schedule: [] }, payments: [], reminders: [] };
    },
    newCase() { return { id: uid("cs"), number: "", court: "", subject: "" }; },
    newPayment() { return { id: uid("pay"), date: today(), amount: "", method: "نقدي", note: "" }; },
    newInstalment() { return { id: uid("ins"), due: today(), amount: "", note: "" }; },

    async all() { return read().clients; },
    async get(id) { return read().clients.find((c) => c.id === id) || null; },
    async save(client) {
      const d = read();
      if (!client.id) client.id = uid("cl");
      normalize(client);
      const i = d.clients.findIndex((c) => c.id === client.id);
      if (i < 0) d.clients.push(client); else d.clients[i] = client;
      write(d);
      return client;
    },
    async remove(id) {
      const d = read();
      d.clients = d.clients.filter((c) => c.id !== id);
      write(d);
    },
    async exportJSON() { return JSON.stringify(read(), null, 2); },
    async importJSON(text) {
      const d = JSON.parse(text);
      if (!d || !Array.isArray(d.clients)) throw new Error("الملف مش ملف أتعاب صالح");
      d.clients.forEach(normalize);
      write({ v: 1, clients: d.clients });
      return d.clients.length;
    }
  };

  window.FeesStore = Store;
})();
