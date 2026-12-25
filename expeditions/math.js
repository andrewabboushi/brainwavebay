/* Number Peaks (Numi): its stages in the six Expeditions. Loaded by math/index.html only when Mission Control opens a stage. */
const xMini=h=>{$("miniNumi").innerHTML=numi(h)};
/* Mars stage 1: Pack the crate (Numi) */
const XCI=[{k:"food",n:"Food pack",kg:1,c:"#ff9f1c",max:8},{k:"water",n:"Water jug",kg:2,c:"#4cc9f0",max:5},{k:"tent",n:"Tent",kg:5,c:"#22c3a6",max:1},{k:"tools",n:"Tool kit",kg:3,c:"#9aa3b8",max:1},{k:"wheel",n:"Spare wheel",kg:2,c:"#5a6278",max:1},{k:"seeds",n:"Seed bag",kg:1,c:"#8bc34a",max:1},{k:"teddy",n:"Teddy bear",kg:1,c:"#c98a4b",max:1}];
const XNEED={food:6,water:3,tent:1};
const XK={n:{},order:[],w:null,shown:null,anim:1,ok:false,msg:"",tip:"",best:null};
const xkKg=()=>XCI.reduce((a,it)=>a+(XK.n[it.k]||0)*it.kg,0);
const xkMiss=()=>Object.keys(XNEED).filter(k=>(XK.n[k]||0)<XNEED[k]);
const xkName=(k,c)=>{const it=XCI.find(i=>i.k===k);return c===1?it.n.toLowerCase():it.n.toLowerCase().replace("food pack","food packs").replace("water jug","water jugs").replace("tent","tents")};
function xkAdd(k){const it=XCI.find(i=>i.k===k);if(XK.anim<1)return;const have=XK.n[k]||0;
  if(have>=it.max){XK.msg=it.max===1?`We only have one ${it.n.toLowerCase()}.`:`That's all the ${xkName(k,2)} we have.`;snd("buzz");tick();return}
  XK.n[k]=have+1;XK.order.push(k);XK.w=null;XK.msg="";XK.tip="";snd("click");xkUI();tick()}
function xkUndo(){if(XK.anim<1)return;const k=XK.order.pop();if(!k)return;XK.n[k]--;XK.w=null;XK.msg="";XK.tip="";snd("click");xkUI();tick()}
function xkWeigh(){if(XK.anim<1||!XK.order.length){if(!XK.order.length){XK.msg="The crate is empty! Tap things to pack them.";snd("buzz");tick()}return}
  XS.tries++;XK.w=xkKg();XK.anim=0;XK.shown=0;XK.msg="";XK.tip="";snd("click");$("xkW").disabled=true;tick()}
function xkJudge(){const kg=XK.w,miss=xkMiss();
  if(kg>20){XK.tip=`Too heavy! ${kg} kg is ${kg-20} kg over the limit. Take something out.`;snd("buzz")}
  else if(miss.length){const k=miss[0],need=XNEED[k]-(XK.n[k]||0);XK.tip=`${kg} kg, but something on the crew list is missing. Check the ${k==="food"?"food":k==="water"?"water":"tent"} again.`;snd("buzz")}
  else if(kg<18){XK.tip=`Only ${kg} kg. There's room for ${18-kg} to ${20-kg} kg more. Add something useful!`;snd("buzz")}
  else{XK.ok=true;XK.best=kg;XK.tip=kg===20?"20 kg exactly. Not a kilogram wasted! Crate sealed.":`${kg} kg. Crate sealed and ready!`;snd("ok")}
  $("xkW").disabled=false}
function xkUI(){const b=$("xkItems");if(!b)return;b.querySelectorAll("[data-it]").forEach(el=>{const it=XCI.find(i=>i.k===el.dataset.it),n=XK.n[it.k]||0;el.querySelector("i").textContent=n?"× "+n:""})}
function xkIcon(k,x,y,w,h){const c=g,cx=x+w/2,by=y+h;c.save();
  if(k==="food"){c.beginPath();c.moveTo(x+3,y+6);for(let i=0;i<=4;i++)c.lineTo(x+3+i*(w-6)/4,y+(i%2?2:6));c.lineTo(x+w-3,by-2);c.lineTo(x+3,by-2);c.closePath();xaFillShade(c,"#ff9f1c",x,x+w,y,by);xaStroke(c,2);xaRR(c,cx-8,y+h*.45,16,9,2,"#fff",1.2);c.fillStyle="#c1440e";c.fillRect(cx-5,y+h*.45+3,10,2)}
  else if(k==="water"){c.beginPath();c.roundRect(x+6,y+8,w-12,h-10,7);xaFillShade(c,"#4cc9f0",x+6,x+w-6,y+8,by);xaStroke(c,2);c.fillStyle="rgba(255,255,255,.45)";c.fillRect(x+9,y+h*.45,w-18,3);xaRR(c,cx-6,y+2,12,7,2,"#1f6fb0",1.6);c.beginPath();c.roundRect(x+w-20,y+12,9,h*.4,4);c.lineWidth=2.5;c.strokeStyle="#1f6fb0";c.stroke()}
  else if(k==="tent"){c.beginPath();c.roundRect(x+3,y+6,w-6,h-8,h/2-4);xaFillShade(c,"#22c3a6",x,x+w,y,by);xaStroke(c,2);[.3,.7].forEach(f=>xaRR(c,x+w*f-4,y+4,8,h-4,2,"#13836f",1.5));c.beginPath();c.ellipse(x+w-12,y+h/2+1,5,(h-12)/2,0,0,7);c.strokeStyle="rgba(31,42,68,.4)";c.lineWidth=1.5;c.stroke()}
  else if(k==="tools"){c.beginPath();c.roundRect(x+3,y+9,w-6,h-11,5);xaFillShade(c,"#9aa3b8",x,x+w,y,by);xaStroke(c,2);c.beginPath();c.roundRect(cx-12,y+2,24,9,4);c.lineWidth=3;c.strokeStyle="#1f2a44";c.stroke();xaRR(c,cx-5,y+h*.5,10,6,1,"#ffc93c",1.2)}
  else if(k==="wheel"){const r=Math.min(w,h)/2-2;c.beginPath();c.arc(cx,y+h/2,r,0,7);c.fillStyle="#3a4256";c.fill();xaStroke(c,2);c.beginPath();c.arc(cx,y+h/2,r*.45,0,7);c.fillStyle="#cfd6e4";c.fill();xaStroke(c,1.5);c.strokeStyle="rgba(255,255,255,.25)";c.lineWidth=2;c.beginPath();c.arc(cx,y+h/2,r*.78,3.5,4.6);c.stroke()}
  else if(k==="seeds"){c.beginPath();c.moveTo(x+6,by-2);c.quadraticCurveTo(x+2,y+10,cx-5,y+8);c.lineTo(cx+5,y+8);c.quadraticCurveTo(x+w-2,y+10,x+w-6,by-2);c.closePath();xaFillShade(c,"#d8b98a",x,x+w,y,by);xaStroke(c,2);c.strokeStyle="#2f8a2a";c.lineWidth=2;c.beginPath();c.moveTo(cx,by-8);c.lineTo(cx,by-15);c.stroke();c.fillStyle="#3fae3a";c.beginPath();c.ellipse(cx-3,by-15,3,1.8,-.5,0,7);c.ellipse(cx+3,by-16,3,1.8,.5,0,7);c.fill()}
  else if(k==="teddy"){xaTeddy(c,cx,by-1,Math.min(.9,h/30))}
  c.restore()}
function drawCrate(){const kg=xkKg(),c=g;
  /* supply bay interior */
  const wg=c.createLinearGradient(0,0,0,330);wg.addColorStop(0,"#dfe6f2");wg.addColorStop(1,"#eef2f8");c.fillStyle=wg;c.fillRect(0,0,640,400);
  c.strokeStyle="rgba(31,42,68,.08)";c.lineWidth=2;for(let x=40;x<640;x+=64){c.beginPath();c.moveTo(x,0);c.lineTo(x,330);c.stroke()}
  /* window with the rocket outside */
  c.save();c.beginPath();c.roundRect(196,28,150,84,10);c.clip();const sk=c.createLinearGradient(0,28,0,112);sk.addColorStop(0,"#5fb6f5");sk.addColorStop(1,"#d8f0ff");c.fillStyle=sk;c.fillRect(196,28,150,84);c.fillStyle="#86cc6c";c.fillRect(196,100,150,12);xaRocket(c,296,104,.42,{});xaCloud(c,222,52,.45);c.restore();
  xaRR(c,196,28,150,84,10,null,3.5);c.fillStyle=XINK;c.fillRect(269,28,3,84);
  /* floor */
  const fg=c.createLinearGradient(0,330,0,400);fg.addColorStop(0,"#b9c3d6");fg.addColorStop(1,"#9aa6bd");c.fillStyle=fg;c.fillRect(0,330,640,70);c.fillStyle=XINK;c.fillRect(0,328,640,3);
  c.save();c.beginPath();c.rect(0,390,640,10);c.clip();for(let x=-10;x<640;x+=24){c.fillStyle="#ffc93c";c.beginPath();c.moveTo(x,400);c.lineTo(x+10,390);c.lineTo(x+22,390);c.lineTo(x+12,400);c.fill()}c.restore();
  /* crate (cut-away so you can see inside) */
  c.beginPath();c.roundRect(40,124,262,192,8);c.fillStyle="#7a4a22";c.fill();
  c.strokeStyle="rgba(0,0,0,.18)";c.lineWidth=2;for(let y=150;y<316;y+=28){c.beginPath();c.moveTo(44,y);c.lineTo(298,y);c.stroke()}
  let x=52,y=308;const items=[];XK.order.forEach(k=>items.push(XCI.find(i=>i.k===k)));
  items.slice().sort((a,b)=>b.kg-a.kg).forEach(it=>{const w=it.kg===5?110:it.kg===3?70:it.kg===2?50:36,h=it.kg===5?44:it.kg>=2?38:30;if(x+w>292){x=52;y-=46}xkIcon(it.k,x,y-h,w,h);x+=w+4});
  c.lineWidth=12;c.strokeStyle="#cf9150";c.beginPath();c.roundRect(40,124,262,192,8);c.stroke();c.lineWidth=3;c.strokeStyle=XINK;c.beginPath();c.roundRect(34,118,274,204,10);c.stroke();c.beginPath();c.roundRect(46,130,250,180,4);c.stroke();
  [[34,118],[290,118],[34,304],[290,304]].forEach(([a,b])=>xaRR(c,a,b,18,18,3,"#8d96ab",2));
  xaRR(c,74,108,194,24,6,"#f2d3a2",2.5);xt("MARS CRATE · MAX 20 kg",171,125,13,XINK,"center");
  /* scale */
  xaRR(c,24,320,294,12,4,"#5a6278",3);xaRR(c,124,332,96,40,8,"#7d879e",3);xaRR(c,136,339,72,24,5,"#0f1a2e",2);
  const shown=XK.w==null?null:Math.round(XK.shown);xt(shown==null?"? kg":shown+" kg",172,358,17,shown!=null&&XK.anim>=1?(XK.ok?"#7dffb0":XK.w>20?"#ff8a8a":"#ffd166"):"#9ff7ff","center",1);
  /* gauge */
  const gx=318,gy=128,gh=188,Yk=k=>gy+gh-gh*k/24;xaRR(c,gx,gy,16,gh,6,"#fff",2.5);
  c.fillStyle="rgba(34,195,166,.3)";c.fillRect(gx-4,Yk(20),24,Yk(18)-Yk(20));c.strokeStyle="#13836f";c.lineWidth=2;c.setLineDash([4,3]);c.strokeRect(gx-4,Yk(20),24,Yk(18)-Yk(20));c.setLineDash([]);
  if(XK.w!=null){const v=Math.min(24,XK.shown);c.fillStyle=XK.anim<1?"#ffc93c":XK.w>20?"#ff6b6b":XK.w>=18?"#22c3a6":"#ffc93c";c.fillRect(gx+3,Yk(v),10,gy+gh-3-Yk(v))}
  [0,10,20].forEach(k=>{c.fillStyle=XINK;c.fillRect(gx+16,Yk(k)-1,5,2);xt(k+"",gx+24,Yk(k)+4,11,"#5a6278")});
  /* crew list clipboard */
  xaRR(c,364,22,264,356,14,"#c98a4b",3.5);xaRR(c,374,34,244,334,8,"#fffdf5",2.5);xaRR(c,454,14,84,24,7,"#9aa3b8",3);xt("CREW LIST",390,66,20,XINK,"left",1);
  const lines=[["food","Food: each astronaut eats 1 pack a day. 2 astronauts, 3 days."],["water","Water: the crew drinks 1 jug a day for 3 days."],["tent","Tent: 1 to sleep in."]];
  let ly=94;lines.forEach(([k,t])=>{const ok=(XK.n[k]||0)>=XNEED[k],over=(XK.n[k]||0)>XNEED[k];c.beginPath();c.arc(398,ly+2,10,0,7);c.fillStyle=ok?"#22c3a6":"#fff";c.fill();c.lineWidth=2.5;c.strokeStyle=XINK;c.stroke();if(ok)xt("✓",398,ly+7,13,"#fff","center");
    const end=xwrap(t,416,ly+7,190,18,14,XINK);xt(`Packed: ${XK.n[k]||0}`+(over?" (more than needed)":""),416,end+19,13,ok?"#13836f":"#8a5a00");ly=end+38});
  c.strokeStyle="rgba(31,42,68,.2)";c.lineWidth=2;c.setLineDash([5,5]);c.beginPath();c.moveTo(390,ly-8);c.lineTo(604,ly-8);c.stroke();c.setLineDash([]);
  xwrap("Then add useful extras until the crate weighs 18 to 20 kg.",390,ly+12,214,18,14,"#6b3fa0");
  if(XK.msg)xbubble(XK.msg,12,12,340,"#fff8d6");else if(XK.tip&&XK.anim>=1)xbubble(XK.tip,12,12,340,XK.ok?"#d8fff1":"#ffe8e0");
  xchips([`Things packed: ${XK.order.length}`,XK.w==null?"Weight: press Weigh it!":`Last weigh-in: ${XK.w} kg`]);}
