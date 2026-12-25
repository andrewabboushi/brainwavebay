/* Expedition art: every place, person and machine that Mission Control and the stages draw. Needs path/draw.js. */
/* lumpy rock seen from the side, sitting on y */
function xaRock(c,x,y,r,seed,col){const R=xaRng(seed||3),n=9,pts=[];for(let k=0;k<n;k++){const a=Math.PI+k*Math.PI/(n-1),rr=r*(.78+R()*.3);pts.push([x+Math.cos(a)*rr*1.15,y+Math.sin(a)*rr*.85])}
  c.beginPath();c.ellipse(x+r*.2,y+1,r*1.2,r*.22,0,0,7);c.fillStyle="rgba(60,20,8,.22)";c.fill();
  c.beginPath();pts.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();xaFillShade(c,col||"#8a4a2e",x-r*1.2,x+r*1.2,y-r,y,"rgba(40,10,0,.25)","rgba(255,220,190,.25)");xaStroke(c,Math.max(2,r/6))}
/* crater on the ground (flattened) */
function xaCrater(c,x,y,r,col){c.beginPath();c.ellipse(x,y,r,r*.32,0,0,7);c.fillStyle=col||"rgba(120,40,12,.45)";c.fill();c.beginPath();c.ellipse(x,y+r*.06,r*.78,r*.22,0,Math.PI,0);c.fillStyle="rgba(70,20,5,.35)";c.fill();
  c.beginPath();c.ellipse(x,y,r,r*.32,0,.1,Math.PI-.1);c.strokeStyle="rgba(255,210,170,.5)";c.lineWidth=2;c.stroke()}
/* Mars landscape. gy = ground line. opts: {seed,sun,earth,phobos,t,night} */
function xaMars(c,W,H,gy,o){o=o||{};const R=xaRng(o.seed||11),t=o.t||0,night=o.night;
  const sk=c.createLinearGradient(0,0,0,gy);if(night){sk.addColorStop(0,"#140f33");sk.addColorStop(.7,"#2b1f55");sk.addColorStop(1,"#6b3a5e")}else{sk.addColorStop(0,"#e48a5d");sk.addColorStop(.55,"#f4b285");sk.addColorStop(1,"#fbdcbd")}
  c.fillStyle=sk;c.fillRect(0,0,W,H);
  if(night)xaStars(c,W,gy-40,70,t,5);
  if(o.sun){const [sx,sy]=o.sun;xaGlow(c,sx,sy,60,"rgba(255,250,230,.75)");c.beginPath();c.arc(sx,sy,15,0,7);c.fillStyle="#fffbea";c.fill()}
  if(o.phobos){const [px,py]=o.phobos;c.save();c.translate(px,py);c.rotate(.4);c.beginPath();c.ellipse(0,0,11,8,0,0,7);c.fillStyle="#b9a89c";c.fill();c.fillStyle="#9c8a7e";c.beginPath();c.arc(-3,-1,2.6,0,7);c.arc(4,2,1.8,0,7);c.fill();c.restore()}
  if(o.earth){const [ex,ey]=o.earth;xaGlow(c,ex,ey,16,"rgba(160,210,255,.9)");c.beginPath();c.arc(ex,ey,4.5,0,7);c.fillStyle="#7fc1ff";c.fill()}
  /* far mountains */
  const ridge=(base,amp,col,seed,step)=>{const r=xaRng(seed);c.beginPath();c.moveTo(0,H);c.lineTo(0,base);for(let x=0;x<=W+step;x+=step){c.lineTo(x,base-r()*amp-(Math.sin(x/170+seed)*amp*.35))}c.lineTo(W,H);c.closePath();c.fillStyle=col;c.fill()};
  ridge(gy-70,58,night?"#4a2c4f":"#eaa985",3,46);ridge(gy-42,40,night?"#5a2f45":"#dd8b62",9,38);
  /* mesa */
  c.fillStyle=night?"#62303f":"#d27a50";c.beginPath();c.moveTo(W*.58,gy-30);c.lineTo(W*.61,gy-78);c.lineTo(W*.7,gy-80);c.lineTo(W*.73,gy-30);c.closePath();c.fill();
  c.strokeStyle=night?"rgba(255,255,255,.06)":"rgba(255,235,210,.35)";c.lineWidth=2;c.beginPath();c.moveTo(W*.612,gy-64);c.lineTo(W*.712,gy-64);c.moveTo(W*.62,gy-50);c.lineTo(W*.72,gy-50);c.stroke();
  /* dunes */
  c.fillStyle=night?"#6e2d22":"#cd6235";c.beginPath();c.moveTo(0,gy-14);c.quadraticCurveTo(W*.2,gy-40,W*.42,gy-18);c.quadraticCurveTo(W*.7,gy+4,W,gy-24);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  /* ground */
  const gg=c.createLinearGradient(0,gy-6,0,H);gg.addColorStop(0,night?"#7a2c14":"#c2501f");gg.addColorStop(1,night?"#4f1a0b":"#94360f");c.fillStyle=gg;c.beginPath();c.moveTo(0,gy);c.quadraticCurveTo(W*.5,gy-10,W,gy);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  c.strokeStyle=night?"rgba(255,180,140,.12)":"rgba(255,200,160,.35)";c.lineWidth=2;c.beginPath();c.moveTo(0,gy);c.quadraticCurveTo(W*.5,gy-10,W,gy);c.stroke();
  /* ground details */
  (o.craters||[]).forEach(([x,y,r])=>xaCrater(c,x,y,r,night?"rgba(40,10,4,.5)":null));
  for(let k=0;k<(o.pebbles==null?46:o.pebbles);k++){const x=R()*W,y=gy+8+R()*(H-gy-10),s=1.5+R()*3.5*(y-gy)/(H-gy+1)+R()*1.5;c.beginPath();c.ellipse(x,y,s*1.4,s,0,0,7);c.fillStyle=night?"rgba(30,8,4,.5)":"rgba(110,36,10,.5)";c.fill();c.beginPath();c.ellipse(x-s*.3,y-s*.35,s*.6,s*.35,0,0,7);c.fillStyle=night?"rgba(255,180,140,.12)":"rgba(255,200,160,.45)";c.fill()}}
/* rocket: (x,y) = bottom of the nozzle. o: {flame,t,legs,hatch,crate,body,throttle} */
function xaFlame(c,x,y,len,t,w){const f=1+Math.sin(t*38)*.08+Math.sin(t*61)*.06,L=len*f;w=w||14;c.save();
  const gr=c.createLinearGradient(0,y,0,y+L);gr.addColorStop(0,"#fff6c8");gr.addColorStop(.25,"#ffd23f");gr.addColorStop(.7,"#ff7b39");gr.addColorStop(1,"rgba(255,90,40,0)");
  c.fillStyle=gr;c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x-w*.9,y+L*.45,x,y+L);c.quadraticCurveTo(x+w*.9,y+L*.45,x+w,y);c.closePath();c.fill();
  c.fillStyle="#fffbe6";c.beginPath();c.moveTo(x-w*.45,y);c.quadraticCurveTo(x-w*.3,y+L*.3,x,y+L*.45);c.quadraticCurveTo(x+w*.3,y+L*.3,x+w*.45,y);c.closePath();c.fill();c.restore()}
function xaRocket(c,x,y,sc,o){o=o||{};const t=o.t||0,red="#e2552b",body=o.body||"#f4f6fb";c.save();c.translate(x,y);c.scale(sc,sc);c.lineJoin="round";
  if(o.flame)xaFlame(c,0,0,o.flame,t,13);
  if(o.legs){c.strokeStyle=XA_INK;c.lineWidth=4;c.beginPath();c.moveTo(-18,-30);c.lineTo(-34,4);c.moveTo(18,-30);c.lineTo(34,4);c.stroke();c.strokeStyle="#9aa3b8";c.lineWidth=2.5;c.stroke();xaRR(c,-42,2,16,5,2,"#5a6278",2);xaRR(c,26,2,16,5,2,"#5a6278",2)}
  /* nozzle */
  c.beginPath();c.moveTo(-9,-16);c.lineTo(9,-16);c.lineTo(14,0);c.lineTo(-14,0);c.closePath();xaFillShade(c,"#7d879e",-14,14,-16,0);xaStroke(c,3);
  /* fins (back pair) */
  [-1,1].forEach(s=>{c.beginPath();c.moveTo(s*19,-58);c.quadraticCurveTo(s*40,-40,s*40,-6);c.lineTo(s*19,-18);c.closePath();c.fillStyle=red;c.fill();c.save();c.clip();c.fillStyle=s>0?"rgba(60,10,0,.25)":"rgba(255,255,255,.22)";c.fillRect(s>0?28:-40,-60,12,60);c.restore();xaStroke(c,3)});
  /* body */
  c.beginPath();c.moveTo(-20,-14);c.lineTo(-20,-104);c.quadraticCurveTo(-19,-138,0,-156);c.quadraticCurveTo(19,-138,20,-104);c.lineTo(20,-14);c.quadraticCurveTo(0,-10,-20,-14);c.closePath();
  c.fillStyle=body;c.fill();c.save();c.clip();
  /* nose cone */
  c.fillStyle=red;c.fillRect(-22,-160,44,58);c.fillStyle="rgba(255,255,255,.25)";c.fillRect(-13,-150,5,46);
  /* bands */
  c.fillStyle=red;c.fillRect(-22,-34,44,7);c.fillStyle=XA_INK;c.fillRect(-22,-104,44,3);
  /* side shading */
  c.fillStyle="rgba(31,42,68,.13)";c.fillRect(8,-160,14,150);c.fillStyle="rgba(255,255,255,.7)";c.fillRect(-14,-100,4,84);c.restore();
  c.beginPath();c.moveTo(-20,-14);c.lineTo(-20,-104);c.quadraticCurveTo(-19,-138,0,-156);c.quadraticCurveTo(19,-138,20,-104);c.lineTo(20,-14);c.quadraticCurveTo(0,-10,-20,-14);c.closePath();xaStroke(c,3.2);
  /* rivets */
  c.fillStyle="rgba(31,42,68,.35)";for(let k=0;k<4;k++){c.beginPath();c.arc(-12+k*8,-40,1.3,0,7);c.fill()}
  /* window */
  c.beginPath();c.arc(0,-68,12,0,7);c.fillStyle="#cfd6e4";c.fill();xaStroke(c,3);const wg=c.createLinearGradient(-8,-76,8,-60);wg.addColorStop(0,"#bff6ff");wg.addColorStop(1,"#3aa7d8");c.beginPath();c.arc(0,-68,8,0,7);c.fillStyle=wg;c.fill();xaStroke(c,2);
  c.strokeStyle="#fff";c.lineWidth=2.2;c.beginPath();c.arc(0,-68,5,3.6,4.6);c.stroke();
  /* cargo hatch */
  if(o.hatch!=null){xaRR(c,-11,-98,22,13,3,o.hatch>0?"#2b3550":"#dfe4ee",2);if(o.hatch<0){c.beginPath();c.arc(0,-91.5,3,0,7);c.fillStyle="#22c3a6";c.fill()}}
  /* star emblem */
  xaStarPath(c,0,-48,6,5);c.fillStyle="#ffc93c";c.fill();c.lineWidth=1.5;c.strokeStyle=XA_INK;c.stroke();
  /* centre fin */
  xaRR(c,-3,-40,6,26,3,red,2.4);
  c.restore()}
/* smoke puffs around a launch; k grows 0..1 */
function xaSmoke(c,x,y,k,t){c.save();for(let j=0;j<9;j++){const s=(j%2?1:-1),d=(18+j*12)*Math.min(1,k*1.6),r=(14+j*3)*(.5+k);c.globalAlpha=Math.max(0,.85-k*.5-j*.03);c.beginPath();c.arc(x+s*d,y-4-Math.sin(j+t)*3-j*1.5*k,r,0,7);c.fillStyle=j%3?"#f2f2f5":"#dcdde6";c.fill()}c.restore()}
/* supply crate: (x,y) = bottom centre. o: {open,tag,label} */
function xaCrate(c,x,y,s,o){o=o||{};c.save();c.translate(x,y);c.scale(s,s);const w=56,h=42;
  c.beginPath();c.ellipse(4,1,w*.55,4,0,0,7);c.fillStyle="rgba(40,10,0,.18)";c.fill();
  if(o.open){c.save();c.translate(w/2+2,0);c.rotate(-1.25);xaRR(c,0,-2,w*.85,7,2,"#b9773a",2.5);c.restore()}
  c.beginPath();c.roundRect(-w/2,-h,w,h,4);xaFillShade(c,"#cf9150",-w/2,w/2,-h,0,"rgba(80,30,0,.18)","rgba(255,240,200,.25)");xaStroke(c,3);
  c.strokeStyle="#a86d34";c.lineWidth=2;c.beginPath();c.moveTo(-w/2+3,-h*.66);c.lineTo(w/2-3,-h*.66);c.moveTo(-w/2+3,-h*.33);c.lineTo(w/2-3,-h*.33);c.stroke();
  c.beginPath();c.moveTo(-w/2+4,-4);c.lineTo(w/2-4,-h+4);c.stroke();
  [[-w/2,-h],[w/2-8,-h],[-w/2,-8],[w/2-8,-8]].forEach(([a,b])=>xaRR(c,a,b,8,8,2,"#8d96ab",1.6));
  if(o.open){xaRR(c,-w/2+4,-h-3,w-8,6,2,"#3a2412",0)}else{xaRR(c,-w/2-2,-h-4,w+4,7,3,"#b9773a",2.5)}
  if(o.label!==false){c.font="900 10px Nunito, sans-serif";c.textAlign="center";c.fillStyle="rgba(90,40,10,.75)";c.fillText("MARS",0,-h*.42);c.textAlign="left"}
  if(o.tag){c.beginPath();c.arc(w/2-6,-h+12,7,0,7);c.fillStyle="#22c3a6";c.fill();xaStroke(c,2);c.strokeStyle="#fff";c.lineWidth=2;c.beginPath();c.moveTo(w/2-9,-h+12);c.lineTo(w/2-6,-h+15);c.lineTo(w/2-2,-h+9);c.stroke()}
  c.restore()}
/* teddy bear sitting at (x,y) */
function xaTeddy(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);const b="#c98a4b";
  [[-8,-2,5],[8,-2,5]].forEach(([a,bb,r])=>{c.beginPath();c.arc(a,bb,r,0,7);c.fillStyle=b;c.fill();xaStroke(c,1.8)});
  c.beginPath();c.ellipse(0,-9,9,10,0,0,7);c.fillStyle=b;c.fill();xaStroke(c,1.8);c.beginPath();c.ellipse(0,-7,5,6,0,0,7);c.fillStyle="#e8b985";c.fill();
  [[-7,-26],[7,-26]].forEach(([a,bb])=>{c.beginPath();c.arc(a,bb,4,0,7);c.fillStyle=b;c.fill();xaStroke(c,1.8)});
  c.beginPath();c.arc(0,-21,8.5,0,7);c.fillStyle=b;c.fill();xaStroke(c,1.8);c.beginPath();c.ellipse(0,-18,4,3,0,0,7);c.fillStyle="#e8b985";c.fill();
  c.fillStyle=XA_INK;c.beginPath();c.arc(-3,-23,1.3,0,7);c.arc(3,-23,1.3,0,7);c.arc(0,-19,1.4,0,7);c.fill();c.restore()}
/* rover seen from the side: (x,y) = ground under the middle wheel. o: {ice,spin,dir,t} */
function xaRover(c,x,y,s,o){o=o||{};c.save();c.translate(x,y);c.scale(s*(o.dir||1),s);const sp=o.spin||0,t=o.t||0;
  c.beginPath();c.ellipse(0,1,46,4,0,0,7);c.fillStyle="rgba(40,10,0,.2)";c.fill();
  /* rocker arms */
  c.strokeStyle=XA_INK;c.lineWidth=5;c.lineJoin="round";c.beginPath();c.moveTo(-30,-11);c.lineTo(-14,-26);c.lineTo(2,-11);c.moveTo(-14,-26);c.lineTo(20,-26);c.lineTo(30,-11);c.stroke();c.strokeStyle="#9aa3b8";c.lineWidth=2.5;c.stroke();
  /* wheels */
  [-30,0,30].forEach(wx=>{c.beginPath();c.arc(wx,-11,11,0,7);c.fillStyle="#3a4256";c.fill();xaStroke(c,2.6);c.save();c.translate(wx,-11);c.rotate(sp);c.strokeStyle="#cfd6e4";c.lineWidth=2;for(let k=0;k<3;k++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(-7,0);c.lineTo(7,0);c.stroke()}
    c.restore();c.beginPath();c.arc(wx,-11,3.5,0,7);c.fillStyle="#e9eef6";c.fill();xaStroke(c,1.5);
    c.strokeStyle="rgba(255,255,255,.18)";c.lineWidth=2;c.beginPath();c.arc(wx,-11,9,3.6,4.6);c.stroke()});
  /* body */
  c.beginPath();c.roundRect(-36,-46,72,20,7);xaFillShade(c,"#4cc9f0",-36,36,-46,-26,"rgba(20,60,110,.2)","rgba(255,255,255,.35)");xaStroke(c,3);
  c.strokeStyle="rgba(31,42,68,.35)";c.lineWidth=1.5;c.beginPath();c.moveTo(-10,-44);c.lineTo(-10,-28);c.moveTo(14,-44);c.lineTo(14,-28);c.stroke();
  c.fillStyle="#ffc93c";c.beginPath();c.moveTo(-4,-41);c.lineTo(-7,-35);c.lineTo(-3,-35);c.lineTo(-6,-29);c.lineTo(2,-37);c.lineTo(-2,-37);c.lineTo(1,-41);c.closePath();c.fill();
  /* solar deck */
  xaRR(c,-40,-53,58,7,2,"#2b3a73",2.2);c.strokeStyle="rgba(159,247,255,.55)";c.lineWidth=1;c.beginPath();for(let k=1;k<6;k++){c.moveTo(-40+k*9.7,-52);c.lineTo(-40+k*9.7,-47)}c.stroke();
  /* ice bin */
  if(o.ice){xaRR(c,-36,-66,30,14,3,"#dfe4ee",2.2);c.fillStyle="#9ff7ff";[[-30,-66],[-22,-68],[-14,-66]].forEach(([a,b])=>{c.beginPath();c.moveTo(a,b);c.lineTo(a+4,b-7);c.lineTo(a+8,b);c.closePath();c.fill();c.lineWidth=1.4;c.strokeStyle=XA_INK;c.stroke()})}
  /* antenna */
  c.strokeStyle=XA_INK;c.lineWidth=2.5;c.beginPath();c.moveTo(10,-53);c.lineTo(6,-74);c.stroke();c.beginPath();c.arc(6,-76,3.5,0,7);c.fillStyle=Math.sin(t*4)>0?"#ff6b6b":"#ffb0b0";c.fill();xaStroke(c,1.5);
  /* mast + camera head with Bolt eyes */
  xaRR(c,22,-80,6,34,2,"#9aa3b8",2.2);c.beginPath();c.roundRect(14,-98,30,20,7);xaFillShade(c,"#f4f6fb",14,44,-98,-78);xaStroke(c,2.6);
  [[24,-88],[35,-88]].forEach(([a,b])=>{c.beginPath();c.arc(a,b,4.2,0,7);c.fillStyle="#fff";c.fill();xaStroke(c,1.6);c.beginPath();c.arc(a+1.4,b,2,0,7);c.fillStyle=XA_INK;c.fill()});
  c.restore()}
/* astronaut: (x,y) = feet. o: {col,t,wave,dir} */
function xaAstro(c,x,y,s,o){o=o||{};const t=o.t||0,col=o.col||"#ff9f1c";c.save();c.translate(x,y);c.scale(s*(o.dir||1),s);
  c.beginPath();c.ellipse(0,1,14,3,0,0,7);c.fillStyle="rgba(40,10,0,.2)";c.fill();
  xaRR(c,-15,-40,9,20,3,"#cfd6e4",2.2);
  [[-9,-16],[1,-16]].forEach(([a,b])=>{xaRR(c,a,b,8,15,3,"#f4f6fb",2.2);xaRR(c,a-1,b+10,10,6,2,"#5a6278",2)});
  c.beginPath();c.roundRect(-11,-38,22,24,8);xaFillShade(c,"#f4f6fb",-11,11,-38,-14);xaStroke(c,2.4);c.fillStyle=col;c.fillRect(-10,-22,20,4);xaRR(c,-5,-33,10,7,2,"#dfe4ee",1.5);c.fillStyle="#22c3a6";c.fillRect(-3,-31,2,2);c.fillStyle="#ff6b6b";c.fillRect(1,-31,2,2);
  /* arms */
  xaRR(c,-15,-36,6,16,3,"#f4f6fb",2.2);c.save();c.translate(11,-34);c.rotate(o.wave?-2.3+Math.sin(t*6)*.45:.15);xaRR(c,-3,0,6,16,3,"#f4f6fb",2.2);c.beginPath();c.arc(0,17,3.5,0,7);c.fillStyle=col;c.fill();xaStroke(c,1.5);c.restore();
  /* helmet */
  c.beginPath();c.arc(0,-48,13,0,7);xaFillShade(c,"#f4f6fb",-13,13,-61,-35);xaStroke(c,2.6);
  const vg=c.createLinearGradient(-6,-56,8,-40);vg.addColorStop(0,"#5a7bd6");vg.addColorStop(1,"#1b1440");c.beginPath();c.ellipse(2,-48,9,7.5,0,0,7);c.fillStyle=vg;c.fill();xaStroke(c,1.8);
  c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=2;c.beginPath();c.arc(2,-48,5,3.7,4.6);c.stroke();
  c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(-6,-60);c.lineTo(-9,-67);c.stroke();c.beginPath();c.arc(-9,-68,2.4,0,7);c.fillStyle=col;c.fill();
  c.restore()}
/* greenhouse dome: (x,y) = ground centre, radius r. grow 0..1, o: {lights,t,pot} */
function xaDome(c,x,y,r,grow,o){o=o||{};c.save();c.translate(x,y);const t=o.t||0;
  xaRR(c,-r-8,-10,r*2+16,12,4,"#9aa3b8",2.6);
  /* inside */
  c.save();c.beginPath();c.arc(0,-8,r,Math.PI,0);c.closePath();c.clip();
  c.fillStyle="rgba(210,240,255,.5)";c.fillRect(-r,-r-8,r*2,r);
  if(o.lights!==false&&grow>0)xaGlow(c,0,-r*.45,r*.95,"rgba(255,130,215,.28)");
  xaRR(c,-r*.82,-22,r*1.64,13,4,"#5a3a1e",2);
  const n=Math.max(3,Math.round(r/16));for(let k=0;k<n;k++){const px=-r*.7+k*(r*1.4/(n-1)),h=(6+r*.5*grow)*(.85+.15*Math.sin(k*2.3));
    c.strokeStyle="#2f8a2a";c.lineWidth=Math.max(2,r/26);c.lineCap="round";c.beginPath();c.moveTo(px,-22);c.lineTo(px+Math.sin(t+k)*1.5,-22-h);c.stroke();
    const leaves=Math.min(4,Math.floor(h/(r*.12))+1);for(let j=1;j<=leaves;j++){const ly=-22-h*j/(leaves+.4),sd=j%2?1:-1;c.beginPath();c.ellipse(px+sd*r*.07,ly,r*.08,r*.04,sd*-.5,0,7);c.fillStyle=j%2?"#3fae3a":"#5bc24f";c.fill();c.lineWidth=1.2;c.strokeStyle=XA_INK;c.stroke()}}
  if(o.pot&&grow>.7){for(let k=0;k<o.pot;k++){const px=-r*.75+((k*37)%100)/100*r*1.5;c.beginPath();c.ellipse(px,-15,r*.05,r*.035,.2,0,7);c.fillStyle="#d9a35a";c.fill();c.lineWidth=1.2;c.strokeStyle=XA_INK;c.stroke()}}
  /* lamps */
  for(let k=-1;k<=1;k++){xaRR(c,k*r*.42-r*.1,-r*.72+Math.abs(k)*r*.14,r*.2,r*.06,2,"#5a6278",1.5);if(grow>0){c.fillStyle="rgba(255,160,230,.85)";c.fillRect(k*r*.42-r*.08,-r*.72+Math.abs(k)*r*.14+r*.05,r*.16,2)}}
  c.restore();
  /* frame */
  c.strokeStyle="rgba(31,42,68,.45)";c.lineWidth=Math.max(1.5,r/45);for(let k=1;k<6;k++){const a=Math.PI+k*Math.PI/6;c.beginPath();c.moveTo(Math.cos(a)*r*.55,-8+Math.sin(a)*r*.55);c.lineTo(Math.cos(a)*r,-8+Math.sin(a)*r);c.stroke()}
  c.beginPath();c.arc(0,-8,r*.55,Math.PI,0);c.stroke();for(let k=1;k<4;k++){const a=Math.PI+k*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*r*.55,-8+Math.sin(a)*r*.55);c.lineTo(0,-8);c.stroke()}
  /* glass glare */
  c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=Math.max(3,r/14);c.lineCap="round";c.beginPath();c.arc(0,-8,r*.84,Math.PI*1.12,Math.PI*1.32);c.stroke();c.lineWidth=Math.max(2,r/26);c.beginPath();c.arc(0,-8,r*.84,Math.PI*1.38,Math.PI*1.43);c.stroke();
  c.beginPath();c.arc(0,-8,r,Math.PI,0);xaStroke(c,Math.max(3,r/18));
  /* airlock */
  c.beginPath();c.roundRect(r*.78,-r*.42,r*.36,r*.42,[r*.1,r*.1,0,0]);xaFillShade(c,"#dfe4ee",r*.78,r*1.14,-r*.42,0);xaStroke(c,2.4);c.beginPath();c.arc(r*.96,-r*.26,r*.07,0,7);c.fillStyle="#9ff7ff";c.fill();xaStroke(c,1.5);
  c.restore()}
