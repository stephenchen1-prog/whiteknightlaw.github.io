// ==UserScript==
// @name         Proof of Bias form filler (NY State)
// @description  Fills the two New York State bias report forms from your Proof of Bias report. Never presses Submit.
// @version      1.0
// @match        https://forms.ny.gov/s3/DHR-Bias-Incident-Form*
// @match        https://forms.ny.gov/s3/Hate-Crime-Tips*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(function () {
  if (!location.hash.startsWith("#pob=")) return;
  let d;
  try { d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(5)), c => c.charCodeAt(0)))); } catch (e) { return; }
  history.replaceState(null, "", location.pathname); // take the report out of the address bar at once

  function fill() {
    const all = [...document.querySelectorAll("input,textarea")].filter(e => /^sgE-\d+-1-/.test(e.name));
    const by = k => all.filter(e => e.name.replace(/^sgE-\d+-1-/, "") === k);
    const label = e => ((document.querySelector('label[for="' + e.id + '"]') || {}).textContent || "").trim();
    let n = 0;
    const type = (k, v) => { const e = by(k)[0]; if (!e || !v) return; e.value = v; ["input", "change", "blur"].forEach(x => e.dispatchEvent(new Event(x, { bubbles: true }))); n++; };
    const tick = e => { if (e && !e.checked) e.click(); if (e) n++; };
    const pick = (k, start) => tick(by(k).find(e => label(e).startsWith(start)));
    const words = (d.name || "").trim().split(/\s+/);
    const first = words[0] || "", last = words.slice(1).join(" ");
    const mail = /@/.test(d.contact) ? d.contact : "", phone = mail ? "" : d.contact;
    const where = ["Street", "Public transportation", "Store or place", "Other", "Private residence"][d.place];
    const workOrSchool = d.place === 3, family = d.role === 1;

    if (location.pathname.includes("DHR")) {
      type("16", first); type("17", last); type("26", mail); type("46", phone);
      pick("14", ["It happened to me", "Other", "I saw it happen"][d.role]);
      if (family) type("14-10066-other", "It happened to my family member");
      pick("48", "Yes");
      const box = ["10-10045", "10-10042", "10-10041", "10-10047", "10-10049"][d.type];
      tick(by(box)[0]); if (d.type === 4) type("10-10049-other", "Refused service or unfair treatment");
      pick("2", d.place === 0 ? "Street" : where);
      if (workOrSchool) { const o = all.find(e => /-1-2-\d+-other$/.test(e.name)); if (o) o.value = "Work or school"; }
      type("38", d.street); type("39", d.city + ", NY"); type("7", d.date.replace(/^(\d+)-(\d+)-(\d+)$/, "$2/$3/$1")); type("11", d.text);
    } else {
      type("19", first); type("20", last); type("29", mail); type("30", phone);
      pick("4", d.place === 0 ? "On the street" : where);
      if (workOrSchool) type("4-10010-other", "Work or school");
      pick("6", ["Physical assault", "Verbal assault", "Verbal assault", "Vandalism", "Refused"][d.type]);
      type("8", d.street); type("9", d.city);
      const [y, m, dd] = (d.date || "").split("-"); if (y) type("11", m + "/" + dd + "/" + y);
      pick("15", ["It happened to me", "Other", "I saw it happen"][d.role]);
      if (family) type("15-10052-other", "It happened to my family member");
      type("16", d.text);
    }
    const bar = document.createElement("div");
    bar.setAttribute("style", "position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#0b5d4b;color:#fff;font:16px/1.4 system-ui;padding:12px;text-align:center");
    bar.textContent = "Filled " + n + " answers. Check them, answer any blanks, then press Submit yourself. 请核对并补充空白，然后自己按 Submit。 확인 후 직접 Submit을 누르세요.";
    bar.onclick = () => bar.remove();
    document.body.appendChild(bar);
    return n;
  }
  if (document.readyState === "complete") fill(); else addEventListener("load", fill);
})();
