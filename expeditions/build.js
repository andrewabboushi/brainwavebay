/* Build Yard (Gizmo): its stages in the six Expeditions. Loaded by build/index.html only when Mission Control opens a stage. */
const xMini=h=>{$("miniGiz").innerHTML=giz(h)};
/* Mars stage 2: Launch (Gizmo) */
const XKG=xn(XC0.kg,15,22,18);
const XR={pump:4,water:70,h:null,ph:1,ok:false,okTries:null,tip:"",best:null,run:false};
const xrMul=()=>1-(XKG-16)*.03;
const xrH=()=>{const w=XR.water/100;return Math.round(XR.pump*6*(w<=0?.12:Math.exp(-(((w-.35)/.2)**2)))*xrMul())};
const XZ=[40,48];
function xrLaunch(){if(XR.run)return;XS.tries++;XR.h=xrH();XR.ph=0;XR.run=true;XR.tip="";snd("whoosh");$("xrGo").disabled=true;tick()}
function xrJudge(){const h=XR.h,w=XR.water;XR.run=false;$("xrGo").disabled=false;
  if(h>=XZ[0]&&h<=XZ[1]){if(!XR.ok){XR.ok=true;XR.okTries=XS.tries}XR.best=h;XR.tip=`${h} km. You're in orbit!`;snd("ok")}
  else if(h<XZ[0]){XR.tip=`${h} km. Not high enough.`+(Math.abs(w-35)>15?" Tip: the fuel tank works best about one third full.":" Tip: add more pumps.");snd("buzz")}
  else{XR.tip=`${h} km. Too high! You'd fly right past orbit. Tip: use fewer pumps.`;snd("buzz")}}
function drawXLaunch(){const c=g,T=performance.now()/1000,Y=km=>360-km*5;
  const sk=c.createLinearGradient(0,0,0,400);sk.addColorStop(0,"#070b24");sk.addColorStop(.3,"#1b2a5c");sk.addColorStop(.62,"#3d74c4");sk.addColorStop(.85,"#86c8f5");sk.addColorStop(1,"#d8f0ff");c.fillStyle=sk;c.fillRect(0,0,640,400);
  c.save();c.beginPath();c.rect(0,0,640,190);c.clip();xaStars(c,640,190,60,T,9);c.restore();
  /* edge of space glow */
  const eg=c.createLinearGradient(0,Y(52),0,Y(30));eg.addColorStop(0,"rgba(120,190,255,0)");eg.addColorStop(1,"rgba(120,190,255,.18)");c.fillStyle=eg;c.fillRect(0,Y(52),640,Y(30)-Y(52));
  /* orbit zone */
  c.fillStyle="rgba(34,195,166,.26)";c.fillRect(0,Y(XZ[1]),540,Y(XZ[0])-Y(XZ[1]));c.strokeStyle="#5ff0cf";c.lineWidth=2;c.setLineDash([8,6]);c.beginPath();c.moveTo(0,Y(XZ[1]));c.lineTo(540,Y(XZ[1]));c.moveTo(0,Y(XZ[0]));c.lineTo(540,Y(XZ[0]));c.stroke();c.setLineDash([]);
  xt("ORBIT ZONE: 40 to 48 km",14,Y(XZ[1])+25,15,"#b8fff0");
  /* satellite in orbit for flavour */
  c.save();c.translate(476,Y(50.5));c.rotate(-.2);xaRR(c,-6,-5,12,10,2,"#cfd6e4",1.5);xaRR(c,-22,-3,14,6,1,"#2b3a73",1.2);xaRR(c,8,-3,14,6,1,"#2b3a73",1.2);c.restore();
  /* clouds */
  [[60,Y(9),.7],[430,Y(12),.6],[200,Y(6),.5],[520,Y(5),.55]].forEach(([x,y,s])=>xaCloud(c,x,y,s,.85));
  /* altitude ruler */
  xaRR(c,556,Y(62),10,Y(0)-Y(62),4,"rgba(255,255,255,.25)",0);for(let k=0;k<=60;k+=5){const big=k%10===0;c.fillStyle="rgba(255,255,255,.75)";c.fillRect(big?548:554,Y(k)-1,big?26:14,2);if(big&&k)xt(k+" km",580,Y(k)+5,13,k>25?"#fff":XINK)}
  /* ground */
  c.fillStyle="#a2d98d";c.beginPath();c.moveTo(0,366);for(let x=0;x<=640;x+=10)c.lineTo(x,362-Math.max(0,Math.sin(x/70+1))*16);c.lineTo(640,400);c.lineTo(0,400);c.fill();
  c.fillStyle="#7fc76a";c.fillRect(0,366,640,34);c.fillStyle=XINK;c.fillRect(0,364,640,2);xaTree(c,40,370,.8);xaTree(c,500,370,.7);xaTree(c,612,370,.9);
  c.beginPath();c.moveTo(214,372);c.lineTo(222,358);c.lineTo(370,358);c.lineTo(378,372);c.closePath();xaFillShade(c,"#c9cfdb",214,378,358,372);xaStroke(c,2.5);
  /* tower */
  c.strokeStyle=XINK;c.lineWidth=3;c.beginPath();c.moveTo(236,358);c.lineTo(236,250);c.moveTo(254,358);c.lineTo(254,250);c.stroke();for(let y=358,k=0;y>252;y-=16,k++){c.strokeStyle=k%2?"#e2552b":"#f4f6fb";c.lineWidth=3;c.beginPath();c.moveTo(236,y);c.lineTo(254,y-14);c.stroke()}
  xaRR(c,232,244,26,6,2,"#5a6278",2);
  /* rocket */
  const h=XR.h==null?0:XR.h*(1-Math.pow(1-Math.min(1,XR.ph),2)),by=Y(h)-2+49*Math.min(1,h/10),fly=XR.run&&XR.ph<1;
  if(XR.run&&XR.ph<.35)xaSmoke(c,296,362,XR.ph/.35,T);
  xaRocket(c,296,by,.6,{t:T,flame:fly?44:0});
  /* crate tag rides along */
  xaRR(c,322,by-70,82,22,8,"#fff8d6",2);xaCrate(c,336,by-52,.22,{label:false});xt(`${XKG} kg`,374,by-54,13,XINK,"center");
  /* height marker after a launch */
  if(XR.h!=null&&!XR.run){const yy=Y(XR.h),inZ=XR.h>=XZ[0]&&XR.h<=XZ[1];c.strokeStyle=inZ?"#5ff0cf":"#ffc93c";c.lineWidth=2;c.setLineDash([4,5]);c.beginPath();c.moveTo(330,yy);c.lineTo(546,yy);c.stroke();c.setLineDash([]);xaRR(c,470,yy-13,72,26,9,inZ?"#d8fff1":"#ffe8c7",2.5);xt(XR.h+" km",506,yy+6,15,XINK,"center",1)}
  const msg=XR.run?"Launching...":XR.tip||"Set the fuel and pumps, then press Launch!";xbubble(msg,14,12,520,XR.ok&&!XR.run?"#d8fff1":XR.tip&&!XR.run?"#ffe8e0":"#fff8d6");
  xchips([`Crate: ${XKG} kg`,`Pumps: ${XR.pump}`,`Fuel tank: ${XR.water}%`,`Launches: ${XS.tries}`]);}
