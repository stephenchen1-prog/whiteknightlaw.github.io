// Sends a confirmed report by email. Off until RESEND_API_KEY, SEND_FROM and SEND_LIVE=1 are set in Vercel.
// Recipients are fixed here; a visitor cannot choose them.
const hits = new Map();
module.exports = async (req, res) => {
  const { RESEND_API_KEY: key, SEND_FROM: from, SEND_LIVE } = process.env;
  const live = !!(key && from && SEND_LIVE === "1");
  if (req.method === "GET") return res.status(200).json({ live });
  if (req.method !== "POST") return res.status(405).end();
  if (!live) return res.status(503).json({ error: "off" });
  let host = "";
  try { host = new URL(req.headers.origin).hostname; } catch (e) {}
  if (host !== "whiteknightlaw.org" && host !== "www.whiteknightlaw.org") return res.status(403).json({ error: "origin" });
  const b = req.body || {};
  const report = String(b.report || ""), contact = String(b.contact || "").trim();
  if (b.confirmed !== true || !contact || report.length > 12000 || !report.startsWith("Report of a possible hate crime or bias incident"))
    return res.status(400).json({ error: "bad request" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0], now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 3600000);
  if (recent.length >= 3) return res.status(429).json({ error: "too many" });
  hits.set(ip, recent.concat(now));
  const to = ["hctf@nypd.org", "civil.rights@ag.ny.gov"].concat(b.queens === true ? ["HateCrimes@queensda.org"] : []);
  const mail = { from, to, subject: "Possible hate crime report, " + String(b.date || "").slice(0, 10), text: report };
  if (/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(contact)) mail.reply_to = contact;
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" }, body: JSON.stringify(mail) });
  return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
};