XD.xcrate=()=>{drawCrate();xstars(LV[cur])};
const XL=[{id:"mars-1",sn:1,k:"xcrate",n:"Pack the crate",
 say:()=>"Hi crew, I'm Numi, your supply officer! Our crate holds 20 kg at most. Read the crew list, tap things to pack them, then press Weigh it!",
 hint:()=>"2 astronauts × 3 days = 6 food packs (6 kg). 3 water jugs = 6 kg. The tent is 5 kg. That's 17 kg, so add 1 to 3 kg of extras.",
 fact:"Rocket engineers count every kilogram. The heavier the load, the more fuel it takes to lift it off the ground. That's why astronauts pack carefully!",
 bonusName:"exactly 20 kg",
 init(){Object.assign(XK,{n:{},order:[],w:null,shown:null,anim:1,ok:false,msg:"",tip:"",best:null})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Tap to pack</p><div class="row" id="xkItems" style="margin-bottom:12px">${XCI.map(it=>`<button class="btn" data-it="${it.k}" style="background:${it.c};color:${it.k==="wheel"?"#fff":"#1f2a44"}">${it.n} · ${it.kg} kg <i style="font-style:normal"></i></button>`).join("")}</div><div class="row"><button class="btn go" id="xkW">Weigh it!</button><button class="btn" id="xkU">Take one out</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("xkItems").querySelectorAll("[data-it]").forEach(b=>b.onclick=()=>xkAdd(b.dataset.it));$("xkU").onclick=xkUndo;$("xkW").onclick=xkWeigh;xkUI()},
 step(dt){if(XK.anim>=1)return false;XK.anim=Math.min(1,XK.anim+dt/1.1);XK.shown=XK.w*(1-Math.pow(1-XK.anim,3));if(XK.anim>=1){XK.shown=XK.w;xkJudge()}return true},
 checks:()=>[{t:"Pack everything on the crew list",ok:xkMiss().length===0},{t:"Weigh it: 18 to 20 kg",ok:XK.ok}],
 bonus:()=>({t:"Bonus star: pack exactly 20 kg",ok:XK.ok&&XK.best===20}),
 result:()=>({kg:XK.best,wheel:(XK.n.wheel||0)>0,seeds:(XK.n.seeds||0)>0,teddy:(XK.n.teddy||0)>0,tools:(XK.n.tools||0)>0}),
 report:r=>`Crate packed: ${r.kg} kg.`+(r.wheel?" The spare wheel will give the rover a second chance.":"")+(r.seeds?" The extra seeds will grow more potatoes.":"")+(r.teddy?" And the teddy bear is coming too!":"")}];

/* Volcano stage 3: Buy the supplies (Numi). Money is counted in cents. */
const VMLEFT=xn(XC0.left,0,40,20),VMW=3000+VMLEFT*100;
const VMI=[{k:"mask",n:"Dust masks",sub:"pack of 6",p:250,c:"#e8eef8",max:8,need:4},{k:"water",n:"Water",sub:"crate of 12",p:475,c:"#4cc9f0",max:4,need:2},{k:"torch",n:"Flashlight",sub:"1 flashlight",p:125,c:"#ffc93c",max:10,need:6},
  {k:"batt",n:"Battery pack",sub:"for Bolt",p:350,c:"#8bc34a",max:1},{k:"treat",n:"Goat treats",sub:"for Coco",p:175,c:"#c98a4b",max:1},{k:"aid",n:"First aid kit",sub:"",p:525,c:"#ff8a8a",max:1},{k:"radio",n:"Radio",sub:"",p:600,c:"#ff9f1c",max:1}];
const VMC=[1000,500,100,25,10,5];
const VM={n:{},order:[],ph:"shop",tip:"",paid:[],chk:0,a:1,ok:false,payTries:0,best:null,fewest:false};
const vm$=c=>"$"+(c/100).toFixed(2);
const vmTot=()=>VMI.reduce((a,it)=>a+(VM.n[it.k]||0)*it.p,0);
const vmPaid=()=>VM.paid.reduce((a,b)=>a+b,0);
const vmMin=v=>{let n=0;VMC.forEach(c=>{n+=Math.floor(v/c);v%=c});return n};
function vmAdd(k){if(VM.ph!=="shop"||VM.a<1)return;const it=VMI.find(i=>i.k===k),h=VM.n[k]||0;if(h>=it.max){VM.tip=it.max===1?`The shop only has one ${it.n.toLowerCase()}.`:`That's all the ${it.n.toLowerCase()} the shop has.`;snd("buzz");tick();return}
  VM.n[k]=h+1;VM.order.push(k);VM.tip="";snd("click");vmUI();tick()}
function vmUndo(){if(VM.a<1)return;if(VM.ph==="pay"){if(VM.paid.length){VM.paid.pop();VM.tip="";snd("click");tick()}return}if(VM.ph!=="shop")return;const k=VM.order.pop();if(!k)return;VM.n[k]--;VM.tip="";snd("click");vmUI();tick()}
function vmCheck(){if(VM.ph!=="shop"||VM.a<1)return;if(!VM.order.length){VM.tip="The basket is empty! Tap things to put them in.";snd("buzz");tick();return}XS.tries++;VM.ph="checking";VM.a=0;VM.tip="";snd("click");tick()}
function vmJudge(){const miss=VMI.filter(it=>it.need&&(VM.n[it.k]||0)<it.need),tot=vmTot();VM.ph="shop";
  if(miss.length){const it=miss[0],h=VM.n[it.k]||0;VM.tip=it.k==="mask"?`${h} pack${h===1?"":"s"} of masks is only ${h*6} masks, but 24 villagers need one each. How many packs of 6 make 24?`:it.k==="water"?`${h} crate${h===1?"":"s"} of water is only ${h*12} bottles, but 24 villagers need one each. How many crates of 12 make 24?`:`${h} flashlight${h===1?"":"s"}, but there are 6 families. Each family needs one.`;snd("buzz")}
  else if(tot>VMW){VM.tip=`That comes to ${vm$(tot)}, but we only have ${vm$(VMW)}. Take an extra out.`;snd("buzz")}
  else{VM.ph="pay";VM.paid=[];VM.tip=`Everything on the list! The total is ${vm$(tot)}. Now tap the money to pay exactly ${vm$(tot)}.`;snd("ok")}
  vmUI()}
function vmCoin(v){if(VM.ph!=="pay"||VM.a<1)return;if(VM.paid.length>=30){VM.tip="That's a lot of money on the counter! Take some back.";snd("buzz");tick();return}VM.paid.push(v);VM.tip="";snd("click");tick()}
function vmPay(){if(VM.ph!=="pay"||VM.a<1)return;if(!VM.paid.length){VM.tip=`Tap the bills and coins below to make ${vm$(vmTot())}.`;snd("buzz");tick();return}XS.tries++;VM.payTries++;VM.ph="paying";VM.a=0;VM.tip="";snd("click");tick()}
function vmJudgePay(){const tot=vmTot(),p=vmPaid(),d=p-tot;VM.ph="pay";
  if(d===0){const n=VM.paid.length,mn=vmMin(tot);VM.ok=true;VM.ph="done";VM.fewest=VM.fewest||n<=mn;VM.best={spent:tot,n};
    VM.tip=n<=mn?`Paid ${vm$(tot)} exactly with just ${n} bills and coins. The fewest possible!`:`Paid ${vm$(tot)} exactly! You used ${n} bills and coins. It can be done with ${mn}: use the biggest ones first.`;snd("ok")}
  else{VM.tip=`You put down ${vm$(p)}. That's ${vm$(Math.abs(d))} too ${d>0?"much":"little"}. `+(d>0?"Take some back.":"Add some more.");snd("buzz")}
  vmUI()}
function vmUI(){const b=$("vmItems");if(b){b.querySelectorAll("[data-it]").forEach(el=>{const n=VM.n[el.dataset.it]||0;el.querySelector("i").textContent=n?" × "+n:"";el.disabled=VM.ph!=="shop"})}
  const p=$("vmPayRow"),s=$("vmShopRow");if(p&&s){p.hidden=!(VM.ph==="pay"||VM.ph==="paying"||VM.ph==="done");s.hidden=!p.hidden}
  const u=$("vmU");if(u)u.textContent=VM.ph==="pay"||VM.ph==="paying"?"Take money back":"Take one out";}
