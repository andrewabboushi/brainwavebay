/* The moving Bay map. On wide screens the picture is larger than the map: 540 more units of island and sea on each side and 200 below
   (D.art), so it reaches the edges of any window; past the art the shader repeats its last row and columns, which are plain sea.
   One canvas draws land, water, road, fog and the lighthouse beam on the graphics chip;
   clouds sit behind it, and signs and small building touches sit on top as ordinary elements.
   makeBay(host, {phone, state, calm, base, onPick(i)}) -> {setState, setCalm, info, destroy}
   state = {done:[5], open:[5], prize:[garage, launch pad], next: stop number or -1, lit}. Places count 0-4 stops, 5 The Garage,
   6 Launch Pad, 7 Schoolhouse, 8 Maker's Place, 9 the lighthouse. */
"use strict";
const BAY_MAPS = {
  desktop: {
    id: 0, w: 1360, h: 836, art: [-540, 0, 2440, 1036], lamp: [680, 140.5], lampR: 34, beam: 1,
    // fog banks: centre x, y, half width, half height
    fog: [[322, 540, 160, 135], [690, 680, 160, 115], [1046, 520, 112, 165], [1215, 272, 152, 122], [478, 352, 146, 122], [884, 318, 132, 175]],
    signs: [[140, 370], [322, 637], [680, 770], [1046, 645], [1212, 366], [478, 459], [884, 453], [132, 796], [1240, 792]],
    hits: [[62, 190, 156, 165], [232, 440, 190, 185], [590, 575, 180, 180], [972, 410, 120, 220], [1128, 180, 168, 172], [392, 285, 172, 160], [800, 215, 160, 225], [44, 650, 176, 132], [1150, 640, 182, 140], [632, 96, 150, 250]],
    flag: [6, 40, 660, 702], sky: 196,
    clouds: [[290, 44, 213, 9], [815, 30, 179, 7], [142, 33, 120, 5], [1000, 105, 107, 4], [517, 19, 87, 4], [452, 133, 96, 3], [-470, 58, 170, 7], [-210, 98, 110, 4], [1430, 28, 190, 7], [1690, 94, 120, 5]],
    blink: [[1212, 173, 5], [821.5, 174, 7]], eye: [1212, 279, 14.6, 5], gear: [1225.5, 564, 29, 26.5],
    panes: [[1012, 496, 31, 18, 4], [1049, 520, 31, 18, 4], [1012, 568, 31, 18, 4]], smoke: [887, 398]
  },
  phone: {
    id: 1, w: 480, h: 1480, lamp: [238.5, 1000], lampR: 32, beam: .62,
    fog: [[338, 360, 142, 112], [140, 532, 138, 100], [358, 688, 90, 135], [132, 845, 122, 110], [118, 1300, 122, 108], [362, 1255, 104, 158]],
    signs: [[128, 300], [350, 456], [138, 630], [356, 814], [120, 945], [118, 1390], [362, 1388]],
    hits: [[50, 165, 156, 122], [262, 315, 176, 128], [55, 490, 166, 126], [300, 610, 112, 190], [50, 780, 142, 150], [45, 1235, 146, 140], [290, 1150, 146, 224], null, null, [188, 955, 110, 220]],
    flag: [0, 0, 0, 0], sky: 120,
    clouds: [[52, 46, 118, 6], [214, 18, 90, 4], [384, 14, 72, 3]],
    blink: [[131, 761, 5], [302, 1127, 7]], eye: [131.5, 861.7, 13.8, 5], gear: null,
    panes: [[325, 671, 27, 16, 4], [359, 693, 27, 16, 4], [325, 738, 27, 16, 4]], smoke: [366, 1334]
  }
};
const BAY_NAMES = ["Science Dome", "Build Yard", "Number Peaks", "Tech Tower", "Robot Lab", "The Garage", "Launch Pad", "Schoolhouse", "Maker's Place"];

