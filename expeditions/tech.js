/* Tech Tower (Pixel): its stages in the six Expeditions. Loaded by tech/index.html only when Mission Control opens a stage. */
const xMini=h=>{$("miniPix").innerHTML=pix(h)};
/* Mars stage 5: Phone home (Pixel) */
const XHPOT=xn(XC0.pot,1,31,10),XHKG=xn(XC0.kg,1,31,19);
const XHV=[16,8,4,2,1];
const XH={on:[0,0,0,0,0],i:0,ph:1,run:false,sent:null,bad:0,tip:"",msgs:[]};
const xhVal=()=>XH.on.reduce((a,b,k)=>a+(b?XHV[k]:0),0);
const XHT=[{n:"Potatoes grown",v:XHPOT,w:"POTATOES"},{n:"Crate weight in kg",v:XHKG,w:"CRATE KG"}];
function xhToggle(k){if(XH.run||XH.i>=XHT.length)return;XH.on[k]^=1;XH.tip="";snd("click");xhUI();tick()}
function xhSend(){if(XH.run||XH.i>=XHT.length)return;XS.tries++;XH.sent=xhVal();XH.run=true;XH.ph=0;XH.tip="";snd("click");$("xhGo").disabled=true;tick()}
function xhJudge(){XH.run=false;$("xhGo").disabled=false;const t=XHT[XH.i],v=XH.sent;
  if(v===t.v){XH.msgs.push(`${t.w}: ${v}`);XH.i++;XH.on=[0,0,0,0,0];XH.tip=XH.i<XHT.length?`Earth says: "Got it, ${v}!" Now send the next number.`:`Earth says: "Got both numbers. Well done, Mars crew!"`;snd("ok");xhUI()}
  else{XH.bad++;const d=v-t.v;XH.tip=`Earth got ${v}, but the answer is ${t.v}. That's ${Math.abs(d)} too ${d>0?"many":"few"}. `+(d>0?"Switch a bulb off.":"Switch another bulb on.");snd("buzz")}}