/* radio dish: (x,y) = ground. up 0..1 raises it. o: {aim,t} */
function xaDish(c,x,y,s,up,o){o=o||{};const t=o.t||0,aim=o.aim==null?-.6:o.aim;c.save();c.translate(x,y);c.scale(s,s);const H=46*up;
  c.strokeStyle=XA_INK;c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(-20,0);c.lineTo(0,-H*.55);c.lineTo(20,0);c.moveTo(0,0);c.lineTo(0,-H);c.stroke();c.strokeStyle="#cfd6e4";c.lineWidth=2.5;c.stroke();
  xaRR(c,-10,-4,20,6,2,"#5a6278",2);
  if(up>.05){c.save();c.translate(0,-H-4);c.rotate(aim);c.beginPath();c.moveTo(-34,0);c.quadraticCurveTo(0,30,34,0);c.closePath();const dg=c.createLinearGradient(0,0,0,20);dg.addColorStop(0,"#ffffff");dg.addColorStop(1,"#b9c3d6");c.fillStyle=dg;c.fill();xaStroke(c,2.8);
    c.beginPath();c.ellipse(0,0,34,6,0,0,7);c.fillStyle="#e9eef6";c.fill();xaStroke(c,2.4);c.strokeStyle="rgba(31,42,68,.25)";c.lineWidth=1.2;c.beginPath();c.ellipse(0,0,22,3.6,0,0,7);c.stroke();
    c.strokeStyle=XA_INK;c.lineWidth=2.2;c.beginPath();c.moveTo(-20,0);c.lineTo(0,-24);c.lineTo(20,0);c.stroke();c.beginPath();c.arc(0,-25,3.5,0,7);c.fillStyle=Math.sin(t*5)>0?"#ff6b6b":"#ffd0d0";c.fill();xaStroke(c,1.5);c.restore()}
  c.restore()}
/* signal rings flowing from (x0,y0) to (x1,y1), k 0..1 */
function xaSignal(c,x0,y0,x1,y1,k,n){c.save();const a=Math.atan2(y1-y0,x1-x0);for(let j=0;j<(n||5);j++){const u=k*1.5-j*.12;if(u<=0||u>=1)continue;const px=x0+(x1-x0)*u,py=y0+(y1-y0)*u;c.globalAlpha=1-u*.6;c.strokeStyle="#9ff7ff";c.lineWidth=3;c.beginPath();c.arc(px,py,10,a-.9,a+.9);c.stroke();c.beginPath();c.arc(px,py,5,a-.9,a+.9);c.stroke()}c.restore()}
/* waving flag: (x,y) = foot of pole */
function xaFlag(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);t=t||0;xaRR(c,-3,-96,6,96,2,"#9aa3b8",2);c.beginPath();c.arc(0,-98,4,0,7);c.fillStyle="#ffc93c";c.fill();xaStroke(c,1.6);
  const wv=k=>Math.sin(t*3+k*.12)*3*k/60;c.beginPath();c.moveTo(3,-92);for(let k=0;k<=60;k+=6)c.lineTo(3+k,-92+wv(k));for(let k=60;k>=0;k-=6)c.lineTo(3+k,-56+wv(k));c.closePath();xaFillShade(c,"#ffc93c",3,63,-96,-52,"rgba(150,80,0,.15)",0);xaStroke(c,2.6);
  c.beginPath();c.arc(33,-74+wv(30),10,0,7);c.fillStyle="#c1440e";c.fill();xaStroke(c,1.8);xaStarPath(c,33,-74+wv(30),5,5);c.fillStyle="#fff";c.fill();c.restore()}
/* ice cave in a cliff. Cliff spans x..W, cave mouth centred at mx. */
function xaCave(c,x,W,gy,mx,t){c.save();c.beginPath();c.moveTo(x,gy);c.lineTo(x+14,gy-60);c.lineTo(x+40,gy-96);c.lineTo(x+72,gy-118);c.lineTo(x+110,gy-128);c.lineTo(W,gy-140);c.lineTo(W,gy+8);c.closePath();xaFillShade(c,"#9a4320",x,W,gy-140,gy,"rgba(40,10,0,.2)","rgba(255,200,160,.18)");xaStroke(c,3);
  c.strokeStyle="rgba(255,200,160,.3)";c.lineWidth=3;c.beginPath();c.moveTo(x+30,gy-70);c.lineTo(W,gy-84);c.moveTo(x+60,gy-104);c.lineTo(W,gy-116);c.stroke();
  /* mouth */
  c.beginPath();c.moveTo(mx-34,gy);c.quadraticCurveTo(mx-36,gy-74,mx,gy-78);c.quadraticCurveTo(mx+36,gy-74,mx+34,gy);c.closePath();const cg=c.createLinearGradient(0,gy-78,0,gy);cg.addColorStop(0,"#120c2b");cg.addColorStop(1,"#1d3a5a");c.fillStyle=cg;c.fill();xaStroke(c,3);
  xaGlow(c,mx,gy-14,46,"rgba(120,240,255,.4)");
  [[-16,-10,11],[-2,-22,15],[14,-8,10],[6,-38,9]].forEach(([dx,dy,h],k)=>{const px=mx+dx,py=gy+dy;c.beginPath();c.moveTo(px,py-h);c.lineTo(px+h*.45,py);c.lineTo(px,py+h*.5);c.lineTo(px-h*.45,py);c.closePath();c.fillStyle=k%2?"#bff6ff":"#7fe9ff";c.fill();c.lineWidth=1.6;c.strokeStyle=XA_INK;c.stroke();
    c.globalAlpha=.5+.5*Math.sin((t||0)*3+k);c.fillStyle="#fff";c.fillRect(px-1,py-h*.6,2,4);c.globalAlpha=1});
  c.restore()}
/* little signpost with text (stays inside the art) */
function xaSign(c,x,y,txt,s){c.save();c.translate(x,y);c.scale(s||1,s||1);c.font="900 12px Nunito, sans-serif";const w=c.measureText(txt).width+16;xaRR(c,-3,-34,6,34,2,"#8a5a32",2);xaRR(c,-w/2,-50,w,20,4,"#f2d3a2",2.2);c.fillStyle=XA_INK;c.textAlign="center";c.fillText(txt,0,-35.5);c.textAlign="left";c.restore()}
/* big rotating Mars globe with moons and an orbiting rocket. rot in radians */
const XA_MARS_F=(()=>{const R=xaRng(77),f=[];
  [[.2,.15,.5,.22],[.9,-.1,.4,.3],[1.7,.25,.55,.2],[2.6,-.2,.45,.28],[3.4,.05,.6,.18],[4.3,-.3,.35,.25],[5.2,.2,.5,.22],[5.8,-.05,.3,.3]].forEach(a=>f.push({k:"dark",lon:a[0],lat:a[1],w:a[2],h:a[3]}));
  for(let i=0;i<18;i++)f.push({k:"crater",lon:R()*6.28,lat:(R()-.5)*2.2,s:.03+R()*.07});
  f.push({k:"mons",lon:4.0,lat:.32,s:.13});[3.7,3.85,4.25].forEach((l,i)=>f.push({k:"mons",lon:l,lat:.12+i*.06,s:.06}));
  return f})();
function xaGlobe(c,x,y,r,rot,t){c.save();
  xaGlow(c,x,y,r*1.5,"rgba(255,140,90,.28)");
  c.beginPath();c.arc(x,y,r,0,7);const bg=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);bg.addColorStop(0,"#f08a4b");bg.addColorStop(.7,"#d4561f");bg.addColorStop(1,"#a83c12");c.fillStyle=bg;c.fill();c.save();c.clip();
  const P=(lon,lat)=>{const a=lon+rot,ca=Math.cos(a);return{x:x+r*Math.cos(lat)*Math.sin(a),y:y-r*Math.sin(lat),vis:ca,fx:Math.max(.05,ca)}};
  XA_MARS_F.forEach(f=>{const p=P(f.lon,f.lat);if(p.vis<=0)return;
    if(f.k==="dark"){c.fillStyle=`rgba(120,36,10,${.32*Math.min(1,p.vis*1.6)})`;c.beginPath();c.ellipse(p.x,p.y,f.w*r*p.fx,f.h*r,0,0,7);c.fill();c.beginPath();c.ellipse(p.x+f.w*r*.3*p.fx,p.y+f.h*r*.3,f.w*r*.5*p.fx,f.h*r*.5,0,0,7);c.fill()}
    else if(f.k==="crater"){const s=f.s*r;c.beginPath();c.ellipse(p.x,p.y,s*p.fx,s,0,0,7);c.fillStyle="rgba(110,30,6,.35)";c.fill();c.beginPath();c.ellipse(p.x-s*.15*p.fx,p.y-s*.15,s*.75*p.fx,s*.75,0,0,7);c.strokeStyle="rgba(255,200,160,.45)";c.lineWidth=Math.max(1,s*.18);c.stroke()}
    else{const s=f.s*r;c.beginPath();c.ellipse(p.x,p.y,s*p.fx,s,0,0,7);c.fillStyle="rgba(255,190,140,.35)";c.fill();c.beginPath();c.ellipse(p.x,p.y,s*.35*p.fx,s*.35,0,0,7);c.fillStyle="rgba(120,36,10,.45)";c.fill()}});
  /* canyon */
  c.lineCap="round";for(let pass=0;pass<2;pass++){c.beginPath();let on=false;for(let l=1.0;l<=1.9;l+=.04){const p=P(l,-.08+Math.sin(l*5)*.04);if(p.vis>0){on?c.lineTo(p.x,p.y+(pass?-2:0)):c.moveTo(p.x,p.y);on=true}else on=false}c.strokeStyle=pass?"rgba(255,200,160,.4)":"rgba(90,20,4,.6)";c.lineWidth=pass?r*.012:r*.04;c.stroke()}
  /* polar caps */
  c.fillStyle="rgba(255,250,245,.92)";c.beginPath();c.ellipse(x,y-r*.94,r*.36,r*.12,0,0,7);c.fill();c.fillStyle="rgba(255,250,245,.6)";c.beginPath();c.ellipse(x+r*.05,y+r*.96,r*.24,r*.07,0,0,7);c.fill();
  /* night side + light */
  const sh=c.createRadialGradient(x-r*.5,y-r*.5,r*.2,x-r*.1,y-r*.1,r*1.35);sh.addColorStop(0,"rgba(255,240,220,.22)");sh.addColorStop(.5,"rgba(255,255,255,0)");sh.addColorStop(1,"rgba(20,8,40,.7)");c.fillStyle=sh;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
  c.beginPath();c.arc(x,y,r,0,7);c.strokeStyle="rgba(255,180,140,.55)";c.lineWidth=r*.035;c.stroke();c.beginPath();c.arc(x,y,r+r*.02,0,7);xaStroke(c,Math.max(2.5,r*.03));c.restore()}
function xaMarsSystem(c,W,H,t){const x=W/2,y=H/2,r=W*.3,rot=t*.12;
  const orb=(a,rx,ry,tilt)=>({x:x+Math.cos(a)*rx*Math.cos(tilt)-Math.sin(a)*ry*Math.sin(tilt),y:y+Math.cos(a)*rx*Math.sin(tilt)+Math.sin(a)*ry*Math.cos(tilt),front:Math.sin(a)>0});
  const ph=orb(t*.9,W*.44,W*.1,-.3),rk=orb(t*.55+2,W*.4,W*.14,.25),rk2=orb(t*.55+2.05,W*.4,W*.14,.25);
  const ring=(rx,ry,tilt,front)=>{c.save();c.translate(x,y);c.rotate(tilt);c.beginPath();c.ellipse(0,0,rx,ry,0,front?0:Math.PI,front?Math.PI:Math.PI*2);c.setLineDash([3,7]);c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=2;c.stroke();c.setLineDash([]);c.restore()};
  const moon=p=>{c.save();c.translate(p.x,p.y);c.rotate(.5);c.beginPath();c.ellipse(0,0,W*.035,W*.026,0,0,7);c.fillStyle="#b9a89c";c.fill();xaStroke(c,2);c.fillStyle="#8f7d71";c.beginPath();c.arc(-3,-1,W*.008,0,7);c.arc(5,3,W*.006,0,7);c.fill();c.restore()};
  const ship=()=>{c.save();c.translate(rk.x,rk.y);c.rotate(Math.atan2(rk2.y-rk.y,rk2.x-rk.x)+Math.PI/2);xaRocket(c,0,W*.05,W*.0011,{t,flame:30});c.restore()};
  ring(W*.44,W*.1,-.3,false);ring(W*.4,W*.14,.25,false);if(!ph.front)moon(ph);if(!rk.front)ship();
  xaGlobe(c,x,y,r,rot,t);
  ring(W*.44,W*.1,-.3,true);ring(W*.4,W*.14,.25,true);if(ph.front)moon(ph);if(rk.front)ship()}
/* starry space backdrop with nebula and the odd shooting star */
function xaSpaceBg(c,W,H,t){const g0=c.createLinearGradient(0,0,W,H);g0.addColorStop(0,"#140f38");g0.addColorStop(.6,"#1f1650");g0.addColorStop(1,"#2a1748");c.fillStyle=g0;c.fillRect(0,0,W,H);
  xaGlow(c,W*.82,H*.25,H*1.1,"rgba(123,92,255,.28)");xaGlow(c,W*.25,H*.9,H*.9,"rgba(255,107,107,.14)");xaGlow(c,W*.55,H*.1,H*.6,"rgba(76,201,240,.12)");
  xaStars(c,W,H,Math.round(W*H/2600),t,12);
  const k=(t%9)/1.2;if(k<1){const sx=W*.2+k*W*.35,sy=H*.15+k*H*.3;const gr=c.createLinearGradient(sx-90,sy-45,sx,sy);gr.addColorStop(0,"rgba(255,255,255,0)");gr.addColorStop(1,"rgba(255,255,255,.9)");c.strokeStyle=gr;c.lineWidth=2.5;c.beginPath();c.moveTo(sx-90,sy-45);c.lineTo(sx,sy);c.stroke()}}

/* ===== Volcano Island art (shared by the buildings and Mission Control). All xv* draw at a baseline (feet / ground) ===== */
const XV_SKIN=["#f1c7a0","#d9a066","#a86b3c","#7a4a2a","#f6d3b5"],XV_HAIR=["#2b1d14","#5a3417","#1f2a44","#8a5a32","#e0b050"];
/* tropical sky, optional ash haze (0..1) and sun */
function xvSky(c,W,H,o){o=o||{};const ash=o.ash||0,sk=c.createLinearGradient(0,0,0,H);
  sk.addColorStop(0,ash>.5?"#7d6a78":"#46b4f0");sk.addColorStop(.6,ash>.5?"#c49a86":"#9fdcff");sk.addColorStop(1,ash>.5?"#f2c39a":"#e6f7ff");c.fillStyle=sk;c.fillRect(0,0,W,H);
  if(ash>0&&ash<=.5){c.fillStyle=`rgba(150,110,110,${ash*.6})`;c.fillRect(0,0,W,H)}
  if(o.sun){const[sx,sy]=o.sun;xaGlow(c,sx,sy,80,ash>.5?"rgba(255,180,120,.6)":"rgba(255,245,190,.85)");c.beginPath();c.arc(sx,sy,24,0,7);c.fillStyle=ash>.5?"#ffb27a":"#ffe270";c.fill();c.lineWidth=3;c.strokeStyle=ash>.5?"#e0763a":"#f5b82e";c.stroke()}}
/* smoke / ash plume rising from (x,y). amt 0..1, dark ash when amt is high */
function xvPlume(c,x,y,amt,t,s){s=s||1;if(amt<=0)return;const n=4+Math.round(amt*7);
  for(let k=n-1;k>=0;k--){const u=((t*.18+k/n)%1),py=y-u*190*s*(.6+amt*.6),px=x+Math.sin(u*4+k)*14*s+u*70*s,r=(12+u*44*(.5+amt))*s,a=(1-u)*(.55+amt*.4);
    const shade=amt>.6?[110,100,110]:[235,235,240];c.beginPath();c.arc(px,py,r,0,7);c.fillStyle=`rgba(${shade[0]},${shade[1]},${shade[2]},${a})`;c.fill();
    c.beginPath();c.arc(px+r*.25,py+r*.25,r*.7,0,7);c.fillStyle=`rgba(40,30,45,${a*.25})`;c.fill()}}
/* the volcano cone. base centred at x on ground gy, width w, height h. o:{t,puff,lava,glow,seed} */
function xvVolcano(c,x,gy,w,h,o){o=o||{};const t=o.t||0,top=gy-h,cw=w*.105,R=xaRng(o.seed||31);c.save();c.lineJoin="round";c.lineCap="round";
  if(o.glow)xaGlow(c,x,top+4,w*.32*o.glow+20,`rgba(255,120,40,${.35*o.glow})`);
  xvPlume(c,x,top-4,o.puff==null?.3:o.puff,t,w/420);
  c.beginPath();c.moveTo(x-w/2,gy);c.quadraticCurveTo(x-w*.22,gy-h*.42,x-cw,top);c.lineTo(x-cw*.4,top+6);c.lineTo(x+cw*.3,top+3);c.lineTo(x+cw,top);c.quadraticCurveTo(x+w*.22,gy-h*.42,x+w/2,gy);c.closePath();
  const vg=c.createLinearGradient(0,top,0,gy);vg.addColorStop(0,"#6b4a3f");vg.addColorStop(.55,"#7d5a48");vg.addColorStop(1,"#5f7a3e");c.fillStyle=vg;c.fill();c.save();c.clip();
  c.fillStyle="rgba(31,20,30,.22)";c.beginPath();c.moveTo(x+cw*.2,top);c.quadraticCurveTo(x+w*.1,gy-h*.4,x+w*.16,gy);c.lineTo(x+w/2+4,gy);c.lineTo(x+cw+10,top-4);c.fill();
  c.fillStyle="rgba(255,230,200,.16)";c.beginPath();c.moveTo(x-cw*.8,top);c.quadraticCurveTo(x-w*.2,gy-h*.45,x-w*.36,gy);c.lineTo(x-w*.28,gy);c.quadraticCurveTo(x-w*.12,gy-h*.45,x-cw*.4,top);c.fill();
  /* green lower slopes with bushes */
  c.fillStyle="#6faa4a";c.beginPath();c.moveTo(x-w/2,gy);for(let k=0;k<=12;k++){const u=k/12;c.lineTo(x-w/2+u*w,gy-h*(.2+.1*Math.sin(u*9+1))*(1-Math.abs(u-.5)*1.2))}c.lineTo(x+w/2,gy);c.fill();
  c.fillStyle="rgba(30,80,30,.25)";for(let k=0;k<14;k++){const bx=x-w*.42+R()*w*.84,by=gy-R()*h*.16;c.beginPath();c.arc(bx,by,4+R()*5,0,7);c.fill()}
  /* rock streaks */
  c.strokeStyle="rgba(40,24,30,.28)";c.lineWidth=2;for(let k=0;k<7;k++){const u=-.7+k*.23;c.beginPath();c.moveTo(x+u*cw,top+8);c.quadraticCurveTo(x+u*w*.18,gy-h*.6,x+u*w*.3,gy-h*.32);c.stroke()}
  /* lava rivers */
  if(o.lava){c.lineWidth=5*w/420+2;[[-.35,.62,-.18],[.25,.55,.22],[0,.8,.04]].forEach(([dx,len,end],k)=>{if(k>=1+Math.floor(o.lava*2.99))return;const lg=c.createLinearGradient(0,top,0,top+h*len);lg.addColorStop(0,"#ffe066");lg.addColorStop(.4,"#ff8a1c");lg.addColorStop(1,"rgba(220,50,20,.2)");c.strokeStyle=lg;c.beginPath();c.moveTo(x+dx*cw,top+4);c.bezierCurveTo(x+dx*cw*2,top+h*len*.3,x+end*w*.8+Math.sin(t*2+k)*2,top+h*len*.6,x+end*w,top+h*len*o.lava);c.stroke()})}
  c.restore();
  c.beginPath();c.moveTo(x-w/2,gy);c.quadraticCurveTo(x-w*.22,gy-h*.42,x-cw,top);c.lineTo(x-cw*.4,top+6);c.lineTo(x+cw*.3,top+3);c.lineTo(x+cw,top);c.quadraticCurveTo(x+w*.22,gy-h*.42,x+w/2,gy);xaStroke(c,3);
  /* crater mouth */
  c.beginPath();c.ellipse(x,top+2,cw*.98,cw*.3,0,0,7);c.fillStyle=o.glow?`rgb(${200+55*o.glow},${80+60*o.glow},40)`:"#3a2a2e";c.fill();xaStroke(c,2.5);
  if(o.glow){c.beginPath();c.ellipse(x,top+1,cw*.6,cw*.12,0,0,7);c.fillStyle="#ffe066";c.globalAlpha=.6+.4*Math.sin(t*3);c.fill();c.globalAlpha=1}
  c.restore()}
/* sea band from y0 to H with drifting wave strokes */
function xvSea(c,W,y0,H,t){const sg=c.createLinearGradient(0,y0,0,H);sg.addColorStop(0,"#2fa3d6");sg.addColorStop(1,"#1a78b4");c.fillStyle=sg;c.fillRect(0,y0,W,H-y0);
  c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=2;c.lineCap="round";const R=xaRng(5);for(let k=0;k<Math.round(W/40);k++){const x=(R()*W+t*12*(1+k%3))%W,y=y0+6+R()*(H-y0-8);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+6,y-3,x+12,y);c.quadraticCurveTo(x+18,y+3,x+24,y);c.stroke()}}