function vmIcon(k,x,y,s){const c=g;c.save();c.translate(x,y);c.scale(s,s);
  if(k==="mask"){xaRR(c,-18,-26,36,26,4,"#e8eef8",2);c.beginPath();c.ellipse(0,-13,11,7,0,0,7);c.fillStyle="#fff";c.fill();xaStroke(c,1.6);c.strokeStyle="#9aa3b8";c.lineWidth=1.2;c.beginPath();c.moveTo(-11,-13);c.lineTo(-17,-18);c.moveTo(11,-13);c.lineTo(17,-18);c.moveTo(-7,-15);c.lineTo(7,-15);c.moveTo(-7,-11);c.lineTo(7,-11);c.stroke()}
  else if(k==="water"){xaRR(c,-20,-18,40,18,3,"#cf9150",2);for(let j=0;j<4;j++){xaRR(c,-17+j*9,-32,7,16,3,"#7fd6ff",1.4);xaRR(c,-15.5+j*9,-35,4,4,1,"#1f6fb0",1)}xaRR(c,-20,-18,40,18,3,null,2)}
  else if(k==="torch"){c.rotate(-.5);xaRR(c,-5,-28,10,26,3,"#ffc93c",2);c.beginPath();c.moveTo(-8,-28);c.lineTo(-6,-36);c.lineTo(6,-36);c.lineTo(8,-28);c.closePath();c.fillStyle="#cfd6e4";c.fill();xaStroke(c,2);c.fillStyle="#fff7c0";c.fillRect(-5,-35,10,2)}
  else if(k==="batt"){xaRR(c,-16,-24,32,22,4,"#8bc34a",2);xaRR(c,16,-17,4,8,1,"#5a6278",1.4);c.fillStyle="#fff";c.font="900 13px Nunito, sans-serif";c.textAlign="center";c.fillText("+",-6,-9);c.textAlign="left"}
  else if(k==="treat"){c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(-18,-20,-8,-26);c.lineTo(8,-26);c.quadraticCurveTo(18,-20,14,0);c.closePath();xaFillShade(c,"#c98a4b",-16,16,-26,0);xaStroke(c,2);c.fillStyle="#f4f1e8";c.beginPath();c.ellipse(0,-12,6,5,0,0,7);c.fill();c.fillStyle=XINK;c.beginPath();c.arc(-2,-13,1,0,7);c.arc(2,-13,1,0,7);c.fill()}
  else if(k==="aid"){xaRR(c,-17,-24,34,24,4,"#fff",2);c.fillStyle="#ff4d3d";c.fillRect(-3,-20,6,16);c.fillRect(-8,-15,16,6);xaRR(c,-6,-28,12,5,2,"#9aa3b8",1.4)}
  else if(k==="radio"){xaRR(c,-18,-24,36,24,5,"#ff9f1c",2);c.beginPath();c.arc(-7,-12,6,0,7);c.fillStyle="#5a6278";c.fill();xaStroke(c,1.4);xaRR(c,3,-19,11,6,1,"#9ff7ff",1.2);c.strokeStyle=XINK;c.lineWidth=2;c.beginPath();c.moveTo(12,-24);c.lineTo(18,-38);c.stroke()}
  c.restore()}
function vmMoney(v,x,y){const c=g;if(v>=100){c.save();c.translate(x,y);c.rotate(-.04);xaRR(c,-22,-11,44,22,3,v===1000?"#a8e0b0":v===500?"#c8e8a0":"#d8f0c8",2);c.beginPath();c.ellipse(0,0,7,8,0,0,7);c.strokeStyle="rgba(31,42,68,.4)";c.lineWidth=1.2;c.stroke();xt("$"+v/100,-17,5,10,"#2f6a3a","left",1);c.restore()}
  else{const r=v===25?11:v===5?9.5:8.5;c.beginPath();c.arc(x,y,r,0,7);xaFillShade(c,"#d8dde6",x-r,x+r,y-r,y+r,"rgba(31,42,68,.18)","rgba(255,255,255,.5)");xaStroke(c,1.8);xt(v+"¢",x,y+4,r>10?10:9,XINK,"center")}}
function drawVShop(){const c=g,T=performance.now()/1000,tot=vmTot();
  /* shop back wall */const wg=c.createLinearGradient(0,0,0,260);wg.addColorStop(0,"#ffe2b8");wg.addColorStop(1,"#f6cf98");c.fillStyle=wg;c.fillRect(0,0,640,400);
  c.strokeStyle="rgba(150,90,30,.18)";c.lineWidth=2;for(let x=0;x<640;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,256);c.stroke()}
  /* window with the volcano */c.save();c.beginPath();c.roundRect(240,100,124,72,10);c.clip();c.translate(0,40);xvIsland(c,364,140,128,{t:T,puff:.85,glow:.6,lava:.5,vx:302,vw:116,vh:56,ash:.3});c.restore();xaRR(c,240,100,124,72,10,null,3.5);c.fillStyle=XINK;c.fillRect(300,100,3,72);
  /* shopkeeper */xvPerson(c,300,252,1.5,{shirt:"#f15bb5",skin:XV_SKIN[2],hair:XV_HAIR[0],hat:1,wave:VM.ph==="done",t:T});
  /* shelves */for(let r=0;r<3;r++){xaRR(c,10,138+r*56,214,8,2,"#a8703a",2)}
  const pos=[[44,138],[116,138],[188,138],[44,194],[116,194],[188,194],[116,250]];VMI.forEach((it,i)=>{const[x,y]=pos[i];vmIcon(it.k,x,y,.85);xaRR(c,x-24,y+3,48,15,4,it.need?"#fffdf5":"#fff3c4",1.5);xt(vm$(it.p),x,y+14.5,10,XINK,"center",1)});
  /* list clipboard */xaRR(c,392,10,240,240,12,"#c98a4b",3);xaRR(c,400,20,224,222,7,"#fffdf5",2.2);xaRR(c,480,4,64,18,6,"#9aa3b8",2.5);xt("SUPPLY LIST",412,44,16,XINK,"left",1);
  const lines=[["mask","Masks: 1 for each of 24 villagers. Packs of 6.",h=>`${h*6} masks`],["water","Water: 1 bottle for each villager. Crates of 12.",h=>`${h*12} bottles`],["torch","Flashlights: 1 for each of the 6 families.",h=>`${h} flashlight${h===1?"":"s"}`]];
  let ly=62;lines.forEach(([k,t,f])=>{const it=VMI.find(i=>i.k===k),h=VM.n[k]||0,ok=h>=it.need;c.beginPath();c.arc(420,ly+2,9,0,7);c.fillStyle=ok?"#22c3a6":"#fff";c.fill();c.lineWidth=2.2;c.strokeStyle=XINK;c.stroke();if(ok)xt("✓",420,ly+7,12,"#fff","center");
    const end=xwrap(t,436,ly+6,182,15,12,XINK);xt(`In the basket: ${f(h)}`,436,end+15,11,ok?"#13836f":"#8a5a00");ly=end+30});
  c.strokeStyle="rgba(31,42,68,.2)";c.setLineDash([5,5]);c.beginPath();c.moveTo(410,ly-8);c.lineTo(614,ly-8);c.stroke();c.setLineDash([]);xt(`Spend up to ${vm$(VMW)}. Extras are up to you!`,412,ly+8,11.5,"#6b3fa0");
  /* counter */const cg=c.createLinearGradient(0,256,0,400);cg.addColorStop(0,"#b07a44");cg.addColorStop(1,"#8a5a32");c.fillStyle=cg;c.fillRect(0,256,640,144);c.fillStyle=XINK;c.fillRect(0,254,640,3);c.fillStyle="#c98a4b";c.fillRect(0,257,640,10);
  c.strokeStyle="rgba(60,30,10,.25)";c.lineWidth=2;for(let x=40;x<640;x+=80){c.beginPath();c.moveTo(x,270);c.lineTo(x,400);c.stroke()}
  /* basket */c.beginPath();c.moveTo(20,300);c.lineTo(34,392);c.lineTo(250,392);c.lineTo(264,300);c.closePath();xaFillShade(c,"#e0b050",20,264,300,392,"rgba(120,70,10,.2)");xaStroke(c,3);c.strokeStyle="rgba(120,70,10,.4)";c.lineWidth=1.5;for(let y=316;y<390;y+=12){c.beginPath();c.moveTo(24,y);c.lineTo(260,y);c.stroke()}
  let bx=46,by=318;const items=VM.order.map(k=>k);items.forEach((k,j)=>{if(j>=18)return;vmIcon(k,46+(j%6)*38,320+Math.floor(j/6)*30-2,.62)});
  if(!items.length)xt("Basket",142,352,15,"rgba(90,50,10,.55)","center",1);
  /* till */xaRR(c,288,276,150,64,10,"#5a6278",3);xaRR(c,298,284,130,48,6,"#0f1a2e",2);xt("TOTAL",306,300,10,"#9ff7ff");xt(vm$(tot),420,302,15,"#fff","right",1);xt("PAID",306,324,10,"#9ff7ff");const pd=vmPaid();xt(vm$(pd),420,326,15,VM.ph==="done"?"#7dffb0":pd>tot&&VM.ph!=="shop"?"#ffb3a8":"#ffd166","right",1);
  /* money on the counter */const big=VM.paid.filter(v=>v>=100),sm=VM.paid.filter(v=>v<100);big.slice(0,12).forEach((v,j)=>vmMoney(v,476+(j%3)*50,290+Math.floor(j/3)*12));sm.slice(0,18).forEach((v,j)=>vmMoney(v,470+(j%6)*26,352+Math.floor(j/6)*18));
  if(VM.ph==="shop"&&!VM.paid.length){xaRR(c,452,300,176,34,10,"rgba(255,255,255,.5)",2);xt("Money goes here",540,322,12,"rgba(90,50,10,.7)","center",1)}
  const msg=VM.ph==="checking"?"Checking the list...":VM.ph==="paying"?"Counting your money...":VM.tip||"Read the supply list, tap things to put them in the basket, then press Check the list!";
  xbubble(msg,10,8,372,VM.ph==="checking"||VM.ph==="paying"?"#fff8d6":VM.tip?(VM.ph==="pay"&&!VM.payTries||VM.ph==="done"?"#d8fff1":/^Every/.test(VM.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Money: ${vm$(VMW)}`,`Basket total: ${vm$(tot)}`,VM.ph==="shop"||VM.ph==="checking"?`Things in basket: ${VM.order.length}`:`Bills and coins down: ${VM.paid.length}`]);}
XD.vshop=()=>{drawVShop();xstars(LV[cur])};
XL.push(xvM({id:"volc-3",sn:3,k:"vshop",n:"Buy the supplies",
 say:()=>`Numi here, supply officer! The village shelter on Safe Hill needs supplies for 24 villagers. We have ${vm$(VMW)}`+(VMLEFT?`, including the $${VMLEFT} Gizmo saved on the bridge`:"")+`. Fill the basket, press Check the list, then pay the exact amount!`,
 hint:()=>`24 ÷ 6 = 4 packs of masks. 24 ÷ 12 = 2 crates of water. 6 flashlights. That's $10.00 + $9.50 + $7.50 = $27.00. Pay with big bills first, then coins.`,
 fact:"Shopkeepers count money starting with the <b>biggest</b> bills and coins. That way you use the fewest pieces, and it's quicker to check.",
 bonusName:"pay with the fewest bills and coins",
 init(){Object.assign(VM,{n:{},order:[],ph:"shop",tip:"",paid:[],chk:0,a:1,ok:false,payTries:0,best:null,fewest:false})},
 ui:()=>`<div id="vmShopRow"><p style="margin:0 0 6px;font-weight:800">Tap to put in the basket</p><div class="row" id="vmItems" style="margin-bottom:12px">${VMI.map(it=>`<button class="btn" data-it="${it.k}" style="background:${it.c};padding:8px 12px;font-size:15px">${it.n}${it.sub?" ("+it.sub+")":""} · ${vm$(it.p)}<i style="font-style:normal"></i></button>`).join("")}</div><div class="row"><button class="btn go" id="vmChk">Check the list</button></div></div>
  <div id="vmPayRow" hidden><p style="margin:0 0 6px;font-weight:800">Tap money to put it on the counter</p><div class="row" id="vmMoney" style="margin-bottom:12px">${VMC.map(v=>`<button class="btn" data-v="${v}" style="min-width:62px;background:${v>=100?"#c8e8a0":"#e8edf5"}">${v>=100?"$"+v/100:v+"¢"}</button>`).join("")}</div><div class="row"><button class="btn go" id="vmPay">Pay!</button></div></div>
  <div class="row"><button class="btn" id="vmU">Take one out</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("vmItems").querySelectorAll("[data-it]").forEach(b=>b.onclick=()=>vmAdd(b.dataset.it));$("vmMoney").querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>vmCoin(+b.dataset.v));$("vmChk").onclick=vmCheck;$("vmPay").onclick=vmPay;$("vmU").onclick=vmUndo;vmUI()},
 step(dt){if(VM.ph==="checking"||VM.ph==="paying"){VM.a=Math.min(1,VM.a+dt/.9);if(VM.a>=1){VM.ph==="checking"?vmJudge():vmJudgePay()}return true}return false},
 checks:()=>[{t:"Put everything on the supply list in the basket",ok:VM.ph==="pay"||VM.ph==="paying"||VM.ph==="done"},{t:"Pay the exact amount",ok:VM.ok}],
 bonus:()=>({t:"Bonus star: pay with the fewest bills and coins",ok:VM.ok&&VM.fewest}),
 result:()=>({spent:VM.best.spent,batt:(VM.n.batt||0)>0,treat:(VM.n.treat||0)>0,aid:(VM.n.aid||0)>0,radio:(VM.n.radio||0)>0}),
 report:r=>`Supplies bought for ${vm$(r.spent)}.`+(r.batt?" The battery pack will power Bolt's headlight.":"")+(r.treat?" Coco will come running for those treats!":"")}));