XD.xlaunch=()=>{drawXLaunch();xstars(LV[cur])};
const XL=[{id:"mars-2",sn:2,k:"xlaunch",n:"Launch into orbit",
 say:()=>`Gizmo here, launch engineer! Our rocket carries your ${XKG} kg crate. Reach the green orbit zone between 40 and 48 km. Set the fuel and pumps, then press Launch!`,
 hint:()=>"Fill the fuel tank about one third (35%). Then try 8 pumps, and change the pumps by one at a time.",
 fact:"Rockets fly by pushing stuff out of the back. A heavier load needs more push to reach the same height. To stay in <b>orbit</b>, a rocket has to reach the right height and speed, not just the highest.",
 bonusName:"orbit in 3 launches or fewer",
 init(){Object.assign(XR,{pump:4,water:70,h:null,ph:1,ok:false,okTries:null,tip:"",best:null,run:false})},
 ui:()=>`<label class="sl"><span>Fuel tank <output id="o-xw"></output></span><input type="range" id="xw" min="0" max="100" step="5" value="${XR.water}"></label><label class="sl"><span>Pumps <output id="o-xp"></output></span><input type="range" id="xp" min="1" max="10" step="1" value="${XR.pump}"></label><div class="row"><button class="btn red" id="xrGo">Launch!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const sv=()=>{$("o-xw").textContent=XR.water+"%";$("o-xp").textContent=XR.pump};sv();$("xw").oninput=()=>{XR.water=+$("xw").value;if(!XR.run){XR.h=null;XR.tip=""}sv();tick()};$("xp").oninput=()=>{XR.pump=+$("xp").value;if(!XR.run){XR.h=null;XR.tip=""}sv();tick()};$("xrGo").onclick=xrLaunch},
 step(dt){if(!XR.run)return false;XR.ph=Math.min(1,XR.ph+dt/1.8);if(XR.ph>=1)xrJudge();return true},
 checks:()=>[{t:"Reach the orbit zone (40 to 48 km)",ok:XR.ok}],
 bonus:()=>({t:"Bonus star: reach orbit in 3 launches or fewer",ok:XR.ok&&XR.okTries<=3}),
 result:()=>{const off=Math.abs(XR.best-44);return{h:XR.best,land:off<=1?0:off<=3?1:2}},
 report:r=>`Orbit reached at ${r.h} km! `+(r.land===0?"A perfect launch, so you'll land right next to the ice cave.":r.land===1?"A good launch, so you'll land close to the ice cave.":"You made it! You'll land a little way from the ice cave.")}];

/* Volcano stage 2: Build the bridge (Gizmo) */
const VBF=80,VBX0=70,VBX1=570,VBDY=226,VBROCK=[4,8];
const VBLOAD=[{n:"6 villagers",kg:300},{n:"Coco and the water cart",kg:350}];
const VB={t:2,p:0,tr:false,run:false,ph:0,stage:0,fail:false,tested:null,ok:false,best:null,tip:"",sag:0,back:false,tries:0,crack:0};
const vbCost=()=>VB.t*10+VB.p*15+(VB.tr?20:0);
const vbCap=()=>30*VB.t*VB.t*(VB.p+1)*(VB.tr?2:1);
const vbPx=m=>VBX0+(VBX1-VBX0)*m/12;
function vbSupports(){const s=[0];if(VB.p===1)s.push(6);if(VB.p===2)s.push(4,8);s.push(12);return s}
function vbGo(){if(VB.run)return;if(vbCost()>VBF){VB.tip=`That costs $${vbCost()}, but the village only has $${VBF}. Take something off.`;snd("buzz");tick();return}
  XS.tries++;VB.run=true;VB.ph=0;VB.stage=0;VB.fail=false;VB.back=false;VB.tip="";VB.crack=0;VB.cap=vbCap();snd("click");$("vbGo").disabled=true;tick()}
function vbEnd(){VB.run=false;$("vbGo").disabled=false;const cap=VB.cap,cost=vbCost();VB.tested={cap,cost};
  if(!VB.fail){VB.ok=true;if(!VB.best||cost<VB.best.cost)VB.best={cost,cap};VB.tip=cost<=40?`Everyone made it across, and the bridge cost only $${cost}! $${VBF-cost} is left for supplies.`:`Everyone made it across safely! The bridge cost $${cost}, so $${VBF-cost} is left for supplies.`+(cost>40?" Can you build a strong bridge for $40 or less?":"");snd("ok")}
  else{const L=VBLOAD[VB.stage];VB.tip=`CREAK! ${L.n} weigh${VB.stage?"":""} ${L.kg} kg, but this bridge only holds about ${cap} kg, so they went back. `+(VB.t<3?"Try a thicker beam":"Try a thicker beam, a pillar on the rocks or a triangle frame")+".";snd("buzz")}}
function vbDeck(x){/* deck y at screen x, with sag */const s=vbSupports().map(vbPx);let y=VBDY;for(let k=0;k<s.length-1;k++){if(x>=s[k]&&x<=s[k+1]){const u=(x-s[k])/(s[k+1]-s[k]);y+=Math.sin(Math.PI*u)*VB.sag*(VB.load&&VB.load.x>=s[k]-20&&VB.load.x<=s[k+1]+20?1:.25)}}return y}
function drawVBridge(){const c=g,T=performance.now()/1000;
  xvSky(c,640,400,{sun:[560,52],ash:.18});
  xvVolcano(c,190,214,250,118,{t:T,puff:.75,glow:.5,lava:.4,seed:5});xaCloud(c,330,60,.6,.9);xaCloud(c,470,96,.45,.8);
  /* river valley */
  const vg=c.createLinearGradient(0,240,0,400);vg.addColorStop(0,"#7a5a3a");vg.addColorStop(1,"#5a3f28");c.fillStyle=vg;c.fillRect(0,236,640,164);
  const wg=c.createLinearGradient(0,316,0,400);wg.addColorStop(0,"#3fb0e0");wg.addColorStop(1,"#1f78b0");c.fillStyle=wg;c.beginPath();c.moveTo(VBX0+14,318);c.lineTo(VBX1-14,318);c.lineTo(VBX1+20,400);c.lineTo(VBX0-20,400);c.fill();
  c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=2;for(let k=0;k<14;k++){const x=VBX0+20+((k*53+T*40)%(VBX1-VBX0-40)),y=330+(k*17)%60;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+8,y-3,x+16,y);c.stroke()}
  /* banks */
  const bank=(x0,x1,dir)=>{c.beginPath();c.moveTo(x0,232);c.lineTo(x1,232);c.lineTo(x1+dir*16,320);c.lineTo(x1+dir*30,400);c.lineTo(x0,400);c.closePath();xaFillShade(c,"#8a6a48",Math.min(x0,x1),Math.max(x0,x1),232,400,"rgba(40,20,0,.2)",0);xaStroke(c,3);c.beginPath();c.moveTo(x0,236);c.lineTo(x1,236);c.lineTo(x1,224);c.lineTo(x0,224);c.closePath();c.fillStyle="#6fb050";c.fill();xaStroke(c,2.5)};
  bank(0,VBX0,1);bank(640,VBX1,-1);
  xvHut(c,32,224,.5,{col:"#ffd6c2"});xvPalm(c,612,226,.5,T,-.15);
  /* safe hill shelter flag */
  xaRR(c,598,150,4,74,1,"#9aa3b8",1.5);c.beginPath();c.moveTo(602,152);c.lineTo(630,160);c.lineTo(602,168);c.closePath();c.fillStyle="#22c3a6";c.fill();xaStroke(c,1.8);
  /* rocks in the river (pillar spots) */
  VBROCK.forEach((m,k)=>{xaRock(c,vbPx(m),334,22,k+4,"#7d6e64")});
  /* pillars */
  vbSupports().slice(1,-1).forEach(m=>{const x=vbPx(m),top=vbDeck(x)+VB.t*5+2;c.beginPath();c.moveTo(x-12,322);c.lineTo(x-9,top);c.lineTo(x+9,top);c.lineTo(x+12,322);c.closePath();xaFillShade(c,"#b8aa9a",x-12,x+12,top,322);xaStroke(c,2.5);c.strokeStyle="rgba(31,42,68,.25)";c.lineWidth=1.5;for(let y=top+12;y<318;y+=14){c.beginPath();c.moveTo(x-10,y);c.lineTo(x+10,y);c.stroke()}});
  /* triangle frame */
  if(VB.tr){const s=vbSupports().map(vbPx),n=12;c.strokeStyle=XINK;c.lineWidth=5;c.lineCap="round";c.beginPath();for(let k=0;k<=n;k++){const x=VBX0+(VBX1-VBX0)*k/n,xt2=VBX0+(VBX1-VBX0)*(k+.5)/n;if(k<n){c.moveTo(x,vbDeck(x));c.lineTo(xt2,vbDeck(xt2)-30);c.lineTo(VBX0+(VBX1-VBX0)*(k+1)/n,vbDeck(VBX0+(VBX1-VBX0)*(k+1)/n))}}c.stroke();c.strokeStyle="#c98a4b";c.lineWidth=2.5;c.stroke();
    c.lineWidth=5;c.strokeStyle=XINK;c.beginPath();for(let k=0;k<n;k++){const x=VBX0+(VBX1-VBX0)*(k+.5)/n;k?c.lineTo(x,vbDeck(x)-30):c.moveTo(x,vbDeck(x)-30)}c.stroke();c.strokeStyle="#c98a4b";c.lineWidth=2.5;c.stroke()}
  /* beam: planks stacked */
  for(let L=VB.t-1;L>=0;L--){c.beginPath();for(let x=VBX0-6;x<=VBX1+6;x+=10)x===VBX0-6?c.moveTo(x,vbDeck(Math.max(VBX0,Math.min(VBX1,x)))+L*5):c.lineTo(x,vbDeck(Math.max(VBX0,Math.min(VBX1,x)))+L*5);c.lineWidth=7;c.strokeStyle=XINK;c.stroke();c.lineWidth=4.5;c.strokeStyle=L%2?"#b07a44":"#c98a4b";c.stroke()}
  c.strokeStyle="rgba(80,40,10,.35)";c.lineWidth=1;for(let x=VBX0+8;x<VBX1;x+=18){c.beginPath();c.moveTo(x,vbDeck(x)-2);c.lineTo(x,vbDeck(x)+2);c.stroke()}
  /* walkers */
  if(VB.load){const l=VB.load;if(l.k===0){for(let j=0;j<6;j++){const x=l.x-j*13+(j%2)*3,y=vbDeck(Math.max(VBX0,Math.min(VBX1,x)))-3;xvPerson(c,x,x<VBX0||x>VBX1?224:y,.62,{shirt:["#ff6b6b","#7b5cff","#22c3a6","#ffc93c","#4cc9f0","#ff9f1c"][j],skin:XV_SKIN[j%5],hair:XV_HAIR[j%5],kind:j===2?"child":j===4?"elder":"adult",walk:l.walking?T*9+j:null,dir:l.dir,bag:j%2?true:0,worry:VB.crack>0})}}
    else{const x=l.x,y=vbDeck(Math.max(VBX0,Math.min(VBX1,x)))-3,yy=x<VBX0||x>VBX1?224:y;c.save();xaRR(c,x-62*l.dir-14,yy-24,46,20,4,"#c98a4b",2);[x-58*l.dir-4,x-30*l.dir-4].forEach(wx=>{c.beginPath();c.arc(wx,yy-4,7,0,7);c.fillStyle="#5a3a1e";c.fill();xaStroke(c,2)});[0,1,2].forEach(k=>xaRR(c,x-62*l.dir-10+k*13,yy-38,11,15,3,"#4cc9f0",1.5));c.strokeStyle=XINK;c.lineWidth=2;c.beginPath();c.moveTo(x-30*l.dir,yy-16);c.lineTo(x-14*l.dir,yy-14);c.stroke();c.restore();xvGoat(c,x,yy,.8,{walk:l.walking?T*9:null,dir:l.dir})}}
  /* strength meter (right panel) */
  xaRR(c,486,8,146,124,12,"#fffdf5",2.5);xt("Strength test",559,28,13,XINK,"center",1);
  const Y=kg=>118-80*Math.min(kg,800)/800;xaRR(c,500,36,18,86,6,"#eef2f8",2);const cap=VB.tested?VB.tested.cap:null;
  c.fillStyle="rgba(34,195,166,.25)";c.fillRect(497,Y(800),24,Y(350)-Y(800));
  if(cap!=null){c.fillStyle=cap>=350?"#22c3a6":"#ffc93c";c.fillRect(503,Y(cap),12,118-Y(cap)+2);xaRR(c,500,36,18,86,6,null,2)}
  c.strokeStyle="#e23b2e";c.lineWidth=2.5;c.setLineDash([4,3]);c.beginPath();c.moveTo(494,Y(350));c.lineTo(524,Y(350));c.stroke();c.setLineDash([]);xt("Goal: 350 kg",528,Y(350)+4,11,"#c1440e");xt("(heaviest load)",528,Y(350)+17,10,"#5a6278");
  xt(cap!=null?`Holds ${cap} kg`:"Not tested yet",528,112,11,cap!=null?XINK:"#8a90a3");
  /* cost plate */
  const cost=vbCost();xaRR(c,486,138,146,28,10,cost>VBF?"#ffe8e0":"#fff8d6",2.5);xt(`Cost: $${cost} of $${VBF}`,559,157,13,cost>VBF?"#c1440e":XINK,"center",1);
  const msg=VB.run?(VB.crack>0?"CREAK! The bridge is bending. Back to the bank!":`${VBLOAD[VB.stage].n} crossing...`):VB.tip||"Build the bridge, then press Test it!";
  xbubble(msg,10,8,466,VB.run?"#fff8d6":VB.tip?(VB.ok&&VB.tested&&!VB.fail?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Beam: ${VB.t} plank${VB.t>1?"s":""} thick`,`Pillars: ${VB.p}`,`Triangle frame: ${VB.tr?"yes":"no"}`,`Tests: ${XS.tries}`]);}
