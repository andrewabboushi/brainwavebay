/* Story scenes for the Bay: Scenes.play(kind, {name, still, again}) -> the place to go to next, or null.
   kind: "intro" | "part0".."part3" | "grad". The user sets the pace with one button; Skip always ends the scene.
   "intro" is the opening: a flight over the Bay that stops at the Schoolhouse and Maker's Place, then the light goes out. It ends on the map.
   Picture positions are in the picture's own 1600 x 900 units. */
"use strict";
const Scenes = (() => {
  const el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.append(e); return e; };
  const load2 = u => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(i); i.src = u; });
  const load = n => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(i); i.src = picUrl(n); setTimeout(() => r(i), 8000); });
  const NEXT = [
    { got: "Fizz made the lamp!", part: "lamp", by: "fizz", from: "s-dome", at: "s-yard", who: "gizmo", hi: "Hi, I'm Gizmo. I build the motor and gears that turn the lamp.", go: "engineering", n: "Build Yard", the: "the Build Yard" },
    { got: "Gizmo built the motor and gears!", part: "gearA", by: "gizmo", from: "s-yard", at: "s-peaks", who: "numi", hi: "Hello, I'm Numi. I work out the timing, so sailors know which light is ours.", go: "math", n: "Number Peaks", the: "Number Peaks" },
    { got: "Numi worked out the timing!", part: "timer", by: "numi", from: "s-peaks", at: "s-tower", who: "pixel", hi: "Beep! I'm Pixel. I write the signal the light will flash.", go: "tech", n: "Tech Tower", the: "Tech Tower" },
    { got: "Pixel wrote the signal!", part: "signal", by: "pixel", from: "s-tower", at: "s-robot", who: "bolt", hi: "I'm Bolt. Train me well, and I'll carry every part to the lighthouse.", go: "robot-lab", n: "Robot Lab", the: "the Robot Lab" }];
  const FILM = ["bridge", "door", "build", "idle", "on", "pad", "garage"];
  const NEED = { intro: ["o-sky", "o-start", "fizz", "gizmo", "numi", "pixel", "bolt"], grad: ["s-night0", "s-night1", "rev", "lever", "bridge-end"] };
  const LAMP = [800, 327];
  /* the opening's film, path/film/open.mp4: five legs of one flight, then three clips recorded in the real workshops. Seconds, [from, to]. */
  const LEGS = [[0, 4.79], [4.84, 11.12], [11.17, 14.45], [14.5, 18.58], [18.63, 23.58]], CLIPS = [[23.63, 27.08], [27.13, 30.58], [30.63, 34.58]];
  /* the road and its five stops as they lie in the picture s-plan */
  const ROAD = "M387 364L376 375L375 389L383 404L387 424L384 446L381 469L384 492L401 512L427 529L460 539L500 544L532 557L556 579L584 602L623 612L669 621L721 640L771 652L822 657L873 654L915 635L956 622L999 612L1044 600L1078 578L1111 557L1154 543L1189 523L1213 500L1225 476L1236 422L1238 399L1238 377L1233 360L1226 347", STOP = [[387, 366], [452, 537], [822, 657], [1148, 545], [1227, 350]], OPEN = [[219, 600], [1368, 592]];
  /* real questions from the lessons, each asked by its teacher */
  const ASKS = [["fizz", "Which lands first, a hammer or a feather?"], ["gizmo", "Why are cranes and bridges full of triangles?"], ["bolt", "How does Bolt see a wall in the dark?"], ["numi", "What do a coin and a planet have in common?"], ["pixel", "How high can you count on ten fingers?"], ["quill", "How does a machine know what a tiny word means?"]];

  /* the scenes' own pictures come in two scripts, each fetched the first time it is needed: pics-open.js for the opening, and pics-scenes.js for the rest */
  const got = {}, script = src => got[src] = got[src] || new Promise(r => { const e = document.createElement("script"); e.src = src; e.onload = () => r(true); e.onerror = () => { got[src] = null; r(false); }; document.head.append(e); });
  const pack = kind => Promise.all([script("path/pics-open.js"), kind === "intro" ? 0 : script("path/pics-scenes.js")]);
  async function play(kind, o) {
    const still = !!o.still, m = /^part(\d)$/.exec(kind), N = m && NEXT[+m[1]];
    const back = document.activeElement, others = [...document.body.children].filter(e => !e.inert && e.tagName !== "SCRIPT");
    const box = el("div", "sc"); box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", kind === "grad" ? "The graduation ceremony" : kind === "intro" ? "Welcome to Brainwave Bay" : "The story of the Bay");
    const pic = el("div", "sc-pic", box), camEl = el("div", "sc-cam", pic), fog = el("div", "sc-fog", pic), front = el("div", "sc-front", pic), top = el("div", "sc-top", pic), say = el("div", "sc-say", box), p = el("p", "", say), acts = el("div", "sc-acts", say);
    p.setAttribute("aria-live", "polite"); say.style.zIndex = 2; const FG = Fog(fog, { still });
    document.body.append(box); others.forEach(e => e.inert = true); box.tabIndex = -1; box.focus({ preventScroll: true }); /* so that Escape works before and between the buttons */

    /* sound effects only, no voice. The choice is remembered with the story. */
    const S = Path.read(Path.KEY) || {}; let mute = !!S.mute, ac = null, onMute = null; const AC = () => ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const tone = (f, t = 0, d = .5, v = .12, type = "sine", to) => { if (mute) return; try { AC(); if (ac.state === "suspended" && !loud.busy) ac.resume().catch(() => {}); const a = ac.currentTime + t, g = ac.createGain(), w = ac.createOscillator(); w.type = type; w.frequency.setValueAtTime(f, a); if (to) w.frequency.exponentialRampToValueAtTime(to, a + d); g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(v, a + .02); g.gain.exponentialRampToValueAtTime(.0001, a + d); w.connect(g).connect(ac.destination); w.start(a); w.stop(a + d + .05); } catch (e) {} };
    const snd = { pop: () => { tone(520, 0, .18); tone(780, .07, .25); }, off: () => tone(330, 0, 1.1, .12, "triangle", 70), clunk: () => { tone(120, 0, .25, .25, "triangle", 60); tone(900, .02, .06, .05, "square"); }, win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .7, .1)), big: () => { [262, 392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .14, 1.8, .08)); [131, 196].forEach(f => tone(f, 0, 2.6, .1, "triangle")); }, rumble: () => tone(70, 0, 1.6, .2, "triangle", 48), horn: () => { tone(440, 0, .2, .07, "square"); tone(440, .28, .35, .07, "square"); } };
    let onBack = null, away = 0, left = 0; const seen = () => { if (document.hidden) left = performance.now(); else if (left) { away += performance.now() - left; left = 0; } }; document.addEventListener("visibilitychange", seen); /* time spent out of sight */
    const ear = LoudPage(AC, () => !mute, () => { if (onBack) onBack(); });
    const sb = el("button", "", top); const sbDraw = () => { sb.setAttribute("aria-label", mute ? "Sound is off. Turn it on" : "Sound is on. Turn it off"); sb.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500z" fill="currentColor"/>${mute ? `<path d="M16 9.500l5 5M21 9.500l-5 5"/>` : `<path d="M15.500 9a4.500 4.500 0 0 1 0 6M18.300 6.500a8 8 0 0 1 0 11"/>`}</svg>`; }; sbDraw(); sb.type = "button";
    sb.onclick = () => { mute = !mute; const s = Path.read(Path.KEY) || {}; s.mute = mute; try { localStorage.setItem(Path.KEY, JSON.stringify(s)); } catch (e) {} sbDraw(); if (onMute) onMute(); if (!mute) snd.pop(); };
    const sk = el("button", "", top); sk.type = "button"; sk.textContent = o.again ? "Close" : "Skip";

    /* everything waits on alive(): a skipped scene stops at the next step */
    let over = false, stop; const ended = new Promise((_, no) => stop = no); ended.catch(() => {}); const END = {};
    const until = pr => { const q = Promise.race([pr, ended]); q.catch(() => {}); return q; }, wait = ms => until(new Promise(r => setTimeout(r, still ? Math.min(ms, 30) : ms)));
    sk.onclick = () => stop(END); const key = e => { if (e.key === "Escape") { e.preventDefault(); stop(END); } }; box.addEventListener("keydown", key);
    /* keep Tab inside the scene */
    box.addEventListener("keydown", e => { if (e.key !== "Tab") return; const f = [...box.querySelectorAll("button,a[href]")].filter(b => b.offsetParent && !b.disabled), a = document.activeElement; if (e.shiftKey ? a === f[0] : a === f[f.length - 1]) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } });

    /* camera: centre x, y and zoom (1 = the picture just fills the frame) */
    let C = [800, 450, 1], camA = null; const at = c => { const w = pic.clientWidth, h = pic.clientHeight, k = at.k = Math.max(w / 1600, h / 900) * c[2], cl = (v, a) => Math.min(0, Math.max(a, v)); return `translate(${cl(w / 2 - c[0] * k, w - 1600 * k)}px,${cl(h / 2 - c[1] * k, h - 900 * k)}px) scale(${k})`; };
    const cam = (x, y, z, ms = 0, easing = "cubic-bezier(.4,0,.3,1)") => { const a = at(C); C = [x, y, z]; if (camA) { camA.cancel(); camA = null; } camEl.style.transform = at(C); if (ms && !still) camA = camEl.animate([{ transform: a }, { transform: at(C) }], { duration: ms, easing }); };
    const ro = new ResizeObserver(() => { if (camA) { camA.cancel(); camA = null; } camEl.style.transform = at(C); }); ro.observe(pic);
    const bg = (n, ms = 0) => { const i = el("img", "bg", null); i.alt = ""; i.src = picUrl(n); i.style.setProperty("--d", ms + "ms"); const old = [...camEl.querySelectorAll(".bg")]; if (old.length) old[old.length - 1].after(i); else camEl.prepend(i); if (ms) { i.style.opacity = 0; i.offsetWidth; i.style.opacity = 1; } setTimeout(() => old.forEach(e => e.remove()), ms + 60); return i; };
    const clear = () => { camEl.querySelectorAll(":scope>:not(.bg)").forEach(e => e.remove()); front.replaceChildren(); };
    const FEET = { gizmo: 3.3, numi: 2.7, pixel: 3.1, bolt: 4.7, rev: 2 }; /* empty space under the feet in each picture, in % of its height, so that everyone stands right on the banner */
    const who = (n, x, small, from) => {
      const i = el("img", "who" + (small ? " small" : "")); i.alt = ""; i.src = picUrl(n); i.style.left = x + "%"; i.style.setProperty("--feet", (FEET[n] || 0) + "%"); front.append(i); if (still) return i;
      const go = from !== undefined, d = go ? 1000 : 520, late = go ? 0 : x * 5, K = [];
      if (go) for (let q = 0; q <= 24; q++) { const t = q / 24, h = t * 3 % 1, up = t === 1 ? 0 : 4 * h * (1 - h), s = up < .25 ? .90 + .4 * up : 1.03; K.push({ left: from + (x - from) * (1 - (1 - t) ** 1.6) + "%", translate: `0 ${-up * (13 - 6 * t)}%`, scale: `${(1 / Math.sqrt(s)).toFixed(3)} ${s.toFixed(3)}`, offset: t }); }
      else K.push({ translate: "0 105%", scale: ".94 1.08" }, { translate: "0 -7%", scale: ".97 1.05", offset: .55 }, { translate: "0 0", scale: "1.06 .92", offset: .8 }, { translate: "0 0", scale: "1 1" });
      i.animate(K, { duration: d, delay: late, fill: "backwards", easing: go ? "linear" : "ease-out" });
      const T = 2400 + x * 9; i.animate([{ scale: "1 1", rotate: "0deg" }, { scale: ".985 1.022", rotate: "-1.1deg", offset: .3 }, { scale: "1 1", rotate: "0deg", offset: .5 }, { scale: ".985 1.022", rotate: "1.1deg", offset: .8 }, { scale: "1 1", rotate: "0deg" }], { duration: T, delay: d + late, iterations: Infinity, easing: "ease-in-out" });
      const b = new Image(); b.src = picUrl(n + "-b"); const wink = () => { if (over || !i.isConnected) return; if (b.complete && b.naturalWidth) { i.src = b.src; setTimeout(() => i.src = picUrl(n), 130); } setTimeout(wink, 2200 + Math.random() * 2600); }; setTimeout(wink, 900 + Math.random() * 1800); return i;
    };
    /* a little burst of light around a point, in % of the frame */
    const spark = (x, y, n = 12) => { if (still) return; for (let k = 0; k < n; k++) { const s = el("i", "sc-spark", front), a = k / n * 6.283, d = 60 + Math.random() * 60; s.style.left = x + "%"; s.style.top = y + "%"; s.animate([{ translate: `${Math.cos(a) * 20}px ${Math.sin(a) * 20}px`, scale: 1 }, { translate: `${Math.cos(a) * d}px ${Math.sin(a) * d + 18}px`, scale: 0 }], { duration: 620 + Math.random() * 260, easing: "cubic-bezier(.1,.7,.3,1)", fill: "forwards" }).onfinish = () => s.remove(); } };
    /* a filmed shot; resolves with a promise for its end. Without video (or with reduced motion) its last picture is shown */
    const cut = async (n, { loop, fade = 260 } = {}) => {
      const v = still ? null : clips[n]; if (!v) { bg(n + "-end", still ? 0 : fade); return { end: wait(1600), v: null }; }
      v.loop = !!loop; v.className = "bg"; const old = [...camEl.querySelectorAll(".bg")]; v.style.setProperty("--d", fade + "ms"); v.style.opacity = 0; if (old.length) old[old.length - 1].after(v); else camEl.prepend(v); let ok = true; try { v.currentTime = 0; await Promise.race([v.play(), new Promise((_, no) => setTimeout(no, 3000))]); } catch (e) { ok = false; }
      if (!ok) { v.remove(); bg(n + "-end", fade); return { end: wait(1600), v: null }; }
      v.offsetWidth; v.style.opacity = 1; setTimeout(() => old.forEach(e => { if (e.pause) e.pause(); e.remove(); }), fade + 60);
      return { end: until(new Promise(r => { v.onended = r; setTimeout(r, (v.duration || 5) * 1000 + 1500); })), v };
    };
    const film = (n, src) => new Promise(r => { const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.preload = "auto"; v.oncanplaythrough = () => { clips[n] = v; r(); }; v.onerror = () => r(); v.src = src || "path/film/" + n + ".mp4"; v.load(); setTimeout(r, 9000); }), clips = {};
    const held = (n, x, y, x0) => { const i = el("img", "held"); i.alt = ""; i.src = picUrl(n); i.style.cssText = `left:${x}%;top:${y}%`; front.append(i); if (still) return i; i.animate([{ left: x0 + "%", top: "62%", scale: .15, rotate: "-50deg", opacity: 0 }, { left: (x0 + x) / 2 + "%", top: y - 16 + "%", scale: .8, rotate: "-12deg", opacity: 1, offset: .5 }, { left: x + "%", top: y + "%", scale: 1.12, rotate: "4deg", offset: .85 }, { left: x + "%", top: y + "%", scale: 1, rotate: "0deg" }], { duration: 850, easing: "ease-in-out" }).onfinish = () => { spark(x, y, 16); i.animate(/^gear/.test(n) ? [{ rotate: "0deg" }, { rotate: "360deg" }] : [{ translate: "0 0", rotate: "0deg" }, { translate: "0 -9px", rotate: "2deg" }, { translate: "0 0", rotate: "0deg" }, { translate: "0 -9px", rotate: "-2deg" }, { translate: "0 0", rotate: "0deg" }], { duration: 5200, iterations: Infinity, easing: /^gear/.test(n) ? "linear" : "ease-in-out" }); }; return i; };
    const fogIn = (on, now) => FG.to(on ? 1 : 0, now ? .001 : on ? 2 : 2.8);
    const glow = (x, y, r) => { const g = el("div", "sc-glow", camEl); g.style.cssText = `left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px`; return g; };
    /* the two beams of the lighthouse, turning */
    const beams = () => { const a = [0, 1].map(() => { const b = el("div", "sc-beam", camEl); b.style.left = LAMP[0] + "px"; b.style.top = LAMP[1] + "px"; return b; }), g = glow(...LAMP, 120), t0 = performance.now(); let k = 1;
      const f = t => { if (over || !a[0].isConnected) return; const q = still ? .6 : (t - t0) / 2600; a.forEach((b, i) => { const c = Math.cos(q + i * Math.PI), s = Math.sin(q + i * Math.PI); b.style.transform = `rotate(${s * 5}deg) scale(${c.toFixed(3)},${(1 + Math.max(0, s) * .5).toFixed(3)})`; b.style.opacity = k * (.35 + .65 * Math.abs(c)); }); if (!still) requestAnimationFrame(f); }; f(t0);
      return { k: v => { k = v; g.style.opacity = v; if (still) f(t0); } }; };

    const text = (t, small) => { p.innerHTML = ""; p.append(t); if (small) { const s = el("small", "", p); s.textContent = small; } };
    const ask = (...labels) => until(new Promise(r => { acts.replaceChildren(...labels.map(([t, v, alt]) => { const b = el("button", "go" + (alt ? " " + alt : "")); b.type = "button"; b.textContent = t; b.onclick = () => { snd.pop(); acts.replaceChildren(); box.focus({ preventScroll: true }); r(v); }; return b; })); acts.firstChild.focus({ preventScroll: true }); }));
    const next = (t = "Next") => ask([t, 1]);
    const crew = () => ["fizz", "numi", "bolt", "gizmo", "pixel"].map((n, i) => { const w = who(n, [12, 50, 88, 31, 69][i], true); w.classList.add("crew"); return w; });

    async function run() {
      await until(pack(kind));
      if (kind === "grad") { requestAnimationFrame(() => box.classList.add("on")); text("The new light is ready. Bolt is taking every part to the lighthouse."); }
      await until(Promise.race([Promise.all((N ? [N.from, N.at, N.part, N.by, N.who] : NEED[kind]).map(load).concat(kind === "grad" && !still ? FILM.slice(0, 3).map(film) : [])), new Promise(r => setTimeout(r, 9000))])); cam(800, 450, 1); requestAnimationFrame(() => box.classList.add("on")); if (kind === "grad" && !still) FILM.slice(3).forEach(film);
      if (kind === "intro") return await opening();
      if (N) {
        bg(N.from); cam(800, 450, 1.12); cam(800, 450, 1, 4000); who(N.by, 34, false, -20); text(N.got); await wait(1150); held(N.part, innerHeight > innerWidth ? 70 : 62, 40, 34); snd.win(); await next();
        fogIn(true); text(`Look, the fog is lifting from ${N.the}.`); await wait(2300); clear(); bg(N.at); cam(800, 450, 1.18); await wait(300); fogIn(false); cam(800, 450, 1, 3800); await wait(2200); who(N.who, 72, false, 120); snd.pop(); await wait(500);
        text(N.hi); return await ask(["Let's go", N.go], ["See the map", null, "plain"]);
      }
      return await ceremony();
    }

    const TALK = [[0, "It's a whole town where you learn by playing.", 5.75], [3, "You build, launch and test things yourself.", 9.8], [1, "There's science, engineering, math, coding and robots.", 14.45], [4, "If something doesn't work, change it and try again.", 20.5], [2, "The more you figure out, the more of the Bay opens up.", 24.55]]; /* what Brainwave Bay is, told by all five in turn, left to right: [place in crew(), words, when the line starts in the recording] */
    const SAID = [[.15, 29.15], [30.25, 40.95], [42.3, 52.85], [53.65, 68.6], [69.65, 74.15], [74.75, 82.3], [83.5, 91.1], [92.05, 100.6], [101.55, 110.4]]; /* where each scene is in path/film/open.mp3, in seconds */
    /* the opening: a welcome, what is here, the Schoolhouse, Maker's Place, then the night the light went out, and how to begin */
    async function opening() {
      const tall = () => pic.clientHeight > pic.clientWidth, bar = el("i", "sc-bar", say); let n = 0; const beat = (t, small) => { bar.style.width = ++n / 9 * 100 + "%"; text(t, small); };
      /* the narration (Andrew's voice): one recording, one stretch of it for each scene. It follows the sound button. Where a browser holds sound back until a press, or the file is slow, it joins in at the right word. */
      let vg = null, vs = null, vn = 0, again = null, jn = 0; const voice = fetch("path/film/open.mp3").then(q => { if (!q.ok) throw 0; return q.arrayBuffer(); }).then(b => AC().decodeAudioData(b)).catch(() => null);
      const hush = () => { vn++; if (vs) { const s = vs, g = vg; vs = null; try { g.gain.setTargetAtTime(0, ac.currentTime, .03); s.stop(ac.currentTime + .15); } catch (e) {} } };
      const tell = after => { hush(); const me = vn, [a, b] = SAID[n - 1], t0 = performance.now() - away + after * 1000; again = () => { if (vn === me && !over) { hush(); vn = me; join(); } };
        const join = () => { const k = ++jn; return voice.then(async buf => { if (!buf) return; await LoudPage.ready(AC()); if (k !== jn) return; const late = (performance.now() - away - t0) / 1000, off = Math.max(0, late); if (over || me !== vn || a + off >= b) return;
          vg = ac.createGain(); vg.gain.value = mute ? 0 : 1; vs = ac.createBufferSource(); vs.buffer = buf; vs.connect(vg).connect(ac.destination); vs.start(ac.currentTime + Math.max(0, -late), a + off, b - a - off); }).catch(() => {}); }; join(); };
      onBack = () => { if (again) again(); }; /* after a gap in the sound, the voice joins in again at the right word */
      onMute = () => { if (vg) vg.gain.value = mute ? 0 : 1; }; ended.catch(hush);
      const chime = (...f) => { const a = navigator.userActivation; if (!a || a.hasBeenActive) f.forEach((q, i) => tone(q, i * .16, .9, .03)); };
      /* one film, played a part at a time. Without it (reduced motion, no video, a slow line) each part's last picture stands in. */
      let v = null, run = 0; const R = (s, fade) => { const old = [...camEl.querySelectorAll(".bg")].filter(e => e !== v); if (!v.isConnected) { v.className = "bg"; v.style.setProperty("--d", fade + "ms"); v.style.opacity = 0; if (old.length) old[old.length - 1].after(v); else camEl.prepend(v); v.offsetWidth; } v.style.opacity = 1; setTimeout(() => old.forEach(e => e.remove()), fade + 60); };
      const reel = async ([a, b], stand, { fade = 0, on, near, pace } = {}) => { /* near: [seconds, what to start while the film is still moving] */
        const me = ++run; if (v) try {
          if (Math.abs(v.currentTime - a) > .12) { v.pause(); await until(new Promise((r, no) => { v.onseeked = r; v.currentTime = a; setTimeout(no, 4000); })); if (Math.abs(v.currentTime - a) > .5) throw 0; }
          if (me !== run) return; v.playbackRate = 1; if (on) on(); await until(Promise.race([v.play(), new Promise((_, no) => setTimeout(no, 4000))])); if (me !== run) return; R(0, fade);
          return await until(new Promise(r => { let last = -1, stuck = 0; const f = () => { if (over || me !== run) return r(); if (pace) { const q = Math.max(1, Math.round(pace(v.currentTime) * 5) / 5); if (v.playbackRate !== q) v.playbackRate = q; } if (near && v.currentTime >= near[0]) { const go = near[1]; near = null; go(); } if (v.currentTime >= b - .03) { v.pause(); return r(); } if (v.currentTime === last) { if (++stuck > 600) return r(); } else { stuck = 0; last = v.currentTime; } requestAnimationFrame(f); }; f(); }));
        } catch (e) { if (e === END) throw e; if (me !== run) return; if (v) { v.pause(); if (v.isConnected) v.remove(); } v = null; }
        await until(script("path/pics-scenes.js")); if (me === run) { bg(stand, still ? 0 : 500); if (on) on(); await wait(still ? 0 : 900); if (near && me === run) near[1](); }
      };
      const ready = still ? 0 : (async () => {
        /* fetched whole, because the page jumps about in it and not every server lets a video be read from the middle */
        let u = ""; try { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000), q = await fetch("path/film/open.mp4", { signal: c.signal }); if (q.ok) u = URL.createObjectURL(await q.blob()); clearTimeout(t); ended.catch(() => setTimeout(() => URL.revokeObjectURL(u), 1000)); } catch (e) {}
        if (u && !over) await film("open", u); if (!clips.open && !over) await film("open"); v = clips.open || null; if (v) v.pause();
      })();
      const crewGo = () => front.querySelectorAll(".who").forEach(w => still ? w.remove() : w.animate([{ translate: "0 0" }, { translate: "0 110%" }], { duration: 340, easing: "ease-in", fill: "forwards" }).onfinish = () => w.remove());

      const IN = "cubic-bezier(.45,0,.85,.7)"; /* the way in starts before the flight has quite stopped, so the camera never stands still */
      const dim = on => { camEl.style.transition = "opacity .24s"; camEl.style.opacity = on ? 0 : 1; };

      /* 1: what Brainwave Bay is. Only the guides and the sky: the Bay itself is still to come. The button waits until everyone has spoken */
      bg("o-sky"); cam(800, 450, 1);
      cam(800, 430, 1.09, 34000, "linear"); const us = crew(), said = el("div", "sc-talk", front); chime(523, 659, 784);
      beat("Welcome to Brainwave Bay!", "Here is what it's all about."); await until(Promise.race([voice, new Promise(r => setTimeout(r, 2500))])); tell(.7); /* a moment for the recording, so that "Welcome" isn't clipped */ const t1 = performance.now() + 700, at1 = t => wait(Math.max(0, t1 + (t - SAID[0][0]) * 1000 - performance.now())); /* each bubble comes up as its line is spoken */
      for (const [i, line, t] of TALK) {
        await at1(t); const b = el("p", "", said); b.style.setProperty("--x", [12, 50, 88, 31, 69][i] + "%"); b.textContent = line; if (still) continue;
        b.animate([{ opacity: 0, scale: .6 }, { opacity: 1, scale: 1.05, offset: .7 }, { opacity: 1, scale: 1 }], { duration: 300, easing: "ease-out" });
        us[i].animate([{ translate: "0 0" }, { translate: "0 -9%" }, { translate: "0 0" }], { duration: 360, easing: "ease-in-out" });
      }
      await at1(SAID[0][1]);
      await next();

      /* 2: through the clouds, and there is the Bay. The flight goes straight on along the road */
      script("school/pics.js"); load2("school/room" + (tall() ? "-p" : "") + ".webp"); /* the classroom, ahead of time */
      said.remove(); crewGo(); beat("And this is the Bay!", "The buildings along the road are full of hands-on puzzles. Each stage you finish puts stars in your backpack."); chime(392, 494, 587); tell(1.3);
      const reveal = async () => {
        if (still) { await until(script("path/pics-scenes.js")); if (n === 2) { bg("o-wide"); cam(800, 450, 1); } return; }
        cam(800, 480, 1.7, 1000, "ease-in"); FG.to(1, .8); await wait(850); if (n !== 2) return; bg("o-start"); cam(800, 450, 1);
        await until(Promise.race([ready, new Promise(r => setTimeout(r, 6000))])); if (n !== 2) return; /* on a slow line the film joins in when it arrives */
        FG.to(0, 1.8); const stop = LEGS[0][1] - .3, go = LEGS[1][0]; /* the film rests for a moment between its first two parts: hurry over that, so nothing looks finished */
        await reel([LEGS[0][0], LEGS[1][1]], "o-road", { pace: t => Math.min(4, 1 / Math.max(.25, t < stop ? stop - t : t > go ? t - go : 0)) });
      };
      reveal().catch(() => {}); await next(); if (!still) FG.to(0, .4);

      /* 3: the Schoolhouse, outside and then in */
      beat("Got a question? Head for the Schoolhouse.", "Six teachers answer the big ones in short lessons. Just sit back and watch."); chime(440, 554, 659); tell(.4); const rm = room(tall); rm.catch(() => {});
      const enter = async () => { if (n !== 3) return; if (v) { cam(776, 600, 2.6, 1050, IN); await wait(620); } const c = await until(rm); if (c && n === 3) c.show(); };
      reel(LEGS[2], "o-school", { on: () => cam(800, 450, 1), near: [13.3, () => enter().catch(() => {})] }).catch(() => {});
      await next(); const c = await until(Promise.race([rm, new Promise(r => setTimeout(r, 50))]));

      /* 4: Maker's Place, outside and then in: the three workshops, running */
      beat("Want to make something? Go to Maker's Place.", "Build a marble run, a model railway or a rocket, then set it going. No stages, just your own ideas."); cam(800, 450, 1); chime(494, 587, 740); tell(.3); const t4 = performance.now(); if (c) c.hide();
      const shop = async () => {
        if (n !== 4) return; if (!v) { await wait(1200); if (n === 4) trio(); return; } cam(823, 600, 2.6, 1050, IN); await wait(600); if (n !== 4) return; dim(true); await wait(240); /* through the dark doorway */
        let first = true; for (let k = 0; n === 4; k = (k + 1) % 3) { const go = () => { dim(false); const t = tall(); cam(t ? [420, 640, 795][k] : 800, 450, 1); if (t && k < 2) cam([1000, 1080][k], 450, 1, 3400); chime([[784, 988, 1175], [196, 294], [98, 131, 196]][k][0]); }; const cut = first ? [6.6, 8.3][k] : 0, [a, b] = CLIPS[k]; if (k === 2) first = false; /* the first time round, each workshop comes up as it is named */
          await reel([a, cut ? Math.min(b, a + Math.max(.8, cut - (performance.now() - t4) / 1000)) : b], ["o-marble", "o-train", "o-rocket"][k], { on: go }); if (!v) { dim(false); if (n === 4) trio(); return; } }
      };
      reel(LEGS[3], "o-makers", { near: [17.45, () => shop().catch(() => {})] }).catch(() => {}); await next();

      /* 5: the sun goes down */
      dim(false); front.replaceChildren(); beat("When the sun goes down, the lighthouse guides the boats home."); tell(.3); cam(800, 450, 1); let b = null; FG.tint(1);
      const dusk = reel(LEGS[4], "s-night1").then(() => { if (n !== 5) return; bg("s-night1", still ? 0 : 700); b = beams(); }); dusk.catch(() => {}); await next(); run++; if (v) v.pause();

      /* 6: the light goes out */
      if (!b) { bg("s-night1", still ? 0 : 300); b = beams(); } beat("But tonight, the old light went out.", "Fog rolled in and hid almost everything."); tell(.2); cam(800, 380, 1.5, 1800); await wait(900); snd.off(); for (const k of [.3, .9, .15]) { b.k(k); await wait(380); } b.k(0); bg("s-night0", 900); await wait(900); cam(800, 450, 1, 3000); FG.to(.6, still ? .001 : 2); await wait(1400); await next();

      /* 7: the guides */
      clear(); bg("s-room0", still ? 0 : 800); cam(800, 470, 1); fogIn(false); await wait(300); crew(); snd.win(); beat("Five guides know how to make a new light. Each one makes one part, and they need your help."); tell(.9); await next();

      /* 8: the road, drawn from stop to stop */
      clear(); bg("s-plan", still ? 0 : 700); const t = tall(); cam(t ? 430 : 800, 450, t ? 1 : 1.12); if (t) wait(500).then(() => { if (n === 8) cam(1180, 450, 1, 4200); }, () => {}); else cam(800, 450, 1, 3600);
      beat("Follow the road from stop to stop.", "Finish 12 stages at each stop to clear the fog from the next one."); tell(.4); road(); await next();

      /* 9: always open */
      camEl.querySelectorAll(".sc-road").forEach(e => e.remove()); beat("The Schoolhouse and Maker's Place are always open.", "Their lights are still on, so go in whenever you like."); tell(.5); chime(523, 659, 784, 1047);
      OPEN.forEach(([x, y], i) => { const g = glow(x, y, 210); if (!still) g.animate([{ opacity: .15 }, { opacity: .95 }, { opacity: .15 }], { duration: 2400, delay: i * 1200, iterations: Infinity, easing: "ease-in-out" }); else g.style.opacity = .6; });
      if (tall()) { cam(230, 450, 1, 1200); wait(3400).then(() => cam(1370, 450, 1, 1800), () => {}); }
      await next("Let's go"); return null;
    }
    /* the road lights up in gold and the stop numbers pop up as it reaches them, like the signs on the map */
    function road() {
      const h = el("div", "sc-road", camEl); h.innerHTML = `<svg viewBox="0 0 1600 900" aria-hidden="true"><path class="g" d="${ROAD}"/><path d="${ROAD}"/></svg>`; const ps = h.querySelectorAll("path"), L = ps[1].getTotalLength(), D = 4200; let k = 0; const far = STOP.map(([x, y]) => { let m = 1e9, at = 0; for (let l = k; l <= L; l += 6) { const q = ps[1].getPointAtLength(l), d = Math.hypot(q.x - x, q.y - y); if (d < m) { m = d; at = l; } } return k = at; });
      if (!still) ps.forEach(p => { p.style.strokeDasharray = L; p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: D, delay: 500, fill: "backwards" }); });
      STOP.forEach(([x, y], i) => { const s = el("b", "", h), at = 500 + far[i] / L * D; s.textContent = i + 1; s.style.cssText = `left:${x}px;top:${y}px`; if (still) return; s.animate([{ scale: 0 }, { scale: 1.25, offset: .6 }, { scale: 1 }], { duration: 420, delay: at, fill: "backwards", easing: "ease-out" }); wait(at).then(() => { if (h.isConnected) tone(392 * Math.pow(2, [0, 2, 4, 7, 9][i] / 12), 0, .4, .08); }, () => {}); });
    }
    /* the three workshops side by side, when the film can't play */
    function trio() { const h = el("div", "sc-trio", front); for (const n of ["o-marble", "o-train", "o-rocket"]) { const i = el("img", "", h); i.alt = ""; i.src = picUrl(n); } }
    /* inside the Schoolhouse: the real classroom, with the teachers asking real lesson questions on the chalkboard. Resolves to {show, hide}, or null if it can't be fetched */
    async function room(tall) {
      if (!await script("school/pics.js") || typeof RoomPics === "undefined") return null; const P = RoomPics, h = el("div", "sc-room"); fog.before(h); let T = null, on = false, k = 0;
      const lay = () => {
        const W = pic.clientWidth, H = pic.clientHeight, t = tall(), G = t ? P.tall : P.wide, [fw, fh] = G.full, s = G.safe; if (t !== T) { T = t; const bx = b => `left:${b[0]}%;top:${b[1]}%;width:${b[2] - b[0]}%;height:${b[3] - b[1]}%`;
          h.innerHTML = `<div>${G.pane ? `<img alt="" style="${bx(G.pane)}" src="${P.lit}">` : ""}<img alt="" class="rm" src="school/room${t ? "-p" : ""}.webp">${Object.keys(P.fig).sort((a, b) => G.feet[a][1] - G.feet[b][1]).map(w => { const p = G.feet[w], q = P.fig[w], z = p[2] / P.wide.feet[w][2], wd = q.w * z / fw * 100, hd = q.h * z / fh * 100; return `<img alt="" data-w="${w}" src="${q.open}" style="left:${p[0] - q.ax * wd}%;top:${p[1] - q.ay * hd}%;width:${wd}%;height:${hd}%">`; }).join("")}<div class="bd" style="${bx(G.board)}"><span></span></div></div>`; if (on) chalk(); }
        const u = Math.max(W / fw, H / fh), d = h.firstElementChild, y = Math.min(0, Math.max(H - fh * u, Math.min(H / 2 - (s[1] + s[3]) / 200 * fh * u, H - (s[3] + 2) / 100 * fh * u))); d.style.cssText = `width:${fw * u}px;height:${fh * u}px;left:${(W - fw * u) / 2}px;top:${y}px;font-size:${u * (t ? .5 : .66)}px`;
      };
      const chalk = () => { const [w, q] = ASKS[k % ASKS.length], b = h.querySelector(".bd span"), i = h.querySelector(`[data-w="${w}"]`); b.replaceChildren(...q.split(" ").flatMap((x, j) => { const e = document.createElement("i"); e.textContent = x; if (!still) e.animate([{ opacity: 0, translate: "0 .25em" }, { opacity: 1, translate: "0 0" }], { duration: 260, delay: j * 90, fill: "backwards" }); return [e, " "]; })); if (!still) i.animate([{ translate: "0 0", scale: "1 1" }, { translate: "0 -13%", scale: ".97 1.04", offset: .4 }, { translate: "0 0", scale: "1.04 .96", offset: .75 }, { translate: "0 0", scale: "1 1" }], { duration: 620, easing: "ease-out" }); };
      await Promise.race([load2("school/room" + (tall() ? "-p" : "") + ".webp"), new Promise(r => setTimeout(r, 6000))]); lay(); const obs = new ResizeObserver(lay); obs.observe(pic);
      return { show() { on = true; h.classList.add("on"); const f = () => { if (over || !on) return; chalk(); snd.pop(); k++; if (!still) setTimeout(f, 3400); }; f(); }, hide() { on = false; obs.disconnect(); h.classList.remove("on"); setTimeout(() => h.remove(), still ? 0 : 500); } };
    }

    async function ceremony() {
      /* 1: Bolt pulls the wagon across the bridge and up to the lighthouse */
      const tall = innerHeight > innerWidth, beat = async (...ps) => { await Promise.race(ps); acts.replaceChildren(); };
      cam(800, 450, 1); text("The new light is ready. Bolt is taking every part to the lighthouse."); let c = await cut("bridge"); if (still) await next(); else { const nx = next(); await beat(c.end, nx); c = await cut("door", { fade: 400 }); await beat(c.end, next()); }
      /* 2: every guide throws their part onto the stand */
      text("Each guide adds one part."); c = await cut("build", { fade: 450 }); if (tall && !still) { cam(420, 450, 1); wait(1000).then(() => cam(640, 450, 1, 900), () => {}); wait(3400).then(() => cam(1180, 450, 1, 500), () => {}); wait(4300).then(() => cam(830, 450, 1, 600), () => {}); }
      if (still) await next(); else { [1.42, 2.52, 3.62, 4.72].forEach(t => wait(t * 1000).then(snd.clunk, () => {})); await c.end; }
      /* 3: the user switches it on */
      cut("idle", { loop: true, fade: 220 }); if (tall) cam(1010, 450, 1, 800); text("You did the work, so you pull the lever.", "Drag the red handle across, or press it."); await lever(); snd.clunk(); text("The light is back!");
      c = await cut("on", { fade: 90 }); if (tall) cam(800, 450, 1, 900); await wait(420); snd.big(); const g = glow(800, 352, 460); if (!still) g.animate([{ opacity: 0, scale: .3 }, { opacity: .85, scale: 1 }], 900); g.style.opacity = .85; await wait(3300);
      /* 4: the beam sweeps the Bay and the last fog goes */
      clear(); text("The boats can find their way home again."); FG.tint(1); fogIn(true, true); bg("s-night1"); const bm = beams(); bm.k(1); cam(800, 380, 1.4); cam(800, 440, 1, 5200); await wait(200); fogIn(false);  await wait(2600); await next();
      /* 5: the two prizes */
      clear(); FG.tint(0); cam(800, 450, 1); text("And look what was hiding in the fog."); c = await cut("pad", { fade: 500 }); for (let k = 0; k < 5; k++) wait(400 + k * 220).then(() => tone(300 + k * 60, 0, .12, .08), () => {}); await wait(1700); snd.rumble(); await wait(700); snd.win(); text("The Launch Pad is open!", "Six missions that use everything you have learned."); await next();
      text("One more surprise."); if (tall) cam(590, 450, 1); c = await cut("garage", { fade: 500 }); await wait(350); snd.rumble(); await wait(1450); snd.horn(); await c.end; who("rev", tall ? 72 : 78, false, 130); text("The Garage is open!", "Rev will help you build real cars, a motorcycle, a big rig and a tractor."); await next();
      /* 6: fireworks and the certificate */
      clear(); bg("s-night1"); cam(800, 440, 1); beams(); const stopFire = fire(); snd.big(); text("You are a Keeper of the Light.", "The whole Bay is yours to explore."); await wait(1800); const url = await until(certificate(o.name)); const cd = el("div", "sc-card", pic); const im = el("img", "", cd); im.alt = `Certificate: ${o.name || "This explorer"} is a Keeper of the Light`; im.src = url; top.style.zIndex = 5; if (!still) im.animate([{ scale: .6, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 600, easing: "cubic-bezier(.3,1.4,.5,1)" });
      const save = el("a", "go plain"); save.textContent = "Save the picture"; save.href = url; save.download = "keeper-of-the-light.png"; const pick = ask(["Fly a mission", "launch-pad"], ["Build a car", "garage", "alt"], ["See the map", null, "plain"]); acts.append(save); const r = await pick; stopFire(); return r;
    }

    /* the lever: drag it over, press it, or use Enter, Space or the arrow keys */
    const lever = () => until(new Promise(done => {
      const b = el("button", "sc-lever", camEl); b.type = "button"; b.setAttribute("aria-label", "Pull the lever to switch on the light"); b.style.left = "1206px"; b.style.top = "629px"; if (!still) b.animate([{ translate: "0 -420px", opacity: 0 }, { translate: "0 0", opacity: 1, offset: .6 }, { translate: "0 -26px", offset: .78 }, { translate: "0 0" }], { duration: 620, easing: "ease-in" }); b.innerHTML = `<img alt="" src="${picUrl("lever")}">`; b.focus({ preventScroll: true }); let x0 = null, a = -38, moved = false, won = false; const set = v => { a = Math.max(-38, Math.min(38, v)); b.style.setProperty("--a", a + "deg"); };
      const win = () => { if (won) return; won = true; b.classList.add("done"); const from = a, t0 = performance.now(), f = t => { const k = still ? 1 : Math.min(1, (t - t0) / 260); set(from + (38 - from) * k); if (k < 1) requestAnimationFrame(f); else done(); }; f(t0); };
      b.onpointerdown = e => { x0 = e.clientX; moved = false; b.setPointerCapture(e.pointerId); }; b.onpointermove = e => { if (x0 === null || won) return; const d = Math.max(0, e.clientX - x0) / (at.k * 230) * 76; if (Math.abs(d) > 5) moved = true; set(-38 + d); if (a >= 30) win(); }; b.onpointerup = b.onpointercancel = () => { x0 = null; if (!won && moved) set(-38); }; b.onclick = () => { if (!moved) win(); moved = false; }; b.addEventListener("keydown", e => { if (/^Arrow/.test(e.key)) { e.preventDefault(); win(); } });
    }));

    /* soft fireworks, two bursts a second at most */
    function fire() {
      if (still) return () => {}; const c = el("canvas", "sc-fire", null); fog.before(c); const x = c.getContext("2d"), P = []; let on = true, last = 0, t1 = performance.now(); const cols = ["#ffd34d", "#ff8a5c", "#7fe3ff", "#c9a2ff", "#9df08a"];
      const f = t => { if (over || !c.isConnected || !on && !P.length) return c.remove(); const w = c.width = c.clientWidth, h = c.height = c.clientHeight, dt = Math.min(.05, (t - t1) / 1000); t1 = t;
        if (on && t - last > 720) { last = t; const X = w * (.12 + Math.random() * .76), Y = h * (.1 + Math.random() * .28), q = cols[Math.random() * 5 | 0]; tone(900, 0, .35, .02, "triangle", 200); for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283, v = h * (.16 + Math.random() * .12); P.push({ x: X, y: Y, a: Math.cos(a) * v, b: Math.sin(a) * v, l: 1, q }); } }
        for (let i = P.length; i--;) { const p = P[i]; p.l -= dt * .6; if (p.l <= 0) { P.splice(i, 1); continue; } p.a *= 1 - dt * 1.4; p.b = p.b * (1 - dt * 1.4) + h * .09 * dt; p.x += p.a * dt; p.y += p.b * dt; x.globalAlpha = p.l; x.fillStyle = p.q; x.beginPath(); x.arc(p.x, p.y, h * .0055 * (.5 + p.l), 0, 7); x.fill(); } requestAnimationFrame(f); }; requestAnimationFrame(f); return () => on = false;
    }

    let r = null; try { r = await run(); } catch (e) { if (e !== END) { console.error(e); } }
    over = true; stop(END); box.classList.remove("on"); await new Promise(r => setTimeout(r, still ? 20 : 450)); ro.disconnect(); FG.stop(); box.remove(); others.forEach(e => e.inert = false); document.removeEventListener("visibilitychange", seen); setTimeout(() => { ear.stop(); if (ac) ac.close(); }, 2500);
    if (back && back.isConnected) back.focus({ preventScroll: true }); return r;
  }

  /* the certificate, drawn as a picture that can be kept */
  async function certificate(name) {
    const [bg, ...who] = await Promise.all(["s-night1", "fizz", "gizmo", "numi", "pixel", "bolt"].map(load)); try { await document.fonts.load("700 60px Fredoka"); } catch (e) {}
    const c = document.createElement("canvas"); c.width = 1400; c.height = 1000; const x = c.getContext("2d"), t = (s, y, f, col, max = 1200) => { x.font = f; x.fillStyle = col; x.fillText(s, 700, y, max); };
    x.fillStyle = "#fffdf6"; x.fillRect(0, 0, 1400, 1000); x.save(); x.beginPath(); x.roundRect(40, 40, 1320, 500, 26); x.clip(); try { x.drawImage(bg, 0, 130, 1600, 606, 40, 40, 1320, 500); } catch (e) {}
    x.globalCompositeOperation = "screen"; const L = [700, 40 + (LAMP[1] - 130) * .825]; for (const s of [-1, 1]) { const g = x.createLinearGradient(L[0], 0, L[0] + s * 700, 0); g.addColorStop(0, "#fff6c8"); g.addColorStop(1, "#ffeb9c00"); x.fillStyle = g; x.beginPath(); x.moveTo(L[0], L[1] - 9); x.lineTo(L[0] + s * 700, L[1] - 120); x.lineTo(L[0] + s * 700, L[1] + 60); x.lineTo(L[0], L[1] + 9); x.fill(); } x.restore();
    x.strokeStyle = "#e0a63a"; x.lineWidth = 8; x.beginPath(); x.roundRect(20, 20, 1360, 960, 36); x.stroke(); x.textAlign = "center";
    who.forEach((w, i) => { try { x.drawImage(w, 700 + (i - 2) * 190 - 105, 410, 210, 210); } catch (e) {} });
    t("Keeper of the Light", 716, "700 78px Fredoka, sans-serif", "#26304a"); if (name) t(name, 790, "600 58px Fredoka, sans-serif", "#c8401a");
    t("finished all five stops on the road and relit Brainwave Bay", name ? 850 : 800, "500 34px Fredoka, sans-serif", "#5c6681"); t(new Date().toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }), name ? 920 : 880, "500 30px Fredoka, sans-serif", "#5c6681");
    try { return c.toDataURL("image/png"); } catch (e) { return ""; }
  }
  /* fetch the ceremony's films ahead of time, so it starts at once */
  let warmed = false; const warm = () => { if (warmed) return; warmed = true; pack("grad"); for (const n of FILM) fetch("path/film/" + n + ".mp4").then(r => r.blob()).catch(() => {}); };
  return { play, warm };
})();

