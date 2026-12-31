// Fills (and, only when LIVE, submits) the two New York State bias report forms in a headless browser.
// LIVE stays false until the owner approves. A dry run never clicks Submit and blocks every non-GET request.
const chromium = require("@sparticuz/chromium");
const puppeteer = require("puppeteer-core");
const LIVE = false;
const FORMS = { dhr: "https://forms.ny.gov/s3/DHR-Bias-Incident-Form", police: "https://forms.ny.gov/s3/Hate-Crime-Tips" };
const hits = new Map();

function fill(form, d) { // runs inside the state's page
  const all = [...document.querySelectorAll("input,textarea")].filter(e => /^sgE-\d+-1-/.test(e.name));
  const key = e => e.name.replace(/^sgE-\d+-1-/, "");
  const by = k => all.filter(e => key(e) === k);
  const label = e => ((document.querySelector('label[for="' + e.id + '"]') || {}).textContent || "").trim();
  let n = 0;
  const type = (k, v) => { const e = by(k)[0]; if (!e || !v) return; e.value = v; ["input", "change", "blur"].forEach(x => e.dispatchEvent(new Event(x, { bubbles: true }))); n++; };
  const tick = e => { if (!e) return; if (!e.checked) e.click(); n++; };
  const pick = (k, start) => tick(all.find(e => (key(e) === k || key(e).startsWith(k + "-")) && label(e).startsWith(start)));
  const words = d.name.trim().split(/\s+/), first = words[0], last = words.slice(1).join(" ") || "-";
  const mail = /@/.test(d.contact) ? d.contact : "", phone = mail ? "" : d.contact;
  const [y, m, dd] = d.date.split("-"), date = m + "/" + dd + "/" + y;
  const BIAS = { race: "Race", origin: "Ethnic", religion: "Religion" };
  if (form === "dhr") {
    type("16", first); type("17", last); type("26", mail); type("46", phone);
    pick("14", ["It happened to me", "Other", "I saw it happen"][d.role]);
    if (d.role === 1) type("14-10066-other", "It happened to my family member");
    pick("48", "Yes");
    tick(by(["10-10045", "10-10042", "10-10041", "10-10047", "10-10049"][d.type])[0]);
    if (d.type === 4) type("10-10049-other", "Refused service or unfair treatment");
    pick("2", ["Street", "Public transportation", "Store or place", "Other", "Private residence"][d.place]);
    if (d.place === 3) { const o = all.find(e => /^2-\d+-other$/.test(key(e))); if (o) { o.value = "Work or school"; n++; } }
    d.bias.forEach(b => pick("49", BIAS[b]));
    type("38", d.street); type("39", d.city + ", NY"); type("7", date); type("11", d.text);
    pick("12", d.outreach ? "Yes" : "No"); pick("53", d.followup ? "Yes" : "No");
  } else {
    type("19", first); type("20", last); type("29", mail); type("30", phone);
    pick("4", ["On the street", "Public transportation", "Store or place", "Other", "Private residence"][d.place]);
    if (d.place === 3) type("4-10010-other", "Work or school");
    d.bias.forEach(b => pick("5", BIAS[b]));
    pick("38", "Asian");
    pick("6", ["Physical assault", "Verbal assault", "Verbal assault", "Vandalism", "Refused"][d.type]);
    type("8", d.street); type("9", d.city); type("11", date);
    pick("15", ["It happened to me", "Other", "I saw it happen"][d.role]);
    if (d.role === 1) type("15-10052-other", "It happened to my family member");
    type("16", d.text);
  }
  // required questions that still have no answer
  const missing = [...document.querySelectorAll(".sg-question")].filter(q => {
    const title = (q.querySelector(".sg-question-title") || {}).textContent || "";
    if (!/required/i.test(title)) return false;
    return ![...q.querySelectorAll("input,textarea,select")].some(e => e.type === "radio" || e.type === "checkbox" ? e.checked : e.type !== "hidden" && e.value);
  }).map(q => q.querySelector(".sg-question-title").textContent.replace(/\s+/g, " ").trim().slice(0, 80));
  return { filled: n, missing };
}

function clean(b) {
  const s = (v, max) => String(v || "").trim().slice(0, max);
  const d = { name: s(b.name, 80), contact: s(b.contact, 120), role: b.role, type: b.type, place: b.place, street: s(b.street, 200), city: s(b.city, 60),
    date: s(b.date, 10), text: s(b.text, 12000), bias: [].concat(b.bias || []).filter(x => ["race", "origin", "religion"].includes(x)), outreach: b.outreach === true, followup: b.followup === true };
  const ok = d.name && d.contact && d.city && d.bias.length && /^\d{4}-\d\d-\d\d$/.test(d.date) && d.text.startsWith("Report of a possible hate crime or bias incident")
    && [0, 1, 2].includes(d.role) && [0, 1, 2, 3, 4].includes(d.type) && [0, 1, 2, 3, 4].includes(d.place);
  return ok ? d : null;
}

module.exports = async (req, res) => {
  if (req.method === "GET") return res.status(200).json({ live: LIVE });
  if (req.method !== "POST") return res.status(405).end();
  let host = "";
  try { host = new URL(req.headers.origin).hostname; } catch (e) {}
  if (host !== "whiteknightlaw.org" && host !== "www.whiteknightlaw.org") return res.status(403).json({ error: "origin" });
  const b = req.body || {}, dry = b.dryRun === true;
  if (!dry && !LIVE) return res.status(503).json({ error: "off" });
  const d = clean(b);
  if (!d || (!dry && b.confirmed !== true)) return res.status(400).json({ error: "bad request" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0], now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 3600000);
  if (recent.length >= 3) return res.status(429).json({ error: "too many" });
  hits.set(ip, recent.concat(now));

  let browser;
  const out = {};
  try {
    browser = await puppeteer.launch({ args: chromium.args, executablePath: await chromium.executablePath(), headless: true });
    for (const [form, url] of Object.entries(FORMS)) {
      const page = await browser.newPage();
      try {
        if (dry) { await page.setRequestInterception(true); page.on("request", r => r.method() === "GET" ? r.continue() : r.abort()); }
        await page.goto(url, { waitUntil: "networkidle2", timeout: 20000 });
        const r = await page.evaluate(fill, form, d);
        out[form] = { ...r, submitted: false };
        if (!dry && !r.missing.length) {
          await Promise.all([page.waitForNavigation({ timeout: 20000 }), page.click("#sg_SubmitButton")]);
          const text = await page.evaluate(() => document.body.innerText);
          out[form].submitted = /thank you/i.test(text);
        }
      } catch (e) { out[form] = { error: String(e.message).slice(0, 200), submitted: false }; }
      await page.close();
    }
  } catch (e) { return res.status(502).json({ error: String(e.message).slice(0, 200) }); }
  finally { if (browser) await browser.close(); }
  return res.status(200).json({ dry, forms: out });
};
