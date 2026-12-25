/* Science Dome (Fizz): its stages in the six Expeditions. Loaded by science/index.html only when Mission Control opens a stage. */
const xMini=h=>{$("miniFizz").innerHTML=fizz(h)};
/* Mars stage 4: Grow food (Fizz) */
const XGSEED=xb(XC0.seeds),XGB=12+(XGSEED?3:0);
const XG={L:4,W:9,T:0,ph:1,run:false,res:null,ok:false,best:null,tip:""};
const xgQ=()=>{const ql=Math.exp(-(((XG.L-12)/7)**2)),qw=Math.exp(-(((XG.W-5)/3.5)**2)),qt=Math.exp(-(((XG.T-20)/10)**2));return{ql,qw,qt,q:ql*qw*qt}};
const xgPot=()=>Math.round(XGB*xgQ().q);
function xgGo(){if(XG.run)return;XS.tries++;XG.run=true;XG.ph=0;XG.res=null;XG.tip="";snd("click");$("xgGo").disabled=true;tick()}
function xgJudge(){XG.run=false;$("xgGo").disabled=false;const n=xgPot(),Q=xgQ();XG.res=n;
  const worst=[["l",Q.ql],["w",Q.qw],["t",Q.qt]].sort((a,b)=>a[1]-b[1])[0];
  const tipFor=k=>k==="l"?(XG.L<12?"The leaves look pale. Mars gets less sunlight than Earth, so give the plants more grow-light hours.":"The leaves look scorched. Plants need some dark time to rest. Try fewer light hours."):k==="w"?(XG.W<5?"The soil is dry and dusty. Add more water.":"The soil is soggy. Roots need air too, so use less water."):(XG.T<20?"Brrr! It's too cold for potatoes. Turn up the heater.":"Too hot! Potatoes like it warm, not baking. Turn the heater down.");
  if(n>=8){if(!XG.ok||n>XG.best)XG.best=n;XG.ok=true;XG.tip=n>=11?`${n} potatoes! A bumper crop!`:`${n} potatoes! Enough to feed the crew. `+(worst[1]<.97?"For an even bigger crop: "+tipFor(worst[0]):"");snd("ok")}
  else{XG.tip=`Only ${n} potato${n===1?"":"es"}. `+tipFor(worst[0]);snd("buzz")}}
function drawXGrow(){const Q=xgQ(),gr=XG.run?XG.ph:XG.res!=null?1:0,c=g,T=performance.now()/1000;
  xaMars(c,640,400,338,{sun:[586,128],phobos:[470,96],pebbles:30,seed:4});
  /* dome */
  const cx=320,cy=336,R=230;xaRR(c,cx-R-10,cy-6,R*2+20,14,5,"#9aa3b8",3);
  c.save();c.beginPath();c.arc(cx,cy,R,Math.PI,0);c.closePath();c.clip();
  const lg=c.createLinearGradient(0,cy-R,0,cy);lg.addColorStop(0,`rgba(225,245,255,${.42+.2*Math.min(1,XG.L/12)})`);lg.addColorStop(1,"rgba(200,235,255,.55)");c.fillStyle=lg;c.fillRect(cx-R,cy-R,R*2,R);
  if(XG.T>0){xaGlow(c,130,290,150,`rgba(255,140,60,${.05+.2*Math.min(1,XG.T/30)})`)}
  /* lamps and beams */
  for(let k=0;k<4;k++){const lx=190+k*86;if(XG.L>0){const bg=c.createLinearGradient(0,162,0,300);bg.addColorStop(0,`rgba(255,130,220,${.12+.3*Math.min(1,XG.L/16)})`);bg.addColorStop(1,"rgba(255,130,220,0)");c.beginPath();c.moveTo(lx-18,160);c.lineTo(lx-50,300);c.lineTo(lx+50,300);c.lineTo(lx+18,160);c.closePath();c.fillStyle=bg;c.fill()}
    c.strokeStyle=XINK;c.lineWidth=2;c.beginPath();c.moveTo(lx,cy-R+40);c.lineTo(lx,150);c.stroke();c.beginPath();c.moveTo(lx-24,162);c.lineTo(lx-16,148);c.lineTo(lx+16,148);c.lineTo(lx+24,162);c.closePath();xaFillShade(c,"#5a6278",lx-24,lx+24,148,162);xaStroke(c,2);c.fillStyle=XG.L>0?"#ffb3ec":"#3a4256";c.fillRect(lx-20,160,40,4)}
  /* water pipe */
  xaRR(c,140,246,360,8,4,"#cfd6e4",2);if(XG.W>0){c.fillStyle="rgba(76,201,240,.9)";for(let k=0;k<Math.min(10,XG.W);k++){const x=160+k*34,y=262+((T*40+k*13)%26);c.beginPath();c.moveTo(x,y-6);c.quadraticCurveTo(x+4,y,x,y+3);c.quadraticCurveTo(x-4,y,x,y-6);c.fill()}}
  /* heater */
  xaRR(c,106,266,40,30,6,"#dfe4ee",2.5);for(let k=0;k<3;k++){c.strokeStyle=XG.T>0?`rgba(255,${120-k*20},60,${.4+.6*Math.min(1,XG.T/30)})`:"#9aa3b8";c.lineWidth=3;c.beginPath();for(let x=112;x<=140;x+=4)c.lineTo(x,274+k*7+(x%8?2:-2));c.stroke()}
  /* soil bed */
  c.beginPath();c.roundRect(130,300,380,34,8);xaFillShade(c,XG.W>8?"#3b2412":XG.W<2?"#b58a5e":"#5a3a1e",130,510,300,334,"rgba(0,0,0,.15)","rgba(255,255,255,.08)");xaStroke(c,3);
  c.fillStyle="rgba(0,0,0,.2)";for(let k=0;k<26;k++){c.beginPath();c.arc(142+k*14.4,312+(k*7)%14,1.8,0,7);c.fill()}
  /* plants */
  for(let k=0;k<5;k++){const px=170+k*75,h=gr*(30+70*Q.q),sway=Math.sin(T*1.5+k)*2;if(h>3){c.strokeStyle="#2f8a2a";c.lineWidth=6;c.lineCap="round";c.beginPath();c.moveTo(px,300);c.quadraticCurveTo(px+sway,300-h*.5,px+sway,300-h);c.stroke();
    const lc=Q.ql<.6&&XG.L<12?"#c7e59a":Q.qw<.6?"#b5a33c":Q.qt<.6?"#8fb3a0":"#3fae3a";for(let j=1;j<=Math.min(4,Math.floor(h/18));j++){const y=300-j*18,sd=j%2?1:-1;c.beginPath();c.ellipse(px+sway*j/4+sd*14,y,15,7,sd*-.4,0,7);c.fillStyle=lc;c.fill();c.lineWidth=2;c.strokeStyle=XINK;c.stroke();c.strokeStyle="rgba(31,42,68,.35)";c.lineWidth=1;c.beginPath();c.moveTo(px+sway*j/4,y);c.lineTo(px+sway*j/4+sd*26,y-sd*3);c.stroke()}
    if(h>60&&Q.q>.5){c.fillStyle="#fff";[[-8,-4],[8,-2],[0,-9]].forEach(([dx,dy])=>{c.beginPath();c.arc(px+sway+dx*.6,300-h+dy*.6,3.2,0,7);c.fill()});c.fillStyle="#ffc93c";c.beginPath();c.arc(px+sway,300-h-3,2,0,7);c.fill()}}
    else{c.fillStyle="#7a5a3a";c.beginPath();c.ellipse(px,302,6,3,0,0,7);c.fill()}}
  c.restore();
  /* dome frame and glass */
  c.strokeStyle="rgba(31,42,68,.4)";c.lineWidth=2;for(let k=1;k<6;k++){const a=Math.PI+k*Math.PI/6;c.beginPath();c.moveTo(cx+Math.cos(a)*R*.6,cy+Math.sin(a)*R*.6);c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.stroke()}c.beginPath();c.arc(cx,cy,R*.6,Math.PI,0);c.stroke();
  c.strokeStyle="rgba(255,255,255,.7)";c.lineWidth=9;c.lineCap="round";c.beginPath();c.arc(cx,cy,R*.88,Math.PI*1.1,Math.PI*1.28);c.stroke();c.lineWidth=4;c.beginPath();c.arc(cx,cy,R*.88,Math.PI*1.33,Math.PI*1.37);c.stroke();
  c.beginPath();c.arc(cx,cy,R,Math.PI,0);xaStroke(c,5);
  /* potatoes after harvest */
  if(XG.res!=null&&!XG.run){const n=XG.res;for(let k=0;k<n;k++){const x=150+(k%8)*46,y=356+Math.floor(k/8)*26;c.beginPath();c.ellipse(x,y,16,11,.2,0,7);xaFillShade(c,"#d9a35a",x-16,x+16,y-11,y+11,"rgba(90,40,0,.2)","rgba(255,240,200,.35)");c.lineWidth=2.5;c.strokeStyle=XINK;c.stroke();c.fillStyle="#a8743a";c.beginPath();c.arc(x-4,y-2,1.6,0,7);c.arc(x+5,y+3,1.4,0,7);c.fill()}
    xaRR(c,476,348,150,44,10,n>=8?"#d8fff1":"#ffe8e0",3);xt(`${n} potato${n===1?"":"es"}`,551,377,20,XINK,"center",1)}
  /* thermometer */
  xaRR(c,18,104,64,226,14,"#fffdf5",3);xt("Inside",50,124,12,XINK,"center");xaRR(c,34,134,16,150,8,"#fff",2.5);const tf=Math.max(0,Math.min(1,XG.T/30)),tc=XG.T<14?"#4cc9f0":XG.T>26?"#ff6b6b":"#ff9f1c";c.fillStyle=tc;c.fillRect(38,276-136*tf,8,136*tf+6);c.beginPath();c.arc(42,290,12,0,7);c.fill();c.lineWidth=2.5;c.strokeStyle=XINK;c.stroke();
  [[0,"0"],[10,"10"],[20,"20"],[30,"30"]].forEach(([v,l])=>{const y=276-136*v/30;c.fillStyle=XINK;c.fillRect(52,y-1,6,2);xt(l,61,y+4,10,"#5a6278")});xt(`${XG.T} °C`,50,320,13,XINK,"center");
  xaRR(c,520,96,112,26,9,"#e8f6ff",2);xt("Outside −60 °C",576,114,13,XINK,"center");
  const msg=XG.run?`Growing... week ${Math.min(4,1+Math.floor(XG.ph*4))} of 4`:XG.tip||"Set the lights, water and heater, then press Grow!";
  xbubble(msg,12,12,616,XG.run?"#fff8d6":XG.tip?(XG.res>=8?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Grow lights: ${XG.L} h a day`,`Water: ${XG.W} cups a week`,`Heater: ${XG.T} °C`,`Seed bags: ${XGSEED?2:1}`]);}
XD.xgrow=()=>{drawXGrow();xstars(LV[cur])};
const XL=[{id:"mars-4",sn:4,k:"xgrow",n:"Grow food",
 say:()=>"Fizz here, crew scientist! Outside it's freezing, so we grow potatoes inside this greenhouse dome, watered with your cave ice. Set the grow lights, water and heater, then press Grow!"+(XGSEED?" You packed an extra seed bag, so we can plant more!":""),
 hint:()=>"Potatoes like about 12 hours of light a day, 5 cups of water a week and about 20 °C.",
 fact:"Mars is about one and a half times farther from the Sun than Earth, so its sunlight is weaker and it's very cold. Astronauts will need <b>greenhouses</b> with lights and heaters to grow food there.",
 bonusName:"11 or more potatoes",
 init(){Object.assign(XG,{L:4,W:9,T:0,ph:1,run:false,res:null,ok:false,best:null,tip:""})},
 ui:()=>`<label class="sl"><span>Grow lights <output id="o-xl"></output></span><input type="range" id="xl" min="0" max="16" step="1" value="${XG.L}"></label><label class="sl"><span>Water <output id="o-xa"></output></span><input type="range" id="xa" min="0" max="10" step="1" value="${XG.W}"></label><label class="sl"><span>Heater <output id="o-xh"></output></span><input type="range" id="xh" min="0" max="30" step="2" value="${XG.T}"></label><div class="row"><button class="btn go" id="xgGo">Grow!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const sv=()=>{$("o-xl").textContent=XG.L+" h a day";$("o-xa").textContent=XG.W+" cups a week";$("o-xh").textContent=XG.T+" °C"};sv();
   [["xl","L"],["xa","W"],["xh","T"]].forEach(([id,k])=>$(id).oninput=()=>{XG[k]=+$(id).value;sv();if(!XG.run){XG.res=null;XG.tip=""}tick()});$("xgGo").onclick=xgGo},
 step(dt){if(!XG.run)return false;XG.ph=Math.min(1,XG.ph+dt/3);if(XG.ph>=1)xgJudge();return true},
 checks:()=>[{t:"Harvest at least 8 potatoes",ok:XG.ok}],
 bonus:()=>({t:"Bonus star: harvest 11 or more potatoes",ok:XG.ok&&XG.best>=11}),
 result:()=>({pot:XG.best}),
 report:r=>`You grew ${r.pot} potatoes on Mars! The crew won't go hungry.`}];

