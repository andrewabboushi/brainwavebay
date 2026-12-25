/* The Launch Pad's six missions: which are open. Three are open from the start; finishing all three opens the other three.
   Worked out from the save alone (expeditions1), so a mission with stars in it never closes again.
   Used by the Launch Pad (expeditions/index.html), the missions themselves and the tests. */
"use strict";
const Missions = (() => {
  /* base: where a mission's five chapters sit in the saved stars. The numbers are older than this order, so they do not follow it. */
  const LIST = [
    { id: "rain", n: "Rainforest Research Station", base: 15, first: true },
    { id: "deep", n: "Deep Sea Dive", base: 25, first: true },
    { id: "mars", n: "Mission to Mars", base: 0, first: true },
    { id: "volcano", n: "Volcano Island Rescue", base: 5 },
    { id: "storm", n: "Storm Chasers", base: 10 },
    { id: "space", n: "Space Station Repair", base: 20 }
  ];
  const isO = v => !!v && typeof v === "object" && !Array.isArray(v);
  const star = (o, k) => { const n = Math.round(+(isO(o) && isO(o.stars) ? o.stars[k] : 0) || 0); return Math.max(0, Math.min(3, n)); };
  function look(save) {
    const L = LIST.map(m => { const st = [0, 1, 2, 3, 4].map(c => star(save, m.base + c)), rec = isO(save) && isO(save.m) && isO(save.m[m.id]) ? save.m[m.id] : {}, s = isO(rec.s) ? Object.values(rec.s).filter(r => isO(r) && r.d).length : 0;
      return { ...m, st, stars: st.reduce((a, b) => a + b, 0), done: st.every(n => n > 0), chapters: st.filter(n => n > 0).length, begun: s > 0 || st.some(n => n > 0), gold: !!rec.gold }; });
    const all = L.filter(m => m.first).every(m => m.done);
    L.forEach(m => m.open = !!m.first || all || m.begun);
    return { list: L, all, left: L.filter(m => m.first && !m.done), stars: L.reduce((a, m) => a + m.stars, 0) };
  }
  return { LIST, look, read() { try { return JSON.parse(localStorage.getItem("expeditions1") || "null"); } catch (e) { return null; } } };
})();
if (typeof module !== "undefined") module.exports = Missions;