XD.vbridge=()=>{drawVBridge();xstars(LV[cur])};
XL.push(xvM({id:"volc-2",sn:2,k:"vbridge",n:"Build the bridge",
 say:()=>"Gizmo here, bridge engineer! The village must cross the river to Safe Hill. First 6 villagers cross together, then Coco the goat pulls the water cart. The village has $80. Build a bridge, then press Test it!",
 hint:()=>"6 villagers × 50 kg = 300 kg, and the cart is 350 kg. A beam 4 planks thick holds 480 kg and costs $40. A pillar on a rock or a triangle frame makes a thinner beam stronger.",
 fact:"Engineers test bridges before people use them. A thicker beam bends less, a pillar makes each gap shorter, and <b>triangles</b> keep their shape under a heavy load.",
 bonusName:"a bridge that costs $40 or less",
 init(){Object.assign(VB,{t:2,p:0,tr:false,run:false,ph:0,stage:0,fail:false,tested:null,ok:false,best:null,tip:"",sag:0,load:null,crack:0})},
 ui:()=>`<label class="sl"><span>Beam thickness <output id="o-vbt"></output></span><input type="range" id="vbt" min="1" max="5" step="1" value="${VB.t}"></label><label class="sl"><span>Stone pillars on the rocks <output id="o-vbp"></output></span><input type="range" id="vbp" min="0" max="2" step="1" value="${VB.p}"></label><div class="row" style="margin:0 0 12px"><button class="btn" id="vbTr"></button></div><p style="margin:0 0 8px;font-weight:700;font-size:15px">Prices: each plank layer $10 · each pillar $15 · triangle frame $20</p><div class="row"><button class="btn go" id="vbGo">Test it!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const sv=()=>{$("o-vbt").textContent=VB.t+(VB.t>1?" planks":" plank");$("o-vbp").textContent=VB.p;$("vbTr").textContent=VB.tr?"Triangle frame: on":"Triangle frame: off";$("vbTr").style.background=VB.tr?"#ffc93c":""};sv();
   const ch=()=>{if(!VB.run){VB.tested=null;VB.tip="";VB.load=null;VB.sag=0}sv();tick()};
   $("vbt").oninput=()=>{if(VB.run){$("vbt").value=VB.t;return}VB.t=+$("vbt").value;ch()};$("vbp").oninput=()=>{if(VB.run){$("vbp").value=VB.p;return}VB.p=+$("vbp").value;ch()};$("vbTr").onclick=()=>{if(VB.run)return;VB.tr=!VB.tr;snd("click");ch()};$("vbGo").onclick=vbGo},
 step(dt){if(!VB.run)return true;const L=VBLOAD[VB.stage],over=L.kg>VB.cap,sp=175;
   if(!VB.load||VB.load.k!==VB.stage)VB.load={k:VB.stage,x:VB.stage?-40:-10,dir:1,walking:true};const l=VB.load,mid=(VBX0+VBX1)/2;
   if(!VB.back){l.x+=sp*dt;if(over&&l.x>VBX0+90){VB.sag=Math.min(30,VB.sag+dt*40);if(VB.sag>=24){VB.back=true;VB.fail=true;VB.crack=1;l.dir=-1;snd("buzz")}}else{const on=l.x>VBX0&&l.x-60<VBX1;VB.sag=on?Math.min(14,14*L.kg/VB.cap):Math.max(0,VB.sag-dt*30)}
     if(l.x>VBX1+80){if(VB.stage<VBLOAD.length-1){VB.stage++;VB.load=null;VB.sag=0}else{VB.load={k:1,x:VBX1+80,dir:1,walking:false};VB.sag=0;vbEnd()}}}
   else{l.x-=sp*1.2*dt;VB.sag=Math.max(4,VB.sag-dt*16);VB.crack=Math.max(0,VB.crack-dt*.5);if(l.x<-20){VB.load=null;VB.sag=0;VB.crack=0;vbEnd()}}return true},
 checks:()=>[{t:"Get the 6 villagers across (300 kg)",ok:VB.ok},{t:"Get the water cart across (350 kg)",ok:VB.ok},{t:"Spend no more than $80",ok:VB.ok}],
 bonus:()=>({t:"Bonus star: build a bridge that works for $40 or less",ok:VB.ok&&VB.best&&VB.best.cost<=40}),
 result:()=>({cost:VB.best.cost,cap:VB.best.cap,left:VBF-VB.best.cost}),
 report:r=>`Bridge built for $${r.cost}! It holds ${r.cap} kg, and $${r.left} is left over for supplies.`}));

/* Storm stage 3: Power the backup lights (Gizmo). Each battery pack runs one building for one hour. */
const BSDUR=xn(XC0.dur,150,240,180),BSAT=xn(XC0.at,17*60,21*60,19*60+25),BSH=Math.ceil(BSDUR/60);
const BSB=[{k:"light",n:"Lighthouse",x:236},{k:"clinic",n:"Clinic",x:340},{k:"shelter",n:"Shelter",x:444},{k:"pump",n:"Flood pump",x:548}];
const BS={par:false,n:6,pump:false,run:false,t:0,fail:"",outAt:null,tested:false,bright:false,ok:false,best:null,tip:"",flick:0,dead:false};
const bsFmt=m=>xsClock(m)+" PM",bsDur=d=>{const h=Math.floor(d/60),m=d%60;return`${h} hour${h>1?"s":""}`+(m?` ${m} minutes`:"")};
function bsGo(){if(BS.run)return;XS.tries++;Object.assign(BS,{run:true,t:0,fail:"",outAt:null,tip:"",flick:0,dead:false,cfg:{par:BS.par,n:BS.n,pump:BS.pump}});snd("click");bsUI();tick()}
function bsEnd(){BS.run=false;BS.tested=true;const cf=BS.cfg,need=(cf.pump?4:3)*BSH;
  if(BS.fail==="series"){BS.tip="In one loop, the power goes through every bulb in turn, so they were all dim. Then lightning made the lighthouse lamp flicker, and the whole loop went dark! Give each building its own branch.";snd("buzz")}
  else if(BS.fail==="batt"){const dv=cf.pump?4:3;BS.tip=`The lights went out at ${bsFmt(BS.outAt)}, but Ziggy blows until ${bsFmt(BSAT+BSDUR)}. ${cf.n} packs aren't enough for ${dv} buildings. Each building needs one pack for every hour of the storm, and a part of an hour needs a whole pack.`;snd("buzz")}
  else{BS.ok=true;if(!BS.best||(cf.n===need&&BS.best.packs!==BS.best.need)||cf.pump&&!BS.best.pump)BS.best={packs:cf.n,need,pump:cf.pump};
    BS.tip=cf.n===need?`The lights stayed bright all storm long, with no spare packs! ${cf.pump?4:3} buildings × ${BSH} hours = ${need} packs.`:`The lights stayed bright all storm long! You had ${cf.n-need} spare pack${cf.n-need>1?"s":""}. Can you work out the exact number? (${cf.pump?4:3} buildings × ${BSH} hours)`;
    if(!cf.pump)BS.tip+=" Tip: the flood pump could help Pixel later, if you have packs for it.";snd("ok")}
  bsUI()}
function bsUI(){const s=$("bsS");if(!s)return;s.style.background=BS.par?"":"#ffc93c";$("bsP").style.background=BS.par?"#ffc93c":"";$("o-bsn").textContent=BS.n+(BS.n>1?" packs":" pack");
  $("bsPump").textContent=BS.pump?"Flood pump: wired up":"Flood pump: not wired";$("bsPump").style.background=BS.pump?"#4cc9f0":"";$("bsGo").disabled=BS.run}
/* ---- drawing ---- */
function bsBulb(c,x,y,on,dim){if(on)xaGlow(c,x,y-4,dim?26:46,dim?"rgba(255,220,120,.35)":"rgba(255,230,120,.75)");c.beginPath();c.arc(x,y-6,13,Math.PI*.8,Math.PI*.2);c.lineTo(x+6,y+8);c.lineTo(x-6,y+8);c.closePath();c.fillStyle=on?(dim?"#ffe9a8":"#fff3a0"):"#dfe6f2";c.fill();xaStroke(c,2.5);
  xaRR(c,x-7,y+8,14,10,2,"#9aa3b8",2);c.strokeStyle=on?"#ff9f1c":"#8a90a3";c.lineWidth=1.6;c.beginPath();c.moveTo(x-4,y+6);c.lineTo(x-2,y-6);c.lineTo(x+2,y-2);c.lineTo(x+4,y+6);c.stroke()}
function bsPack(c,x,y,q){xaRR(c,x,y,24,13,3,"#eef2f8",1.8);if(q>0){c.fillStyle=q>.3?"#3fbf5a":"#ff9f1c";c.fillRect(x+2,y+2,20*q,9)}xaRR(c,x,y,24,13,3,null,1.8);c.fillStyle=XINK;c.fillRect(x+24,y+4,3,5)}
function bsWire(c,pts,live,t){c.lineJoin="round";c.beginPath();pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.lineWidth=7;c.strokeStyle=XINK;c.stroke();c.lineWidth=4;c.strokeStyle=live?"#ff9f1c":"#c9a46a";c.stroke();
  if(live){let L=0;const seg=[];for(let k=1;k<pts.length;k++){const d=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);seg.push(d);L+=d}c.fillStyle="#fff7c2";for(let s=(t*90)%26;s<L;s+=26){let u=s,k=0;while(k<seg.length&&u>seg[k]){u-=seg[k];k++}if(k>=seg.length)break;const f=u/seg[k],x=pts[k][0]+(pts[k+1][0]-pts[k][0])*f,y=pts[k][1]+(pts[k+1][1]-pts[k][1])*f;c.beginPath();c.arc(x,y,2.4,0,7);c.fill()}}}
function drawBStorm(){const c=g,T=performance.now()/1000,cf=BS.run||BS.tested?BS.cfg||BS:BS,run=BS.run||BS.tested;
  const hrs=BS.t*BSDUR/60,live=BS.run&&!BS.dead,dim=cf&&!cf.par,devs=[0,1,2].concat(BS.pump?[3]:[]);
  const on=k=>live&&(k!==0||BS.flick<=0||Math.sin(T*40)>0)&&(k<3||cf.pump);
  /* storm scene */
  xsSky(c,640,200,{storm:.9});xsCloud(c,120,46,.9,.85,T);xsCloud(c,330,30,1,.9,T+1);xsCloud(c,540,52,.9,.85,T+2);
  if(BS.run&&BS.t>.15&&BS.t<.22)xsBolt(c,170,20,110,5,1-Math.abs(BS.t-.18)*20);
  xsSea(c,0,170,150,30,T,.8);c.fillStyle="#557a4a";c.fillRect(150,170,490,30);c.fillStyle=XINK;c.fillRect(150,168,490,3);
  xsLighthouse(c,72,184,.66,{on:on(0),t:T});
  /* clinic */c.beginPath();c.rect(210,124,70,56);xaFillShade(c,"#fffdf5",210,280,124,180);xaStroke(c,2.5);xaRR(c,206,118,78,10,3,"#cfd6e4",2);c.fillStyle="#ff4d3d";c.fillRect(241,130,8,18);c.fillRect(236,135,18,8);[[218,152],[258,152]].forEach(([x,y])=>{if(on(1))xaGlow(c,x+6,y+6,18,dim?"rgba(255,220,120,.25)":"rgba(255,220,120,.6)");xaRR(c,x,y,12,12,2,on(1)?(dim?"#ffe9a8":"#ffe28a"):"#5a6a88",1.8)});
  /* shelter */c.beginPath();c.rect(330,128,120,52);xaFillShade(c,"#ffe9a8",330,450,128,180);xaStroke(c,2.5);c.beginPath();c.moveTo(322,130);c.lineTo(390,100);c.lineTo(458,130);c.closePath();xaFillShade(c,"#7b5cff",322,458,100,130);xaStroke(c,2.5);
  [340,362,410,432].forEach(x=>{if(on(2))xaGlow(c,x+5,150,16,dim?"rgba(255,220,120,.25)":"rgba(255,220,120,.6)");xaRR(c,x,144,11,12,2,on(2)?(dim?"#ffe9a8":"#ffe28a"):"#5a6a88",1.6)});xaRR(c,382,156,16,24,2,"#5a3a2e",1.8);
  /* pump house */c.beginPath();c.rect(510,140,60,40);xaFillShade(c,BS.pump?"#bfeaff":"#cfd6e4",510,570,140,180);xaStroke(c,2.5);c.beginPath();c.moveTo(504,142);c.lineTo(540,122);c.lineTo(576,142);c.closePath();c.fillStyle="#5a6278";c.fill();xaStroke(c,2.2);
  xaRR(c,570,150,40,8,3,"#9aa3b8",2);if(on(3)){for(let k=0;k<5;k++){const u=(T*1.5+k/5)%1;c.beginPath();c.arc(610+u*22,154+u*u*40,3,0,7);c.fillStyle=`rgba(76,201,240,${1-u})`;c.fill()}}
  if(!BS.pump){xaRR(c,516,152,48,16,5,"#fffdf5",1.5);xt("not wired",540,164,9.5,"#8a90a3","center")}
  xsRain(c,0,0,640,200,.7,T,.5);
  /* circuit board */
  xaRR(c,10,204,620,190,16,"#2f5a46",3);c.fillStyle="rgba(255,255,255,.05)";for(let x=24;x<630;x+=18)for(let y=216;y<390;y+=18){c.fillRect(x,y,2,2)}
  /* storm clock bar */
  const bx=170,bw=440;xaRR(c,bx-4,210,bw+8,22,8,"#0f1a2e",2);c.fillStyle="rgba(255,77,61,.35)";c.fillRect(bx,214,bw,14);if(run){c.fillStyle=BS.dead?"#5a6278":"#ffc93c";c.fillRect(bx,214,bw*BS.t,14)}
  xt(bsFmt(BSAT),bx+4,226,10,"#fff","left",1);xt(bsFmt(BSAT+BSDUR),bx+bw-4,226,10,"#fff","right",1);xaRR(c,bx+bw/2-70,211,140,20,6,"#0f1a2e",0);xt(run?`Storm clock: ${bsFmt(BSAT+Math.round(BS.t*BSDUR))}`:`Ziggy blows for ${bsDur(BSDUR)}`,bx+bw/2,226,10.5,"#ffe28a","center",1);
  /* battery bank */
  xaRR(c,20,240,132,146,12,"#3a4256",2.5);xaRR(c,28,246,116,20,6,"#fffdf5",1.5);xt(`${BS.n} battery pack${BS.n>1?"s":""}`,86,260,11,XINK,"center",1);
  const used=run&&cf?Math.min(cf.n,hrs*(cf.pump?4:3)):0;const rem=run&&cf?cf.n-used:BS.n;for(let k=0;k<BS.n;k++){bsPack(c,30+(k%4)*29,274+Math.floor(k/4)*21,Math.max(0,Math.min(1,rem-k)))}
  xt("+",156,262,14,"#ff9f1c","left",1);xt("−",156,382,14,"#9ff7ff","left",1);
  /* wires */
  const top=250,bot=372,y0=304,lv=live;
  if(cf.par){bsWire(c,[[152,top],[BSB[devs.length-1].x,top]],lv,T);bsWire(c,[[152,bot],[BSB[devs.length-1].x,bot]],lv,T);devs.forEach(k=>{const x=BSB[k].x;bsWire(c,[[x,top],[x,y0-22]],lv,T);bsWire(c,[[x,y0+18],[x,bot]],lv,T)})}
  else{const P=[[152,top],[BSB[0].x-34,top],[BSB[0].x-34,y0]];devs.forEach((k,i)=>{P.push([BSB[k].x-14,y0]);P.push([BSB[k].x+14,y0]);if(i<devs.length-1)P.push([BSB[devs[i+1]].x-14,y0])});const lx=BSB[devs[devs.length-1]].x+40;P.push([lx,y0],[lx,bot],[152,bot]);bsWire(c,P,lv,T)}
  devs.forEach(k=>{const x=BSB[k].x;if(!cf.par){c.save();c.translate(x,y0);c.rotate(-Math.PI/2);c.translate(-x,-y0);bsBulb(c,x,y0,on(k),dim);c.restore()}else bsBulb(c,x,y0,on(k),false)});
  devs.forEach(k=>{const x=BSB[k].x;xaRR(c,x-38,330,76,18,6,"#fffdf5",1.5);xt(BSB[k].n,x,343,10.5,XINK,"center",1)});
  if(!BS.pump){const x=BSB[3].x;c.setLineDash([4,4]);c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=2;c.beginPath();c.arc(x,y0,18,0,7);c.stroke();c.setLineDash([]);xaRR(c,x-38,330,76,18,6,"rgba(255,255,255,.2)",0);xt("Pump (optional)",x,343,10,"#cfe8dc","center",1)}
  const msg=BS.run?(BS.dead?"Uh oh, the lights went out!":BS.flick>0?"Lightning! The lighthouse lamp flickers...":"Storm Ziggy is here. Keep those lights on!"):BS.tip||`Wire up the backup batteries, then press Test the power!`;
  xbubble(msg,10,8,620,BS.run?"#fff8d6":BS.tip?(BS.ok&&!BS.fail?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([cf.par?"Wiring: a branch each":"Wiring: one loop",`Packs: ${BS.n}`,`Flood pump: ${BS.pump?"wired":"not wired"}`,`Tests: ${XS.tries}`])}
XD.bstorm=()=>{drawBStorm();xstars(LV[cur])};
XL.push(xsM({id:"storm-3",sn:3,k:"bstorm",n:"Power the backup lights",
 say:()=>`Gizmo here! When Ziggy hits, the town's power will go out. Our backup batteries must keep the lighthouse, clinic and shelter bright until the storm is over at ${bsFmt(BSAT+BSDUR)}. Each pack runs one building for 1 hour.`,
 hint:()=>`Use a branch for each building, so each bulb gets its own path and stays bright. Ziggy blows for ${bsDur(BSDUR)}, so each building needs ${BSH} packs. Multiply by the number of buildings you wire up.`,
 fact:"In a <b>series</b> circuit, the electricity goes through one bulb after another, so if one goes out, they all go out. In a <b>parallel</b> circuit, each bulb has its own branch. That's how the lights in your home are wired!",
 bonusName:"no spare battery packs",
 init(){Object.assign(BS,{par:false,n:6,pump:false,run:false,t:0,fail:"",outAt:null,tested:false,bright:false,ok:false,best:null,tip:"",flick:0,dead:false,cfg:null})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">How should the wires go?</p><div class="row" style="margin-bottom:12px"><button class="btn" id="bsS">One loop</button><button class="btn" id="bsP">A branch for each</button></div>
  <label class="sl"><span>Battery packs <output id="o-bsn"></output></span><input type="range" id="bsn" min="1" max="20" step="1" value="${BS.n}"></label>
  <div class="row" style="margin:0 0 10px"><button class="btn" id="bsPump"></button></div><p style="margin:0 0 8px;font-weight:700;font-size:15px">Each pack runs one building for 1 hour.</p>
  <div class="row"><button class="btn go" id="bsGo">Test the power</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const ch=()=>{if(!BS.run){BS.tested=false;BS.tip="";BS.cfg=null;BS.t=0}bsUI();tick()};
   $("bsS").onclick=()=>{if(BS.run)return;BS.par=false;snd("click");ch()};$("bsP").onclick=()=>{if(BS.run)return;BS.par=true;snd("click");ch()};
   $("bsn").oninput=()=>{if(BS.run){$("bsn").value=BS.n;return}BS.n=+$("bsn").value;ch()};$("bsPump").onclick=()=>{if(BS.run)return;BS.pump=!BS.pump;snd("click");ch()};$("bsGo").onclick=bsGo;bsUI()},
 step(dt){if(!BS.run)return true;const cf=BS.cfg,dev=cf.pump?4:3;
   if(BS.dead){BS.t+=dt*0;BS.hold=(BS.hold||0)+dt;if(BS.hold>1.2){BS.hold=0;bsEnd()}return true}
   BS.t=Math.min(1,BS.t+dt/6);BS.flick=BS.t>.17&&BS.t<.24?1:0;
   if(!cf.par&&BS.t>=.22){BS.fail="series";BS.dead=true;snd("buzz");return true}
   const hrs=BS.t*BSDUR/60;if(hrs>=cf.n/dev&&BS.t<1){BS.fail="batt";BS.outAt=BSAT+Math.round(cf.n/dev*60);BS.dead=true;snd("buzz");return true}
   if(BS.t>=1){BS.bright=true;bsEnd()}return true},
 checks:()=>[{t:"Keep the lighthouse, clinic and shelter bright",ok:BS.ok},{t:`Keep them lit until ${bsFmt(BSAT+BSDUR)}`,ok:BS.ok}],
 bonus:()=>({t:"Bonus star: lights stay on all storm with no spare packs",ok:BS.ok&&BS.best&&BS.best.packs===BS.best.need}),
 result:()=>({pump:!!BS.best.pump,packs:BS.best.packs,need:BS.best.need}),
 report:r=>`The lights stayed on all storm long with ${r.packs} battery packs`+(r.pump?", and the flood pump ran too!":"!")}));

/* Rainforest stage 1: Clear the trail (Gizmo). A plank lever on a rock lifts two fallen logs. */
const BFL=[{n:"Log 1",kg:120,r:24,min:1},{n:"Log 2",kg:180,r:31,min:2}];
const BFU=44,BFX0=104,BFGY=322,BFRH=64,BFD=60,BFLINE=25,BFHELP=30;
const BF={li:0,f:5,crew:1,run:false,a:0,res:null,tip:"",done:[],tries:0,ok:false};
const bfRatio=f=>f/(10-f),bfNeed=(kg,f)=>kg*bfRatio(f),bfLift=f=>100*bfRatio(f);
function bfGo(){if(BF.run||BF.ok)return;XS.tries++;BF.tries++;const L=BFL[BF.li],need=bfNeed(L.kg,BF.f),have=BF.crew*BFHELP,lift=bfLift(BF.f);
  BF.res={f:BF.f,crew:BF.crew,need,have,lift,strong:have>=need-1e-9,high:lift>=BFLINE-1e-9};BF.res.good=BF.res.strong&&BF.res.high;BF.run=true;BF.a=0;BF.tip="";snd("click");bfUI();tick()}
function bfEnd(){BF.run=false;const r=BF.res,L=BFL[BF.li],nd=Math.round(r.need);
  if(!r.strong){snd("buzz");BF.tip=`The plank didn't budge! ${r.crew} helper${r.crew>1?"s push":" pushes"} like ${r.have} kg, but with the rock ${r.f} step${r.f>1?"s":""} from the log, this ${L.kg} kg log needs a push like ${nd} kg. `+(r.f>2?"Move the rock closer to the log, or add a helper.":r.crew<3?"Add a helper.":"Try the rock 2 steps from the log.")}
  else if(!r.high){snd("buzz");BF.tip=`It moved, but the log only lifted ${Math.round(r.lift)} cm. It has to reach the 25 cm line to roll off the trail. Move the rock a little farther from the log.`}
  else{snd("ok");BF.done.push({crew:r.crew,f:r.f,kg:L.kg});const fewest=r.crew<=L.min;
    if(BF.li===0){BF.li=1;BF.tip=`Log 1 rolled off the trail, lifted ${Math.round(r.lift)} cm! `+(fewest?"Just one helper did it. ":`Could fewer helpers do it? Keep that in mind for the next log. `)+"Now the big one: Log 2 weighs 180 kg."}
    else{BF.ok=true;BF.tip=`Log 2 rolled away too! The trail to Canopy Camp is clear, and the beetles and frogs keep their log homes.`}}
  bfUI()}
function bfUI(){const go=$("bfGo");if(!go)return;go.disabled=BF.run||BF.ok;$("bff").value=BF.f;$("o-bff").textContent=`${BF.f} step${BF.f>1?"s":""} from the log`;
  [1,2,3].forEach(n=>{const b=$("bfC"+n);b.style.background=BF.crew===n?"#ffc93c":"";b.disabled=BF.run||BF.ok});$("bff").disabled=BF.run||BF.ok}
/* ---- drawing ---- */
function bfRock(c,x,y){c.beginPath();c.moveTo(x-34,y);c.quadraticCurveTo(x-30,y-40,x-6,y-BFRH+4);c.quadraticCurveTo(x,y-BFRH-2,x+6,y-BFRH+4);c.quadraticCurveTo(x+30,y-40,x+34,y);c.closePath();
  xaFillShade(c,"#9aa3b8",x-34,x+34,y-BFRH,y);xaStroke(c,2.5);c.fillStyle="rgba(92,196,110,.6)";c.beginPath();c.ellipse(x-12,y-14,10,4,0,0,7);c.fill()}
function bfLogEnd(c,x,y,r,rot,dim){c.save();c.translate(x,y);c.rotate(rot||0);c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=dim?"#7a5434":"#9a6a3e";c.fill();xaStroke(c,2.5);
  c.beginPath();c.arc(0,0,r-5,0,7);c.fillStyle=dim?"#c9a478":"#e8c48e";c.fill();c.lineWidth=1.5;c.strokeStyle="#b5895a";[.66,.36].forEach(f=>{c.beginPath();c.arc(0,0,(r-5)*f,0,7);c.stroke()});
  c.strokeStyle="rgba(120,80,40,.5)";c.beginPath();c.moveTo(0,0);c.lineTo(r-6,-3);c.stroke();c.restore();
  if(!rot){c.fillStyle="#5cc46e";c.beginPath();c.ellipse(x-r*.3,y-r+2,r*.45,4,0,0,7);c.fill();c.fillStyle="#fff4e0";c.fillRect(x+r*.3-1,y-r-6,3,6);c.beginPath();c.arc(x+r*.3,y-r-6,5,Math.PI,0);c.fillStyle="#ff6b4a";c.fill();xaStroke(c,1.2)}}
function drawBFor(){const c=g,T=performance.now()/1000,L=BFL[BF.li],r=BF.res,a=BF.a,cf=BF.run?r:{f:BF.f,crew:BF.crew};
  xfForest(c,640,400,BFGY-40,{sun:[560,70],t:T});xfTree(c,600,BFGY-40,.55,{t:T,kind:"fig"});xfPalm(c,250,BFGY-40,.7,T);
  /* trail */c.fillStyle="#c89a62";c.fillRect(0,BFGY-40,640,400);c.fillStyle="#b5874f";c.fillRect(0,BFGY-40,640,6);const R=xaRng(4);for(let k=0;k<40;k++){c.fillStyle=k%2?"#a87a46":"#d8ac72";c.beginPath();c.ellipse(R()*640,BFGY-28+R()*100,4+R()*4,2,0,0,7);c.fill()}
  c.fillStyle=XA_INK;c.fillRect(0,BFGY-41,640,2);
  /* ferns at the trail edge (left) */xfFern(c,20,BFGY+4,1.2,T);xfFern(c,64,BFGY+10,.9,T+1);xfFlower(c,44,BFGY+8,1);
  /* log 2 waits farther back on the trail */if(BF.li===0)bfLogEnd(c,300,BFGY-46,BFL[1].r*.7,0,true);
  /* logs already moved */BF.done.forEach((d,k)=>{if(BF.run&&k===BF.done.length-1&&false)return;bfLogEnd(c,30+k*44,BFGY+34-BFL[k].r*.2,BFL[k].r*.8,0)});
  /* plank angle */const px=BFX0+cf.f*BFU,py=BFGY-BFRH;let drop=0,rollT=-1;
  if(BF.run){if(r.strong){const u=a<.4?a/.4:a<.62?1:a<.8&&!r.high?1-(a-.62)/.18:r.high?(a<.75?1:1-(a-.75)/.25):0;drop=BFD*Math.max(0,Math.min(1,u));if(r.high&&a>.62)rollT=(a-.62)/.38}else drop=a<.5?Math.sin(a/.5*Math.PI*4)*2.5:0}
  const ang=Math.atan2(drop,(10-cf.f)*BFU),logEndY=py-Math.tan(ang)*cf.f*BFU;
  bfRock(c,px,BFGY);
  /* plank */c.save();c.translate(px,py);c.rotate(ang);c.beginPath();c.roundRect(-cf.f*BFU-8,-12,10*BFU+16,12,4);xaFillShade(c,"#d8ac72",-cf.f*BFU,(10-cf.f)*BFU,-10,0);xaStroke(c,2.5);
  for(let k=1;k<=9;k++){const nx=(k-cf.f)*BFU;c.fillStyle=k===cf.f?"#c1440e":"rgba(31,42,68,.45)";c.fillRect(nx-1,-10,2,5)}c.restore();
  /* step numbers on a ruler plate below the plank */xaRR(c,BFX0-6,BFGY+18,10*BFU+12,22,8,"#fffdf5",2);for(let k=0;k<=10;k++){const nx=BFX0+k*BFU;c.fillStyle=k===cf.f?"#ffc93c":"#cfd6e4";if(k>0&&k<10){c.beginPath();c.arc(nx,BFGY+29,9,0,7);c.fill();xt(String(k),nx,BFGY+33,11,XINK,"center",1)}}
  xt("log",BFX0+8,BFGY+33,10,"#8a90a3","center");xt("crew",BFX0+10*BFU-8,BFGY+33,10,"#8a90a3","center");
  /* current log on the plank tip */
  let lx=BFX0+L.r*.4,lyy=logEndY-10-L.r,rot=0;
  if(rollT>=0){const u=ease2(Math.min(1,rollT));lx=lerp2(lx,30+BF.done.length*44-(BF.li===1&&BF.ok?0:0),u);lyy=lerp2(lyy,BFGY+34-L.r*.2,u)-Math.sin(u*Math.PI)*30;rot=-u*8}
  if(!(BF.ok&&!BF.run))bfLogEnd(c,lx,lyy,rollT>=0?lerp2(L.r,L.r*.8,Math.min(1,rollT)):L.r,rot);
  /* target: the bottom of the log must reach the red line */if(!BF.ok){const ly=py-14-BFLINE*BFD/100;c.setLineDash([7,5]);c.strokeStyle="#ff4d3d";c.lineWidth=3;c.beginPath();c.moveTo(BFX0-50,ly);c.lineTo(BFX0+L.r*2+20,ly);c.stroke();c.setLineDash([]);xaRR(c,4,ly-11,50,22,6,"#ffe8e0",2);xt("25 cm",29,ly+4,11,"#c1440e","center",1)}
  xaRR(c,BFX0+36,BFGY-116-L.r,94,24,7,"#fffdf5",2);xt(`${L.n}: ${L.kg} kg`,BFX0+83,BFGY-99-L.r,12,XINK,"center",1);c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();c.moveTo(BFX0+44,BFGY-92-L.r);c.lineTo(BFX0+30,BFGY-80-L.r);c.stroke();
  /* crew at the handle */const hx=BFX0+10*BFU,handY=py-5+Math.tan(ang)*(10-cf.f)*BFU;
  const shirts=["#ff6b6b","#7b5cff","#22c3a6"];for(let k=cf.crew-1;k>=0;k--){const cx=hx+22+k*26,cy=BFGY+8-k*5,lean=BF.run&&r.strong&&a<.62?1:0;
xvPerson(c,cx,cy,1.3,{shirt:shirts[k],skin:XV_SKIN[(k+1)%5],hair:XV_HAIR[k],hat:k===0,dir:-1,t:T+k});
    c.lineCap="round";c.strokeStyle=XA_INK;c.lineWidth=6;c.beginPath();c.moveTo(cx-2,cy-50+lean*4);c.lineTo(hx-2,handY);c.stroke();c.strokeStyle=shirts[k];c.lineWidth=3;c.stroke();c.beginPath();c.arc(hx-2,handY,3.5,0,7);c.fillStyle=XV_SKIN[(k+1)%5];c.fill();xaStroke(c,1.5)}
  /* lifted amount readout on a plate in the corner */if(BF.run&&r.strong&&a>.38){const cm=Math.round(r.lift);xaRR(c,520,342,112,44,10,r.high?"#d8fff1":"#ffe8e0",2);xt("Lifted",576,360,11,"#5a6278","center",1);xt(cm+" cm",576,380,16,r.high?"#1d8a5a":"#c1440e","center",1)}
  const msg=BF.run?(r.strong?(a<.4?"Push!":"Look at the 25 cm line..."):"Heave... it won't move!"):BF.tip||`Slide the rock along the plank and pick how many helpers push. Then press Push! Each helper pushes like 30 kg.`;
  xbubble(msg,10,8,620,BF.run?"#fff8d6":BF.tip?(BF.ok||/rolled off/.test(BF.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`${L.n}: ${L.kg} kg`,`Rock: ${cf.f} step${cf.f>1?"s":""} from the log`,`Helpers: ${cf.crew} (push like ${cf.crew*BFHELP} kg)`,`Logs moved: ${BF.done.length} of 2`])}
const lerp2=(a,b,t)=>a+(b-a)*t,ease2=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
XD.bfor=()=>{drawBFor();xstars(LV[cur])};
XL.push(xfM({id:"rain-1",sn:1,k:"bfor",n:"Clear the trail",
 say:()=>"Gizmo here! Two fallen logs are blocking the trail to Canopy Camp. We won't chop them, because frogs and beetles live inside. Let's lift them off the trail with a plank and a rock. That's a lever!",
 hint:()=>"Moving the rock closer to the log makes the push easier, but then the log lifts less. Try the rock 2 steps from the log. Then the first log needs just 1 helper, and the big log needs 2.",
 fact:"A <b>lever</b> is a stiff bar that turns on a pivot, called a <b>fulcrum</b>. The longer your side is, the less you need to push. But your side has to move farther, and the heavy side lifts less. Seesaws, crowbars and bottle openers are all levers!",
 bonusName:"fewest helpers for each log",
 init(){Object.assign(BF,{li:0,f:5,crew:1,run:false,a:0,res:null,tip:"",done:[],tries:0,ok:false})},
 ui:()=>`<label class="sl"><span>Rock <output id="o-bff"></output></span><input type="range" id="bff" min="1" max="9" step="1" value="${BF.f}"></label>
  <p style="margin:0 0 6px;font-weight:800">Helpers pushing (each pushes like 30 kg)</p><div class="row" style="margin-bottom:12px"><button class="btn" id="bfC1">1 helper</button><button class="btn" id="bfC2">2 helpers</button><button class="btn" id="bfC3">3 helpers</button></div>
  <div class="row"><button class="btn go" id="bfGo">Push!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("bff").oninput=()=>{if(BF.run||BF.ok){$("bff").value=BF.f;return}BF.f=+$("bff").value;BF.tip="";bfUI();tick()};
   [1,2,3].forEach(n=>$("bfC"+n).onclick=()=>{if(BF.run||BF.ok)return;BF.crew=n;BF.tip="";snd("click");bfUI();tick()});$("bfGo").onclick=bfGo;bfUI()},
 step(dt){if(!BF.run)return true;BF.a=Math.min(1,BF.a+dt/2.6);if(BF.a>=1)bfEnd();return true},
 checks:()=>[{t:"Lift Log 1 (120 kg) off the trail",ok:BF.done.length>0},{t:"Lift Log 2 (180 kg) off the trail",ok:BF.done.length>1}],
 bonus:()=>({t:"Bonus star: 1 helper for Log 1 and 2 helpers for Log 2",ok:BF.done.length>1&&BF.done[0].crew<=1&&BF.done[1].crew<=2}),
 result:()=>({c1:BF.done[0]?BF.done[0].crew:1,c2:BF.done[1]?BF.done[1].crew:2,f2:BF.done[1]?BF.done[1].f:2,tries:BF.tries}),
 report:r=>`Trail cleared! Log 1 needed ${r.c1} helper${r.c1>1?"s":""} and Log 2 needed ${r.c2}. Both logs are safe homes for the forest critters.`}));

/* Space stage 3: Gear up the repair arm (Gizmo). Pick the motor gear, the arm gear and maybe a middle gear. Strength = arm teeth ÷ motor teeth, speed = 60 × motor ÷ arm. A middle gear flips the direction. */
const BOJ=[{n:"Swing out the panel",dir:1,smin:3,vmin:15,vmax:999,need:"turn clockwise ⟳, strength 3 or more, at least 15 turns a minute"},
  {n:"Turn the panel to the Sun",dir:-1,smin:0,vmin:80,vmax:130,need:"turn anticlockwise ⟲, between 80 and 130 turns a minute"}];
const BOM=[10,20,30],BOA=[10,20,30,40],BOMID=16;
const BO={ji:0,m:10,ar:20,mid:false,run:false,a:0,res:null,tip:"",fails:0,runs:0,done:[],ok:false,rot:0};
const boStr=(m,a)=>a/m,boSpd=(m,a)=>60*m/a,boDir=mid=>mid?1:-1; /* motor turns clockwise (+1). 2 gears: arm turns the other way */
const boFmt=v=>Math.abs(v-Math.round(v))<.01?String(Math.round(v)):v.toFixed(1);
function boRun(){if(BO.run||BO.ok)return;XS.tries++;BO.runs++;const J=BOJ[BO.ji],s=boStr(BO.m,BO.ar),v=boSpd(BO.m,BO.ar),d=boDir(BO.mid);
  const why=d!==J.dir?"dir":s<J.smin-1e-9?"weak":v<J.vmin-1e-9?"slow":v>J.vmax+1e-9?"fast":"";BO.res={m:BO.m,ar:BO.ar,mid:BO.mid,s,v,d,why};BO.run=true;BO.a=0;BO.tip="";snd("click");boUI();tick()}
function boEnd(){BO.run=false;const r=BO.res,J=BOJ[BO.ji];
  if(r.why){BO.fails++;snd("buzz");
    if(r.why==="dir")BO.tip=J.dir>0?`Safety stop! The arm turned anticlockwise, toward the radio dish. Two touching gears always turn opposite ways, so the arm turned the opposite way to the motor. Add a middle gear to flip it.`:`Oops, the panel turned clockwise, away from the Sun. With the middle gear in, the arm turns the same way as the motor. Take the middle gear out.`;
    else if(r.why==="weak")BO.tip=`The arm strained but the panel didn't budge. Strength ${boFmt(r.s)} isn't enough, it needs 3 or more. Strength is arm teeth ÷ motor teeth (${r.ar} ÷ ${r.m}). Use a smaller motor gear or a bigger arm gear.`;
    else if(r.why==="slow")BO.tip=`Too slow! At ${boFmt(r.v)} turns a minute, the station flew into Earth's shadow before the job was done. Speed is 60 × motor teeth ÷ arm teeth. Use a bigger motor gear or a smaller arm gear.`;
    else BO.tip=`Whoa, ${boFmt(r.v)} turns a minute is too fast! The panel spun past the Sun and wobbled. Keep the speed between ${J.vmin} and ${J.vmax}.`}
  else{snd("ok");BO.done.push({m:r.m,ar:r.ar,mid:r.mid,s:r.s,v:r.v});
    if(BO.ji===0){BO.ji=1;BO.tip=`The panel swung out to the broken wing! A ${r.m}-tooth motor gear turning a ${r.ar}-tooth arm gear made the arm ${boFmt(r.s)} times as strong. Now turn the panel to face the Sun.`}
    else{BO.ok=true;BO.tip=`The panel faces the Sun! It's lined up and ready for Bolt to bolt it on.`}}
  boUI()}
function boUI(){const go=$("boGo");if(!go)return;const off=BO.run||BO.ok;go.disabled=off;BOM.forEach(n=>{const b=$("boM"+n);b.style.background=BO.m===n?"#ffc93c":"";b.disabled=off});BOA.forEach(n=>{const b=$("boA"+n);b.style.background=BO.ar===n?"#ffc93c":"";b.disabled=off});
  const md=$("boMid");md.disabled=off;md.style.background=BO.mid?"#ffc93c":"";md.textContent=BO.mid?"Middle gear: in ✓":"Middle gear: out"}
/* ---- drawing ---- */
const BOB={x:506,y:330},BOL=140,BOA0=Math.PI*1.03,BOA1=Math.PI*1.72;
function boMeter(c,x,y,w,lab,val,max,lo,hi,unit){xt(lab,x,y+12,11.5,XINK,"left",1);const bx=x+70,bw=w-70;xaRR(c,bx,y,bw,16,8,"#e9edf5",2);c.save();c.beginPath();c.roundRect(bx,y,bw,16,8);c.clip();c.fillStyle="rgba(34,195,166,.55)";c.fillRect(bx+bw*Math.min(1,lo/max),y,bw*(Math.min(max,hi)-lo)/max,16);c.restore();
  c.beginPath();c.roundRect(bx,y,bw,16,8);xaStroke(c,2);const vx=bx+bw*Math.min(1,val/max);c.beginPath();c.moveTo(vx,y-5);c.lineTo(vx-6,y-12);c.lineTo(vx+6,y-12);c.closePath();c.fillStyle="#ff6b4a";c.fill();xaStroke(c,1.5);c.fillStyle=XINK;c.fillRect(vx-1.5,y-3,3,22);
  xt(unit,bx+bw,y+30,10,"#5a6278","right")}
function drawBOrb(){const c=g,T=performance.now()/1000,J=BOJ[BO.ji],r=BO.res,a=BO.a,cf=BO.run?r:{m:BO.m,ar:BO.ar,mid:BO.mid};
  /* shadow creeping in for a slow run */let night=0;if(BO.run&&r.why==="slow")night=xoCl((a-.3)/.5)*.7;
  xoSky(c,640,400,{t:T,sun:[350,96],ey:430,night});
  /* hull */c.save();c.beginPath();c.moveTo(320,400);c.lineTo(320,352);c.quadraticCurveTo(480,320,640,334);c.lineTo(640,400);c.closePath();xaFillShade(c,XO_HULL,320,640,320,400);xaStroke(c,3);c.fillStyle=XO_VIO;c.fillRect(320,372,320,6);c.restore();
  for(let k=0;k<5;k++){c.beginPath();c.arc(350+k*66,388,4,0,7);c.fillStyle="#ffe58a";c.fill();xaStroke(c,1.2)}
  /* radio dish below-left of the arm (the arm must not turn into it) */c.save();c.translate(452,340);xaRR(c,-3,-10,6,12,2,"#9aa3b8",1.6);c.beginPath();c.ellipse(0,-16,16,8,-.5,0,Math.PI);c.fillStyle="#dfe4ee";c.fill();xaStroke(c,2);c.beginPath();c.moveTo(0,-16);c.lineTo(8,-30);xaStroke(c,1.6);c.restore();
  /* broken wing mount and the target outline */const tx=BOB.x+Math.cos(BOA1)*BOL,ty=BOB.y+Math.sin(BOA1)*BOL;c.strokeStyle=XA_INK;c.lineWidth=5;c.beginPath();c.moveTo(640,152);c.lineTo(tx+22,ty-6);c.stroke();c.strokeStyle="#b8c0d2";c.lineWidth=2.5;c.stroke();
  /* arm angle */let ang=BO.ji>0?BOA1:BOA0,tilt=BO.ji>1||BO.ok?-1.2:0,shake=0;
  if(BO.run){const u=xoCl((a-.12)/.78),e=xoEase(u);if(BO.ji===0){if(r.why==="dir")ang=BOA0-.22*Math.sin(Math.min(1,u*3)*Math.PI/2);else if(r.why==="weak"){shake=Math.sin(a*70)*.02*(a<.8?1:0);ang=BOA0+.04*Math.sin(Math.min(1,u*2)*Math.PI)}else if(r.why==="slow")ang=BOA0+(BOA1-BOA0)*.45*u;else ang=BOA0+(BOA1-BOA0)*e}
    else{if(r.why==="dir")tilt=.35*Math.sin(Math.min(1,u*3)*Math.PI/2);else if(r.why==="slow")tilt=-1.2*.4*u;else if(r.why==="fast")tilt=-1.2*(e+Math.sin(u*12)*(1-u)*.5)-(u<.8?.6*Math.sin(u*Math.PI):0);else tilt=-1.2*e}}
  if(BO.ji===0&&!BO.run){c.setLineDash([6,5]);c.strokeStyle="#ff4d3d";c.lineWidth=3;c.save();c.translate(tx,ty);c.rotate(BOA1+Math.PI/2);c.strokeRect(-24,-62,48,62);c.restore();c.setLineDash([])}
  if(BO.ji===1&&!BO.run&&!BO.ok){c.setLineDash([6,5]);c.strokeStyle="#ff4d3d";c.lineWidth=3;c.beginPath();c.arc(tx,ty,46,BOA1+Math.PI/2-1.2-1.85,BOA1+Math.PI/2-1.2-1.3);c.stroke();c.setLineDash([])}
  /* cargo bay hatch */xaRR(c,346,346,74,14,5,"#5a6278",2.2);
  /* the arm */c.save();c.translate(BOB.x,BOB.y);c.rotate(ang+shake);xaRR(c,-8,-8,BOL+8,16,7,"#ffc93c",2.5);c.fillStyle="rgba(31,42,68,.15)";c.fillRect(0,2,BOL,5);
  c.translate(BOL,0);c.rotate(Math.PI/2+tilt);xaRR(c,-24,-64,48,60,4,XO_PANEL,2.4);c.save();c.beginPath();c.roundRect(-24,-64,48,60,4);c.clip();c.strokeStyle="rgba(200,220,255,.5)";c.lineWidth=1.2;for(let k=1;k<3;k++){c.beginPath();c.moveTo(-24+k*16,-64);c.lineTo(-24+k*16,-4);c.stroke()}for(let k=1;k<4;k++){c.beginPath();c.moveTo(-24,-64+k*15);c.lineTo(24,-64+k*15);c.stroke()}c.fillStyle="rgba(255,255,255,.25)";c.fillRect(-20,-60,10,52);c.restore();
  c.beginPath();c.arc(0,0,8,0,7);c.fillStyle="#5a6278";c.fill();xaStroke(c,2);c.restore();
  c.beginPath();c.arc(BOB.x,BOB.y,13,0,7);xaFillShade(c,"#9aa3b8",BOB.x-13,BOB.x+13,BOB.y-13,BOB.y+13);xaStroke(c,2.5);
  if(BO.run&&r.why==="dir"&&a>.3&&a<.9){xoPlate(c,330,74,100,24,"SAFETY STOP",11,"#ffe8e0","#c1440e")}
  /* gearbox panel on the left */xaRR(c,10,98,302,294,16,"rgba(255,253,245,.96)",2.5);xt(`Job ${BO.ji+1} of 2: ${J.n}`,22,120,13,XINK,"left",1);
  const gy=212,mx=34+xoGearR(cf.m)+6,mr=xoGearR(cf.m),idr=xoGearR(BOMID),idx=mx+mr+idr,ax=(cf.mid?idx+idr:mx+mr)+xoGearR(cf.ar),ar=xoGearR(cf.ar);
  const spinOn=BO.run&&!(r.why==="weak"&&a>.2)&&!(r.why==="dir"&&a>.45);if(BO.run)BO.rot+=(spinOn?1:0)*(1/60)*2.2;const mrot=BO.rot,arot=-mrot*cf.m/cf.ar*(cf.mid?-1:1),irot=-mrot*cf.m/BOMID;
  xaRR(c,mx-14,gy-4,28,62,5,"#5a6278",2);
  xoGear(c,mx,gy,cf.m,mrot,"#ff9f1c");if(cf.mid)xoGear(c,idx,gy,BOMID,irot+Math.PI/BOMID,"#c9d0dc");xoGear(c,ax,gy,cf.ar,arot+(cf.mid?0:Math.PI/cf.ar),"#ffc93c");
  xoPlate(c,mx-44,270,88,18,`motor: ${cf.m} teeth`,10.5,"#ffe8c2");xoPlate(c,Math.max(ax-44,mx+50),270,88,18,`arm: ${cf.ar} teeth`,10.5,"#fff3b0");
  /* teeth labels on plates under each gear */
  /* direction arrows after a run */const showDir=BO.run||(r&&r.why&&BO.tip);if(showDir){const arc=(x,y,rr,d,col)=>{c.strokeStyle=col;c.lineWidth=3;c.beginPath();const s0=-1.9,s1=-1.1;if(d>0)c.arc(x,y,rr,s0,s1);else c.arc(x,y,rr,s1,s0,true);c.stroke();const e=d>0?s1:s0,hx=x+Math.cos(e)*rr,hy=y+Math.sin(e)*rr,tg=e+(d>0?Math.PI/2:-Math.PI/2);c.beginPath();c.moveTo(hx+Math.cos(tg)*7,hy+Math.sin(tg)*7);c.lineTo(hx+Math.cos(tg+2.5)*7,hy+Math.sin(tg+2.5)*7);c.lineTo(hx+Math.cos(tg-2.5)*7,hy+Math.sin(tg-2.5)*7);c.closePath();c.fillStyle=col;c.fill()};
    arc(mx,gy,mr+12,1,"#ff6b4a");arc(ax,gy,ar+12,r.d,r.d===J.dir?"#1d8a5a":"#c1440e")}
  /* meters: the green zones are the targets */const s=boStr(cf.m,cf.ar),v=boSpd(cf.m,cf.ar);boMeter(c,22,302,280,"Strength",s,5,J.smin,5,`${boFmt(s)} × the motor`);boMeter(c,22,352,280,"Speed",v,180,J.vmin,Math.min(180,J.vmax),`${boFmt(v)} turns a minute`);
  xaRR(c,20,128,282,22,7,"#eef2f8",1.5);xt(`Needs: ${J.dir>0?"clockwise ⟳":"anticlockwise ⟲"}`,30,143,11,XINK,"left",1);xt("Motor turns clockwise ⟳",292,143,10.5,"#5a6278","right");
  const msg=BO.run?(a<.2?"Motor on...":r.why?"Hmm...":"Nice and steady..."):BO.tip||`The spare solar panel is in the cargo bay. Pick gears for the repair arm so it's strong enough and fast enough, and turns the right way. Then press Run motor!`;
  xbubble(msg,10,8,620,BO.run?"#fff8d6":BO.tip?(BO.ok||/swung out/.test(BO.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Job ${BO.ji+1}: ${J.n}`,`Motor ${cf.m} teeth, arm ${cf.ar} teeth`,`Middle gear: ${cf.mid?"in":"out"}`,`Failed runs: ${BO.fails}`])}
XD.borb=()=>{drawBOrb();xstars(LV[cur])};
XL.push(xoM({id:"space-3",sn:3,k:"borb",n:"Gear up the repair arm",
 say:()=>"Gizmo here! The crash snapped a solar wing off the station. Luckily there's a spare panel in the cargo bay, and the big repair arm can swing it into place. We just need to pick the right gears!",
 hint:()=>BO.ji===0?"A small motor gear turning a big arm gear makes the arm strong but slow. Try a 10-tooth motor gear and a 30-tooth arm gear. Then add the middle gear, so the arm turns clockwise like the motor.":"This job needs speed, not strength. A big motor gear turning a smaller arm gear makes it fast: try 30 teeth turning 20 teeth. Take the middle gear out so the arm turns anticlockwise.",
 fact:"When a <b>small gear turns a big gear</b>, the big gear turns slower but with more force. That's how a bike's low gear helps you climb hills! Two touching gears always turn <b>opposite ways</b>, so engineers add a middle gear, called an <b>idler</b>, to make the last gear turn the same way as the first.",
 bonusName:"no failed runs",
 init(){Object.assign(BO,{ji:0,m:20,ar:20,mid:false,run:false,a:0,res:null,tip:"",fails:0,runs:0,done:[],ok:false,rot:0})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Motor gear</p><div class="row" style="margin-bottom:10px">${BOM.map(n=>`<button class="btn" id="boM${n}">${n} teeth</button>`).join("")}</div>
  <p style="margin:0 0 6px;font-weight:800">Arm gear</p><div class="row" style="margin-bottom:10px;flex-wrap:wrap">${BOA.map(n=>`<button class="btn" id="boA${n}">${n} teeth</button>`).join("")}</div>
  <div class="row" style="margin-bottom:12px"><button class="btn" id="boMid"></button></div>
  <div class="row"><button class="btn go" id="boGo">Run motor</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const ch=()=>{BO.tip="";BO.res=null;snd("click");boUI();tick()};BOM.forEach(n=>$("boM"+n).onclick=()=>{if(BO.run||BO.ok)return;BO.m=n;ch()});BOA.forEach(n=>$("boA"+n).onclick=()=>{if(BO.run||BO.ok)return;BO.ar=n;ch()});
   $("boMid").onclick=()=>{if(BO.run||BO.ok)return;BO.mid=!BO.mid;ch()};$("boGo").onclick=boRun;boUI()},
 step(dt){if(BO.run){BO.a=Math.min(1,BO.a+dt/3);if(BO.a>=1)boEnd()}return true},
 checks:()=>BOJ.map((J,k)=>({t:J.n,ok:BO.done.length>k})),
 bonus:()=>({t:"Bonus star: finish both jobs with no failed runs",ok:BO.ok&&BO.fails===0}),
 result:()=>({m:BO.done[0]?BO.done[0].m:10,ar:BO.done[0]?BO.done[0].ar:30,fails:BO.fails}),
 report:r=>`The repair arm swung the spare panel into place with a ${r.m}-tooth motor gear and a ${r.ar}-tooth arm gear, ${boFmt(r.ar/r.m)} times as strong as the motor. Then it turned the panel to face the Sun.`}));

/* Deep Sea stage 1: Build the Puffer's hull (Gizmo). Pick a shape (box ×1, tube ×2, ball ×3) and a wall (1-5 cm).
   Safe depth = 100 m × shape × wall. Weight = 1 tonne per cm of wall; the floats can lift 4 tonnes. Test 1: the reef, 300 m. Test 2: the Glow Trench, 800 m. */
const DHT=[{n:"Test dive to the reef",place:"the reef",depth:300},{n:"Dive test for the Glow Trench",place:"the Glow Trench",depth:800}];
const DHS=[{k:"box",n:"Box",f:1},{k:"tube",n:"Tube",f:2},{k:"ball",n:"Ball",f:3}],DHMAXW=4;
const DH={ti:0,sh:0,wall:1,run:false,a:0,res:null,tip:"",cracks:0,fails:0,runs:0,done:[],ok:false};
const dhSafe=(sh,w)=>100*DHS[sh].f*w;
const DHX=478,DHY0=128,DHPX=.252; /* hull x, hull y at the surface, pixels per metre */
const dhY=m=>DHY0+m*DHPX;
function dhRun(){if(DH.run||DH.ok)return;XS.tries++;DH.runs++;const T=DHT[DH.ti],safe=dhSafe(DH.sh,DH.wall),w=DH.wall;
  const why=safe<T.depth?"crack":w>DHMAXW?"heavy":"";DH.res={sh:DH.sh,wall:w,safe,w,why};DH.run=true;DH.a=0;DH.tip="";snd("click");dhUI();tick()}
function dhEnd(){DH.run=false;const r=DH.res,T=DHT[DH.ti],sn=DHS[r.sh].n.toLowerCase();
  if(r.why){DH.fails++;snd("buzz");
    if(r.why==="crack"){DH.cracks++;DH.tip=`Crack! The ${sn} hull leaked at ${r.safe} m, but ${T.place} is ${T.depth} m deep. Safe depth = 100 m × shape number × wall cm = 100 × ${DHS[r.sh].f} × ${r.wall} = ${r.safe} m. Pick a stronger shape or a thicker wall.`}
    else DH.tip=`The hull didn't crack, but it's too heavy! ${r.w} cm of wall weighs ${r.w} tonnes, and the Puffer's floats can only lift ${DHMAXW}. The winch had to pull it up. A stronger shape lets you use a thinner, lighter wall.`}
  else{snd("ok");DH.done.push({sh:r.sh,wall:r.wall,safe:r.safe});
    if(DH.ti===0){DH.ti=1;DH.tip=`It held at 300 m and floated back up! Now the real test: the Glow Trench is 800 m deep. Your ${sn} hull is safe to ${r.safe} m, so it needs to be stronger.`}
    else{DH.ok=true;DH.tip=r.w<=3?`It held at 800 m and floated up, with the lightest hull that works: a ball with 3 cm walls. Perfect!`:`It held at 800 m and floated back up! The Puffer is ready to dive. (Bonus idea: is there a lighter hull that's still safe to 800 m?)`}}
  dhUI()}
function dhUI(){const go=$("dhGo");if(!go)return;const off=DH.run||DH.ok;go.disabled=off;DHS.forEach((S,i)=>{const b=$("dhS"+i);b.disabled=off;b.style.background=DH.sh===i?"#ffc93c":""});
  for(let w=1;w<=5;w++){const b=$("dhW"+w);b.disabled=off;b.style.background=DH.wall===w?"#ffc93c":""}}
/* ---- drawing ---- */
function dhShapePath(c,k,s){c.beginPath();if(k==="ball")c.arc(0,0,30*s,0,7);else if(k==="tube")c.roundRect(-44*s,-22*s,88*s,44*s,22*s);else c.roundRect(-32*s,-27*s,64*s,54*s,6*s)}
function dhHull(c,x,y,k,wall,o){o=o||{};const t=o.t||0;c.save();c.translate(x,y);
  /* floats on top */if(o.floats>0){const f=o.floats;[-1,1].forEach(d=>{const fx=d*(k==="tube"?28:18),fy=-(k==="ball"?30:k==="tube"?22:27)-12-f*10;c.strokeStyle=XA_INK;c.lineWidth=1.6;c.beginPath();c.moveTo(fx*.7,fy+8);c.lineTo(fx*.6,-(k==="ball"?26:20));c.stroke();c.beginPath();c.ellipse(fx,fy,6+f*6,5+f*7,0,0,7);c.fillStyle="#ffd23f";c.fill();xaStroke(c,2);c.fillStyle="rgba(255,255,255,.5)";c.beginPath();c.ellipse(fx-2-f*2,fy-2-f*2,2+f*1.5,2+f*2,0,0,7);c.fill()})}
  /* outer wall (grey steel), then the cabin inside */dhShapePath(c,k,1);xaFillShade(c,"#aab3c6",-44,44,-30,30);xaStroke(c,2.6);
  const s=1-Math.min(.5,wall*2.6/30);dhShapePath(c,k,s);const gr=c.createRadialGradient(-8,-8,2,0,0,32);gr.addColorStop(0,"#ffd27a");gr.addColorStop(1,"#ff9f1c");c.fillStyle=gr;c.fill();xaStroke(c,1.6);
  c.beginPath();c.arc(k==="tube"?14:6,-3,7.5,0,7);c.fillStyle="#9ff7ff";c.fill();xaStroke(c,1.8);c.fillStyle="rgba(255,255,255,.6)";c.beginPath();c.arc((k==="tube"?14:6)-2,-5,2.4,0,7);c.fill();
  /* bolts round the rim */c.fillStyle="rgba(31,42,68,.55)";for(let q=0;q<10;q++){const a=q*Math.PI/5;const rx=k==="ball"?27:k==="tube"?40:29,ry=k==="ball"?27:k==="tube"?19:24;c.beginPath();c.arc(Math.cos(a)*rx,Math.sin(a)*ry,1.3,0,7);c.fill()}
  /* cracks */if(o.crack>0){c.strokeStyle=XA_INK;c.lineWidth=2.2;c.beginPath();const L=o.crack;c.moveTo(-6,-26);c.lineTo(-2,-16*L-8);c.lineTo(-10,-6*L);c.lineTo(-3,6*L);c.moveTo(-10,-6*L);c.lineTo(-20*L,-2);c.stroke();
    if(o.leak){xdBubbles(c,-6,-26,6,t*3,6,60)}}
  /* squeeze arrows: the water pushes in from every side */if(o.sq>0){const n=10;for(let q=0;q<n;q++){const a=q*Math.PI*2/n,R=(k==="tube"?54:44)+4,L=8+o.sq*22;c.save();c.rotate(a);c.translate(R+L,0);c.globalAlpha=.35+o.sq*.6;c.fillStyle="#bff4ff";c.strokeStyle=XA_INK;c.lineWidth=1.4;c.beginPath();c.moveTo(-L,0);c.lineTo(-L+8,-5);c.lineTo(-L+8,-2);c.lineTo(0,-2);c.lineTo(0,2);c.lineTo(-L+8,2);c.lineTo(-L+8,5);c.closePath();c.fill();c.stroke();c.restore()}}
  c.restore()}
function drawDHull(){const c=g,T=performance.now()/1000,J=DHT[DH.ti],r=DH.res,a=DH.a,cf=DH.run?r:{sh:DH.sh,wall:DH.wall};
  xdSea(c,640,400,{t:T,top:.1,bot:1,snow:30});
  /* rocky wall on the right with a reef near the top and the trench far below */xdCliff(c,[[640,120],[612,150],[618,210],[600,260],[612,330],[596,400]],640,400,"#3d4f7a",4);
  xdCoral(c,606,212,.6,"fan","#ff8a6b");xdCoral(c,612,160,.5,"branch","#ff7a8a");xdKelp(c,604,262,40,T,"#2e9e5b");
  /* depth ruler */const RX=352;xaRR(c,RX-8,DHY0-6,22,1000*DHPX+12,8,"rgba(255,253,245,.9)",2);for(let m=0;m<=1000;m+=100){const y=dhY(m);c.fillStyle=XINK;c.fillRect(RX-6,y-1,m%500?8:12,2);if(m%200===0)xt(m+" m",RX+18,y+4,10,"#e6f7ff","left",1)}
  /* target line */const ty=dhY(J.depth);c.setLineDash([7,5]);c.strokeStyle="#ff6b4a";c.lineWidth=3;c.beginPath();c.moveTo(RX+6,ty);c.lineTo(596,ty);c.stroke();c.setLineDash([]);
  xdPlate(c,500,ty-28,92,22,`${J.depth===300?"Reef":"Trench"}: ${J.depth} m`,11,"#ffe8e0","#c1440e");
  /* this hull's safe depth marker */const safe=dhSafe(cf.sh,cf.wall),sy=dhY(Math.min(1000,safe));c.beginPath();c.moveTo(RX-10,sy);c.lineTo(RX-20,sy-7);c.lineTo(RX-20,sy+7);c.closePath();c.fillStyle=safe>=J.depth?"#22c3a6":"#ffc93c";c.fill();xaStroke(c,1.6);
  /* hull position */let depth=0,crack=0,leak=false,floats=0,lift=0,sq=0,bob=Math.sin(T*1.5)*2;
  if(DH.run){const stop=r.why==="crack"?r.safe:J.depth,dA=.5*stop/J.depth;
    if(a<dA){depth=stop*xdE(a/dA)}else if(r.why==="crack"){const u=xdC((a-dA)/.15);depth=stop;crack=u;leak=a<dA+.35;if(a>dA+.3)depth=stop*(1-xdE(xdC((a-dA-.3)/(1-dA-.3))))}
    else{depth=J.depth;floats=xdC((a-.55)/.12);if(a>.68){if(r.why==="heavy"){depth=J.depth-Math.max(0,Math.sin((a-.68)*40))*6*(a<.8?1:0);if(a>.82)depth=J.depth*(1-xdE(xdC((a-.82)/.18)))}else depth=J.depth*(1-xdE(xdC((a-.68)/.32)))}}
    sq=depth/1000}
  else if(DH.ok){depth=0;floats=1}
  const hy=dhY(depth)+(DH.run?0:bob);
  /* winch cable from above */c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=2;c.beginPath();c.moveTo(DHX,60);c.lineTo(DHX,hy-(DHS[cf.sh].k==="ball"?30:24));c.stroke();
  dhHull(c,DHX,hy,DHS[cf.sh].k,cf.wall,{t:T,crack,leak,floats,sq});
  if(DH.run&&r.why==="heavy"&&a>.68&&a<.84)xdPlate(c,DHX-60,hy+40,120,22,"too heavy to float!",11,"#ffe8e0","#c1440e");
  if(DH.run&&r.why==="crack"&&a>.3&&crack>0&&a<.8)xdPlate(c,DHX-40,hy+40,80,22,"CRACK!",12,"#ffe8e0","#c1440e");
  /* Gizmo's build panel on the left */xaRR(c,10,96,322,296,16,"rgba(255,253,245,.96)",2.5);xt(`Test ${DH.ti+1} of 2: ${J.n}`,22,118,13,XINK,"left",1);
  xaRR(c,20,126,302,22,7,"#eef2f8",1.5);xt(`Needs: safe to ${J.depth} m and ${DHMAXW} tonnes or less`,30,141,11,XINK,"left",1);
  xt("Shape",22,170,12,XINK,"left",1);DHS.forEach((S,i)=>{const bx=78+i*82;xaRR(c,bx,156,74,58,10,cf.sh===i?"#fff3b0":"#f4f6fb",cf.sh===i?2.6:1.6);c.save();c.translate(bx+37,180);c.scale(.42,.42);dhShapePath(c,S.k,1);xaFillShade(c,"#aab3c6",-44,44,-30,30);xaStroke(c,4);c.restore();xt(`${S.n} ×${S.f}`,bx+37,208,10.5,XINK,"center",1)});
  xt("Wall",22,240,12,XINK,"left",1);for(let w=1;w<=5;w++){const bx=78+(w-1)*48;xaRR(c,bx,226,42,24,6,w<=cf.wall?"#aab3c6":"#f4f6fb",w===cf.wall?2.6:1.4);xt(w+" cm",bx+21,242,10,XINK,"center",1)}
  /* the sum */xaRR(c,20,262,302,30,8,safe>=J.depth?"#d8fff1":"#ffe8e0",2);xt(`Safe depth = 100 m × ${DHS[cf.sh].f} × ${cf.wall} = ${safe} m`,171,282,12.5,XINK,"center",1);
  /* weight meter with the green zone */const W=cf.wall;xt("Weight",22,320,12,XINK,"left",1);const bx=78,bw=232;xaRR(c,bx,308,bw,16,8,"#e9edf5",2);c.save();c.beginPath();c.roundRect(bx,308,bw,16,8);c.clip();c.fillStyle="rgba(34,195,166,.55)";c.fillRect(bx,308,bw*DHMAXW/6,16);c.restore();c.beginPath();c.roundRect(bx,308,bw,16,8);xaStroke(c,2);
  for(let q=0;q<=6;q++){xt(String(q),bx+bw*q/6,338,9.5,"#5a6278","center")}const vx=bx+bw*W/6;c.beginPath();c.moveTo(vx,304);c.lineTo(vx-6,296);c.lineTo(vx+6,296);c.closePath();c.fillStyle="#ff6b4a";c.fill();xaStroke(c,1.5);c.fillStyle=XINK;c.fillRect(vx-1.5,305,3,22);
  xt(`${W} tonne${W>1?"s":""} (floats lift up to ${DHMAXW})`,171,358,11,W<=DHMAXW?"#1d8a5a":"#c1440e","center",1);
  xt("Each cm of wall weighs 1 tonne.",171,378,10.5,"#5a6278","center");
  const msg=DH.run?(a<.45?"Down it goes... the water squeezes harder the deeper it gets.":r.why==="crack"?"Uh oh...":a<.68?"It made it! Now the float test...":r.why?"Hmm, it's not coming up...":"Up it floats!"):DH.tip||`Before anyone goes down, let's build a hull that the deep water can't squash. Pick a shape and a wall, then press Test dive.`;
  xbubble(msg,10,8,620,xdBub(DH.run,DH.tip,DH.ok||/held/.test(DH.tip)));
  xchips([`Test ${DH.ti+1}: ${J.depth} m`,`${DHS[cf.sh].n}, ${cf.wall} cm wall`,`Safe to ${safe} m`,`Weight ${W} t`,`Failed tests: ${DH.fails}`])}
XD.dhull=()=>{drawDHull();xstars(LV[cur])};
XL.push(xdM({id:"deep-1",sn:1,k:"dhull",n:"Build the Puffer's hull",
 say:()=>"Gizmo here! Deep down, the water presses on everything really hard. The Puffer needs a hull that won't crack, but isn't too heavy to float back up. Let's build one and test it!",
 hint:()=>DH.ti===0?"Try a tube (×2) with a 2 cm wall: 100 × 2 × 2 = 400 m. That's deeper than 300 m, and only 2 tonnes.":"You need 800 m or more, with 4 cm of wall or less. A ball is the strongest shape (×3): 100 × 3 × 3 = 900 m with only 3 tonnes of wall.",
 fact:"The deeper you dive, the harder the water squeezes. At 800 m it pushes on every bit of the hull about 80 times harder than the air does! A <b>ball</b> is the strongest shape because the squeeze spreads out evenly all the way round. That's why real deep-sea subs have round cabins.",
 bonusName:"the lightest trench hull",
 init(){Object.assign(DH,{ti:0,sh:0,wall:1,run:false,a:0,res:null,tip:"",cracks:0,fails:0,runs:0,done:[],ok:false})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Shape</p><div class="row" style="margin-bottom:10px">${DHS.map((S,i)=>`<button class="btn" id="dhS${i}">${S.n} ×${S.f}</button>`).join("")}</div>
  <p style="margin:0 0 6px;font-weight:800">Wall thickness</p><div class="row" style="margin-bottom:12px;flex-wrap:wrap">${[1,2,3,4,5].map(w=>`<button class="btn" id="dhW${w}">${w} cm</button>`).join("")}</div>
  <div class="row"><button class="btn go" id="dhGo">Test dive</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const ch=()=>{DH.tip="";DH.res=null;snd("click");dhUI();tick()};DHS.forEach((S,i)=>$("dhS"+i).onclick=()=>{if(DH.run||DH.ok)return;DH.sh=i;ch()});
   for(let w=1;w<=5;w++)$("dhW"+w).onclick=()=>{if(DH.run||DH.ok)return;DH.wall=w;ch()};$("dhGo").onclick=dhRun;cv.onclick=null;cv.onmousemove=null;cv.style.cursor="";dhUI()},
 step(dt){if(DH.run){DH.a=Math.min(1,DH.a+dt/4.6);if(DH.a>=1)dhEnd()}return true},
 checks:()=>DHT.map((J,k)=>({t:`${J.n} (${J.depth} m)`,ok:DH.done.length>k})),
 bonus:()=>({t:"Bonus star: pass the trench test with a hull of 3 tonnes or less",ok:DH.ok&&!!DH.done[1]&&DH.done[1].wall<=3}),
 result:()=>{const d=DH.done[1]||{sh:2,wall:3,safe:900};return{sh:DHS[d.sh].k,wall:d.wall,safe:d.safe,w:d.wall,fails:DH.fails}},
 report:r=>`The Puffer has a ${r.sh} hull with ${r.wall} cm walls: safe to ${r.safe} m, and light enough (${r.w} tonnes) to float back up.`}));
xGo();