const BAY_FRAG = `precision highp float;
varying vec2 uv;
uniform sampler2D A,B,M,N;            // finished art, unlit art with a grey road, masks, noise

uniform vec4 art; uniform vec4 view;     // where the picture and the canvas lie on the map: x, y, width, height
 uniform float high; uniform vec2 lamp; uniform vec4 flag; uniform vec4 fogP[6]; uniform float fogA[6];
uniform float t,prog,lit,mood,lampR,beamK,turn;
float n1(vec2 p){return texture2D(N,p/512.).r;}
float n2(vec2 p){return texture2D(N,p/512.).g;}
float ca(vec2 p){return texture2D(N,p/512.).b;}
void main(){
  vec2 p=view.xy+uv*view.zw; vec3 m=texture2D(M,(p-art.xy)/art.zw).rgb; vec2 o=vec2(0.);
  // water: the picture itself ripples, only where it stays on water
  vec2 w=vec2(n2(p*vec2(1.5,2.8)+vec2(t*7.,t*3.))-.5,(n2(p*vec2(1.6,3.)+vec2(-t*6.,t*4.)+190.)-.5)*.7)*5.;
  if(m.r>.5&&texture2D(M,(p+w*1.4-art.xy)/art.zw).r>.9) o=w;
  // flag
  if(p.x>flag.x&&p.x<flag.y&&p.y>flag.z&&p.y<flag.w){float k=(flag.y-p.x)/(flag.y-flag.x);o.y+=sin(p.x*.28+t*4.)*2.2*k;}
  vec2 q=(p+o-art.xy)/art.zw; vec4 a=texture2D(A,q),b=texture2D(B,q);
  // road turns gold as far as the user has come
  float rp=(m.b*255.-6.)/49.;
  float onRoad=step(.015,m.b); float gold=1.-smoothstep(prog-.03,prog+.03,rp);
  a=mix(a,mix(b,a,gold),onRoad*step(prog,4.98));
  float ld=distance(p,lamp); a=mix(a,mix(b,a,lit),1.-smoothstep(lampR*.8,lampR,ld));
  vec3 c=a.rgb; float al=a.a;
  c+=vec3(1.,.8,.35)*onRoad*exp(-pow((rp-prog)*9.,2.))*.35*step(.05,prog)*step(prog,4.95)*fract(prog)*4.*(1.-fract(prog));
  // glints on the open water, calmer far out in front of the island
  float near=1.-.8*smoothstep(high*1.08,high*1.4,p.y);
  float g=ca(p*vec2(1.6,3.2)+vec2(t*8.,t*3.))*ca(p*vec2(1.3,2.9)+vec2(-t*6.,t*5.)+77.);
  c+=near*m.r*vec3(.9,1.,1.)*min(g*.7,.10)*smoothstep(high*.12,high*.45,p.y);
  // river slides, waterfall drops
  float fall=smoothstep(.62,.9,m.g),riv=smoothstep(.2,.4,m.g);
  float s1=n2(vec2(p.x*3.,p.y*1.5-t*26.)),s2=n2(vec2(p.x*9.,p.y*1.6-t*150.));
  c+=riv*(1.-fall)*(s1-.5)*.5; c+=fall*(s2-.5)*.75;
  // colder and dimmer until the light is back
  float gr=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(gr),c,.72)*vec3(.81,.88,1.),mood);
  // fog banks
  float d=0.; float top=0.; float fb=n1(p*vec2(1.5,2.2)+vec2(t*7.,0.))*.6+n1(p*vec2(3.1,4.4)+vec2(-t*11.,t*3.)+99.)*.4;
  for(int i=0;i<6;i++){vec2 e=(p-fogP[i].xy)/fogP[i].zw; float am=fogA[i]; e.x-=(1.-am)*sign(e.x)*.25; float k=length(e)+(fb-.5)*1.15+(1.-am)*1.6;
    float f=(1.-smoothstep(.70,1.28,k))*smoothstep(0.,.12,am); if(f>d){d=f;top=e.y;}}
  vec2 bp=p*vec2(2.1,2.7)+vec2(t*9.,t*1.5)+30.; float body=n1(bp)*.85+n1(bp*2.1+vec2(-t*9.,0.))*.15;
  float lt=clamp((n1(bp-vec2(26.,44.))*.85+n1(bp*2.1+vec2(-t*9.,0.)-vec2(26.,44.))*.15-body)*1.5+.68-top*.25,0.,1.);
  vec3 fc=mix(vec3(.70,.77,.88),vec3(.98,.985,1.),lt); d*=mix(.84,.95,smoothstep(.35,.65,body));
  // a thin mist over the bay
  float mist=near*mood*.34*smoothstep(.42,.75,n1(p*vec2(.9,2.2)+vec2(t*8.,0.)+200.))*(m.r*.7+.3);
  c=mix(c,vec3(.86,.91,.97),mist*al); c=mix(c,fc,d); al=max(al,d);
  // the lamp turns once every ten seconds; seen from above, so its circle is flattened
  if(lit>.01){vec2 l=p-lamp; float I=0.;
    for(int s=0;s<2;s++){float an=turn+float(s)*3.14159; vec2 dr=vec2(cos(an),sin(an)*.57); float L=length(dr); dr/=L;
      float u=dot(l,dr),v=abs(dot(l,vec2(-dr.y,dr.x))); float wd=5.+max(u,0.)*.13/max(L,.6);
      I+=smoothstep(wd,wd*.25,v)*smoothstep(0.,14.,u)*exp(-max(u,0.)/(210.*beamK*L))*(.62+.3*sin(an));}
    I=I*.8+exp(-ld*ld/900.)*.45+exp(-ld/60.)*.18; I*=lit; vec3 bc=vec3(1.,.95,.70); c+=bc*I*(1.-c*.45); al=max(al,min(I,1.));}
  gl_FragColor=vec4(min(c,vec3(al)),al);
}`;
const BAY_VERT = "attribute vec2 a;varying vec2 uv;void main(){uv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";