/* Volcano stage 1: Read the warning signs (Fizz) */
const VSI=[{k:"quake",n:"Tremor meter",u:"shakes an hour",max:20,line:10},{k:"gas",n:"Gas sniffer",u:"",max:100,line:60},{k:"lake",n:"Crater lake",u:"°C",max:100,line:50},{k:"swell",n:"Ground bulge",u:"cm",max:10,line:5}];
const VSLV=[["Green","#3fbf5a","All quiet"],["Yellow","#ffd23f","Watch the volcano"],["Orange","#ff9f1c","Get ready to leave"],["Red","#ff4d3d","Leave now!"]];
const VS={day:0,ph:"wait",a:1,vals:[],over:[],flag:[0,0,0,0],bad:0,badDay:[0,0,0],tip:"",sent:[],done:false,bars:[]};
const vsLevel=n=>n>=3?3:n;
const vsTrue=()=>vsLevel(VS.over.filter(Boolean).length);
const vsFlagN=()=>VS.flag.filter(Boolean).length;
function vsMake(day){const R=Math.random;let set=VS.plan[day];VS.over=VSI.map((_,i)=>set.includes(i));
  VS.vals=VSI.map((it,i)=>{const r=it.max,over=VS.over[i];let v=over?it.line+Math.max(1,Math.round(r*(.08+R()*.18))):it.line-Math.max(1,Math.round(r*(.1+R()*.3)));if(it.k==="swell")v=over?Math.min(9.5,it.line+1+Math.round(R()*6)/2):Math.max(.5,it.line-1.5-Math.round(R()*5)/2);return Math.max(0,Math.min(it.max,v))});
  const q=VS.vals[0];VS.bars=[0,1,2,3,4,5].map(k=>k===5?q:Math.max(1,Math.round(q*(.35+.12*k)+(R()-.5)*3)));if(!VS.over[0])VS.bars=VS.bars.map(b=>Math.min(b,VSI[0].line-1));VS.bars[5]=q;VS.vals[0]=Math.max(...VS.bars)}
function vsPlan(){const p=[0,1,2,3].sort(()=>Math.random()-.5);VS.plan=[[p[0]],[p[0],p[1]],[0,1,2,3]]}
function vsRead(){if(VS.ph!=="wait"||VS.done)return;vsMake(VS.day);VS.flag=[0,0,0,0];VS.ph="reading";VS.a=0;VS.tip="";snd("click");vsUI();tick()}
function vsFlag(i){if(VS.ph!=="ready")return;VS.flag[i]^=1;VS.tip="";snd("click");vsUI();tick()}
function vsSend(){if(VS.ph!=="ready")return;XS.tries++;VS.ph="sending";VS.a=0;VS.tip="";snd("click");vsUI();tick()}
function vsJudge(){const want=VS.over,got=VS.flag;let wrong=-1;for(let i=0;i<4;i++)if(!!want[i]!==!!got[i]){wrong=i;break}
  if(wrong<0){const lv=vsTrue();VS.sent.push(lv);snd("ok");
    if(VS.day<2){VS.tip=`Day ${VS.day+1}: ${VSLV[lv][0]} alert sent! The village knows to "${VSLV[lv][2].toLowerCase()}". Press Next day for new readings.`;VS.ph="next"}
    else{VS.tip="RED ALERT sent! Everyone is packing up to leave the village. Great science, crew!";VS.ph="end";VS.done=true}}
  else{VS.bad++;VS.badDay[VS.day]++;const it=VSI[wrong],v=VS.vals[wrong],shown=vsShow(wrong,v);
    VS.tip=got[wrong]?`Check the ${it.n.toLowerCase()} again: it reads ${shown}, and the red line is at ${vsShow(wrong,it.line)}. It's not over the line, so it's not a warning sign yet.`:`Look at the ${it.n.toLowerCase()} again: it reads ${shown}. That's over the red line at ${vsShow(wrong,it.line)}, so it IS a warning sign!`;
    VS.ph="ready";snd("buzz")}
  vsUI()}
function vsNext(){if(VS.ph!=="next")return;VS.day++;VS.ph="wait";VS.tip="";snd("click");vsUI();vsRead()}
const vsShow=(i,v)=>i===0?`${v} shakes an hour`:i===1?`${v}`:i===2?`${v} °C`:`${v} cm`;
function vsUI(){const b=$("vsB");if(!b)return;b.querySelectorAll("[data-i]").forEach(el=>{const i=+el.dataset.i;el.classList.toggle("on",!!VS.flag[i]);el.style.background=VS.flag[i]?"#ff6b6b":"";el.style.color=VS.flag[i]?"#fff":"";el.textContent=(VS.flag[i]?"⚑ ":"")+VSI[i].n;el.disabled=VS.ph!=="ready"});
  const rd=$("vsRead"),sd=$("vsSend");if(!rd)return;rd.hidden=VS.ph!=="next";sd.disabled=VS.ph!=="ready";sd.textContent=`Send ${VSLV[vsLevel(vsFlagN())][0]} alert!`}
/* ---- drawing ---- */
function vsCard(i,x,y,w,h){const c=g,it=VSI[i],v=VS.vals[i],k=VS.ph==="reading"?Math.min(1,VS.a*1.2):VS.vals.length?1:0,fl=VS.flag[i];
  xaRR(c,x+3,y+5,w,h,14,"rgba(31,42,68,.18)",0);xaRR(c,x,y,w,h,14,fl?"#ffe3dc":"#fffdf5",3);
  xaRR(c,x+10,y+8,w-20,22,8,fl?"#ff6b6b":"#5a6278",2);xt(it.n,x+w/2,y+24,13,"#fff","center");
  const gx=x+12,gy=y+40,gw=w-24,gh=h-82;
  if(i===0){/* tremor bar chart */xaRR(c,gx,gy,gw,gh,6,"#fff",2);const Y=n=>gy+gh-4-(gh-10)*n/20;c.strokeStyle="rgba(31,42,68,.12)";c.lineWidth=1;for(let n=5;n<20;n+=5){c.beginPath();c.moveTo(gx+3,Y(n));c.lineTo(gx+gw-3,Y(n));c.stroke()}
    VS.bars.forEach((b,j)=>{const bw=(gw-22)/6,bx=gx+17+j*bw,bh=(Y(0)-Y(b))*k;c.beginPath();c.roundRect(bx+2,Y(0)-bh,bw-4,bh,[3,3,0,0]);xaFillShade(c,"#7fb2ff",bx,bx+bw,Y(0)-bh,Y(0),"rgba(31,42,68,.18)",0);c.lineWidth=1.5;c.strokeStyle=XINK;c.stroke()});
    [0,10,20].forEach(n=>xt(n+"",gx+12,Y(n)+4,9,"#5a6278","right"));vsRed(gx+14,Y(it.line),gw-17)}
  else if(i===1){/* dial */const cx=x+w/2,cy=gy+gh-10,r=Math.min(gw/2-4,gh-14);c.beginPath();c.arc(cx,cy,r+6,Math.PI,0);c.closePath();xaFillShade(c,"#e8edf5",cx-r,cx+r,cy-r,cy);xaStroke(c,2.5);
    c.lineWidth=10;const A=f=>Math.PI+f*Math.PI;c.strokeStyle="#bff0c8";c.beginPath();c.arc(cx,cy,r-8,A(0),A(.6));c.stroke();c.strokeStyle="#ffb3a8";c.beginPath();c.arc(cx,cy,r-8,A(.6),A(1));c.stroke();
    c.strokeStyle="#e23b2e";c.lineWidth=3;c.beginPath();c.moveTo(cx+Math.cos(A(.6))*(r-16),cy+Math.sin(A(.6))*(r-16));c.lineTo(cx+Math.cos(A(.6))*(r+4),cy+Math.sin(A(.6))*(r+4));c.stroke();
    for(let n=0;n<=100;n+=20){const a=A(n/100);c.fillStyle=XINK;c.fillRect(cx+Math.cos(a)*(r-2)-1,cy+Math.sin(a)*(r-2)-1,2.5,2.5);xt(n+"",cx+Math.cos(a)*(r-24),cy+Math.sin(a)*(r-24)+3,9,"#5a6278","center")}
    const a=A((v||0)/100*k+(VS.ph==="reading"?Math.sin(VS.a*30)*.03*(1-k):0));c.strokeStyle=XINK;c.lineWidth=3.5;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*(r-10),cy+Math.sin(a)*(r-10));c.stroke();c.beginPath();c.arc(cx,cy,5,0,7);c.fillStyle="#ff6b6b";c.fill();xaStroke(c,2)}
  else if(i===2){/* thermometer in a lake */const tx=x+w/2-30,Y=n=>gy+gh-14-(gh-26)*n/100;xaRR(c,tx-8,gy+2,16,gh-8,8,"#fff",2.5);const tf=(v||0)*k;c.fillStyle="#ff6b3d";c.fillRect(tx-4,Y(tf),8,Y(0)-Y(tf)+6);c.beginPath();c.arc(tx,gy+gh-8,10,0,7);c.fill();c.lineWidth=2.5;c.strokeStyle=XINK;c.stroke();
    [0,50,100].forEach(n=>{c.fillStyle=XINK;c.fillRect(tx+8,Y(n)-1,5,2);xt(n+"",tx+15,Y(n)+4,9,"#5a6278")});vsRed(tx-14,Y(it.line),28);
    c.beginPath();c.ellipse(x+w/2+30,gy+gh-14,30,10,0,0,7);c.fillStyle="#7fd6c8";c.fill();xaStroke(c,2);for(let j=0;j<3;j++){const u=(performance.now()/1400+j/3)%1;c.beginPath();c.arc(x+w/2+20+j*10,gy+gh-22-u*22,3,0,7);c.strokeStyle=`rgba(120,140,160,${1-u})`;c.lineWidth=1.5;c.stroke()}}
  else{/* ground bulge ruler */const rx=x+w/2-34,Y=n=>gy+gh-8-(gh-16)*n/10;xaRR(c,rx-8,gy,16,gh,3,"#ffe9a8",2);for(let n=0;n<=10;n++){c.fillStyle=XINK;c.fillRect(rx-8,Y(n)-1,n%5?6:10,2);if(n%5===0)xt(n+"",rx+12,Y(n)+4,9,"#5a6278")}vsRed(rx-12,Y(it.line),24);
    const sw=(v||0)*k;c.beginPath();c.moveTo(rx+30,gy+gh);c.quadraticCurveTo(rx+52,Y(sw)-(Y(0)-Y(sw)),rx+74,gy+gh);c.closePath();c.fillStyle="#9b6b46";c.fill();xaStroke(c,2);c.strokeStyle="#ffc93c";c.lineWidth=2;c.setLineDash([3,3]);c.beginPath();c.moveTo(rx+8,Y(sw));c.lineTo(rx+52,Y(sw));c.stroke();c.setLineDash([])}
  /* reading plate */
  const has=VS.vals.length&&k>=1;xaRR(c,x+10,y+h-36,w-20,26,8,has?"#0f1a2e":"#3a4256",2);xt(has?vsShow(i,v).replace(" shakes an hour"," shakes"):"...",x+w/2,y+h-18,has?15:13,has?"#9ff7ff":"#9aa3b8","center",1);
  if(fl){c.save();c.translate(x+w-18,y+44);xaRR(c,-2,0,3,24,1,"#5a6278",1.5);c.beginPath();c.moveTo(1,1);c.lineTo(15,6);c.lineTo(1,12);c.closePath();c.fillStyle="#ff4d3d";c.fill();xaStroke(c,1.5);c.restore()}}