/* Storm stage 2: Time the warnings (Numi). Times are minutes after midnight, all in the afternoon or evening. */
const MSARR=xn(XC0.arr,18,20,19);
const MS={at:0,dur:180,cards:[],ti:0,m:0,ph:"set",a:1,tip:"",wrong:0,set:[],done:false};
const msFmt=m=>xsClock(m)+" PM";
const msDur=d=>{const h=Math.floor(d/60),m=d%60;return(h?`${h} hour${h>1?"s":""}`:"")+(h&&m?" ":"")+(m?`${m} minutes`:"")};
function msPlan(){const offs=[10,20,25,35,40,50];MS.at=MSARR*60+offs[Math.floor(Math.random()*offs.length)];
  const ds=[150,180,210,240].filter(d=>MS.at+d<=23*60+55);MS.dur=ds[Math.floor(Math.random()*ds.length)];
  MS.cards=[{k:"siren",n:"Warning siren",ico:"siren",back:120,text:`Sound the warning siren 2 hours before Ziggy arrives.`},
    {k:"gate",n:"Harbor flood gate",ico:"gate",back:75,text:`Close the harbor flood gate 1 hour 15 minutes before Ziggy arrives.`},
    {k:"bus",n:"Last bus to the shelter",ico:"bus",back:40,text:`The last bus to the shelter leaves 40 minutes before Ziggy arrives.`},
    {k:"end",n:"All clear",ico:"sun",fwd:MS.dur,text:`Ziggy will blow for ${msDur(MS.dur)}. What time will the storm be over?`}];
  MS.cards.forEach(c=>c.v=c.fwd?MS.at+c.fwd:MS.at-c.back)}
function msNudge(d){if(MS.done||MS.ph!=="set")return;MS.m=Math.max(12*60,Math.min(23*60+55,MS.m+d));MS.tip="";snd("click");msUI();tick()}
function msSet(){if(MS.done||MS.ph!=="set")return;XS.tries++;MS.ph="check";MS.a=0;MS.tip="";snd("click");msUI();tick()}
function msJudge(){const cd=MS.cards[MS.ti],d=MS.m-cd.v;MS.ph="set";
  if(d===0){MS.set.push(cd.v);snd("ok");MS.ti++;
    if(MS.ti>=MS.cards.length){MS.done=true;MS.ph="done";MS.tip=`Every warning is on the clock! The storm is over at ${msFmt(cd.v)}.`}
    else{MS.tip=`${cd.n}: ${msFmt(cd.v)}. Got it! Next card. The clock goes back to Ziggy's arrival time.`;MS.m=MS.at}}
  else{MS.wrong++;snd("buzz");const ad=Math.abs(d),txt=ad%60===0?`${ad/60} hour${ad>60?"s":""}`:ad>60?msDur(ad):`${ad} minutes`;
    MS.tip=`That's ${txt} too ${d>0?"late":"early"}. `+(cd.fwd?`Start at ${msFmt(MS.at)} and count forward ${msDur(cd.fwd)}.`:`Start at ${msFmt(MS.at)} and count back ${msDur(cd.back)}.`)}
  msUI()}
function msUI(){const s=$("msSet");if(!s)return;s.disabled=MS.done||MS.ph!=="set";["msH-","msM-","msM+","msH+"].forEach(id=>$(id).disabled=MS.done||MS.ph!=="set")}
/* ---- drawing ---- */
function msFace(c,cx,cy,r,m){c.fillStyle="rgba(0,0,0,.15)";c.beginPath();c.arc(cx+5,cy+8,r+12,0,7);c.fill();
  c.beginPath();c.arc(cx,cy,r+12,0,7);const rg=c.createLinearGradient(cx-r,cy-r,cx+r,cy+r);rg.addColorStop(0,"#6f97ee");rg.addColorStop(1,"#2c4fa8");c.fillStyle=rg;c.fill();c.lineWidth=4;c.strokeStyle=XINK;c.stroke();
  c.beginPath();c.arc(cx,cy,r,0,7);const fc=c.createRadialGradient(cx-30,cy-40,8,cx,cy,r);fc.addColorStop(0,"#fff");fc.addColorStop(1,"#eef3f9");c.fillStyle=fc;c.fill();c.lineWidth=3;c.stroke();
  for(let k=0;k<60;k++){const a=k/60*2*Math.PI-Math.PI/2,big=k%5===0;c.strokeStyle=XINK;c.lineWidth=big?3.5:1.2;c.beginPath();c.moveTo(cx+Math.cos(a)*(r-(big?13:6)),cy+Math.sin(a)*(r-(big?13:6)));c.lineTo(cx+Math.cos(a)*(r-2),cy+Math.sin(a)*(r-2));c.stroke()}
  for(let h=1;h<=12;h++){const a=h/12*2*Math.PI-Math.PI/2;xt(h+"",cx+Math.cos(a)*(r-30),cy+Math.sin(a)*(r-30)+7,20,XINK,"center",1)}
  const mm=m%720,ha=mm/720*2*Math.PI-Math.PI/2,ma=(m%60)/60*2*Math.PI-Math.PI/2;c.lineCap="round";
  c.strokeStyle=XINK;c.lineWidth=10;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ha)*r*.5,cy+Math.sin(ha)*r*.5);c.stroke();c.strokeStyle="#ff6b6b";c.lineWidth=6;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ma)*r*.8,cy+Math.sin(ma)*r*.8);c.stroke();c.lineCap="butt";
  c.beginPath();c.arc(cx,cy,8,0,7);c.fillStyle=XINK;c.fill();c.beginPath();c.arc(cx,cy,3.5,0,7);c.fillStyle="#ffc93c";c.fill()}
function msIcon(c,k,x,y,s){if(k==="siren")xsSiren(c,x,y+16*s,.32*s,0,0);else if(k==="gate"){xsGate(c,x-9*s,y+8*s,18*s,16*s,1)}else if(k==="bus")xsBus(c,x,y+10*s,.24*s,{});else if(k==="sun"){c.beginPath();c.arc(x,y,7*s,0,7);c.fillStyle="#ffe270";c.fill();xaStroke(c,1.8);for(let q=0;q<8;q++){const a=q*.785;c.beginPath();c.moveTo(x+Math.cos(a)*9*s,y+Math.sin(a)*9*s);c.lineTo(x+Math.cos(a)*12*s,y+Math.sin(a)*12*s);c.lineWidth=2;c.strokeStyle="#f5b82e";c.stroke()}}
  else if(k==="storm"){xsCloud(c,x,y,.2*s,.8,0);c.beginPath();c.moveTo(x+1,y+2);c.lineTo(x-4,y+10);c.lineTo(x,y+10);c.lineTo(x-2,y+16);c.lineTo(x+6,y+6);c.lineTo(x+2,y+6);c.closePath();c.fillStyle="#ffd23f";c.fill();xaStroke(c,1.2)}}
function drawMStorm(){const c=g,T=performance.now()/1000;
  xsSky(c,640,400,{storm:.25+.12*Math.min(4,MS.ti),sun:[600,40],dusk:1});xsCloud(c,560,70,.55,.6,T);xsCloud(c,90,92,.45,.5,T+2);
  /* clock tower */
  c.beginPath();c.rect(64,108,192,212);xaFillShade(c,"#e8d6b8",64,256,108,320);xaStroke(c,3);c.strokeStyle="rgba(120,90,50,.25)";c.lineWidth=1.5;for(let y=124;y<320;y+=16){c.beginPath();c.moveTo(66,y);c.lineTo(254,y);c.stroke()}
  c.beginPath();c.moveTo(54,112);c.lineTo(160,66);c.lineTo(266,112);c.closePath();xaFillShade(c,"#3a6fd8",54,266,66,112);xaStroke(c,3);
  const ph=MS.ph==="check"?Math.sin(MS.a*Math.PI*6)*.6:0;msFace(c,160,206,82,MS.m);
  xaRR(c,92,292,136,30,9,"#0f1a2e",2.5);xt(msFmt(MS.m),160,314,20,"#7cf29a","center",1);
  /* notice card */
  const cd=MS.cards[MS.ti];c.fillStyle="rgba(0,0,0,.12)";c.beginPath();c.roundRect(304,82,326,190,16);c.fill();xaRR(c,298,76,326,190,16,"#fffdf5",3);
  c.strokeStyle="rgba(58,111,216,.15)";c.lineWidth=1.5;for(let y=150;y<256;y+=24){c.beginPath();c.moveTo(314,y);c.lineTo(608,y);c.stroke()}
  c.beginPath();c.arc(461,82,7,0,7);c.fillStyle="#ff6b6b";c.fill();xaStroke(c,2);
  xaRR(c,312,94,298,34,10,"#ffe8e0",2);msIcon(c,"storm",334,104,1);xt(`Ziggy arrives at ${msFmt(MS.at)}`,358,117,15,"#c1440e","left",1);
  if(cd){xt(`Card ${MS.ti+1} of ${MS.cards.length}`,314,150,14,"#3a6fd8");c.beginPath();c.arc(588,160,24,0,7);c.fillStyle="#e6eeff";c.fill();xaStroke(c,2.5);msIcon(c,cd.ico,588,cd.ico==="bus"?162:cd.ico==="siren"?150:160,cd.ico==="sun"?1.4:1.6);xwrap(cd.text,314,200,250,24,17)}
  else{xt("All four warnings are set!",314,160,18,"#22a37f","left",1);xt("Puffin Point is ready.",314,188,16)}
  /* timeline 2 PM .. 12 AM */
  const X=m=>40+(m-14*60)/(10*60)*560;xaRR(c,10,330,620,62,14,"#3a4256",3);c.fillStyle="#5a6278";c.fillRect(40,360,560,6);
  for(let h=14;h<=24;h++){const x=X(h*60);c.fillStyle="#cfd6e4";c.fillRect(x-1,354,2,18);xt(h===24?"12":String(h>12?h-12:h),x,388,11,"#cfd6e4","center",1)}
  c.fillStyle="rgba(255,77,61,.35)";c.fillRect(X(MS.at),356,X(MS.at+MS.dur)-X(MS.at),14);
  msIcon(c,"storm",X(MS.at),340,1.1);
  MS.cards.forEach((k,i)=>{if(i<MS.ti){msIcon(c,k.ico,X(k.v),342,1);c.fillStyle="#7cf29a";c.beginPath();c.arc(X(k.v),364,4,0,7);c.fill()}});
  const xm=X(MS.m);c.fillStyle="#ffc93c";c.beginPath();c.moveTo(xm,372);c.lineTo(xm-6,380);c.lineTo(xm+6,380);c.closePath();c.fill();xaStroke(c,1.5);
  if(MS.ph==="check"){xaGlow(c,160,206,110,`rgba(255,240,150,${.3+ph*.2})`)}
  const msg=MS.ph==="check"?"Checking the time...":MS.tip||"Use the buttons to move the clock, then press Set the clock!";
  xbubble(msg,10,8,620,MS.ph==="check"?"#fff8d6":MS.tip?(MS.done||/Got it/.test(MS.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Ziggy arrives: ${msFmt(MS.at)}`,`Warnings set: ${MS.ti} of 4`,`Wrong times: ${MS.wrong}`])}
XD.mstorm=()=>{drawMStorm();xstars(LV[cur])};
XL.push(xsM({id:"storm-2",sn:2,k:"mstorm",n:"Time the warnings",
 say:()=>`Numi here, on the Clock Tower! Fizz forecast about ${xsPM(MSARR)}, and the latest radar says Ziggy arrives at ${msFmt(MS.at)}. Now Puffin Point needs a timetable. Set the clock for each warning card, then press Set the clock!`,
 hint:()=>"Start at the storm time and count back. Example: 1 hour 15 minutes before 7:05 is 6:05 (back 1 hour), then 5:50 (back 15 more minutes). For the last card, count forward instead.",
 fact:"Towns give storm warnings <b>hours ahead</b>, so people have time to get home, tie up boats and get to a shelter. When you count back past an o'clock, go to the o'clock first, then keep going.",
 bonusName:"no wrong times",
 init(){Object.assign(MS,{ti:0,ph:"set",a:1,tip:"",wrong:0,set:[],done:false});msPlan();MS.m=MS.at},
 ui:()=>`<p style="margin:0 0 8px;font-weight:800">Move the clock</p><div class="row" style="margin-bottom:12px"><button class="btn" id="msH-">− 1 hour</button><button class="btn" id="msM-">− 5 min</button><button class="btn" id="msM+">+ 5 min</button><button class="btn" id="msH+">+ 1 hour</button></div><div class="row"><button class="btn go" id="msSet">Set the clock</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("msH-").onclick=()=>msNudge(-60);$("msM-").onclick=()=>msNudge(-5);$("msM+").onclick=()=>msNudge(5);$("msH+").onclick=()=>msNudge(60);$("msSet").onclick=msSet;msUI()},
 step(dt){if(MS.ph==="check"){MS.a=Math.min(1,MS.a+dt/.9);if(MS.a>=1)msJudge()}return true},
 checks:()=>[{t:"Set the siren time",ok:MS.ti>0},{t:"Set the flood gate time",ok:MS.ti>1},{t:"Set the last bus time",ok:MS.ti>2},{t:"Set the time the storm is over",ok:MS.ti>3}],
 bonus:()=>({t:"Bonus star: set every time with no wrong ones",ok:MS.done&&MS.wrong===0}),
 result:()=>({at:MS.at,dur:MS.dur,siren:MS.cards[0].v,wrong:MS.wrong}),
 report:r=>`Warnings ready! The siren sounds at ${msFmt(r.siren)}, and Ziggy blows from ${msFmt(r.at)} for ${msDur(r.dur)}.`}));
