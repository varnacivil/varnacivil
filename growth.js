"use strict";
(() => {
  const fa = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 6 });
  const units = n => fa.format(n) + " مترمکعب";
  const list = document.querySelector("#checklist");
  if (list) {
    const key = "varna-concrete-checklist-v1";
    const inputs = [...list.querySelectorAll("[data-mark]")];
    const progress = document.querySelector("#check-progress");
    try {
      const saved = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
      inputs.forEach(c => { c.checked = saved.has(c.id); });
    } catch {}
    const sync = (save = true) => {
      const selected = inputs.filter(c => c.checked);
      let suffix = "";
      if (save) {
        try { localStorage.setItem(key, JSON.stringify(selected.map(c => c.id))); }
        catch { suffix = "؛ ذخیره در این مرورگر در دسترس نیست."; }
      }
      progress.textContent = fa.format(selected.length) + " از " + fa.format(inputs.length) + " مورد" + suffix;
    };
    sync(false);
    list.addEventListener("change", e => { if (e.target.matches("[data-mark]")) sync(); });
    document.querySelector("#clear-check").addEventListener("click", () => { inputs.forEach(c => { c.checked = false; }); sync(); });
    document.querySelector("#print-check").addEventListener("click", () => window.print());
    document.querySelector("#download-check").addEventListener("click", () => {
      const blocks = [...list.querySelectorAll(".s-check")].map(s => s.querySelector("h2").textContent + "\n" +
        [...s.querySelectorAll("label")].map(l => (l.querySelector("input").checked ? "☑ " : "☐ ") + l.querySelector("span").textContent).join("\n"));
      const text = ["چک‌لیست قبل از بتن‌ریزی | وارنا سیویل","ملاک اجرا: نقشه و مشخصات مصوب پروژه و نظر مهندس مسئول.",...blocks,"https://varnacivil.ir/concrete-checklist.html"].join("\n\n");
      const href = URL.createObjectURL(new Blob(["\ufeff" + text], {type:"text/plain;charset=utf-8"}));
      const a = document.createElement("a");
      a.href = href; a.download = "varna-concrete-checklist.txt";
      document.body.append(a); a.click(); a.remove();
      window.setTimeout(() => URL.revokeObjectURL(href), 10000);
    });
  }
  const form = document.querySelector("#volume-form");
  if (!form) return;
  const rows = document.querySelector("#volume-rows"), tpl = document.querySelector("#row-template");
  const extra = document.querySelector("#extra"), add = document.querySelector("#add-row");
  const error = document.querySelector("#calc-error"), result = document.querySelector("#calc-result");
  const keys = r => Object.fromEntries([...r.querySelectorAll("[data-k]")].map(f => [f.dataset.k, f]));
  const normalize = s => s.trim().replace(/[۰-۹]/g,c => "۰۱۲۳۴۵۶۷۸۹".indexOf(c))
      .replace(/[٠-٩]/g,c => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[٫,،]/g,".");
  function parseField(el,min,max,integer=false) {
    const str = normalize(el.value), n = Number(str);
    if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(str) || !Number.isFinite(n) ||
        n < min || n > max || (integer && !Number.isInteger(n))) {
      const label = el.closest("label").firstChild.textContent.trim();
      const bounds = fa.format(min) + " تا " + fa.format(max);
      el.focus(); throw Error(label + ": " + (integer ? "عدد صحیح " : "عدد ") + "بین " + bounds + " وارد کنید.");
    }
    return n;
  }
  function invalidate() { result.hidden = true; error.textContent = ""; }
  function renumber() { const children=[...rows.children]; children.forEach((r,i)=>{
    r.querySelector("legend").textContent = "قطعهٔ " + fa.format(i+1);
    r.querySelector("[data-remove]").hidden = children.length < 2;
  }); add.disabled=children.length >= 20; }
  function newRow(values={}) {
    if (rows.children.length >= 20) return;
    const r=tpl.content.firstElementChild.cloneNode(true);
    const k=keys(r);
    for(const [name,value] of Object.entries(values)) k[name].value=value;
    function toggle() { r.querySelectorAll("[data-only]").forEach(label => {
      label.hidden = label.dataset.only !== k.shape.value;
      label.querySelector("input").disabled = label.hidden;
    }); }
    k.shape.addEventListener("change", toggle); toggle();
    r.querySelector("[data-remove]").addEventListener("click",()=>{r.remove();renumber();invalidate();add.focus();});
    rows.append(r); renumber(); return k;
  }
  form.addEventListener("input", invalidate);
  add.addEventListener("click",()=>{const k=newRow();invalidate();if(k)k.shape.focus();});
  form.addEventListener("submit", e => {
    e.preventDefault(); invalidate();
    try {
      const volumes=[...rows.children].map(r=>{
        const k=keys(r), n=parseField(k.count,1,10000,true), h=parseField(k.height,.001,10000);
        const area = k.shape.value==="round" ? Math.PI*(parseField(k.diameter,.001,10000)/2)**2 :
          parseField(k.length,.001,10000)*parseField(k.width,.001,10000);
        return n*h*area;
      });
      const pct=parseField(extra,0,100), total=volumes.reduce((a,b)=>a+b,0);
      document.querySelector("#total-net").textContent=units(total);
      document.querySelector("#total-gross").textContent=units(total*(1+pct/100));
      const details=volumes.map(v=>{const li=document.createElement("li");li.textContent=units(v);return li;});
      document.querySelector("#calc-breakdown").replaceChildren(...details);
      result.hidden=false;result.focus();
    } catch(e) { error.textContent=e.message; }
  });
  document.querySelector("#load-example").addEventListener("click",()=>{
    rows.replaceChildren();newRow({length:"۴",width:"۳",height:"۰٫۱۵",count:"۲"});
    extra.value="۵";form.requestSubmit();
  });
  newRow();
})();