function vsRed(x,y,w){g.strokeStyle="#e23b2e";g.lineWidth=2.5;g.setLineDash([5,3]);g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.stroke();g.setLineDash([])}
function drawVSigns(){const c=g,T=performance.now()/1000,d=VS.day,act=[.25,.55,.95][d];
  xvIsland(c,640,400,128,{t:T,puff:act,lava:d>=2&&VS.done?.7:0,glow:d>=1?(d>=2?.8:.35):0,ash:d>=2?.35:0,vx:540,vw:300,vh:100,sun:[410,40]});
  xvHut(c,250,146,.42,{col:"#ffd6c2"});xvHut(c,300,148,.38,{col:"#bfeaff",roof:"#d9a040"});xvPalm(c,210,148,.42,T);xvPalm(c,350,148,.36,T+2,-.1);xvPalm(c,630,150,.4,T+1,-.2);
  /* Fizz's field station shelf */
  const sg=c.createLinearGradient(0,150,0,400);sg.addColorStop(0,"#c98a4b");sg.addColorStop(1,"#a8703a");c.fillStyle=sg;c.fillRect(0,150,640,250);c.fillStyle=XINK;c.fillRect(0,148,640,3);
  c.strokeStyle="rgba(80,40,10,.25)";c.lineWidth=2;for(let y=176;y<400;y+=26){c.beginPath();c.moveTo(0,y);c.lineTo(640,y);c.stroke()}
  [0,1,2,3].forEach(i=>vsCard(i,10+i*156,158,152,178));
  /* alert board */
  const n=vsFlagN(),lv=vsLevel(n);xaRR(c,10,342,620,52,12,"#3a4256",3);
  VSLV.forEach(([nm,col,what],k)=>{const x=20+k*152,on=k===lv&&VS.ph!=="wait"&&VS.ph!=="reading";if(on)xaGlow(c,x+18,368,30,"rgba(255,240,180,.55)");c.beginPath();c.arc(x+18,368,13,0,7);c.fillStyle=on?col:"#5a6278";c.fill();xaStroke(c,2.5);
    xt(nm,x+38,362,13,on?"#fff":"#aeb6c8","left",1);xt(k===3?"3 or 4 signs":k+" sign"+(k===1?"":"s"),x+38,380,11,on?"#ffe9a8":"#8d96ab")});
  /* day plate (corner) and Fizz's note */
  xaRR(c,10,112,84,28,10,"#fffdf5",2.5);xt(`Day ${d+1} of 3`,52,131,14,XINK,"center",1);
  const msg=VS.ph==="reading"?"Taking readings...":VS.ph==="sending"?"Sending the alert...":VS.tip||(VS.ph==="wait"?"Press Take readings to check the volcano!":"Tap each instrument that's over its red line, then send the alert!");
  xbubble(msg,10,8,420,VS.ph==="reading"||VS.ph==="sending"?"#fff8d6":VS.tip?(VS.ph==="next"||VS.ph==="end"?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Day ${d+1} of 3`,`Warning signs flagged: ${n}`,`Alerts sent: ${VS.sent.length}`,`Wrong alerts: ${VS.bad}`]);}
XD.vsigns=()=>{drawVSigns();xstars(LV[cur])};
XL.push(xvM({id:"volc-1",sn:1,k:"vsigns",n:"Read the warning signs",
 say:()=>"Fizz here, crew scientist! Mount Grumble is rumbling. Each morning, press Take readings. Tap every instrument that is over its red line, then send the alert. More warning signs mean a bigger alert!",
 hint:()=>"Compare each reading with its red line. A tremor bar poking above the line counts. Gas over 60, lake over 50 °C and bulge over 5 cm all count.",
 fact:"Volcano scientists are called <b>volcanologists</b>. They watch for warning signs like small earthquakes, gas, hot water and the ground swelling up as melted rock pushes from below.",
 bonusName:"no wrong alerts",
 init(){Object.assign(VS,{day:0,ph:"wait",a:1,vals:[],over:[],flag:[0,0,0,0],bad:0,badDay:[0,0,0],tip:"",sent:[],done:false,bars:[]});vsPlan()},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Tap an instrument to flag it as a warning sign</p><div class="row" id="vsB" style="margin-bottom:12px">${VSI.map((it,i)=>`<button class="btn" data-i="${i}"></button>`).join("")}</div><div class="row"><button class="btn go" id="vsSend">Send alert!</button><button class="btn" id="vsRead" hidden>Next day</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("vsB").querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>vsFlag(+b.dataset.i));$("vsSend").onclick=vsSend;$("vsRead").onclick=vsNext;vsUI();
   cv.onclick=e=>{const L=LV[cur];if(!L||L.k!=="vsigns")return;const[x,y]=xvTap(e);if(VS.ph==="wait"){vsRead();return}if(y>158&&y<336){const i=Math.floor((x-10)/156);if(i>=0&&i<4)vsFlag(i)}};
   if(!$("vsTake")){const b=document.createElement("button");b.className="btn go";b.id="vsTake";b.textContent="Take readings";$("vsSend").before(b)}$("vsTake").onclick=vsRead;vsUI2()},
 step(dt){vsUI2();if(VS.ph==="reading"){VS.a=Math.min(1,VS.a+dt/1.4);if(VS.a>=1){VS.ph="ready";snd("ok");vsUI()}return true}if(VS.ph==="sending"){VS.a=Math.min(1,VS.a+dt/1);if(VS.a>=1)vsJudge();return true}return true},
 checks:()=>[{t:"Day 1: send the right alert",ok:VS.sent.length>=1},{t:"Day 2: send the right alert",ok:VS.sent.length>=2},{t:"Day 3: send the right alert",ok:VS.sent.length>=3}],
 bonus:()=>({t:"Bonus star: send every alert with no wrong ones",ok:VS.done&&VS.bad===0}),
 result:()=>({hrs:Math.max(3,6-VS.bad),bad:VS.bad}),
 report:r=>`Red alert sent in time! The village has ${r.hrs} hours to get to safety.`}));
function vsUI2(){const t=$("vsTake");if(t){t.hidden=VS.ph!=="wait";const s=$("vsSend");if(s)s.hidden=VS.ph==="wait"||VS.ph==="next"||VS.ph==="end"}}

/* Storm stage 1: Track the storm (Fizz). Radar grid 14 x 9, Puffin Point at column 13, row 5. Scans at 1, 2, 3 and 4 PM. */
const SSC=28,SSX=24,SSY=114,SSTC=13,SSTR=5;
const SS={ph:"idle",a:1,shown:0,guess:null,log:[],tip:"",ans:5,wrong:0,exact:0,done:false,v:[1,0],N:6,p0:[7,5],arr:7,wind:[],pres:[]};
const ssPos=h=>[SS.p0[0]+SS.v[0]*h,SS.p0[1]+SS.v[1]*h];
const ssCx=c=>SSX+c*SSC+SSC/2,ssCy=r=>SSY+r*SSC+SSC/2;
const ssMove=()=>{const[dx,dy]=SS.v;return`${dx} square${dx>1?"s":""} right`+(dy?` and ${dy} down`:"")};
function ssPlan(){const O=[[1,0,5],[1,0,6],[1,0,7],[2,0,5],[2,0,6],[1,1,5],[2,1,5]],o=O[Math.floor(Math.random()*O.length)];
  SS.v=[o[0],o[1]];SS.N=o[2];SS.p0=[SSTC-o[0]*o[2],SSTR-o[1]*o[2]];SS.arr=1+o[2]+12;
  const base=o[0]===2?72:38;SS.wind=[0,1,2,3].map(k=>base+Math.round(Math.random()*6)+k);SS.pres=[1008,1003,998,993]}
function ssScan(){if(SS.done||SS.ph==="scan"||SS.ph==="arrive")return;if(SS.ph==="guess"&&!SS.guess){SS.tip=`First tap the map where you think Ziggy will be at ${SS.shown+1} PM.`;snd("buzz");tick();return}
  SS.ph="scan";SS.a=0;SS.tip="";snd("click");ssUI();tick()}
function ssJudgeScan(){SS.shown++;const h=SS.shown-1,real=ssPos(h);snd("ok");
  if(h===0){SS.tip="There's Storm Ziggy at 1 PM, far out at sea! Scan again to see where it goes by 2 PM.";SS.ph="idle"}
  else if(h===1){SS.tip=`In one hour Ziggy moved ${ssMove()}. Tap the square where you think it will be at 3 PM, then press Scan radar.`;SS.ph="guess"}
  else{const g0=SS.guess,dd=Math.max(Math.abs(g0[0]-real[0]),Math.abs(g0[1]-real[1]));SS.log.push({h,g:g0,ok:dd===0});
    let t=dd===0?"Spot on! Ziggy is exactly where you said.":dd===1?`So close, just one square off! Ziggy keeps moving ${ssMove()} every hour.`:`Ziggy moved ${ssMove()} again, not where you guessed. Storms keep going the same way at the same speed.`;
    if(dd===0)SS.exact++;else snd("buzz");SS.guess=null;
    if(h===2){t+=" Now tap where it will be at 4 PM.";SS.ph="guess"}else{t+=" When will it reach Puffin Point? Pick the time and send the forecast.";SS.ph="arrive"}SS.tip=t}
  ssUI()}
function ssSend(){if(SS.ph!=="arrive")return;XS.tries++;const a=SS.ans+12,c4=ssPos(3)[0],k=SSTC-c4,sp=SS.v[0];
  if(a===SS.arr){SS.done=true;SS.ph="done";SS.tip=`Forecast sent! Storm Ziggy reaches Puffin Point at ${xsPM(SS.arr)}. Now the town knows when to get ready.`;snd("ok")}
  else{SS.wrong++;snd("buzz");SS.tip=`${a<SS.arr?"Too early":"Too late"}! At 4 PM Ziggy is ${k} column${k>1?"s":""} from Puffin Point, and it moves ${sp} column${sp>1?"s":""} right each hour. How many more hours is that after 4 PM?`}
  ssUI();tick()}
function ssTap(e){const L=LV[cur];if(!L||L.k!=="sstorm")return;const[x,y]=xvTap(e);if(SS.ph!=="guess")return;const c=Math.floor((x-SSX)/SSC),r=Math.floor((y-SSY)/SSC);if(c<0||c>13||r<0||r>8)return;SS.guess=[c,r];SS.tip="";snd("click");ssUI();tick()}
function ssUI(){const sc=$("ssScan"),ar=$("ssArr");if(!sc)return;sc.hidden=SS.ph==="arrive"||SS.done;sc.disabled=SS.ph==="scan"||(SS.ph==="guess"&&!SS.guess);sc.textContent=SS.shown===0?"Scan radar (1 PM)":`Scan radar (${SS.shown+1} PM)`;
  ar.hidden=!(SS.ph==="arrive"||SS.done);$("ssT").textContent=SS.ans+":00 PM";$("ssSend").disabled=SS.done}
/* ---- drawing ---- */
function ssBlob(c,x,y,s,a,t){c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(-t*.8);[[17,"#3fbf5a"],[11.5,"#ffd23f"],[6,"#ff4d3d"]].forEach(([r,col],k)=>{c.beginPath();for(let q=0;q<=24;q++){const an=q/24*Math.PI*2,rr=r*s*(1+.16*Math.sin(an*3+k+t*2));q?c.lineTo(Math.cos(an)*rr,Math.sin(an)*rr):c.moveTo(Math.cos(an)*rr,Math.sin(an)*rr)}c.closePath();c.fillStyle=col;c.fill()});
  c.strokeStyle="rgba(255,255,255,.7)";c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();c.arc(0,0,(8+k*4)*s,k*2.1,k*2.1+1.4);c.stroke()}c.restore()}
function drawSStorm(){const c=g,T=performance.now()/1000;
  const bg=c.createLinearGradient(0,0,0,400);bg.addColorStop(0,"#dde8ff");bg.addColorStop(1,"#b9ccf2");c.fillStyle=bg;c.fillRect(0,0,640,400);
  c.fillStyle="rgba(58,111,216,.08)";for(let x=0;x<640;x+=32)for(let y=(x/32%2)*16;y<400;y+=32){c.beginPath();c.arc(x,y,3,0,7);c.fill()}
  /* radar screen */
  xaRR(c,10,80,420,312,16,"#3a4256",3);xaRR(c,20,108,400,264,8,"#0e2a3a",2);
  c.save();c.beginPath();c.roundRect(20,108,400,264,8);c.clip();
  /* sea and land */
  const sea=c.createLinearGradient(0,108,0,372);sea.addColorStop(0,"#12455e");sea.addColorStop(1,"#0d3248");c.fillStyle=sea;c.fillRect(20,108,400,264);
  c.beginPath();c.moveTo(372,108);[[366,140],[374,170],[364,200],[370,236],[360,262],[368,296],[362,330],[370,372]].forEach(([x,y])=>c.lineTo(x,y));c.lineTo(420,372);c.lineTo(420,108);c.closePath();c.fillStyle="#2f6a3a";c.fill();c.lineWidth=2;c.strokeStyle="#7fe0a0";c.stroke();
  /* grid */
  c.strokeStyle="rgba(127,224,160,.22)";c.lineWidth=1;for(let k=0;k<=14;k++){c.beginPath();c.moveTo(SSX+k*SSC,SSY);c.lineTo(SSX+k*SSC,SSY+9*SSC);c.stroke()}for(let k=0;k<=9;k++){c.beginPath();c.moveTo(SSX,SSY+k*SSC);c.lineTo(SSX+14*SSC,SSY+k*SSC);c.stroke()}
  /* Puffin Point */
  const tx=ssCx(SSTC),ty=ssCy(SSTR);c.beginPath();c.arc(tx,ty,11,0,7);c.fillStyle="#ffc93c";c.fill();c.lineWidth=2;c.strokeStyle=XINK;c.stroke();c.beginPath();c.moveTo(tx-6,ty+5);c.lineTo(tx-6,ty-1);c.lineTo(tx,ty-6);c.lineTo(tx+6,ty-1);c.lineTo(tx+6,ty+5);c.closePath();c.fillStyle="#fff";c.fill();c.lineWidth=1.5;c.stroke();
  /* storm track */
  const shownN=SS.shown;if(shownN>1){c.strokeStyle="rgba(255,255,255,.55)";c.setLineDash([4,4]);c.lineWidth=2;c.beginPath();for(let h=0;h<shownN;h++){const[a,b]=ssPos(h);h?c.lineTo(ssCx(a),ssCy(b)):c.moveTo(ssCx(a),ssCy(b))}c.stroke();c.setLineDash([])}
  for(let h=0;h<shownN;h++){const[a,b]=ssPos(h),last=h===shownN-1;ssBlob(c,ssCx(a),ssCy(b),last?1.25:.7,last?.95:.35,T+h)}
  /* past guesses */
  SS.log.forEach(l=>{if(l.ok)return;const x=ssCx(l.g[0]),y=ssCy(l.g[1]);c.strokeStyle="rgba(255,160,140,.8)";c.lineWidth=2;c.beginPath();c.moveTo(x-6,y-6);c.lineTo(x+6,y+6);c.moveTo(x+6,y-6);c.lineTo(x-6,y+6);c.stroke()});
  /* your guess */
  if(SS.guess){const x=ssCx(SS.guess[0]),y=ssCy(SS.guess[1]);c.strokeStyle="#fff";c.lineWidth=3;c.setLineDash([5,4]);c.beginPath();c.arc(x,y,13,0,7);c.stroke();c.setLineDash([]);c.beginPath();c.arc(x,y,3,0,7);c.fillStyle="#fff";c.fill()}
  if(SS.ph==="guess"&&!SS.guess){c.fillStyle=`rgba(255,255,255,${.08+.06*Math.sin(T*4)})`;c.fillRect(SSX,SSY,13*SSC-4,9*SSC)}
  /* sweep */
  if(SS.ph==="scan"){const an=SS.a*Math.PI*2-Math.PI/2,ox=220,oy=240;const gr=c.createConicGradient?c.createConicGradient(an-1,ox,oy):null;if(gr){gr.addColorStop(0,"rgba(127,224,160,0)");gr.addColorStop(.16,"rgba(127,224,160,.35)");gr.addColorStop(.161,"rgba(127,224,160,0)");c.fillStyle=gr;c.fillRect(20,108,400,264)}
    c.strokeStyle="rgba(160,255,190,.9)";c.lineWidth=2;c.beginPath();c.moveTo(ox,oy);c.lineTo(ox+Math.cos(an)*320,oy+Math.sin(an)*320);c.stroke()}
  c.restore();
  /* labels on the bezel (never over the map middle) */
  xaRR(c,22,86,96,18,6,"#fffdf5",1.5);xt("RADAR",70,99,12,XINK,"center",1);
  xaRR(c,316,86,104,18,6,"#0f1a2e",1.5);xt(SS.shown?`${SS.shown} PM scan`:"No scan yet",368,99,12,"#9ff7ff","center",1);
  xaRR(c,124,86,186,18,6,"#ffc93c",1.5);xt("Puffin Point is the yellow dot",217,99,11,XINK,"center");
  /* right side instruments */
  const has=SS.shown>0,h=Math.max(0,SS.shown-1);
  /* windsock */
  xaRR(c,440,80,190,98,14,"#fffdf5",2.5);xt("Windsock",452,100,13,XINK,"left",1);
  {const px=470,py=110;xaRR(c,px-3,py,5,60,2,"#9aa3b8",1.8);if(has){const ang=Math.atan2(SS.v[1],1)+(SS.v[0]===1?.12:0)+Math.sin(T*6)*.04;c.save();c.translate(px+1,py+6);c.rotate(ang);
      for(let k=0;k<5;k++){const x0=k*20,h0=14-k*2.2,h1=14-(k+1)*2.2,fl=Math.sin(T*9+k)*1.5;c.beginPath();c.moveTo(x0,-h0+fl);c.lineTo(x0+20,-h1+fl);c.lineTo(x0+20,h1+fl);c.lineTo(x0,h0+fl);c.closePath();c.fillStyle=k%2?"#fff":"#ff6b3d";c.fill();xaStroke(c,1.8)}c.restore()}
    else xt("Scan to read",540,146,12,"#8a90a3","center")}
  xt(has?(SS.v[1]?"Blowing right and down":"Blowing to the right"):"",535,170,11,"#5a6278","center");
  /* anemometer */
  xaRR(c,440,184,190,98,14,"#fffdf5",2.5);xt("Wind speed",452,204,13,XINK,"left",1);
  {const ax=490,ay=236,spin=has?T*(SS.v[0]===2?9:4):0;xaRR(c,ax-2,ay,4,24,1,"#9aa3b8",1.5);for(let k=0;k<3;k++){const an=spin+k*2.094,ex=ax+Math.cos(an)*22,ey=ay+Math.sin(an)*7;c.strokeStyle=XINK;c.lineWidth=2;c.beginPath();c.moveTo(ax,ay);c.lineTo(ex,ey);c.stroke();c.beginPath();c.arc(ex,ey,6,0,7);c.fillStyle="#4cc9f0";c.fill();xaStroke(c,1.6)}
    c.beginPath();c.arc(ax,ay,3,0,7);c.fillStyle=XINK;c.fill();
    xaRR(c,530,228,90,30,8,"#0f1a2e",2);xt(has?`${SS.wind[h]} km/h`:"...",575,249,15,has?"#9ff7ff":"#9aa3b8","center",1);
    xt(has?(SS.v[0]===2?"Fast: 2 columns an hour":"Steady: 1 column an hour"):"",535,276,10.5,"#5a6278","center")}
  /* barometer */
  xaRR(c,440,288,190,104,14,"#fffdf5",2.5);xt("Air pressure",452,308,13,XINK,"left",1);
  {const bx=488,by=352,r=30;c.beginPath();c.arc(bx,by,r,0,7);c.fillStyle="#eef2f8";c.fill();xaStroke(c,2.5);const A=p=>Math.PI*.75+(p-985)/30*Math.PI*1.5;
    c.lineWidth=6;c.strokeStyle="#ffb3a8";c.beginPath();c.arc(bx,by,r-7,A(985),A(1000));c.stroke();c.strokeStyle="#bff0c8";c.beginPath();c.arc(bx,by,r-7,A(1000),A(1015));c.stroke();
    const p=has?SS.pres[h]:1012,an=A(p);c.strokeStyle=XINK;c.lineWidth=3;c.beginPath();c.moveTo(bx,by);c.lineTo(bx+Math.cos(an)*(r-6),by+Math.sin(an)*(r-6));c.stroke();c.beginPath();c.arc(bx,by,4,0,7);c.fillStyle="#ff6b6b";c.fill();
    xt(has?`${p}`:"...",572,344,16,XINK,"center",1);xt(has?(h?"Falling: storm coming":"Pressure reading"):"",574,362,10.5,h?"#c1440e":"#5a6278","center");xt(has&&h?"▼":"",574,380,12,"#c1440e","center")}
  const msg=SS.ph==="scan"?"Scanning the sky...":SS.tip||"Press Scan radar to find Storm Ziggy!";
  xbubble(msg,10,8,620,SS.ph==="scan"?"#fff8d6":SS.tip?(SS.done?"#d8fff1":/Too|not where|First/.test(SS.tip)?"#ffe8e0":"#fff8d6"):"#fff8d6");
  xchips([`Scans: ${SS.shown} of 4`,`Spot-on forecasts: ${SS.exact}`,`Wrong arrival times: ${SS.wrong}`])}
XD.sstorm=()=>{drawSStorm();xstars(LV[cur])};
XL.push(xsM({id:"storm-1",sn:1,k:"sstorm",n:"Track the storm",
 say:()=>"Fizz here! A big storm called Ziggy is heading for Puffin Point. Scan the radar each hour and watch how it moves. Then forecast where it will be next, and when it reaches town!",
 hint:()=>"Ziggy moves the same way and the same distance every hour. Count how far it moved from 1 PM to 2 PM, then keep going that way. To find the arrival time, count the columns left to Puffin Point.",
 fact:"Weather forecasters watch storms on <b>radar</b>. A storm is pushed along by the wind, so it usually keeps moving the same way. Falling <b>air pressure</b> on a barometer is another sign that a storm is on its way.",
 bonusName:"spot-on forecasts and no wrong arrival time",
 init(){Object.assign(SS,{ph:"idle",a:1,shown:0,guess:null,log:[],tip:"",ans:5,wrong:0,exact:0,done:false});ssPlan()},
 ui:()=>`<p style="margin:0 0 8px;font-weight:800">Scan the radar, then tap the map to forecast</p><div class="row" style="margin-bottom:12px"><button class="btn go" id="ssScan">Scan radar</button><button class="btn" id="hintB">Hint</button></div>
  <div id="ssArr" hidden><p style="margin:0 0 6px;font-weight:800">Ziggy reaches Puffin Point at:</p><div class="row"><button class="btn" id="ssM" aria-label="Earlier">−</button><b id="ssT" style="font-size:22px;min-width:110px;text-align:center;display:inline-block"></b><button class="btn" id="ssP" aria-label="Later">+</button><button class="btn go" id="ssSend">Send forecast</button></div></div>`,
 bind(){$("ssScan").onclick=ssScan;$("ssSend").onclick=ssSend;$("ssM").onclick=()=>{if(SS.done)return;SS.ans=Math.max(5,SS.ans-1);snd("click");ssUI()};$("ssP").onclick=()=>{if(SS.done)return;SS.ans=Math.min(11,SS.ans+1);snd("click");ssUI()};cv.onclick=ssTap;ssUI()},
 step(dt){if(SS.ph==="scan"){SS.a=Math.min(1,SS.a+dt/1.3);if(SS.a>=1)ssJudgeScan()}return true},
 checks:()=>[{t:"Scan the radar at 1 PM and 2 PM",ok:SS.shown>=2},{t:"Forecast where Ziggy will be at 3 PM and 4 PM",ok:SS.shown>=4},{t:"Send the time Ziggy reaches Puffin Point",ok:SS.done}],
 bonus:()=>({t:"Bonus star: both map forecasts spot on, and no wrong arrival time",ok:SS.done&&SS.exact===2&&SS.wrong===0}),
 result:()=>({arr:SS.arr,good:SS.exact}),
 report:r=>`Forecast sent! Storm Ziggy reaches Puffin Point at ${xsPM(r.arr)}.`}));

/* Rainforest stage 3: Grow the seedlings (Fizz). Shade cloth, water and soil for rainforest tree seedlings. */
const SFAREA=xn(XC0.area,20,36,24),SFN=Math.max(5,Math.min(9,Math.floor(SFAREA/4)));
const SFSOIL=[{k:"sand",n:"Sandy soil",hold:.6,food:.4,col:"#e8d29a"},{k:"clay",n:"Clay soil",hold:1.6,food:.7,col:"#b5653a"},{k:"mulch",n:"Leaf mulch",hold:1,food:1,col:"#4a2e1e"}];
const SFLIGHT=[100,60,30,10];
const SF={shade:0,cups:2,soil:0,run:false,day:0,res:null,tip:"",tries:0,ok:false,best:0,perfect:false};
function sfCalc(shade,cups,soil){const S=SFSOIL[soil],light=SFLIGHT[shade],wet=Math.round(cups*S.hold*10)/10;
  const lS=light>=25&&light<=65?1:light>65?.35:.45,wS=wet>=3&&wet<=5?1:(wet>=2&&wet<3)||(wet>5&&wet<=6.5)?.6:.25,fS=S.food;
  const healthy=Math.floor(SFN*lS*wS*fS+1e-9);const off=[];if(lS<1)off.push({f:"light",s:lS,why:light>65?"sun":"dark"});if(wS<1)off.push({f:"wet",s:wS,why:wet<3?"dry":"wet"});if(fS<1)off.push({f:"food",s:fS,why:"food"});off.sort((a,b)=>a.s-b.s);
  return{light,wet,food:fS,lS,wS,fS,healthy,off,shade,cups,soil}}
function sfGo(){if(SF.run)return;XS.tries++;SF.tries++;SF.res=sfCalc(SF.shade,SF.cups,SF.soil);SF.run=true;SF.day=0;SF.tip="";snd("click");sfUI();tick()}
function sfEnd(){SF.run=false;const r=SF.res,need=Math.ceil(SFN/2);SF.best=Math.max(SF.best,r.healthy);
  const say={sun:"The hot sun scorched the leaves. Rainforest seedlings grow in the shade of the big trees, so add a layer of shade cloth.",
    dark:"Too dark! The seedlings grew tall and thin, stretching for light. Take away a layer of shade cloth.",
    dry:`The soil dried out (wetness ${r.wet}). Rainforest plants love water: add cups, or pick a soil that holds water better.`,
    wet:`The soil got soggy (wetness ${r.wet}) and the roots couldn't breathe. Use fewer cups, or a soil that drains better.`,
    food:SFSOIL[r.soil].k==="sand"?"Sandy soil has hardly any plant food. Try leaf mulch: it's made of rotting leaves, just like the real forest floor.":"Clay soil has some plant food, but leaf mulch has the most."};
  if(r.healthy>=need){SF.ok=true;if(r.healthy>=SFN)SF.perfect=true;snd("ok");SF.tip=r.healthy>=SFN?`All ${SFN} seedlings are strong and green! They're ready to plant in the study plot.`:`${r.healthy} of ${SFN} seedlings are strong enough to plant! For the bonus star, grow all ${SFN}. `+say[r.off[0].why]}
  else{snd("buzz");SF.tip=`Only ${r.healthy} of ${SFN} seedlings did well. We need at least ${need}. `+say[r.off[0].why]+(r.off.length>1?` (${r.off.length-1} more thing${r.off.length>2?"s":""} to fix after that.)`:"")}
  sfUI()}
function sfUI(){const go=$("sfGo");if(!go)return;go.disabled=SF.run;[0,1,2,3].forEach(k=>{$("sfS"+k).style.background=SF.shade===k?"#ffc93c":"";$("sfS"+k).disabled=SF.run});
  SFSOIL.forEach((s,k)=>{$("sfO"+k).style.background=SF.soil===k?"#ffc93c":"";$("sfO"+k).disabled=SF.run});$("sfc").value=SF.cups;$("sfc").disabled=SF.run;$("o-sfc").textContent=SF.cups+(SF.cups>1?" cups a day":" cup a day")}
/* ---- drawing ---- */
function sfGauge(c,x,y,w,lab,val,lo,hi,zlo,zhi,txt,on){xaRR(c,x,y,w,64,10,"#fffdf5",2.5);xt(lab,x+10,y+18,11.5,XINK,"left",1);const bx=x+10,bw=w-20,by=y+28,X=v=>bx+bw*Math.max(0,Math.min(1,(v-lo)/(hi-lo)));
  xaRR(c,bx,by,bw,12,6,"#eef2f8",1.8);c.fillStyle="rgba(63,191,90,.55)";c.fillRect(X(zlo),by+1,X(zhi)-X(zlo),10);c.strokeStyle="#1d8a5a";c.lineWidth=2;[zlo,zhi].forEach(v=>{c.beginPath();c.moveTo(X(v),by-3);c.lineTo(X(v),by+15);c.stroke()});
  if(on){const mx=X(val);c.beginPath();c.moveTo(mx,by-2);c.lineTo(mx-6,by-10);c.lineTo(mx+6,by-10);c.closePath();c.fillStyle="#ff6b6b";c.fill();xaStroke(c,1.5);xt(txt,x+w-10,y+18,11,val>=zlo&&val<=zhi?"#1d8a5a":"#c1440e","right",1)}
  else xt("press Grow to see",x+w-10,y+18,10,"#8a90a3","right");xt(`green = what seedlings like`,x+w/2,y+57,9.5,"#5a6278","center")}
function drawSFor(){const c=g,T=performance.now()/1000,r=SF.res,show=SF.run||r,cfg=show?r:{shade:SF.shade,cups:SF.cups,soil:SF.soil};
  xfForest(c,640,400,250,{sun:[560,64],t:T});xfTree(c,40,250,.55,{t:T});xfTree(c,610,250,.5,{t:T,kind:"fig"});
  /* sun rays */const sh=cfg.shade;c.save();c.globalAlpha=.18*(1-sh/3.4);c.fillStyle="#fff7c2";for(let k=0;k<5;k++){c.beginPath();c.moveTo(560,64);c.lineTo(160+k*90,300);c.lineTo(200+k*90,300);c.closePath();c.fill()}c.restore();
  /* nursery frame + shade cloth */[[36,300],[604,300]].forEach(([x,y])=>xaRR(c,x-5,118,10,y-118,3,"#8a6a48",2.5));xaRR(c,26,112,588,10,4,"#8a6a48",2.5);
  for(let k=0;k<sh;k++){c.save();c.globalAlpha=.55;c.fillStyle=["#2e8a4a","#1f6b3a","#17502c"][k];c.beginPath();c.moveTo(40,122+k*9);c.quadraticCurveTo(320,144+k*9,600,122+k*9);c.lineTo(600,131+k*9);c.quadraticCurveTo(320,153+k*9,40,131+k*9);c.closePath();c.fill();c.restore();c.save();c.beginPath();c.moveTo(40,122+k*9);c.quadraticCurveTo(320,144+k*9,600,122+k*9);c.lineTo(600,131+k*9);c.quadraticCurveTo(320,153+k*9,40,131+k*9);c.closePath();c.clip();c.strokeStyle="rgba(255,255,255,.25)";c.lineWidth=1;for(let x=40;x<600;x+=8){c.beginPath();c.moveTo(x,110);c.lineTo(x+6,170);c.stroke()}c.restore();
    c.strokeStyle="rgba(20,60,30,.7)";c.lineWidth=1.2;c.beginPath();c.moveTo(40,124+k*6);c.quadraticCurveTo(320,146+k*6,600,124+k*6);c.stroke()}
  if(sh>0){c.save();c.beginPath();c.moveTo(40,124);c.quadraticCurveTo(320,146,600,124);c.lineTo(600,300);c.lineTo(40,300);c.closePath();c.clip();c.fillStyle=`rgba(10,40,20,${sh*.09})`;c.fillRect(40,124,560,180);c.restore()}
  xaRR(c,452,86,150,22,7,"#fffdf5",2);xt(`Shade cloth: ${sh} layer${sh===1?"":"s"}`,527,101,11,XINK,"center",1);c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(527,108);c.lineTo(527,113);c.stroke();
  /* bench */xaRR(c,30,296,580,14,4,"#b5895a",2.5);[60,320,580].forEach(x=>xaRR(c,x-5,310,10,14,2,"#8a6a48",2));
  /* pots */const gap=Math.min(62,540/SFN),x0=320-gap*(SFN-1)/2,soil=SFSOIL[cfg.soil];const day=SF.run?SF.day:r?14:0,h=day/14;
  for(let i=0;i<SFN;i++){let hl=1,why="";if(r&&(SF.run||r)){if(i>=r.healthy){const o=r.off[0];hl=Math.max(.15,1-(.85*Math.min(1,day/9)));why=o?o.why:""}}
    const hh=r&&i>=r.healthy&&why!=="dark"?h*.7:h;xfSeedling(c,x0+i*gap,296,1.6,day>0?Math.max(.08,hh):0,day>0?hl:1,{pot:1,soil:soil.col,why:day>0&&r&&i>=r.healthy?why:""});
    if(day===0){c.fillStyle="#5a9a3a";c.beginPath();c.ellipse(x0+i*gap,264,3,2,0,0,7);c.fill()}}
  /* watering can on the bench end */c.save();c.translate(16,304);c.scale(.75,.75);xaRR(c,-14,-4,26,22,5,"#4cc9f0",2);c.strokeStyle=XA_INK;c.lineWidth=2.5;c.beginPath();c.moveTo(12,2);c.lineTo(24,-10);c.stroke();c.beginPath();c.arc(-1,-6,8,Math.PI,0);c.stroke();c.restore();
  if(SF.run&&Math.floor(SF.day*2)%2===0){c.fillStyle="rgba(76,201,240,.8)";for(let i=0;i<SFN;i++){c.beginPath();c.arc(x0+i*gap+Math.sin(T*9+i)*3,250+((T*120+i*13)%22),2,0,7);c.fill()}}
  /* bottom panel: day + gauges */xaRR(c,8,326,96,64,10,"#fffdf5",2.5);xt("Day",56,350,12,XINK,"center",1);xt(`${Math.floor(day)} of 14`,56,374,17,"#2e9e5b","center",1);
  const on=!!r;sfGauge(c,112,326,170,"Light at the seedlings",r?r.light:0,0,100,25,65,r?r.light+"%":"",on&&(day>=3||!SF.run));
  sfGauge(c,290,326,170,"Soil wetness",r?r.wet:0,0,10,3,5,r?String(r.wet):"",on&&(day>=6||!SF.run));
  xaRR(c,468,326,164,64,10,"#fffdf5",2.5);xt("Plant food in the soil",478,344,11.5,XINK,"left",1);if(on&&(day>=9||!SF.run)){[0,1,2].forEach(k=>{const full=r.fS>=[.35,.65,.95][k];c.beginPath();c.arc(500+k*28,366,9,0,7);c.fillStyle=full?"#3fbf5a":"#eef2f8";c.fill();xaStroke(c,1.6)});xt(r.fS>=.95?"lots":r.fS>=.65?"some":"a little",622,370,11,r.fS>=.95?"#1d8a5a":"#c1440e","right",1)}else xt("press Grow to see",622,370,10,"#8a90a3","right");
  const msg=SF.run?`Growing... day ${Math.floor(SF.day)}`:SF.tip||`Pick the shade, the water and the soil, then press Grow for 2 weeks! The green parts of the meters show what rainforest seedlings like.`;
  xbubble(msg,10,8,620,SF.run?"#fff8d6":SF.tip?(SF.ok?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Pots: ${SFN}`,`Shade: ${SF.shade} layer${SF.shade===1?"":"s"}`,`Water: ${SF.cups} cup${SF.cups>1?"s":""} a day`,`Soil: ${SFSOIL[SF.soil].n}`,`Best: ${SF.best} of ${SFN} strong`])}
XD.sfor=()=>{drawSFor();xstars(LV[cur])};
XL.push(xfM({id:"rain-3",sn:3,k:"sfor",n:"Grow the seedlings",
 say:()=>`Fizz here! Your study plot has ${SFAREA} squares, so we have room for ${SFN} baby rainforest trees. Let's grow them in our nursery first. Pick the shade, the water and the soil, then press Grow!`,
 hint:()=>"On the forest floor, the big trees make shade, it rains a lot, and the ground is covered in old leaves. Try 1 or 2 layers of shade, leaf mulch, and enough cups to put the wetness needle in the green.",
 fact:"Only about 1 in 50 rays of sunlight reaches the rainforest floor! Baby trees there grow in the <b>shade</b>, in damp soil full of <b>rotting leaves</b>. Plants need light, water, air and food from the soil, but each kind of plant likes a different mix.",
 bonusName:"every seedling strong",
 init(){Object.assign(SF,{shade:0,cups:2,soil:0,run:false,day:0,res:null,tip:"",tries:0,ok:false,best:0,perfect:false})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Shade cloth over the seedlings</p><div class="row" style="margin-bottom:12px">${[0,1,2,3].map(k=>`<button class="btn" id="sfS${k}">${k===0?"None":k+(k>1?" layers":" layer")}</button>`).join("")}</div>
  <label class="sl"><span>Water <output id="o-sfc"></output></span><input type="range" id="sfc" min="1" max="6" step="1" value="${SF.cups}"></label>
  <p style="margin:0 0 6px;font-weight:800">Soil in the pots</p><div class="row" style="margin-bottom:12px">${SFSOIL.map((s,k)=>`<button class="btn" id="sfO${k}">${s.n}</button>`).join("")}</div>
  <div class="row"><button class="btn go" id="sfGo">Grow for 2 weeks</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const ch=()=>{if(SF.run)return;SF.res=null;SF.tip="";sfUI();tick()};[0,1,2,3].forEach(k=>$("sfS"+k).onclick=()=>{if(SF.run)return;SF.shade=k;snd("click");ch()});
   SFSOIL.forEach((s,k)=>$("sfO"+k).onclick=()=>{if(SF.run)return;SF.soil=k;snd("click");ch()});$("sfc").oninput=()=>{if(SF.run){$("sfc").value=SF.cups;return}SF.cups=+$("sfc").value;ch()};$("sfGo").onclick=sfGo;sfUI()},
 step(dt){if(!SF.run)return true;SF.day=Math.min(14,SF.day+dt*14/4.2);if(SF.day>=14)sfEnd();return true},
 checks:()=>[{t:`Grow at least ${Math.ceil(SFN/2)} strong seedlings out of ${SFN}`,ok:SF.ok}],
 bonus:()=>({t:`Bonus star: grow all ${SFN} strong`,ok:SF.perfect}),
 result:()=>({grown:SF.best,pots:SFN}),
 report:r=>`${r.grown} of ${r.pots} seedlings grew strong and green. Into the study plot they go!`}));

/* Space stage 2: Catch the loose bolts (Fizz). Move the magnet crane, pick its power, press Magnet on. Steel comes, aluminium and plastic don't. Keep the nav sensor out of reach. */
const SOREACH=[0,55,85,115],SOS={x:330,y:178},SOSR=18,SOMAG=["bolt","nut","wrench"];
const SOI0=[["bolt",90,190],["bolt",130,168],["bolt",152,226],["bolt",104,242],["bolt",256,150],["bolt",300,282],["bolt",346,302],["bolt",382,268],["bolt",470,150],["bolt",562,186],["bolt",500,292],["bolt",592,302],
  ["nut",176,306],["wrench",526,236],["nut",232,96],["can",204,286],["cup",448,236],["pencil",420,328],["sock",424,138],["can",600,110],["cup",40,120]];
const SO={mx:200,my:230,pw:1,run:false,a:0,res:null,tip:"",pulls:0,yanks:0,items:[],ok:false};
const soBolts=()=>SO.items.filter(i=>i.k==="bolt"&&i.got).length,soTotal=()=>SO.items.filter(i=>i.k==="bolt").length;
function soMagOn(){if(SO.run||SO.ok)return;XS.tries++;SO.pulls++;const R=SOREACH[SO.pw],d=(x,y)=>Math.hypot(x-SO.mx,y-SO.my);
  const pull=SO.items.filter(i=>!i.got&&SOMAG.includes(i.k)&&d(i.x,i.y)<=R),shake=SO.items.filter(i=>!i.got&&!SOMAG.includes(i.k)&&d(i.x,i.y)<=R+6),yank=d(SOS.x,SOS.y)<=R+SOSR,pip=d(SOP.x,SOP.y)<=R+16;
  SO.res={pull,shake,yank,pip,R,mx:SO.mx,my:SO.my};SO.run=true;SO.a=0;SO.tip="";snd("click");soUI();tick()}
const SOP={x:600,y:250};
function soEnd(){SO.run=false;const r=SO.res,nb=r.pull.filter(i=>i.k==="bolt").length,ns=r.pull.length-nb;
  if(r.yank){SO.yanks++;snd("buzz");SO.tip=`Clunk! The magnet yanked the nav sensor off the wall, so Fizz switched it off and everything floated away again. The red ring is the magnet's reach: keep the sensor outside it. `+(SO.pw>1?"Try less power, or move the magnet away from the sensor.":"Move the magnet farther from the sensor.");return soUI()}
  r.pull.forEach(i=>i.got=true);const left=soTotal()-soBolts();
  if(!r.pull.length&&!r.shake.length){snd("buzz");SO.tip="Nothing was close enough. Move the magnet so its red ring goes around some bolts"+(SO.pw<3?", or turn up the power to reach farther.":".")}
  else if(!r.pull.length){snd("buzz");SO.tip=`The magnet reached ${r.shake.map(i=>SOName[i.k]).filter((v,j,a)=>a.indexOf(v)===j).join(" and ")}, but they didn't move. They aren't made of iron or steel, so magnets don't pull them.`}
  else{snd("ok");SO.tip=(left?(nb?`Got ${nb} bolt${nb!==1?"s":""}${ns?` and ${ns} other steel part${ns>1?"s":""}`:""}! `:`The magnet grabbed a steel ${r.pull[0].k}, but no bolts. `)+`${left} bolt${left>1?"s are":" is"} still floating. `:`All ${soTotal()} bolts are safe in the bin! The hangar is safe again, and the bolts are ready for the new solar panel.`)+(r.shake.length&&left?`The ${SOName[r.shake[0].k]} stayed put: it isn't magnetic.`:"")}
  if(!left)SO.ok=true;soUI()}
const SOName={can:"aluminium can",cup:"plastic cup",pencil:"wooden pencil",sock:"cotton sock",bolt:"steel bolt",nut:"steel nut",wrench:"steel wrench"};
function soUI(){const b=$("soOn");if(!b)return;const off=SO.run||SO.ok;b.disabled=off;[1,2,3].forEach(n=>{const e=$("soP"+n);e.style.background=SO.pw===n?"#ffc93c":"";e.disabled=off});["soL","soR","soU","soD"].forEach(id=>$(id).disabled=off)}
function soMove(dx,dy){if(SO.run||SO.ok)return;SO.mx=Math.max(30,Math.min(610,SO.mx+dx));SO.my=Math.max(110,Math.min(340,SO.my+dy));SO.tip="";snd("click");tick()}
/* ---- drawing ---- */
function soMagnet(c,x,y,on,T){c.save();c.translate(x,y);if(on){xaGlow(c,0,4,46,"rgba(255,90,90,.35)")}
  c.beginPath();c.moveTo(-18,-14);c.lineTo(18,-14);c.lineTo(18,10);c.lineTo(9,10);c.lineTo(9,-3);c.arc(0,-3,9,0,Math.PI,true);c.lineTo(-9,10);c.lineTo(-18,10);c.closePath();xaFillShade(c,"#ff5a4f",-18,18,-14,10);xaStroke(c,2.2);
  /* rounded top of the U */c.beginPath();c.arc(0,-14,18,Math.PI,0);c.lineTo(9,-14);c.arc(0,-14,9,0,Math.PI,true);c.closePath();c.fillStyle="#ff5a4f";c.fill();xaStroke(c,2.2);
  xaRR(c,-18,10,9,7,1.5,"#dfe4ee",2);xaRR(c,9,10,9,7,1.5,"#dfe4ee",2);xt("N",-13.5,9,8,"#fff","center",1);xt("S",13.5,9,8,"#fff","center",1);
  if(on){c.strokeStyle=`rgba(255,120,120,${.5+.3*Math.sin(T*12)})`;c.lineWidth=2;for(let k=1;k<=3;k++){c.beginPath();c.ellipse(0,18,10+k*7,4+k*5,0,0,Math.PI);c.stroke()}}c.restore()}
function drawSOrb(){const c=g,T=performance.now()/1000,r=SO.res,a=SO.a;
  xoHangar(c,640,400,{t:T,wx:470,wy:214,wr:104});
  /* ceiling rail */xaRR(c,10,60,620,12,5,"#8d96ab",2.5);for(let x=30;x<630;x+=40){c.beginPath();c.arc(x,66,2,0,7);c.fillStyle="#5a6278";c.fill()}
  /* bolt bin (bottom left corner) */xaRR(c,12,346,118,44,8,"#5a6278",2.5);xaRR(c,18,352,106,32,6,"#3a3f55",1.5);for(let k=0;k<Math.min(12,soBolts());k++)xoItem(c,"bolt",28+k*8.2,370,.75,.4+k*.3);xt(`Bolts: ${soBolts()} of ${soTotal()}`,71,343,11.5,XINK,"center",1);
  /* nav sensor on its wall mount, with a sign plate above it */const sy=SOS.y;let snx=SOS.x,sny=sy;if(SO.run&&r.yank){const k=xoCl((a-.2)/.35)*(a<.75?1:Math.max(0,1-(a-.75)/.25));snx=xoLerp(SOS.x,r.mx,k);sny=xoLerp(sy,r.my+26,k)}
  xaRR(c,SOS.x-24,sy-22,48,44,8,"#b9c1d3",2);c.setLineDash([5,4]);c.strokeStyle="#ff4d3d";c.lineWidth=2.5;c.beginPath();c.arc(SOS.x,sy,SOSR+12,0,7);c.stroke();c.setLineDash([]);
  xoPlate(c,SOS.x-72,sy-66,144,24,"Nav sensor: no magnets!",11.5,"#ffe8e0","#c1440e");xoItem(c,"sensor",snx,sny,1,0);
  /* Pip floating by the window */const pk=SO.run&&r.pip&&a<.7?Math.sin(a*40)*3:0;xoPip(c,SOP.x+pk,SOP.y,1.15,{t:T,wave:SO.ok});
  /* items */const mx=SO.run?r.mx:SO.mx,my=SO.run?r.my:SO.my;
  SO.items.forEach((it,j)=>{if(it.got&&!(SO.run&&r.pull.includes(it)))return;let x=it.x+Math.sin(T*.8+j)*3,y=it.y+Math.cos(T*.7+j*1.3)*3,rot=it.r+Math.sin(T*.5+j)*.2;
    if(SO.run&&r.pull.includes(it)){const k=r.yank?xoCl((a-.2)/.35)*(a<.75?1:Math.max(0,1-(a-.75)/.25)):xoEase(xoCl((a-.2)/.35));const ang=j*2.4,tx=mx+Math.cos(ang)*14,ty=my+28+Math.abs(Math.sin(ang))*8;
      if(!r.yank&&a>.75){const u=xoEase(xoCl((a-.75)/.25));x=xoLerp(tx,40+(j%12)*7,u);y=xoLerp(ty,360,u)}else{x=xoLerp(x,tx,k);y=xoLerp(y,ty,k)}}
    else if(SO.run&&r.shake.includes(it)&&a>.2&&a<.7)x+=Math.sin(a*60+j)*2.5;
    xoItem(c,it.k,x,y,1.35,rot)});
  /* magnet crane */const on=SO.run&&a>.15&&a<(r.yank?.75:.8);c.strokeStyle=XA_INK;c.lineWidth=3;c.beginPath();c.moveTo(mx,72);c.lineTo(mx,my-30);c.stroke();xaRR(c,mx-14,56,28,20,5,"#ffc93c",2.2);
  /* reach ring: the visible target zone */c.setLineDash([8,6]);c.strokeStyle=on?"#ff2d55":"rgba(255,60,60,.9)";c.lineWidth=3;c.beginPath();c.arc(mx,my,SO.run?r.R:SOREACH[SO.pw],0,7);c.stroke();c.setLineDash([]);
  c.fillStyle=on?"rgba(255,90,90,.14)":"rgba(255,90,90,.06)";c.beginPath();c.arc(mx,my,SO.run?r.R:SOREACH[SO.pw],0,7);c.fill();
  soMagnet(c,mx,my,on,T);
  /* power plate (bottom right corner) */xaRR(c,526,352,104,38,9,"#fffdf5",2);xt("Power",548,375,11,XINK,"center",1);for(let k=1;k<=3;k++){c.beginPath();c.roundRect(566+k*16,362-k*3,11,18+k*3,3);c.fillStyle=k<=SO.pw?"#ff5a4f":"#e3e7ef";c.fill();xaStroke(c,1.5)}
  const msg=SO.run?(a<.2?"Magnet on!":r.yank?"Uh oh, the sensor...":"Here they come!"):SO.tip||`The crash knocked bolts loose, and now they're floating around the hangar! Tap where the magnet should go, pick its power, then press Magnet on.`;
  xbubble(msg,10,8,620,SO.run?"#fff8d6":SO.tip?(SO.ok||/^Got /.test(SO.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Bolts caught: ${soBolts()} of ${soTotal()}`,`Power ${SO.pw}: reach ${SOREACH[SO.pw]} cm`,`Switch-ons: ${SO.pulls}`,`Sensor yanks: ${SO.yanks}`])}
function soTap(e){if(SO.run||SO.ok)return;const[x,y]=xoTap(e);if(y<90)return;SO.mx=Math.max(30,Math.min(610,x));SO.my=Math.max(110,Math.min(340,y-4));SO.tip="";snd("click");tick()}
XD.sorb=()=>{drawSOrb();xstars(LV[cur])};
XL.push(xoM({id:"space-2",sn:2,k:"sorb",n:"Catch the loose bolts",
 say:()=>"Fizz here! The spin has stopped, but the crash knocked a dozen bolts loose. In space nothing falls down, so they're floating around the hangar! Let's catch them with the magnet crane before they bonk a window.",
 hint:()=>{const left=SO.items.filter(i=>i.k==="bolt"&&!i.got);const near=left.find(i=>Math.hypot(i.x-SOS.x,i.y-SOS.y)<90);if(near)return"That bolt near the nav sensor needs a small reach: use power 1 and put the magnet right on top of the bolt. The red ring must not touch the sensor's dashed ring.";return"Put the magnet in the middle of a group of bolts, then pick the smallest power whose red ring goes around all of them. The spread-out group on the right needs power 3."},
 fact:"Magnets only pull things made of <b>iron</b>, <b>steel</b> (which is mostly iron), <b>nickel</b> and <b>cobalt</b>. Aluminium cans, plastic and wood aren't pulled at all. A stronger magnet reaches farther, and its pull gets weaker the farther away something is.",
 bonusName:"4 switch-ons or fewer",
 init(){Object.assign(SO,{mx:200,my:230,pw:1,run:false,a:0,res:null,tip:"",pulls:0,yanks:0,ok:false,items:SOI0.map(([k,x,y],j)=>({k,x,y,r:(j*1.7)%6.28,got:false}))})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Move the magnet (or tap the picture)</p><div class="row" style="margin-bottom:12px"><button class="btn" id="soL" aria-label="Move left">◀</button><button class="btn" id="soU" aria-label="Move up">▲</button><button class="btn" id="soD" aria-label="Move down">▼</button><button class="btn" id="soR" aria-label="Move right">▶</button></div>
  <p style="margin:0 0 6px;font-weight:800">Magnet power</p><div class="row" style="margin-bottom:12px"><button class="btn" id="soP1">1 (small reach)</button><button class="btn" id="soP2">2</button><button class="btn" id="soP3">3 (big reach)</button></div>
  <div class="row"><button class="btn go" id="soOn">Magnet on!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("soL").onclick=()=>soMove(-12,0);$("soR").onclick=()=>soMove(12,0);$("soU").onclick=()=>soMove(0,-12);$("soD").onclick=()=>soMove(0,12);
   [1,2,3].forEach(n=>$("soP"+n).onclick=()=>{if(SO.run||SO.ok)return;SO.pw=n;SO.tip="";snd("click");soUI();tick()});$("soOn").onclick=soMagOn;cv.onclick=e=>{if(LV[cur].k==="sorb")soTap(e)};soUI()},
 step(dt){if(SO.run){SO.a=Math.min(1,SO.a+dt/2.4);if(SO.a>=1)soEnd()}return true},
 checks:()=>[{t:"Catch 6 of the loose bolts",ok:soBolts()>=6},{t:`Catch all ${soTotal()} loose bolts`,ok:SO.ok}],
 bonus:()=>({t:"Bonus star: catch every bolt in 4 switch-ons or fewer",ok:SO.ok&&SO.pulls<=4}),
 result:()=>({bolts:soBolts(),pulls:SO.pulls,spares:SO.items.filter(i=>i.k!=="bolt"&&i.got).length,yanks:SO.yanks}),
 report:r=>`All ${r.bolts} bolts caught in ${r.pulls} switch-on${r.pulls>1?"s":""}${r.spares?`, plus ${r.spares} spare steel part${r.spares>1?"s":""}`:""}. They're ready to hold the new solar panel on.`}));

/* Deep Sea stage 2: Sink, hover, rise (Fizz). Flood ballast tanks (1 tonne of water each). Down push = Puffer + water. Up push = 12 tonnes.
   Round 1 sink slowly (down 1-2 t more), round 2 hover (equal), round 3 rise slowly (up 1-2 t more). */
const DBR=[{n:"Leave the surface",need:"sink slowly",go:"Dive!"},{n:"Hover by the glowing reef",need:"hover: stay at the same depth",go:"Let go"},{n:"Rise over the rocky ridge",need:"rise slowly",go:"Rise!"}];
const DBUP=12,DBN=6;
const DB={ri:0,base:9,tanks:[],run:false,a:0,res:null,tip:"",fails:0,runs:0,done:[],ok:false};
const dbFull=()=>DB.tanks.filter(Boolean).length,dbDown=n=>DB.base+(n==null?dbFull():n);
function dbJudge(ri,d){if(ri===0)return d<=0?"float":d>=3?"fast":"";if(ri===1)return d>0?"heavy":d<0?"light":"";return d>=0?"stuck":d<=-3?"fast":""}
function dbRun(){if(DB.run||DB.ok)return;XS.tries++;DB.runs++;const n=dbFull(),W=dbDown(n),d=W-DBUP;DB.res={n,W,d,why:dbJudge(DB.ri,d)};DB.run=true;DB.a=0;DB.tip="";snd("click");dbUI();tick()}
function dbEnd(){DB.run=false;const r=DB.res,R=DBR[DB.ri];DB.good=!r.why;
  if(r.why){DB.fails++;snd("buzz");const m=`down push ${r.W} t, up push ${DBUP} t`;
    DB.tip={float:`The Puffer just bobbed at the surface (${m}). To sink, the down push has to be bigger than the up push. Flood more tanks to make it heavier.`,
      fast:DB.ri===0?`Thump! The Puffer sank too fast and hit the ledge hard (${m}). That's ${r.d} tonnes more down than up. For a slow sink, make it just 1 or 2 tonnes more. Empty a tank or two.`:`Whoosh! It shot right up to the surface (${m}). That's ${-r.d} tonnes more up than down. For a slow rise, make the up push just 1 or 2 tonnes bigger. Flood a tank or two.`,
      heavy:`It sank down into the dark (${m}). The down push is bigger, so it went down. To hover, make the two pushes exactly equal.`,
      light:`It floated up and away (${m}). The up push is bigger, so it went up. To hover, make the two pushes exactly equal.`,
      stuck:`It didn't rise, and bonked into the ridge (${m}). To go up, the up push has to be bigger than the down push. Empty some tanks: blowing the water out makes it lighter.`}[r.why]}
  else{snd("ok");DB.done.push({n:r.n,W:r.W});
    if(DB.ri===0){DB.ri=1;DB.tip=`A soft landing on the reef ledge! ${r.W} t down beat ${DBUP} t up by just ${r.d}, so it sank slowly. Next, hover by the glowing reef so Fizz can look.`}
    else if(DB.ri===1){DB.ri=2;DB.tip=`It's hovering! ${r.W} t down and ${DBUP} t up are balanced, so the Puffer stays put. Now rise over the ridge to reach the Glow Trench.`}
    else{DB.ok=true;DB.tip=`Up and over the ridge! The Puffer is at the edge of the Glow Trench. Balanced pushes hover, a bigger down push sinks, a bigger up push rises.`}}
  dbUI()}
function dbSet(n){if(DB.run||DB.ok)return;n=Math.max(0,Math.min(DBN,n));DB.tanks=Array.from({length:DBN},(_,k)=>k<n);DB.tip="";DB.res=null;snd("click");dbUI();tick()}
function dbUI(){const go=$("dbGo");if(!go)return;const off=DB.run||DB.ok,n=dbFull();go.disabled=off;go.textContent=DBR[DB.ri].go;$("dbAdd").disabled=off||n>=DBN;$("dbSub").disabled=off||n<=0;$("o-dbn").textContent=`${n} of ${DBN}`}
/* ---- drawing ---- */
const DBTK=(k)=>[22+(k%3)*64,186+Math.floor(k/3)*44];
function dbArrow(c,x,y,len,dir,col){const y2=y+dir*len;c.strokeStyle=XA_INK;c.lineWidth=11;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.lineTo(x,y2-dir*8);c.stroke();c.strokeStyle=col;c.lineWidth=6.5;c.stroke();
  c.beginPath();c.moveTo(x-12,y2-dir*12);c.lineTo(x+12,y2-dir*12);c.lineTo(x,y2+dir*4);c.closePath();c.fillStyle=col;c.fill();xaStroke(c,2.2)}
function drawDBal(){const c=g,T=performance.now()/1000,R=DBR[DB.ri],r=DB.res,a=DB.a,n=DB.run?r.n:dbFull(),W=dbDown(n),d=W-DBUP;
  const ri=DB.ri;let sx=440,sy=0;
  /* --- scene for this round --- */
  if(ri===0){xdSea(c,640,400,{t:T,top:0,bot:.55,surf:96});const ly=330;c.save();c.beginPath();c.moveTo(222,400);c.lineTo(222,ly+6);c.quadraticCurveTo(420,ly-8,640,ly+4);c.lineTo(640,400);c.closePath();c.fillStyle="#e9d29a";c.fill();xaStroke(c,3);c.restore();
    xdCoral(c,600,ly+2,.8,"fan","#ff8a6b");xdCoral(c,260,ly+6,.7,"branch","#ff7a8a");xdKelp(c,560,ly+4,70,T);xdShell(c,330,ly+12,1,"#ffb3c7");
    c.setLineDash([7,5]);c.strokeStyle="#22c3a6";c.lineWidth=3;c.strokeRect(384,ly-74,112,72);c.setLineDash([]);xdPlate(c,400,ly+14,80,20,"land here",10.5,"#d8fff1","#1d8a5a");
    sy=118;if(DB.run){const gy=ly-48;if(!r.why){sy=xdL(118,gy,xdE(xdC(a/.85)))}else if(r.why==="fast"){const u=xdC(a/.4);sy=u<1?xdL(118,gy,u*u):gy-Math.abs(Math.sin((a-.4)*14))*12*Math.max(0,1-(a-.4)*3)}else{sy=118+Math.sin(a*14)*3}}else if(DB.done.length>0)sy=ly-48;
    if(DB.run&&r.why==="fast"&&a>.38){const u=xdC((a-.38)/.5);c.fillStyle=`rgba(233,210,154,${.8*(1-u)})`;for(let k=0;k<7;k++){c.beginPath();c.arc(440+(k-3)*16*(1+u),ly-4-u*20-(k%2)*8,10+u*14,0,7);c.fill()}xdPlate(c,500,ly-60,70,22,"THUMP!",11,"#ffe8e0","#c1440e")}}
  else if(ri===1){xdSea(c,640,400,{t:T,top:.3,bot:.85});
    /* reef wall on the left with glowing corals */xdCliff(c,[[222,90],[300,110],[290,180],[316,240],[296,320],[318,400]],222,400,"#4a5f8c",3);
    xdCoral(c,292,184,.6,"branch","#ff7a8a");xdCoral(c,310,244,.6,"fan","#ff8a6b");xdCoral(c,296,324,.55,"tube","#c86bff",T);xdGlow(c,300,240,50,"rgba(255,160,200,.35)");
    xdFish(c,560-((T*30)%380),150,.8,{t:T,dir:-1,col:"#ffd166"});xdFish(c,600-((T*24+190)%380),330,.7,{t:T,dir:-1,col:"#4cc9f0"});
    c.fillStyle="rgba(34,195,166,.16)";c.fillRect(330,196,300,72);c.setLineDash([7,5]);c.strokeStyle="#22c3a6";c.lineWidth=3;c.strokeRect(330,196,300,72);c.setLineDash([]);xdPlate(c,550,174,76,20,"hover here",10.5,"#d8fff1","#1d8a5a");
    sy=232;if(DB.run&&r.why){const sp=Math.min(3,Math.abs(d)),dir=r.why==="heavy"?1:-1;sy=232+dir*xdE(xdC(a/.9))*(60+sp*40)}else if(DB.run){sy=232+Math.sin(a*10)*2}}
  else{xdSea(c,640,400,{t:T,top:.45,bot:.95});
    /* ridge on the right */xdCliff(c,[[640,170],[560,170],[520,200],[500,260],[478,330],[470,400]],640,400,"#3d4f7a",6);xdCoral(c,580,172,.5,"brain","#c86bff");xdKelp(c,612,172,40,T,"#2e9e5b");
    xdFloor(c,640,372,400,{dark:.8,seed:3,rocks:2});
    c.fillStyle="rgba(34,195,166,.16)";c.fillRect(316,110,144,56);c.setLineDash([7,5]);c.strokeStyle="#22c3a6";c.lineWidth=3;c.strokeRect(316,110,144,56);c.setLineDash([]);xdPlate(c,222,128,88,20,"rise to here",10.5,"#d8fff1","#1d8a5a");
    sx=395;sy=320;if(DB.run){if(!r.why){const u=xdC(a/.6);sy=xdL(320,138,xdE(u));if(a>.6){const v=xdE(xdC((a-.6)/.35));sx=xdL(395,560,v);sy=138-Math.sin(v*Math.PI)*8}}
      else if(r.why==="stuck"){const u=xdC(a/.5);sx=xdL(395,430,u);if(a>.5)sx=430-Math.abs(Math.sin((a-.5)*12))*6*(1-a);sy=320}
      else{const u=xdC(a/.6);sy=xdL(320,-60,u*u)}}
    if(DB.run&&r.why==="stuck"&&a>.45&&a<.95)xdPlate(c,452,262,64,22,"BONK!",11,"#ffe8e0","#c1440e")}
  /* the Puffer, with its two pushes */const bob=DB.run?0:Math.sin(T*1.6)*2;xdSub(c,sx,sy+bob,.72,{t:T,light:ri>0?.7:0,crew:["fizz","gizmo"],prop:DB.run?8:3});
  if(DB.run&&a>.05||!DB.run){const ux=sx-62,top=sy+bob-28,bot=sy+bob+28;dbArrow(c,ux,top,10+(DBUP-6)*9,-1,"#4cc9f0");dbArrow(c,ux,bot,10+(W-6)*9,1,"#ff9f1c");
    xdPlate(c,ux-64,top-30,52,20,`up ${DBUP} t`,10.5,"#e6f7ff");xdPlate(c,ux-64,bot+12,52,20,`down ${W} t`,10.5,"#fff3b0")}
  /* Fizz's tank panel on the left */xaRR(c,10,96,204,296,16,"rgba(255,253,245,.96)",2.5);xt(`Round ${ri+1} of 3`,20,118,12,XINK,"left",1);
  xaRR(c,18,126,188,22,7,"#eef2f8",1.5);xt(`Needs: ${R.need}`,26,141,10.5,XINK,"left",1);
  xt("Ballast tanks (tap to flood)",20,176,11,XINK,"left",1);
  for(let k=0;k<DBN;k++){const[x,y]=DBTK(k),full=k<n;xaRR(c,x,y,54,36,9,"#f4f6fb",2);c.save();c.beginPath();c.roundRect(x+3,y+3,48,30,7);c.clip();if(full){c.fillStyle="#3aa6d8";c.fillRect(x+3,y+8+Math.sin(T*3+k)*1.5,48,30);c.fillStyle="rgba(255,255,255,.35)";c.fillRect(x+3,y+8+Math.sin(T*3+k)*1.5,48,3)}else{c.fillStyle="#fffdf5";c.fillRect(x+3,y+3,48,30);xdBubbles(c,x+27,y+30,3,T+k,10,22)}c.restore();
}
  xt("blue = water, white = air",112,280,9.5,"#5a6278","center");
  /* the sums */xaRR(c,18,290,188,46,8,"#fff3b0",1.6);xt("Down push",26,306,11,XINK,"left",1);xt(`Puffer ${DB.base} t + water ${n} t`,26,326,10.5,XINK,"left");xt(`= ${W} t`,198,306,12,XINK,"right",1);
  xaRR(c,18,342,188,24,8,"#e6f7ff",1.6);xt("Up push (the water)",26,358,11,XINK,"left",1);xt(`${DBUP} t`,198,358,12,XINK,"right",1);
  xt("1 tank of water weighs 1 tonne",112,384,9.5,"#5a6278","center");
  const msg=DB.run?(a<.3?"Here we go...":r.why?"Hmm...":"Nice and gentle..."):DB.tip||(ri===0?"Fizz here! The Puffer is floating at the surface. Flood some ballast tanks with water to make it heavier, then press Dive!":R.need);
  xbubble(msg,10,8,620,xdBub(DB.run,DB.tip,DB.good));
  xchips([`Round ${ri+1}: ${R.n}`,`Tanks flooded: ${n} of ${DBN}`,`Down ${W} t, up ${DBUP} t`,`Wrong runs: ${DB.fails}`])}
function dbTap(e){if(DB.run||DB.ok)return;const[x,y]=xdTapAt(e);for(let k=0;k<DBN;k++){const[tx,ty]=DBTK(k);if(x>=tx&&x<=tx+54&&y>=ty&&y<=ty+36){const n=dbFull();dbSet(k<n?k:k+1);return}}}
XD.dbal=()=>{drawDBal();xstars(LV[cur])};
XL.push(xdM({id:"deep-2",sn:2,k:"dbal",n:"Sink, hover, rise",
 say:()=>`Fizz here! To dive, the Puffer floods its ballast tanks with water to get heavier. Blow the water out and it gets lighter. The water pushes up with ${DBUP} tonnes, and the Puffer weighs ${DB.base} tonnes with empty tanks.`,
 hint:()=>{const k=DBUP-DB.base;return DB.ri===0?`Down has to be 1 or 2 tonnes more than up. ${DBUP} + 1 = ${DBUP+1}, so flood ${k+1} tanks (${DB.base} + ${k+1} = ${DBUP+1}).`:DB.ri===1?`Make down exactly ${DBUP} t: ${DB.base} + ${k} = ${DBUP}, so flood ${k} tank${k===1?"":"s"}.`:`Up has to be 1 or 2 tonnes more than down. Flood ${Math.max(0,k-1)} tank${k-1===1?"":"s"}: ${DB.base} + ${Math.max(0,k-1)} = ${DB.base+Math.max(0,k-1)} t.`},
 fact:"Every sub, fish and boat has two pushes on it: its <b>weight</b> pulls it down, and the water pushes it up. If the pushes are <b>balanced</b>, it hovers. If one is bigger, it moves that way. Many fish have a little bag of gas inside, called a <b>swim bladder</b>, that works just like the Puffer's ballast tanks!",
 bonusName:"no wrong runs",
 init(){const w=xn(XC0.w,3,4,3);Object.assign(DB,{ri:0,base:6+w,tanks:Array(DBN).fill(false),run:false,a:0,res:null,tip:"",fails:0,runs:0,done:[],ok:false})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Tanks flooded: <output id="o-dbn"></output></p><div class="row" style="margin-bottom:12px;flex-wrap:wrap"><button class="btn" id="dbSub">− Blow one out</button><button class="btn" id="dbAdd">+ Flood a tank</button></div>
  <div class="row"><button class="btn go" id="dbGo">Dive!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("dbAdd").onclick=()=>dbSet(dbFull()+1);$("dbSub").onclick=()=>dbSet(dbFull()-1);$("dbGo").onclick=dbRun;cv.onclick=e=>{if(LV[cur].k==="dbal")dbTap(e)};
   cv.onmousemove=e=>{if(LV[cur].k!=="dbal")return;const[x,y]=xdTapAt(e);cv.style.cursor=!DB.run&&!DB.ok&&x>=22&&x<=204&&y>=190&&y<=272?"pointer":""};dbUI()},
 step(dt){if(DB.run){DB.a=Math.min(1,DB.a+dt/3.8);if(DB.a>=1)dbEnd()}return true},
 checks:()=>DBR.map((R,k)=>({t:R.n,ok:DB.done.length>k})),
 bonus:()=>({t:"Bonus star: all three rounds with no wrong runs",ok:DB.ok&&DB.fails===0}),
 result:()=>({fails:DB.fails,base:DB.base,hover:DB.done[1]?DB.done[1].n:DBUP-DB.base}),
 report:r=>`The Puffer sank, hovered and rose by balancing its weight against the water's push. ${r.fails?`It took ${r.fails} wrong run${r.fails>1?"s":""} to get the hang of it.`:"Every run was spot on!"}`}));
xGo();