/* palm tree */
function xvPalm(c,x,y,s,t,lean){s=s||1;t=t||0;lean=lean==null?.18:lean;c.save();c.translate(x,y);c.scale(s,s);c.lineJoin="round";c.lineCap="round";
  c.beginPath();c.ellipse(4,1,24,4,0,0,7);c.fillStyle="rgba(30,60,30,.22)";c.fill();
  const tx=lean*120,ty=-112;c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(tx*.2-6,-60,tx-4,ty);c.lineTo(tx+4,ty);c.quadraticCurveTo(tx*.2+7,-60,7,0);c.closePath();xaFillShade(c,"#b07a44",-6,tx+7,ty,0,"rgba(80,40,10,.2)","rgba(255,230,190,.3)");xaStroke(c,2.5);
  c.strokeStyle="rgba(90,50,20,.45)";c.lineWidth=1.5;for(let k=1;k<9;k++){const u=k/9,px=(1-u)*(1-u)*0+2*(1-u)*u*(tx*.2)+u*u*tx,py=u*ty;c.beginPath();c.moveTo(px-6,py+3);c.lineTo(px+6,py-1);c.stroke()}
  const sw=Math.sin(t*1.3)*.06;[[-2.7,46],[-2.0,52],[-1.2,50],[-.5,46],[.25,40],[-3.3,40]].forEach(([a,len],k)=>{const aa=a+sw*(k%2?1:-1);c.save();c.translate(tx,ty);c.rotate(aa);
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.5,-14,len,6);c.quadraticCurveTo(len*.5,2,0,0);c.closePath();c.fillStyle=k%2?"#3fae3a":"#2f9a35";c.fill();xaStroke(c,2);
    c.strokeStyle="rgba(20,70,20,.45)";c.lineWidth=1.2;for(let j=1;j<6;j++){const u=j/6;c.beginPath();c.moveTo(len*u,-7*Math.sin(u*3.1)+2*u);c.lineTo(len*u+4,4);c.stroke()}c.restore()});
  [[-4,4],[5,6],[0,9]].forEach(([dx,dy])=>{c.beginPath();c.arc(tx+dx,ty+dy,4.6,0,7);c.fillStyle="#7a4a22";c.fill();xaStroke(c,1.6)});c.restore()}
/* stilt hut. col = wall colour */
function xvHut(c,x,y,s,o){o=o||{};s=s||1;c.save();c.translate(x,y);c.scale(s,s);c.lineJoin="round";
  c.beginPath();c.ellipse(0,1,46,5,0,0,7);c.fillStyle="rgba(30,40,20,.22)";c.fill();
  [-30,-8,14,30].forEach(px=>xaRR(c,px-3,-18,6,18,2,"#8a5a32",2));
  c.beginPath();c.roundRect(-38,-62,76,46,4);xaFillShade(c,o.col||"#f2d3a2",-38,38,-62,-16);xaStroke(c,2.5);
  c.strokeStyle="rgba(120,80,40,.3)";c.lineWidth=1.5;for(let k=-54;k<-18;k+=8){c.beginPath();c.moveTo(-36,k);c.lineTo(36,k);c.stroke()}
  xaRR(c,-42,-20,84,6,2,"#b07a44",2);
  c.beginPath();c.roundRect(-8,-48,16,32,[8,8,0,0]);c.fillStyle="#5a3a1e";c.fill();xaStroke(c,2);c.beginPath();c.arc(4,-32,1.6,0,7);c.fillStyle="#ffc93c";c.fill();
  xaRR(c,16,-52,16,14,2,o.lit?"#ffe8a0":"#9fd8ff",2);c.fillStyle=XA_INK;c.fillRect(23,-52,2,14);
  /* thatched roof */
  c.beginPath();c.moveTo(-52,-58);c.lineTo(0,-96);c.lineTo(52,-58);c.quadraticCurveTo(0,-52,-52,-58);c.closePath();xaFillShade(c,o.roof||"#e0b050",-52,52,-96,-52,"rgba(120,70,10,.2)","rgba(255,250,210,.35)");xaStroke(c,2.5);
  c.strokeStyle="rgba(120,70,10,.45)";c.lineWidth=1.4;for(let k=-44;k<=44;k+=8){c.beginPath();c.moveTo(k*.15,-90);c.lineTo(k,-58);c.stroke()}
  c.restore()}
/* a villager. o:{shirt,skin,hair,walk(phase),wave,bag,dir,kind:"elder"|"child"|"adult",hat} */
function xvPerson(c,x,y,s,o){o=o||{};s=s||1;const sz=o.kind==="child"?.78:1,ph=o.walk==null?null:o.walk,sk=o.skin||XV_SKIN[0],sh=o.shirt||"#ff6b6b";
  c.save();c.translate(x,y);c.scale(s*sz*(o.dir||1),s*sz);c.lineJoin="round";c.lineCap="round";
  c.beginPath();c.ellipse(0,1,13,3,0,0,7);c.fillStyle="rgba(30,30,20,.22)";c.fill();
  const leg=ph==null?0:Math.sin(ph)*5;
  /* legs */
  [[-4,leg],[4,-leg]].forEach(([lx,d])=>{c.beginPath();c.moveTo(lx,-18);c.lineTo(lx+d,-1);c.lineWidth=5.5;c.strokeStyle=XA_INK;c.stroke();c.lineWidth=3;c.strokeStyle=o.pants||"#3a4a7a";c.stroke();c.beginPath();c.ellipse(lx+d+1.5,-1,3.6,2,0,0,7);c.fillStyle="#5a3a1e";c.fill()});
  /* bag on back */
  if(o.bag){xaRR(c,-14,-36,9,14,3,o.bag===true?"#c98a4b":o.bag,2)}
  /* body */
  c.beginPath();c.roundRect(-9,-38,18,22,7);xaFillShade(c,sh,-9,9,-38,-16);xaStroke(c,2.2);
  /* arms */
  const arm=(ax,rot)=>{c.save();c.translate(ax,-34);c.rotate(rot);c.beginPath();c.moveTo(0,0);c.lineTo(0,13);c.lineWidth=5.5;c.strokeStyle=XA_INK;c.stroke();c.lineWidth=3;c.strokeStyle=sh;c.stroke();c.beginPath();c.arc(0,15,2.8,0,7);c.fillStyle=sk;c.fill();c.lineWidth=1.4;c.strokeStyle=XA_INK;c.stroke();c.restore()};
  arm(-8,ph==null?.25:.25-Math.sin(ph)*.4);arm(8,o.wave?-2.5+Math.sin((o.t||0)*7)*.4:ph==null?-.25:-.25+Math.sin(ph)*.4);
  if(o.kind==="elder"){c.strokeStyle="#8a5a32";c.lineWidth=2.5;c.beginPath();c.moveTo(12,-22);c.lineTo(15,0);c.stroke()}
  /* head */
  c.beginPath();c.arc(0,-46,9.5,0,7);c.fillStyle=sk;c.fill();xaStroke(c,2.2);
  const hair=o.hair||XV_HAIR[0];c.beginPath();if(o.kind==="elder"){c.arc(0,-48,9.5,Math.PI*1.05,Math.PI*1.95);c.fillStyle="#e8e8ee";c.fill();c.lineWidth=1.6;c.strokeStyle=XA_INK;c.stroke()}else{c.arc(0,-48,9.8,Math.PI*1.0,Math.PI*2.0);c.quadraticCurveTo(4,-50,-9.8,-46);c.fillStyle=hair;c.fill();c.lineWidth=1.6;c.strokeStyle=XA_INK;c.stroke()}
  if(o.hat){c.beginPath();c.ellipse(0,-53,15,3.6,0,0,7);c.fillStyle="#e0b050";c.fill();xaStroke(c,1.8);c.beginPath();c.ellipse(0,-56,8,6,0,Math.PI,0);c.fillStyle="#e0b050";c.fill();xaStroke(c,1.8)}
  c.fillStyle=XA_INK;c.beginPath();c.arc(3.2,-46,1.4,0,7);c.arc(-2.6,-46,1.4,0,7);c.fill();
  c.strokeStyle=XA_INK;c.lineWidth=1.4;c.beginPath();if(o.worry)c.arc(.5,-39.5,2.4,Math.PI*1.15,Math.PI*1.85);else c.arc(.5,-43.4,2.6,.25,Math.PI-.25);c.stroke();
  c.fillStyle="rgba(255,110,110,.35)";c.beginPath();c.arc(6,-43,1.8,0,7);c.arc(-5,-43,1.8,0,7);c.fill();
  c.restore()}
/* Coco the goat */
function xvGoat(c,x,y,s,o){o=o||{};s=s||1;const ph=o.walk==null?0:Math.sin(o.walk)*3;c.save();c.translate(x,y);c.scale(s*(o.dir||1),s);c.lineJoin="round";c.lineCap="round";
  c.beginPath();c.ellipse(0,1,18,3,0,0,7);c.fillStyle="rgba(30,30,20,.22)";c.fill();
  [[-11,ph],[-5,-ph],[7,ph],[12,-ph]].forEach(([lx,d])=>{c.beginPath();c.moveTo(lx,-12);c.lineTo(lx+d,0);c.lineWidth=5;c.strokeStyle=XA_INK;c.stroke();c.lineWidth=2.6;c.strokeStyle="#f4f1e8";c.stroke()});
  c.beginPath();c.ellipse(0,-17,17,9,0,0,7);xaFillShade(c,"#f4f1e8",-17,17,-26,-8,"rgba(80,70,50,.18)","rgba(255,255,255,.5)");xaStroke(c,2.2);
  c.fillStyle="#c9a27a";c.beginPath();c.ellipse(-4,-20,6,4,.3,0,7);c.fill();
  c.beginPath();c.moveTo(-17,-20);c.lineTo(-22,-26);c.lineWidth=2.4;c.strokeStyle=XA_INK;c.stroke();
  c.save();c.translate(15,-24);c.rotate(-.35+(o.bleat?Math.sin((o.t||0)*9)*.12:0));c.beginPath();c.ellipse(4,-4,7,6,.3,0,7);c.fillStyle="#f4f1e8";c.fill();xaStroke(c,2);
  c.beginPath();c.moveTo(1,-9);c.quadraticCurveTo(-4,-18,-9,-14);c.lineWidth=3;c.strokeStyle="#8a7a6a";c.stroke();c.beginPath();c.ellipse(-2,-6,4,2,-.6,0,7);c.fillStyle="#e6d8c8";c.fill();c.lineWidth=1.4;c.strokeStyle=XA_INK;c.stroke();
  c.fillStyle=XA_INK;c.beginPath();c.arc(6,-5,1.3,0,7);c.fill();c.beginPath();c.moveTo(8,1);c.lineTo(7,6);c.lineTo(10,2);c.fillStyle="#e6d8c8";c.fill();c.restore();
  xaRR(c,10,-21,5,3,1,o.bell===false?"#e6d8c8":"#ffc93c",1.2);
  c.restore()}
/* rescue helicopter. t animates the rotor */
function xvHeli(c,x,y,s,t,o){o=o||{};s=s||1;c.save();c.translate(x,y);c.scale(s*(o.dir||1),s);c.lineJoin="round";c.lineCap="round";
  c.beginPath();c.moveTo(18,-6);c.lineTo(78,-12);c.lineTo(80,-4);c.lineTo(20,6);c.closePath();xaFillShade(c,"#ff6b6b",18,80,-12,6);xaStroke(c,2.4);
  c.beginPath();c.moveTo(72,-12);c.lineTo(84,-30);c.lineTo(90,-28);c.lineTo(84,-6);c.closePath();c.fillStyle="#ff6b6b";c.fill();xaStroke(c,2.2);
  c.save();c.translate(86,-18);c.rotate(t*30);c.strokeStyle="rgba(31,42,68,.7)";c.lineWidth=3;c.beginPath();c.moveTo(-10,0);c.lineTo(10,0);c.stroke();c.restore();
  c.beginPath();c.ellipse(0,0,32,20,0,0,7);xaFillShade(c,"#ff6b6b",-32,32,-20,20,"rgba(120,20,20,.2)","rgba(255,255,255,.35)");xaStroke(c,2.6);
  c.beginPath();c.moveTo(-28,-4);c.quadraticCurveTo(-26,-18,-8,-18);c.lineTo(-6,-2);c.closePath();c.fillStyle="#9ff7ff";c.fill();xaStroke(c,2);c.fillStyle="rgba(255,255,255,.6)";c.fillRect(-22,-14,4,8);
  xaRR(c,-2,-6,18,14,3,"#fff",1.8);c.fillStyle="#ff6b6b";c.fillRect(5,-4,4,10);c.fillRect(2,-1,10,4);
  c.strokeStyle=XA_INK;c.lineWidth=3;c.beginPath();c.moveTo(-20,18);c.lineTo(-24,28);c.moveTo(14,18);c.lineTo(18,28);c.moveTo(-34,28);c.lineTo(30,28);c.stroke();
  xaRR(c,-4,-26,8,8,2,"#5a6278",1.8);const sp=Math.sin(t*40);c.strokeStyle="rgba(31,42,68,.75)";c.lineWidth=3.5;c.beginPath();c.moveTo(-58*sp,-27);c.lineTo(58*sp,-27);c.stroke();c.strokeStyle="rgba(31,42,68,.18)";c.lineWidth=2;c.beginPath();c.ellipse(0,-27,58,3,0,0,7);c.stroke();
  c.restore()}
/* glowing lava pool (flat ellipse) */
function xvLava(c,x,y,rx,ry,t,seed){c.save();xaGlow(c,x,y,Math.max(rx,ry)*1.5,"rgba(255,110,30,.35)");c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);const lg=c.createRadialGradient(x,y,2,x,y,Math.max(rx,ry));lg.addColorStop(0,"#ffe066");lg.addColorStop(.45,"#ff8a1c");lg.addColorStop(1,"#d9381e");c.fillStyle=lg;c.fill();c.save();c.clip();
  const R=xaRng(seed||9);c.fillStyle="rgba(90,30,20,.55)";for(let k=0;k<9;k++){const a=R()*6.28,d=R()*.8,px=x+Math.cos(a)*rx*d,py=y+Math.sin(a)*ry*d,sz=4+R()*7;c.beginPath();c.ellipse(px+Math.sin(t+k)*1.5,py,sz*1.4,sz*.8,R(),0,7);c.fill()}
  c.restore();c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.lineWidth=3;c.strokeStyle="#5a1d10";c.stroke();
  for(let k=0;k<3;k++){const u=((t*.6+k/3)%1);c.beginPath();c.arc(x+(k-1)*rx*.4,y-u*20,3*(1-u)+1,0,7);c.fillStyle=`rgba(255,220,120,${1-u})`;c.fill()}c.restore()}
/* small wooden crate of supplies */
function xvBox(c,x,y,w,h,col,lab){xaRR(c,x,y,w,h,3,col||"#cf9150",2.2);c.strokeStyle="rgba(80,40,10,.35)";c.lineWidth=1.5;c.beginPath();c.moveTo(x+3,y+h/2);c.lineTo(x+w-3,y+h/2);c.stroke();if(lab){c.font="900 9px Nunito, sans-serif";c.fillStyle=XA_INK;c.textAlign="center";c.fillText(lab,x+w/2,y+h/2-2);c.textAlign="left"}}
/* Volcano Island landscape: sky, sea, island with volcano. gy = ground line. o:{t,ash,puff,lava,glow,sun,river:true} */
function xvIsland(c,W,H,gy,o){o=o||{};const t=o.t||0;xvSky(c,W,gy,{ash:o.ash||0,sun:o.sun});
  /* distant islets */
  c.fillStyle="rgba(70,130,110,.55)";c.beginPath();c.ellipse(W*.08,gy-18,60,14,0,Math.PI,0);c.ellipse(W*.93,gy-16,50,12,0,Math.PI,0);c.fill();
  xvSea(c,W,gy-20,gy+10,t);
  xvVolcano(c,o.vx||W*.62,gy-6,o.vw||W*.62,o.vh||gy*.66,{t,puff:o.puff,lava:o.lava,glow:o.glow,seed:o.seed});
  /* beach and grass */
  c.beginPath();c.moveTo(0,gy-4);c.quadraticCurveTo(W*.5,gy-18,W,gy-6);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fillStyle="#f2dca0";c.fill();
  c.beginPath();c.moveTo(0,gy+6);c.quadraticCurveTo(W*.5,gy-8,W,gy+4);c.lineTo(W,H);c.lineTo(0,H);c.closePath();const gg=c.createLinearGradient(0,gy,0,H);gg.addColorStop(0,"#86cc6c");gg.addColorStop(1,"#5c9e48");c.fillStyle=gg;c.fill();
  c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=2;c.beginPath();c.moveTo(0,gy+6);c.quadraticCurveTo(W*.5,gy-8,W,gy+4);c.stroke();
  const R=xaRng(o.seed2||14);c.fillStyle="rgba(40,90,30,.3)";for(let k=0;k<Math.round(W/16);k++){const x=R()*W,y=gy+12+R()*(H-gy-14);c.beginPath();c.moveTo(x,y);c.lineTo(x+2,y-6);c.lineTo(x+4,y);c.fill()}}
/* Volcano patch badge art inside a circle of radius r at (x,y) */
function xvBadge(c,x,y,r,t){c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();const sk=c.createLinearGradient(0,y-r,0,y+r);sk.addColorStop(0,"#ff9f5a");sk.addColorStop(1,"#ffd9a0");c.fillStyle=sk;c.fillRect(x-r,y-r,r*2,r*2);
  xvVolcano(c,x,y+r*.55,r*1.7,r*1.05,{t:t||0,puff:.5,lava:.9,glow:1,seed:3});c.fillStyle="#2fa3d6";c.fillRect(x-r,y+r*.55,r*2,r);c.restore()}

/* ===== Storm Chasers art (shared by the buildings and Mission Control). xs* draw at a baseline (ground) ===== */
/* sky: storm 0 (calm blue) .. 1 (dark storm). o:{storm,t,sun:[x,y],dusk,rainbow:[x,y,r,a]} */
function xsSky(c,W,H,o){o=o||{};const s=Math.max(0,Math.min(1,o.storm||0)),mix=(a,b)=>a.map((v,i)=>Math.round(v+(b[i]-v)*s)),rgb=a=>`rgb(${a[0]},${a[1]},${a[2]})`;
  const top=o.dusk?[255,150,110]:[70,170,235],mid=o.dusk?[255,200,150]:[160,215,250],bot=[230,246,255];
  const sk=c.createLinearGradient(0,0,0,H);sk.addColorStop(0,rgb(mix(top,[46,56,82])));sk.addColorStop(.6,rgb(mix(mid,[88,100,128])));sk.addColorStop(1,rgb(mix(bot,[140,150,170])));c.fillStyle=sk;c.fillRect(0,0,W,H);
  if(o.sun&&s<.6){const[sx,sy]=o.sun,a=1-s/.6;c.save();c.globalAlpha=a;xaGlow(c,sx,sy,80,o.dusk?"rgba(255,190,120,.8)":"rgba(255,245,190,.85)");c.beginPath();c.arc(sx,sy,24,0,7);c.fillStyle=o.dusk?"#ffb36b":"#ffe270";c.fill();c.lineWidth=3;c.strokeStyle=o.dusk?"#e07a3a":"#f5b82e";c.stroke();c.restore()}
  if(o.rainbow)xsRainbow(c,...o.rainbow)}
function xsRainbow(c,x,y,r,a){c.save();c.globalAlpha=a==null?.8:a;["#ff6b6b","#ff9f1c","#ffd23f","#3fbf5a","#4cc9f0","#7b5cff"].forEach((col,k)=>{c.beginPath();c.arc(x,y,r-k*7,Math.PI,0);c.lineWidth=7;c.strokeStyle=col;c.stroke()});c.restore()}
/* a puffy storm cloud. dark 0..1 */
function xsCloud(c,x,y,s,dark,t){s=s||1;const d=dark==null?.7:dark,base=`rgb(${Math.round(250-d*150)},${Math.round(252-d*140)},${Math.round(255-d*120)})`;c.save();c.translate(x+Math.sin((t||0)*.4+x)*3,y);c.scale(s,s);
  const P=[[-46,6,24],[-20,-12,30],[14,-18,34],[46,-4,26],[62,10,18],[0,10,30]],path=()=>{c.beginPath();P.forEach(([dx,dy,r])=>{c.moveTo(dx+r,dy);c.arc(dx,dy,r,0,7)})};
  path();c.lineWidth=5/s;c.strokeStyle="rgba(31,42,68,.6)";c.stroke();path();c.fillStyle=base;c.fill();
  c.save();path();c.clip();c.fillStyle=`rgba(20,26,50,${.12+d*.25})`;c.fillRect(-80,8,160,40);c.fillStyle="rgba(255,255,255,.25)";c.beginPath();c.arc(-6,-26,22,0,7);c.fill();c.restore();
  c.restore()}
/* slanted rain over a box. amt 0..1 */
function xsRain(c,x0,y0,W,H,amt,t,wind){if(amt<=0)return;const n=Math.round(amt*W*H/2600),R=xaRng(77),wd=wind==null?.35:wind;c.save();c.beginPath();c.rect(x0,y0,W,H);c.clip();c.strokeStyle="rgba(225,238,255,.85)";c.lineWidth=2;c.lineCap="round";c.beginPath();
  for(let k=0;k<n;k++){const sp=.6+R()*.6,x=x0+((R()*W+t*120*wd*sp)%W),y=y0+((R()*H+t*420*sp)%H);c.moveTo(x,y);c.lineTo(x-14*wd,y+14)}c.stroke();c.restore()}
/* zig-zag lightning from (x,y) down len. a = brightness 0..1 */
function xsBolt(c,x,y,len,seed,a){if(a<=0)return;const R=xaRng(seed||3);c.save();c.globalAlpha=Math.min(1,a);const pts=[[x,y]];let px=x,py=y;while(py<y+len){py+=12+R()*16;px+=(R()-.5)*26;pts.push([px,py])}
  xaGlow(c,x,y+len*.4,len*.5,"rgba(255,250,200,.35)");c.lineJoin="round";[[9,"rgba(255,240,150,.5)"],[4,"#fff7c2"]].forEach(([lw,col])=>{c.beginPath();pts.forEach(([a,b],k)=>k?c.lineTo(a,b):c.moveTo(a,b));c.lineWidth=lw;c.strokeStyle=col;c.stroke()});c.restore()}
/* sea band. rough 0..1 adds whitecaps and bigger swell */
function xsSea(c,x0,y0,W,H,t,rough){rough=rough||0;const sg=c.createLinearGradient(0,y0,0,y0+H);sg.addColorStop(0,rough>.5?"#3f6f8f":"#2fa3d6");sg.addColorStop(1,rough>.5?"#24476a":"#1a78b4");c.fillStyle=sg;c.fillRect(x0,y0,W,H);
  const R=xaRng(9);c.lineCap="round";for(let k=0;k<Math.round(W/34);k++){const sp=1+k%3,x=x0+((R()*W+t*(14+rough*30)*sp)%W),y=y0+6+R()*(H-10),a=6+rough*8;
    c.strokeStyle=`rgba(255,255,255,${.45+rough*.35})`;c.lineWidth=2+rough;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+a,y-a*.5,x+a*2,y);c.stroke();if(rough>.4&&k%2){c.fillStyle="rgba(255,255,255,.7)";c.beginPath();c.arc(x+a,y-a*.45,2.5,0,7);c.fill()}}}
/* gabled house. o:{col,roof,lit,door,chim} */
function xsHouse(c,x,y,s,o){o=o||{};s=s||1;c.save();c.translate(x,y);c.scale(s,s);c.lineJoin="round";
  c.beginPath();c.ellipse(0,1,40,5,0,0,7);c.fillStyle="rgba(20,30,40,.2)";c.fill();
  if(o.chim!==false){xaRR(c,14,-82,10,22,2,"#b0705a",2)}
  c.beginPath();c.rect(-32,-50,64,50);xaFillShade(c,o.col||"#ffd6c2",-32,32,-50,0);xaStroke(c,2.5);
  c.beginPath();c.moveTo(-40,-48);c.lineTo(0,-84);c.lineTo(40,-48);c.closePath();xaFillShade(c,o.roof||"#d0533a",-40,40,-84,-48,"rgba(60,10,10,.22)","rgba(255,230,220,.3)");xaStroke(c,2.5);
  c.strokeStyle="rgba(60,20,10,.3)";c.lineWidth=1.3;for(let k=-70;k<-50;k+=7){const hw=(k+84)/36*40;c.beginPath();c.moveTo(-hw+4,k);c.lineTo(hw-4,k);c.stroke()}
  const lit=o.lit,wc=lit?"#ffe28a":"#9fd8ff";[[-24,-40],[8,-40]].forEach(([wx,wy])=>{if(lit)xaGlow(c,wx+8,wy+7,22,"rgba(255,220,120,.45)");xaRR(c,wx,wy,16,14,2,wc,2);c.fillStyle=XA_INK;c.fillRect(wx+7,wy,2,14)});
  if(o.door!==false){c.beginPath();c.roundRect(-6,-22,13,22,[6,6,0,0]);c.fillStyle="#5a3a2e";c.fill();xaStroke(c,2)}
  c.restore()}