function makeBay(host, opt) {
  const D = BAY_MAPS[opt.phone ? "phone" : "desktop"], W = D.w, H = D.h, id = D.id, ART = D.art || [0, 0, W, H];
  const base = opt.base || ""; let st = opt.state, calm = !!opt.calm, dead = false, seen = true, clock = 3, last = 0, raf = 0;
  const now = { prog: 0, lit: 0, mood: 1, fog: [1, 1, 1, 1, 1, 1] }, goal = { fog: [] };
  const pc = (v, of) => (v / of * 100).toFixed(3) + "%";
  const box = (x, y, w, h) => `left:${pc(x, W)};top:${pc(y, H)};width:${pc(w, W)};height:${pc(h, H)}`;
  host.innerHTML = `<div class="bay${opt.phone ? " tall" : ""}" style="aspect-ratio:${W}/${H}">
    <div class="sky" style="height:${pc(D.sky + 44, H)}"></div>
    <div class="clouds">${D.clouds.map((c, i) => `<img alt="" src="${picUrl(`cloud${id}_${i % 6}`)}" style="${box(c[0], c[1], c[2], 0)};height:auto">`).join("")}</div>
    ${id ? "" : `<svg class="far" viewBox="0 0 1360 836" aria-hidden="true"><path d="M430 199L446 192 470 187 498 184 520 189 545 190 570 180 598 177 626 184 660 187 700 184 740 191 800 199zM860 199L890 190 916 187 934 193 960 176 990 173 1016 180 1040 192 1060 199z"/></svg>`}
    <div class="veil"></div><img class="poster" alt="" src="${base}${st.lit ? "a" : "b"}${id}.webp" style="${box(...ART)}"><canvas aria-hidden="true"></canvas>
    <div class="top">
      ${D.blink.map(b => `<i class="lampdot" style="${box(b[0] - 9, b[1] - 9, 18, 18)}"></i>`).join("")}
      <i class="lid" style="${box(D.eye[0] - D.eye[2], D.eye[1] - D.eye[2] * .82, D.eye[2] * 2, D.eye[2] * 1.64)}"></i>
      ${D.panes.map((b, i) => `<i class="pane" style="${box(b[0], b[1], b[2], b[3])};animation-delay:${-i * 5}s"></i>`).join("")}
      ${D.gear ? `<span class="gear" style="${box(...D.gear)}"><img alt="" src="${picUrl("gear")}"></span>` : ""}
      ${[0, 1, 2].map(i => `<i class="puff" style="${box(D.smoke[0] - 34 + i * 24, D.smoke[1] - 8, 26, 24)};animation-delay:${-i * 2.3}s"></i>`).join("")}
      ${D.hits.map((h, i) => h ? `<button class="hit" data-i="${i}" ${i === 9 ? "" : `tabindex="-1" aria-hidden="true"`} style="${box(...h)}"></button>` : "").join("")}
      ${D.signs.map((s, i) => `<button class="sign" data-i="${i}" style="left:${pc(s[0], W)};top:${pc(s[1], H)}"></button>`).join("")}
    </div></div>`;
  const root = host.firstElementChild, cv = root.querySelector("canvas"), $ = s => [...root.querySelectorAll(s)];
  const clouds = $(".clouds img"), dots = $(".lampdot"), lid = $(".lid")[0], signs = $(".sign"), veil = $(".veil")[0];

  function aim() {
    let n = 0; while (n < 5 && st.done[n]) n++;
    goal.prog = st.lit ? 5 : Math.min(n, 4); goal.lit = st.lit ? 1 : 0; goal.mood = st.lit ? 0 : 1 - st.done.filter(Boolean).length * .16;
    // banks 0-3 hide stops 2-5, banks 4-5 hide the two prizes
    goal.fog = [1, 2, 3, 4].map(i => st.open[i] ? 0 : 1).concat(st.prize.map(o => o ? 0 : 1));
  }
  function dress() {
    signs.forEach((b, i) => {
      const stop = i < 5, open = i > 6 || (stop ? st.open[i] : st.prize[i - 5]), done = stop && st.done[i], next = stop && i === st.next;
      b.className = "sign" + (open ? "" : " shut") + (next ? " next" : "") + (stop ? " stop" : "") + (done ? " done" : "");
      b.innerHTML = (stop ? `<b>${done ? `<svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11"/></svg>` : i + 1}</b>` : "") + (open ? `<span>${BAY_NAMES[i]}</span>` : "");
      b.style.visibility = !open && !stop ? "hidden" : ""; b.setAttribute("aria-label", open ? BAY_NAMES[i] + (done ? ", finished, open" : next ? ", your next stop" : ", open") : `Stop ${i + 1}, still in the fog`);
    });
    const lh = $(".hit").find(h => h.dataset.i === "9"); lh.hidden = !st.lit && st.next >= 0; lh.setAttribute("aria-label", st.lit ? "The lighthouse. Watch the ceremony again" : "The lighthouse. Switch on the light");
    dots[0].hidden = lid.hidden = !st.open[4]; dots[1].hidden = !st.prize[1]; $(".pane").forEach(p => p.hidden = !st.open[3]); $(".puff").forEach(p => p.hidden = !st.prize[1]);
    root.classList.toggle("calm", calm);
  }
  root.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b && opt.onPick) opt.onPick(+b.dataset.i); });
  function settle() { Object.assign(now, { prog: goal.prog, lit: goal.lit, mood: goal.mood, fog: goal.fog.slice() }); }

  // ---------- drawing ----------
  let paused = false, gl = null, U = {}, ready = false, res = Math.min(devicePixelRatio || 1, 1.5), slow = 0, frames = 0, spent = 0;
  const info = { mode: "loading", fps: 0, res };
  const pic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  // fetched first, so the graphics chip may read the picture even inside a sandboxed frame
  const load = src => fetch(src).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => { const u = URL.createObjectURL(b); return pic(u).finally(() => setTimeout(() => URL.revokeObjectURL(u), 5000)); }).catch(() => pic(src));
  function plain() { // no graphics chip: a still picture with soft fog patches
    info.mode = "still"; root.classList.add("plain"); cv.remove(); root.querySelector(".poster").remove(); const d = document.createElement("div"); d.className = "flat"; root.insertBefore(d, root.querySelector(".top"));
    drawPlain();
  }
  function drawPlain() { const d = root.querySelector(".flat"); if (d) d.innerHTML = `<img alt="" src="${base}${st.lit ? "a" : "b"}${id}.webp" style="${box(...ART)}">` + D.fog.map((f, i) => goal.fog[i] ? `<i style="${box(f[0] - f[2] * 1.15, f[1] - f[3] * 1.15, f[2] * 2.3, f[3] * 2.3)}"></i>` : "").join(""); }
  async function start() {
    gl = opt.noGL ? null : cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
    if (!gl || D.art && gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096) return plain();
    let pics; try { pics = await Promise.all([`a${id}.webp`, `b${id}.webp`, `mask${id}.png`, "noise.png"].map(f => load(base + f))); } catch (e) { return plain(); }
    if (dead) return;
    const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, BAY_VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, BAY_FRAG)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return plain();
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "a"), 2, gl.FLOAT, false, 0, 0);
    for (const n of ["A", "B", "M", "N", "art", "view", "high", "lamp", "flag", "fogP", "fogA", "t", "prog", "lit", "mood", "lampR", "beamK", "turn"]) U[n] = gl.getUniformLocation(pr, n);
    pics.forEach((im, i) => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, i < 2);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      const wrap = i === 3 ? gl.REPEAT : gl.CLAMP_TO_EDGE; for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, wrap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.uniform1i(U["ABMN"[i]], i);
    });
    gl.uniform4f(U.art, ...ART); gl.uniform1f(U.high, H); gl.uniform2f(U.lamp, ...D.lamp); gl.uniform4f(U.flag, ...D.flag); gl.uniform4fv(U.fogP, D.fog.flat()); gl.uniform1f(U.lampR, D.lampR); gl.uniform1f(U.beamK, D.beam);
    ready = true; info.mode = "moving"; fit(); paint(); root.classList.add("on"); wake();
  }
  function fit() { // the canvas covers what can be seen of the map: all of it, and on wide screens the island and sea around it
    if (!ready) return; const k = W / (root.clientWidth || 1), x = D.art ? root.offsetLeft : 0, cw = D.art ? host.clientWidth : root.clientWidth, ch = D.art ? host.clientHeight : root.clientHeight;
    const w = Math.max(1, Math.round(cw * res)), h = Math.max(1, Math.round(ch * res));
    if (D.art) cv.style.cssText = `left:${-x}px;top:0;width:${cw}px;height:${ch}px`;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); } gl.uniform4f(U.view, -x * k, 0, cw * k, ch * k); info.res = res;
  }
  function paint() {
    if (!ready) return; gl.uniform1f(U.t, clock); gl.uniform1f(U.turn, calm ? .32 : clock * Math.PI / 5); gl.uniform1f(U.prog, now.prog); gl.uniform1f(U.lit, now.lit); gl.uniform1f(U.mood, now.mood); gl.uniform1fv(U.fogA, now.fog);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function drift() { // clouds, sky
    clouds.forEach((c, i) => { const s = D.clouds[i], span = ART[2] + s[2] * 2, x = (s[0] - ART[0] + s[2] + clock * s[3] * .55) % span - s[2] + ART[0]; c.style.transform = `translateX(${(x - s[0]) / s[2] * 100}%)`; });
    veil.style.opacity = now.mood * .55;
  }
  const ease = (a, b, k) => Math.abs(b - a) < .002 ? b : a + (b - a) * k;
  function tick(ts) {
    raf = 0; if (dead || calm || paused || !seen || document.hidden) return; const gap = ts - last;
    if (gap < 30) { raf = requestAnimationFrame(tick); return; } // about 30 pictures a second is plenty
    const dt = Math.min(gap, 200) / 1000; last = ts; clock += dt;
    now.prog = Math.abs(goal.prog - now.prog) < dt * .6 ? goal.prog : now.prog + Math.sign(goal.prog - now.prog) * dt * .6;
    const k = 1 - Math.exp(-dt * .9); now.mood = ease(now.mood, goal.mood, k); now.lit = ease(now.lit, goal.lit, k); now.fog = now.fog.map((f, i) => ease(f, goal.fog[i], now.prog >= goal.prog - .25 || goal.fog[i] ? k : 0));
    drift(); paint();
    if (gap < 400) { frames++; spent += gap; } if (frames >= 45) { info.fps = Math.round(1000 * frames / spent); if (info.fps < 22 && res > .5) { res = Math.max(.5, res * .7); fit(); } else if (info.fps < 9 && res <= .5 && ++slow > 1) { calm = true; info.mode = "calm (slow device)"; dress(); settle(); paint(); return; } frames = spent = 0; }
    raf = requestAnimationFrame(tick);
  }
  function wake() { if (!raf && !calm && !paused && !dead && ready) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  const ro = new ResizeObserver(() => { fit(); paint(); root.style.setProperty("--k", root.clientWidth / W); }); ro.observe(root); ro.observe(host);
  const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }); io.observe(root);
  document.addEventListener("visibilitychange", wake);
  aim(); settle(); dress(); drift(); start().catch(() => { if (!dead && info.mode !== "still") { ready = false; plain(); } });
  return {
    info, W, H, freeze(t) { calm = true; cancelAnimationFrame(raf); raf = 0; clock = t; drift(); paint(); }, time(n) { const t0 = performance.now(); const px = new Uint8Array(4); for (let i = 0; i < n; i++) { clock += .033; paint(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return (performance.now() - t0) / n; },
    setState(s, jump) { st = s; aim(); if (jump || calm) settle(); dress(); drift(); drawPlain(); paint(); wake(); },
    pause(p) { paused = p; if (!p) wake(); },
    setCalm(c) { calm = c; if (c) settle(); dress(); drift(); paint(); wake(); },
    destroy() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", wake); if (gl) gl.getExtension("WEBGL_lose_context")?.loseContext(); host.innerHTML = ""; }
  };
}
