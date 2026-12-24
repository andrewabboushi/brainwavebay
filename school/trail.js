/* The way through the Schoolhouse: which lesson comes next. Nothing here is ever locked, it only decides what the chalkboard offers.
   First day (each teacher's first lesson, then the whole crew) > pick a question > that teacher's trail > a crew lesson > the next question.
   Works on the Schoolhouse save: seen = {lesson: {t, d}}, trail = the subject being followed, last = the lesson last opened. No drawing here, so node can test it. */
"use strict";
const Trail = (() => {
  const DAY = ["science-jiggling", "maths-area", "engineering-triangles", "tech-instructions", "robotics-toaster", "ai-rules", "crew-lighthouse"];
  const ORDER = ["science", "maths", "engineering", "technology", "robotics", "ai"];
  /* the question each first lesson ends on, short enough for a card. The second lesson of the trail opens with its answer */
  const ASK = { science: "If everything is jiggling, why doesn't your chair fall apart?", maths: "Why is 19 × 21 exactly one less than 20 × 20?", engineering: "How many extra bars stop a six‑sided frame wobbling?",
    technology: "Can you write shoelace steps nobody can misread?", robotics: "Is a self‑opening door a robot?", ai: "Who first thought of teaching machines by example?" };
  /* crew lessons: how many finished trails bring each one up */
  const CREW = [{ id: "crew-lighthouse", when: "After your first day" }, { id: "crew-climate", trails: 1, when: "After your first trail" }, { id: "crew-mars", trails: 2, when: "After your second trail" }];
  /* lessons that lean on one from another trail */
  const LEANS = { "science-light-beam": "maths-pythagoras", "engineering-rocket-equation": "maths-rice", "engineering-engines": "science-entropy", "tech-quantum": "science-quantum", "robotics-vision": "tech-learning" };

  function make(ALL) {
    const by = id => ALL.find(l => l.id === id), day = DAY.filter(by), subs = ORDER.filter(s => ALL.some(l => l.subject === s));
    const trail = s => ALL.filter(l => l.subject === s), done = (S, id) => !!(S.seen[id] && S.seen[id].d);
    const left = (S, s) => trail(s).filter(l => !done(S, l.id)), count = (S, s) => trail(s).length - left(S, s).length;
    const finished = S => subs.filter(s => !left(S, s).length), dayLeft = S => day.filter(id => !done(S, id));
    const crewDue = S => CREW.find(c => c.trails && by(c.id) && !done(S, c.id) && finished(S).length >= c.trails);

    /* what the board shows: day, ask, trail, crew or end */
    function plan(S) {
      if (S.trail && subs.includes(S.trail) && left(S, S.trail).length) { const T = trail(S.trail), l = left(S, S.trail)[0]; return { k: "trail", id: l.id, sub: S.trail, n: T.indexOf(l), of: T.length }; }
      const d = dayLeft(S); if (d.length) return { k: "day", id: d[0], n: day.length - d.length, of: day.length };
      const c = crewDue(S); if (c) return { k: "crew", id: c.id };
      const open = subs.filter(s => left(S, s).length);
      return open.length ? { k: "ask", cards: open.map(s => { const l = left(S, s)[0], first = trail(s).indexOf(l) === 1; return { sub: s, id: l.id, q: first && ASK[s] || l.q || l.n }; }) } : { k: "end" };
    }
    /* a lesson left half way that is not what the board would offer anyway */
    function half(S) { const v = S.last && by(S.last) && S.seen[S.last]; return v && !v.d && v.t > 5 && plan(S).id !== S.last ? { k: "half", id: S.last } : null; }
    /* after a lesson: guided = it was the one the board offered. Otherwise carry on in the same subject, which opens with the answer to the question just asked */
    function after(S, id, guided) {
      const l = by(id);
      if (guided) { const p = plan(S); if (p.k === "ask") return { k: "ask" }; if (p.k === "end") return { k: "end" }; if (p.id !== id) return { k: p.k, id: p.id }; }
      const T = l.subject === "crew" ? [] : trail(l.subject), n = T[T.indexOf(l) + 1]; return n ? { k: "on", id: n.id } : { k: "class" };
    }
    const lean = (S, id) => LEANS[id] && by(LEANS[id]) && !done(S, LEANS[id]) ? LEANS[id] : null;
    return { day, subs, trail, done, left, count, finished, dayLeft, crewDue, plan, half, after, lean, by };
  }
  return { DAY, ORDER, ASK, CREW, LEANS, make };
})();
if (typeof module !== "undefined") module.exports = Trail;