/* lighthouse on its rock. o:{on,t,beam} */
function xsLighthouse(c,x,y,s,o){o=o||{};s=s||1;const t=o.t||0;c.save();c.translate(x,y);c.scale(s,s);c.lineJoin="round";
  if(o.on&&o.beam!==false){const a=Math.sin(t*1.2);c.save();c.globalAlpha=.32;c.fillStyle="#fff3b0";c.beginPath();c.moveTo(0,-118);c.lineTo(a>0?260:-260,-150);c.lineTo(a>0?260:-260,-96);c.closePath();c.globalAlpha=.18+.2*Math.abs(a);c.fill();c.restore()}
  c.beginPath();c.moveTo(-50,0);c.quadraticCurveTo(-40,-22,-14,-24);c.lineTo(18,-26);c.quadraticCurveTo(44,-18,52,0);c.closePath();xaFillShade(c,"#8a8f9e",-50,52,-26,0);xaStroke(c,2.5);
  c.beginPath();c.moveTo(-16,-22);c.lineTo(-10,-100);c.lineTo(10,-100);c.lineTo(16,-22);c.closePath();c.fillStyle="#fffdf5";c.fill();c.save();c.clip();c.fillStyle="#e2483b";[-36,-68].forEach(yy=>c.fillRect(-20,yy,40,14));c.fillStyle="rgba(31,42,68,.14)";c.fillRect(4,-110,14,100);c.restore();
  c.beginPath();c.moveTo(-16,-22);c.lineTo(-10,-100);c.lineTo(10,-100);c.lineTo(16,-22);c.closePath();xaStroke(c,2.5);
  xaRR(c,-15,-106,30,7,2,"#3a4256",2);if(o.on)xaGlow(c,0,-118,34,"rgba(255,240,150,.8)");xaRR(c,-9,-126,18,20,3,o.on?"#fff3a0":"#9fb4c8",2);c.strokeStyle=XA_INK;c.lineWidth=1.5;c.beginPath();c.moveTo(-3,-126);c.lineTo(-3,-106);c.moveTo(3,-126);c.lineTo(3,-106);c.stroke();
  c.beginPath();c.moveTo(-12,-126);c.lineTo(0,-140);c.lineTo(12,-126);c.closePath();c.fillStyle="#e2483b";c.fill();xaStroke(c,2);
  xaRR(c,-5,-46,10,16,[5,5,0,0],"#5a3a2e",2);c.restore()}
/* wooden power pole with wires going right. down = fallen */
function xsPole(c,x,y,s,down){s=s||1;c.save();c.translate(x,y);c.scale(s,s);if(down)c.rotate(.9);xaRR(c,-4,-90,8,90,2,"#8a5a32",2);xaRR(c,-22,-84,44,6,2,"#7a4a22",2);[-18,0,18].forEach(dx=>{c.beginPath();c.arc(dx,-86,3,0,7);c.fillStyle="#cfe4ff";c.fill();xaStroke(c,1.5)});c.restore()}
/* warning siren on a pole */
function xsSiren(c,x,y,s,on,t){s=s||1;c.save();c.translate(x,y);c.scale(s,s);xaRR(c,-3,-80,6,80,2,"#9aa3b8",2);
  if(on){const k=(t*2)%1;[0,1].forEach(j=>{const kk=(k+j*.5)%1;c.strokeStyle=`rgba(255,77,61,${1-kk})`;c.lineWidth=3;c.beginPath();c.arc(0,-88,14+kk*30,-.7,.7);c.stroke();c.beginPath();c.arc(0,-88,14+kk*30,Math.PI-.7,Math.PI+.7);c.stroke()})}
  c.beginPath();c.moveTo(-18,-96);c.lineTo(18,-96);c.lineTo(12,-80);c.lineTo(-12,-80);c.closePath();c.fillStyle=on&&Math.sin(t*14)>0?"#ff4d3d":"#ffc93c";c.fill();xaStroke(c,2.2);c.beginPath();c.arc(0,-98,8,Math.PI,0);c.fillStyle="#5a6278";c.fill();xaStroke(c,2);c.restore()}
/* school bus facing dir */
function xsBus(c,x,y,s,o){o=o||{};s=s||1;c.save();c.translate(x,y);c.scale((o.dir||1)*s,s);c.lineJoin="round";
  c.beginPath();c.roundRect(-58,-44,104,36,8);c.lineTo(58,-8);c.lineTo(58,-26);c.quadraticCurveTo(56,-34,46,-36);xaFillShade(c,"#ffc93c",-58,58,-44,-8);xaStroke(c,2.5);
  xaRR(c,-58,-44,104,36,8,null,2.5);c.fillStyle=XA_INK;c.fillRect(-58,-20,116,3);
  for(let k=0;k<5;k++)xaRR(c,-52+k*19,-39,14,12,2,o.lit?"#ffe28a":"#bfe6ff",1.6);
  [-36,30].forEach(wx=>{c.beginPath();c.arc(wx,-8,9,0,7);c.fillStyle="#2b2f3a";c.fill();xaStroke(c,2);c.beginPath();c.arc(wx,-8,3.5,0,7);c.fillStyle="#cfd6e4";c.fill()});
  if(o.lit){xaGlow(c,60,-16,26,"rgba(255,240,170,.7)")}c.beginPath();c.arc(56,-16,3,0,7);c.fillStyle="#fff3a0";c.fill();c.restore()}
/* small fishing boat */
function xsBoat(c,x,y,s,o){o=o||{};s=s||1;const r=Math.sin((o.t||0)*1.6+x)*(o.rock||.05);c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);c.lineJoin="round";
  xaRR(c,-2,-62,4,50,1,"#8a5a32",1.6);c.beginPath();c.moveTo(2,-60);c.lineTo(30,-18);c.lineTo(2,-18);c.closePath();c.fillStyle="#fffdf5";c.fill();xaStroke(c,2);
  c.beginPath();c.moveTo(-36,-14);c.lineTo(36,-14);c.lineTo(26,2);c.lineTo(-28,2);c.closePath();xaFillShade(c,o.col||"#ff6b6b",-36,36,-14,2);xaStroke(c,2.2);c.fillStyle="#fffdf5";c.fillRect(-33,-10,64,3);c.restore()}
/* a flood gate between posts at x..x+w, ground y, height h. k = 0 open .. 1 closed */
function xsGate(c,x,y,w,h,k,col){c.save();xaRR(c,x-10,y-h-14,10,h+14,2,"#8a90a3",2);xaRR(c,x+w,y-h-14,10,h+14,2,"#8a90a3",2);xaRR(c,x-12,y-h-20,w+24,8,3,"#5a6278",2);
  const gh=h*k;if(gh>1){c.beginPath();c.rect(x,y-h,w,gh);xaFillShade(c,col||"#ffc93c",x,x+w,y-h,y-h+gh);xaStroke(c,2.2);c.save();c.beginPath();c.rect(x,y-h,w,gh);c.clip();c.strokeStyle="rgba(31,42,68,.55)";c.lineWidth=3;for(let q=-h;q<w;q+=16){c.beginPath();c.moveTo(x+q,y-h+gh);c.lineTo(x+q+gh,y-h);c.stroke()}c.restore()}c.restore()}
/* recycling style bin with a coloured lid and a label plate */
function xsBin(c,x,y,w,h,col,lab,hot){c.save();c.lineJoin="round";if(hot)xaGlow(c,x+w/2,y+h/2,w,"rgba(255,240,150,.55)");
  c.beginPath();c.moveTo(x+4,y+10);c.lineTo(x+w-4,y+10);c.lineTo(x+w-10,y+h);c.lineTo(x+10,y+h);c.closePath();xaFillShade(c,col,x,x+w,y+10,y+h);xaStroke(c,2.5);
  xaRR(c,x,y,w,12,4,col,2.5);c.fillStyle="rgba(31,42,68,.25)";c.fillRect(x+4,y+8,w-8,3);
  if(lab){const L=String(lab).split("\n"),ph=8+L.length*11;xaRR(c,x+5,y+h-ph-8,w-10,ph,6,"#fffdf5",2);c.font=`800 ${w<70?9:11}px Nunito, sans-serif`;c.fillStyle=XA_INK;c.textAlign="center";L.forEach((l,k)=>c.fillText(l,x+w/2,y+h-ph-8+14+k*11));c.textAlign="left"}c.restore()}
/* storm debris and odds and ends. kind: can|sign|leaves|log|brick|rock|duck|weed */
function xsItem(c,kind,x,y,s,rot){s=s||1;c.save();c.translate(x,y);c.rotate(rot||0);c.scale(s,s);c.lineJoin="round";c.lineCap="round";
  if(kind==="can"){c.beginPath();c.roundRect(-9,-14,18,26,3);xaFillShade(c,"#cfd6e4",-9,9,-14,12);xaStroke(c,2);c.fillStyle="#ff6b6b";c.fillRect(-9,-6,18,9);c.beginPath();c.ellipse(0,-14,9,3,0,0,7);c.fillStyle="#eef2f8";c.fill();xaStroke(c,1.6)}
  else if(kind==="sign"){xaRR(c,-3,-6,6,22,1,"#8a90a3",1.8);c.beginPath();c.moveTo(0,-24);c.lineTo(16,-8);c.lineTo(0,8);c.lineTo(-16,-8);c.closePath();xaFillShade(c,"#ffc93c",-16,16,-24,8);xaStroke(c,2.2);c.fillStyle=XA_INK;c.fillRect(-1.5,-15,3,8);c.fillRect(-1.5,-4,3,3)}
  else if(kind==="leaves"){[[-8,0,"#3fae3a"],[6,-4,"#8bc34a"],[0,6,"#2f9a35"]].forEach(([dx,dy,col],k)=>{c.save();c.translate(dx,dy);c.rotate(k*1.3);c.beginPath();c.moveTo(-12,0);c.quadraticCurveTo(0,-10,12,0);c.quadraticCurveTo(0,10,-12,0);c.fillStyle=col;c.fill();xaStroke(c,1.8);c.beginPath();c.moveTo(-10,0);c.lineTo(10,0);c.strokeStyle="rgba(20,70,20,.6)";c.lineWidth=1.2;c.stroke();c.restore()})}
  else if(kind==="log"){c.beginPath();c.roundRect(-26,-9,48,18,8);xaFillShade(c,"#9b6b46",-26,22,-9,9);xaStroke(c,2.2);c.beginPath();c.ellipse(22,0,6,9,0,0,7);c.fillStyle="#e0b07a";c.fill();xaStroke(c,2);c.beginPath();c.ellipse(22,0,2.5,4,0,0,7);c.strokeStyle="#9b6b46";c.lineWidth=1.4;c.stroke();c.beginPath();c.moveTo(-8,-9);c.lineTo(-14,-18);c.lineTo(-6,-20);xaStroke(c,2);c.fillStyle="#3fae3a";c.beginPath();c.ellipse(-4,-21,6,3,.4,0,7);c.fill();xaStroke(c,1.4)}
  else if(kind==="brick"){c.beginPath();c.roundRect(-16,-9,32,18,2);xaFillShade(c,"#c8553d",-16,16,-9,9);xaStroke(c,2.2);c.fillStyle="rgba(60,20,10,.35)";[[-9,-2],[0,-2],[9,-2]].forEach(([a,b])=>{c.beginPath();c.arc(a,b+2,2.6,0,7);c.fill()})}
  else if(kind==="rock")xaRock(c,0,8,14,7,"#8d8f99");
  else if(kind==="duck"){c.beginPath();c.ellipse(0,2,14,10,0,0,7);c.fillStyle="#ffd23f";c.fill();xaStroke(c,2);c.beginPath();c.arc(8,-8,8,0,7);c.fill();xaStroke(c,2);c.beginPath();c.moveTo(15,-8);c.lineTo(22,-6);c.lineTo(15,-4);c.closePath();c.fillStyle="#ff9f1c";c.fill();xaStroke(c,1.5);c.beginPath();c.arc(10,-10,1.6,0,7);c.fillStyle=XA_INK;c.fill()}
  else if(kind==="weed"){[-8,0,8].forEach((dx,k)=>{c.beginPath();c.moveTo(dx,12);c.bezierCurveTo(dx-8,0,dx+8,-6,dx+(k-1)*4,-18);c.lineWidth=5;c.strokeStyle=XA_INK;c.stroke();c.lineWidth=3;c.strokeStyle=k%2?"#5a8f3a":"#3f7a3a";c.stroke()})}
  c.restore()}
/* Puffin Point: the harbour town. o:{t,storm,rain,lit,lightOn,flood,gate,rainbow,boats,seed,poleDown,siren} */
function xsTown(c,W,H,gy,o){o=o||{};const t=o.t||0,st=o.storm||0;c.save();c.lineCap="round";c.lineJoin="round";
  xsSky(c,W,H,{storm:st,sun:[W*.82,60],rainbow:o.rainbow?[W*.62,gy+10,150,o.rainbow]:null});
  const nC=Math.round(st*6);for(let k=0;k<nC;k++)xsCloud(c,(k*173+40)%W,40+(k%3)*22,.9+(k%2)*.3,.45+st*.5,t+k);
  if(st<.4){xaCloud(c,W*.25,70,.6,.9-st);xaCloud(c,W*.55,50,.5,.8-st)}
  if(o.flash)c.save(),c.globalAlpha=o.flash*.35,c.fillStyle="#fffbe0",c.fillRect(0,0,W,H),c.restore();
  if(o.bolt)xsBolt(c,o.bolt[0],30,o.bolt[1],o.bolt[2],o.bolt[3]);
  /* far hills */c.fillStyle=st>.5?"#5f7a6a":"#8cc58a";c.beginPath();c.moveTo(W*.42,gy-30);c.quadraticCurveTo(W*.6,gy-90,W*.78,gy-40);c.quadraticCurveTo(W*.9,gy-80,W,gy-50);c.lineTo(W,gy);c.lineTo(W*.42,gy);c.fill();
  /* sea on the left */const sx=W*.4;xsSea(c,0,gy-26,sx+20,H-gy+26,t,st);
  /* lighthouse rocks */xsLighthouse(c,W*.12,gy-6,.9,{on:o.lightOn,t});
  if(o.boats!==false){xsBoat(c,W*.26,gy+20,.7,{t,rock:.05+st*.2,col:"#4cc9f0"});xsBoat(c,W*.33,gy+42,.6,{t:t+2,rock:.05+st*.2,col:"#ffc93c"})}
  /* sea wall with flood gate */c.beginPath();c.moveTo(sx,gy-30);c.lineTo(sx+28,gy-30);c.lineTo(sx+40,H);c.lineTo(sx-6,H);c.closePath();xaFillShade(c,"#a8a3a0",sx-6,sx+40,gy-30,H);xaStroke(c,2.5);
  /* land */c.beginPath();c.moveTo(sx+24,gy-30);c.lineTo(W,gy-30);c.lineTo(W,H);c.lineTo(sx+36,H);c.closePath();const lg=c.createLinearGradient(0,gy-30,0,H);lg.addColorStop(0,st>.5?"#6f9a5a":"#8fd06e");lg.addColorStop(1,st>.5?"#4f7440":"#5fa64c");c.fillStyle=lg;c.fill();xaStroke(c,2.5);
  /* road */c.fillStyle="#7d8396";c.fillRect(sx+30,gy+34,W-sx-30,26);c.fillStyle="#fff3b0";for(let x=sx+44;x<W;x+=40)c.fillRect(x,gy+46,20,3);
  xsGate(c,sx+44,gy+60,40,52,o.gate||0,"#ffc93c");
  if(o.flood){c.fillStyle="rgba(60,140,200,.55)";c.beginPath();c.moveTo(sx+30,H);c.lineTo(sx+30,H-o.flood*30);for(let x=sx+30;x<=W;x+=20)c.lineTo(x,H-o.flood*30+Math.sin(x*.1+t*3)*3);c.lineTo(W,H);c.fill()}
  /* buildings: houses, clinic, school shelter */
  const lit=o.lit||{};xsHouse(c,W*.53,gy+30,.8,{col:"#ffd6c2",lit:lit.homes});xsHouse(c,W*.6,gy+24,.7,{col:"#bfeaff",roof:"#3a6fd8",lit:lit.homes});
  /* clinic */const cx=W*.68;c.beginPath();c.rect(cx-30,gy-34,60,58);xaFillShade(c,"#fffdf5",cx-30,cx+30,gy-34,gy+24);xaStroke(c,2.5);xaRR(c,cx-34,gy-40,68,10,3,"#cfd6e4",2);c.fillStyle="#ff4d3d";c.fillRect(cx-4,gy-26,8,20);c.fillRect(cx-10,gy-20,20,8);[[-22,-2],[10,-2]].forEach(([dx,dy])=>{if(lit.clinic)xaGlow(c,cx+dx+6,gy+dy+6,18,"rgba(255,220,120,.45)");xaRR(c,cx+dx,gy+dy,12,12,2,lit.clinic?"#ffe28a":"#9fd8ff",1.8)});xaRR(c,cx-6,gy+6,12,18,2,"#5a6278",1.8);
  /* school (shelter) */const sx2=W*.82;c.beginPath();c.rect(sx2-52,gy-30,104,56);xaFillShade(c,"#ffe9a8",sx2-52,sx2+52,gy-30,gy+26);xaStroke(c,2.5);c.beginPath();c.moveTo(sx2-60,gy-28);c.lineTo(sx2,gy-58);c.lineTo(sx2+60,gy-28);c.closePath();xaFillShade(c,"#7b5cff",sx2-60,sx2+60,gy-58,gy-28);xaStroke(c,2.5);
  xaRR(c,sx2-30,gy-50,60,14,4,"#fffdf5",1.8);c.font="800 9px Nunito, sans-serif";c.fillStyle=XA_INK;c.textAlign="center";c.fillText("SHELTER",sx2,gy-40);c.textAlign="left";
  [-42,-24,14,32].forEach(dx=>{if(lit.shelter)xaGlow(c,sx2+dx+5,gy-10,16,"rgba(255,220,120,.45)");xaRR(c,sx2+dx,gy-16,11,12,2,lit.shelter?"#ffe28a":"#9fd8ff",1.6)});xaRR(c,sx2-8,gy+4,16,22,2,"#5a3a2e",1.8);
  xsPole(c,W*.47,gy+34,.7,o.poleDown);xsPole(c,W*.94,gy+34,.7,o.poleDown);
  if(!o.poleDown){c.strokeStyle="rgba(31,42,68,.6)";c.lineWidth=1.2;[-12,0,12].forEach(dy=>{c.beginPath();c.moveTo(W*.47,gy-26+dy*.7*0);c.quadraticCurveTo(W*.7,gy-10,W*.94,gy-26);c.stroke()})}
  xsSiren(c,W*.74,gy+36,.6,o.siren,t);
  if(o.rain)xsRain(c,0,0,W,H,o.rain,t,.4+st*.3);
  c.restore()}
/* postcard stamp: cloud with a bolt */
function xsBadge(c,x,y,r,t){c.save();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle="#3a6fd8";c.fill();c.lineWidth=2.5;c.strokeStyle=XA_INK;c.stroke();c.beginPath();c.arc(x,y,r,0,7);c.clip();
  c.fillStyle="#e8eef8";c.beginPath();[[-8,-2,8],[0,-7,9],[9,-2,7]].forEach(([dx,dy,rr])=>{c.moveTo(x+dx+rr,y+dy);c.arc(x+dx,y+dy,rr,0,7)});c.fill();
  c.beginPath();c.moveTo(x+1,y+2);c.lineTo(x-5,y+12);c.lineTo(x,y+12);c.lineTo(x-3,y+20);c.lineTo(x+7,y+8);c.lineTo(x+2,y+8);c.lineTo(x+5,y+2);c.closePath();c.fillStyle="#ffd23f";c.fill();c.lineWidth=1.4;c.stroke();c.restore()}
/* sky. o:{night 0..1, dawn, sun:[x,y], moon:[x,y], t} */
function xfSky(c,W,H,o){o=o||{};const n=Math.max(0,Math.min(1,o.night||0)),mix=(a,b)=>a.map((v,i)=>Math.round(v+(b[i]-v)*n)),rgb=a=>`rgb(${a[0]},${a[1]},${a[2]})`;
  const top=o.dawn?[255,170,140]:[96,196,236],mid=o.dawn?[255,214,160]:[186,232,236],bot=o.dawn?[255,236,200]:[226,248,232];
  const sk=c.createLinearGradient(0,0,0,H);sk.addColorStop(0,rgb(mix(top,[18,24,58])));sk.addColorStop(.6,rgb(mix(mid,[38,52,96])));sk.addColorStop(1,rgb(mix(bot,[52,78,108])));c.fillStyle=sk;c.fillRect(0,0,W,H);
  if(n>.3){const R=xaRng(31);c.fillStyle=`rgba(255,255,255,${(n-.3)*1.2})`;for(let k=0;k<70;k++){const x=R()*W,y=R()*H*.7,r=R()*1.4+.4,tw=.6+.4*Math.sin((o.t||0)*2+k);c.globalAlpha=Math.min(1,(n-.3)*1.4)*tw;c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.globalAlpha=1}
  if(o.moon&&n>.2){const[mx,my]=o.moon;c.save();c.globalAlpha=Math.min(1,n*1.3);xaGlow(c,mx,my,70,"rgba(220,230,255,.45)");c.beginPath();c.arc(mx,my,20,0,7);c.fillStyle="#f4f1dc";c.fill();xaStroke(c,2.5);c.fillStyle="rgba(150,150,130,.35)";[[-6,-4,4],[6,5,3],[3,-9,2]].forEach(([dx,dy,r])=>{c.beginPath();c.arc(mx+dx,my+dy,r,0,7);c.fill()});c.restore()}
  if(o.sun&&n<.6){const[sx,sy]=o.sun,a=1-n/.6;c.save();c.globalAlpha=a;xaGlow(c,sx,sy,90,o.dawn?"rgba(255,180,110,.85)":"rgba(255,245,190,.8)");c.beginPath();c.arc(sx,sy,24,0,7);c.fillStyle=o.dawn?"#ffb36b":"#ffe270";c.fill();c.lineWidth=3;c.strokeStyle=o.dawn?"#e07a3a":"#f5b82e";c.stroke();c.restore()}}
/* a row of soft canopy crowns along y (distance 0 far .. 1 near) */
function xfCanopyRow(c,W,y,dist,seed,night){const R=xaRng(seed),cols=[["#9fd8b0","#b9e6c4"],["#5fb878","#79c98c"],["#3d9a58","#52b06a"]],k=Math.min(2,Math.round(dist*2)),col=cols[k];
  const dk=night?.55:0,shade=(hex)=>{if(!dk)return hex;const v=parseInt(hex.slice(1),16),r=v>>16,g=(v>>8)&255,b=v&255;return`rgb(${Math.round(r*(1-dk)+20*dk)},${Math.round(g*(1-dk)+40*dk)},${Math.round(b*(1-dk)+70*dk)})`};
  const C=[];let x=-20;while(x<W+40){const r=22+R()*22+dist*14;C.push([x+r,y-R()*14,r]);x+=r*1.5}
  const path=()=>{c.beginPath();C.forEach(([cx,cy,r])=>{c.moveTo(cx+r,cy);c.arc(cx,cy,r,0,7)});c.rect(-20,y,W+60,90)};
  if(dist>.4){path();c.lineWidth=5;c.strokeStyle="rgba(31,42,68,.45)";c.stroke()}path();c.fillStyle=shade(col[0]);c.fill();
  c.save();path();c.clip();c.fillStyle=shade(col[1]);C.forEach(([cx,cy,r])=>{c.beginPath();c.arc(cx-r*.3,cy-r*.35,r*.55,0,7);c.fill()});c.fillStyle="rgba(20,60,40,.12)";c.fillRect(-20,y+4,W+60,90);c.restore()}
/* ground strip with leaf litter */
function xfGround(c,W,gy,H,night){const gr=c.createLinearGradient(0,gy,0,H);gr.addColorStop(0,night?"#2c4a34":"#6fbf5a");gr.addColorStop(.25,night?"#24402c":"#58a648");gr.addColorStop(1,night?"#1b3022":"#3f7f36");c.fillStyle=gr;c.fillRect(0,gy,W,H-gy);
  c.fillStyle=XA_INK;c.fillRect(0,gy-1,W,3);const R=xaRng(12);for(let k=0;k<W/14;k++){const x=R()*W,y=gy+6+R()*(H-gy-8);c.fillStyle=["#c98a4b","#a8763a","#e0a85a","#7fae4a"][k%4];c.globalAlpha=night?.35:.7;c.beginPath();c.ellipse(x,y,5,2.4,R()*3,0,7);c.fill()}c.globalAlpha=1}
/* big rainforest tree with buttress roots. o:{kind:"kapok"|"fig", night, t, vines} */
function xfTree(c,x,gy,s,o){o=o||{};s=s||1;c.save();c.translate(x,gy);c.scale(s,s);c.lineJoin="round";c.lineCap="round";const nt=o.night?.45:0;
  const trunk=o.kind==="fig"?"#8a6a48":"#b59a7a";
  c.beginPath();c.moveTo(-46,0);c.quadraticCurveTo(-20,-10,-16,-60);c.lineTo(-14,-250);c.lineTo(14,-250);c.lineTo(16,-60);c.quadraticCurveTo(20,-10,46,0);c.quadraticCurveTo(24,-4,12,-14);c.quadraticCurveTo(0,-4,-12,-14);c.quadraticCurveTo(-24,-4,-46,0);c.closePath();
  xaFillShade(c,trunk,-46,46,-250,0);xaStroke(c,3);c.strokeStyle="rgba(60,40,20,.25)";c.lineWidth=2;for(let k=0;k<5;k++){c.beginPath();c.moveTo(-6+k*3,-30-k*30);c.quadraticCurveTo(-2+k*2,-60-k*30,-6+k*3,-90-k*30);c.stroke()}
  /* branches */c.strokeStyle=XA_INK;c.lineWidth=12;c.beginPath();c.moveTo(-6,-220);c.quadraticCurveTo(-50,-240,-90,-232);c.moveTo(6,-230);c.quadraticCurveTo(50,-252,96,-244);c.stroke();c.strokeStyle=trunk;c.lineWidth=7;c.stroke();
  /* crown */const blobs=[[-96,-262,42],[-50,-292,50],[8,-306,56],[64,-290,50],[104,-264,40],[-20,-262,44],[44,-262,44]];
  const crown=()=>{c.beginPath();blobs.forEach(([bx,by,r])=>{c.moveTo(bx+r,by);c.arc(bx,by,r,0,7)})};
  crown();c.lineWidth=6;c.strokeStyle=XA_INK;c.stroke();crown();c.fillStyle=nt?"#1f4a32":"#3f9a52";c.fill();
  c.save();crown();c.clip();c.fillStyle=nt?"#2a5e3e":"#5cbf68";blobs.forEach(([bx,by,r])=>{c.beginPath();c.arc(bx-r*.25,by-r*.3,r*.6,0,7);c.fill()});c.fillStyle="rgba(10,40,20,.22)";c.fillRect(-150,-262,300,60);c.restore();
  if(o.vines!==false){c.strokeStyle=nt?"#2c5a3a":"#2e8a4a";c.lineWidth=3;[[-80,-232,70],[70,-246,90],[-30,-262,60]].forEach(([vx,vy,l],k)=>{const sw=Math.sin((o.t||0)*1.2+k)*4;c.beginPath();c.moveTo(vx,vy);c.quadraticCurveTo(vx+sw,vy+l*.5,vx+sw*1.5,vy+l);c.stroke();c.fillStyle=nt?"#2c5a3a":"#3fa75a";for(let q=1;q<4;q++){c.beginPath();c.ellipse(vx+sw*q/3+4,vy+l*q/4,5,2.5,.5,0,7);c.fill()}})}
  c.restore()}
/* palm-like understory plant */
function xfPalm(c,x,gy,s,t,night){s=s||1;c.save();c.translate(x,gy);c.scale(s,s);c.strokeStyle=XA_INK;c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-4,-40,2,-80);c.stroke();c.strokeStyle="#8a6a48";c.lineWidth=3;c.stroke();
  for(let k=0;k<6;k++){const a=-Math.PI/2+(k-2.5)*.5+Math.sin((t||0)+k)*.04;c.save();c.translate(2,-80);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(26,-10,52,6);c.quadraticCurveTo(26,4,0,0);c.fillStyle=night?"#2a5e3e":(k%2?"#3fa75a":"#5cc46e");c.fill();xaStroke(c,2);c.restore()}c.restore()}