const MFW=12,MFH=8,MFS=30,MFX=20,MFY=96,MFROPE=24,MFMIN=20;
const MFO=[{k:"tree",n:"kapok tree",x:0,y:1,w:2,h:2},{k:"tree",n:"fig tree",x:3,y:4,w:2,h:2},{k:"nest",n:"bird's nest",x:0,y:5,w:1,h:1},{k:"ants",n:"ant hill",x:2,y:1,w:1,h:1},
  {k:"fern",n:"giant fern",x:10,y:5,w:1,h:1},{k:"log",n:"log home (Log 1)",x:4,y:7,w:2,h:1},{k:"logv",n:"log home (Log 2)",x:1,y:3,w:1,h:3}];
const MF={x:6,y:1,w:3,h:3,run:false,a:0,tip:"",tries:0,ok:false,best:null,res:null};
const mfP=()=>2*(MF.w+MF.h),mfA=()=>MF.w*MF.h;
const mfHit=(x,y,w,h)=>MFO.filter(o=>o.x<x+w&&o.x+o.w>x&&o.y<y+h&&o.y+o.h>y);
let MFMAX=0;{for(let w=1;w<MFW;w++){const h=MFROPE/2-w;if(h<1||h>MFH)continue;for(let x=0;x+w<=MFW;x++)for(let y=0;y+h<=MFH;y++)if(!mfHit(x,y,w,h).length)MFMAX=Math.max(MFMAX,w*h)}}
function mfClamp(){MF.w=Math.max(1,Math.min(MFW,MF.w));MF.h=Math.max(1,Math.min(MFH,MF.h));MF.x=Math.max(0,Math.min(MFW-MF.w,MF.x));MF.y=Math.max(0,Math.min(MFH-MF.h,MF.y))}
function mfSet(f){if(MF.run||MF.ok)return;f();mfClamp();MF.tip="";MF.res=null;snd("click");mfUI();tick()}
function mfGo(){if(MF.run||MF.ok)return;XS.tries++;MF.tries++;MF.res={x:MF.x,y:MF.y,w:MF.w,h:MF.h,p:mfP(),a:mfA(),hit:mfHit(MF.x,MF.y,MF.w,MF.h)};MF.run=true;MF.a=0;MF.tip="";snd("click");mfUI();tick()}
function mfEnd(){MF.run=false;const r=MF.res,sides=`${r.w} + ${r.h} + ${r.w} + ${r.h} = ${r.p} m`;
  if(r.p<MFROPE){snd("buzz");MF.tip=`Around this plot is ${sides}, so ${MFROPE-r.p} m of rope is left over. The rope is one loop and we can't cut it, so use it all: make the plot longer or wider.`}
  else if(r.p>MFROPE){snd("buzz");MF.tip=`Around this plot is ${sides}, but the rope is only ${MFROPE} m long. Make the plot shorter or narrower.`}
  else if(r.hit.length){snd("buzz");MF.tip=`The rope fits, but the ${r.hit[0].n} is inside the plot! The seedlings need clear ground, and we mustn't squash any homes. Move the plot or change its shape.`}
  else if(r.a<MFMIN){snd("buzz");MF.tip=`The rope fits and the ground is clear, but inside there are only ${r.w} × ${r.h} = ${r.a} squares. The seedlings need at least ${MFMIN}. A plot closer to a square shape holds more!`}
  else{snd("ok");MF.ok=true;MF.best={w:r.w,h:r.h,a:r.a};MF.tip=r.a>=MFMAX?`Perfect! ${r.w} × ${r.h} = ${r.a} squares, the biggest plot that fits here, with all ${MFROPE} m of rope.`:`The study plot is fenced: ${r.w} × ${r.h} = ${r.a} squares! A bigger plot might fit somewhere, too.`}
  mfUI()}
function mfUI(){const g0=$("mfGo");if(!g0)return;const off=MF.run||MF.ok;g0.disabled=off;["mfW-","mfW+","mfH-","mfH+","mfL","mfR","mfU","mfD"].forEach(id=>$(id).disabled=off);
  $("o-mfw").textContent=MF.w+" m";$("o-mfh").textContent=MF.h+" m"}
/* ---- drawing ---- */
function mfObj(c,o,T,ax,ay){const x=ax!=null?ax:MFX+o.x*MFS,y=ay!=null?ay:MFY+o.y*MFS,w=o.w*MFS,h=o.h*MFS,cx=x+w/2,cy=y+h/2;c.save();c.lineJoin="round";c.lineCap="round";
  if(o.k==="tree"){c.fillStyle="rgba(20,50,20,.25)";c.beginPath();c.arc(cx+4,cy+5,w*.48,0,7);c.fill();for(let k=0;k<6;k++){const a=k*1.05;c.strokeStyle=XA_INK;c.lineWidth=7;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*w*.46,cy+Math.sin(a)*h*.46);c.stroke();c.strokeStyle="#b59a7a";c.lineWidth=4;c.stroke()}
    c.beginPath();c.arc(cx,cy,w*.26,0,7);xaFillShade(c,"#b59a7a",cx-w*.26,cx+w*.26,cy-h*.26,cy+h*.26);xaStroke(c,2.5);c.strokeStyle="#8a6a48";c.lineWidth=1.5;[.17,.09].forEach(r=>{c.beginPath();c.arc(cx,cy,w*r,0,7);c.stroke()})}
  else if(o.k==="nest"){c.beginPath();c.arc(cx,cy,12,0,7);c.fillStyle="#a8763a";c.fill();xaStroke(c,2);c.strokeStyle="#d8ac72";c.lineWidth=1.5;for(let k=0;k<8;k++){c.beginPath();c.arc(cx,cy,9,k*.8,k*.8+.6);c.stroke()}
    [[-3,-2],[3,-1],[0,3]].forEach(([dx,dy])=>{c.beginPath();c.ellipse(cx+dx,cy+dy,3.2,4,0,0,7);c.fillStyle="#bfeaff";c.fill();xaStroke(c,1)})}
  else if(o.k==="ants"){c.beginPath();c.arc(cx,cy+2,12,0,7);xaFillShade(c,"#c98a4b",cx-12,cx+12,cy-10,cy+14);xaStroke(c,2);c.beginPath();c.arc(cx,cy,3,0,7);c.fillStyle=XA_INK;c.fill();
    c.fillStyle=XA_INK;for(let k=0;k<4;k++){const a=T*1.5+k*1.6;c.beginPath();c.arc(cx+Math.cos(a)*15,cy+Math.sin(a)*15,1.6,0,7);c.fill()}}
  else if(o.k==="fern"){for(let k=0;k<7;k++){const a=k*.9;c.save();c.translate(cx,cy);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(5,-8,0,-15);c.quadraticCurveTo(-5,-8,0,0);c.fillStyle=k%2?"#3d9a58":"#52b06a";c.fill();xaStroke(c,1.3);c.restore()}}
  else{const hor=o.k==="log";c.beginPath();c.roundRect(x+3,y+5,w-6,h-10,9);if(!hor){c.beginPath();c.roundRect(x+5,y+3,w-10,h-6,9)}xaFillShade(c,"#9a6a3e",x,x+w,y,y+h);xaStroke(c,2.2);
    c.fillStyle="#5cc46e";for(let k=0;k<3;k++){c.beginPath();c.arc(hor?x+12+k*18:cx-2,hor?cy-4:y+12+k*24,4,0,7);c.fill()}
    c.beginPath();if(hor)c.ellipse(x+w-8,cy,5,h/2-6,0,0,7);else c.ellipse(cx,y+h-8,w/2-6,5,0,0,7);c.fillStyle="#e8c48e";c.fill();xaStroke(c,1.6)}
  c.restore()}
function mfRope(c,x,y,w,h,k,col){const P=[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],L=2*(w+h);let left=L*k;c.lineJoin="round";c.lineCap="round";
  const path=()=>{c.beginPath();c.moveTo(x,y);let rem=left;for(let i=1;i<5&&rem>0;i++){const[ax,ay]=P[i-1],[bx,by]=P[i],d=Math.hypot(bx-ax,by-ay),u=Math.min(1,rem/d);c.lineTo(ax+(bx-ax)*u,ay+(by-ay)*u);rem-=d}};
  path();c.lineWidth=7;c.strokeStyle=XA_INK;c.stroke();path();c.lineWidth=4;c.strokeStyle=col||"#f0c060";c.stroke();c.setLineDash([3,6]);path();c.lineWidth=2;c.strokeStyle="#b5874f";c.stroke();c.setLineDash([])}
