/* Story scenes for the Bay: Scenes.play(kind, {name, still, again}) -> the place to go to next, or null.
   kind: "intro" | "part0".."part3" | "grad". The user sets the pace with one button; Skip always ends the scene.
   Picture positions are in the picture's own 1600 x 900 units. */
"use strict";
const Scenes = (() => {
  const el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.append(e); return e; };
  const load = n => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(i); i.src = picUrl(n); setTimeout(() => r(i), 8000); });
  const NEXT = [
    { got: "Fizz made the lamp!", part: "lamp", by: "fizz", from: "s-dome", at: "s-yard", who: "gizmo", hi: "Hi, I'm Gizmo. I build the motor and gears that turn the lamp.", go: "engineering", n: "Build Yard", the: "the Build Yard" },
    { got: "Gizmo built the motor and gears!", part: "gearA", by: "gizmo", from: "s-yard", at: "s-peaks", who: "numi", hi: "Hello, I'm Numi. I work out the timing, so sailors know which light is ours.", go: "math", n: "Number Peaks", the: "Number Peaks" },
    { got: "Numi worked out the timing!", part: "timer", by: "numi", from: "s-peaks", at: "s-tower", who: "pixel", hi: "Beep! I'm Pixel. I write the signal the light will flash.", go: "tech", n: "Tech Tower", the: "Tech Tower" },
    { got: "Pixel wrote the signal!", part: "signal", by: "pixel", from: "s-tower", at: "s-robot", who: "bolt", hi: "I'm Bolt. Train me well, and I'll carry every part to the lighthouse.", go: "robot-lab", n: "Robot Lab", the: "the Robot Lab" }];
  const FILM = ["bridge", "door", "build", "idle", "on", "pad", "garage"];
  const NEED = { intro: ["s-night1", "s-night0", "s-room0", "fizz", "gizmo", "numi", "pixel", "bolt"], grad: ["s-night0", "s-night1", "rev", "lever", "bridge-end"] };
  const LAMP = [800, 327];

  /* the scenes' own pictures come in one script, the first time they are needed */
  let packed = null; const pack = () => packed = packed || new Promise(r => { const e = document.createElement("script"); e.src = "path/pics-scenes.js"; e.onload = r; e.onerror = () => { packed = null; r(); }; document.head.append(e); });
  async function play(kind, o) {
    const still = !!o.still, T = still ? 0 : 1, m = /^part(\d)$/.exec(kind), N = m && NEXT[+m[1]];
    const back = document.activeElement, others = [...document.body.children].filter(e => !e.inert && e.tagName !== "SCRIPT");
    const box = el("div", "sc"); box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", kind === "grad" ? "The graduation ceremony" : "The story of the Bay");
    const pic = el("div", "sc-pic", box), camEl = el("div", "sc-cam", pic), fog = el("div", "sc-fog", pic), front = el("div", "sc-front", pic), top = el("div", "sc-top", pic), say = el("div", "sc-say", box), p = el("p", "", say), acts = el("div", "sc-acts", say);
    p.setAttribute("aria-live", "polite"); say.style.zIndex = 2; const FG = Fog(fog, { still });
    document.body.append(box); others.forEach(e => e.inert = true);

    /* sound effects only, no voice. The choice is remembered with the story. */
    const S = Path.read(Path.KEY) || {}; let mute = !!S.mute, ac = null;
    const tone = (f, t = 0, d = .5, v = .12, type = "sine", to) => { if (mute) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); const a = ac.currentTime + t, g = ac.createGain(), w = ac.createOscillator(); w.type = type; w.frequency.setValueAtTime(f, a); if (to) w.frequency.exponentialRampToValueAtTime(to, a + d); g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(v, a + .02); g.gain.exponentialRampToValueAtTime(.0001, a + d); w.connect(g).connect(ac.destination); w.start(a); w.stop(a + d + .05); } catch (e) {} };
    const snd = { pop: () => { tone(520, 0, .18); tone(780, .07, .25); }, off: () => tone(330, 0, 1.1, .12, "triangle", 70), clunk: () => { tone(120, 0, .25, .25, "triangle", 60); tone(900, .02, .06, .05, "square"); }, win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .7, .1)), big: () => { [262, 392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .14, 1.8, .08)); [131, 196].forEach(f => tone(f, 0, 2.6, .1, "triangle")); }, rumble: () => tone(70, 0, 1.6, .2, "triangle", 48), horn: () => { tone(440, 0, .2, .07, "square"); tone(440, .28, .35, .07, "square"); } };
    const sb = el("button", "", top); const sbDraw = () => { sb.setAttribute("aria-label", mute ? "Sound is off. Turn it on" : "Sound is on. Turn it off"); sb.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500z" fill="currentColor"/>${mute ? `<path d="M16 9.500l5 5M21 9.500l-5 5"/>` : `<path d="M15.500 9a4.500 4.500 0 0 1 0 6M18.300 6.500a8 8 0 0 1 0 11"/>`}</svg>`; }; sbDraw(); sb.type = "button";
    sb.onclick = () => { mute = !mute; const s = Path.read(Path.KEY) || {}; s.mute = mute; try { localStorage.setItem(Path.KEY, JSON.stringify(s)); } catch (e) {} sbDraw(); if (!mute) snd.pop(); };
    const sk = el("button", "", top); sk.type = "button"; sk.textContent = kind === "grad" && o.again ? "Close" : "Skip";

    /* everything waits on alive(): a skipped scene stops at the next step */
    let over = false, stop, raf = 0; const ended = new Promise((_, no) => stop = no); ended.catch(() => {}); const END = {};
    const until = pr => { const q = Promise.race([pr, ended]); q.catch(() => {}); return q; }, wait = ms => until(new Promise(r => setTimeout(r, still ? Math.min(ms, 30) : ms)));
    sk.onclick = () => stop(END); const key = e => { if (e.key === "Escape") { e.preventDefault(); stop(END); } }; box.addEventListener("keydown", key);
    /* keep Tab inside the scene */
    box.addEventListener("keydown", e => { if (e.key !== "Tab") return; const f = [...box.querySelectorAll("button,a[href]")].filter(b => b.offsetParent && !b.disabled), a = document.activeElement; if (e.shiftKey ? a === f[0] : a === f[f.length - 1]) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } });

    /* camera: centre x, y and zoom (1 = the picture just fills the frame) */
    let C = [800, 450, 1], camA = null; const at = c => { const w = pic.clientWidth, h = pic.clientHeight, k = at.k = Math.max(w / 1600, h / 900) * c[2], cl = (v, a) => Math.min(0, Math.max(a, v)); return `translate(${cl(w / 2 - c[0] * k, w - 1600 * k)}px,${cl(h / 2 - c[1] * k, h - 900 * k)}px) scale(${k})`; };
    const cam = (x, y, z, ms = 0) => { const a = at(C); C = [x, y, z]; if (camA) { camA.cancel(); camA = null; } camEl.style.transform = at(C); if (ms && !still) camA = camEl.animate([{ transform: a }, { transform: at(C) }], { duration: ms, easing: "cubic-bezier(.4,0,.3,1)" }); };
    const ro = new ResizeObserver(() => { if (camA) { camA.cancel(); camA = null; } camEl.style.transform = at(C); }); ro.observe(pic);
    const bg = (n, ms = 0) => { const i = el("img", "bg", null); i.alt = ""; i.src = picUrl(n); i.style.setProperty("--d", ms + "ms"); const old = [...camEl.querySelectorAll(".bg")]; if (old.length) old[old.length - 1].after(i); else camEl.prepend(i); if (ms) { i.style.opacity = 0; i.offsetWidth; i.style.opacity = 1; } setTimeout(() => old.forEach(e => e.remove()), ms + 60); return i; };
    const clear = () => { camEl.querySelectorAll(":scope>:not(.bg)").forEach(e => e.remove()); front.replaceChildren(); };
    const who = (n, x, small, from) => {
      const i = el("img", "who" + (small ? " small" : "")); i.alt = ""; i.src = picUrl(n); i.style.left = x + "%"; front.append(i); if (still) return i;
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
    const film = n => new Promise(r => { const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.preload = "auto"; v.oncanplaythrough = () => { clips[n] = v; r(); }; v.onerror = () => r(); v.src = "path/film/" + n + ".mp4"; v.load(); setTimeout(r, 9000); }), clips = {};
    const held = (n, x, y, x0) => { const i = el("img", "held"); i.alt = ""; i.src = picUrl(n); i.style.cssText = `left:${x}%;top:${y}%`; front.append(i); if (still) return i; i.animate([{ left: x0 + "%", top: "62%", scale: .15, rotate: "-50deg", opacity: 0 }, { left: (x0 + x) / 2 + "%", top: y - 16 + "%", scale: .8, rotate: "-12deg", opacity: 1, offset: .5 }, { left: x + "%", top: y + "%", scale: 1.12, rotate: "4deg", offset: .85 }, { left: x + "%", top: y + "%", scale: 1, rotate: "0deg" }], { duration: 850, easing: "ease-in-out" }).onfinish = () => { spark(x, y, 16); i.animate(/^gear/.test(n) ? [{ rotate: "0deg" }, { rotate: "360deg" }] : [{ translate: "0 0", rotate: "0deg" }, { translate: "0 -9px", rotate: "2deg" }, { translate: "0 0", rotate: "0deg" }, { translate: "0 -9px", rotate: "-2deg" }, { translate: "0 0", rotate: "0deg" }], { duration: 5200, iterations: Infinity, easing: /^gear/.test(n) ? "linear" : "ease-in-out" }); }; return i; };
    const fogIn = (on, now) => FG.to(on ? 1 : 0, now ? .001 : on ? 2 : 2.8);
    const sprite = (n, x, y, w) => { const i = el("img", "sp", camEl); i.alt = ""; i.src = picUrl(n); i.style.cssText = `left:${x}px;top:${y}px;width:${w}px;margin:${-w / 2}px 0 0 ${-w / 2}px;transform-origin:50% 50%`; return i; };
    const glow = (x, y, r) => { const g = el("div", "sc-glow", camEl); g.style.cssText = `left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px`; return g; };
    /* the two beams of the lighthouse, turning */
    const beams = () => { const a = [0, 1].map(() => { const b = el("div", "sc-beam", camEl); b.style.left = LAMP[0] + "px"; b.style.top = LAMP[1] + "px"; return b; }), g = glow(...LAMP, 120), t0 = performance.now(); let k = 1;
      const f = t => { if (over || !a[0].isConnected) return; const q = still ? .6 : (t - t0) / 2600; a.forEach((b, i) => { const c = Math.cos(q + i * Math.PI), s = Math.sin(q + i * Math.PI); b.style.transform = `rotate(${s * 5}deg) scale(${c.toFixed(3)},${(1 + Math.max(0, s) * .5).toFixed(3)})`; b.style.opacity = k * (.35 + .65 * Math.abs(c)); }); if (!still) requestAnimationFrame(f); }; f(t0);
      return { k: v => { k = v; g.style.opacity = v; if (still) f(t0); } }; };

    const text = (t, small) => { p.innerHTML = ""; p.append(t); if (small) { const s = el("small", "", p); s.textContent = small; } };
    const ask = (...labels) => until(new Promise(r => { acts.replaceChildren(...labels.map(([t, v, alt]) => { const b = el("button", "go" + (alt ? " " + alt : "")); b.type = "button"; b.textContent = t; b.onclick = () => { snd.pop(); acts.replaceChildren(); r(v); }; return b; })); acts.firstChild.focus({ preventScroll: true }); }));
    const next = (t = "Next") => ask([t, 1]);
    const crew = () => { const tall = innerHeight > innerWidth; return ["fizz", "numi", "bolt", "gizmo", "pixel"].map((n, i) => { const w = who(n, (tall ? [17, 50, 83, 33, 67] : [12, 50, 88, 31, 69])[i], true); w.classList.add("crew"); if (tall && i < 3) w.classList.add("up"); return w; }); };

    async function run() {
      await until(pack());
      if (kind === "grad") { requestAnimationFrame(() => box.classList.add("on")); text("The new light is ready. Bolt is taking every part to the lighthouse."); }
      await until(Promise.race([Promise.all((N ? [N.from, N.at, N.part, N.by, N.who] : NEED[kind]).map(load).concat(kind === "grad" && !still ? FILM.slice(0, 3).map(film) : [])), new Promise(r => setTimeout(r, 9000))])); cam(800, 450, 1); requestAnimationFrame(() => box.classList.add("on")); if (kind === "grad" && !still) FILM.slice(3).forEach(film);
      if (kind === "intro") {
        bg("s-night1"); cam(800, 430, 1.25); const b = beams(); FG.tint(1); text("Every night, the lighthouse guides the boats home to Brainwave Bay."); cam(800, 420, 1.05, 5000); await next();
        text("But tonight, the old light went out."); cam(800, 380, 1.5, 1800); await wait(900); snd.off(); for (const k of [.3, .9, .15]) { b.k(k); await wait(380); } b.k(0); bg("s-night0", 900); await wait(700); await next();
        text("Fog rolled in and hid almost everything."); cam(800, 450, 1, 3000); await wait(500); fogIn(true); await wait(1800); await next();
        clear(); bg("s-room0", still ? 0 : 800); cam(800, 470, 1); fogIn(false); await wait(900); crew(); snd.win(); text("Five guides know how to make a new light. Each one makes one part, and they need your help."); await next();
        text("Follow the road from stop to stop.", "Finish 12 stages at each stop to clear the fog from the next one."); return await ask(["Start with Fizz", "science-level-1"], ["See the map", null, "plain"]);
      }
      if (N) {
        bg(N.from); cam(800, 450, 1.12); cam(800, 450, 1, 4000); who(N.by, 34, false, -20); text(N.got); await wait(1150); held(N.part, innerHeight > innerWidth ? 70 : 62, 40, 34); snd.win(); await next();
        fogIn(true); text(`Look, the fog is lifting from ${N.the}.`); await wait(2300); clear(); bg(N.at); cam(800, 450, 1.18); await wait(300); fogIn(false); cam(800, 450, 1, 3800); await wait(2200); who(N.who, 72, false, 120); snd.pop(); await wait(500);
        text(N.hi); return await ask(["Let's go", N.go], ["See the map", null, "plain"]);
      }
      return await ceremony();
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
    over = true; stop(END); box.classList.remove("on"); await new Promise(r => setTimeout(r, still ? 20 : 450)); ro.disconnect(); FG.stop(); box.remove(); others.forEach(e => e.inert = false); if (ac) setTimeout(() => ac.close(), 2500);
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
  let warmed = false; const warm = () => { if (warmed) return; warmed = true; pack(); for (const n of FILM) fetch("path/film/" + n + ".mp4").then(r => r.blob()).catch(() => {}); };
  return { play, warm };
})();