/* fern */
function xfFern(c,x,gy,s,t,night){s=s||1;c.save();c.translate(x,gy);c.scale(s,s);for(let k=0;k<5;k++){const a=-Math.PI/2+(k-2)*.45+Math.sin((t||0)*1.5+k)*.05;c.save();c.rotate(a+Math.PI/2);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-8,-22,0,-42);c.quadraticCurveTo(8,-22,0,0);c.fillStyle=night?"#24543a":(k%2?"#52b06a":"#3d9a58");c.fill();xaStroke(c,1.8);c.strokeStyle="rgba(255,255,255,.3)";c.lineWidth=1;c.beginPath();c.moveTo(0,-2);c.lineTo(0,-38);c.stroke();c.restore()}c.restore()}
/* heliconia flower */
function xfFlower(c,x,gy,s,night){s=s||1;c.save();c.translate(x,gy);c.scale(s,s);c.strokeStyle="#2e8a4a";c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(0,-34);c.stroke();[[-1,-34],[1,-26],[-1,-18]].forEach(([d,y],k)=>{c.beginPath();c.moveTo(0,y);c.lineTo(d*14,y-6);c.lineTo(0,y-8);c.closePath();c.fillStyle=night?"#7a3a3a":(k%2?"#ffb02e":"#ff5a4a");c.fill();xaStroke(c,1.6)});c.restore()}
/* fallen log lying along the ground, centre (x,y), length len, radius r. o:{mush, rot, moss} */
function xfLog(c,x,y,len,r,o){o=o||{};c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);c.lineJoin="round";
  c.beginPath();c.ellipse(0,r*.9,len/2,r*.3,0,0,7);c.fillStyle="rgba(20,30,20,.25)";c.fill();
  c.beginPath();c.roundRect(-len/2,-r,len,r*2,r);xaFillShade(c,"#9a6a3e",-len/2,len/2,-r,r,"rgba(60,30,10,.25)",0);c.save();c.clip();c.fillStyle="rgba(60,30,10,.28)";c.fillRect(-len/2,r*.2,len,r);c.strokeStyle="rgba(60,30,10,.4)";c.lineWidth=2;
  for(let k=0;k<len/18;k++){const lx=-len/2+12+k*18;c.beginPath();c.moveTo(lx,-r+3);c.quadraticCurveTo(lx+6,0,lx,r-3);c.stroke()}if(o.moss!==false){c.fillStyle="#5cc46e";for(let k=0;k<len/26;k++){c.beginPath();c.arc(-len/2+16+k*26,-r+2,6,0,7);c.fill()}}c.restore();
  c.beginPath();c.roundRect(-len/2,-r,len,r*2,r);xaStroke(c,2.5);
  c.beginPath();c.ellipse(len/2-r*.35,0,r*.45,r*.95,0,0,7);c.fillStyle="#e8c48e";c.fill();xaStroke(c,2.5);c.strokeStyle="#b5895a";c.lineWidth=1.5;[.6,.32].forEach(f=>{c.beginPath();c.ellipse(len/2-r*.35,0,r*.45*f,r*.95*f,0,0,7);c.stroke()});
  if(o.mush){[[-len*.25,-r],[-len*.1,-r-1],[len*.12,-r]].forEach(([mx,my],k)=>{c.fillStyle="#fff4e0";c.fillRect(mx-1.5,my-8,3,8);c.beginPath();c.arc(mx,my-8,6-k,Math.PI,0);c.fillStyle=k===1?"#ffb02e":"#ff6b4a";c.fill();xaStroke(c,1.4);c.fillStyle="#fff";c.beginPath();c.arc(mx-2,my-10,1.2,0,7);c.fill()})}
  c.restore()}
/* research station on stilts. o:{lit, t, sign} */
function xfStation(c,x,gy,s,o){o=o||{};s=s||1;c.save();c.translate(x,gy);c.scale(s,s);c.lineJoin="round";c.lineCap="round";
  [-70,-24,24,70].forEach(px=>{xaRR(c,px-5,-96,10,96,3,"#8a6a48",2.5)});c.strokeStyle="#6e5236";c.lineWidth=3;c.beginPath();c.moveTo(-70,-20);c.lineTo(-24,-80);c.moveTo(70,-20);c.lineTo(24,-80);c.stroke();
  /* ladder */c.strokeStyle=XA_INK;c.lineWidth=3;c.beginPath();c.moveTo(92,0);c.lineTo(84,-100);c.moveTo(108,0);c.lineTo(100,-100);for(let k=1;k<6;k++){c.moveTo(92-k*1.3,-k*17);c.lineTo(108-k*1.3,-k*17)}c.stroke();
  xaRR(c,-96,-108,206,14,4,"#b5895a",2.5);
  c.beginPath();c.rect(-82,-180,164,72);xaFillShade(c,"#f4e2c0",-82,82,-180,-108);xaStroke(c,3);c.strokeStyle="rgba(120,80,40,.22)";c.lineWidth=1.5;for(let y=-170;y<-110;y+=10){c.beginPath();c.moveTo(-80,y);c.lineTo(80,y);c.stroke()}
  [[-66,-164],[30,-164]].forEach(([wx,wy])=>{if(o.lit)xaGlow(c,wx+18,wy+14,40,"rgba(255,220,120,.6)");xaRR(c,wx,wy,36,28,4,o.lit?"#ffe28a":"#9ff7ff",2.5);c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(wx+18,wy);c.lineTo(wx+18,wy+28);c.stroke()});
  xaRR(c,-10,-156,26,48,3,"#5a3a2e",2.5);c.beginPath();c.arc(10,-130,2,0,7);c.fillStyle="#ffc93c";c.fill();
  /* roof */c.beginPath();c.moveTo(-104,-176);c.lineTo(0,-226);c.lineTo(104,-176);c.closePath();xaFillShade(c,"#3a8a5a",-104,104,-226,-176);xaStroke(c,3);c.strokeStyle="rgba(255,255,255,.25)";c.lineWidth=2;for(let k=-3;k<=3;k++){c.beginPath();c.moveTo(k*14,-220+Math.abs(k)*2);c.lineTo(k*30,-178);c.stroke()}
  /* solar panel + dish */c.save();c.translate(-50,-208);c.rotate(-.42);xaRR(c,-22,-8,44,14,2,"#2f4fa8",2);c.strokeStyle="rgba(255,255,255,.5)";c.lineWidth=1;for(let k=-11;k<22;k+=11){c.beginPath();c.moveTo(k,-8);c.lineTo(k,6);c.stroke()}c.restore();
  c.save();c.translate(54,-214);xaRR(c,-2,0,4,14,1,"#9aa3b8",1.5);c.rotate(-.6+Math.sin((o.t||0)*.6)*.15);c.beginPath();c.ellipse(0,-2,14,6,0,Math.PI,0);c.fillStyle="#eef2f8";c.fill();xaStroke(c,2);c.restore();
  if(o.sign!==false){xaRR(c,-52,-104,104,22,6,"#fffdf5",2.5);c.font="900 12px Nunito, sans-serif";c.fillStyle=XA_INK;c.textAlign="center";c.fillText("CANOPY CAMP",0,-88);c.textAlign="left"}
  c.restore()}
/* Moss the sloth, hanging under a branch at (x,y) = where the hands grip. o:{wave, t, sleepy} */
function xfSloth(c,x,y,s,o){o=o||{};s=s||1;const t=o.t||0,sw=Math.sin(t*.8)*.06;c.save();c.translate(x,y);c.scale(s,s);c.rotate(sw);c.lineJoin="round";c.lineCap="round";
  const fur="#a98a68",dk="#7d6248";
  /* arms */c.strokeStyle=XA_INK;c.lineWidth=11;c.beginPath();c.moveTo(-14,0);c.lineTo(-12,30);c.moveTo(14,0);c.lineTo(o.wave?22:12,30);c.stroke();c.strokeStyle=fur;c.lineWidth=7;c.stroke();
  /* body */c.beginPath();c.ellipse(0,46,26,22,0,0,7);xaFillShade(c,fur,-26,26,24,68);xaStroke(c,2.5);c.fillStyle="rgba(120,180,90,.35)";c.beginPath();c.ellipse(8,40,10,6,.4,0,7);c.fill();
  /* legs hooked up */c.strokeStyle=XA_INK;c.lineWidth=11;c.beginPath();c.moveTo(-18,56);c.quadraticCurveTo(-34,30,-24,2);c.moveTo(18,56);c.quadraticCurveTo(34,30,24,2);c.stroke();c.strokeStyle=fur;c.lineWidth=7;c.stroke();
  c.strokeStyle=XA_INK;c.lineWidth=2;[[-14,0],[14,0],[-24,2],[24,2]].forEach(([hx,hy])=>{c.beginPath();c.moveTo(hx-3,hy+3);c.lineTo(hx-3,hy-3);c.moveTo(hx+3,hy+3);c.lineTo(hx+3,hy-3);c.stroke()});
  /* head (upside down-ish, facing us) */c.save();c.translate(0,74);c.beginPath();c.arc(0,0,18,0,7);xaFillShade(c,"#c9ab88",-18,18,-18,18);xaStroke(c,2.5);
  c.beginPath();c.ellipse(0,1,14,10,0,0,7);c.fillStyle="#f1e2c8";c.fill();
  [-1,1].forEach(d=>{c.beginPath();c.ellipse(d*7,-1,6,3.5,d*-.4,0,7);c.fillStyle=dk;c.fill();c.beginPath();c.arc(d*7,-1,2,0,7);c.fillStyle=XA_INK;c.fill();if(o.sleepy){c.fillStyle=dk;c.fillRect(d*7-3,-3,6,2)}});
  c.beginPath();c.ellipse(0,4,3,2,0,0,7);c.fillStyle=XA_INK;c.fill();c.strokeStyle=XA_INK;c.lineWidth=1.8;c.beginPath();c.arc(0,6,4,.3,Math.PI-.3);c.stroke();c.restore();
  if(o.wave){const a=Math.sin(t*5)*.4;c.save();c.translate(22,30);c.rotate(a);c.strokeStyle=XA_INK;c.lineWidth=10;c.beginPath();c.moveTo(0,0);c.lineTo(8,16);c.stroke();c.strokeStyle=fur;c.lineWidth=6;c.stroke();c.restore()}
  c.restore()}
/* a branch for Moss to hang from */
function xfBranch(c,x0,y0,x1,y1,night){c.lineCap="round";c.strokeStyle=XA_INK;c.lineWidth=12;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2,(y0+y1)/2-8,x1,y1);c.stroke();c.strokeStyle=night?"#5a4632":"#8a6a48";c.lineWidth=7;c.stroke();
  c.fillStyle=night?"#24543a":"#3fa75a";for(let k=0;k<4;k++){const u=.2+k*.22,lx=x0+(x1-x0)*u,ly=y0+(y1-y0)*u-6;c.beginPath();c.ellipse(lx,ly-4,9,4,-.5+k*.3,0,7);c.fill();xaStroke(c,1.4)}}
/* animals: baseline y at the feet, facing right (dir -1 flips). o:{t, walk} */
function xfAnimal(c,kind,x,y,s,o){o=o||{};s=s||1;const t=o.t||0,wk=o.walk?Math.sin(t*10):0;c.save();c.translate(x,y);c.scale(s*(o.dir||1),s);c.lineJoin="round";c.lineCap="round";
  const sh=(rx)=>{c.beginPath();c.ellipse(0,1,rx,3,0,0,7);c.fillStyle="rgba(20,30,20,.22)";c.fill()};
  const eye=(ex,ey,r)=>{c.beginPath();c.arc(ex,ey,r||2.6,0,7);c.fillStyle="#fff";c.fill();c.lineWidth=1.2;c.strokeStyle=XA_INK;c.stroke();c.beginPath();c.arc(ex+.6,ey,(r||2.6)*.5,0,7);c.fillStyle=XA_INK;c.fill()};
  const legs=(xs,top,len,col)=>{xs.forEach((lx,k)=>{const sw=(k%2?wk:-wk)*4;c.strokeStyle=XA_INK;c.lineWidth=6;c.beginPath();c.moveTo(lx,top);c.lineTo(lx+sw,top+len);c.stroke();c.strokeStyle=col;c.lineWidth=3.2;c.stroke()})};
  if(kind==="frog"){sh(12);c.beginPath();c.ellipse(0,-8,12,8,0,0,7);xaFillShade(c,"#3fbf5a",-12,12,-16,0);xaStroke(c,2);c.beginPath();c.ellipse(-8,-2,6,3,0,0,7);c.ellipse(8,-2,6,3,0,0,7);c.fillStyle="#2e9a48";c.fill();xaStroke(c,1.5);
    c.fillStyle="#ff9f1c";c.beginPath();c.ellipse(0,-6,6,3,0,0,7);c.fill();eye(-5,-15,3.4);eye(5,-15,3.4);c.fillStyle="#d22";c.beginPath();c.arc(-4.4,-15,1.5,0,7);c.arc(5.6,-15,1.5,0,7);c.fill()}
  else if(kind==="agouti"){sh(18);legs([-10,-4,8,12],-10,10,"#7a4a2a");c.beginPath();c.ellipse(0,-16,18,10,0,0,7);xaFillShade(c,"#b0703a",-18,18,-26,-6);xaStroke(c,2);c.beginPath();c.ellipse(18,-20,8,6,-.3,0,7);c.fillStyle="#b0703a";c.fill();xaStroke(c,2);
    c.beginPath();c.ellipse(16,-27,2.5,4,0,0,7);c.fillStyle="#d89a6a";c.fill();xaStroke(c,1.5);eye(20,-21,2);c.fillStyle=XA_INK;c.beginPath();c.arc(26,-19,1.5,0,7);c.fill()}
  else if(kind==="tapir"){sh(34);legs([-22,-12,14,24],-12,12,"#2b2f3a");c.beginPath();c.ellipse(0,-26,34,17,0,0,7);xaFillShade(c,"#3a3f4e",-34,34,-43,-9);xaStroke(c,2.5);c.save();c.beginPath();c.ellipse(0,-26,34,17,0,0,7);c.clip();c.fillStyle="#e8e8ea";c.fillRect(-14,-44,22,36);c.restore();c.beginPath();c.ellipse(0,-26,34,17,0,0,7);xaStroke(c,2.5);
    c.beginPath();c.ellipse(34,-28,13,10,.2,0,7);c.fillStyle="#3a3f4e";c.fill();xaStroke(c,2.5);c.beginPath();c.moveTo(44,-26);c.quadraticCurveTo(54,-24,52,-16);c.lineWidth=6;c.strokeStyle=XA_INK;c.stroke();c.lineWidth=3.5;c.strokeStyle="#3a3f4e";c.stroke();
    c.beginPath();c.ellipse(30,-38,3,5,-.3,0,7);c.fillStyle="#3a3f4e";c.fill();xaStroke(c,1.5);eye(38,-31,2.2)}
  else if(kind==="monkey"){sh(14);const bob=Math.abs(wk)*3;c.strokeStyle=XA_INK;c.lineWidth=5;c.beginPath();c.moveTo(-12,-14);c.bezierCurveTo(-30,-14,-34,-40,-22,-44);c.stroke();c.strokeStyle="#6a4426";c.lineWidth=2.6;c.stroke();
    legs([-6,6],-10-bob,10+bob,"#6a4426");c.beginPath();c.ellipse(0,-20-bob,12,12,0,0,7);xaFillShade(c,"#7a4f2c",-12,12,-32,-8);xaStroke(c,2);c.beginPath();c.arc(6,-36-bob,10,0,7);c.fillStyle="#7a4f2c";c.fill();xaStroke(c,2);
    c.beginPath();c.ellipse(8,-34-bob,7,6,0,0,7);c.fillStyle="#f1d2a8";c.fill();eye(6,-37-bob,2);eye(11,-37-bob,2);c.beginPath();c.arc(-3,-38-bob,3.5,0,7);c.fillStyle="#f1d2a8";c.fill();xaStroke(c,1.4)}
  else if(kind==="ocelot"){sh(26);legs([-16,-8,10,18],-10,10,"#e0a24a");c.strokeStyle=XA_INK;c.lineWidth=6;c.beginPath();c.moveTo(-24,-16);c.quadraticCurveTo(-40,-14,-42,-28);c.stroke();c.strokeStyle="#e0a24a";c.lineWidth=3;c.stroke();
    c.beginPath();c.ellipse(0,-18,26,10,0,0,7);xaFillShade(c,"#f0b85a",-26,26,-28,-8);xaStroke(c,2);c.fillStyle="#6a4426";[[-14,-20],[-4,-22],[6,-18],[14,-22],[-8,-14],[2,-14]].forEach(([sx,sy])=>{c.beginPath();c.ellipse(sx,sy,3,2,0,0,7);c.fill()});
    c.beginPath();c.arc(28,-24,9,0,7);c.fillStyle="#f0b85a";c.fill();xaStroke(c,2);[[23,-33],[33,-33]].forEach(([ex,ey])=>{c.beginPath();c.moveTo(ex-3,ey+3);c.lineTo(ex,ey-4);c.lineTo(ex+3,ey+3);c.fillStyle="#f0b85a";c.fill();xaStroke(c,1.4)});eye(26,-25,2);eye(32,-25,2);c.fillStyle="#d86a6a";c.beginPath();c.arc(35,-21,1.5,0,7);c.fill()}
  else if(kind==="deer"){sh(22);legs([-14,-8,10,16],-16,16,"#a0663a");c.beginPath();c.ellipse(0,-24,22,11,0,0,7);xaFillShade(c,"#c07a42",-22,22,-35,-13);xaStroke(c,2);c.strokeStyle=XA_INK;c.lineWidth=7;c.beginPath();c.moveTo(16,-28);c.lineTo(22,-40);c.stroke();c.strokeStyle="#c07a42";c.lineWidth=4;c.stroke();
    c.beginPath();c.ellipse(26,-42,9,6,.3,0,7);c.fillStyle="#c07a42";c.fill();xaStroke(c,2);c.beginPath();c.ellipse(20,-50,2.5,5,-.4,0,7);c.fillStyle="#c07a42";c.fill();xaStroke(c,1.4);eye(27,-44,2);c.fillStyle="#fff";[[-10,-28],[-2,-30],[6,-27]].forEach(([dx,dy])=>{c.beginPath();c.arc(dx,dy,1.6,0,7);c.fill()})}
  else if(kind==="sloth"){sh(20);c.beginPath();c.ellipse(0,-14,20,13,0,0,7);xaFillShade(c,"#a98a68",-20,20,-27,-1);xaStroke(c,2);c.beginPath();c.arc(18,-20,10,0,7);c.fillStyle="#c9ab88";c.fill();xaStroke(c,2);c.beginPath();c.ellipse(19,-19,7,5,0,0,7);c.fillStyle="#f1e2c8";c.fill();
    [15,23].forEach(ex=>{c.beginPath();c.ellipse(ex,-20,3,2,0,0,7);c.fillStyle="#7d6248";c.fill();c.beginPath();c.arc(ex,-20,1,0,7);c.fillStyle=XA_INK;c.fill()});c.strokeStyle=XA_INK;c.lineWidth=1.4;c.beginPath();c.arc(19,-16,2.5,.3,Math.PI-.3);c.stroke();
    c.strokeStyle=XA_INK;c.lineWidth=6;c.beginPath();c.moveTo(8,-4);c.lineTo(12+wk*2,0);c.moveTo(-10,-4);c.lineTo(-14-wk*2,0);c.stroke();c.strokeStyle="#a98a68";c.lineWidth=3;c.stroke()}
  else if(kind==="toucan"||kind==="macaw"||kind==="bellbird"){const fl=o.fly?Math.sin(t*14):null;sh(10);
    const body=kind==="toucan"?"#2b2f3a":kind==="macaw"?"#e8402e":"#f4f6fb";c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(-4,0);c.lineTo(-3,-8);c.moveTo(3,0);c.lineTo(3,-8);c.stroke();
    if(kind==="macaw"){c.beginPath();c.moveTo(-8,-16);c.lineTo(-26,-2);c.lineTo(-20,-1);c.lineTo(-6,-12);c.closePath();c.fillStyle="#2f6fd8";c.fill();xaStroke(c,1.6)}
    c.beginPath();c.ellipse(0,-17,10,12,-.2,0,7);xaFillShade(c,body,-10,10,-29,-5);xaStroke(c,2);
    if(kind==="toucan"){c.beginPath();c.ellipse(4,-22,6,6,0,0,7);c.fillStyle="#ffe270";c.fill()}
    c.beginPath();c.arc(4,-28,7.5,0,7);c.fillStyle=body;c.fill();xaStroke(c,2);
    if(kind==="toucan"){c.beginPath();c.moveTo(9,-32);c.quadraticCurveTo(28,-32,30,-24);c.quadraticCurveTo(20,-23,9,-24);c.closePath();const bg=c.createLinearGradient(9,0,30,0);bg.addColorStop(0,"#7cd44a");bg.addColorStop(.5,"#ff9f1c");bg.addColorStop(1,"#e8402e");c.fillStyle=bg;c.fill();xaStroke(c,1.6)}
    else if(kind==="macaw"){c.beginPath();c.moveTo(10,-31);c.quadraticCurveTo(17,-30,15,-22);c.quadraticCurveTo(12,-25,10,-25);c.closePath();c.fillStyle="#2b2f3a";c.fill();xaStroke(c,1.4);c.fillStyle="#fff";c.beginPath();c.arc(6,-28,4,0,7);c.fill()}
    else{c.beginPath();c.moveTo(10,-30);c.lineTo(16,-28);c.lineTo(10,-26);c.closePath();c.fillStyle="#2b2f3a";c.fill();c.strokeStyle="#4a4f5e";c.lineWidth=2;c.beginPath();c.moveTo(10,-26);c.quadraticCurveTo(14,-18,11,-12);c.stroke()}
    eye(6,-30,2);
    c.save();c.translate(-2,-18);c.rotate(fl==null?.3:fl*.7);c.beginPath();c.ellipse(-6,0,10,5,.5,0,7);c.fillStyle=kind==="macaw"?"#ffc93c":kind==="toucan"?"#3a3f4e":"#dfe6f2";c.fill();xaStroke(c,1.6);c.restore();
    if(o.sing){const k=(t*1.6)%1;c.globalAlpha=1-k;c.fillStyle=XA_INK;c.font="800 12px Nunito, sans-serif";c.fillText("♪",20+k*14,-36-k*16);c.globalAlpha=1}}
  else if(kind==="moth"){const f=Math.sin(t*30)*.5+.5;c.fillStyle="#d8c8a8";[-1,1].forEach(d=>{c.beginPath();c.ellipse(d*6,-4,7*(.5+f*.5),5,d*.4,0,7);c.fill();xaStroke(c,1.2)});c.fillStyle="#7a6248";c.beginPath();c.ellipse(0,-4,2,6,0,0,7);c.fill()}
  else if(kind==="leaf"){c.rotate(Math.sin(t*3)*.6);c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(0,-8,9,0);c.quadraticCurveTo(0,8,-9,0);c.fillStyle="#e0a85a";c.fill();xaStroke(c,1.4);c.strokeStyle="#a8763a";c.lineWidth=1;c.beginPath();c.moveTo(-8,0);c.lineTo(8,0);c.stroke()}
  c.restore()}
