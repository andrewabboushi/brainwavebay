/* The Bay: the bar with the one line of directions, the map, the backpack, story moments, and opening a building in the frame. */
"use strict";
{
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* every place, in the map's order. Badge names stand in the order of each place's worlds. */
const PLACES = [
  { id: "science", src: "science/index.html", art: "fizz", per: 3, badges: ["Colour Wizard", "Reaction Ranger", "Green Thumb", "Gravity Guru", "Magnet Master", "Weather Watcher"] },
  { id: "engineering", src: "build/index.html", art: "gizmo", per: 3, badges: ["Bridge Boss", "Sky Pilot", "Spark Master", "Gear Guru", "Lever Legend", "Launch Captain"] },
  { id: "math", src: "math/index.html", art: "numi", per: 3, badges: ["Peak Climber", "Fraction Hopper", "Change Champion", "Time Keeper", "Pattern Finder", "Area Ace"] },
  { id: "tech", src: "tech/index.html", art: "pixel", per: 3, badges: ["Code Captain", "Code Cracker", "Bit Boss", "Pixel Artist", "Logic Legend", "Cyber Hero"] },
  { id: "robot-lab", src: "robot/index.html", art: "bolt", per: 3, badges: ["Arm Ace", "Motor Master", "Rover Ranger", "Sensor Sleuth", "Helping Hand", "Robot Teacher"] },
  { id: "garage", n: "The Garage", src: "garage/index.html", key: "garage1", art: "rev", per: 6, col: "#2f6fd0", badges: ["Gas Master", "Electric Expert", "Hybrid Hero", "Bike Boss", "Road Captain", "Field Boss"] },
  { id: "launch-pad", n: "Launch Pad", src: "expeditions/index.html", key: "expeditions1", art: "rocket", per: 5, col: "#c1440e", badges: ["Mars Patch", "Volcano Patch", "Storm Patch", "Rainforest Patch", "Space Patch", "Deep Sea Patch"] },
  { id: "schoolhouse", n: "Schoolhouse", src: "school/index.html", key: "schoolhouse1" },
  { id: "makers", n: "Maker's Place", src: "makers/index.html", key: "makersPlace1" }];
const still = matchMedia("(prefers-reduced-motion: reduce)"), small = matchMedia("(max-width:760px)");
const nameNow = () => { const o = Path.read("robotAcademy2"); return o && typeof o.name === "string" ? o.name.slice(0, 20) : ""; };
let bay = null, L = Path.look(), busy = false;

/* ---------- map and bar ---------- */
const state = L => ({ done: L.stops.map(s => s.done), open: L.stops.map(s => s.open), prize: [L.prizes[1].open, L.prizes[0].open], next: L.next, lit: L.grad });
function build() { if (bay) bay.destroy(); $("map").className = small.matches ? "tall" : "wide"; bay = window.bay = makeBay($("map"), { phone: small.matches, state: state(L), calm: still.matches, base: "path/img/", onPick }); }
function words(L) {
  if (L.grad) return { h: "The light is back!", p: "The whole Bay is yours. Fly a mission or build a car.", b: [["Launch Pad", "launch-pad", "alt"], ["The Garage", "garage", ""]] };
  if (L.all) return { h: "The new light is ready!", p: "Everyone is waiting for you at the lighthouse.", b: [["Light it", "grad", ""]] };
  const i = L.next, s = L.stops[i], n = L.stops[i + 1], first = !L.stops.some(s => s.any), others = L.stops.every((x, k) => k === i || x.done);
  const why = others ? "relight the lighthouse" : n && !n.open ? `clear the fog from ${n.the}` : n ? `finish ${s.part}` : "get the new light delivered";
  return { h: (first ? "Start here: " : "Next stop: ") + s.name, p: `${first ? "The lighthouse is dark. " : ""}Finish ${s.left} ${s.n0 ? "more " : ""}${s.left === 1 ? "stage" : "stages"} with ${s.who} to ${why}.`, art: PLACES[i].art, b: [["Play", "play", ""]] };
}
function show() { if (L.all && !L.grad && !still.matches) Scenes.warm();
  L.stops.forEach(s => s.n0 = s.any); const w = words(L);
  $("next").className = "todo" + (w.b.length > 1 ? " two" : "");
  $("next").innerHTML = (w.art ? `<div class="who"><img alt="" src="${picUrl(w.art)}"></div>` : "") + `<div><h2>${w.h}</h2><p>${w.p}</p></div>` + w.b.map(b => `<button type="button" class="go ${b[2]}" data-go="${b[1]}">${b[0]}</button>`).join("");
  $("ring").innerHTML = lampRing(L.stops.map(s => ({ col: s.col, k: s.n / Path.NEED })), STAR + `<text x="50" y="76">${L.stars}</text>`);
  const d = L.stops.filter(s => s.done).length; $("ring").setAttribute("aria-label", `Your backpack. ${d} of 5 stops finished, ${L.stars} ${L.stars === 1 ? "star" : "stars"}`);
}
let tipT = 0; function tip(t) { $("tip").textContent = t; $("tip").hidden = !t; clearTimeout(tipT); if (t) tipT = setTimeout(() => $("tip").hidden = true, 6000); }

/* the next stage of the next stop, straight away */
function play() { const s = L.stops[L.next]; let k = 0; while (s.z[k]) k++; go(`${s.id}-level-${k + 1}`); }
function go(h) { tip(""); if (location.hash !== "#" + h) location.hash = h; else route(); }
function onPick(i) { if (i === 9) return story("grad"); const p = PLACES[i]; if (Path.open(p.id, L)) go(p.id); else shutTip(p.id); }
function shutTip(id) { tip(Path.why(id, L)); }
document.addEventListener("click", e => { const b = e.target.closest("[data-go],[data-place]"); if (!b) return; const t = b.dataset.go || b.dataset.place; if (t === "play") play(); else if (t === "grad") story("grad"); else go(t); });

/* ---------- a building in the frame ---------- */
const STOP_IDS = Path.STOPS.map(s => s.id); let last = null, headT = 0;
function route() {
  const m = /^#(.+?)(?:-(level-\d+))?$/.exec(location.hash) || [], p = PLACES.find(p => p.id === m[1]);
  if (p && !busy) {
    L = Path.look();
    if (!Path.open(p.id, L)) { history.replaceState(null, "", location.pathname + location.search); close(); shutTip(p.id); return; }
    const src = p.src + (m[2] ? "#" + m[2] : ""), stop = STOP_IDS.includes(p.id) || p.id === "schoolhouse", name = p.n || Path.STOPS.find(s => s.id === p.id).n;
    /* the five stops and the Schoolhouse have their own bar with a way back; the frame's bar only shows if theirs never arrives */
    clearTimeout(headT); $("modH").hidden = stop; if (stop) headT = setTimeout(() => $("modH").hidden = false, 6000);
    $("modT").textContent = name; $("frame").title = name; document.title = name + " · Brainwave Bay";
    if (!$("frame").src.endsWith(src)) { const f = $("frame").cloneNode(); f.src = src; $("frame").replaceWith(f); }
    last = document.activeElement; $("mod").hidden = false; document.body.style.overflow = "hidden"; $("frame").focus(); if (bay) bay.pause(true);
  } else close();
}
function close(lit) {
  clearTimeout(headT); const was = !$("mod").hidden; $("mod").hidden = true; document.body.style.overflow = ""; $("frame").removeAttribute("src"); document.title = "Brainwave Bay"; if (bay) bay.pause(false);
  if (was && last && last.isConnected) last.focus({ preventScroll: true });
  if (busy) return; const d = Path.due(Path.look());
  story(d === "grad" && lit !== true ? null : d); /* the ceremony waits for the user to ask for it */
}
const home = lit => { history.replaceState(null, "", location.pathname + location.search); close(lit); };
$("back").onclick = () => home();
addEventListener("message", e => { const d = e.data; if (!d || typeof d !== "object" || e.source !== $("frame").contentWindow) return; if (d.bay === "here") clearTimeout(headT); if (d.bay === "home" || d.bay === "opened") home(d.bay === "opened"); });

/* ---------- story moments: play the scene, then let the map catch up in front of the user ---------- */
async function story(what) {
  if (busy) return;
  if (!what) { L = Path.look(); show(); if (bay) bay.setState(state(L)); return; }
  busy = true; tip(""); if (bay) bay.pause(true); const again = what === "grad" ? L.grad : what === "intro" && !!L.seen.intro;
  let next = null; try { next = await Scenes.play(what, { name: nameNow(), look: Path.look(), still: still.matches, again }); } catch (e) { console.error(e); }
  if (!again) Path.mark(what); if (bay) bay.pause(false); busy = false; L = Path.look(); show(); if (bay) bay.setState(state(L));
  const b = $("next").querySelector(".go"); if (b) b.focus({ preventScroll: true }); scrollTo({ top: 0 });
  if (next) go(next);
}

/* ---------- backpack ---------- */
function pack() {
  const stop = (s, i) => { const all = Object.keys(s.z).length; return row(PLACES[i], s.name, !s.open ? "Still in the fog" : s.done ? `${all} of 18 stages, ${s.stars} stars` : `${s.n} of 12 stages, ${s.stars} ${s.stars === 1 ? "star" : "stars"}`, s.z, s.col, s.open); };
  const prize = (p, k) => { const q = PLACES.find(q => q.id === p.id), o = Path.read(p.key) || {}, z = o.stars && typeof o.stars === "object" ? o.stars : {}, n = Object.values(z).filter(v => +v >= 1).length; return p.open ? row(q, q.n, `${n} ${k ? (n === 1 ? "job" : "jobs") : (n === 1 ? "mission stage" : "mission stages")}, ${p.stars} stars`, z, q.col, true) : ""; };
  $("rows").innerHTML = L.stops.map(stop).join("") + L.prizes.map(prize).join(""); $("nm").value = nameNow();
}
function row(p, name, line, z, col, open) {
  const won = w => Array.from({ length: p.per }, (_, k) => z[w * p.per + k]).every(v => +v >= 1);
  return `<div class="row${open ? "" : " shut"}"><img alt="" src="${picUrl(p.art)}"><div>${esc(name)}<small data-t="${esc(line)}">${esc(line)}</small></div><div class="badges" style="--c:${col}">${p.badges.map((b, w) => `<button type="button" class="${won(w) ? "on" : ""}" data-b="${esc(b)}" aria-label="${esc(b)} badge, ${won(w) ? "won" : "not won yet"}"><i></i></button>`).join("")}</div></div>`;
}
$("rows").onclick = e => { const b = e.target.closest("[data-b]"); if (!b) return; const s = b.closest(".row").querySelector("small"), t = b.dataset.b + (b.classList.contains("on") ? ": you won this badge" : ": not won yet"); s.textContent = s.textContent === t ? s.dataset.t : t; };
$("ring").onclick = () => { L = Path.look(); pack(); $("pack").showModal(); };
$("tour").onclick = () => { $("pack").close(); story("intro"); };
$("shut").onclick = () => $("pack").close();
for (const d of ["pack", "rst"]) $(d).addEventListener("click", e => { if (e.target === $(d)) $(d).close(); });
$("nm").oninput = () => { const o = Path.read("robotAcademy2") || {}; o.name = $("nm").value.trim().slice(0, 20); if (!o.stars) { const old = Path.read("robotAcademy"); if (old) { o.stars = {}; for (const k in old) if (+old[k] >= 1) o.stars[k] = Math.min(2, +old[k]); } } try { localStorage.setItem("robotAcademy2", JSON.stringify(o)); } catch (e) {} };

/* ---------- clear progress: wipes every save, keeps each page's sound setting and (unless ticked) the name ---------- */
const KEYS = [...Path.STOPS.map(s => s.key), "robotAcademy", ...PLACES.filter(p => p.key).map(p => p.key), Path.KEY];
$("rstOpen").onclick = () => { $("rstName").checked = false; $("pack").close(); $("rst").showModal(); $("rstNo").focus(); };
$("rstNo").onclick = () => $("rst").close();
$("rstYes").onclick = () => {
  const keepName = !$("rstName").checked;
  for (const k of KEYS) try {
    const o = Path.read(k), keep = {}; if (o && o.mute) keep.mute = true; if (k === "robotAcademy2" && keepName && o && o.name) keep.name = o.name;
    if (Object.keys(keep).length) localStorage.setItem(k, JSON.stringify(keep)); else localStorage.removeItem(k);
  } catch (e) {}
  $("rst").close(); L = Path.look(); show(); if (bay) bay.setState(state(L), true); story("intro");
};

/* ---------- start ---------- */
small.addEventListener("change", build); still.addEventListener("change", () => bay && bay.setCalm(still.matches));
addEventListener("hashchange", route);
addEventListener("storage", e => { if (KEYS.includes(e.key) && !busy && $("mod").hidden) { L = Path.look(); show(); bay.setState(state(L)); } });
/* a page left open while the story moved on shows the map as it was before the scene, so the change can be seen */
{ const d = Path.due(L); if (d && /^part/.test(d)) { const i = +d[4]; L = { ...L, stops: L.stops.map((s, k) => k === i ? { ...s, done: false } : k === i + 1 && !s.any ? { ...s, open: false } : s) }; } }
show(); build(); route();
}
