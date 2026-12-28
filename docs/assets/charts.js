"use strict";
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};
const key = (box, items) => {
  const k = el("div", "key");
  for (const [name, color] of items) {
    const s = el("span"), i = el("i");
    i.style.background = color;
    s.append(i, name);
    k.append(s);
  }
  box.append(k);
};
// one labelled row; parts = [[value, color], ...] as shares of max
const row = (box, label, parts, max, value, flat) => {
  const r = el("div", "bar"), t = el("div", flat ? "track flat" : "track");
  for (const [v, color] of parts) {
    const d = el("div");
    d.style.width = (100 * v) / max + "%";
    d.style.background = color;
    t.append(d);
  }
  r.append(el("span", "", label), t, el("span", "v", value));
  box.append(r);
};
const A = "var(--a)", B = "var(--b)", R = "var(--alarm)";

{
  const box = $("c-forge");
  key(box, [["Before", R], ["After", A]]);
  const max = Math.max(...DATA.forge.map((f) => f.before));
  for (const f of DATA.forge) row(box, f.name, [[f.before, R], [f.after, A]], max, `${f.before} → ${f.after}`);
}
{
  const box = $("c-sigma");
  key(box, [["Public rules", A], ["Added by my rules", R], ["Missed", "var(--track)"]]);
  for (const s of DATA.sigma)
    row(box, s.name, [[s.base, A], [s.all - s.base, R]], s.total, `${s.all} of ${s.total}`, true);
}
{
  const box = $("c-bot");
  key(box, [["Random split", B], ["Family never seen", R]]);
  const pc = (v) => Math.round(100 * v);
  for (const b of DATA.bot)
    row(box, b.name, [[b.random, B], [b.unseen, R]], 1, `${pc(b.random)}% → ${pc(b.unseen)}%`);
}
{
  const { curve, exploited } = DATA.vuln;
  const W = 460, H = 230, L = 34, T = 10, X = (v) => L + ((W - L - 10) * v) / 6000, Y = (v) => H - 28 - ((H - 28 - T) * v) / 30;
  const ns = "http://www.w3.org/2000/svg";
  const make = (tag, attrs, text) => {
    const n = document.createElementNS(ns, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text !== undefined) n.textContent = text;
    svg.append(n);
    return n;
  };
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Exploited CVEs caught by exploit score and by severity as the number of patches grows");
  for (const v of [0, 10, 20, 30]) {
    make("line", { x1: L, x2: W - 10, y1: Y(v), y2: Y(v), stroke: "var(--line)" });
    make("text", { x: L - 8, y: Y(v) + 4, "text-anchor": "end" }, v);
  }
  for (const v of [0, 2000, 4000, 6000]) make("text", { x: X(v), y: H - 8, "text-anchor": v === 6000 ? "end" : "middle" }, v.toLocaleString("en"));
  const line = (i, color) => make("polyline", { points: [[0, 0, 0], ...curve].map((p) => `${X(p[0])},${Y(p[i])}`).join(" "), fill: "none", stroke: color, "stroke-width": 3, "stroke-linejoin": "round" });
  line(1, B);
  line(2, A);
  const cursor = make("line", { y1: T, y2: H - 28, stroke: R, "stroke-width": 1.5 });
  const dots = [make("circle", { r: 5, fill: B }), make("circle", { r: 5, fill: A })];
  key($("c-vuln"), [["Exploit score (EPSS)", A], ["Severity (CVSS)", B]]);
  $("c-vuln").append(svg);
  const input = $("budget");
  input.max = curve.length - 1;
  const show = () => {
    const [n, cvss, epss] = curve[+input.value];
    cursor.setAttribute("x1", X(n));
    cursor.setAttribute("x2", X(n));
    [cvss, epss].forEach((v, i) => { dots[i].setAttribute("cx", X(n)); dots[i].setAttribute("cy", Y(v)); });
    $("b-out").textContent = n.toLocaleString("en");
    input.setAttribute("aria-valuetext", `${n} patches`);
    $("b-text").textContent = `Exploit score catches ${epss} of ${exploited}. Severity catches ${cvss}.`;
  };
  input.addEventListener("input", show);
  show();
}
if (DATA.triage) {
  const t = DATA.triage, box = $("c-triage");
  key(box, [["Escalated", R], ["Sent to a person", B], ["Closed", A]]);
  for (const [name, r] of t.rows) {
    const n = r.escalate + r.review + r.close;
    row(box, name, [[r.escalate, R], [r.review, B], [r.close, A]], n, `${r.close} closed`, true);
  }
  $("t-text").textContent = t.text;
  $("t-limit").textContent = t.limit;
}