/* seedling in a pot or in the ground. h 0..1 growth, health 1 good .. 0 wilted, o:{pot, why} why: "dry","wet","sun","dark","food" */
function xfSeedling(c,x,y,s,h,health,o){o=o||{};s=s||1;c.save();c.translate(x,y);c.scale(s,s);c.lineJoin="round";c.lineCap="round";
  if(o.pot){c.beginPath();c.moveTo(-14,-18);c.lineTo(14,-18);c.lineTo(10,0);c.lineTo(-10,0);c.closePath();xaFillShade(c,"#d8794a",-14,14,-18,0);xaStroke(c,2);xaRR(c,-16,-22,32,6,2,"#e8895a",1.8);c.fillStyle=o.soil||"#5a3a2e";c.fillRect(-13,-21,26,3);c.translate(0,-20)}
  if(h<=0){c.restore();return}
  const why=o.why||"",tall=why==="dark"?1.35:1,ht=34*h*tall,lean=health<1?(1-health)*.8:0,leafC=why==="sun"?"#c9b24a":why==="food"?"#a8c44a":health>.7?"#3fbf5a":health>.4?"#8fbf3a":"#b89a4a";
  c.strokeStyle=XA_INK;c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(lean*10,-ht*.6,lean*ht*.5,-ht);c.stroke();c.strokeStyle="#5a9a3a";c.lineWidth=2;c.stroke();
  const n=Math.max(1,Math.round(h*5)),lsz=why==="dark"?.75:1.3;for(let k=0;k<n;k++){const u=(k+1)/(n+.3),lx=lean*ht*.5*u*u,ly=-ht*u,d=k%2?1:-1,droop=(1-health)*1.1;
    c.save();c.translate(lx,ly);c.rotate(d*(.9-droop)+(d<0?Math.PI:0));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(7*lsz,-5*lsz,14*lsz,0);c.quadraticCurveTo(7*lsz,5*lsz,0,0);c.fillStyle=leafC;c.fill();xaStroke(c,1.4);if(why==="sun"){c.fillStyle="#a8763a";c.beginPath();c.arc(11*lsz,0,2,0,7);c.fill()}c.restore()}
  c.restore()}
/* Bolt as a camera-trap robot on a tripod. o:{t, ir, flash, blink} */
function xfCamBot(c,x,y,s,o){o=o||{};s=s||1;const t=o.t||0;c.save();c.translate(x,y);c.scale(s,s);c.lineJoin="round";c.lineCap="round";
  c.strokeStyle=XA_INK;c.lineWidth=4;c.beginPath();c.moveTo(0,-36);c.lineTo(-18,0);c.moveTo(0,-36);c.lineTo(18,0);c.moveTo(0,-36);c.lineTo(0,0);c.stroke();
  const bob=Math.sin(t*2.5)*1.5;c.beginPath();c.roundRect(-24,-80+bob,48,44,12);xaFillShade(c,"#4cc9f0",-24,24,-80,-36);xaStroke(c,2.5);xaRR(c,-17,-73+bob,26,20,7,"#0f1a2e",2);
  c.fillStyle="#9ff7ff";[-9,1].forEach(dx=>{c.beginPath();c.arc(dx,-63+bob,2.8,0,7);c.fill()});c.strokeStyle="#9ff7ff";c.lineWidth=1.8;c.beginPath();c.arc(-4,-59+bob,4.5,.3,2.8);c.stroke();
  /* camera lens on the side */c.beginPath();c.arc(20,-52+bob,10,0,7);c.fillStyle="#2b2f3a";c.fill();xaStroke(c,2.2);c.beginPath();c.arc(20,-52+bob,5,0,7);c.fillStyle=o.ir?"#ff3d5a":"#6a7aa8";c.fill();
  if(o.ir){c.globalAlpha=.5+.3*Math.sin(t*6);xaGlow(c,20,-52+bob,14,"rgba(255,60,90,.6)");c.globalAlpha=1}
  xaRR(c,-2,-92+bob,4,12,1,"#5a6278",1.5);c.beginPath();c.arc(0,-94+bob,4,0,7);c.fillStyle=o.blink?"#ff6b6b":"#ffc93c";c.fill();xaStroke(c,1.4);
  if(o.flash){xaGlow(c,22,-52,120*o.flash,`rgba(255,255,240,${.9*o.flash})`)}
  c.restore()}
/* round badge used as the postcard stamp */
function xfBadge(c,x,y,r,t){c.save();c.translate(x,y);c.beginPath();c.arc(0,0,r,0,7);const gr=c.createLinearGradient(0,-r,0,r);gr.addColorStop(0,"#8fdc7a");gr.addColorStop(1,"#2e8a4a");c.fillStyle=gr;c.fill();xaStroke(c,2);
  c.save();c.beginPath();c.arc(0,0,r-1,0,7);c.clip();c.fillStyle="#1f6b3a";c.beginPath();c.arc(-r*.6,r*.9,r*.7,0,7);c.arc(r*.5,r*1,r*.75,0,7);c.fill();c.restore();
  c.strokeStyle="#6e5236";c.lineWidth=3;c.beginPath();c.moveTo(-r,-r*.35);c.quadraticCurveTo(0,-r*.55,r,-r*.4);c.stroke();
  xfSloth(c,0,-r*.42,r/70,{t:t||0});c.restore()}
/* a whole forest backdrop: sky, canopy rows, ground. o:{night, dawn, t, sun, moon} */
function xfForest(c,W,H,gy,o){o=o||{};xfSky(c,W,H,o);const n=(o.night||0)>.5;xfCanopyRow(c,W,gy-120,0,3,n);xfCanopyRow(c,W,gy-70,.5,5,n);xfCanopyRow(c,W,gy-30,1,8,n);xfGround(c,W,gy,H,n);
  if((o.night||0)>0){c.fillStyle=`rgba(12,18,48,${(o.night)*.35})`;c.fillRect(0,0,W,H)}}

/* ===== Space Station Repair art (xo*): Pinwheel Station, Pip the hamster, Earth, hangar, gears, bolts, Bolt the robot with a jetpack ===== */
const XO_PANEL="#3456c8",XO_HULL="#eef1f7",XO_VIO="#7b5cff";
/* big curved Earth along the bottom. y = top of the curve at the middle */
function xoEarth(c,W,H,y,t,o){o=o||{};const R=W*1.6,cx=W/2,cy=y+R;c.save();
  xaGlow(c,cx,y+30,W*.75,"rgba(110,190,255,.38)");
  c.beginPath();c.arc(cx,cy,R,0,7);const gr=c.createLinearGradient(0,y,0,H);gr.addColorStop(0,"#4f9df0");gr.addColorStop(1,"#1f5fb8");c.fillStyle=gr;c.fill();c.save();c.clip();
  /* land that drifts slowly */const sh=((t||0)*6)%(W*1.4);c.fillStyle="#5cb85c";[[.1,.5,.16,.05],[.42,.35,.12,.035],[.62,.7,.2,.06],[.9,.42,.1,.04],[1.2,.55,.18,.05]].forEach(([a,b,w,h],k)=>{const x=((a*W*1.4-sh)%(W*1.4)+W*1.4)%(W*1.4)-W*.2;c.beginPath();c.ellipse(x,y+b*(H-y)*1.4+6,w*W,h*W,k%2?.15:-.1,0,7);c.fill();c.fillStyle="#7cc86a";c.beginPath();c.ellipse(x-w*W*.25,y+b*(H-y)*1.4,w*W*.35,h*W*.4,0,0,7);c.fill();c.fillStyle="#5cb85c"});
  c.fillStyle="rgba(255,255,255,.8)";[[.2,.25,.14],[.55,.18,.1],[.8,.3,.16],[1.05,.2,.12]].forEach(([a,b,w],k)=>{const x=((a*W*1.4-sh*1.3)%(W*1.4)+W*1.4)%(W*1.4)-W*.2;c.beginPath();c.ellipse(x,y+b*(H-y)+8,w*W,6,0,0,7);c.fill();c.beginPath();c.ellipse(x+w*W*.3,y+b*(H-y)+2,w*W*.4,5,0,0,7);c.fill()});
  if(o.night){c.fillStyle=`rgba(10,8,40,${o.night*.55})`;c.fillRect(0,y,W,H-y)}
  c.restore();c.beginPath();c.arc(cx,cy,R,Math.PI*1.2,Math.PI*1.8);c.strokeStyle="rgba(170,225,255,.9)";c.lineWidth=5;c.stroke();c.beginPath();c.arc(cx,cy,R+1,Math.PI*1.2,Math.PI*1.8);xaStroke(c,2.5);c.restore()}
/* space backdrop with Earth below. o: {ey, t, sun:[x,y], night} */
function xoSky(c,W,H,o){o=o||{};xaSpaceBg(c,W,H,o.t||0);if(o.sun){const[sx,sy]=o.sun;xaGlow(c,sx,sy,90,"rgba(255,246,210,.55)");c.beginPath();c.arc(sx,sy,16,0,7);c.fillStyle="#fffbea";c.fill()}if(o.ey!=null)xoEarth(c,W,H,o.ey,o.t||0,o)}
/* one solar panel blade (drawn pointing up from 0,0), len and width in px */
function xoBlade(c,len,w,o){o=o||{};c.lineCap="round";c.strokeStyle=XA_INK;c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(0,-len*.22);c.stroke();c.strokeStyle="#b8c0d2";c.lineWidth=2.5;c.stroke();
  const y0=-len*.22;if(o.broken){c.save();c.translate(0,y0);c.rotate(.5);xaRR(c,-w*.3,-len*.34,w*.6,len*.34,3,"#3a3f73",2);c.strokeStyle="rgba(255,255,255,.3)";c.lineWidth=1;for(let k=1;k<3;k++){c.beginPath();c.moveTo(-w*.3,-k*len*.11);c.lineTo(w*.3,-k*len*.11);c.stroke()}
    c.restore();if(o.spark){const s=Math.sin(o.spark*20);if(s>0){c.fillStyle="#ffe066";xaStarPath(c,w*.18,y0-4,6+s*3,4);c.fill()}}return}
  const L=(len-len*.22)*(o.grow==null?1:o.grow);if(L<2)return;c.beginPath();c.roundRect(-w/2,y0-L,w,L,4);const gr=c.createLinearGradient(-w/2,0,w/2,0);gr.addColorStop(0,"#5a7ff0");gr.addColorStop(.5,XO_PANEL);gr.addColorStop(1,"#22389a");c.fillStyle=gr;c.fill();
  c.save();c.clip();c.strokeStyle="rgba(200,220,255,.45)";c.lineWidth=1.2;for(let k=1;k<4;k++){c.beginPath();c.moveTo(-w/2+k*w/4,y0);c.lineTo(-w/2+k*w/4,y0-L);c.stroke()}for(let k=1;k*14<L;k++){c.beginPath();c.moveTo(-w/2,y0-k*14);c.lineTo(w/2,y0-k*14);c.stroke()}
  c.fillStyle="rgba(255,255,255,.28)";c.beginPath();c.moveTo(-w/2,y0-L*.2);c.lineTo(-w/2+w*.5,y0-L);c.lineTo(-w/2+w*.75,y0-L);c.lineTo(-w/2,y0-L*.05);c.fill();if(o.glow){const sh=(o.t||0)%3/3;c.fillStyle=`rgba(190,235,255,${o.glow*.35})`;c.beginPath();c.moveTo(-w/2,y0-L*(sh+.1));c.lineTo(w/2,y0-L*(sh+.3));c.lineTo(w/2,y0-L*(sh+.42));c.lineTo(-w/2,y0-L*(sh+.22));c.fill()}c.restore();
  c.beginPath();c.roundRect(-w/2,y0-L,w,L,4);xaStroke(c,2.5)}
/* Pinwheel Station: ring + hub + four solar blades. (x,y) centre, s scale (ring radius 100*s).
   o: {rot, broken (0-3 or -1), fixed 0..1, spark t, lights, arm (angle of the repair arm, or null), armPanel, door "red"|"green", pip, t} */
function xoStation(c,x,y,s,o){o=o||{};const t=o.t||0,R=100;c.save();c.translate(x,y);c.scale(s,s);c.rotate(o.rot||0);
  /* blades */for(let k=0;k<4;k++){const a=Math.PI/4+k*Math.PI/2;c.save();c.rotate(a);c.translate(0,-R*.98);const br=o.broken===k;
    if(br&&o.fixed>0)xoBlade(c,R*.95,R*.42,{grow:o.fixed,glow:o.lights?1:0,t:t+k});else xoBlade(c,R*.95,R*.42,{broken:br,spark:br?t:0,glow:o.lights?1:0,t:t+k});c.restore()}
  /* spokes */for(let k=0;k<4;k++){c.save();c.rotate(k*Math.PI/2);xaRR(c,-6,-R*.8,12,R*.58,4,"#d4dae6",2.2);c.fillStyle="rgba(31,42,68,.18)";c.fillRect(1,-R*.8,4,R*.58);c.restore()}
  /* ring (a thick tyre) */c.beginPath();c.arc(0,0,R,0,Math.PI*2);c.moveTo(R*.76,0);c.arc(0,0,R*.76,0,Math.PI*2,true);const rg=c.createRadialGradient(-R*.3,-R*.3,R*.2,0,0,R*1.05);rg.addColorStop(0,"#ffffff");rg.addColorStop(.7,XO_HULL);rg.addColorStop(1,"#b9c1d3");c.fillStyle=rg;c.fill("evenodd");
  c.beginPath();c.arc(0,0,R,0,7);xaStroke(c,3);c.beginPath();c.arc(0,0,R*.76,0,7);xaStroke(c,3);
  c.beginPath();c.arc(0,0,R*.88,0,7);c.strokeStyle=XO_VIO;c.lineWidth=R*.05;c.stroke();
  /* panel seams and windows */for(let k=0;k<16;k++){const a=k*Math.PI/8+Math.PI/16;c.save();c.rotate(a);c.strokeStyle="rgba(31,42,68,.35)";c.lineWidth=1.5;c.beginPath();c.moveTo(0,-R*.77);c.lineTo(0,-R*.99);c.stroke();c.restore()}
  for(let k=0;k<12;k++){const a=k*Math.PI/6;if(k%3===0)continue;const wx=Math.cos(a)*R*.88,wy=Math.sin(a)*R*.88;c.beginPath();c.arc(wx,wy,R*.045,0,7);c.fillStyle=o.lights||Math.sin(t*1.3+k)>-.2?"#ffe58a":"#7fa0d6";c.fill();xaStroke(c,1.4)}
  /* airlock pod on the ring (bottom left) */c.save();c.rotate(Math.PI*.75);c.translate(0,-R*1.02);xaRR(c,-R*.13,-R*.12,R*.26,R*.16,5,"#d4dae6",2.2);xaRR(c,-R*.07,-R*.1,R*.14,R*.1,3,o.door==="green"?"#5fe0a0":o.door==="red"?"#ff7a6b":"#9aa3b8",1.6);c.restore();
  /* repair arm on the ring (right) */if(o.arm!=null){c.save();c.rotate(Math.PI*.5);c.translate(0,-R*1.0);c.rotate(o.arm);xaRR(c,-5,-R*.5,10,R*.52,4,"#ffc93c",2.2);c.beginPath();c.arc(0,0,7,0,7);c.fillStyle="#5a6278";c.fill();xaStroke(c,2);c.translate(0,-R*.5);c.rotate(o.arm2||-.9);xaRR(c,-4,-R*.42,8,R*.44,4,"#ffc93c",2.2);c.beginPath();c.arc(0,0,6,0,7);c.fillStyle="#5a6278";c.fill();xaStroke(c,2);
    if(o.armPanel){c.translate(0,-R*.44);c.rotate(o.armPanelRot||0);xaRR(c,-R*.17,-R*.42,R*.34,R*.42,4,XO_PANEL,2.2);c.strokeStyle="rgba(200,220,255,.5)";c.lineWidth=1;for(let k=1;k<3;k++){c.beginPath();c.moveTo(-R*.17+k*R*.113,-R*.42);c.lineTo(-R*.17+k*R*.113,0);c.stroke()}}c.restore()}
  /* hub */c.beginPath();c.arc(0,0,R*.3,0,7);xaFillShade(c,"#d4dae6",-R*.3,R*.3,-R*.3,R*.3);xaStroke(c,3);c.beginPath();c.arc(0,0,R*.2,0,7);c.fillStyle="#9ff7ff";c.fill();xaStroke(c,2.5);
  c.save();c.beginPath();c.arc(0,0,R*.2,0,7);c.clip();if(o.pip!==false){c.rotate(-(o.rot||0));xoPip(c,0,R*.05,.62,{t,noBall:1,wave:o.wave})}c.fillStyle="rgba(255,255,255,.35)";c.beginPath();c.ellipse(-R*.08,-R*.1,R*.08,R*.04,-.6,0,7);c.fill();c.restore();
  c.beginPath();c.arc(0,0,R*.2,0,7);xaStroke(c,2.5);
  /* blinking tip lights */const bl=Math.sin(t*4)>0;[[0,-R*.3],[0,R*.3]].forEach(([a,b],k)=>{c.beginPath();c.arc(a,b,3,0,7);c.fillStyle=(bl^k)?"#ff6b6b":"#5fe0a0";c.fill()});
  c.restore()}
/* Pip the hamster, floating in a clear ball. o: {t, wave, noBall, spin, happy} */
function xoPip(c,x,y,s,o){o=o||{};const t=o.t||0;c.save();c.translate(x,y+(o.noBall?0:Math.sin(t*1.6)*4));c.scale(s,s);if(o.spin)c.rotate(o.spin);
  /* body */c.beginPath();c.ellipse(0,4,15,13,0,0,7);xaFillShade(c,"#f4b66a",-15,15,-9,17,"rgba(140,70,20,.15)","rgba(255,255,255,.3)");xaStroke(c,2);c.beginPath();c.ellipse(0,8,9,8,0,0,7);c.fillStyle="#fff1dc";c.fill();
  /* ears */[-1,1].forEach(d=>{c.beginPath();c.arc(d*10,-10,5,0,7);c.fillStyle="#f4b66a";c.fill();xaStroke(c,1.8);c.beginPath();c.arc(d*10,-10,2.6,0,7);c.fillStyle="#ff9fb0";c.fill()});
  /* head */c.beginPath();c.ellipse(0,-3,12,10,0,0,7);c.fillStyle="#f4b66a";c.fill();xaStroke(c,2);c.beginPath();c.ellipse(-6,0,5,4,0,0,7);c.ellipse(6,0,5,4,0,0,7);c.fillStyle="#fff1dc";c.fill();
  [-1,1].forEach(d=>{c.beginPath();c.arc(d*4.5,-5,2.2,0,7);c.fillStyle=XA_INK;c.fill();c.beginPath();c.arc(d*4.5-.7,-5.8,.8,0,7);c.fillStyle="#fff";c.fill()});
  c.beginPath();c.ellipse(0,-1.5,1.8,1.3,0,0,7);c.fillStyle="#ff7a8a";c.fill();c.beginPath();c.moveTo(-2,1);c.quadraticCurveTo(0,3,2,1);c.strokeStyle=XA_INK;c.lineWidth=1.2;c.stroke();
  c.fillStyle="rgba(255,120,140,.35)";c.beginPath();c.arc(-8,-.5,2.2,0,7);c.arc(8,-.5,2.2,0,7);c.fill();
  /* paws */const wv=o.wave?Math.sin(t*8)*3:0;[[-7,11,0],[7,11,0],[-11,4,0],[11,4-(o.wave?6+wv:0),1]].forEach(([a,b])=>{c.beginPath();c.ellipse(a,b,2.6,2,0,0,7);c.fillStyle="#ffd6c8";c.fill();xaStroke(c,1.2)});
  if(!o.noBall){c.beginPath();c.arc(0,2,21,0,7);c.fillStyle="rgba(190,235,255,.18)";c.fill();c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=2;c.beginPath();c.arc(0,2,18,3.6,4.6);c.stroke();c.beginPath();c.arc(0,2,21,0,7);xaStroke(c,1.8);
    c.strokeStyle="rgba(31,42,68,.25)";c.lineWidth=1;c.beginPath();c.ellipse(0,2,21,7,0,0,7);c.stroke()}
  c.restore()}