function drawMFor(){const c=g,T=performance.now()/1000,r=MF.res,show=MF.run||r?r:{x:MF.x,y:MF.y,w:MF.w,h:MF.h,p:mfP(),a:mfA(),hit:mfHit(MF.x,MF.y,MF.w,MF.h)};
  const bg=c.createLinearGradient(0,0,0,400);bg.addColorStop(0,"#bfe8c4");bg.addColorStop(1,"#8fcf8a");c.fillStyle=bg;c.fillRect(0,0,640,400);
  /* the forest floor map */xaRR(c,MFX-8,MFY-8,MFW*MFS+16,MFH*MFS+16,12,"#6e4f32",3);const fl=c.createLinearGradient(0,MFY,0,MFY+MFH*MFS);fl.addColorStop(0,"#7fbf5a");fl.addColorStop(1,"#5fa848");c.fillStyle=fl;c.fillRect(MFX,MFY,MFW*MFS,MFH*MFS);
  const R=xaRng(21);for(let k=0;k<90;k++){c.fillStyle=["#c98a4b","#a8763a","#e0a85a","#4f9a3e"][k%4];c.globalAlpha=.55;c.beginPath();c.ellipse(MFX+R()*MFW*MFS,MFY+R()*MFH*MFS,4,2,R()*3,0,7);c.fill()}c.globalAlpha=1;
  c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=1;for(let i=0;i<=MFW;i++){c.beginPath();c.moveTo(MFX+i*MFS,MFY);c.lineTo(MFX+i*MFS,MFY+MFH*MFS);c.stroke()}for(let j=0;j<=MFH;j++){c.beginPath();c.moveTo(MFX,MFY+j*MFS);c.lineTo(MFX+MFW*MFS,MFY+j*MFS);c.stroke()}
  /* plot area preview */const px=MFX+show.x*MFS,py=MFY+show.y*MFS,pw=show.w*MFS,ph=show.h*MFS,bad=show.hit.length>0;
  c.fillStyle=bad?"rgba(255,90,70,.28)":"rgba(255,236,150,.4)";c.fillRect(px,py,pw,ph);
  MFO.forEach(o=>mfObj(c,o,T));show.hit.forEach(o=>{c.strokeStyle="#ff4d3d";c.lineWidth=3;c.setLineDash([5,4]);c.strokeRect(MFX+o.x*MFS+2,MFY+o.y*MFS+2,o.w*MFS-4,o.h*MFS-4);c.setLineDash([])});
  /* corner stakes + rope */const k=MF.run?Math.min(1,MF.a/.75):r?1:0;
  if(k>0)mfRope(c,px,py,pw,ph,k,r&&!MF.run&&r.p!==MFROPE?"#ffb0a0":"#f0c060");else{c.setLineDash([8,6]);c.strokeStyle=XA_INK;c.lineWidth=2.5;c.strokeRect(px,py,pw,ph);c.setLineDash([])}
  [[px,py],[px+pw,py],[px+pw,py+ph],[px,py+ph]].forEach(([sx,sy])=>{c.beginPath();c.arc(sx,sy,5,0,7);c.fillStyle="#ff6b6b";c.fill();xaStroke(c,2)});
  /* compass / scale plate in the corner below the map */xaRR(c,MFX,MFY+MFH*MFS+14,170,22,7,"#fffdf5",2);c.fillStyle="#fff3b0";c.fillRect(MFX+8,MFY+MFH*MFS+19,12,12);c.strokeStyle=XINK;c.lineWidth=1.5;c.strokeRect(MFX+8,MFY+MFH*MFS+19,12,12);xt("each square is 1 m by 1 m",MFX+26,MFY+MFH*MFS+29,10.5,XINK,"left");
  /* Numi's clipboard */const bx=400,by=90;c.fillStyle="rgba(0,0,0,.12)";c.beginPath();c.roundRect(bx+5,by+5,228,292,14);c.fill();xaRR(c,bx,by,228,292,14,"#fffdf5",3);xaRR(c,bx+84,by-8,60,18,6,"#9aa3b8",2.5);
  xt("Numi's plot plan",bx+114,by+30,15,"#2e9e5b","center",1);
  /* rope meter */const used=show.p,full=Math.min(1,used/MFROPE);xt("Rope",bx+14,by+56,12,XINK,"left",1);xt(`${used} of ${MFROPE} m`,bx+214,by+56,12,used===MFROPE?"#1d8a5a":used>MFROPE?"#c1440e":XINK,"right",1);
  xaRR(c,bx+14,by+64,200,16,8,"#eef2f8",2);c.fillStyle=used>MFROPE?"#ff6b6b":used===MFROPE?"#3fbf5a":"#f0c060";c.beginPath();c.roundRect(bx+16,by+66,196*full,12,6);c.fill();
  xt(`${show.w} + ${show.h} + ${show.w} + ${show.h} = ${used} m`,bx+114,by+100,13,XINK,"center");
  xt("Inside the plot",bx+14,by+128,12,XINK,"left",1);xt(`${show.w} × ${show.h} = ${show.a} squares`,bx+114,by+150,15,show.a>=MFMIN?"#1d8a5a":XINK,"center",1);xt(`Seedlings need at least ${MFMIN}`,bx+114,by+170,11,"#5a6278","center");
  c.strokeStyle="#e6e1f2";c.lineWidth=2;c.beginPath();c.moveTo(bx+14,by+182);c.lineTo(bx+214,by+182);c.stroke();xt("Keep these OUT of the plot:",bx+14,by+200,11.5,XINK,"left",1);
  const leg=[["tree","trees"],["nest","bird's nest"],["ants","ant hill"],["fern","giant fern"],["log","log homes"]];leg.forEach(([kk,n],i)=>{const lx=bx+14+(i%2)*108,ly=by+212+Math.floor(i/2)*28;c.save();c.translate(lx,ly);c.scale(.7,.7);mfObj(c,{k:kk,w:kk==="log"?.95:1,h:kk==="log"?.6:1},T,0,0);c.restore();xt(n,lx+28,ly+15,11,XINK,"left")});
  const msg=MF.run?"Tying the rope round the stakes...":MF.tip||`Change the plot's length and width and move it on the map. Then press Tie the rope! We have one ${MFROPE} m rope loop.`;
  xbubble(msg,10,8,620,MF.run?"#fff8d6":MF.tip?(MF.ok?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Rope: ${MFROPE} m loop`,`Plot: ${show.w} m by ${show.h} m`,`Inside: ${show.a} squares`,`Tries: ${MF.tries}`])}
XD.mfor=()=>{drawMFor();xstars(LV[cur])};
XL.push(xfM({id:"rain-2",sn:2,k:"mfor",n:"Fence the study plot",
 say:()=>`Numi here! The trail is clear, so we can set up our study plot. We'll plant seedlings inside it and watch which animals visit. Our rope is one ${MFROPE} m loop. Fence a rectangle that misses every tree, nest and log home, with room for at least ${MFMIN} squares inside.`,
 hint:()=>`The 4 sides must add up to ${MFROPE} m, so length + width = 12 m. Long, thin plots hold less: 10 by 2 holds only 20 squares, but 7 by 5 holds 35! Look at the open ground at the top right of the map.`,
 fact:"The distance all the way round a shape is its <b>perimeter</b>. The space inside is its <b>area</b>. With the same rope, a shape closer to a square holds the most. Real scientists mark out plots like this so they can count the same patch again every year.",
 bonusName:"the biggest plot that fits",
 init(){Object.assign(MF,{x:6,y:1,w:3,h:3,run:false,a:0,tip:"",tries:0,ok:false,best:null,res:null})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Plot length (across) <output id="o-mfw"></output></p><div class="row" style="margin-bottom:10px"><button class="btn" id="mfW-">− 1 m</button><button class="btn" id="mfW+">+ 1 m</button></div>
  <p style="margin:0 0 6px;font-weight:800">Plot width (down) <output id="o-mfh"></output></p><div class="row" style="margin-bottom:10px"><button class="btn" id="mfH-">− 1 m</button><button class="btn" id="mfH+">+ 1 m</button></div>
  <p style="margin:0 0 6px;font-weight:800">Move the plot (or tap the map)</p><div class="row" style="margin-bottom:12px"><button class="btn" id="mfL" aria-label="Move left">←</button><button class="btn" id="mfU" aria-label="Move up">↑</button><button class="btn" id="mfD" aria-label="Move down">↓</button><button class="btn" id="mfR" aria-label="Move right">→</button></div>
  <div class="row"><button class="btn go" id="mfGo">Tie the rope</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("mfW-").onclick=()=>mfSet(()=>MF.w--);$("mfW+").onclick=()=>mfSet(()=>MF.w++);$("mfH-").onclick=()=>mfSet(()=>MF.h--);$("mfH+").onclick=()=>mfSet(()=>MF.h++);
   $("mfL").onclick=()=>mfSet(()=>MF.x--);$("mfR").onclick=()=>mfSet(()=>MF.x++);$("mfU").onclick=()=>mfSet(()=>MF.y--);$("mfD").onclick=()=>mfSet(()=>MF.y++);$("mfGo").onclick=mfGo;
   cv.onpointerdown=e=>{if(!LV[cur]||LV[cur].k!=="mfor")return;const[x,y]=xvTap(e),i=Math.floor((x-MFX)/MFS),j=Math.floor((y-MFY)/MFS);if(i<0||j<0||i>=MFW||j>=MFH)return;mfSet(()=>{MF.x=i;MF.y=j})};mfUI()},
 step(dt){if(!MF.run)return true;MF.a=Math.min(1,MF.a+dt/1.8);if(MF.a>=1)mfEnd();return true},
 checks:()=>[{t:`Use all ${MFROPE} m of rope`,ok:MF.ok},{t:"Keep every tree, nest and log home outside",ok:MF.ok},{t:`Fit at least ${MFMIN} squares inside`,ok:MF.ok}],
 bonus:()=>({t:`Bonus star: fence the biggest plot that fits (${MFMAX} squares)`,ok:MF.ok&&MF.best&&MF.best.a>=MFMAX}),
 result:()=>({w:MF.best?MF.best.w:5,h:MF.best?MF.best.h:4,area:MF.best?MF.best.a:20}),
 report:r=>`Study plot fenced! It's ${r.w} m by ${r.h} m, with ${r.area} squares inside for the seedlings.`}));

/* Space stage 1: Stop the spin (Numi). Match the stuck thruster's fuel with an equal fraction of your own tank, then press Fire. */
const MOR=[{k:"spin",n:"Spin",pool:[[1,2,[4]],[1,2,[6]],[1,3,[6]]]},{k:"wobble",n:"Wobble",pool:[[3,4,[8]],[2,3,[6]],[2,5,[10]]]},{k:"tumble",n:"Tumble",pool:[[2,3,[5,6,8]],[3,4,[6,8,10]],[1,2,[3,5,8]]]}];
const MO={ri:0,qs:[],ti:0,fill:0,run:false,a:0,res:null,tip:"",wrong:0,fires:0,done:[],ok:false};
const MOX=300,MOW=250,MOY1=122,MOY2=210,MOH=40;
const moQ=()=>MO.qs[MO.ri],moD=()=>moQ()[2][MO.ti];
const moFuel=()=>Math.max(10,14-2*MO.wrong);
/* motion left on the station: each round fixed stops one kind of motion */
function moMotion(T){const d=MO.done.length,live=k=>d<=k;let rot=0,sx=1;if(live(0))rot+=T*1.1;if(live(1))rot+=Math.sin(T*2.3)*.35;if(live(2))sx=.55+.45*Math.abs(Math.cos(T*1.4));return{rot,sx}}
function moFire(){if(MO.run||MO.ok)return;if(!MO.fill){MO.tip="Fill some parts of your tank first. Tap the parts of your tank, or press Add a part.";snd("buzz");tick();return}
  XS.tries++;MO.fires++;const[n0,d0]=moQ(),d=moD();const diff=MO.fill*d0-n0*d;MO.res={fill:MO.fill,d,diff};MO.run=true;MO.a=0;MO.tip="";snd("whoosh");moUI();tick()}
function moEnd(){MO.run=false;const r=MO.res,[n0,d0]=moQ(),R=MOR[MO.ri];
  if(r.diff===0){snd("ok");MO.done.push({n:r.fill,d:r.d,n0,d0});
    if(MO.ri<2){const was=R.n.toLowerCase();MO.ri++;MO.ti=0;MO.fill=0;MO.res=null;MO.tip=`The ${was} stopped! ${r.fill}/${r.d} is the same amount as ${n0}/${d0}, so the two pushes cancel out. Next: stop the ${MOR[MO.ri].n.toLowerCase()}.`}
    else{MO.ok=true;MO.tip=`The tumble stopped too! Pinwheel Station is holding still at last. The fuel left goes to Bolt's jetpack: ${moFuel()} puffs.`}}
  else{MO.wrong++;snd("buzz");const less=r.diff<0;
    MO.tip=`${less?"Not enough":"Too much"}! You fired ${r.fill}/${r.d} of a tank, but the stuck thruster burned ${n0}/${d0}. `+(less?`The station still turns the same way, just slower. `:`Now it turns the other way! `)+(d0!==r.d&&(n0*r.d)%d0!==0?`Can a tank cut into ${r.d} parts ever match ${n0}/${d0} exactly? Try another tank.`:`Line up the end of your fuel with the dashed line.`)}
  moUI()}
