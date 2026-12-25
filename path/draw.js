/* Shared brushes: outlines, shading, glows, clouds, stars and a tree. Used by the five buildings, Mission Control and the Expedition stages. */
/* ===== Expedition art kit: shared drawings for Mission Control and the mission stages ===== */
const XA_INK="#1f2a44";
function xaRng(seed){let s=(seed>>>0)||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function xaRR(c,x,y,w,h,r,f,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(lw!==0){c.lineWidth=lw||3;c.strokeStyle=XA_INK;c.stroke()}}
function xaStroke(c,lw){c.lineWidth=lw||3;c.strokeStyle=XA_INK;c.lineJoin="round";c.lineCap="round";c.stroke()}
/* fill the current path, then shade inside it (dark band on the right, light band on the left) */
function xaFillShade(c,fill,x0,x1,y0,y1,dark,light){c.fillStyle=fill;c.fill();c.save();c.clip();const w=x1-x0;
  if(dark!==0){c.fillStyle=dark||"rgba(31,42,68,.16)";c.fillRect(x0+w*.66,y0,w*.4,y1-y0)}
  if(light!==0){c.fillStyle=light||"rgba(255,255,255,.4)";c.fillRect(x0+w*.1,y0,w*.12,y1-y0)}c.restore()}
function xaGlow(c,x,y,r,col){const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function xaStarPath(c,x,y,r,n){c.beginPath();for(let k=0;k<n*2;k++){const a=-Math.PI/2+k*Math.PI/n,rr=k%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath()}
/* twinkling stars */
function xaStars(c,W,H,n,t,seed){const R=xaRng(seed||7);for(let k=0;k<n;k++){const x=R()*W,y=R()*H,s=R(),tw=.55+.45*Math.sin((t||0)*2+k*1.7);c.globalAlpha=.35+.65*tw*s;c.fillStyle=s>.85?"#fff3c4":"#fff";
  if(s>.93){xaStarPath(c,x,y,3.2,4);c.fill()}else c.fillRect(x,y,s>.6?2.2:1.4,s>.6?2.2:1.4)}c.globalAlpha=1}
function xaCloud(c,x,y,s,a){c.save();c.globalAlpha=a==null?1:a;c.fillStyle="#fff";c.beginPath();[[0,0,22],[24,-10,26],[50,0,20],[26,6,22]].forEach(([dx,dy,r])=>{c.moveTo(x+dx*s+r*s,y+dy*s);c.arc(x+dx*s,y+dy*s,r*s,0,7)});c.fill();c.clip();
  c.fillStyle="rgba(170,200,235,.35)";c.fillRect(x-30*s,y+8*s,110*s,24*s);c.restore()}
/* planets: kind earth | mars | moon */
function xaPlanet(c,x,y,r,kind,t){c.save();
  if(kind==="earth")xaGlow(c,x,y,r*1.35,"rgba(120,190,255,.45)");
  c.beginPath();c.arc(x,y,r,0,7);const base=kind==="earth"?"#3a7bd5":kind==="mars"?"#d0541f":"#cfd3dc";c.fillStyle=base;c.fill();c.save();c.clip();
  if(kind==="earth"){c.fillStyle="#4fb043";[[-.35,-.2,.42,.28,.5],[.3,.25,.3,.22,-.4],[.1,-.55,.22,.12,.2],[-.2,.5,.2,.14,0]].forEach(([a,b,w,h,rot])=>{c.beginPath();c.ellipse(x+a*r,y+b*r,w*r,h*r,rot,0,7);c.fill()});
    c.fillStyle="rgba(255,255,255,.75)";c.beginPath();c.ellipse(x-.1*r,y+.05*r,.55*r,.08*r,-.2,0,7);c.fill();c.beginPath();c.ellipse(x+.25*r,y-.4*r,.35*r,.06*r,.1,0,7);c.fill()}
  else if(kind==="mars"){c.fillStyle="#b8441a";[[-.3,.1,.25],[.35,-.2,.18],[.1,.45,.2],[-.45,-.45,.12]].forEach(([a,b,rr])=>{c.beginPath();c.ellipse(x+a*r,y+b*r,rr*r,rr*r*.8,0,0,7);c.fill()});
    c.fillStyle="#f6e9e2";c.beginPath();c.ellipse(x,y-r*.92,r*.42,r*.16,0,0,7);c.fill()}
  else{c.fillStyle="#aeb4c2";[[-.3,-.2,.2],[.3,.2,.16],[.05,.5,.12]].forEach(([a,b,rr])=>{c.beginPath();c.arc(x+a*r,y+b*r,rr*r,0,7);c.fill()})}
  const sh=c.createRadialGradient(x-r*.45,y-r*.45,r*.1,x,y,r*1.05);sh.addColorStop(0,"rgba(255,255,255,.28)");sh.addColorStop(.55,"rgba(255,255,255,0)");sh.addColorStop(1,"rgba(10,10,40,.45)");c.fillStyle=sh;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
  c.beginPath();c.arc(x,y,r,0,7);xaStroke(c,Math.max(2,r/18));c.restore()}
/* Earth launch base sky and grass. gy = ground line */
function xaEarth(c,W,H,gy,o){o=o||{};const t=o.t||0;const sk=c.createLinearGradient(0,0,0,gy);sk.addColorStop(0,"#5fb6f5");sk.addColorStop(1,"#d8f0ff");c.fillStyle=sk;c.fillRect(0,0,W,H);
  if(o.sun){const [sx,sy]=o.sun;xaGlow(c,sx,sy,70,"rgba(255,240,170,.8)");c.beginPath();c.arc(sx,sy,24,0,7);c.fillStyle="#ffe270";c.fill();c.lineWidth=3;c.strokeStyle="#f5b82e";c.stroke()}
  (o.clouds||[]).forEach(([x,y,s],k)=>xaCloud(c,((x+t*(6+k*2))%(W+160))-60,y,s,.95));
  const hill=(base,amp,ph,span)=>{c.beginPath();c.moveTo(0,H);c.lineTo(0,base);for(let x=0;x<=W+10;x+=10)c.lineTo(x,base-Math.max(0,Math.sin(x/span+ph))*amp);c.lineTo(W,H);c.fill()};
  c.fillStyle="#bfe5b0";hill(gy-14,64,.8,120);c.fillStyle="#a2d98d";hill(gy-4,40,2.6,90);
  const gg=c.createLinearGradient(0,gy,0,H);gg.addColorStop(0,"#86cc6c");gg.addColorStop(1,"#62a84f");c.fillStyle=gg;c.fillRect(0,gy,W,H-gy);
  c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=2;c.beginPath();c.moveTo(0,gy);c.lineTo(W,gy);c.stroke();
  const R=xaRng(4);for(let k=0;k<26;k++){const x=R()*W,y=gy+14+R()*(H-gy-20),w=10+R()*14;c.beginPath();c.ellipse(x,y,w,w*.28,0,Math.PI,0);c.fillStyle="rgba(70,140,55,.35)";c.fill()}for(let k=0;k<14;k++){const x=R()*W,y=gy+12+R()*(H-gy-18);[[-4,"#f4f6fb"],[0,"#ffc93c"]].forEach(([o,col])=>{});c.fillStyle=k%3?"#fff":"#ffd23f";for(let j=0;j<5;j++){c.beginPath();c.arc(x+Math.cos(j*1.256)*2.6,y+Math.sin(j*1.256)*2.6,1.8,0,7);c.fill()}c.fillStyle="#ffb000";c.beginPath();c.arc(x,y,1.4,0,7);c.fill()}}
function xaTree(c,x,y,s,kind){c.save();c.translate(x,y);c.scale(s,s);c.lineJoin="round";c.lineCap="round";
  c.beginPath();c.ellipse(2,1,22,4,0,0,7);c.fillStyle="rgba(30,70,30,.22)";c.fill();
  c.beginPath();c.moveTo(-5,0);c.quadraticCurveTo(-3,-14,-4,-26);c.lineTo(4,-26);c.quadraticCurveTo(3,-14,5,0);c.closePath();c.fillStyle="#8a5a32";c.fill();xaStroke(c,2.5);c.strokeStyle="rgba(255,255,255,.25)";c.lineWidth=1.5;c.beginPath();c.moveTo(-2,-4);c.lineTo(-2,-20);c.stroke();
  if(kind==="pine"){const tiers=[[-26,22],[-40,17],[-52,12]];
    tiers.forEach(([ty,w])=>{c.beginPath();c.moveTo(-w,ty+4);c.quadraticCurveTo(0,ty-22,w,ty+4);c.quadraticCurveTo(0,ty+9,-w,ty+4);c.closePath();c.fillStyle="#3f9a4a";c.fill();c.save();c.clip();c.fillStyle="rgba(10,50,20,.22)";c.fillRect(w*.2,ty-26,w,34);c.fillStyle="rgba(255,255,255,.18)";c.fillRect(-w*.6,ty-26,w*.25,34);c.restore();xaStroke(c,2.5)});c.restore();return}
  const blobs=[[0,-44,17],[-13,-34,13],[13,-34,13],[-6,-52,11],[8,-50,11]];
  /* outline first (thick), then fills on top: a clean single silhouette */
  c.lineWidth=5;c.strokeStyle=XA_INK;blobs.forEach(([bx,by,r])=>{c.beginPath();c.arc(bx,by,r,0,7);c.stroke()});
  blobs.forEach(([bx,by,r])=>{c.beginPath();c.arc(bx,by,r,0,7);c.fillStyle="#4fae4a";c.fill()});
  blobs.forEach(([bx,by,r])=>{c.beginPath();c.arc(bx+r*.28,by+r*.3,r*.72,0,7);c.fillStyle="rgba(30,95,40,.35)";c.fill()});
  blobs.forEach(([bx,by,r])=>{c.beginPath();c.arc(bx-r*.32,by-r*.35,r*.42,0,7);c.fillStyle="rgba(190,240,150,.45)";c.fill()});
  c.restore()}