/* floating things. kind: bolt nut wrench can cup pencil sock sensor. rot in radians */
function xoItem(c,kind,x,y,s,rot){c.save();c.translate(x,y);c.scale(s||1,s||1);c.rotate(rot||0);c.lineJoin="round";
  if(kind==="bolt"){xaRR(c,-3,-2,6,18,2,"#aeb6c6",1.8);c.strokeStyle="rgba(31,42,68,.45)";c.lineWidth=1;for(let k=0;k<5;k++){c.beginPath();c.moveTo(-3,2+k*3);c.lineTo(3,3.5+k*3);c.stroke()}
    c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;c.lineTo(Math.cos(a)*8,-6+Math.sin(a)*4.4)}c.closePath();xaFillShade(c,"#c9d0dc",-8,8,-11,0);xaStroke(c,1.8);c.fillStyle="rgba(255,255,255,.6)";c.fillRect(-5,-8,4,2)}
  else if(kind==="nut"){c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;c.lineTo(Math.cos(a)*8,Math.sin(a)*8)}c.closePath();xaFillShade(c,"#c9d0dc",-8,8,-8,8);xaStroke(c,1.8);c.beginPath();c.arc(0,0,3.4,0,7);c.fillStyle="#3a3f55";c.fill();xaStroke(c,1.2)}
  else if(kind==="wrench"){c.beginPath();c.moveTo(-3,-12);c.lineTo(3,-12);c.lineTo(3,12);c.lineTo(-3,12);c.closePath();xaFillShade(c,"#b8c0d0",-3,3,-12,12);xaStroke(c,1.6);
    c.beginPath();c.arc(0,-15,6.5,0,7);c.fillStyle="#b8c0d0";c.fill();xaStroke(c,1.6);c.fillStyle="#0000";c.save();c.globalCompositeOperation="destination-out";c.fillRect(-2.2,-23,4.4,9);c.restore();c.beginPath();c.moveTo(-2.2,-21.5);c.lineTo(-2.2,-14);c.lineTo(2.2,-14);c.lineTo(2.2,-21.5);xaStroke(c,1.4);c.beginPath();c.arc(0,15,4.5,0,7);c.fillStyle="#b8c0d0";c.fill();xaStroke(c,1.6)}
  else if(kind==="can"){c.beginPath();c.roundRect(-7,-11,14,22,3);const gr=c.createLinearGradient(-7,0,7,0);gr.addColorStop(0,"#f2f5fa");gr.addColorStop(.5,"#d9dfe9");gr.addColorStop(1,"#aab3c4");c.fillStyle=gr;c.fill();xaStroke(c,1.8);c.fillStyle="#22c3a6";c.fillRect(-7,-4,14,7);c.strokeStyle=XA_INK;c.lineWidth=1.2;c.strokeRect(-7,-4,14,7);c.fillStyle="#fff";c.font="800 5px Nunito";c.textAlign="center";c.fillText("FIZZ",0,1.5);c.textAlign="left"}
  else if(kind==="cup"){c.beginPath();c.moveTo(-8,-10);c.lineTo(8,-10);c.lineTo(5.5,11);c.lineTo(-5.5,11);c.closePath();c.fillStyle="#ff9fb0";c.fill();xaStroke(c,1.8);c.fillStyle="rgba(255,255,255,.5)";c.fillRect(-5,-7,2.5,14);xaRR(c,-9,-12,18,3,1.5,"#ff7eb6",1.4)}
  else if(kind==="pencil"){c.beginPath();c.moveTo(-3,-12);c.lineTo(3,-12);c.lineTo(3,8);c.lineTo(0,14);c.lineTo(-3,8);c.closePath();c.fillStyle="#ffc93c";c.fill();xaStroke(c,1.5);c.beginPath();c.moveTo(-3,8);c.lineTo(0,14);c.lineTo(3,8);c.closePath();c.fillStyle="#f1d3a6";c.fill();xaStroke(c,1.2);xaRR(c,-3,-15,6,4,1,"#ff8fa3",1.2)}
  else if(kind==="sock"){c.beginPath();c.moveTo(-5,-12);c.lineTo(4,-12);c.lineTo(4,4);c.quadraticCurveTo(12,4,12,10);c.quadraticCurveTo(12,14,4,14);c.lineTo(-2,14);c.quadraticCurveTo(-5,14,-5,8);c.closePath();c.fillStyle="#7b5cff";c.fill();xaStroke(c,1.6);c.fillStyle="#fff";c.fillRect(-5,-12,9,4);c.fillRect(-5,-3,9,2)}
  else if(kind==="sensor"){xaRR(c,-16,-12,32,24,5,"#5a6278",2.2);xaRR(c,-12,-8,24,13,3,"#1b1440",1.6);c.strokeStyle="#5fe0a0";c.lineWidth=1.5;c.beginPath();c.arc(0,-1.5,5,0,7);c.stroke();c.beginPath();c.moveTo(0,-1.5);c.lineTo(3.5,-5);c.stroke();
    c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(10,-12);c.lineTo(13,-20);c.stroke();c.beginPath();c.arc(13,-21,2.4,0,7);c.fillStyle="#ff6b6b";c.fill()}
  c.restore()}
/* a gear: teeth count n, rotation, colour. Radius grows with the teeth (1.15 px per tooth) */
const xoGearR=n=>n*1.15+6;
function xoGear(c,x,y,n,rot,col,o){o=o||{};const r=xoGearR(n),ri=r-5.5,ro=r+5;c.save();c.translate(x,y);c.rotate(rot||0);c.beginPath();
  for(let k=0;k<n;k++){const a=k*2*Math.PI/n,da=Math.PI/n;c.lineTo(Math.cos(a-da*.55)*ri,Math.sin(a-da*.55)*ri);c.lineTo(Math.cos(a-da*.3)*ro,Math.sin(a-da*.3)*ro);c.lineTo(Math.cos(a+da*.3)*ro,Math.sin(a+da*.3)*ro);c.lineTo(Math.cos(a+da*.55)*ri,Math.sin(a+da*.55)*ri)}
  c.closePath();xaFillShade(c,col||"#ffc93c",-ro,ro,-ro,ro,"rgba(31,42,68,.14)","rgba(255,255,255,.3)");xaStroke(c,2.2);
  c.beginPath();c.arc(0,0,Math.max(6,r*.55),0,7);c.strokeStyle="rgba(31,42,68,.25)";c.lineWidth=1.5;c.stroke();
  if(r>22)for(let k=0;k<4;k++){c.save();c.rotate(k*Math.PI/2+Math.PI/4);c.beginPath();c.arc(r*.52,0,r*.14,0,7);c.fillStyle="rgba(31,42,68,.18)";c.fill();c.restore()}
  c.beginPath();c.arc(0,0,5,0,7);c.fillStyle="#5a6278";c.fill();xaStroke(c,2);c.fillStyle="#fff";c.fillRect(-1,-r+2,2,8);c.restore()}
/* Bolt the robot in a space jetpack. o: {t, puff:[dx,dy], dir, wrench, happy} */
function xoBot(c,x,y,s,o){o=o||{};const t=o.t||0;c.save();c.translate(x,y);c.scale(s,s);
  const pf=o.puff||[0,0];if(pf[0]||pf[1]){const fl=(ang)=>{c.save();c.rotate(ang);const L=16+Math.sin(t*40)*4;const gr=c.createLinearGradient(0,0,0,L);gr.addColorStop(0,"#fff6c2");gr.addColorStop(1,"rgba(160,220,255,0)");c.fillStyle=gr;c.beginPath();c.moveTo(-6,14);c.quadraticCurveTo(0,14+L*2,6,14);c.fill();c.restore()};
    if(pf[0]>0)fl(Math.PI/2);if(pf[0]<0)fl(-Math.PI/2);if(pf[1]>0)fl(Math.PI);if(pf[1]<0)fl(0)}
  /* jetpack */xaRR(c,-17,-8,34,24,6,"#9aa3b8",2.2);[-12,12].forEach(a=>{xaRR(c,a-4,12,8,7,2,"#5a6278",1.8)});
  /* body */c.beginPath();c.roundRect(-12,-6,24,22,6);xaFillShade(c,"#4cc9f0",-12,12,-6,16);xaStroke(c,2.2);c.beginPath();c.arc(0,5,4,0,7);c.fillStyle="#ffc93c";c.fill();xaStroke(c,1.5);
  /* arms */const wr=o.wrench?Math.sin(t*14)*.5:0;[-1,1].forEach(d=>{c.save();c.translate(d*13,0);c.rotate(d*(.5+(d>0?wr:0)));xaRR(c,-2.5,0,5,13,2.5,"#9aa3b8",1.6);if(d>0&&o.wrench)xoItem(c,"wrench",0,16,.55,.3);c.restore()});
  /* head */c.beginPath();c.roundRect(-14,-30,28,22,7);xaFillShade(c,"#4cc9f0",-14,14,-30,-8);xaStroke(c,2.2);xaRR(c,-10,-26,20,13,4,"#1f2a44",1.4);
  c.fillStyle="#9ff7ff";if(o.happy){c.lineWidth=2;c.strokeStyle="#9ff7ff";[-4.5,4.5].forEach(a=>{c.beginPath();c.arc(a,-19,2.4,Math.PI,0);c.stroke()})}else{c.fillRect(-6,-22,3,4);c.fillRect(3,-22,3,4)}
  c.strokeStyle="#9ff7ff";c.lineWidth=1.4;c.beginPath();c.arc(0,-18,3,.2,Math.PI-.2);c.stroke();
  c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(0,-30);c.lineTo(0,-37);c.stroke();c.beginPath();c.arc(0,-39,3,0,7);c.fillStyle=Math.sin(t*5)>0?"#ff6b6b":"#ffc93c";c.fill();xaStroke(c,1.5);
  /* helmet bubble */c.beginPath();c.arc(0,-19,20,0,7);c.fillStyle="rgba(190,235,255,.16)";c.fill();c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=1.8;c.beginPath();c.arc(0,-19,17,3.7,4.6);c.stroke();c.beginPath();c.arc(0,-19,20,0,7);xaStroke(c,1.6);
  c.restore()}
/* hangar interior with a big round window. o: {t, ey (earth in window), dark} */
function xoHangar(c,W,H,o){o=o||{};const t=o.t||0;const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#dfe4f0");gr.addColorStop(1,"#c3cadb");c.fillStyle=gr;c.fillRect(0,0,W,H);
  /* wall panels */c.strokeStyle="rgba(31,42,68,.14)";c.lineWidth=2;for(let x=0;x<W;x+=80){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=60;y<H;y+=110){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  c.fillStyle="rgba(31,42,68,.12)";for(let x=40;x<W;x+=80)for(let y=20;y<H;y+=110){c.beginPath();c.arc(x-34,y,2,0,7);c.arc(x+34,y,2,0,7);c.fill()}
  /* window */const wx=o.wx||W*.5,wy=o.wy||H*.5,wr=o.wr||110;c.save();c.beginPath();c.arc(wx,wy,wr,0,7);c.clip();xaSpaceBg(c,W,H,t);xoEarth(c,W,H,wy+wr*.35,t);c.restore();
  c.beginPath();c.arc(wx,wy,wr,0,7);c.lineWidth=16;c.strokeStyle="#8d96ab";c.stroke();c.beginPath();c.arc(wx,wy,wr+8,0,7);xaStroke(c,3);c.beginPath();c.arc(wx,wy,wr-8,0,7);xaStroke(c,2.5);
  for(let k=0;k<12;k++){const a=k*Math.PI/6;c.beginPath();c.arc(wx+Math.cos(a)*wr,wy+Math.sin(a)*wr,2.4,0,7);c.fillStyle="#5a6278";c.fill()}
  c.fillStyle="rgba(255,255,255,.18)";c.beginPath();c.ellipse(wx-wr*.45,wy-wr*.45,wr*.3,wr*.1,-.8,0,7);c.fill();
  /* hazard stripes floor and ceiling */[[0,0,W,14],[0,H-14,W,14]].forEach(([x,y,w,h])=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle="#ffc93c";c.fillRect(x,y,w,h);c.fillStyle=XA_INK;for(let k=-20;k<w;k+=28){c.beginPath();c.moveTo(k,y+h);c.lineTo(k+14,y+h);c.lineTo(k+28,y);c.lineTo(k+14,y);c.fill()}c.restore()});
  c.fillStyle=XA_INK;c.fillRect(0,13,W,2);c.fillRect(0,H-15,W,2);
  if(o.dark){c.fillStyle=`rgba(20,14,50,${o.dark})`;c.fillRect(0,0,W,H)}}
/* airlock door. st: "locked"|"open"|"wait". (x,y) top-left */
function xoDoor(c,x,y,w,h,st,t){xaRR(c,x-10,y-10,w+20,h+20,18,"#9aa3b8",3);const op=st==="open"?1:0;
  c.save();c.beginPath();c.roundRect(x,y,w,h,12);c.clip();const gr=c.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,"#1b1440");gr.addColorStop(1,"#3a2f7a");c.fillStyle=gr;c.fillRect(x,y,w,h);xaStars(c,w,h,20,t,3);
  const sh=op*w*.48;[[x-sh,1],[x+w/2+sh,-1]].forEach(([dx])=>{c.beginPath();c.rect(dx,y,w/2,h);xaFillShade(c,"#d4dae6",dx,dx+w/2,y,y+h);xaStroke(c,2.5);c.save();c.beginPath();c.rect(dx,y,w/2,h);c.clip();c.fillStyle="#ffc93c";for(let k=0;k<6;k++){c.beginPath();c.moveTo(dx,y+h-30+k*0);c.lineTo(dx+w/2,y+h-30);c.lineTo(dx+w/2,y+h-18);c.lineTo(dx,y+h-18);c.fill()}c.restore()});
  c.restore();c.beginPath();c.roundRect(x,y,w,h,12);xaStroke(c,3);
  c.beginPath();c.arc(x+w/2,y-2,7,0,7);c.fillStyle=st==="open"?"#5fe0a0":st==="locked"?"#ff6b6b":"#ffc93c";c.fill();xaStroke(c,2)}
/* round badge for postcards */
function xoBadge(c,x,y,r,t){c.save();c.translate(x,y);c.beginPath();c.arc(0,0,r,0,7);const gr=c.createLinearGradient(0,-r,0,r);gr.addColorStop(0,"#9b7bff");gr.addColorStop(1,"#3a2a8a");c.fillStyle=gr;c.fill();xaStroke(c,2);
  c.save();c.beginPath();c.arc(0,0,r-1,0,7);c.clip();c.fillStyle="#4f9df0";c.beginPath();c.arc(0,r*2.1,r*1.5,0,7);c.fill();c.fillStyle="#fff";[[-.5,-.5],[.55,-.3],[-.2,.1],[.3,.45]].forEach(([a,b])=>c.fillRect(a*r,b*r,1.6,1.6));c.restore();
  xoStation(c,0,-r*.05,r/190,{rot:(t||0)*.2,t:t||0});c.restore()}

/* ===== Deep Sea Dive art (xd*): the ocean, the Puffer sub, Inky the octopus, glowing creatures, reef, trench, support ship ===== */
const XD_ORANGE="#ff9f1c",XD_TEAL="#0f86a8",XD_GLOW="#7df9ff";
/* ocean backdrop. o: {t, top (0 sunlit .. 1 midnight), bot, rays, snow, surf (y of the surface line, sky drawn above)} */
function xdSea(c,W,H,o){o=o||{};const t=o.t||0,top=o.top==null?0:o.top,bot=o.bot==null?.6:o.bot,sy=o.surf==null?-1:o.surf;
  const col=d=>{const A=[[70,200,230],[22,120,178],[10,52,110],[6,18,52]],x=Math.max(0,Math.min(.999,d))*(A.length-1),i=Math.floor(x),f=x-i,a=A[i],b=A[i+1];return`rgb(${a.map((v,k)=>Math.round(v+(b[k]-v)*f)).join(",")})`};
  if(sy>0){const sk=c.createLinearGradient(0,0,0,sy);sk.addColorStop(0,"#8fd8ff");sk.addColorStop(1,"#d9f4ff");c.fillStyle=sk;c.fillRect(0,0,W,sy+2)}
  const y0=Math.max(0,sy),gr=c.createLinearGradient(0,y0,0,H);gr.addColorStop(0,col(top));gr.addColorStop(.55,col(top+(bot-top)*.55));gr.addColorStop(1,col(bot));c.fillStyle=gr;c.fillRect(0,y0,W,H-y0);
  /* sun rays from the surface */if(o.rays!==false&&top<.5){c.save();c.globalAlpha=(1-top*2)*.22;c.fillStyle="#e8fbff";for(let k=0;k<6;k++){const x=((k*W/5.2+Math.sin(t*.3+k)*30)%(W+200))-60,w=30+(k%3)*18;c.beginPath();c.moveTo(x,y0);c.lineTo(x+w,y0);c.lineTo(x+w*2.6+120,H);c.lineTo(x+80,H);c.closePath();c.fill()}c.restore()}
  /* marine snow drifting down */if(o.snow!==false){const R=xaRng(o.seed||11);for(let k=0;k<(o.snow||46);k++){const x=R()*W+Math.sin(t*.6+k)*6,y=y0+((R()*(H-y0)+t*(6+R()*8))%(H-y0)),s=R();c.fillStyle=`rgba(220,245,255,${.18+s*.4})`;c.beginPath();c.arc(x,y,.8+s*1.6,0,7);c.fill()}}
  if(sy>0){c.save();c.beginPath();c.moveTo(0,sy);for(let x=0;x<=W;x+=12)c.lineTo(x,sy+Math.sin(x*.035+t*1.8)*3);c.lineTo(W,sy+14);c.lineTo(0,sy+14);c.closePath();c.fillStyle="rgba(255,255,255,.35)";c.fill();
    c.beginPath();c.moveTo(0,sy);for(let x=0;x<=W;x+=12)c.lineTo(x,sy+Math.sin(x*.035+t*1.8)*3);xaStroke(c,3);c.restore()}}
/* rising bubbles from (x,y) */
function xdBubbles(c,x,y,n,t,spread,h){for(let k=0;k<n;k++){const u=((t*.5+k/n)%1),bx=x+Math.sin(u*9+k*2)*(spread||8),by=y-u*(h||80),r=1.5+(k%3)*1.2;c.globalAlpha=1-u;c.beginPath();c.arc(bx,by,r,0,7);c.fillStyle="rgba(220,250,255,.35)";c.fill();c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=1.2;c.stroke()}c.globalAlpha=1}
/* twinkling glowing plankton specks */
function xdPlankton(c,W,H,t,n,seed){const R=xaRng(seed||17);c.save();c.globalCompositeOperation="lighter";for(let k=0;k<n;k++){const x=R()*W+Math.sin(t*.4+k)*8,y=R()*H+Math.cos(t*.3+k)*6,tw=.5+.5*Math.sin(t*(1.5+R()*2)+k*2.3),col=R()>.5?"125,249,255":"180,160,255";c.fillStyle=`rgba(${col},${.15+tw*.6})`;c.beginPath();c.arc(x,y,1+tw*1.6,0,7);c.fill();if(tw>.9){xaGlow(c,x,y,8,`rgba(${col},.35)`)}}c.restore()}
/* soft glow that adds light on dark water */
function xdGlow(c,x,y,r,col,a){c.save();c.globalCompositeOperation="lighter";c.globalAlpha=a==null?1:a;xaGlow(c,x,y,r,col);c.restore()}
/* sandy or rocky sea floor along y. o: {t, dark 0..1, rocks, shells, seed} */
function xdFloor(c,W,y,H,o){o=o||{};const R=xaRng(o.seed||5),dk=o.dark||0;c.save();c.beginPath();c.moveTo(0,H);c.lineTo(0,y);for(let x=0;x<=W;x+=20)c.lineTo(x,y+Math.sin(x*.02+(o.seed||0))*5+Math.sin(x*.07)*2);c.lineTo(W,H);c.closePath();
  const gr=c.createLinearGradient(0,y,0,H);gr.addColorStop(0,dk>.5?"#3d4a6e":"#e9d29a");gr.addColorStop(1,dk>.5?"#283252":"#c9a86a");c.fillStyle=gr;c.fill();xaStroke(c,3);c.clip();
  c.fillStyle=dk>.5?"rgba(255,255,255,.06)":"rgba(140,100,40,.18)";for(let k=0;k<60;k++){c.beginPath();c.arc(R()*W,y+8+R()*(H-y),1+R()*1.6,0,7);c.fill()}c.restore();
  if(o.rocks!==false)for(let k=0;k<(o.rocks||4);k++){const x=R()*W,r=10+R()*14;xaRock(c,x,y+6+R()*4,r,k+3,dk>.5?"#4f5b80":"#9aa3b8")}
  if(o.shells)for(let k=0;k<o.shells;k++){xdShell(c,R()*W,y+12+R()*12,.8+R()*.4,R()>.5?"#ffb3c7":"#fff1d6")}}
function xdShell(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(-9,2);c.quadraticCurveTo(0,-14,9,2);c.closePath();c.fillStyle=col||"#ffb3c7";c.fill();xaStroke(c,1.6);c.strokeStyle="rgba(31,42,68,.4)";c.lineWidth=1;for(let k=-2;k<=2;k++){c.beginPath();c.moveTo(k*1.5,1);c.lineTo(k*4,-7+Math.abs(k));c.stroke()}c.restore()}
/* swaying seaweed */
function xdKelp(c,x,y,h,t,col){c.save();c.lineCap="round";const sw=k=>Math.sin(t*1.2+x*.05+k*.7)*k*1.8;c.beginPath();c.moveTo(x,y);for(let k=1;k<=8;k++)c.lineTo(x+sw(k),y-h*k/8);c.strokeStyle=XA_INK;c.lineWidth=9;c.stroke();c.strokeStyle=col||"#3fbf7f";c.lineWidth=5.5;c.stroke();
  for(let k=2;k<8;k+=2){const px=x+sw(k),py=y-h*k/8,d=k%4?1:-1;c.beginPath();c.ellipse(px+d*8,py,9,4,d*.5,0,7);c.fillStyle=col||"#3fbf7f";c.fill();xaStroke(c,1.6)}c.restore()}
/* coral pieces sitting on y. kind: branch fan brain tube */
function xdCoral(c,x,y,s,kind,col,t){c.save();c.translate(x,y);c.scale(s,s);col=col||"#ff7a8a";t=t||0;
  if(kind==="branch"){const br=(x0,y0,a,l,d)=>{const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.strokeStyle=XA_INK;c.lineWidth=10-d*2+3;c.stroke();c.strokeStyle=col;c.lineWidth=10-d*2;c.stroke();if(d<3){br(x1,y1,a-.5,l*.72,d+1);br(x1,y1,a+.45,l*.7,d+1)}else{c.beginPath();c.arc(x1,y1,3.5,0,7);c.fillStyle="#fff2f4";c.fill()}};c.lineCap="round";br(0,0,-Math.PI/2,22,0)}
  else if(kind==="fan"){c.beginPath();c.moveTo(0,0);for(let k=0;k<=12;k++){const a=Math.PI*1.08+k*Math.PI*.84/12,r=34+Math.sin(k*1.7)*4;c.lineTo(Math.cos(a)*r,Math.sin(a)*r-4)}c.closePath();c.fillStyle=col;c.fill();xaStroke(c,2.5);c.save();c.clip();c.strokeStyle="rgba(31,42,68,.35)";c.lineWidth=1.2;for(let k=0;k<=8;k++){const a=Math.PI*1.1+k*Math.PI*.8/8;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*40,Math.sin(a)*40);c.stroke()}for(let r=10;r<40;r+=9){c.beginPath();c.arc(0,-4,r,Math.PI,0);c.stroke()}c.restore();xaRR(c,-3,-6,6,8,2,"#8a5a3c",1.6)}
  else if(kind==="brain"){c.beginPath();c.ellipse(0,-12,22,14,0,Math.PI,0);c.lineTo(22,0);c.lineTo(-22,0);c.closePath();xaFillShade(c,col,-22,22,-26,0);xaStroke(c,2.5);c.strokeStyle="rgba(31,42,68,.4)";c.lineWidth=1.4;for(let k=0;k<4;k++){c.beginPath();for(let x=-16+k*2;x<=16;x+=4)c.lineTo(x,-4-k*5+Math.sin(x*.5+k)*2);c.stroke()}}
  else{/* tube sponges */[[-10,28,8],[2,40,9],[13,22,7]].forEach(([dx,h,w],k)=>{const sw=Math.sin(t*1.3+k)*1.5;c.beginPath();c.moveTo(dx-w,0);c.lineTo(dx-w+sw,-h);c.lineTo(dx+w+sw,-h);c.lineTo(dx+w,0);c.closePath();xaFillShade(c,col,dx-w,dx+w,-h,0);xaStroke(c,2.2);c.beginPath();c.ellipse(dx+sw,-h,w,3.5,0,0,7);c.fillStyle="#6a2a3a";c.fill();xaStroke(c,2)})}
  c.restore()}