function moUI(){const f=$("moFire");if(!f)return;const off=MO.run||MO.ok;f.disabled=off;$("moAdd").disabled=off||MO.fill>=moD();$("moSub").disabled=off||MO.fill<=0;
  const q=moQ(),tk=$("moTanks");if(tk){tk.style.display=q[2].length>1?"":"none";tk.innerHTML=q[2].length>1?`<p style="margin:0 0 6px;font-weight:800">Pick a tank</p><div class="row" style="margin-bottom:12px;flex-wrap:wrap">${q[2].map((d,i)=>`<button class="btn" data-ti="${i}" style="background:${i===MO.ti?"#ffc93c":""}" ${off?"disabled":""}>Cut into ${d}</button>`).join("")}</div>`:"";
    tk.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(MO.run||MO.ok)return;MO.ti=+b.dataset.ti;MO.fill=0;MO.tip="";MO.res=null;snd("click");moUI();tick()})}
  $("o-mof").textContent=`${MO.fill}/${moD()} of a tank`}
/* ---- drawing ---- */
function moBar(c,x,y,w,h,d,n,col,o){o=o||{};xaRR(c,x-4,y-4,w+8,h+8,10,"#3a3f73",2.5);for(let k=0;k<d;k++){const px=x+k*w/d;c.beginPath();c.rect(px,y,w/d,h);c.fillStyle=k<n?col:"#e9edf5";c.fill();if(k<n){c.fillStyle="rgba(255,255,255,.35)";c.fillRect(px,y+3,w/d,5)}}
  c.strokeStyle=XA_INK;c.lineWidth=2;for(let k=1;k<d;k++){c.beginPath();c.moveTo(x+k*w/d,y);c.lineTo(x+k*w/d,y+h);c.stroke()}c.beginPath();c.rect(x,y,w,h);xaStroke(c,2.5);
  if(o.hl!=null&&o.hl>=0){c.strokeStyle="#ff9f1c";c.lineWidth=3;c.strokeRect(x+o.hl*w/d+1.5,y+1.5,w/d-3,h-3)}}
function moThruster(c,x,y,ang,fire,T){c.save();c.translate(x,y);c.rotate(ang);if(fire>0){const L=(14+fire*40)*(0.85+Math.sin(T*40)*.15);const gr=c.createLinearGradient(0,0,0,L);gr.addColorStop(0,"#fffbe0");gr.addColorStop(.4,"#ffc93c");gr.addColorStop(1,"rgba(255,107,107,0)");c.fillStyle=gr;c.beginPath();c.moveTo(-6,8);c.quadraticCurveTo(0,8+L*2,6,8);c.fill()}
  c.beginPath();c.moveTo(-6,-6);c.lineTo(6,-6);c.lineTo(8,8);c.lineTo(-8,8);c.closePath();c.fillStyle="#9aa3b8";c.fill();xaStroke(c,2);c.restore()}
