/* Drifting fog over a picture: Fog(host, {still}) -> {to(amount 0..1, seconds), tint(night), stop()}.
   Soft noise drawn on the graphics chip; where that is missing it falls back to a plain veil. */
"use strict";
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