/* the Puffer: round orange sub. (x,y) centre, radius 44*s. o: {t, dir (1 faces right), light 0..1 (headlight beam), tilt, prop (spin speed), arm:{ang (deg, 0 right .. 180 left, measured up), reach 0..4, grab:bool, len}, crew:[guide keys], tanks:[0/1], inky, dented} */
function xdSub(c,x,y,s,o){o=o||{};const t=o.t||0,d=o.dir||1;c.save();c.translate(x,y);c.scale(s*d,s);c.rotate((o.tilt||0)*d);
  /* headlight beam (drawn first, under the hull) */if(o.light){c.save();c.globalCompositeOperation="lighter";const gr=c.createLinearGradient(40,0,250,0);gr.addColorStop(0,`rgba(255,250,200,${.45*o.light})`);gr.addColorStop(1,"rgba(255,250,200,0)");c.fillStyle=gr;c.beginPath();c.moveTo(40,-8);c.lineTo(250,-70);c.lineTo(250,60);c.lineTo(40,6);c.closePath();c.fill();c.restore()}
  /* propeller at the back */const pa=t*(o.prop==null?6:o.prop);c.save();c.translate(-50,4);xaRR(c,-8,-4,12,8,3,"#9aa3b8",2);for(let k=0;k<2;k++){const h=14*Math.abs(Math.cos(pa+k*Math.PI/2));c.beginPath();c.ellipse(-10,0,3.5,Math.max(2,h),0,0,7);c.fillStyle=k?"#ffd166":"#ffc93c";c.fill();xaStroke(c,1.6)}c.restore();
  /* tail fins */c.beginPath();c.moveTo(-36,-22);c.lineTo(-58,-34);c.lineTo(-54,-14);c.closePath();c.fillStyle="#ff6b4a";c.fill();xaStroke(c,2.4);c.beginPath();c.moveTo(-36,30);c.lineTo(-56,42);c.lineTo(-52,22);c.closePath();c.fillStyle="#ff6b4a";c.fill();xaStroke(c,2.4);
  /* ballast tank pods underneath */const tk=o.tanks;if(tk){const n=tk.length;for(let k=0;k<n;k++){const px=-27+k*54/(n-1||1);xaRR(c,px-7,32,14,14,5,"#e9edf5",2);if(tk[k]){c.fillStyle="#3aa6d8";c.beginPath();c.roundRect(px-5.5,35,11,9.5,3);c.fill()}}}
  /* hatch tower on top */xaRR(c,-14,-56,30,18,6,"#ffb347",2.6);c.beginPath();c.arc(1,-60,5,0,7);c.fillStyle=Math.sin(t*4)>0?"#ff4d3d":"#ffc93c";c.fill();xaStroke(c,1.8);
  /* round body */c.beginPath();c.arc(0,0,44,0,7);const bg=c.createRadialGradient(-16,-18,6,0,0,48);bg.addColorStop(0,"#ffd27a");bg.addColorStop(.6,"#ffa630");bg.addColorStop(1,"#e07b10");c.fillStyle=bg;c.fill();
  c.save();c.clip();c.fillStyle="rgba(31,42,68,.12)";c.beginPath();c.arc(10,14,44,0,7);c.fill();c.fillStyle="#ff6b4a";c.fillRect(-50,16,100,9);c.strokeStyle="rgba(31,42,68,.5)";c.lineWidth=1.6;c.beginPath();c.moveTo(-50,16);c.lineTo(50,16);c.moveTo(-50,25);c.lineTo(50,25);c.stroke();
    /* rivets */c.fillStyle="rgba(31,42,68,.45)";for(let k=0;k<9;k++){const a=-2.6+k*.32;c.beginPath();c.arc(Math.cos(a)*38,Math.sin(a)*38,1.6,0,7);c.fill()}c.restore();
  if(o.dented){c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(-26,-10);c.lineTo(-18,-4);c.lineTo(-22,4);c.lineTo(-14,10);c.stroke()}
  c.beginPath();c.arc(0,0,44,0,7);xaStroke(c,3);
  /* headlight */c.beginPath();c.arc(40,-14,6,0,7);c.fillStyle=o.light?"#fffbe0":"#e6e9f0";c.fill();xaStroke(c,2);
  /* big porthole with the crew inside */c.beginPath();c.arc(12,-4,22,0,7);c.fillStyle="#c9d0dc";c.fill();xaStroke(c,2.6);c.beginPath();c.arc(12,-4,17,0,7);const wg=c.createLinearGradient(0,-20,0,14);wg.addColorStop(0,"#bdf3ff");wg.addColorStop(1,"#4cc9f0");c.fillStyle=wg;c.fill();
  c.save();c.clip();(o.crew||["fizz"]).slice(0,2).forEach((k,i)=>xdCrewFace(c,6+i*13-(o.crew&&o.crew.length>1?0:-6),2,k,t));c.fillStyle="rgba(255,255,255,.5)";c.beginPath();c.ellipse(5,-13,9,4,-.5,0,7);c.fill();c.restore();c.beginPath();c.arc(12,-4,17,0,7);xaStroke(c,2.2);
  for(let k=0;k<8;k++){const a=k*Math.PI/4;c.beginPath();c.arc(12+Math.cos(a)*19.5,-4+Math.sin(a)*19.5,1.4,0,7);c.fillStyle=XA_INK;c.fill()}
  /* claw arm from the front bottom */if(o.arm){xdArm(c,26,26,o.arm,t)}
  c.restore();
  if(o.inky){xdInky(c,x-6*s*d,y-58*s,s*.55,{t,wave:1})}}
/* tiny crew faces seen through the porthole */
function xdCrewFace(c,x,y,k,t){c.save();c.translate(x,y);const col={fizz:"#b49cff",gizmo:"#ffd6a8",numi:"#ff6b6b",bolt:"#4cc9f0",pixel:"#9ff7ff"}[k]||"#ffd6a8";
  c.beginPath();c.arc(0,4,9,0,7);c.fillStyle=col;c.fill();xaStroke(c,1.4);c.fillStyle=XA_INK;c.beginPath();c.arc(-3,3,1.4,0,7);c.arc(3,3,1.4,0,7);c.fill();c.strokeStyle=XA_INK;c.lineWidth=1.2;c.beginPath();c.arc(0,6,2.6,.2,Math.PI-.2);c.stroke();c.restore()}
/* telescoping claw arm. A: {ang deg, reach (length in px), open 0..1} drawn from the current origin, in un-flipped space */
function xdArm(c,x,y,A,t){const a=-(A.ang||0)*Math.PI/180,L=A.len||40;c.save();c.translate(x,y);c.rotate(a);
  const segs=3,seg=Math.max(14,L/segs);for(let k=segs-1;k>=0;k--){const x0=Math.min(k*seg*.92,Math.max(0,L-seg)),w=Math.min(seg+4,L-x0+4);xaRR(c,x0,-5+k*.8,w,10-k*1.6,4,k%2?"#ffd166":"#ffc93c",2)}
  c.beginPath();c.arc(0,0,8,0,7);c.fillStyle="#5a6278";c.fill();xaStroke(c,2);
  /* claw */c.translate(L+4,0);const op=A.open==null?.6:A.open;[-1,1].forEach(s=>{c.save();c.rotate(s*(.25+op*.55));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(10,s*2,15,s*-3);c.lineTo(12,s*-6);c.quadraticCurveTo(8,s*-1,0,s*-4);c.closePath();c.fillStyle="#9aa3b8";c.fill();xaStroke(c,1.8);c.restore()});
  c.beginPath();c.arc(0,0,5,0,7);c.fillStyle="#5a6278";c.fill();xaStroke(c,1.6);c.restore()}
/* Inky the octopus. o: {t, wave, happy (default 1), col, hide 0..1 (squish into a ball)} */
function xdInky(c,x,y,s,o){o=o||{};const t=o.t||0,col=o.col||"#c86bff",dk="#9a45d6";c.save();c.translate(x,y+Math.sin(t*1.8)*3);c.scale(s,s);
  /* tentacles */c.lineCap="round";for(let k=0;k<8;k++){const bx=-22+k*44/7,side=k<4?-1:1,w=o.wave&&k===7?1:0;c.beginPath();c.moveTo(bx,10);const ph=t*2.2+k*.8;
    if(w){c.quadraticCurveTo(bx+18,-6,bx+26+Math.sin(t*7)*6,-24)}else{c.bezierCurveTo(bx+side*6,26,bx+side*(12+Math.sin(ph)*5),34,bx+side*(8+Math.sin(ph)*8),44+Math.cos(ph)*3)}
    c.strokeStyle=XA_INK;c.lineWidth=11;c.stroke();c.strokeStyle=k%2?col:"#d488ff";c.lineWidth=7;c.stroke()}
  /* suckers peeking */c.fillStyle="#ffd6f2";for(let k=0;k<8;k+=2){const bx=-22+k*44/7;c.beginPath();c.arc(bx+(k<4?-3:3),24,1.8,0,7);c.fill()}
  /* head */c.beginPath();c.ellipse(0,-6,28,25,0,0,7);xaFillShade(c,col,-28,28,-31,19,"rgba(90,20,140,.18)","rgba(255,255,255,.3)");xaStroke(c,2.6);
  c.fillStyle=dk;[[-12,-22,3],[10,-25,2.4],[16,-12,2]].forEach(([a,b,r])=>{c.beginPath();c.arc(a,b,r,0,7);c.fill()});
  /* face */[-1,1].forEach(d=>{c.beginPath();c.ellipse(d*10,-2,7,8,0,0,7);c.fillStyle="#fff";c.fill();xaStroke(c,1.8);c.beginPath();c.arc(d*10+1.5,-1,3.8,0,7);c.fillStyle=XA_INK;c.fill();c.beginPath();c.arc(d*10+.2,-2.6,1.4,0,7);c.fillStyle="#fff";c.fill()});
  c.fillStyle="rgba(255,110,160,.45)";c.beginPath();c.ellipse(-17,7,4.5,3,0,0,7);c.ellipse(17,7,4.5,3,0,0,7);c.fill();
  c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();if(o.happy===0){c.arc(0,13,4,Math.PI+.4,-.4)}else{c.arc(0,8,5,.25,Math.PI-.25)}c.stroke();
  c.restore()}
/* a fish. o: {t, col, dir} */
function xdFish(c,x,y,s,o){o=o||{};const t=o.t||0,d=o.dir||1,col=o.col||"#ffd166";c.save();c.translate(x,y);c.scale(s*d,s);const wag=Math.sin(t*8)*.25;
  c.save();c.translate(-14,0);c.rotate(wag);c.beginPath();c.moveTo(2,0);c.lineTo(-12,-9);c.lineTo(-10,0);c.lineTo(-12,9);c.closePath();c.fillStyle=col;c.fill();xaStroke(c,1.8);c.restore();
  c.beginPath();c.ellipse(0,0,16,10,0,0,7);xaFillShade(c,col,-16,16,-10,10);xaStroke(c,2);c.strokeStyle="rgba(31,42,68,.3)";c.lineWidth=2.5;c.beginPath();c.moveTo(-3,-9);c.lineTo(-3,9);c.stroke();
  c.beginPath();c.arc(8,-2,2.4,0,7);c.fillStyle=XA_INK;c.fill();c.restore()}
/* glowing lanternfish. o: {t, glow 0..1, dir, hide} */
function xdLantern(c,x,y,s,o){o=o||{};const t=o.t||0,d=o.dir||1,gl=o.glow==null?.6:o.glow;c.save();c.translate(x,y);c.scale(s*d,s);
  if(gl>0)xdGlow(c,26,-20,30+gl*20,`rgba(125,249,255,${.25+gl*.5})`);
  c.save();c.translate(-16,0);c.rotate(Math.sin(t*7)*.25);c.beginPath();c.moveTo(2,0);c.lineTo(-13,-10);c.lineTo(-11,0);c.lineTo(-13,10);c.closePath();c.fillStyle="#3c4a7a";c.fill();xaStroke(c,1.8);c.restore();
  c.beginPath();c.ellipse(0,0,18,12,0,0,7);xaFillShade(c,"#4a5a92",-18,18,-12,12);xaStroke(c,2);
  /* glowing spots along the belly */for(let k=0;k<5;k++){c.beginPath();c.arc(-10+k*5,6,1.8,0,7);c.fillStyle=gl>.2?"#bffcff":"#7f8fb8";c.fill()}
  /* lure on a stalk */c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(8,-10);c.quadraticCurveTo(16,-30,26,-20);c.stroke();c.beginPath();c.arc(26,-20,4.5,0,7);c.fillStyle=gl>.15?"#e9ffff":"#8a98bf";c.fill();xaStroke(c,1.6);
  c.beginPath();c.arc(9,-3,4,0,7);c.fillStyle="#fff";c.fill();xaStroke(c,1.4);c.beginPath();c.arc(10,-3,2.2,0,7);c.fillStyle=XA_INK;c.fill();
  c.strokeStyle=XA_INK;c.lineWidth=1.4;c.beginPath();c.moveTo(14,4);c.lineTo(18,3);c.stroke();c.restore()}
/* glowing jellyfish. o: {t, glow 0..1, col, stars (spots)} */
function xdJelly(c,x,y,s,o){o=o||{};const t=o.t||0,gl=o.glow==null?.6:o.glow,col=o.col||"#ff8ad8",pul=1+Math.sin(t*2.4)*.06;c.save();c.translate(x,y+Math.sin(t*1.2)*4);c.scale(s,s);
  if(gl>0)xdGlow(c,0,0,60+gl*30,o.gc||`rgba(255,140,220,${.2+gl*.45})`);
  /* tentacles */c.lineCap="round";for(let k=0;k<6;k++){const bx=-18+k*7.2;c.beginPath();c.moveTo(bx,6);for(let j=1;j<=5;j++)c.lineTo(bx+Math.sin(t*2+k+j*.9)*4,6+j*9);c.strokeStyle=XA_INK;c.lineWidth=4;c.stroke();c.strokeStyle=gl>.2?"#ffe0f6":col;c.lineWidth=2;c.stroke()}
  c.save();c.scale(pul,1/pul);c.beginPath();c.moveTo(-26,8);c.bezierCurveTo(-28,-34,28,-34,26,8);c.quadraticCurveTo(18,3,12,8);c.quadraticCurveTo(6,3,0,8);c.quadraticCurveTo(-6,3,-12,8);c.quadraticCurveTo(-18,3,-26,8);c.closePath();
  c.globalAlpha=.92;xaFillShade(c,col,-26,26,-26,8,"rgba(120,20,90,.15)","rgba(255,255,255,.45)");c.globalAlpha=1;xaStroke(c,2.4);
  if(o.stars){c.fillStyle=gl>.2?"#fffbd0":"#ffe0f6";[[-12,-8],[0,-16],[12,-6],[-4,-2],[8,-14]].forEach(([a,b],k)=>{xaStarPath(c,a,b,3.2+(k%2),5);c.fill()})}
  c.fillStyle=XA_INK;c.beginPath();c.arc(-7,-4,2,0,7);c.arc(7,-4,2,0,7);c.fill();c.strokeStyle=XA_INK;c.lineWidth=1.6;c.beginPath();c.arc(0,-1,3,.3,Math.PI-.3);c.stroke();c.restore();
  c.restore()}
/* firefly squid with glowing dots. o: {t, glow, dir} */
function xdSquid(c,x,y,s,o){o=o||{};const t=o.t||0,gl=o.glow==null?.6:o.glow,d=o.dir||1;c.save();c.translate(x,y);c.scale(s,s);c.rotate(d*Math.PI/2*.0);
  if(gl>0)xdGlow(c,0,0,46+gl*24,`rgba(120,170,255,${.2+gl*.45})`);
  c.lineCap="round";for(let k=0;k<6;k++){const bx=-10+k*4;c.beginPath();c.moveTo(bx,14);c.quadraticCurveTo(bx+Math.sin(t*3+k)*6,28,bx+Math.sin(t*3+k+1)*4,38);c.strokeStyle=XA_INK;c.lineWidth=4.5;c.stroke();c.strokeStyle="#7aa7ff";c.lineWidth=2.4;c.stroke()}
  c.beginPath();c.moveTo(0,-30);c.quadraticCurveTo(16,-10,13,16);c.lineTo(-13,16);c.quadraticCurveTo(-16,-10,0,-30);c.closePath();xaFillShade(c,"#6b8cff",-14,14,-30,16);xaStroke(c,2.2);
  c.beginPath();c.moveTo(-10,-14);c.lineTo(-20,-24);c.lineTo(-8,-22);c.closePath();c.moveTo(10,-14);c.lineTo(20,-24);c.lineTo(8,-22);c.closePath();c.fillStyle="#6b8cff";c.fill();xaStroke(c,1.6);
  c.fillStyle=gl>.2?"#d9f2ff":"#9db4f0";[[-6,-12],[5,-6],[-3,0],[6,6],[-7,8],[0,-20]].forEach(([a,b])=>{c.beginPath();c.arc(a,b,2,0,7);c.fill()});
  [-1,1].forEach(q=>{c.beginPath();c.arc(q*6,10,3,0,7);c.fillStyle="#fff";c.fill();xaStroke(c,1.2);c.beginPath();c.arc(q*6,10.5,1.6,0,7);c.fillStyle=XA_INK;c.fill()});c.restore()}
/* dark rocky trench wall: draws a cliff polygon from a list of points, closing to the side edge */
function xdCliff(c,pts,edgeX,H,col,seed){c.save();c.beginPath();c.moveTo(edgeX,pts[0][1]);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(edgeX,H+4);c.closePath();const gr=c.createLinearGradient(0,pts[0][1],0,H);gr.addColorStop(0,col||"#38466e");gr.addColorStop(1,"#1a2240");c.fillStyle=gr;c.fill();xaStroke(c,3);c.clip();
  const R=xaRng(seed||9);c.strokeStyle="rgba(255,255,255,.08)";c.lineWidth=2;for(let k=0;k<14;k++){const x=R()*1000,y=pts[0][1]+R()*(H-pts[0][1]);c.beginPath();c.moveTo(x,y);c.lineTo(x+14+R()*20,y+4);c.stroke()}c.restore()}
/* support ship on the surface with an A-frame crane. (x,y) waterline centre */
function xdShip(c,x,y,s,o){o=o||{};const t=o.t||0;c.save();c.translate(x,y+Math.sin(t*1.4)*2);c.rotate(Math.sin(t*1.1)*.02);c.scale(s,s);
  c.beginPath();c.moveTo(-110,-22);c.lineTo(112,-22);c.lineTo(96,14);c.lineTo(-96,14);c.closePath();xaFillShade(c,"#ffffff",-110,112,-22,14);xaStroke(c,3);c.fillStyle=XD_TEAL;c.fillRect(-104,-6,206,8);c.beginPath();c.moveTo(-104,-6);c.lineTo(102,-6);c.moveTo(-100,2);c.lineTo(98,2);xaStroke(c,1.6);
  /* cabin */xaRR(c,-24,-62,70,40,6,"#f4f6fb",2.6);xaRR(c,-14,-74,40,14,4,XD_ORANGE,2.2);for(let k=0;k<3;k++)xaRR(c,-16+k*20,-54,14,12,3,"#9ff7ff",1.8);
  c.strokeStyle=XA_INK;c.lineWidth=2.4;c.beginPath();c.moveTo(6,-74);c.lineTo(6,-96);c.stroke();xaFlagTri(c,6,-96,t);
  /* A-frame crane at the back (left) */c.lineCap="round";c.strokeStyle=XA_INK;c.lineWidth=8;c.beginPath();c.moveTo(-96,-22);c.lineTo(-128,-84);c.moveTo(-72,-22);c.lineTo(-128,-84);c.stroke();c.strokeStyle="#ffc93c";c.lineWidth=4.5;c.stroke();
  /* name plate */xaRR(c,40,-16,52,12,3,"#fffdf5",1.6);c.font="900 8px Nunito, sans-serif";c.fillStyle=XA_INK;c.textAlign="center";c.fillText("SEA LARK",66,-7);c.textAlign="left";
  c.restore();return[x-128*s,y-84*s]}
function xaFlagTri(c,x,y,t){c.beginPath();c.moveTo(x,y);c.lineTo(x+16,y+4+Math.sin(t*5)*2);c.lineTo(x,y+9);c.closePath();c.fillStyle="#ff6b6b";c.fill();xaStroke(c,1.6)}
/* the bay's listening buoy, floating at (x,y) waterline */
function xdBuoy(c,x,y,s,t){c.save();c.translate(x,y+Math.sin(t*1.6)*2.5);c.rotate(Math.sin(t*1.2)*.06);c.scale(s,s);
  c.strokeStyle="rgba(31,42,68,.6)";c.lineWidth=2;c.beginPath();c.moveTo(0,10);c.quadraticCurveTo(6,50,-2,90);c.stroke();xaRR(c,-6,86,12,14,4,"#ffc93c",1.8);
  c.beginPath();c.moveTo(-20,4);c.quadraticCurveTo(0,22,20,4);c.lineTo(16,-6);c.lineTo(-16,-6);c.closePath();xaFillShade(c,"#ff4d3d",-20,20,-6,16);xaStroke(c,2.4);
  c.beginPath();c.moveTo(-10,-6);c.lineTo(-6,-30);c.lineTo(6,-30);c.lineTo(10,-6);c.closePath();xaFillShade(c,"#ffc93c",-10,10,-30,-6);xaStroke(c,2.2);c.fillStyle="#fff";c.fillRect(-8,-20,16,4);
  c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(0,-30);c.lineTo(0,-44);c.stroke();const on=Math.sin(t*3)>0;if(on)xaGlow(c,0,-46,14,"rgba(255,240,150,.8)");c.beginPath();c.arc(0,-46,4,0,7);c.fillStyle=on?"#fffbd0":"#c9b36a";c.fill();xaStroke(c,1.6);c.restore()}
/* a sample jar / rock / camera that the arm can hold. kind: jar rock cam */
function xdThing(c,kind,x,y,s,o){o=o||{};const t=o.t||0;c.save();c.translate(x,y);c.scale(s,s);
  if(kind==="jar"){xaRR(c,-9,-12,18,22,5,"rgba(200,240,255,.75)",2);c.fillStyle="#7df9ff";c.globalAlpha=.6;c.fillRect(-7,0,14,8);c.globalAlpha=1;xaRR(c,-10,-16,20,6,2,"#ff6b4a",2)}
  else if(kind==="rock"){xaRock(c,0,8,12,7,"#8e7cc3");c.fillStyle="#7df9ff";c.beginPath();c.arc(-3,0,2,0,7);c.arc(4,3,1.5,0,7);c.fill()}
  else if(kind==="shell"){xdShell(c,0,6,1.3,"#ffd6a8")}
  else{/* camera on a tripod */c.strokeStyle=XA_INK;c.lineWidth=2.4;c.beginPath();c.moveTo(0,0);c.lineTo(-9,14);c.moveTo(0,0);c.lineTo(9,14);c.moveTo(0,0);c.lineTo(0,14);c.stroke();xaRR(c,-12,-16,24,16,4,"#ffc93c",2);c.beginPath();c.arc(6,-8,5,0,7);c.fillStyle="#1f2a44";c.fill();c.beginPath();c.arc(5,-9,1.6,0,7);c.fillStyle="#9ff7ff";c.fill();c.beginPath();c.arc(-7,-12,1.8,0,7);c.fillStyle=Math.sin(t*5)>0?"#ff4d3d":"#5a6278";c.fill()}
  c.restore()}
/* stamp for the postcard: a round badge with the sub */
function xdBadge(c,x,y,r,t){c.save();c.translate(x,y);c.beginPath();c.arc(0,0,r,0,7);const gr=c.createLinearGradient(0,-r,0,r);gr.addColorStop(0,"#45c6dc");gr.addColorStop(1,"#0b3f7a");c.fillStyle=gr;c.fill();xaStroke(c,2);
  c.save();c.beginPath();c.arc(0,0,r-1,0,7);c.clip();xdGlow(c,r*.45,r*.35,r*.6,"rgba(255,140,220,.6)");c.restore();xdSub(c,-r*.1,0,r/80,{t:t||0,prop:0});c.restore()}