function drawMOrb(){const c=g,T=performance.now()/1000,q=moQ(),[n0,d0]=q,d=moD(),r=MO.res,a=MO.a;
  xoSky(c,640,400,{t:T,ey:350,sun:[260,110]});
  /* the station on the left, moving */let m=moMotion(T);if(MO.run&&r&&r.diff===0&&a>.5){const k=xoEase(xoCl((a-.5)/.4));const m2=(()=>{MO.done.push(1);const v=moMotion(T);MO.done.pop();return v})();m={rot:xoLerp(m.rot,m2.rot,k),sx:xoLerp(m.sx,m2.sx,k)}}
  const sx=148,sy=212;c.save();c.translate(sx,sy);c.scale(m.sx,1);c.translate(-sx,-sy);xoStation(c,sx,sy,.7,{rot:m.rot,broken:0,t:T,spark:T});
  const fire=MO.run&&a>.15&&a<.6?(r?.35+.65*Math.min(1,r.fill/r.d):0):0;c.save();c.translate(sx,sy);c.rotate(m.rot);moThruster(c,0,-78,Math.PI/2,0,T);moThruster(c,-7,78,-Math.PI/2,fire,T);c.restore();c.restore();
  /* motion cards (top left, under the bubble) */MOR.forEach((R,k)=>{const x=14+k*90,dn=k<MO.done.length;xaRR(c,x,354,84,34,9,dn?"#d8fff1":k===MO.ri?"#fff3b0":"#eef2f8",2);xt(R.n,x+42,368,12,XINK,"center",1);xt(dn?"stopped ✓":k===MO.ri?"fix now":"next",x+42,382,10,dn?"#1d8a5a":"#5a6278","center")});
  /* panel on the right */xaRR(c,284,74,348,272,16,"rgba(255,253,245,.96)",2.5);
  xt("Stuck thruster burned",MOX,MOY1-14,13,XINK,"left",1);moBar(c,MOX,MOY1,MOW,MOH,d0,n0,"#ff9f1c");xoPlate(c,MOX+MOW+12,MOY1,52,MOH,`${n0}/${d0}`,17,"#ffe8c2");
  xt("Your thruster's tank",MOX,MOY2-14,13,XINK,"left",1);const shown=MO.run&&r?r.fill:MO.fill;moBar(c,MOX,MOY2,MOW,MOH,d,shown,"#4cc9f0",{hl:MO.hover});xoPlate(c,MOX+MOW+12,MOY2,52,MOH,`${shown}/${d}`,17,r&&!MO.run?(r.diff===0?"#d8fff1":"#ffe8e0"):"#e6f7ff");
  /* the target: a dashed line from the end of the stuck thruster's fuel */const lx=MOX+MOW*n0/d0;c.setLineDash([6,5]);c.strokeStyle="#ff4d3d";c.lineWidth=3;c.beginPath();c.moveTo(lx,MOY1-4);c.lineTo(lx,MOY2+MOH+12);c.stroke();c.setLineDash([]);
  xaRR(c,lx-34,MOY2+MOH+10,68,20,6,"#ffe8e0",2);xt("match here",lx,MOY2+MOH+24,10.5,"#c1440e","center",1);
  xt(`Both tanks are the same size. Yours is cut into ${d} equal parts.`,MOX,MOY2+MOH+52,11.5,"#5a6278","left");
  /* fuel gauge */xaRR(c,MOX,312,310,22,8,"#eef2f8",2);c.fillStyle="#22c3a6";c.beginPath();c.roundRect(MOX+2,314,306*moFuel()/14,18,6);c.fill();xt(`Fuel saved for Bolt's jetpack: ${moFuel()} puffs`,MOX+155,327,11,XINK,"center",1);
  const msg=MO.run?(a<.45?"Fire!":r.diff===0?"The pushes match...":"Hmm, watch the station..."):MO.tip||`The stuck thruster set Pinwheel Station spinning! Fill your thruster's tank with the same amount of fuel, then press Fire to push back.`;
  xbubble(msg,10,8,620,MO.run?"#fff8d6":MO.tip?(MO.ok||/stopped/.test(MO.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Fixing: ${MOR[MO.ri].n}`,`Stuck thruster: ${n0}/${d0} tank`,`Your tank: ${MO.fill}/${d}`,`Wrong fires: ${MO.wrong}`])}
function moTap(e){if(MO.run||MO.ok)return;const[x,y]=xoTap(e);if(y<MOY2-6||y>MOY2+MOH+6||x<MOX-6||x>MOX+MOW+6)return;const d=moD(),k=Math.max(0,Math.min(d-1,Math.floor((x-MOX)/(MOW/d))));MO.fill=MO.fill===k+1?k:k+1;MO.tip="";MO.res=null;snd("click");moUI();tick()}
XD.morb=()=>{drawMOrb();xstars(LV[cur])};
XL.push(xoM({id:"space-1",sn:1,k:"morb",n:"Stop the spin",
 say:()=>"Numi here! A bit of space junk hit Pinwheel Station and jammed a thruster. It burned some fuel and now the whole station is spinning! We'll fire a thruster on the other side with the same amount of fuel to stop it.",
 hint:()=>{const[n0,d0]=moQ(),d=moD();if(d%d0)return`A tank cut into ${d} parts can't match ${n0}/${d0} exactly. Pick a tank where each 1/${d0} is a whole number of parts.`;const k=d/d0;return`Each 1/${d0} of a tank is the same as ${k} of your 1/${d} parts. So ${n0}/${d0} is ${n0} × ${k} = ${n0*k} parts: fill ${n0*k}/${d}.`},
 fact:"Fractions can look different and still be the same amount. <b>1/2</b>, <b>2/4</b> and <b>4/8</b> are <b>equivalent fractions</b>: cut a pizza into more slices and you just need more slices to get half! Real spacecraft use small thrusters in pairs, pushing in opposite directions, to stop spinning.",
 bonusName:"no wrong fires",
 init(){const pick=R=>R.pool[Math.floor(Math.random()*R.pool.length)];Object.assign(MO,{ri:0,qs:MOR.map(pick),ti:0,fill:0,run:false,a:0,res:null,tip:"",wrong:0,fires:0,done:[],ok:false,hover:null})},
 ui:()=>`<div id="moTanks"></div><p style="margin:0 0 6px;font-weight:800">Your tank: <output id="o-mof"></output></p><div class="row" style="margin-bottom:12px"><button class="btn" id="moSub">− Remove a part</button><button class="btn" id="moAdd">+ Add a part</button></div>
  <div class="row"><button class="btn go" id="moFire">Fire!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("moAdd").onclick=()=>{if(MO.run||MO.ok||MO.fill>=moD())return;MO.fill++;MO.tip="";MO.res=null;snd("click");moUI();tick()};$("moSub").onclick=()=>{if(MO.run||MO.ok||MO.fill<=0)return;MO.fill--;MO.tip="";MO.res=null;snd("click");moUI();tick()};
   $("moFire").onclick=moFire;cv.onclick=e=>{if(LV[cur].k==="morb")moTap(e)};
   cv.onmousemove=e=>{if(LV[cur].k!=="morb")return;const[x,y]=xoTap(e);const d=moD();MO.hover=(y>=MOY2&&y<=MOY2+MOH&&x>=MOX&&x<=MOX+MOW&&!MO.run&&!MO.ok)?Math.min(d-1,Math.floor((x-MOX)/(MOW/d))):null;cv.style.cursor=MO.hover!=null?"pointer":""};moUI()},
 step(dt){if(MO.run){MO.a=Math.min(1,MO.a+dt/2.6);if(MO.a>=1)moEnd()}return true},
 checks:()=>MOR.map((R,k)=>({t:`Stop the ${R.n.toLowerCase()}`,ok:MO.done.length>k})),
 bonus:()=>({t:"Bonus star: stop all three with no wrong fires",ok:MO.ok&&MO.wrong===0}),
 result:()=>({fuel:moFuel(),wrong:MO.wrong,eq:MO.done[1]?`${MO.done[1].n0}/${MO.done[1].d0}=${MO.done[1].n}/${MO.done[1].d}`:"3/4=6/8"}),
 report:r=>`Pinwheel Station stopped spinning! ${r.wrong?`It took ${r.wrong} wrong fire${r.wrong>1?"s":""}, so`:"No fuel was wasted, so"} Bolt's jetpack gets ${r.fuel} puffs.`}));

/* Deep Sea stage 3: Talk to the glowers (Numi). Each glowing creature flashes a number pattern. Flash back the next number to make friends.
   Round 1 lanternfish (add the same each time), round 2 firefly squid (take away the same), round 3 the mystery jelly (doubling or growing jumps). */
const DPR=[{k:"lantern",n:"Lanternfish",col:"#7df9ff",pool:[[2,4,6,8],[3,6,9,12],[5,10,15,20],[1,4,7,10]]},
  {k:"squid",n:"Firefly squid",col:"#9cc0ff",pool:[[30,26,22,18],[40,35,30,25],[21,18,15,12],[50,40,30,20]]},
  {k:"jelly",n:"Mystery jelly",col:"#ff9ae0",pool:[[1,2,4,8],[2,4,8,16],[3,6,12,24],[1,3,6,10],[5,6,8,11]]}];
const DP={ri:0,qs:[],val:0,run:false,a:0,res:null,tip:"",wrong:0,flashes:0,done:[],ok:false,show:0,reveal:false};
const dpQ=()=>DP.qs[DP.ri];
function dpNext(p){const d=[p[1]-p[0],p[2]-p[1],p[3]-p[2]];if(d[0]===d[1]&&d[1]===d[2])return p[3]+d[2];if(p[0]&&p[1]/p[0]===p[2]/p[1]&&p[2]/p[1]===p[3]/p[2])return p[3]*p[3]/p[2];return p[3]+d[2]+(d[2]-d[1])}
function dpRule(p){const d=[p[1]-p[0],p[2]-p[1],p[3]-p[2]];if(d[0]===d[1]&&d[1]===d[2])return d[0]>0?`add ${d[0]} each time`:`take away ${-d[0]} each time`;if(p[0]&&p[1]/p[0]===p[2]/p[1])return p[1]/p[0]===2?"double it each time":`times ${p[1]/p[0]} each time`;return`the jump grows by ${d[1]-d[0]} each time`}
function dpJump(p,k){if(k<3){const d=p[k+1]-p[k];return(d>0?"+":"−")+Math.abs(d)}const d=dpNext(p)-p[3];return(d>0?"+":"−")+Math.abs(d)}
function dpWatch(){if(DP.run||DP.ok)return;DP.show=0.001;snd("click");tick()}
function dpRun(){if(DP.run||DP.ok)return;XS.tries++;DP.flashes++;const p=dpQ(),nx=dpNext(p);DP.res={v:DP.val,nx,ok:DP.val===nx};DP.run=true;DP.a=0;DP.tip="";DP.show=0;snd("click");dpUI();tick()}
function dpEnd(){DP.run=false;const r=DP.res,R=DPR[DP.ri],p=dpQ();DP.good=r.ok;
  if(!r.ok){DP.wrong++;DP.reveal=true;snd("buzz");const hi=r.v>r.nx;
    DP.tip=`The ${R.n.toLowerCase()} dimmed and hid. You flashed ${r.v}, which is too ${hi?"big":"small"}. Look at the jumps between the numbers: ${[0,1,2].map(k=>dpJump(p,k)).join(", ")}. `+(p[1]-p[0]===p[2]-p[1]?"What will the next jump be?":"The jumps aren't all the same. How does each jump change?")}
  else{snd("right");DP.done.push({p:p.slice(),nx:r.nx});DP.reveal=false;
    if(DP.ri<2){const was=R.n;DP.ri++;DP.val=dpQ()[3];DP.show=.001;DP.tip=`${was} made friends! The rule was "${dpRule(p)}", so ${r.nx} came next. Look, another glow in the dark...`}
    else{DP.ok=true;DP.tip=`The mystery jelly glows its brightest and swims right up to the window! The rule was "${dpRule(p)}". Nobody has ever seen this jelly before. It's a brand new discovery!`}}
  dpUI()}
function dpSet(v){if(DP.run||DP.ok)return;DP.val=Math.max(0,Math.min(99,v));DP.tip="";DP.res=null;snd("click");dpUI();tick()}
function dpUI(){const go=$("dpGo");if(!go)return;const off=DP.run||DP.ok;go.disabled=off;["dpM10","dpM1","dpP1","dpP10","dpWatch"].forEach(id=>$(id).disabled=off);$("o-dpv").textContent=DP.val}
/* ---- drawing ---- */
const DPPX=k=>176+k*96,DPPY=334;
function dpCreature(c,k,x,y,s,o){if(k==="lantern")xdLantern(c,x,y,s,Object.assign({dir:-1},o));else if(k==="squid")xdSquid(c,x,y,s,o);else xdJelly(c,x,y,s,Object.assign({stars:1},o))}
function drawDPat(){const c=g,T=performance.now()/1000,R=DPR[DP.ri],p=dpQ(),r=DP.res,a=DP.a;
  xdSea(c,640,400,{t:T,top:.72,bot:1,rays:false,snow:40,seed:21});xdPlankton(c,640,280,T,40,4);
  xdCliff(c,[[0,60],[40,90],[30,160],[58,230],[34,300],[48,400]],0,400,"#2b3760",12);xdCliff(c,[[640,70],[606,110],[618,190],[594,250],[612,400]],640,400,"#2b3760",13);
  xdCoral(c,40,232,.5,"tube","#5a3a8a",T);xdGlow(c,40,220,30,"rgba(160,120,255,.25)");
  /* friends already made swim round the sub */DP.done.forEach((d,k)=>{if(k===2)return;const ang=T*.8+k*2.1,fx=130+Math.cos(ang)*92,fy=186+Math.sin(ang)*40;dpCreature(c,DPR[k].k,fx,fy,.42,{t:T,glow:.8,dir:Math.sin(ang)>0?-1:1})});
  xdSub(c,130,186,.82,{t:T,light:.55,crew:["numi","fizz"],inky:1,prop:2});
  /* the sub's lamp flashing back */if(DP.run&&a<.45){const on=Math.sin(a*60)>0;if(on){xdGlow(c,166,174,70,"rgba(255,250,200,.7)")}}
  /* the creature on the right */let cx=470,cy=176,gl=.55,sc=1.6;
  if(DP.show>0){const k=Math.floor(DP.show*4.99);gl=.35+.65*Math.abs(Math.sin(DP.show*4.99*Math.PI))}
  if(DP.run){if(a>.45){if(r.ok){const u=xdE(xdC((a-.45)/.5));cx=xdL(470,300,u);cy=176-Math.sin(u*Math.PI)*30;gl=1}else{const u=xdC((a-.45)/.3),back=xdC((a-.8)/.2);cx=470+u*70-back*70;cy=176+u*40-back*40;gl=.15}}else gl=.4}
  if(!(DP.ok&&!DP.run))dpCreature(c,R.k,cx,cy,sc,{t:T,glow:gl});else{dpCreature(c,DPR[2].k,300+Math.sin(T)*10,170,1.1,{t:T,glow:1})}
  if(DP.run&&r.ok&&a>.6){for(let k=0;k<5;k++){const u=(a*2+k/5)%1;c.fillStyle="#fffbd0";xaStarPath(c,cx-30+k*15,cy-40-u*30,4,5);c.globalAlpha=1-u;c.fill();c.globalAlpha=1}}
  /* flash strip along the bottom: the creature's numbers, then yours */xaRR(c,134,282,494,110,14,"rgba(255,253,245,.95)",2.5);xt(`Round ${DP.ri+1} of 3: the ${R.n.toLowerCase()} flashes...`,148,302,11.5,XINK,"left",1);xt("...and you flash back",618,302,10.5,"#5a6278","right",1);
  const lit=DP.show>0?Math.floor(DP.show*4.99):-1;
  for(let k=0;k<5;k++){const x=DPPX(k),last=k===4,on=lit===k;
    if(!last){xaRR(c,x-30,DPPY+4,60,44,10,on?R.col:"#e9f3ff",on?3:2);xt(String(p[k]),x,DPPY+35,22,XINK,"center",1)}
    else{const v=DP.run||(r&&!r.ok)?(r?r.v:DP.val):DP.val;c.setLineDash([6,4]);xaRR(c,x-30,DPPY+4,60,44,10,DP.run&&a<.45&&Math.sin(a*60)>0?"#fff3b0":r&&!DP.run?(r.ok?"#d8fff1":"#ffe8e0"):"#fffdf5",2.6);c.setLineDash([]);xt(String(v),x,DPPY+35,22,XINK,"center",1)}
    if(k<4){const x2=DPPX(k+1),mx=(x+x2)/2;c.strokeStyle="#5a6278";c.lineWidth=2;c.beginPath();c.moveTo(x+18,DPPY+2);c.quadraticCurveTo(mx,DPPY-14,x2-18,DPPY+2);c.stroke();
      const show=DP.reveal&&k<3||DP.ok;xaRR(c,mx-18,DPPY-14,36,18,6,show?"#fff3b0":"#eef2f8",1.4);xt(show?dpJump(p,k):"?",mx,DPPY-1,10.5,XINK,"center",1)}}
  const msg=DP.run?(a<.45?"Flashing back...":r.ok?"It's glowing brighter!":"Oh no, it's dimming..."):DP.show>0?`Watch the ${R.n.toLowerCase()} flash...`:DP.tip||`Numi here! Glowing creatures talk with flashes of light. This ${R.n.toLowerCase()} flashed ${p.join(", ")}. Flash back the number that comes next, and it'll know we're friends!`;
  xbubble(msg,10,8,620,xdBub(DP.run,DP.tip,DP.good));
  xchips([`Talking to: ${R.n}`,`Flashed: ${p.join(", ")}`,`Your flash: ${DP.val}`,`Friends made: ${DP.done.length} of 3`,`Wrong flashes: ${DP.wrong}`])}
XD.dpat=()=>{drawDPat();xstars(LV[cur])};
XL.push(xdM({id:"deep-3",sn:3,k:"dpat",n:"Talk to the glowers",
 say:()=>"Numi here! The Puffer is in the Glow Trench, and it's as dark as midnight. But look, flashes! Deep-sea creatures make their own light, and these ones flash number patterns. Let's flash back and make friends.",
 hint:()=>{const p=dpQ();return`The rule is "${dpRule(p)}". The jumps are ${[0,1,2].map(k=>dpJump(p,k)).join(", ")}, so the next jump is ${dpJump(p,3)}: flash ${dpNext(p)}.`},
 fact:"Most animals in the deep sea can make their own light. It's called <b>bioluminescence</b>. They flash to find friends, to scare off hunters and to trick their dinner. Lanternfish have rows of glowing dots on their bellies, and firefly squid sparkle blue like a sky full of stars!",
 bonusName:"no wrong flashes",
 init(){const pick=R=>R.pool[Math.floor(Math.random()*R.pool.length)].slice();const qs=DPR.map(pick);Object.assign(DP,{ri:0,qs,val:qs[0][3],run:false,a:0,res:null,tip:"",wrong:0,flashes:0,done:[],ok:false,show:.001,reveal:false,good:false})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Your flash: <output id="o-dpv" style="font-size:22px"></output></p><div class="row" style="margin-bottom:12px;flex-wrap:wrap"><button class="btn" id="dpM10">−10</button><button class="btn" id="dpM1">−1</button><button class="btn" id="dpP1">+1</button><button class="btn" id="dpP10">+10</button></div>
  <div class="row"><button class="btn go" id="dpGo">Flash back!</button><button class="btn" id="dpWatch">Watch again</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){$("dpM10").onclick=()=>dpSet(DP.val-10);$("dpM1").onclick=()=>dpSet(DP.val-1);$("dpP1").onclick=()=>dpSet(DP.val+1);$("dpP10").onclick=()=>dpSet(DP.val+10);$("dpGo").onclick=dpRun;$("dpWatch").onclick=dpWatch;cv.onclick=null;cv.onmousemove=null;cv.style.cursor="";dpUI()},
 step(dt){if(DP.show>0){DP.show+=dt/3.4;if(DP.show>=1)DP.show=0}if(DP.run){DP.a=Math.min(1,DP.a+dt/3.4);if(DP.a>=1)dpEnd()}return true},
 checks:()=>DPR.map((R,k)=>({t:`Make friends with the ${R.n.toLowerCase()}`,ok:DP.done.length>k})),
 bonus:()=>({t:"Bonus star: make all three friends with no wrong flashes",ok:DP.ok&&DP.wrong===0}),
 result:()=>{const d=DP.done[2]||{p:[1,2,4,8],nx:16};return{friends:DP.done.length,wrong:DP.wrong,pat:d.p.join(","),nx:d.nx}},
 report:r=>`Made friends with a lanternfish, a firefly squid and a brand new kind of glowing jelly${r.wrong?`, with ${r.wrong} wrong flash${r.wrong>1?"es":""} along the way`:" without a single wrong flash"}!`}));
xGo();