function xhUI(){const b=$("xhB");if(!b)return;b.querySelectorAll("[data-k]").forEach(el=>{const k=+el.dataset.k;el.classList.toggle("on",!!XH.on[k]);el.textContent=XHV[k]+(XH.on[k]?" on":" off")})}
function drawXPhone(){const c=g,T=performance.now()/1000;
  xaMars(c,640,400,252,{night:true,t:T,pebbles:24,seed:8});
  xaPlanet(c,556,70,34,"earth");xt("EARTH",556,124,13,"#cfe6ff","center");
  /* the camp on the horizon */
  xaDome(c,380,256,34,1,{t:T});xaRocket(c,446,254,.32,{legs:1});
  /* dish and cable */
  c.strokeStyle=XINK;c.lineWidth=5;c.beginPath();c.moveTo(560,272);c.quadraticCurveTo(580,262,592,252);c.stroke();c.strokeStyle="#5a6278";c.lineWidth=2.5;c.stroke();
  xaDish(c,596,254,1.15,1,{aim:-.12,t:T});
  if(XH.run)xaSignal(c,590,180,560,110,XH.ph,5);
  /* message screen */
  xaRR(c,164,144,312,76,14,"#3a4256",3);xaRR(c,174,152,292,60,8,"#0f1a2e",2);c.fillStyle="rgba(159,247,255,.06)";for(let y=154;y<212;y+=4)c.fillRect(176,y,288,1.5);
  const t=XHT[Math.min(XH.i,XHT.length-1)];
  xt(XH.i<XHT.length?`SEND: ${t.n}`:"ALL MESSAGES SENT",186,174,13,"#9ff7ff");xt(XH.i<XHT.length?`${t.w} = ${t.v}`:XH.msgs.join("   "),186,202,20,"#fff","left",1);
  /* bulb panel */
  xaRR(c,48,262,544,128,16,"#5a6278",3);xaRR(c,58,270,524,110,10,"#454d66",0);c.strokeStyle="rgba(255,255,255,.12)";c.lineWidth=2;c.beginPath();c.moveTo(70,272);c.lineTo(570,272);c.stroke();
  c.strokeStyle="#2b3141";c.lineWidth=3;c.beginPath();c.moveTo(120,364);c.lineTo(520,364);c.stroke();
  XHV.forEach((v,k)=>{const x=120+k*100,y=312,on=XH.on[k]&&XH.i<XHT.length;
    if(on)xaGlow(c,x,y,58,"rgba(255,220,80,.55)");
    xaRR(c,x-12,y+26,24,8,2,"#cfd6e4",2);xaRR(c,x-10,y+33,20,7,2,"#aeb6c8",2);xaRR(c,x-7,y+39,14,8,3,"#3a4256",2);
    c.beginPath();c.arc(x,y,28,Math.PI*.72,Math.PI*2.28);c.lineTo(x+12,y+26);c.lineTo(x-12,y+26);c.closePath();
    const bg=c.createRadialGradient(x-8,y-10,2,x,y,30);if(on){bg.addColorStop(0,"#fffbe0");bg.addColorStop(1,"#ffd23f")}else{bg.addColorStop(0,"rgba(210,225,255,.55)");bg.addColorStop(1,"rgba(120,135,170,.55)")}c.fillStyle=bg;c.fill();xaStroke(c,3);
    if(!on){c.strokeStyle="#8d96ab";c.lineWidth=2;c.beginPath();c.moveTo(x-6,y+24);c.lineTo(x-6,y+8);c.lineTo(x-3,y+3);c.lineTo(x,y+8);c.lineTo(x+3,y+3);c.lineTo(x+6,y+8);c.lineTo(x+6,y+24);c.stroke()}
    c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=3;c.beginPath();c.arc(x,y,21,3.5,4.3);c.stroke();
    xt(v+"",x,y-2,20,on?XINK:"#fff","center",1)});
  xt(`Bulbs add up to: ${xhVal()}`,320,382,15,"#fff","center");
  const msg=XH.run?"Sending to Earth...":XH.tip||"Switch bulbs on so they add up to the number, then press Send!";
  xbubble(msg,12,12,480,XH.run?"#fff8d6":XH.tip?(XH.tip.startsWith("Earth says")?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Binary: ${XH.on.join("")}`,`Number: ${xhVal()}`,`Message ${Math.min(XH.i+1,2)} of 2`]);}
XD.xphone=()=>{drawXPhone();xstars(LV[cur])};
const XL=[{id:"mars-5",sn:5,k:"xphone",n:"Phone home",
 say:()=>"Pixel here, radio officer! Earth is waiting for news. Our radio sends numbers as light bulbs: each bulb is worth 16, 8, 4, 2 or 1. Switch bulbs on to make the number, then press Send!",
 hint:()=>{const sum=v=>XHV.filter(b=>v&b).join(" + ");return `${XHPOT} = ${sum(XHPOT)}. ${XHKG} = ${sum(XHKG)}.`},
 fact:"Spacecraft talk to Earth in <b>binary</b>, the same ones and zeros your computer uses. Every photo a Mars rover sends home travels as a long string of bits!",
 bonusName:"no wrong messages",
 init(){Object.assign(XH,{on:[0,0,0,0,0],i:0,ph:1,run:false,sent:null,bad:0,tip:"",msgs:[]})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Tap a bulb to switch it</p><div class="row" id="xhB" style="margin-bottom:12px">${XHV.map((v,k)=>`<button class="btn" data-k="${k}" style="min-width:58px;padding:10px 12px"></button>`).join("")}</div><div class="row"><button class="btn go" id="xhGo">Send!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("xhB").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>xhToggle(+b.dataset.k));$("xhGo").onclick=xhSend;xhUI();
   cv.onclick=e=>{const L=LV[cur];if(!L||L.k!=="xphone")return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*640/r.width,y=(e.clientY-r.top)*400/r.height;XHV.forEach((v,k)=>{if(Math.hypot(x-(120+k*100),y-318)<36)xhToggle(k)})}},
 step(dt){if(!XH.run)return false;XH.ph=Math.min(1,XH.ph+dt/1.6);if(XH.ph>=1)xhJudge();return true},
 checks:()=>[{t:`Send the potato count (${XHPOT})`,ok:XH.i>0},{t:`Send the crate weight (${XHKG} kg)`,ok:XH.i>1}],
 bonus:()=>({t:"Bonus star: send both with no wrong messages",ok:XH.i>1&&XH.bad===0}),
 result:()=>({sent:2,bad:XH.bad}),
 report:()=>`Earth got your message: ${XHPOT} potatoes grown and a ${XHKG} kg crate delivered. Mission accomplished!`}];

/* Volcano stage 5: Send the all-clear code (Pixel). A shift (Caesar) code wheel. */
const VCK=xn(XC0.hrs,3,6,5),VCRADIO=xb(XC0.radio),VCAB="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const VCSP=["BEACH","FIELD","HILL"],VCSX=[96,300,520];
const vcShift=(t,k)=>t.split("").map(ch=>{const i=VCAB.indexOf(ch);return i<0?ch:VCAB[(i+k+26*4)%26]}).join("");
const VC={ph:"decode",w:0,spot:-1,want:0,typed:"",bad:0,tip:"",run:false,a:1,flag:-1,sent:"",reply:"ALL SAFE"};
const vcMsg=()=>"LAND ON THE "+VCSP[VC.want];
function vcTurn(d){if(VC.run||VC.ph==="done")return;VC.w=(VC.w+d+26)%26;snd("click");vcUI();tick()}
function vcPick(i){if(VC.run||VC.ph!=="decode")return;VC.spot=i;VC.tip="";snd("click");vcUI();tick()}
function vcPlace(){if(VC.run||VC.ph!=="decode")return;if(VC.spot<0){VC.tip="Tap a landing spot on the map first: the beach, the field or the hill.";snd("buzz");tick();return}XS.tries++;VC.run=true;VC.a=0;VC.tip="";snd("click");vcUI();tick()}
function vcKey(ch){if(VC.run||VC.ph!=="encode")return;const plainLen=VC.reply.replace(/ /g,"").length;if(ch==="DEL"){VC.typed=VC.typed.slice(0,-1)}else if(VC.typed.length<plainLen)VC.typed+=ch;VC.tip="";snd("click");tick()}
function vcSend(){if(VC.run||VC.ph!=="encode")return;const need=VC.reply.replace(/ /g,"").length;if(VC.typed.length<need){VC.tip=`The reply needs ${need} coded letters. You've typed ${VC.typed.length}.`;snd("buzz");tick();return}XS.tries++;VC.run=true;VC.a=0;VC.tip="";snd("click");vcUI();tick()}
function vcJudge(){VC.run=false;
  if(VC.ph==="decode"){if(VC.spot===VC.want){VC.flag=VC.spot;VC.ph="encode";VC.tip=`Flag placed on the ${VCSP[VC.spot].toLowerCase()}! Now code our reply, ALL SAFE, with the key ${VCK} and press Send.`;snd("ok")}
    else{VC.bad++;VC.tip=`The pilot's message doesn't say ${VCSP[VC.spot]}. Turn the wheel to the key, ${VCK}, and read each letter ${VCK} steps back.`;snd("buzz")}}
  else{const want=vcShift(VC.reply.replace(/ /g,""),VCK),got=VC.typed;let k=-1;for(let i=0;i<want.length;i++)if(want[i]!==got[i]){k=i;break}
    if(k<0){VC.ph="done";VC.sent=got;VC.tip=`The pilot radios back: "Message received! ALL SAFE! See you on the ${VCSP[VC.want].toLowerCase()}!"`;snd("ok")}
    else{VC.bad++;const pl=VC.reply.replace(/ /g,"")[k];VC.tip=`Letter ${k+1} is wrong. ${pl} moved ${VCK} steps forward is ${want[k]}, not ${got[k]}. Fix it and send again.`;snd("buzz")}}
  vcUI()}
function vcUI(){const sp=$("vcSpots"),kb=$("vcKeys"),pl=$("vcPlace"),se=$("vcSend");if(!sp)return;sp.hidden=VC.ph!=="decode";pl.hidden=VC.ph!=="decode";kb.hidden=VC.ph!=="encode";se.hidden=VC.ph!=="encode";$("vcDel").hidden=VC.ph!=="encode";
  sp.querySelectorAll("[data-s]").forEach(b=>{const on=+b.dataset.s===VC.spot;b.style.background=on?"#ffc93c":""});$("o-vcw").textContent=VC.w}
function vcBox(ch,x,y,w,col,tc,sz){xaRR(g,x,y,w,30,6,col,2);xt(ch,x+w/2,y+21,sz||18,tc||XINK,"center",1)}
function drawVCode(){const c=g,T=performance.now()/1000,done=VC.ph==="done";
  /* Safe Hill scene */xvSky(c,640,170,{sun:[600,42]});xvVolcano(c,590,148,150,76,{t:T,puff:done?.12:.3,glow:done?0:.2,seed:7});xvSea(c,640,140,170,T);
  c.beginPath();c.moveTo(0,170);c.lineTo(0,132);c.quadraticCurveTo(180,108,330,124);c.quadraticCurveTo(470,136,640,140);c.lineTo(640,170);c.closePath();const hg=c.createLinearGradient(0,110,0,170);hg.addColorStop(0,"#8fd06e");hg.addColorStop(1,"#5c9e48");c.fillStyle=hg;c.fill();c.lineWidth=3;c.strokeStyle=XINK;c.stroke();
  /* the beach strip */c.fillStyle="#f2dca0";c.beginPath();c.moveTo(0,160);c.quadraticCurveTo(100,150,190,158);c.lineTo(190,170);c.lineTo(0,170);c.fill();
  /* shelter tents and villagers */[[402,134,"#22c3a6"],[440,136,"#ff9f1c"]].forEach(([x,y,col])=>{c.beginPath();c.moveTo(x-20,y);c.lineTo(x,y-26);c.lineTo(x+20,y);c.closePath();xaFillShade(c,col,x-20,x+20,y-26,y);xaStroke(c,2)});
  for(let j=0;j<5;j++)xvPerson(c,372+j*12-(j>2?0:0),140+(j%2)*3,.42,{shirt:["#ff6b6b","#7b5cff","#22c3a6","#ffc93c","#4cc9f0"][j],skin:XV_SKIN[j],kind:j===2?"child":"adult",wave:done,t:T+j});xvGoat(c,466,142,.45,{});
  if(VCRADIO){xaRR(c,354,140,16,11,3,"#ff9f1c",1.5);c.strokeStyle=XINK;c.lineWidth=1.5;c.beginPath();c.moveTo(366,140);c.lineTo(370,132);c.stroke()}
  /* landing spots */VCSP.forEach((nm,i)=>{const x=VCSX[i],y=i===2?132:i===1?126:160,sel=VC.spot===i&&VC.ph==="decode";c.save();c.setLineDash([5,4]);c.strokeStyle=sel?"#ffc93c":"rgba(255,255,255,.8)";c.lineWidth=sel?3.5:2;c.beginPath();c.ellipse(x,y,30,8,0,0,7);c.stroke();c.restore();if(sel){c.fillStyle="rgba(255,201,60,.3)";c.beginPath();c.ellipse(x,y,30,8,0,0,7);c.fill()}
    if(VC.flag===i){xaRR(c,x-1,y-40,3,40,1,"#9aa3b8",1.2);c.beginPath();c.moveTo(x+2,y-40);c.lineTo(x+26,y-33);c.lineTo(x+2,y-26);c.closePath();c.fillStyle="#ff4d3d";c.fill();xaStroke(c,1.6);c.beginPath();c.ellipse(x,y,22,6,0,0,7);c.strokeStyle="#fff";c.lineWidth=3;c.stroke();c.fillStyle=XINK;c.font="900 9px Nunito";c.textAlign="center";c.fillText("H",x,y+3);c.textAlign="left"}
    xaSign(c,x+38,y+4,nm,.75)});
  /* helicopter */const hx=done?VCSX[VC.want]+Math.sin(T)*4:540+Math.sin(T*.6)*50,hy=done?84:44+Math.sin(T*1.3)*6;xvHeli(c,hx,hy,.6,T,{dir:1});
  /* panels */const pg=c.createLinearGradient(0,170,0,400);pg.addColorStop(0,"#2b3a73");pg.addColorStop(1,"#1d2752");c.fillStyle=pg;c.fillRect(0,170,640,230);c.fillStyle=XINK;c.fillRect(0,168,640,3);
  /* code wheel */const cx=128,cy=286,R1=100,R2=74;c.beginPath();c.arc(cx,cy,R1+4,0,7);xaFillShade(c,"#fffdf5",cx-R1,cx+R1,cy-R1,cy+R1,"rgba(31,42,68,.1)",0);xaStroke(c,3);
  c.beginPath();c.arc(cx,cy,R2+8,0,7);c.fillStyle="#ffe9a8";c.fill();xaStroke(c,2.5);c.beginPath();c.arc(cx,cy,R2-22,0,7);c.fillStyle="#4cc9f0";c.fill();xaStroke(c,2.5);
  for(let i=0;i<26;i++){const a=-Math.PI/2+i*Math.PI*2/26,top=i===0;c.save();c.translate(cx+Math.cos(a)*(R1-11),cy+Math.sin(a)*(R1-11));c.rotate(a+Math.PI/2);xt(VCAB[i],0,5,top?15:12,top?"#c1440e":XINK,"center",1);c.restore();
    c.save();c.translate(cx+Math.cos(a)*(R2-6),cy+Math.sin(a)*(R2-6));c.rotate(a+Math.PI/2);xt(VCAB[(i+VC.w)%26],0,5,top?15:12,top?"#c1440e":"#5a6278","center",1);c.restore()}
  c.beginPath();c.moveTo(cx-12,cy-R1-8);c.lineTo(cx+12,cy-R1-8);c.lineTo(cx,cy-R2+8);c.closePath();c.fillStyle="rgba(255,77,61,.25)";c.fill();c.strokeStyle="#ff4d3d";c.lineWidth=2;c.stroke();
  xt("Shift",cx,cy-4,12,"#fff","center",1);xt(VC.w+"",cx,cy+20,24,"#fff","center",1);
  /* radio panel */xaRR(c,256,180,374,212,14,"#5a6278",3);xaRR(c,266,190,354,192,10,"#0f1a2e",2);c.fillStyle="rgba(159,247,255,.05)";for(let y=192;y<380;y+=4)c.fillRect(268,y,350,1.5);
  xt(`SECRET KEY: ${VCK}`,280,212,13,"#ffd166");xt(VC.ph==="decode"?"FROM THE PILOT (coded):":"YOUR REPLY:",280,234,12,"#9ff7ff");
  if(VC.ph==="decode"){const coded=vcShift(vcMsg(),VCK),bw=19;const lines=coded.split(" ");let x=280,y=242;coded.split("").forEach((ch,i)=>{if(ch===" "){x+=10;return}vcBox(ch,x,y,bw-2,"#fff8d6",XINK,14);vcBox(vcShift(ch,-VC.w),x,y+62,bw-2,"#dff7ff",XINK,14);x+=bw});xt(`Each letter moved back ${VC.w}:`,280,292,12,"#9ff7ff");}
  else{const plain=VC.reply,bw=34;let x=280,y=244,n=0;plain.split("").forEach(ch=>{if(ch===" "){x+=16;return}vcBox(ch,x,y,bw-4,"#fff8d6");const t=VC.typed[n]||"";vcBox(t,x,y+62,bw-4,t?"#dff7ff":"#3a4256",XINK);n++;x+=bw});
    xt(`Coded with key ${VCK}: move each letter ${VCK} forward`,280,294,12,"#9ff7ff");if(done)xt("SENT!",600,374,14,"#7dffb0","right",1)}
  const msg=VC.run?(VC.ph==="decode"?"Placing the landing flag...":"Sending the code..."):VC.tip||(VC.ph==="encode"?`With the wheel on ${VCK}, find each letter of ALL SAFE on the outside ring and type the letter just inside it. Then press Send!`:"Turn the wheel to the secret key to read the pilot's message. Then tap where to land and press Place flag!");
  xbubble(msg,10,8,430,VC.run?"#fff8d6":VC.tip?(/^Flag|^The pilot radios/.test(VC.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Secret key: ${VCK}`,`Wheel shift: ${VC.w}`,VC.ph==="decode"?"Step 1 of 2: read the message":"Step 2 of 2: code the reply",`Wrong tries: ${VC.bad}`]);}
XD.vcode=()=>{drawVCode();xstars(LV[cur])};
XL.push(xvM({id:"volc-5",sn:5,k:"vcode",n:"Send the all-clear code",
 say:()=>`Pixel here, radio officer! A rescue helicopter is coming with food and doctors. We talk in a secret shift code, and today's key is ${VCK}: the hours of warning Fizz gave us. Read the pilot's message, then send our all-clear!`+(VCRADIO?" Thanks to your new radio, the signal is crystal clear.":""),
 hint:()=>VC.ph==="decode"?`Press ▶ until the wheel says shift ${VCK}. The blue row then shows the real message.`:`With shift ${VCK}, find each letter of ALL SAFE on the outside of the wheel and type the letter just inside it. A becomes ${vcShift("A",VCK)}.`,
 fact:"This is a <b>shift code</b>, also called a Caesar cipher. Both sides must know the same <b>key</b>. Real rescue teams use codes and call signs so their messages are short and clear.",
 bonusName:"no wrong tries",
 init(){Object.assign(VC,{ph:"decode",w:0,spot:-1,want:Math.floor(Math.random()*3),typed:"",bad:0,tip:"",run:false,a:1,flag:-1,sent:""})},
 ui:()=>`<div class="row" style="margin:0 0 12px;align-items:center"><button class="btn" id="vcL" aria-label="Turn the wheel back">◀</button><b style="min-width:84px;text-align:center">Shift <output id="o-vcw"></output></b><button class="btn" id="vcR" aria-label="Turn the wheel forward">▶</button></div>
  <div class="row" id="vcSpots" style="margin:0 0 12px">${VCSP.map((s,i)=>`<button class="btn" data-s="${i}">${s[0]+s.slice(1).toLowerCase()}</button>`).join("")}</div>
  <div id="vcKeys" hidden style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin:0 0 12px">${VCAB.split("").map(ch=>`<button class="btn" data-k="${ch}" style="min-height:42px;padding:4px;font-size:16px">${ch}</button>`).join("")}</div>
  <div class="row"><button class="btn go" id="vcPlace">Place flag!</button><button class="btn go" id="vcSend" hidden>Send!</button><button class="btn" id="vcDel" hidden>Delete</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("vcL").onclick=()=>vcTurn(-1);$("vcR").onclick=()=>vcTurn(1);$("vcSpots").querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>vcPick(+b.dataset.s));$("vcKeys").querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>vcKey(b.dataset.k));
   $("vcPlace").onclick=vcPlace;$("vcSend").onclick=vcSend;$("vcDel").onclick=()=>vcKey("DEL");vcUI();
   cv.onclick=e=>{const L=LV[cur];if(!L||L.k!=="vcode")return;const[x,y]=xvTap(e);if(y<170&&VC.ph==="decode"){let b=-1,bd=1e9;VCSX.forEach((sx,i)=>{const d=Math.abs(x-sx);if(d<bd){bd=d;b=i}});if(bd<90)vcPick(b)}else if(Math.hypot(x-128,y-286)<104)vcTurn(x<128?-1:1)}},
 step(dt){if(VC.run){VC.a=Math.min(1,VC.a+dt/1.2);if(VC.a>=1)vcJudge()}return true},
 checks:()=>[{t:"Read the pilot's message and place the landing flag",ok:VC.ph!=="decode"},{t:"Send ALL SAFE in code",ok:VC.ph==="done"}],
 bonus:()=>({t:"Bonus star: no wrong tries",ok:VC.ph==="done"&&VC.bad===0}),
 result:()=>({key:VCK,spot:VCSP[VC.want].toLowerCase(),code:VC.sent,bad:VC.bad}),
 report:r=>`The helicopter got the all-clear, ${r.code}, and is landing on the ${r.spot}. Mission accomplished!`}));

/* Storm stage 4: Program the flood defences (Pixel). Logic gates: AND, OR and NOT on each sensor. */
const TSPUMP=xb(XC0.pump);
const TSD=[{k:"gate",n:"Harbor gate",a:"Big waves",b:"Strong wind",on:"closes",off:"stays open",onP:"closed",offP:"stayed open",ay:"big waves",an:"a calm sea",by:"strong wind",bn:"light wind",want:(a,b)=>a||b,
    nudge:"The harbor gate must close if EITHER sensor says yes."},
  {k:"pump",n:"Street pump",a:"Water in street",b:"Power is on",on:"runs",off:"stays off",onP:"run",offP:"stayed off",ay:"water in the street",an:"a dry street",by:"power on",bn:"no power",want:(a,b)=>a&&b,
    nudge:"The pump should only run when BOTH sensors say yes: water to pump, and power to run it."},
  {k:"tunnel",n:"Tunnel door",a:"High water",b:"Car in tunnel",on:"closes",off:"stays open",onP:"closed",offP:"stayed open",ay:"high water",an:"low water",by:"a car in the tunnel",bn:"no car inside",want:(a,b)=>a&&!b,
    nudge:"The door should close when the water is high and there is NOT a car inside. A NOT flips a sensor's answer from yes to no."}];
const TSC=[[0,0],[1,0],[0,1],[1,1]];
const TS={di:0,gate:"and",na:false,nb:false,run:false,ci:-1,ct:0,res:[],tip:"",fails:0,firstFail:[0,0,0],done:false,tests:0,okFlash:0};
const tsOut=(a,b)=>{const x=TS.na?!a:a,y=TS.nb?!b:b;return TS.gate==="and"?x&&y:x||y};
function tsGo(){if(TS.run||TS.done)return;XS.tries++;TS.tests++;Object.assign(TS,{run:true,ci:0,ct:0,res:[],tip:""});snd("click");tsUI();tick()}
function tsEnd(){TS.run=false;const d=TSD[TS.di],bad=TS.res.findIndex(r=>!r.ok);
  if(bad<0){snd("ok");TS.di++;TS.okFlash=1;if(TS.di>=TSD.length){TS.done=true;TS.tip="All three flood defences work in every case! Puffin Point is safe from the water."}
    else{TS.tip=`The ${d.n.toLowerCase()} works in all 4 cases! Next: program the ${TSD[TS.di].n.toLowerCase()}.`;Object.assign(TS,{gate:"and",na:false,nb:false,res:[],ci:-1})}}
  else{TS.fails++;TS.firstFail[TS.di]=1;snd("buzz");const[a,b]=TSC[bad],r=TS.res[bad];
    TS.tip=`Case ${bad+1} has ${a?d.ay:d.an} and ${b?d.by:d.bn}. The ${d.n.toLowerCase()} ${r.got?d.on:d.off}, but it should have ${r.want?d.onP:d.offP}. ${d.nudge}`}
  tsUI()}
function tsUI(){const s=$("tsAnd");if(!s)return;const d=TSD[Math.min(TS.di,2)];$("tsAnd").style.background=TS.gate==="and"?"#ffc93c":"";$("tsOr").style.background=TS.gate==="or"?"#ffc93c":"";
  $("tsNa").textContent=`NOT on “${d.a}”: ${TS.na?"on":"off"}`;$("tsNb").textContent=`NOT on “${d.b}”: ${TS.nb?"on":"off"}`;$("tsNa").style.background=TS.na?"#ff9f1c":"";$("tsNb").style.background=TS.nb?"#ff9f1c":"";
  $("tsDev").textContent=TS.done?"All three devices programmed!":`Device ${TS.di+1} of 3: ${d.n}`;["tsAnd","tsOr","tsNa","tsNb","tsGo"].forEach(id=>$(id).disabled=TS.run||TS.done)}
/* ---- drawing ---- */
function tsLamp(c,x,y,on,col){if(on)xaGlow(c,x,y,20,"rgba(255,240,150,.7)");c.beginPath();c.arc(x,y,9,0,7);c.fillStyle=on?(col||"#7cf29a"):"#3a4256";c.fill();xaStroke(c,2.2)}
function tsGateShape(c,x,y,kind,on){c.beginPath();if(kind==="and"){c.moveTo(x-26,y-24);c.lineTo(x,y-24);c.arc(x,y,24,-Math.PI/2,Math.PI/2);c.lineTo(x-26,y+24);c.closePath()}
  else{c.moveTo(x-30,y-24);c.quadraticCurveTo(x+6,y-24,x+28,y);c.quadraticCurveTo(x+6,y+24,x-30,y+24);c.quadraticCurveTo(x-18,y,x-30,y-24);c.closePath()}
  xaFillShade(c,on?"#ffe28a":"#fffdf5",x-30,x+28,y-24,y+24);xaStroke(c,3);xt(kind.toUpperCase(),x-4,y+5,13,XINK,"center",1)}
function tsNot(c,x,y,on){c.beginPath();c.moveTo(x-12,y-11);c.lineTo(x+8,y);c.lineTo(x-12,y+11);c.closePath();c.fillStyle="#ff9f1c";c.fill();xaStroke(c,2);c.beginPath();c.arc(x+12,y,4,0,7);c.fillStyle="#fff";c.fill();xaStroke(c,2)}
function tsLine(c,x0,y0,x1,y1,on){c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=6;c.strokeStyle=XINK;c.stroke();c.lineWidth=3;c.strokeStyle=on?"#7cf29a":"#8a90a3";c.stroke()}
function tsScene(c,dk,a,b,out,k,T){c.save();c.beginPath();c.roundRect(14,92,288,158,12);c.clip();
  xsSky(c,640,260,{storm:.85});xsRain(c,14,92,288,158,.5,T,.5);
  if(dk==="gate"){xsSea(c,14,170+(a?-14:0),150,100,T,a?1:.3);c.fillStyle="#8a8f9e";c.fillRect(164,160,30,90);xaRR(c,164,160,30,90,2,null,2.5);c.fillStyle="#7aa86a";c.fillRect(194,180,110,70);
    xsGate(c,166,206,26,46,k,"#ffc93c");xsHouse(c,256,212,.55,{col:"#ffd6c2"});
    xaRR(c,236,100,4,60,1,"#9aa3b8",1.5);c.save();c.translate(238,104);c.rotate(b?.05:1.1);for(let q=0;q<4;q++){c.beginPath();c.rect(q*12,-6+q,12,12-q*2);c.fillStyle=q%2?"#fff":"#ff6b3d";c.fill();xaStroke(c,1.4)}c.restore();
    if(a&&k<.5){for(let q=0;q<6;q++){const u=(T*1.2+q/6)%1;c.beginPath();c.arc(170+u*60,150-Math.sin(u*Math.PI)*40+u*50,4,0,7);c.fillStyle=`rgba(200,235,255,${1-u})`;c.fill()}}}
  else if(dk==="pump"){c.fillStyle="#7d8396";c.fillRect(14,200,288,50);c.fillStyle="#9fb0c4";c.fillRect(14,196,288,6);xsHouse(c,70,198,.6,{col:"#bfeaff",roof:"#3a6fd8",lit:b});xsHouse(c,150,198,.55,{col:"#ffe9a8",lit:b});
    if(a){c.fillStyle="rgba(76,160,220,.7)";c.beginPath();c.ellipse(150,228,110-(out?k*60:0),12,0,0,7);c.fill()}
    c.beginPath();c.rect(222,152,58,46);xaFillShade(c,"#cfd6e4",222,280,152,198);xaStroke(c,2.5);xaRR(c,236,166,30,20,4,"#3a4256",2);tsLamp(c,251,176,b,"#ffd23f");
    if(out){for(let q=0;q<5;q++){const u=(T*1.5+q/5)%1;c.beginPath();c.arc(282+u*16,170+u*u*30,3,0,7);c.fillStyle=`rgba(76,201,240,${1-u})`;c.fill()}}xsPole(c,206,198,.6,!b)}
  else{c.fillStyle="#7aa86a";c.fillRect(14,140,288,110);c.beginPath();c.moveTo(80,250);c.lineTo(80,170);c.arc(160,170,80,Math.PI,0);c.lineTo(240,250);c.closePath();xaFillShade(c,"#a8a3a0",80,240,90,250);xaStroke(c,3);
    c.beginPath();c.moveTo(104,250);c.lineTo(104,176);c.arc(160,176,56,Math.PI,0);c.lineTo(216,250);c.closePath();c.fillStyle="#2b2f3a";c.fill();xaStroke(c,2.5);
    if(b){xaRR(c,128,214,64,22,8,"#ff6b6b",2);xaRR(c,140,202,38,16,6,"#bfe6ff",2);[142,180].forEach(wx=>{c.beginPath();c.arc(wx,238,6,0,7);c.fillStyle="#2b2f3a";c.fill();xaStroke(c,1.6)})}
    if(a){c.fillStyle="rgba(76,160,220,.75)";c.fillRect(14,228,90,22);c.fillRect(216,228,86,22);if(k<.5){c.fillRect(104,236,112,14)}}
    const dh=k*130;if(dh>1){c.save();c.beginPath();c.moveTo(104,250);c.lineTo(104,176);c.arc(160,176,56,Math.PI,0);c.lineTo(216,250);c.closePath();c.clip();c.beginPath();c.rect(100,120,120,dh);xaFillShade(c,"#ffc93c",100,220,120,120+dh);c.restore();c.save();c.beginPath();c.rect(104,120,112,dh);c.clip();c.strokeStyle="rgba(31,42,68,.5)";c.lineWidth=3;for(let q=-140;q<120;q+=18){c.beginPath();c.moveTo(104+q,120+dh);c.lineTo(104+q+dh,120);c.stroke()}c.restore();c.lineWidth=3;c.strokeStyle=XINK;c.beginPath();c.moveTo(104,120+dh);c.lineTo(216,120+dh);c.stroke()}
    if(b&&k>.9){c.strokeStyle="#ff4d3d";c.lineWidth=5;c.beginPath();c.moveTo(140,196);c.lineTo(180,236);c.moveTo(180,196);c.lineTo(140,236);c.stroke()}}
  c.restore();xaRR(c,14,92,288,158,12,null,3)}
function drawTStorm(){const c=g,T=performance.now()/1000,di=Math.min(TS.di,2),d=TSD[di];
  const bg=c.createLinearGradient(0,0,0,400);bg.addColorStop(0,"#1b2a52");bg.addColorStop(1,"#26407a");c.fillStyle=bg;c.fillRect(0,0,640,400);
  c.fillStyle="rgba(124,242,154,.06)";for(let x=0;x<640;x+=24)c.fillRect(x,0,1,400);for(let y=0;y<400;y+=24)c.fillRect(0,y,640,1);
  const cs=TS.run&&TS.ci>=0&&TS.ci<4?TSC[TS.ci]:TS.done?[1,0]:[0,0],a=!!cs[0],b=!!cs[1],out=TS.run?tsOut(a,b):TS.done,k=TS.run?Math.min(1,TS.ct*2)*(out?1:0):TS.done&&d.k!=="pump"?1:0;
  tsScene(c,d.k,a,b,out,k,T);xaRR(c,22,98,130,20,6,"#fffdf5",1.5);xt(`${TS.done?3:TS.di+1} of 3: ${d.n}`,87,112,11,XINK,"center",1);
  /* logic board */
  xaRR(c,312,92,318,158,12,"#0f1a2e",3);xaRR(c,320,98,302,20,6,"#3a4256",0);xt(`${d.n} ${d.on} when the output is ON`,471,112,11,"#9ff7ff","center",1);
  const ya=148,yb=212,gx=520,gy=180;xaRR(c,322,ya-14,104,28,8,"#fffdf5",2);xt(d.a,374,ya+4,11,XINK,"center",1);xaRR(c,322,yb-14,104,28,8,"#fffdf5",2);xt(d.b,374,yb+4,11,XINK,"center",1);
  tsLamp(c,438,ya,a);tsLamp(c,438,yb,b);const xa=TS.na?!a:a,xb2=TS.nb?!b:b;
  tsLine(c,448,ya,TS.na?462:gx-26,ya,a);tsLine(c,448,yb,TS.nb?462:gx-26,yb,b);if(TS.na){tsNot(c,474,ya);tsLine(c,490,ya,gx-26,ya,xa)}if(TS.nb){tsNot(c,474,yb);tsLine(c,490,yb,gx-26,yb,xb2)}
  tsLine(c,gx-26,ya,gx-26,gy-12,xa);tsLine(c,gx-26,yb,gx-26,gy+12,xb2);tsGateShape(c,gx,gy,TS.gate,TS.run&&out);tsLine(c,gx+28,gy,600,gy,TS.run&&out);tsLamp(c,608,gy,TS.run&&out,"#ffd23f");
  /* truth table */
  xaRR(c,10,258,620,136,14,"#fffdf5",3);const cx=[60,200,330,450,570];["Case","Sensor: "+d.a,"Sensor: "+d.b,"Should it?","Did it?"].forEach((h,i)=>xt(h,cx[i],280,11,"#5a6278","center",1));
  TSC.forEach(([p,q],i)=>{const y=302+i*23,r=TS.res[i],cur2=TS.run&&TS.ci===i;if(cur2)xaRR(c,18,y-14,604,21,6,"#fff3b0",0);
    xt(String(i+1),cx[0],y+2,13,XINK,"center",1);xt(p?"YES":"no",cx[1],y+2,12,p?"#22a37f":"#8a90a3","center",1);xt(q?"YES":"no",cx[2],y+2,12,q?"#22a37f":"#8a90a3","center",1);
    xt(d.want(p,q)?d.on:d.off,cx[3],y+2,12,XINK,"center");if(r){xt(r.got?d.on:d.off,cx[4]-8,y+2,12,r.ok?"#22a37f":"#e23b2e","center",1);xt(r.ok?"✓":"✗",cx[4]+46,y+3,15,r.ok?"#22a37f":"#e23b2e","center",1)}});
  const msg=TS.run?`Testing case ${TS.ci+1} of 4...`:TS.tip||`Pick a gate for the ${d.n.toLowerCase()}, then test all 4 cases!`;
  xbubble(msg,10,8,620,TS.run?"#fff8d6":TS.tip?(/works|All three/.test(TS.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Devices done: ${Math.min(TS.di,3)} of 3`,`Tests: ${TS.tests}`,`Failed tests: ${TS.fails}`,TSPUMP?"Pump on backup power":"Pump on town power"])}
XD.tstorm=()=>{drawTStorm();xstars(LV[cur])};
XL.push(xsM({id:"storm-4",sn:4,k:"tstorm",n:"Program the flood defences",
 say:()=>`Pixel here! Ziggy is pushing the sea into town. Our flood gate, street pump and tunnel door each have two sensors. Pick the right logic so each one does the right thing in every case!`+(TSPUMP?" Gizmo put the pump on backup power, nice!":""),
 hint:()=>"Read each rule carefully. 'If either one' means OR. 'Only when both' means AND. For the tunnel door, the door must close when the water is high and there is NOT a car inside, so put a NOT on the car sensor and use AND.",
 fact:"<b>Logic gates</b> help machines decide. AND is on only when both inputs are on. OR is on when at least one input is on. NOT flips on to off. Real flood barriers use sensors and logic like this to close by themselves.",
 bonusName:"every device right on its first test",
 init(){Object.assign(TS,{di:0,gate:"and",na:false,nb:false,run:false,ci:-1,ct:0,res:[],tip:"",fails:0,firstFail:[0,0,0],done:false,tests:0})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800" id="tsDev"></p><p style="margin:0 0 6px;font-weight:700;font-size:15px">Gate</p><div class="row" style="margin-bottom:10px"><button class="btn" id="tsAnd">AND</button><button class="btn" id="tsOr">OR</button></div>
  <p style="margin:0 0 6px;font-weight:700;font-size:15px">Flip a sensor</p><div class="row" style="margin-bottom:12px"><button class="btn" id="tsNa"></button><button class="btn" id="tsNb"></button></div>
  <div class="row"><button class="btn go" id="tsGo">Test all 4 cases</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const ch=()=>{if(!TS.run){TS.res=[];TS.tip=""}tsUI();tick()};$("tsAnd").onclick=()=>{if(TS.run)return;TS.gate="and";snd("click");ch()};$("tsOr").onclick=()=>{if(TS.run)return;TS.gate="or";snd("click");ch()};
   $("tsNa").onclick=()=>{if(TS.run)return;TS.na=!TS.na;snd("click");ch()};$("tsNb").onclick=()=>{if(TS.run)return;TS.nb=!TS.nb;snd("click");ch()};$("tsGo").onclick=tsGo;tsUI()},
 step(dt){if(!TS.run)return true;TS.ct+=dt/1.1;if(TS.ct>=1){const[a,b]=TSC[TS.ci],d=TSD[TS.di],got=tsOut(a,b),want=d.want(a,b);TS.res[TS.ci]={got,want,ok:!!got===!!want};snd(got===want?"click":"buzz");TS.ci++;TS.ct=0;if(TS.ci>=4)tsEnd()}return true},
 checks:()=>[{t:"Harbor gate: right in all 4 cases",ok:TS.di>0},{t:"Street pump: right in all 4 cases",ok:TS.di>1},{t:"Tunnel door: right in all 4 cases",ok:TS.di>2}],
 bonus:()=>({t:"Bonus star: every device right on its first test",ok:TS.done&&TS.fails===0}),
 result:()=>({tests:TS.tests,fails:TS.fails}),
 report:r=>`Flood defences programmed in ${r.tests} tests. The harbor gate, street pump and tunnel door all work!`}));

/* Rainforest stage 5: Pack the bird songs (Pixel). Find the repeating pattern in each song and send it as a loop: repeat N times [pattern]. */
const TFC=xn(XC0.count,0,30,8),TFR=xn(XC0.real,1,30,8);
const TFN=[{k:"chirp",n:"chirp",c:"#ffc93c",y:-10},{k:"whistle",n:"whistle",c:"#4cc9f0",y:-4},{k:"trill",n:"trill",c:"#ff7eb6",y:2},{k:"hoot",n:"hoot",c:"#9b7bff",y:10}];
const TFB=[{k:"toucan",n:"Toucan",pool:[[[0,0,3],4],[[0,3],6],[[3,0,0],4]]},{k:"macaw",n:"Scarlet macaw",pool:[[[1,0,0,2],3],[[2,0,1,0],3],[[1,2,2],4]]},{k:"bellbird",n:"Bellbird",pool:[[[0,1,0,2],4],[[1,1,0,3,0],3],[[3,0,3,1],4]]}];
const TF={bi:0,songs:[],pat:[],rep:2,run:false,a:0,mode:"",res:null,tip:"",wrong:0,plays:0,done:[],ok:false};
const tfSong=b=>{const[u,r]=TF.songs[b];const s=[];for(let i=0;i<r;i++)s.push(...u);return s};
const tfMine=()=>{const s=[];for(let i=0;i<TF.rep;i++)s.push(...TF.pat);return s};
function tfTone(n,when){if(ST.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime+(when||0),o=AC.createOscillator(),gn=AC.createGain();o.connect(gn);gn.connect(AC.destination);
  const f=[1568,1046,1760,392][n],d=[.09,.26,.22,.24][n];o.type=n===3?"sine":"triangle";o.frequency.setValueAtTime(f,t0);if(n===1)o.frequency.linearRampToValueAtTime(1318,t0+d);if(n===2){for(let k=0;k<5;k++)o.frequency.setValueAtTime(k%2?1568:1760,t0+k*.045)}
  gn.gain.setValueAtTime(.0001,t0);gn.gain.exponentialRampToValueAtTime(.09,t0+.02);gn.gain.exponentialRampToValueAtTime(.0001,t0+d);o.start(t0);o.stop(t0+d+.05)}catch(e){}}
function tfListen(){if(TF.run||TF.ok)return;TF.run=true;TF.mode="listen";TF.a=0;TF.tip="";snd("click");tfUI();tick()}
function tfPlay(){if(TF.run||TF.ok)return;if(!TF.pat.length){TF.tip="Add some notes to your pattern first!";snd("buzz");tick();return}XS.tries++;TF.plays++;TF.run=true;TF.mode="play";TF.a=0;TF.tip="";TF.res=null;snd("click");tfUI();tick()}
const TFSTEP=.32;
function tfEnd(){const mode=TF.mode;TF.run=false;TF.mode="";if(mode==="listen"){tfUI();return}
  const song=tfSong(TF.bi),mine=tfMine(),bad=song.findIndex((n,i)=>mine[i]!==n),B=TFB[TF.bi];TF.res={mine,bad,len:mine.length};
  if(mine.length===song.length&&bad<0){snd("ok");TF.done.push({bird:B.k,pat:TF.pat.length,rep:TF.rep});
    const nm=TF.bi;if(TF.bi<2){TF.bi++;TF.pat=[];TF.rep=2;TF.res=null;TF.tip=`The ${B.n.toLowerCase()}'s song packed into ${TF.done[nm].pat} notes × ${TF.done[nm].rep} repeats = ${song.length} notes! Next bird: the ${TFB[TF.bi].n.toLowerCase()}. Press Listen first.`}
    else{TF.ok=true;TF.tip=`All three songs packed! Pixel is sending them to the university, together with Bolt's count of ${TFC} night visitors.`}}
  else{TF.wrong++;snd("buzz");const bi=bad<0?Math.min(song.length,mine.length):bad;
    if(bad>=0&&bad<mine.length){TF.tip=`Note ${bad+1} doesn't match: the bird sang a ${TFN[song[bad]].n}, but your code played a ${TFN[mine[bad]].n}. `+(bad<TF.pat.length?"Check your pattern from the start of the song.":"Look for where the song starts over. That's where your pattern should end.")}
    else TF.tip=`Your code plays ${TF.pat.length} × ${TF.rep} = ${mine.length} notes, but the song has ${song.length}. `+(mine.length<song.length?"Add more repeats, or a longer pattern.":"Use fewer repeats, or a shorter pattern.")}
  tfUI()}
function tfUI(){const p=$("tfPlay");if(!p)return;const off=TF.run||TF.ok;p.disabled=off;$("tfListen").disabled=off;TFN.forEach((n,k)=>$("tfN"+k).disabled=off||TF.pat.length>=6);$("tfBack").disabled=off||!TF.pat.length;$("tfClr").disabled=off||!TF.pat.length;
  $("tfR-").disabled=off||TF.rep<=1;$("tfR+").disabled=off||TF.rep>=8;$("o-tfr").textContent=TF.rep+(TF.rep>1?" times":" time")}
/* ---- drawing ---- */
function tfTile(c,x,y,n,st,hl){const N=TFN[n];xaRR(c,x,y,30,38,7,st==="bad"?"#ffd6d0":st==="ok"?"#d8fff1":"#fffdf5",hl?3:1.8);if(hl){c.strokeStyle="#ff9f1c";c.lineWidth=3;c.beginPath();c.roundRect(x-3,y-3,36,44,9);c.stroke()}
  const cx=x+15,cy=y+19+N.y;c.lineCap="round";c.lineJoin="round";
  if(N.k==="chirp"){c.beginPath();c.arc(cx,cy,5,0,7);c.fillStyle=N.c;c.fill();xaStroke(c,1.6);c.beginPath();c.moveTo(cx+5,cy);c.lineTo(cx+5,cy-11);c.lineWidth=2;c.strokeStyle=XA_INK;c.stroke()}
  else if(N.k==="whistle"){c.beginPath();c.moveTo(cx-10,cy+3);c.quadraticCurveTo(cx,cy-6,cx+10,cy-4);c.lineWidth=7;c.strokeStyle=XA_INK;c.stroke();c.lineWidth=4;c.strokeStyle=N.c;c.stroke()}
  else if(N.k==="trill"){c.beginPath();c.moveTo(cx-10,cy);for(let k=0;k<5;k++)c.lineTo(cx-6+k*4,cy+(k%2?-5:5));c.lineTo(cx+10,cy);c.lineWidth=6;c.strokeStyle=XA_INK;c.stroke();c.lineWidth=3;c.strokeStyle=N.c;c.stroke()}
  else{c.beginPath();c.ellipse(cx,cy,9,6,0,0,7);c.fillStyle=N.c;c.fill();xaStroke(c,1.6);c.beginPath();c.ellipse(cx,cy,4,2.5,0,0,7);c.fillStyle="rgba(255,255,255,.6)";c.fill()}}
function tfRow(c,y,notes,lab,col,opt){opt=opt||{};xaRR(c,10,y,620,52,12,col,2.5);xaRR(c,18,y+8,62,36,8,"#fffdf5",1.5);xt(lab,49,y+31,11,XINK,"center",1);
  const n=notes.length,w=Math.min(33,532/Math.max(1,n));notes.forEach((k,i)=>{if(opt.upto!=null&&i>=opt.upto)return;const st=opt.st?opt.st(i):"";c.save();c.translate(88+i*w,y+7);if(w<33){c.scale(w/33,1)}tfTile(c,0,0,k,st,opt.hl===i);c.restore()})}
function drawTFor(){const c=g,T=performance.now()/1000,song=tfSong(TF.bi),B=TFB[TF.bi],mine=tfMine();
  xfSky(c,640,400,{dawn:1,sun:[600,150]});xfCanopyRow(c,640,120,0,3);xfCanopyRow(c,640,140,.5,5);c.fillStyle="#3d9a58";c.fillRect(0,170,640,230);
  /* the bird on a branch, top right beside the speech bubble */xfBranch(c,650,106,452,98);const sing=TF.run&&TF.mode==="listen";xfAnimal(c,B.k,548,96,1.6,{t:T,sing:sing||Math.sin(T*1.3)>.6});
  if(TF.ok){for(let k=0;k<3;k++){const u=(T*.8+k/3)%1;c.beginPath();c.arc(600,40,8+u*30,-1.2,-.3);c.strokeStyle=`rgba(255,255,255,${1-u})`;c.lineWidth=3;c.stroke()}}
  xaRR(c,464,114,160,24,7,"#fffdf5",2);xt(`Bird ${TF.bi+1} of 3: ${B.n}`,544,130,11.5,XINK,"center",1);
  /* recording */const li=TF.mode==="listen"?Math.floor(TF.a/TFSTEP):-1;tfRow(c,158,song,"Bird's song","#2f5a46",{hl:li,upto:TF.mode==="listen"?li+1:null});
  /* code block */xaRR(c,10,220,620,56,12,"#3a3f73",2.5);xaRR(c,18,229,120,38,9,"#ffc93c",2);xt(`repeat ${TF.rep} ×`,78,254,15,XINK,"center",1);
  xaRR(c,146,227,6*36+16,42,10,"rgba(255,255,255,.12)",1.5);for(let i=0;i<6;i++){if(TF.pat[i]!=null)tfTile(c,154+i*36,229,TF.pat[i],"",false);else{c.setLineDash([4,4]);c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=1.5;c.strokeRect(154+i*36,229,30,38);c.setLineDash([])}}
  xt(`= ${TF.pat.length} × ${TF.rep} = ${mine.length} notes`,388,254,15,"#fff","left",1);xt(`(song: ${song.length} notes)`,388,270,10.5,"#cfd6e4","left");
  /* my song */const pi=TF.mode==="play"?Math.floor(TF.a/TFSTEP):-1,shown=TF.mode==="play"?pi+1:TF.res?mine.length:0;
  tfRow(c,286,mine.slice(0,Math.max(song.length,mine.length)>18?18:mine.length),"Your code","#2f5a46",{upto:shown,hl:pi,st:i=>(TF.mode==="play"&&i<=pi)||TF.res?(mine[i]===song[i]?"ok":"bad"):""});
  if(mine.length>18&&shown>18)xt("+"+(mine.length-18)+" more",610,330,10,"#fff","right",1);
  /* legend + birds done */xaRR(c,10,346,330,46,10,"#fffdf5",2);TFN.forEach((n,k)=>{c.save();c.translate(18+k*80,350);c.scale(.8,.8);tfTile(c,0,0,k,"",false);c.restore();xt(n.n,46+k*80,373,11,XINK,"left")});
  TFB.forEach((b,k)=>{const x=352+k*94,dn=k<TF.done.length;xaRR(c,x,346,88,46,10,dn?"#d8fff1":k===TF.bi?"#fff3b0":"#eef2f8",2);c.save();c.beginPath();c.roundRect(x,346,88,46,10);c.clip();xfAnimal(c,b.k,x+22,388,.75,{t:T});c.restore();
    xt(dn?"packed!":k===TF.bi?"now":"next",x+62,374,11,dn?"#1d8a5a":XINK,"center",1)});
  const msg=TF.run?(TF.mode==="listen"?`Listen to the ${B.n.toLowerCase()}...`:"Playing your code..."):TF.tip||`The radio is slow, so we can't send every note. Find the part of the song that repeats, put it in the pattern, and set how many times it repeats. Then press Play my code!`;
  xbubble(msg,10,8,440,TF.run?"#fff8d6":TF.tip?(TF.ok||/packed into/.test(TF.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Bird ${TF.bi+1} of 3`,`Songs packed: ${TF.done.length}`,`Wrong plays: ${TF.wrong}`,`From stage 4: ${TFC} night visitors`])}
XD.tfor=()=>{drawTFor();xstars(LV[cur])};
XL.push(xfM({id:"rain-5",sn:5,k:"tfor",n:"Pack the bird songs",
 say:()=>`Pixel here! It's dawn, and the birds are singing. The scientists want their songs, plus Bolt's count of ${TFC} visitors, but our jungle radio is very slow. So we'll pack each song into a loop: a short pattern that repeats!`,
 hint:()=>{const[u,r]=TF.songs[TF.bi];return`Say the song out loud and listen for where it starts over. This bird's pattern is ${u.length} notes long. The song has ${u.length*r} notes, so the pattern repeats ${u.length*r} ÷ ${u.length} = ${r} times.`},
 fact:"Many birds sing the same <b>pattern</b> again and again. Programmers use <b>loops</b> to repeat things too: instead of writing the same steps 4 times, you write them once and say “repeat 4 times”. It's shorter, so it's quicker to send!",
 bonusName:"no wrong plays",
 init(){const pick=b=>b.pool[Math.floor(Math.random()*b.pool.length)];Object.assign(TF,{bi:0,songs:TFB.map(pick),pat:[],rep:2,run:false,a:0,mode:"",res:null,tip:"",wrong:0,plays:0,done:[],ok:false})},
 ui:()=>`<div class="row" style="margin-bottom:12px"><button class="btn" id="tfListen">▶ Listen to the bird</button></div>
  <p style="margin:0 0 6px;font-weight:800">Add notes to the pattern</p><div class="row" style="margin-bottom:8px;flex-wrap:wrap">${TFN.map((n,k)=>`<button class="btn" id="tfN${k}" style="border-bottom:6px solid ${n.c}">${n.n}</button>`).join("")}</div>
  <div class="row" style="margin-bottom:12px"><button class="btn" id="tfBack">⌫ Remove last</button><button class="btn" id="tfClr">Clear</button></div>
  <p style="margin:0 0 6px;font-weight:800">Repeat the pattern <output id="o-tfr"></output></p><div class="row" style="margin-bottom:12px"><button class="btn" id="tfR-">− 1</button><button class="btn" id="tfR+">+ 1</button></div>
  <div class="row"><button class="btn go" id="tfPlay">Play my code</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const ch=()=>{TF.res=null;TF.tip="";tfUI();tick()};TFN.forEach((n,k)=>$("tfN"+k).onclick=()=>{if(TF.run||TF.ok||TF.pat.length>=6)return;TF.pat.push(k);tfTone(k);ch()});
   $("tfBack").onclick=()=>{if(TF.run||TF.ok)return;TF.pat.pop();snd("click");ch()};$("tfClr").onclick=()=>{if(TF.run||TF.ok)return;TF.pat=[];snd("click");ch()};
   $("tfR-").onclick=()=>{if(TF.run||TF.ok)return;TF.rep=Math.max(1,TF.rep-1);snd("click");ch()};$("tfR+").onclick=()=>{if(TF.run||TF.ok)return;TF.rep=Math.min(8,TF.rep+1);snd("click");ch()};
   $("tfListen").onclick=tfListen;$("tfPlay").onclick=tfPlay;tfUI()},
 step(dt){if(!TF.run)return true;const list=TF.mode==="listen"?tfSong(TF.bi):tfMine(),i0=Math.floor(TF.a/TFSTEP);TF.a+=dt;const i1=Math.floor(TF.a/TFSTEP);if(i1!==i0&&i1<list.length)tfTone(list[i1]);if(TF.a===dt&&list.length)tfTone(list[0]);
   if(TF.a>=TFSTEP*(list.length+.6))tfEnd();return true},
 checks:()=>TFB.map((b,k)=>({t:`Pack the ${b.n.toLowerCase()}'s song`,ok:TF.done.length>k})),
 bonus:()=>({t:"Bonus star: pack all three songs with no wrong plays",ok:TF.ok&&TF.wrong===0}),
 result:()=>({songs:TF.done.length,wrong:TF.wrong,first:TF.done[0]?TF.done[0].pat+"x"+TF.done[0].rep:"3x4"}),
 report:r=>`All three bird songs were packed into loops and sent to the university${r.wrong?"":", with no wrong plays"}!`}));

/* Space stage 5: Lock the new airlock (Pixel). Build a strong password from tiles, lock the door with it from memory, then spot the trick messages. */
const TOP=xn(XC0.left,0,14,4);
const TOWORDS=["pickle","tuba","comet","waffle","glitter","banjo","noodle","yeti","cactus","jellybean","kazoo","teapot"];
const TOWEAK=[["Pip","the hamster's name"],["Pinwheel","the station's name"],["password","the most common password"],["1234","a very common number"]];
const TOBITS={word:11,num:7,sym:5,weak:0},TONEED=42,TOMAX=5;
const TOMSG=[[{f:"Mission Kontrol",t:"Hi crew! Please reply with your new airlock password so we can check it for you.",trick:1,why:"Real Mission Control never asks for your password. Look at the name too: Kontrol with a K!"},
   {f:"Station Helpdesk",t:"Your door will be locked forever in 10 minutes unless you type your password here!",trick:1,why:"Scary messages that rush you are a classic trick. A real helpdesk never needs your password."}],
  [{f:"Numi",t:"Dinner tonight is space tacos at 6. Don't be late, they float away!",trick:0,why:"It's a normal message from a crewmate and doesn't ask for anything secret."},
   {f:"Gizmo",t:"Thanks for the help with the repair arm today. The gears are working great!",trick:0,why:"It's a friendly message from a crewmate and doesn't ask for anything."}],
  [{f:"Prize Zone",t:"YOU WON a free rocket!!! Tap the link and type your password to claim it!",trick:1,why:"Prizes you never entered for are a trick, and no prize ever needs your password."},
   {f:"Free Space Games",t:"Get 1000 free gems! Just log in here with your airlock password.",trick:1,why:"Free stuff in exchange for a password is always a trick."}]];
const TO={ph:0,bank:[],pw:[],set:null,entry:[],run:false,a:0,res:null,tip:"",tests:0,memTries:0,peek:0,msgs:[],mi:0,mwrong:0,mdone:[],ok:false};
const toBits=p=>p.reduce((s,t)=>s+TOBITS[t.k],0)-toDup(p);
const toDup=p=>{let d=0;p.forEach((t,i)=>{if(p.findIndex(u=>u.s===t.s)!==i)d+=TOBITS[t.k]});return d};
const toWeak=p=>p.filter(t=>t.k==="weak");
function toTime(bits){if(bits<=0)return"less than a second";const sec=Math.pow(2,bits)/1000/2;const u=[["second",1],["minute",60],["hour",3600],["day",86400],["year",31557600]];
  if(sec<1)return"less than a second";if(sec>=3155760000)return"more than 100 years";let b=u[0];u.forEach(x=>{if(sec>=x[1])b=x});const n=Math.round(sec/b[1]);return`about ${n} ${b[0]}${n!==1?"s":""}`}
function toZone(bits){return bits>=TONEED?3:bits>=33?2:bits>=20?1:0}
const TOZ=[["Cracked fast","#ff6b6b"],["Weak","#ff9f1c"],["Better","#ffc93c"],["Super strong","#22c3a6"]];
function toTest(){if(TO.run||TO.ok||TO.ph!==0)return;if(TO.pw.length<1){TO.tip="Tap some tiles to build a password first.";snd("buzz");tick();return}
  XS.tries++;TO.tests++;const bits=toBits(TO.pw),weak=toWeak(TO.pw);TO.res={bits,weak,good:!weak.length&&bits>=TONEED};TO.run=true;TO.a=0;TO.tip="";snd("click");toUI();tick()}
function toTestEnd(){TO.run=false;const r=TO.res;
  if(r.weak.length){snd("buzz");const w=r.weak[0],info=TOWEAK.find(x=>x[0]===w.s);TO.tip=`The Guess-o-Tron tried "${w.s}" straight away and it worked! It's ${info[1]}, so it's one of the first things a hacker tries. Swap it for a random word.`}
  else if(!r.good){snd("buzz");TO.tip=`The Guess-o-Tron would crack it in ${toTime(r.bits)}. That's too fast for a station door! Make it longer: `+(TO.pw.length<TOMAX?"add another random word. Each random word makes it far harder to guess.":"use more random words instead of numbers and symbols.")}
  else{snd("ok");TO.set=TO.pw.map(t=>t.s);TO.ph=1;TO.entry=[];TO.tip=`The Guess-o-Tron gave up! It would need ${toTime(r.bits)}. Now lock the door: tap your password tiles in order, from memory.`;toShuffle()}
  toUI()}
function toShuffle(){for(let i=TO.bank.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[TO.bank[i],TO.bank[j]]=[TO.bank[j],TO.bank[i]]}}
function toLock(){if(TO.run||TO.ok||TO.ph!==1)return;if(!TO.entry.length){TO.tip="Tap your password tiles in order first.";snd("buzz");tick();return}TO.memTries++;const good=TO.entry.length===TO.set.length&&TO.entry.every((s,i)=>s===TO.set[i]);TO.res={good};TO.run=true;TO.a=0;TO.tip="";snd("click");toUI();tick()}
function toLockEnd(){TO.run=false;if(TO.res.good){snd("ok");TO.ph=2;TO.mi=0;TO.tip="Locked! Only someone who knows your password can open it now. Uh oh, messages are arriving. Is each one safe, or a trick?"}
  else{snd("buzz");const k=TO.entry.findIndex((s,i)=>s!==TO.set[i]);TO.tip=k>=0&&k<TO.set.length?`Not quite. Tile ${k+1} is wrong. Silly pictures help: imagine a ${TO.set.filter(s=>TOWORDS.includes(s)).join(" and a ")} together! Press Peek if you need to.`:`Not quite: your password has ${TO.set.length} tiles. Press Peek if you need a reminder.`;TO.entry=[]}
  toUI()}
function toAnswer(trick){if(TO.run||TO.ok||TO.ph!==2)return;const m=TO.msgs[TO.mi],right=!!m.trick===!!trick;XS.tries++;
  if(right){snd("ok");TO.mdone.push({trick:m.trick});TO.tip=(m.trick?"Right, it's a trick! ":"Right, it's safe! ")+m.why;TO.mi++;if(TO.mi>=TO.msgs.length){TO.ok=true;TO.tip+=" All messages sorted. The new airlock is safe!"}}
  else{TO.mwrong++;snd("buzz");TO.tip=(m.trick?"Careful! That one's a trick. ":"Actually, that one's safe. ")+m.why}
  toUI();tick()}
function toUI(){const ph=TO.ph,off=TO.run||TO.ok;const bk=$("toBank");if(!bk)return;
  $("toBuild").style.display=ph===0?"":"none";$("toMem").style.display=ph===1?"":"none";$("toMsg").style.display=ph===2&&!TO.ok?"":"none";
  if(ph<2){const cur=ph===0?TO.pw.map(t=>t.s):TO.entry,full=cur.length>=TOMAX;bk.innerHTML=TO.bank.map((t,i)=>`<button class="btn" data-i="${i}" style="padding:8px 12px;min-width:0;background:${t.k==="word"?"#fff3b0":t.k==="num"?"#e6f7ff":t.k==="sym"?"#f3e8ff":"#ffe8e0"}" ${off||full?"disabled":""}>${esc2(t.s)}</button>`).join("");
    bk.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(TO.run||TO.ok)return;const t=TO.bank[+b.dataset.i];if(TO.ph===0){if(TO.pw.length>=TOMAX)return;TO.pw.push(t)}else{if(TO.entry.length>=TOMAX)return;TO.entry.push(t.s)}TO.tip="";TO.res=null;snd("click");toUI();tick()})}
  else bk.innerHTML="";
  $("toBankWrap").style.display=ph<2?"":"none";
  ["toBack","toClr"].forEach(id=>$(id).disabled=off||!(ph===0?TO.pw.length:TO.entry.length));$("toTest").disabled=off;$("toLock").disabled=off;$("toPeek").disabled=off;$("toSafe").disabled=off;$("toTrick").disabled=off}
const esc2=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* ---- drawing ---- */
function toGuessBot(c,x,y,s,o){o=o||{};const t=o.t||0;c.save();c.translate(x,y);c.scale(s,s);
  xaRR(c,-34,-10,68,52,10,"#7a5cff",2.5);xaRR(c,-26,-2,52,24,6,"#1b1440",2);c.fillStyle=o.mad?"#ff6b6b":o.sad?"#9ff7ff":"#5fe0a0";c.font="800 10px Nunito";c.textAlign="center";c.fillText(o.txt||"????",0,14);c.textAlign="left";
  [-18,0,18].forEach((a,k)=>{c.beginPath();c.arc(a,32,4,0,7);c.fillStyle=Math.sin(t*9+k)>0?"#ffc93c":"#5a6278";c.fill();xaStroke(c,1.2)});
  c.beginPath();c.arc(0,-26,16,Math.PI,0);c.fillStyle="#9b7bff";c.fill();xaStroke(c,2.2);[-7,7].forEach(a=>{c.beginPath();c.arc(a,-30,3.4,0,7);c.fillStyle="#fff";c.fill();xaStroke(c,1.2);c.beginPath();c.arc(a+(o.sad?0:1),-30+(o.sad?1.5:0),1.6,0,7);c.fillStyle=XA_INK;c.fill()});
  c.strokeStyle=XA_INK;c.lineWidth=2;c.beginPath();if(o.sad){c.moveTo(-12,-38);c.lineTo(-3,-36);c.moveTo(12,-38);c.lineTo(3,-36)}else{c.moveTo(-12,-36);c.lineTo(-3,-38);c.moveTo(12,-36);c.lineTo(3,-38)}c.stroke();
  c.beginPath();c.moveTo(0,-42);c.lineTo(0,-52);c.stroke();c.beginPath();c.arc(0,-54,3.5,0,7);c.fillStyle="#ff6b6b";c.fill();xaStroke(c,1.4);c.restore()}
function toChip(c,x,y,t,hidden,st){const w=hidden?26:Math.max(40,t.length*9+16);const col=st==="bad"?"#ffd6d0":t&&TOWEAK.some(k=>k[0]===t)?"#ffe8e0":/^\d+$/.test(t)?"#e6f7ff":/^[!#?&]$/.test(t)?"#f3e8ff":"#fff3b0";xaRR(c,x,y,w,30,8,hidden?"#e9edf5":col,2);xt(hidden?"●":t,x+w/2,y+20,13,XINK,"center",1);return w}
function drawTOrb(){const c=g,T=performance.now()/1000,r=TO.res,a=TO.a;
  xoHangar(c,640,400,{t:T,wx:560,wy:120,wr:54});
  /* the airlock door on the left, with Pip peeking in */const st=TO.ph>=2||(TO.run&&TO.ph===1&&r.good&&a>.5)?"locked":TO.ph===1?"wait":"open";xoDoor(c,30,132,124,172,st==="locked"?"locked":"wait",T);
  if(st==="locked"){c.fillStyle="#ff6b6b";c.beginPath();c.roundRect(80,214,24,20,4);c.fill();xaStroke(c,2);c.beginPath();c.arc(92,214,8,Math.PI,0);c.strokeStyle=XA_INK;c.lineWidth=3;c.stroke()}
  xaRR(c,40,326,104,30,8,"#5a6278",2);for(let k=0;k<TOMAX;k++){c.beginPath();c.arc(60+k*16,341,4,0,7);c.fillStyle=k<(TO.ph===1?TO.entry.length:TO.ph>1?TOMAX:0)?"#5fe0a0":"#3a3f55";c.fill()}
  xoPlate(c,40,96,104,24,"New airlock",11.5,"#fffdf5");
  xoPip(c,600,250,1,{t:T,wave:TO.ok});
  /* main panel */xaRR(c,170,96,364,290,16,"rgba(255,253,245,.97)",2.5);
  if(TO.ph<2){xt(TO.ph===0?"Your new password":"Type it from memory",184,120,13,XINK,"left",1);const list=TO.ph===0?TO.pw.map(t=>t.s):TO.entry;let x=184;
    const peek=TO.peek>0;list.forEach(s=>{x+=toChip(c,x,130,s,false)+6});for(let k=list.length;k<TOMAX;k++){c.setLineDash([4,4]);c.strokeStyle="rgba(31,42,68,.35)";c.lineWidth=1.5;c.strokeRect(x,130,40,30);c.setLineDash([]);x+=46}
    if(TO.ph===1){xt(peek?"Peek: "+TO.set.join(" "):"The password is hidden. Can you remember it?",184,182,11.5,peek?"#c1440e":"#5a6278","left",1)}
    /* strength meter */if(TO.ph===0){const bits=toBits(TO.pw),z=toZone(bits),weak=toWeak(TO.pw);xt("How long would a guessing robot take?",184,181,11.5,XINK,"left",1);
      for(let k=0;k<4;k++){const zx=184+k*84;xaRR(c,zx,198,82,22,k===0?[8,0,0,8]:k===3?[0,8,8,0]:0,TOZ[k][1],1.5);xt(TOZ[k][0],zx+41,213,10,k===3?"#fff":XINK,"center",1)}
      c.strokeStyle=XA_INK;c.lineWidth=3;c.strokeRect(436,196,86,26);xt("target",479,234,10,"#1d8a5a","center",1);
      const TH=[0,20,33,42,60],zk=Math.min(3,toZone(bits)),nx=184+Math.min(332,Math.max(4,zk*84+84*Math.min(1,(bits-TH[zk])/(TH[zk+1]-TH[zk]))));c.beginPath();c.moveTo(nx,196);c.lineTo(nx-7,186);c.lineTo(nx+7,186);c.closePath();c.fillStyle=XA_INK;c.fill();
      xt(TO.pw.length?`${toTime(bits)}`:"",184,254,12,XINK,"left",1);if(weak.length)xoPlate(c,330,242,190,22,`⚠ "${weak[0].s}" is easy to guess`,10.5,"#ffe8e0","#c1440e")}
    /* Guess-o-Tron */const bx=260,by=332;let txt="????",mad=0,sad=0;if(TO.run&&TO.ph===0){const k=Math.floor(a*30);txt=r.weak.length&&a>.35?r.weak[0].s:TOWORDS[k%TOWORDS.length].slice(0,6);if(a>.6){if(r.good){txt="GIVE UP";sad=1}else{txt="GOT IT!";mad=1}}}
    if(TO.ph===0){toGuessBot(c,bx,by,1,{t:T,txt,mad,sad});xoPlate(c,300,322,120,22,"Guess-o-Tron",11,"#f3e8ff")}if(TO.run&&TO.ph===0){xt(`guesses: ${Math.floor(Math.pow(a,2)*(r.good?9e6:Math.min(9e6,Math.pow(2,r.bits)/2)))}`,300,364,11,"#5a6278","left",1)}}
  else{/* inbox */xt(TO.ok?"Inbox: all sorted!":`Message ${Math.min(TO.mi+1,3)} of 3`,184,120,13,XINK,"left",1);const m=TO.msgs[Math.min(TO.mi,2)];
    if(!TO.ok){xaRR(c,184,130,336,150,12,"#eef2f8",2);xaRR(c,196,140,312,26,8,"#fff",1.5);xt("From: "+m.f,206,158,12,XINK,"left",1);xwrap(m.t,198,192,306,22,15,XINK)}
    TO.mdone.forEach((d,k)=>{xaRR(c,184+k*114,294,106,30,8,d.trick?"#ffe8e0":"#d8fff1",2);xt(d.trick?"Trick ✓":"Safe ✓",237+k*114,314,12,d.trick?"#c1440e":"#1d8a5a","center",1)});
    if(TO.ok){toGuessBot(c,350,350,.8,{t:T,txt:"LOCKED",sad:1})}}
  const msg=TO.run?(TO.ph===0?"The Guess-o-Tron is guessing...":"Checking..."):TO.tip||`The crash scrambled the airlock code, so the new door needs a password. Build one from the tiles, then press Test it to see if the Guess-o-Tron can crack it.`;
  xbubble(msg,10,8,620,TO.run?"#fff8d6":TO.tip?(TO.ok||/^(Right|Locked|The Guess-o-Tron gave up)/.test(TO.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([["Step: "+["build a password","lock the door","sort the messages"][TO.ph],"#f3e8ff"],`Password tests: ${TO.tests}`,`Wrong message answers: ${TO.mwrong}`,`From stage 4: ${TOP} puffs left`])}
XD.torb=()=>{drawTOrb();xstars(LV[cur])};
XL.push(xoM({id:"space-5",sn:5,k:"torb",n:"Lock the new airlock",
 say:()=>"Pixel here! The station is fixed, but the crash scrambled the airlock's code. Let's give the new door a super strong password, one that's hard to guess but easy for us to remember. Then we'll check the inbox for tricks!",
 hint:()=>TO.ph===0?"Hackers try names and common passwords first, so skip Pip, Pinwheel, password and 1234. Four random words, like a silly sentence, make a password that's strong and easy to remember.":TO.ph===1?"Picture your words together in a silly scene, then tap them in that order. Press Peek to see the password for a moment.":"Ask yourself: does it ask for a password or rush you? Is it from someone you know? If it asks for a secret, it's a trick.",
 fact:"Long passwords made of <b>random words</b> are hard for computers to guess but easy for people to remember, like <b>pickle tuba comet yeti</b>. Hackers always try names, birthdays and common passwords like 1234 first. And never share a password in a message, even if it says it's from someone important!",
 bonusName:"sort every message right first time",
 init(){const w=TOWORDS.slice().sort(()=>Math.random()-.5).slice(0,6);Object.assign(TO,{ph:0,bank:[...w.map(s=>({s,k:"word"})),{s:"58",k:"num"},{s:"307",k:"num"},{s:"!",k:"sym"},{s:"#",k:"sym"},...TOWEAK.map(x=>({s:x[0],k:"weak"}))],pw:[],set:null,entry:[],run:false,a:0,res:null,tip:"",tests:0,memTries:0,peek:0,msgs:TOMSG.map(p=>p[Math.floor(Math.random()*p.length)]),mi:0,mwrong:0,mdone:[],ok:false});
   if(Math.random()<.5){const t=TO.msgs[0];TO.msgs[0]=TO.msgs[1];TO.msgs[1]=t}toShuffle()},
 ui:()=>`<div id="toBankWrap"><p style="margin:0 0 6px;font-weight:800">Password tiles (up to ${TOMAX})</p><div class="row" id="toBank" style="margin-bottom:10px;flex-wrap:wrap;gap:8px"></div>
  <div class="row" style="margin-bottom:12px"><button class="btn" id="toBack">⌫ Remove last</button><button class="btn" id="toClr">Clear</button></div></div>
  <div id="toBuild" class="row"><button class="btn go" id="toTest">Test it!</button><button class="btn" id="hintB">Hint</button></div>
  <div id="toMem" class="row" style="display:none"><button class="btn go" id="toLock">Lock the door</button><button class="btn" id="toPeek">Peek</button></div>
  <div id="toMsg" style="display:none"><p style="margin:0 0 6px;font-weight:800">Is this message safe, or a trick?</p><div class="row"><button class="btn" id="toSafe">✓ Safe</button><button class="btn" id="toTrick" style="background:#ffe8e0">⚠ Trick!</button></div></div>`,
 bind(){$("toBack").onclick=()=>{if(TO.run||TO.ok)return;(TO.ph===0?TO.pw:TO.entry).pop();TO.tip="";TO.res=null;snd("click");toUI();tick()};
   $("toClr").onclick=()=>{if(TO.run||TO.ok)return;if(TO.ph===0)TO.pw=[];else TO.entry=[];TO.tip="";TO.res=null;snd("click");toUI();tick()};
   $("toTest").onclick=toTest;$("toLock").onclick=toLock;$("toPeek").onclick=()=>{if(TO.run||TO.ok)return;TO.peek=1.6;snd("click");tick()};
   $("toSafe").onclick=()=>toAnswer(0);$("toTrick").onclick=()=>toAnswer(1);
   /* the hint button lives in the build row; copy it into the other rows so it's always there */
   const hb=$("hintB");["toMem","toMsg"].forEach(id=>{const b=document.createElement("button");b.className="btn";b.textContent="Hint";b.onclick=()=>hb.click();(id==="toMsg"?$(id).querySelector(".row"):$(id)).appendChild(b)});toUI()},
 step(dt){if(TO.peek>0)TO.peek=Math.max(0,TO.peek-dt);if(TO.run){TO.a=Math.min(1,TO.a+dt/(TO.ph===0?2.8:1.2));if(TO.a>=1){if(TO.ph===0)toTestEnd();else toLockEnd()}}return true},
 checks:()=>[{t:"Make a super strong password",ok:TO.ph>=1},{t:"Lock the door with it, from memory",ok:TO.ph>=2},{t:"Sort the three messages: safe or trick?",ok:TO.ok}],
 bonus:()=>({t:"Bonus star: sort every message right first time",ok:TO.ok&&TO.mwrong===0}),
 result:()=>({words:TO.set?TO.set.filter(s=>TOWORDS.includes(s)).length:4,tiles:TO.set?TO.set.length:4,mwrong:TO.mwrong,tests:TO.tests}),
 report:r=>`The new airlock is locked with a ${r.tiles}-tile password, and ${r.mwrong?"the trick messages were spotted":"every trick message was spotted first time"}. Pinwheel Station is safe and sound!`}));

/* Deep Sea stage 5: Send the photo home (Pixel). The photo of the new jelly is 8 × 8 squares. Each row is sent up the cable as numbers:
   how many dark squares, then how many glowing, then dark... (a row that starts glowing begins with 0). The user codes rows 1, 3 and 4; Pixel sends the rest. */
const DXIMG=["..####..",".######.","########","##.##.##","###..###","#.#..#.#",".#..#.#.","#..#..#."];
const DXU=[0,2,3];
const DX={ui:0,sent:0,code:[],run:false,a:0,res:null,tip:"",wrong:0,sends:0,ok:false,auto:0,bad:null};
const dxCode=row=>{const out=[];let col=".",n=0;for(const ch of DXIMG[row]){if(ch===col)n++;else{out.push(n);col=ch;n=1}}out.push(n);return out};
const dxDecode=code=>{let s="",col=".";code.forEach(n=>{s+=col.repeat(n);col=col==="."?"#":"."});return s};
const dxRow=()=>DXU[DX.ui];
function dxSend(){if(DX.run||DX.ok||DX.auto)return;if(!DX.code.length){DX.tip="Type some numbers first: how many dark squares come first in the row?";snd("buzz");tick();return}
  XS.tries++;DX.sends++;const row=dxRow(),got=dxDecode(DX.code),want=DXIMG[row];DX.res={row,code:DX.code.slice(),got,ok:got===want,sum:DX.code.reduce((a,b)=>a+b,0)};DX.run=true;DX.a=0;DX.tip="";DX.bad=null;snd("blip");dxUI();tick()}
function dxEnd(){DX.run=false;const r=DX.res;DX.good=r.ok;
  if(!r.ok){DX.wrong++;DX.bad=r;snd("buzz");const want=DXIMG[r.row];
    if(r.sum!==8)DX.tip=`The row came out ${r.sum<8?"too short":"too long"}! Your numbers add up to ${r.sum}, but every row is 8 squares wide. Count the squares in row ${r.row+1} again.`;
    else if(want[0]==="#"&&r.code[0]!==0)DX.tip=`The row came out wrong: the screen always starts with dark squares, so it painted ${r.code[0]} dark ones first. Row ${r.row+1} starts with a glowing square, so its code has to start with 0 (zero dark squares).`;
    else DX.tip=`Close, but the row on the screen doesn't match the photo. The code goes dark, glowing, dark, glowing... Count each group of same-colour squares in row ${r.row+1}, left to right.`}
  else{snd("right");DX.sent=r.row+1;DX.code=[];DX.auto=.001;DX.tip=r.code.length<8?`Row ${r.row+1} arrived! ${r.code.length} number${r.code.length>1?"s":""} sent 8 squares.`:`Row ${r.row+1} arrived!`}
  dxUI()}
function dxAdd(n){if(DX.run||DX.ok||DX.auto||DX.code.length>=9)return;DX.code.push(n);DX.tip="";DX.res=null;DX.bad=null;snd("click");dxUI();tick()}
function dxUI(){const go=$("dxGo");if(!go)return;const off=DX.run||DX.ok||DX.auto>0;go.disabled=off;for(let n=0;n<=8;n++)$("dxN"+n).disabled=off;$("dxUndo").disabled=off||!DX.code.length;$("dxClr").disabled=off||!DX.code.length;
  $("o-dxc").textContent=DX.code.length?DX.code.join(", "):"(nothing yet)";$("o-dxr").textContent=DX.ok?"all done":"row "+(dxRow()+1)}
/* ---- drawing ---- */
const DXC=19,DXL=[52,118],DXR=[436,118];
function dxCell(c,x,y,on,o){o=o||{};c.fillStyle=on?"#ff9ae0":"#16204a";c.fillRect(x,y,DXC,DXC);if(on){c.fillStyle="rgba(255,255,255,.45)";c.fillRect(x+2,y+2,DXC-8,4)}else{c.fillStyle="rgba(125,249,255,.06)";c.fillRect(x+2,y+2,4,4)}}
function dxGrid(c,ox,oy,rows,o){o=o||{};xaRR(c,ox-6,oy-6,DXC*8+12,DXC*8+12,8,"#0b1230",2.5);for(let r=0;r<8;r++){const s=rows[r];for(let k=0;k<8;k++){if(s==null){c.fillStyle="rgba(255,255,255,.05)";c.fillRect(ox+k*DXC+1,oy+r*DXC+1,DXC-2,DXC-2);continue}if(k<s.length)dxCell(c,ox+k*DXC,oy+r*DXC,s[k]==="#")}}
  c.strokeStyle="rgba(255,255,255,.08)";c.lineWidth=1;for(let k=1;k<8;k++){c.beginPath();c.moveTo(ox+k*DXC,oy);c.lineTo(ox+k*DXC,oy+DXC*8);c.moveTo(ox,oy+k*DXC);c.lineTo(ox+DXC*8,oy+k*DXC);c.stroke()}
  if(o.hl!=null){c.setLineDash([5,4]);c.strokeStyle="#ffc93c";c.lineWidth=2.6;c.strokeRect(ox-2,oy+o.hl*DXC-2,DXC*8+4,DXC+4);c.setLineDash([])}}
function dxChips(c,x,y,code,maxW){let cx=x;code.forEach((n,k)=>{const dark=k%2===0;xaRR(c,cx,y,24,24,6,dark?"#16204a":"#ff9ae0",2);xt(String(n),cx+12,y+17,13,dark?"#fff":XINK,"center",1);cx+=28});return cx}
function drawDPix(){const c=g,T=performance.now()/1000,r=DX.res,a=DX.a,row=dxRow();
  xdSea(c,640,400,{t:T,top:.15,bot:1,surf:92,snow:24});
  /* ship at the surface, sub at the bottom, cable between */const top=xdShip(c,320,96,.42,{t:T});const sub=[324,352];c.strokeStyle="rgba(31,42,68,.85)";c.lineWidth=3;c.beginPath();c.moveTo(top[0],top[1]);c.bezierCurveTo(top[0]+60,200,330,260,sub[0]-6,sub[1]-34);c.stroke();c.strokeStyle="#ffc93c";c.lineWidth=1.4;c.stroke();
  xdFloor(c,640,378,400,{dark:.8,seed:2,rocks:1});xdSub(c,sub[0],sub[1],.55,{t:T,light:.4,crew:["pixel","bolt"],prop:1});xdJelly(c,374,300,.5,{t:T,glow:.9,stars:1});
  /* numbers travelling up the cable */const P=u=>{const v=1-u,x=v*v*v*(sub[0]-6)+3*v*v*u*330+3*v*u*u*(top[0]+60)+u*u*u*top[0],y=v*v*v*(sub[1]-34)+3*v*v*u*260+3*v*u*u*200+u*u*u*top[1];return[x,y]};
  const travel=(code,u0)=>{code.forEach((n,k)=>{const u=xdC(u0-k*.08);if(u<=0||u>=1)return;const[x,y]=P(u);xaRR(c,x-10,y-10,20,20,6,k%2?"#ff9ae0":"#16204a",1.8);xt(String(n),x,y+5,11,k%2?XINK:"#fff","center",1)})};
  if(DX.run)travel(r.code,a/.5*1.3);if(DX.auto>0){const ar=DX.sent;if(ar<8)travel(dxCode(ar),(DX.auto%1)*1.3)}
  /* left: the photo in the Puffer's camera */xaRR(c,12,100,216,292,14,"rgba(255,253,245,.95)",2.5);xt("Puffer camera photo",120,118,11.5,XINK,"center",1);
  dxGrid(c,DXL[0]+6,DXL[1]+12,DXIMG,{hl:DX.ok?null:row});for(let q=0;q<8;q++){const mine=DXU.includes(q);xt(String(q+1),DXL[0]-10,DXL[1]+12+q*DXC+14,10,mine?"#c1440e":"#8a90a3","center",1)}
  xt(DX.ok?"Photo sent!":`Your code for row ${row+1}:`,24,312,11,XINK,"left",1);if(!DX.ok){const show=DX.run?r.code:DX.bad?DX.bad.code:DX.code;if(show.length)dxChips(c,24,322,show.slice(0,7));else{c.setLineDash([4,4]);xaRR(c,24,322,24,24,6,"#fffdf5",1.6);c.setLineDash([])}if(show.length>7)dxChips(c,24,350,show.slice(7))}
  xt("dark first, then glowing, then dark...",120,382,9.5,"#5a6278","center");
  /* right: the screen at the surface */xaRR(c,412,100,216,292,14,"rgba(255,253,245,.95)",2.5);xt("Screen on the Sea Lark",520,118,11.5,XINK,"center",1);
  const rows=DXIMG.map((s,q)=>q<DX.sent?s:null);if(DX.run&&a>.5){const u=xdC((a-.5)/.4);rows[r.row]=r.got.slice(0,Math.ceil(u*8))}else if(DX.bad)rows[DX.bad.row]=DX.bad.got.slice(0,8);
  dxGrid(c,DXR[0]+6,DXR[1]+12,rows,{hl:DX.ok?null:row});
  if(DX.bad&&!DX.run){const oy=DXR[1]+12+DX.bad.row*DXC;c.strokeStyle="#ff4d3d";c.lineWidth=3;c.strokeRect(DXR[0]+4,oy-2,DXC*8+4,DXC+4);if(DX.bad.got.length<8){xt("?",DXR[0]+6+DX.bad.got.length*DXC+DXC/2,oy+15,13,"#ff4d3d","center",1)}}
  /* codes received so far, two columns */xt("Codes received",520,306,10.5,XINK,"center",1);for(let q=0;q<8;q++){if(q>=DX.sent)continue;const x=424+(q>3?104:0),y=324+(q%4)*17;xt(`${q+1}: ${dxCode(q).join(",")}`,x,y,10,DXU.includes(q)?"#c1440e":"#5a6278","left",1)}
  const msg=DX.run?(a<.5?"Sending the numbers up the cable...":r.ok?"The screen is painting the row...":"Hmm, does that look right?"):DX.auto>0?"Pixel is sending the next rows...":DX.tip||`Pixel here! The cable to the Sea Lark can only carry numbers, so we send the photo one row at a time: how many dark squares, then how many glowing, then dark... Type the code for row ${row+1}!`;
  xbubble(msg,10,8,620,xdBub(DX.run||DX.auto>0,DX.tip,DX.good));
  xchips([DX.ok?"Photo sent!":`Coding row ${row+1}`,`Rows on the screen: ${DX.sent} of 8`,`Wrong sends: ${DX.wrong}`])}
XD.dpix=()=>{drawDPix();xstars(LV[cur])};
XL.push(xdM({id:"deep-5",sn:5,k:"dpix",n:"Send the photo home",
 say:()=>"Pixel here! We've got the first ever photo of the new glowing jelly! The only way to get it up to the Sea Lark is through the Puffer's thin cable, and that only carries numbers. Let's turn the picture into a code.",
 hint:()=>{const c0=dxCode(dxRow());return`Row ${dxRow()+1} is ${DXIMG[dxRow()].split("").map(ch=>ch==="#"?"glow":"dark").join(", ")}. Count the groups: the code is ${c0.join(", ")}.`},
 fact:"Every photo on a screen is made of tiny squares called <b>pixels</b>. Computers send pictures as numbers, and a clever trick is to count <b>runs</b>: instead of saying dark, dark, dark, glow, glow you just say 3, 2. That's called <b>run-length coding</b>, and it makes pictures much quicker to send.",
 bonusName:"no wrong sends",
 init(){Object.assign(DX,{ui:0,sent:0,code:[],run:false,a:0,res:null,tip:"",wrong:0,sends:0,ok:false,auto:0,bad:null,good:false})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Code for <output id="o-dxr"></output>: <output id="o-dxc"></output></p><div class="row" style="margin-bottom:10px;flex-wrap:wrap">${[0,1,2,3,4,5,6,7,8].map(n=>`<button class="btn" id="dxN${n}" style="min-width:48px">${n}</button>`).join("")}</div>
  <div class="row" style="margin-bottom:12px"><button class="btn" id="dxUndo">Undo</button><button class="btn" id="dxClr">Clear</button></div>
  <div class="row"><button class="btn go" id="dxGo">Send row</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){for(let n=0;n<=8;n++)$("dxN"+n).onclick=()=>dxAdd(n);$("dxUndo").onclick=()=>{if(DX.run||DX.ok||DX.auto)return;DX.code.pop();DX.bad=null;DX.tip="";snd("click");dxUI();tick()};$("dxClr").onclick=()=>{if(DX.run||DX.ok||DX.auto)return;DX.code=[];DX.bad=null;DX.tip="";snd("click");dxUI();tick()};
   $("dxGo").onclick=dxSend;cv.onclick=null;cv.onmousemove=null;cv.style.cursor="";DX.auto=.001;dxUI()},
 step(dt){if(DX.auto>0){const before=Math.floor(DX.auto);DX.auto+=dt/.7;if(Math.floor(DX.auto)>before){/* one more row arrives */if(DX.sent<8&&!DXU.includes(DX.sent)){DX.sent++;snd("blip")}}
     if(DX.sent>=8){DX.auto=0;DX.ok=true;DX.tip="The whole photo is on the Sea Lark's screen! Mission Control can see the new glowing jelly. You just sent the first ever picture of it!";dxUI()}else if(DXU.includes(DX.sent)&&DX.ui<DXU.length&&DXU[DX.ui]!==DX.sent){DX.ui=DXU.indexOf(DX.sent);DX.auto=0;dxUI()}else if(DXU.includes(DX.sent)&&DXU[DX.ui]===DX.sent){DX.auto=0;dxUI()}}
   if(DX.run){DX.a=Math.min(1,DX.a+dt/2.8);if(DX.a>=1)dxEnd()}return true},
 checks:()=>DXU.map((q,k)=>({t:`Send row ${q+1}`,ok:DX.sent>q})).concat([{t:"The whole photo arrives",ok:DX.ok}]),
 bonus:()=>({t:"Bonus star: send all three rows with no wrong sends",ok:DX.ok&&DX.wrong===0}),
 result:()=>({wrong:DX.wrong,rows:3}),
 report:r=>`The first photo of the new glowing jelly reached the Sea Lark, sent as numbers up the cable${r.wrong?` (after ${r.wrong} wrong send${r.wrong>1?"s":""})`:" with no wrong sends"}!`}));
xGo();