/* Drifting fog over a picture: Fog(host, {still}) -> {to(amount 0..1, seconds), tint(night), stop()}.
   Soft noise drawn on the graphics chip; where that is missing it falls back to a plain veil. */
const Fog = (host, o = {}) => {
  const c = document.createElement("canvas"); c.className = "fogc"; host.append(c); let k = 0, a = 0, b = 0, t0 = 0, dur = 1, raf = 0, dead = false, nt = 0, seed = Math.random() * 50, gl = null;
  try { gl = c.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }); } catch (e) {}
  const V = "attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}", F = `precision highp float;varying vec2 u;uniform float t,d,n,r;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float v(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float m(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*v(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
void main(){vec2 p=vec2(u.x*r,u.y)*2.6;vec2 q=vec2(m(p+vec2(t*.05,0.)),m(p*1.2+vec2(5.2,t*.04)));float f=m(p*.9+q*1.5+vec2(t*.09,-t*.012));
float big=m(p*.45+vec2(t*.05,7.));float e=f*.62+big*.5+(.5-u.y)*.16;float x=d*1.32;float al=smoothstep(1.02-x,1.40-x,e);
float lit=smoothstep(.25,.85,f+(u.y-.5)*.35);vec3 day=mix(vec3(.80,.86,.94),vec3(1.),lit),ni=mix(vec3(.24,.33,.58),vec3(.52,.62,.86),lit);vec3 col=mix(day,ni,n);al*=.96;gl_FragColor=vec4(col*al,al);}`;
  let U = null; if (gl) try { const S = (y, s) => { const q = gl.createShader(y); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw 0; return q; }, P = gl.createProgram(); gl.attachShader(P, S(gl.VERTEX_SHADER, V)); gl.attachShader(P, S(gl.FRAGMENT_SHADER, F)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw 0; gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, "p"); const l = gl.getAttribLocation(P, "p"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); U = {}; for (const n of "tdnr") U[n] = gl.getUniformLocation(P, n); } catch (e) { U = null; }
  const draw = now => { raf = 0; if (dead) return; const q = o.still ? 1 : Math.min(1, (now - t0) / 1000 / dur); k = a + (b - a) * q * q * (3 - 2 * q); c.style.visibility = k <= .001 ? "hidden" : "";
    if (U) { const w = Math.max(2, host.clientWidth >> 1), h = Math.max(2, host.clientHeight >> 1); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; gl.viewport(0, 0, w, h); } gl.uniform1f(U.t, seed + now / 1000); gl.uniform1f(U.d, k); gl.uniform1f(U.n, nt); gl.uniform1f(U.r, w / h); gl.drawArrays(gl.TRIANGLES, 0, 3); } else { c.style.background = nt ? "#6f86bd" : "#eef3f8"; c.style.opacity = k * .92; }
    if (!o.still && (k > .001 || q < 1)) raf = requestAnimationFrame(draw); };
  const kick = () => { if (o.still) draw(performance.now()); else if (!raf) raf = requestAnimationFrame(draw); };
  return { to(v, s = 2.4) { a = k; b = v; dur = Math.max(.001, s); t0 = performance.now(); kick(); }, tint(n) { nt = n ? 1 : 0; kick(); }, stop() { dead = true; cancelAnimationFrame(raf); if (gl) { const x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } c.remove(); } };
};
