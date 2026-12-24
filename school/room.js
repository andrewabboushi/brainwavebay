/* The classroom picture: a painted 3D room with the chalkboard, the six teachers, the picture frames and the window as separate layers.
   Pictures and measurements come from school/pics.js, school/room.webp and room-p.webp (made by xkit/school_room.py).
   Room.show(state) draws it; app.js decides what the board says and listens for the clicks. */
"use strict";
const Room = (() => {
  const COL = { science: "#7b5cff", maths: "#ff6464", engineering: "#ff9f1c", technology: "#45c4ee", robotics: "#ffc93c", ai: "#8fd14f", crew: "#ffffff" };
  const el = document.getElementById("scene"), P = RoomPics, still = matchMedia("(prefers-reduced-motion: reduce)");
  const box = b => `left:${b[0]}%;top:${b[1]}%;width:${b[2] - b[0]}%;height:${b[3] - b[1]}%`;
  let st = null, tall = null, figs = {}, timer = 0;

  /* the picture is bigger than the part that has to be seen, so any window shape is filled with room */
  function fit() {
    if (!st || !el.offsetParent) return;
    const W = el.clientWidth, H = innerHeight - el.getBoundingClientRect().top - scrollY, t = W / H < 1; if (t !== tall) { tall = t; draw(); }
    const G = tall ? P.tall : P.wide, [fw, fh] = G.full, s = G.safe, sw = (s[2] - s[0]) / 100 * fw, sh = (s[3] - s[1]) / 100 * fh;
    let u = Math.min(W / sw, H / sh); u = tall ? Math.max(u, W / (W < 350 ? 5.65 : 6.1)) : Math.max(u, Math.min(57, W / 10.6)); u = Math.max(u, W / fw, H / fh);
    const need = Math.max(H, Math.min(sh * u, W / fw >= u ? H : 1e9)), pic = el.firstElementChild, cy = (s[1] + s[3]) / 200 * fh * u;
    let y = need / 2 - cy; y = Math.min(0, Math.max(need - fh * u, y)); if (sh * u > need + 1) y = need - s[3] / 100 * fh * u; /* very wide: lose a little wall, never the names */
    el.style.height = need + "px"; pic.style.cssText = `width:${fw * u}px;height:${fh * u}px;left:${W / 2 - fw * u / 2}px;top:${y}px`;
    const k = u / (tall ? 390 / 5.6 : 1440 / 15.2); pic.style.setProperty("--k", k.toFixed(4)); pic.classList.toggle("tiny", !tall && k < .72); pic.classList.toggle("slim", tall && W < 350); snug();
  }
  function draw() {
    const G = tall ? P.tall : P.wide, [fw, fh] = G.full, f = P.fig;
    el.innerHTML = `<div class="pic ${tall ? "tall" : "wide"}">${G.pane ? `<img class="pane" alt="" style="${box(G.pane)}">` : ""}<img class="bg" alt="" src="room${tall ? "-p" : ""}.webp">
      <div class="frames"></div><div class="teachers">${Object.keys(f).sort((a, b) => G.feet[a][1] - G.feet[b][1]).map(w => { const p = G.feet[w], q = f[w], k = p[2] / P.wide.feet[w][2], wd = q.w * k / fw * 100, hd = q.h * k / fh * 100;
        return `<button type="button" class="tch" data-w="${w}" style="left:${p[0] - q.ax * wd}%;top:${p[1] - q.ay * hd}%;width:${wd}%;height:${hd}%;--ox:${q.ax * 100}%;--oy:${q.ay * 100}%"><span class="b"><img alt="" src="${q.open}"><img alt="" class="lid" src="${q.shut}"></span></button>`; }).join("")}</div>
      <div class="names"></div><div class="board" style="${box(G.board)}"></div></div>`;
    figs = {}; el.querySelectorAll(".tch").forEach(b => figs[b.dataset.w] = b); fill();
  }
  function fill() {
    const G = tall ? P.tall : P.wide, q = c => el.querySelector(c); q(".board").innerHTML = st.html;
    if (q(".pane")) q(".pane").src = st.lit ? P.lit : P.off;
    for (const n of st.names) { const b = figs[n.who]; if (!b) continue; b.dataset.sub = n.sub; b.setAttribute("aria-label", `${n.n}'s trail${n.c ? `, ${n.c} watched` : ""}`); b.setAttribute("aria-pressed", st.on === n.who); }
    q(".names").innerHTML = tall ? "" : st.names.map(n => `<span class="nm${st.on === n.who ? " on" : ""}" style="left:${G.feet[n.who][0]}%" aria-hidden="true">${n.n}${n.c ? `<s>${n.c}</s>` : ""}</span>`).join("");
    q(".frames").innerHTML = (G.frames || []).map((f, i) => { const c = st.frames[i]; return c ? `<button type="button" class="fr${c.done ? " done" : ""}${c.due ? " due" : ""}" data-crew="${c.id}" style="${box(f)}" aria-label="${c.done || c.due ? "" : c.when + ": "}crew lesson, ${c.n}${c.done ? ", watched" : ""}">${c.done || c.due ? `<img alt="" src="covers/${c.id}.jpg">` : c.when}</button>` : ""; }).join("");
  }
  /* a long title on an upright phone: the lesson picture gives way */
  function snug() { const t = tall && el.querySelector(".tr"), c = t && t.querySelector(".cv"); if (!c) return; c.style.width = ""; for (let w = 52; w >= 20 && t.scrollHeight > t.clientHeight; w -= 4) c.style.width = w + "%"; }
  function show(s) { st = s; if (tall === null || !el.firstElementChild) { tall = null; fit(); } else { fill(); fit(); } blink(); }
  /* a little life: one teacher at a time blinks */
  function blink() { clearTimeout(timer); if (still.matches) return; timer = setTimeout(() => { if (el.offsetParent && !document.hidden) { const k = Object.keys(figs), b = figs[k[Math.random() * k.length | 0]]; if (b) { b.classList.add("bl"); setTimeout(() => b.classList.remove("bl"), 150); } } blink(); }, 900 + Math.random() * 1800); }
  function hop(w, d = 0) { const b = figs[w] && figs[w].querySelector(".b"); if (b && !still.matches) b.animate([{ translate: "0 0" }, { translate: "0 -9%", offset: .4 }, { translate: "0 0", offset: .75 }, { translate: "0 -2.5%", offset: .88 }, { translate: "0 0" }], { duration: 560, delay: d, easing: "ease-out" }); }
  /* the send-off, once, after the last lesson */
  function cheer() {
    if (still.matches) return; Object.keys(P.fig).forEach((w, i) => { hop(w, 300 + i * 130); hop(w, 1500 + i * 130); });
    const c = Object.values(COL), d = document.createElement("div"); d.className = "conf"; d.setAttribute("aria-hidden", "true"); el.firstElementChild.append(d);
    for (let i = 0; i < 90; i++) { const p = document.createElement("i"), x = 12 + Math.random() * 76; p.style.cssText = `left:${x}%;background:${c[i % c.length]}`; d.append(p); p.animate([{ transform: "translateY(-40px) rotate(0)" }, { transform: `translate(${Math.random() * 120 - 60}px,${el.clientHeight + 200}px) rotate(${Math.random() * 1400 - 700}deg)` }], { duration: 2600 + Math.random() * 1900, delay: Math.random() * 900, fill: "both", easing: "cubic-bezier(.3,.2,.7,1)" }); }
    setTimeout(() => d.remove(), 5600);
  }
  addEventListener("resize", fit);
  return { COL, show, hop, cheer, fit, face: w => P.fig[w] ? P.fig[w].face : "" };
})();
