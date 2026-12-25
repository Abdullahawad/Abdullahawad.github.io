(() => {
  const FIELD_DEFS = [
    { key: "email", ac: ["email"], kws: ["email", "e-mail", "البريد الإلكتروني", "البريد الالكتروني", "البريد", "الإيميل", "الايميل"] },
    { key: "phone", ac: ["tel"], kws: ["phone", "mobile", "telephone", "الهاتف", "الجوال", "الموبايل", "رقم الهاتف", "رقم الجوال", "واتساب", "whatsapp"] },
    { key: "studentId", ac: [], kws: ["student id", "student number", "university id", "الرقم الجامعي", "رقم الطالب", "الرقم الأكاديمي", "الرقم الجامعى"] },
    { key: "university", ac: ["organization"], kws: ["university", "college", "institution", "school", "الجامعة", "الكلية", "المعهد", "المدرسة", "جهة الدراسة", "المؤسسة التعليمية"] },
    { key: "major", ac: [], kws: ["major", "field of study", "specialization", "degree program", "التخصص", "التخصص الدراسي", "البرنامج الدراسي"] },
    { key: "graduationYear", ac: [], kws: ["graduation year", "grad year", "year of graduation", "سنة التخرج", "سنه التخرج", "عام التخرج"] },
    { key: "gpa", ac: [], kws: ["gpa", "المعدل التراكمي", "المعدل", "المعدل الدراسي"] },
    { key: "dob", ac: ["bday"], kws: ["date of birth", "birth date", "birthday", "dob", "تاريخ الميلاد", "الميلاد"] },
    { key: "country", ac: ["country-name", "country"], kws: ["country", "الدولة", "البلد", "بلد الإقامة"] },
    { key: "city", ac: ["address-level2"], kws: ["city", "المدينة"] },
    { key: "address", ac: ["street-address"], kws: ["address", "street", "العنوان", "العنوان الوطني"] },
    { key: "firstName", ac: ["given-name"], kws: ["first name", "given name", "الاسم الأول", "الاسم الاول", "الاسم الشخصي"] },
    { key: "lastName", ac: ["family-name", "surname"], kws: ["last name", "family name", "surname", "اسم العائلة", "اسم العائله", "اسم عائلة", "اللقب"] },
    { key: "fullName", ac: ["name"], kws: ["full name", "your name", "student name", "name", "الاسم الكامل", "اسم الطالب", "الاسم الثلاثي", "الاسم بالكامل", "الاسم"] }
  ];

  const FILLABLE_TYPES = new Set(["", "text", "email", "tel", "number", "date", "month", "search", "url"]);
  const SKIP_NAMES = new Set(["q", "s", "search", "query", "username", "user_name", "login"]);

  const norm = (s) => (s || "").toString().toLowerCase().trim();

  const derive = (p) => {
    const out = { ...p };
    const arr = (p.fullName || "").trim().split(/\s+/).filter(Boolean);
    if (!out.firstName && arr.length) out.firstName = arr[0];
    if (!out.lastName && arr.length > 1) out.lastName = arr[arr.length - 1];
    return out;
  };

  const collectSignals = (el) => {
    const list = [];
    const push = (val, w) => {
      const t = norm(val);
      if (t) list.push({ text: t, w });
    };
    push(el.getAttribute("autocomplete"), 100);
    push(el.id, 80);
    push(el.name, 80);
    push(el.getAttribute("placeholder"), 70);
    push(el.getAttribute("aria-label"), 70);
    let label = "";
    const elId = el.id;
    if (elId) {
      const l = document.querySelector(`label[for="${CSS.escape(elId)}"]`);
      if (l) label = l.textContent || "";
    }
    if (!label) {
      const wrap = el.closest("label");
      if (wrap) label = wrap.textContent || "";
    }
    if (!label) {
      const parent = el.closest("div, p, td, li, section, fieldset");
      if (parent) {
        const t = (parent.textContent || "").trim().replace(/\s+/g, " ");
        if (t.length <= 80) label = t;
      }
    }
    push(label, 60);
    return list;
  };

  const detectKey = (el) => {
    const type = (el.getAttribute("type") || "text").toLowerCase();
    if (type === "email") return "email";
    if (type === "tel") return "phone";
    const sigs = collectSignals(el);
    if (!sigs.length) return null;
    let best = null;
    let bestScore = 0;
    for (const def of FIELD_DEFS) {
      let score = 0;
      for (const sig of sigs) {
        const acMatch = def.ac.some((a) => sig.text === norm(a));
        if (acMatch) {
          score = Math.max(score, sig.w);
          continue;
        }
        for (const kw of def.kws) {
          if (sig.text.includes(norm(kw))) {
            score = Math.max(score, sig.w - 5);
            break;
          }
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = def;
      }
    }
    if (!best) return null;
    const sigText = sigs.map((s) => s.text).join(" ");
    if (best.key === "fullName" && /user|admin|company|job|file|سجل الدخول/.test(sigText)) return null;
    if (best.key === "university" && /name|اسم/.test(sigText) && !/university|college|الجامعة|الكلية|المعهد/.test(sigText)) return null;
    return best.key;
  };

  const flash = (el) => {
    const prev = el.getAttribute("style") || "";
    el.style.outline = "2px solid #22c55e";
    el.style.outlineOffset = "1px";
    setTimeout(() => {
      if (prev) el.setAttribute("style", prev);
      else el.removeAttribute("style");
    }, 1200);
  };

  const setValue = (el, value) => {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const desc = Object.getOwnPropertyDescriptor(proto, "value");
    if (desc && desc.set) desc.set.call(el, value);
    else el.value = value;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };

  const fillText = (el, value, highlight) => {
    if (el.disabled || el.readOnly) return false;
    let v = value;
    if (el.maxLength > 0 && v.length > el.maxLength) v = v.slice(0, el.maxLength);
    setValue(el, v);
    if (highlight) flash(el);
    return true;
  };

  const fillSelect = (el, value, highlight) => {
    const target = norm(value);
    for (const opt of el.options) {
      if (norm(opt.value) === target || norm(opt.textContent) === target) {
        el.value = opt.value;
        el.dispatchEvent(new Event("change", { bubbles: true }));
        if (highlight) flash(el);
        return true;
      }
    }
    return false;
  };

  const fillDate = (el, value, highlight) => {
    const type = (el.getAttribute("type") || "").toLowerCase();
    let v = value.trim();
    if (type === "month" && /^\d{4}-\d{2}/.test(v)) v = v.slice(0, 7);
    if (type === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
    if (type === "month" && !/^\d{4}-\d{2}$/.test(v)) return false;
    el.value = v;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    if (highlight) flash(el);
    return true;
  };

  const collectFields = () => {
    const nodes = document.querySelectorAll("input, select, textarea");
    const out = [];
    for (const el of nodes) {
      if (el.dataset.studentAutofill) continue;
      if (el.disabled || el.readOnly) continue;
      if (el instanceof HTMLInputElement) {
        const type = (el.getAttribute("type") || "").toLowerCase();
        if (!FILLABLE_TYPES.has(type)) continue;
        if (el.value.trim() !== "") continue;
      } else if (el instanceof HTMLTextAreaElement) {
        if (el.value.trim() !== "") continue;
      } else if (el instanceof HTMLSelectElement) {
        if (el.selectedIndex > 0) continue;
      }
      if (SKIP_NAMES.has(norm(el.name)) || SKIP_NAMES.has(norm(el.id))) continue;
      out.push(el);
    }
    return out;
  };

  const runFill = async (highlight) => {
    const data = await chrome.storage.local.get(["profile"]);
    const profile = derive(data.profile || {});
    let count = 0;
    for (const el of collectFields()) {
      const key = detectKey(el);
      if (!key) continue;
      const raw = profile[key];
      if (!raw || !norm(raw)) continue;
      const value = raw.toString().trim();
      let ok = false;
      if (el instanceof HTMLSelectElement) ok = fillSelect(el, value, highlight);
      else if (el instanceof HTMLTextAreaElement) ok = fillText(el, value, highlight);
      else {
        const type = (el.getAttribute("type") || "text").toLowerCase();
        if (type === "date" || type === "month") ok = fillDate(el, value, highlight);
        else ok = fillText(el, value, highlight);
      }
      if (ok) {
        el.dataset.studentAutofill = "1";
        count++;
      }
    }
    return count;
  };

  let timer = null;
  const schedule = () => {
    if (timer) return;
    timer = setTimeout(async () => {
      timer = null;
      const { settings } = await chrome.storage.local.get(["settings"]);
      if (settings && settings.autoFill === false) return;
      await runFill(false);
    }, 1000);
  };

  const init = async () => {
    const { settings } = await chrome.storage.local.get(["settings"]);
    if (!settings || settings.autoFill !== false) await runFill(false);
    const obs = new MutationObserver((muts) => {
      for (const m of muts) {
        for (const n of m.addedNodes) {
          if (n.nodeType === 1 && (n.matches?.("input, select, textarea, form") || n.querySelector?.("input, select, textarea"))) {
            schedule();
            return;
          }
        }
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "local" && changes.settings?.newValue?.autoFill !== false) schedule();
    });
  };

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg && msg.type === "STUDENT_AUTOFILL_FILL") {
      runFill(true)
        .then((count) => sendResponse({ ok: true, count }))
        .catch((e) => sendResponse({ ok: false, error: String(e) }));
      return true;
    }
  });

  init();
})();
