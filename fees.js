/* =====================================================================
   fees.js — واجهة الأتعاب والعملاء
   ---------------------------------------------------------------------
   بتشتغل جوه نفس الصفحة: عمود العملاء + عمود بيانات العميل + معاينة الورقة.
   كل الأرقام (المدفوع والباقي والمتأخر) بتتحسب من سجل المدفوعات، مفيش رقم
   بيتكتب بالإيد.
   التخزين في fees-store.js — الواجهة دي ما تعرفش حاجة عن localStorage.
   ===================================================================== */
(function () {
  const S = window.FeesStore;
  if (!S) return;

  const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString("en-US");
  const money = (n) => fmt(n) + " ج.م";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const el = (id) => document.getElementById(id);

  let clients = [];
  let currentId = null;
  let doc = "statement";       // agreement | receipt | statement
  let receiptId = null;        // الإيصال المعروض
  let saveTimer = null;

  const current = () => clients.find((c) => c.id === currentId) || null;

  /* ---------------- CSS ---------------- */
  function injectCSS() {
    if (el("feesCSS")) return;
    const st = document.createElement("style");
    st.id = "feesCSS";
    st.textContent = `
      #fees-view[hidden],#papers-view[hidden]{display:none!important}      .fee-list-item{display:block;width:100%;text-align:right;font-family:var(--ui-font);border:1px solid var(--line);background:#fff;border-radius:10px;padding:8px 10px;margin-bottom:6px;cursor:pointer}
      .fee-list-item:hover{background:#f6f9fc}
      .fee-list-item.on{border-color:#c9dcec;background:var(--accent-soft)}
      .fee-list-item .nm{font-size:13px;font-weight:700;color:var(--ink)}
      .fee-list-item .meta{font-size:11px;color:var(--muted);margin-top:3px;line-height:1.6}
      .fee-chip{display:inline-block;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:20px;margin-inline-start:4px}
      .fee-chip.late{background:#fdeaea;color:#8f2b2b;border:1px solid #f2c9c9}
      .fee-chip.due{background:#fdf3e2;color:#8a5a12;border:1px solid #f0dcb8}
      .fee-chip.ok{background:#e6f4ea;color:#1e6b36;border:1px solid #bfe0c9}
      .fee-total{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 10px}
      .fee-total div{flex:1;min-width:96px;background:#f6f9fc;border:1px solid var(--line);border-radius:10px;padding:7px 9px}
      .fee-total b{display:block;font-size:13px;margin-top:2px}
      .fee-rows{border:1px solid var(--line);border-radius:10px;overflow:hidden}
      .fee-row{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:7px;border-bottom:1px solid var(--line);background:#fcfdfe}
      .fee-row:last-child{border-bottom:0}
      .fee-row input,.fee-row select{font-size:12px;padding:5px 7px}
      .fee-row .full{grid-column:1/-1}
      .fee-row .del{grid-column:1/-1;text-align:left}
      .fee-actions{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
      .fee-actions .btn{flex:1;min-width:110px}
      .fee-hr{border:0;border-top:1px solid var(--line);margin:12px 0}
      .fee-note{font-size:11px;color:var(--muted);line-height:1.8;background:#f6f9fc;border:1px solid var(--line);border-radius:10px;padding:8px 10px}
      .fee-sheet-table{width:100%;border-collapse:collapse;margin:1.5mm 0 2.5mm;font-size:10.5pt}
      .fee-sheet-table th,.fee-sheet-table td{border:1px solid #9aa8b6;padding:1.6mm 2mm;text-align:right;vertical-align:top}
      .fee-sheet-table th{background:#f2f5f8;font-weight:700}
      .fee-kv{margin:0 0 2mm;text-align:justify}
      .fee-kv .k{font-weight:700}
      @media print{
        body.mode-fees #papers-view{display:none!important}
        body.mode-fees #fees-view{display:block!important}
        body.mode-papers #fees-view{display:none!important}
        #feeSheet{width:auto;min-height:0;padding:0;margin:0;box-shadow:none;font-size:10.5pt;line-height:1.5}
        #feeSheet .doc-title{margin:2mm 0 1mm}
        #feeSheet .doc-title .kind{font-size:14pt;margin-top:1.5mm}
        #feeSheet h2.sec{margin:1.8mm 0 1mm;font-size:11pt}
        #feeSheet .clause{margin:0 0 1.4mm;font-size:10.5pt}
        #feeSheet .plain p{margin:0 0 1.4mm}
        #feeSheet .fee-sheet-table{font-size:9.5pt;margin:1mm 0 1.6mm}
        #feeSheet .fee-sheet-table th,#feeSheet .fee-sheet-table td{padding:1.1mm 1.6mm}
        #feeSheet .sign-grid{margin-top:2.5mm}
        #feeSheet .doc-note{margin-top:1.2mm;font-size:8pt}
      }
      @media screen and (max-width:820px){
        body.mode-fees #feeSheet{zoom:.46}
      }
    `;
    document.head.appendChild(st);
  }

  /* ---------------- render: nav ---------------- */
  function renderNav() {
    const nav = el("feesNav");
    if (!nav) return;
    const list = S.sortForChase(clients);
    let html = `<div class="note"><b>مين عليه فلوس ومن إمتى:</b> القائمة مرتّبة بالمقايسة اللي عليها متأخر أولاً، والأقدم قبل الأحدث.</div>`;
    html += `<button class="btn primary" id="feeNew" type="button" style="width:100%;margin-bottom:10px">+ عميل جديد</button>`;
    html += `<div style="display:flex;gap:6px;margin-bottom:10px">
      <button class="btn small" id="feeExport" type="button" style="flex:1">تصدير ملف</button>
      <button class="btn small" id="feeImportBtn" type="button" style="flex:1">استيراد ملف</button>
      <input type="file" id="feeImportFile" accept="application/json,.json" hidden>
    </div>`;
    if (!list.length) {
      html += `<div class="nav-empty">مفيش عملاء لسه. اضغط «عميل جديد» وسجّل الاتفاق والمدفوعات.</div>`;
    }
    list.forEach((c) => {
      const t = S.totals(c);
      const od = S.overdueSince(c);
      let chip = `<span class="fee-chip ok">مسدد</span>`;
      if (t.remaining > 0) chip = od ? `<span class="fee-chip late">متأخر ${S.daysSince(od)} يوم</span>` : `<span class="fee-chip due">عليه ${money(t.remaining)}</span>`;
      const caseTxt = c.cases && c.cases.length ? (c.cases[0].number || c.cases[0].subject || "قضية") : "من غير قضية";
      html += `<button class="fee-list-item${c.id === currentId ? " on" : ""}" data-open="${c.id}" type="button">
        <div class="nm">${esc(c.name || "من غير اسم")} ${chip}</div>
        <div class="meta">${esc(caseTxt)} — عليه ${money(t.remaining)} من ${money(t.agreed)}</div>
      </button>`;
    });
    nav.innerHTML = html;

    const nb = el("feeNew");
    if (nb) nb.onclick = async () => {
      const c = S.newClient();
      await S.save(c);
      clients = await S.all();
      currentId = c.id;
      doc = "agreement";
      renderAll();
      const f = el("fName"); if (f) f.focus();
    };
    nav.querySelectorAll("[data-open]").forEach((b) => { b.onclick = () => { currentId = b.dataset.open; doc = "statement"; receiptId = null; renderAll(); }; });
    const ex = el("feeExport");
    if (ex) ex.onclick = async () => {
      const text = await S.exportJSON();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
      a.download = "ateb-export-" + S.today() + ".json";
      document.body.appendChild(a); a.click(); a.remove();
    };
    const ib = el("feeImportBtn"), inf = el("feeImportFile");
    if (ib && inf) {
      ib.onclick = () => inf.click();
      inf.onchange = async () => {
        const f = inf.files && inf.files[0]; if (!f) return;
        try {
          const n = await S.importJSON(await f.text());
          clients = await S.all(); currentId = null; renderAll();
          alert("تم استيراد " + n + " عميل.");
        } catch (e) { alert("الملف مش صالح: " + e.message); }
        inf.value = "";
      };
    }
  }

  /* ---------------- render: form ---------------- */
  function renderForm() {
    const form = el("feesForm");
    if (!form) return;
    const c = current();
    if (!c) {
      form.innerHTML = `<div class="note">اختار عميل من القائمة، أو اعمل <b>عميل جديد</b>.</div>`;
      return;
    }
    const t = S.totals(c);
    const od = S.overdueSince(c);
    let html = "";

    html += `<fieldset><legend>بيانات العميل</legend>
      <label>الاسم</label><input type="text" id="fName" value="${esc(c.name)}">
      <label>الموبايل (للوتساب)</label><input type="text" id="fPhone" value="${esc(c.phone)}" placeholder="01xxxxxxxxx">
      <label>العنوان</label><input type="text" id="fAddr" value="${esc(c.address || "")}">
      <label>ملاحظات</label><input type="text" id="fNotes" value="${esc(c.notes || "")}">
    </fieldset>`;

    html += `<fieldset><legend>القضايا</legend><div class="fee-rows">`;
    (c.cases || []).forEach((cs, i) => {
      html += `<div class="fee-row" data-case="${i}">
        <input type="text" data-f="number" placeholder="رقم القضية" value="${esc(cs.number)}">
        <input type="text" data-f="court" placeholder="المحكمة" value="${esc(cs.court)}">
        <input type="text" class="full" data-f="subject" placeholder="الموضوع" value="${esc(cs.subject)}">
        <div class="del"><button class="btn small" data-delcase="${i}" type="button">حذف القضية</button></div>
      </div>`;
    });
    html += `</div><button class="btn small" id="feeAddCase" type="button" style="margin-top:6px">+ قضية</button></fieldset>`;

    html += `<fieldset><legend>الأتعاب</legend>
      <div class="row">
        <div><label>الأتعاب المتفق عليها</label><input type="text" id="fFee" value="${esc(c.fee.amount)}" placeholder="0"></div>
        <div><label>تاريخ استحقاق الأتعاب</label><input type="text" id="fDue" value="${esc(c.fee.dueDate || "")}" placeholder="YYYY-MM-DD"></div>
      </div>
      <label>نطاق العمل / الاتفاق</label><input type="text" id="fTerms" value="${esc(c.fee.terms || "")}" placeholder="مثال: المرافعة أمام أول درجة وكل الجلسات">
      <div class="fee-total">
        <div>المتفق<b>${money(t.agreed)}</b></div>
        <div>المدفوع<b>${money(t.paid)}</b></div>
        <div>الباقي<b>${money(t.remaining)}</b></div>
      </div>
      <label>جدول الأقساط (اختياري)</label><div class="fee-rows">`;
    (c.fee.schedule || []).forEach((ins, i) => {
      html += `<div class="fee-row" data-ins="${i}">
        <input type="text" data-f="due" placeholder="YYYY-MM-DD" value="${esc(ins.due)}">
        <input type="text" data-f="amount" placeholder="المبلغ" value="${esc(ins.amount)}">
        <input type="text" class="full" data-f="note" placeholder="ملاحظة" value="${esc(ins.note || "")}">
        <div class="del"><button class="btn small" data-delins="${i}" type="button">حذف القسط</button></div>
      </div>`;
    });
    html += `</div><button class="btn small" id="feeAddIns" type="button" style="margin-top:6px">+ قسط</button></fieldset>`;

    html += `<fieldset><legend>سجل المدفوعات</legend><div class="fee-rows">`;
    (c.payments || []).forEach((p, i) => {
      html += `<div class="fee-row" data-pay="${i}">
        <input type="text" data-f="date" placeholder="YYYY-MM-DD" value="${esc(p.date)}">
        <input type="text" data-f="amount" placeholder="المبلغ" value="${esc(p.amount)}">
        <select data-f="method">${["نقدي", "تحويل بنكي", "محفظة إلكترونية", "شيك", "أخرى"].map((m) => `<option${m === p.method ? " selected" : ""}>${m}</option>`).join("")}</select>
        <input type="text" data-f="note" placeholder="ملاحظة" value="${esc(p.note || "")}">
        <div class="del"><button class="btn small" data-delpay="${i}" type="button">حذف</button> <button class="btn small" data-receipt="${i}" type="button">إيصال</button></div>
      </div>`;
    });
    html += `</div><button class="btn small" id="feeAddPay" type="button" style="margin-top:6px">+ دفعة</button>
      <p class="hint">المدفوع والباقي بيتحسبوا من السجل ده — مفيش رقم بيتكتب بالإيد.</p></fieldset>`;

    html += `<fieldset><legend>متابعة العميل</legend>`;
    if (od) html += `<div class="note">متأخر من <b>${esc(od)}</b> — يعني ${S.daysSince(od)} يوم.</div>`;
    html += `<div class="fee-actions">
        <button class="btn" id="feeWa" type="button">واتساب رسالة جاهزة</button>
        <button class="btn" id="feeLogRem" type="button">تسجيل متابعة</button>
      </div>`;
    if ((c.reminders || []).length) {
      html += `<p class="hint">آخر متابعات: ` + c.reminders.slice(-3).map((r) => esc(r.date)).join(" · ") + `</p>`;
    }
    html += `</fieldset>`;

    html += `<fieldset><legend>الأوراق</legend><div class="fee-actions">
        <button class="btn" data-doc="agreement" type="button">عقد أتعاب</button>
        <button class="btn" data-doc="statement" type="button">كشف حساب</button>
      </div>
      <div class="fee-actions">
        <button class="btn" id="feeSave" type="button">حفظ</button>
        <button class="btn" id="feeDelete" type="button">حذف العميل</button>
      </div>
      <p class="hint">كل تعديل بيتحفظ لوحده. التصدير والاستيراد في القائمة على اليمين.</p>
    </fieldset>`;

    form.innerHTML = html;
    wireForm();
  }

  function wireForm() {
    const live = () => current();
    const reload = async () => { clients = await S.all(); renderAll(); };
    const set = (path, value) => {
      const c = live(); if (!c) return;
      if (path === "name") c.name = value;
      else if (path === "phone") c.phone = value;
      else if (path === "address") c.address = value;
      else if (path === "notes") c.notes = value;
      else if (path === "fee.amount") c.fee.amount = value;
      else if (path === "fee.dueDate") c.fee.dueDate = value;
      else if (path === "fee.terms") c.fee.terms = value;
      scheduleSave();
    };
    const bind = (id, path) => { const n = el(id); if (n) n.oninput = () => set(path, n.value); };
    bind("fName", "name"); bind("fPhone", "phone"); bind("fAddr", "address"); bind("fNotes", "notes");
    bind("fFee", "fee.amount"); bind("fDue", "fee.dueDate"); bind("fTerms", "fee.terms");

    document.querySelectorAll("#feesForm [data-case]").forEach((row) => {
      const i = +row.dataset.case;
      row.querySelectorAll("[data-f]").forEach((inp) => {
        inp.oninput = () => { const c = live(); if (!c || !c.cases[i]) return; c.cases[i][inp.dataset.f] = inp.value; scheduleSave(); };
      });
    });
    document.querySelectorAll("#feesForm [data-ins]").forEach((row) => {
      const i = +row.dataset.ins;
      row.querySelectorAll("[data-f]").forEach((inp) => {
        inp.oninput = () => { const c = live(); if (!c || !c.fee.schedule[i]) return; c.fee.schedule[i][inp.dataset.f] = inp.value; scheduleSave(); };
      });
    });
    document.querySelectorAll("#feesForm [data-pay]").forEach((row) => {
      const i = +row.dataset.pay;
      row.querySelectorAll("[data-f]").forEach((inp) => {
        const ev = inp.tagName === "SELECT" ? "onchange" : "oninput";
        inp[ev] = () => { const c = live(); if (!c || !c.payments[i]) return; c.payments[i][inp.dataset.f] = inp.value; scheduleSave(); };
      });
    });

    const ac = el("feeAddCase"); if (ac) ac.onclick = async () => { const c = live(); if (!c) return; c.cases = c.cases || []; c.cases.push(S.newCase()); await S.save(c); await reload(); };
    const ai = el("feeAddIns"); if (ai) ai.onclick = async () => { const c = live(); if (!c) return; c.fee.schedule.push(S.newInstalment()); await S.save(c); await reload(); };
    const ap = el("feeAddPay"); if (ap) ap.onclick = async () => { const c = live(); if (!c) return; const p = S.newPayment(); c.payments.push(p); await S.save(c); doc = "receipt"; receiptId = p.id; await reload(); };

    document.querySelectorAll("[data-delcase]").forEach((b) => b.onclick = async () => { const c = live(); if (!c) return; c.cases.splice(+b.dataset.delcase, 1); await S.save(c); await reload(); });
    document.querySelectorAll("[data-delins]").forEach((b) => b.onclick = async () => { const c = live(); if (!c) return; c.fee.schedule.splice(+b.dataset.delins, 1); await S.save(c); await reload(); });
    document.querySelectorAll("[data-delpay]").forEach((b) => b.onclick = async () => { const c = live(); if (!c) return; c.payments.splice(+b.dataset.delpay, 1); await S.save(c); await reload(); });
    document.querySelectorAll("[data-receipt]").forEach((b) => b.onclick = () => { const c = live(); if (!c) return; doc = "receipt"; receiptId = c.payments[+b.dataset.receipt].id; renderSheet(); });

    document.querySelectorAll("[data-doc]").forEach((b) => b.onclick = () => { doc = b.dataset.doc; renderSheet(); });
    const sv = el("feeSave"); if (sv) sv.onclick = async () => { const c = live(); if (!c) return; await S.save(c); await reload(); };
    const dl = el("feeDelete"); if (dl) dl.onclick = async () => {
      const c = live(); if (!c) return;
      if (!confirm("حذف العميل " + (c.name || "") + " وكل مدفوعاته؟")) return;
      await S.remove(c.id); clients = await S.all(); currentId = null; renderAll();
    };
    const wa = el("feeWa"); if (wa) wa.onclick = () => { const c = live(); if (c) openWhatsApp(c); };
    const lg = el("feeLogRem"); if (lg) lg.onclick = async () => {
      const c = live(); if (!c) return;
      c.reminders = c.reminders || [];
      c.reminders.push({ id: S.uid("rem"), date: S.today(), note: "متابعة واتساب" });
      await S.save(c); await reload();
    };
  }

  function scheduleSave() {
    const c = current(); if (!c) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      await S.save(c);
      clients = await S.all();
      renderNav();
      renderTotalsOnly();
      renderSheet();
    }, 500);
  }

  /* تحديث أرقام الإجمالي في الفورم من غير ما نعيد بناء الحقول (ما نفقدش مكان الكتابة) */
  function renderTotalsOnly() {
    const c = current(); if (!c) return;
    const t = S.totals(c);
    const box = document.querySelector("#feesForm .fee-total");
    if (box) {
      const d = box.querySelectorAll("div b");
      if (d.length === 3) { d[0].textContent = money(t.agreed); d[1].textContent = money(t.paid); d[2].textContent = money(t.remaining); }
    }
  }

  /* ---------------- WhatsApp ---------------- */
  function waNumber(raw) {
    let d = String(raw || "").replace(/[^\d]/g, "");
    if (!d) return "";
    if (d.startsWith("00")) d = d.slice(2);
    if (d.startsWith("20")) return d;
    if (d.startsWith("0")) return "20" + d.slice(1);
    if (d.length === 10) return "20" + d;
    return d;
  }

  function reminderText(c) {
    const t = S.totals(c);
    const od = S.overdueSince(c);
    const caseTxt = (c.cases || []).map((x) => [x.number, x.court].filter(Boolean).join(" — ")).filter(Boolean)[0] || "القضية";
    let s = "الأستاذ/ " + (c.name || "") + "، تحية طيبة. ";
    s += "بخصوص " + caseTxt + ": الأتعاب المتفق عليها " + money(t.agreed) + "، والمسدد " + money(t.paid) + "، والباقي " + money(t.remaining) + ".";
    if (od) s += " الباقي مستحق من " + od + ".";
    s += " لو فيه أي استفسار أنا تحت أمرك. — " + (typeof officeVal === "function" ? officeVal("officeName") : "المكتب");
    return s;
  }

  function openWhatsApp(c) {
    const n = waNumber(c.phone);
    const text = encodeURIComponent(reminderText(c));
    if (!n) { alert("سجّل رقم موبايل العميل الأول."); return; }
    window.open("https://wa.me/" + n + "?text=" + text, "_blank", "noopener");
    /* بنسجل إن متابعة اتعملت النهارده — الرسالة نفسها بتتبعت من تليفونه، إحنا ما بنبعتش حاجة */
    c.reminders = c.reminders || [];
    c.reminders.push({ id: S.uid("rem"), date: S.today(), note: "فتح رسالة واتساب" });
    S.save(c).then(async () => { clients = await S.all(); renderNav(); });
  }

  /* ---------------- render: sheet ---------------- */
  function head() {
    if (typeof headerHtml === "function") return headerHtml();
    return `<div class="sheet-head"><div class="office"><div class="oname">${esc(typeof officeVal === "function" ? officeVal("officeName") : "")}</div></div></div>`;
  }
  const lawyerBlock = () => {
    const nm = typeof officeVal === "function" ? officeVal("lawyerName") : "";
    const gr = typeof officeVal === "function" ? officeVal("gradeText") : "";
    const sn = typeof officeVal === "function" ? officeVal("syndNo") : "";
    return `<div class="sign-lawyer"><div class="role">المحامي</div><div class="name">${esc(nm)}</div><div class="grade">${esc(gr)}${sn ? " — نقابة المحامين " + esc(sn) : ""}</div></div>`;
  };

  function renderSheet() {
    const sheet = el("feeSheet");
    if (!sheet) return;
    const c = current();
    if (!c) { sheet.innerHTML = head() + `<div class="doc-title"><div class="kind">الأتعاب</div></div><p class="plain" style="text-align:center">اختار عميل من القائمة.</p>`; return; }
    if (doc === "agreement") sheet.innerHTML = docAgreement(c);
    else if (doc === "receipt") sheet.innerHTML = docReceipt(c);
    else sheet.innerHTML = docStatement(c);
  }

  function casesTable(c) {
    if (!c.cases || !c.cases.length) return "";
    let rows = c.cases.map((x) => `<tr><td>${esc(x.number)}</td><td>${esc(x.court)}</td><td>${esc(x.subject)}</td></tr>`).join("");
    return `<table class="fee-sheet-table"><thead><tr><th>رقم القضية</th><th>المحكمة</th><th>الموضوع</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  function docAgreement(c) {
    const t = S.totals(c);
    const office = typeof officeVal === "function" ? officeVal("officeName") : "";
    let sch = "";
    if ((c.fee.schedule || []).length) {
      sch = `<h2 class="sec">جدول سداد الأتعاب</h2><table class="fee-sheet-table"><thead><tr><th>الاستحقاق</th><th>المبلغ</th><th>ملاحظة</th></tr></thead><tbody>` +
        c.fee.schedule.map((i) => `<tr><td>${esc(i.due)}</td><td>${money(S.num(i.amount))}</td><td>${esc(i.note || "")}</td></tr>`).join("") +
        `</tbody></table>`;
    }
    return head() + `
      <div class="doc-title"><div class="kind">عقد أتعاب محاماة</div><div class="kind-line"></div></div>
      <div class="parties">
        <div class="party"><span class="plabel">الطرف الأول (المكتب):</span> ${esc(office)} — ومحله المختار ${esc(typeof officeVal === "function" ? officeVal("officeAddr") : "")}، ويمثله الأستاذ/ ${esc(typeof officeVal === "function" ? officeVal("lawyerName") : "")}.</div>
        <div class="party"><span class="plabel">الطرف الثاني (العميل):</span> ${esc(c.name || "......")}${c.address ? " — المقيم في " + esc(c.address) : ""}${c.phone ? " — ت: " + esc(c.phone) : ""}.</div>
      </div>
      <h2 class="sec">الموضوع</h2>
      <div class="plain"><p>اتفق الطرفان على أن يتولى الطرف الأول أعمال المحاماة في شأن: ${esc(c.fee.terms || "....................................")}، وذلك مقابل الأتعاب المتفق عليها أدناه.</p></div>
      ${casesTable(c)}
      <h2 class="sec">الأتعاب</h2>
      <div class="clause"><span class="ct">البند الأول — قيمة الأتعاب:</span> الأتعاب المتفق عليها ${money(t.agreed)}، تُسدد على النحو المبين بهذا العقد.</div>
      <div class="clause"><span class="ct">البند الثاني — الرسوم والمصاريف:</span> الرسوم والمصاريف الفعلية (رسوم قضائية، خبرة، انتقال، دمغات) على الطرف الثاني، وهي غير داخلة في الأتعاب المتفق عليها، وتُسدد عند طلبها.</div>
      <div class="clause"><span class="ct">البند الثالث — نطاق العمل:</span> ${esc(c.fee.terms || "....................................")}، وأي عمل إضافي خارج هذا النطاق يتفق عليه كتابةً بأتعاب منفصلة.</div>
      <div class="clause"><span class="ct">البند الرابع — السداد:</span> ${(c.fee.schedule || []).length ? "على النحو المبين بجدول السداد أدناه." : "يُسدد المبلغ بالكامل في موعد أقصاه " + (c.fee.dueDate || "...... / ...... / ......") + "."}</div>
      <div class="clause"><span class="ct">البند الخامس — الإيصالات:</span> يُسلَّم للطرف الثاني إيصال بكل مبلغ يُسدَّد، ويُعد الإيصال دليل السداد.</div>
      <div class="clause"><span class="ct">البند السادس — إنهاء الاتفاق:</span> لكل طرف إنهاء الاتفاق بإخطار كتابي، وتُستحق الأتعاب المستحقة عن العمل المنفذ حتى تاريخ الإنهاء.</div>
      <div class="clause"><span class="ct">البند السابع — الاختصاص:</span> تختص محاكم .................... بنظر أي نزاع ينشأ عن هذا العقد.</div>
      ${sch}
      <div class="sign-grid">
        <div class="sign-box"><div class="st">الطرف الأول (المكتب)</div><div class="ln">الاسم: ${esc(typeof officeVal === "function" ? officeVal("lawyerName") : "")}</div><div class="ln">التوقيع: ....................</div></div>
        <div class="sign-box"><div class="st">الطرف الثاني (العميل)</div><div class="ln">الاسم: ${esc(c.name || "....................")}</div><div class="ln">التوقيع: ....................</div></div>
      </div>
      <div class="doc-note">عقد أتعاب — راجع نطاق العمل والأقساط والاختصاص قبل التوقيع. البنود عامة ومحتاجة مراجعة المحامي.</div>`;
  }

  function docReceipt(c) {
    const pays = c.payments || [];
    let p = pays.find((x) => x.id === receiptId) || pays[pays.length - 1];
    const t = S.totals(c);
    if (!p) {
      return head() + `<div class="doc-title"><div class="kind">إيصال أتعاب</div><div class="kind-line"></div></div>
        <div class="plain"><p>مفيش دفعات مسجلة للعميل ده لسه. سجّل دفعة من الفورم، وبعدها الإيصال بيتطبع منها.</p></div>`;
    }
    /* الباقي بعد هذا الإيصال = المتفق − (مجموع الدفعات حتى تاريخ هذه الدفعة) */
    const idx = pays.findIndex((x) => x.id === p.id);
    const paidUpTo = pays.slice(0, idx + 1).reduce((s, x) => s + S.num(x.amount), 0);
    const remainingAfter = Math.max(0, t.agreed - paidUpTo);
    const receiptNo = String(idx + 1).padStart(3, "0") + "/" + String(p.date || S.today()).slice(0, 4);
    return head() + `
      <div class="doc-title"><div class="kind">إيصال سداد أتعاب</div><div class="kind-line"></div>
        <div class="subject">رقم الإيصال: ${esc(receiptNo)} — التاريخ: ${esc(p.date || "")}</div></div>
      <div class="plain">
        <p class="fee-kv"><span class="k">استلمنا من السيد/</span> ${esc(c.name || "....................")}${c.phone ? " — ت: " + esc(c.phone) : ""}</p>
        <p class="fee-kv"><span class="k">مبلغًا وقدره:</span> ${money(S.num(p.amount))}</p>
        <p class="fee-kv"><span class="k">وذلك عن:</span> ${esc(p.note || "أتعاب محاماة عن " + ((c.cases && c.cases[0] && (c.cases[0].number || c.cases[0].subject)) || "القضية"))}</p>
        <p class="fee-kv"><span class="k">طريقة السداد:</span> ${esc(p.method || "")}</p>
      </div>
      <h2 class="sec">حالة الأتعاب بعد هذا الإيصال</h2>
      <table class="fee-sheet-table"><thead><tr><th>الأتعاب المتفق عليها</th><th>المسدد حتى هذا الإيصال</th><th>الباقي</th></tr></thead>
        <tbody><tr><td>${money(t.agreed)}</td><td>${money(paidUpTo)}</td><td>${money(remainingAfter)}</td></tr></tbody></table>
      <div class="sign"><div class="sign-date">${esc((typeof officeVal === "function" ? officeVal("place") : "") || "الإسكندرية")} في ${esc(p.date || "")}</div>${lawyerBlock()}</div>
      <div class="doc-note">إيصال سداد — يُسلَّم صورة للعميل. الأرقام محسوبة من سجل المدفوعات.</div>`;
  }

  function docStatement(c) {
    const t = S.totals(c);
    const od = S.overdueSince(c);
    const pays = (c.payments || []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
    let rows = pays.length
      ? pays.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(p.date)}</td><td>${money(S.num(p.amount))}</td><td>${esc(p.method || "")}</td><td>${esc(p.note || "")}</td></tr>`).join("")
      : `<tr><td colspan="5">لا توجد دفعات مسجلة</td></tr>`;
    return head() + `
      <div class="doc-title"><div class="kind">كشف حساب أتعاب</div><div class="kind-line"></div>
        <div class="subject">العميل: ${esc(c.name || "....................")}${c.phone ? " — ت: " + esc(c.phone) : ""}</div></div>
      ${casesTable(c)}
      <h2 class="sec">ملخص</h2>
      <table class="fee-sheet-table"><thead><tr><th>الأتعاب المتفق عليها</th><th>المدفوع</th><th>الباقي</th><th>حالة السداد</th></tr></thead>
        <tbody><tr><td>${money(t.agreed)}</td><td>${money(t.paid)}</td><td>${money(t.remaining)}</td>
        <td>${t.remaining <= 0 ? "مسدد بالكامل" : (od ? "متأخر من " + esc(od) + " (" + S.daysSince(od) + " يوم)" : "غير مستحق بعد")}</td></tr></tbody></table>
      <h2 class="sec">سجل المدفوعات</h2>
      <table class="fee-sheet-table"><thead><tr><th>#</th><th>التاريخ</th><th>المبلغ</th><th>طريقة السداد</th><th>ملاحظة</th></tr></thead>
        <tbody>${rows}</tbody></table>
      <div class="sign"><div class="sign-date">${esc((typeof officeVal === "function" ? officeVal("place") : "") || "الإسكندرية")} في ${esc(S.today())}</div>${lawyerBlock()}</div>
      <div class="doc-note">كشف حساب — الأرقام محسوبة من سجل المدفوعات المسجل في التطبيق.</div>`;
  }

  /* ---------------- boot ---------------- */
  function renderAll() { renderNav(); renderForm(); renderSheet(); }

  async function init() {
    injectCSS();
    clients = await S.all();
    if (!currentId && clients.length) currentId = S.sortForChase(clients)[0].id;
    renderAll();
  }

  window.FeesUI = {
    init,
    /* بينده عليه التطبيق لما المستخدم يبدّل للأتعاب */
    refresh: async () => { clients = await S.all(); if (!currentId && clients.length) currentId = clients[0].id; renderAll(); },
    isMounted: () => !!el("feesNav")
  };

  document.addEventListener("DOMContentLoaded", () => { if (el("feesNav")) init(); });
})();
