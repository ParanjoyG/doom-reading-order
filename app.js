const KEY = "road-to-secret-wars", $ = (id) => document.getElementById(id);
let state = { read: {}, skip: false };
try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { $("msg").textContent = "This browser is blocking storage, so progress won’t be kept."; } };
const expand = (s) => s.split(",").flatMap((p) => {
  const [a, b] = p.split("-");
  return b ? Array.from({ length: b - a + 1 }, (_, i) => String(+a + i)) : [a];
});
const all = [];
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

PARTS.forEach((part, i) => {
  const sec = el("section"), head = el("div", "head");
  part.count = el("span", "count"); part.items = [];
  head.append(el("h2", "", part.title), part.count);
  sec.append(head, el("p", "note", part.note));
  for (const [key, range, optional] of part.steps) {
    const s = SERIES[key], row = el("div", "step"), h = el("h3", "", s.name), box = el("div", "issues");
    row.style.setProperty("--tone", `var(--${s.tone})`);
    if (optional) h.append(el("small", "", "Optional"));
    for (const n of expand(range)) {
      const b = el("button", "issue", n), label = n === "GN" ? s.name : `${s.name} #${n}`;
      b.type = "button"; b.setAttribute("aria-label", label);
      const item = { id: `${key}-${n}`, label, optional, b, row };
      b.onclick = () => toggle(item);
      box.append(b); all.push(item); part.items.push(item);
    }
    row.append(h, box); sec.append(row);
  }
  $("parts").append(sec);
});

function toggle(item) {
  if (state.read[item.id]) delete state.read[item.id]; else state.read[item.id] = 1;
  save(); draw();
}
const active = (x) => !(state.skip && x.optional);
let next;
function draw() {
  next = all.find((x) => active(x) && !state.read[x.id]);
  for (const x of all) {
    x.b.setAttribute("aria-pressed", !!state.read[x.id]);
    x.b.classList.toggle("current", x === next);
    x.row.classList.toggle("skipped", !active(x));
  }
  const tally = (list) => { const l = list.filter(active); return [l.filter((x) => state.read[x.id]).length, l.length]; };
  for (const p of PARTS) { const [d, t] = tally(p.items); p.count.textContent = `${d} of ${t}`; }
  const [d, t] = tally(all), track = $("bar").parentNode;
  $("bar").style.width = `${(d / t) * 100}%`;
  track.setAttribute("aria-valuemax", t); track.setAttribute("aria-valuenow", d);
  $("next-label").textContent = `${d} of ${t} read${next ? ". Next up:" : ""}`;
  $("next-name").textContent = next ? next.label : "You’ve finished the whole route.";
  $("mark").hidden = !next; $("skip").checked = state.skip;
}
$("mark").onclick = () => next && toggle(next);
$("skip").onchange = (e) => { state.skip = e.target.checked; save(); draw(); };
$("reset").onclick = () => { if (confirm("Clear all your progress?")) { state.read = {}; save(); draw(); } };
$("export").onclick = () => {
  const a = el("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" }));
  a.download = "secret-wars-progress.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("import").onclick = () => $("file").click();
$("file").onchange = async (e) => {
  try {
    const d = JSON.parse(await e.target.files[0].text());
    if (!d || typeof d.read !== "object" || !d.read) throw 0;
    state = { read: d.read, skip: !!d.skip }; save(); draw(); $("msg").textContent = "Backup loaded.";
  } catch { $("msg").textContent = "That file isn’t a progress backup from this site."; }
  e.target.value = "";
};
draw();
