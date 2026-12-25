/* Runs one Expedition stage inside a building: opened by Mission Control as <building>/index.html#exp=<stage id>&c=<carried numbers>.
   The building's own file (robot.js, science.js, ...) comes after this one, adds its stages to XL and ends with xGo(). */
/* ===== Mission mode for Expeditions (opened as #exp=<stage id>&c=<carried numbers>) ===== */
const XINK="#1f2a44";
const XP=(()=>{const m=/^#exp=([\w-]+)(?:&c=([^&#]*))?/.exec(location.hash);if(!m)return null;let c={};try{c=JSON.parse(decodeURIComponent(m[2]||""))}catch(e){c={}}if(!c||typeof c!=="object")c={};return{id:m[1],c}})();
const XC0=XP?XP.c:{};
const xn=(v,lo,hi,d)=>{v=Number(v);return Number.isFinite(v)?Math.max(lo,Math.min(hi,Math.round(v))):d};
const xb=(v)=>v===true||v===1||v==="1";
const xpost=(type,o)=>{try{if(window.parent&&window.parent!==window)window.parent.postMessage(Object.assign({stemExp:1,type,id:XP?XP.id:null},o||{}),"*")}catch(e){}};
function xr(x,y,w,h,r,f,s){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s!==0){g.lineWidth=s||3;g.strokeStyle=XINK;g.stroke()}}
function xt(t,x,y,sz,c,al,fred){g.font=`${fred?"700":"800"} ${sz||16}px ${fred?"Fredoka":"Nunito"}, sans-serif`;g.fillStyle=c||XINK;g.textAlign=al||"left";g.fillText(t,x,y);g.textAlign="left"}
function xwrap(t,x,y,maxW,lh,sz,c,fred){g.font=`${fred?"700":"800"} ${sz||16}px ${fred?"Fredoka":"Nunito"}, sans-serif`;const words=String(t).split(" ");let line="",yy=y;words.forEach(w=>{const test=line?line+" "+w:w;if(g.measureText(test).width>maxW&&line){xt(line,x,yy,sz,c,"left",fred);line=w;yy+=lh}else line=test});if(line)xt(line,x,yy,sz,c,"left",fred);return yy}
function xbubble(t,x,y,maxW,col){g.font="800 17px Nunito, sans-serif";const words=String(t).split(" ");const lines=[];let line="";words.forEach(w=>{const test=line?line+" "+w:w;if(g.measureText(test).width>maxW-24&&line){lines.push(line);line=w}else line=test});if(line)lines.push(line);
  const w=Math.min(maxW,Math.max(...lines.map(l=>g.measureText(l).width))+24),h=lines.length*22+14;xr(x,y,w,h,12,col||"#fff8d6",2);lines.forEach((l,k)=>xt(l,x+12,y+26+k*22,17));return h}
let xck="";
function xchips(list){const k=JSON.stringify(list);if(k===xck)return;xck=k;$("chips").innerHTML=list.map(c=>typeof c==="string"?`<span class="chip">${c}</span>`:`<span class="chip" style="background:${c[1]}">${c[0]}</span>`).join("")}
function xstars(L){const b=L.bonus();const el=$("xbonus");if(!el)return;const k=b.t+b.ok;if(el.dataset.k===k)return;el.dataset.k=k;
  el.innerHTML=`<span style="display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;border:3px solid ${XINK};background:${b.ok?"#ffc93c":"#fff"};margin-right:8px;font-size:14px;vertical-align:middle">${b.ok?"★":"☆"}</span>${b.t}`}
let XS={tries:0,bad:0};
function xStart(i){cur=i;hintUsed=false;won=false;gkey="";okCount=0;xck="";const L=LV[i];XS={tries:0,bad:0};cv.width=640;cv.height=400;L.init();
  $("ttl").textContent=(L.mis||"Mission to Mars")+": "+L.n;$("lvn").textContent=L.sn+" of 5";$("lvn").parentNode.firstChild.textContent="Stage ";
  $("say").textContent=L.say();$("fact").innerHTML="<h3>Did you know?</h3>"+L.fact;$("hintTxt").textContent="";
  $("topbar").style.background=L.bar||"linear-gradient(180deg,#d4561f,#b23d0c)";xMini(0);
  if(!$("xbonus")){const d=document.createElement("div");d.id="xbonus";d.style.cssText="margin-top:10px;padding:8px 10px;border:3px dashed #c1440e;border-radius:14px;font-weight:800;background:#fff4ec";$("goal").after(d)}
  $("xbonus").style.borderColor=L.bc||"#c1440e";
  if(!$("xcss")){const st=document.createElement("style");st.id="xcss";st.textContent="@media(max-width:560px){#topbar h2{order:3;flex:1 1 100%;margin:0;font-size:22px}}";document.head.appendChild(st)}
  $("xbonus").dataset.k="";
  $("ctl").innerHTML="<h3>Controls</h3>"+L.ui();
  $("hintB").onclick=()=>{hintUsed=true;snd("click");$("hintTxt").textContent="Hint: "+L.hint()};
  L.bind();
  $("home").hidden=true;$("play").hidden=false;$("win").hidden=true;window.scrollTo(0,0);tick()}
function xWin(){if($("play").hidden)return;const L=LV[cur],b=L.bonus(),n=1+(hintUsed?0:1)+(b.ok?1:0),res=L.result();
  xMini(1);snd("win");confetti();
  xpost("done",{stars:n,hint:hintUsed,bonus:!!b.ok,result:res});
  $("win").querySelector("h2").textContent="Stage complete!";$("winStars").innerHTML=stars(n);
  const row=(on,t)=>`<div style="display:flex;gap:8px;align-items:center;justify-content:center;font-weight:800;color:${on?"#1f2a44":"#8a90a3"}"><span style="color:${on?"#ffb400":"#c9ccd6"};font-size:22px">★</span>${t}</div>`;
  $("winTxt").innerHTML=`<b>${L.report(res)}</b><span style="display:grid;gap:2px;margin-top:10px">${row(1,"Stage finished")}${row(!hintUsed,hintUsed?"Used a hint (no star)":"No hints")}${row(b.ok,b.ok?"Bonus: "+L.bonusName:"Bonus missed: "+L.bonusName)}</span>`;
  $("quiz").hidden=true;$("winBtns").hidden=false;$("winMap").hidden=true;$("winAgain").textContent=n<3?"Try for more stars":"Play again";$("winNext").textContent="Back to Mission Control";
  $("win").hidden=false}
let xlast=0;
function xLoop(ts){const dt=Math.min(.05,(ts-xlast)/1000||0);xlast=ts;const L=LV[cur];if(L&&L.x&&!$("play").hidden&&$("win").hidden&&L.step){if(L.step(dt))tick()}requestAnimationFrame(xLoop)}

/* ===== Volcano Island Rescue: shared bits for every building ===== */
const XVM={mis:"Volcano Island Rescue",bar:"linear-gradient(180deg,#f0703a,#b8321a)",bc:"#d9481e"};
const xvM=o=>Object.assign({mis:XVM.mis,bar:XVM.bar,bc:XVM.bc},o);
/* canvas tap in 640x400 logical units */
const xvTap=(e)=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*400/r.height]};

/* ===== Storm Chasers: shared bits for every building ===== */
const XSM={mis:"Storm Chasers",bar:"linear-gradient(180deg,#4f86e8,#26439a)",bc:"#3a6fd8"};
const xsM=o=>Object.assign({mis:XSM.mis,bar:XSM.bar,bc:XSM.bc},o);
const xsPM=h=>`${h>12?h-12:h}:00 PM`;
const xsClock=m=>{m=((m%1440)+1440)%1440;const h=Math.floor(m/60),mm=m%60;return`${h%12===0?12:h%12}:${String(mm).padStart(2,"0")}`};

/* ===== Rainforest Research Station: shared bits for every building ===== */
const XFM={mis:"Rainforest Research Station",bar:"linear-gradient(180deg,#43b86a,#1f7a44)",bc:"#2e9e5b"};
const xfM=o=>Object.assign({mis:XFM.mis,bar:XFM.bar,bc:XFM.bc},o);

/* ===== Space Station Repair: shared bits for every building ===== */
const XOM={mis:"Space Station Repair",bar:"linear-gradient(180deg,#8a6cff,#4b2fb8)",bc:"#6a4ce0"};
const xoM=o=>Object.assign({mis:XOM.mis,bar:XOM.bar,bc:XOM.bc},o);
const xoTap=(e)=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*400/r.height]};
const xoLerp=(a,b,t)=>a+(b-a)*t,xoEase=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,xoCl=v=>Math.max(0,Math.min(1,v));
/* a small sign plate with text (never floats over the middle of a picture) */
function xoPlate(c,x,y,w,h,txt,sz,col,tc){xaRR(c,x,y,w,h,Math.min(8,h/2),col||"#fffdf5",2.5);xt(txt,x+w/2,y+h/2+(sz||13)*.36,sz||13,tc||XINK,"center",1)}

/* ===== Deep Sea Dive: shared bits for every building ===== */
const XDM={mis:"Deep Sea Dive",bar:"linear-gradient(180deg,#26b8cc,#0b5f86)",bc:"#0f86a8"};
const xdM=o=>Object.assign({mis:XDM.mis,bar:XDM.bar,bc:XDM.bc},o);
const xdTapAt=(e)=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*400/r.height]};
const xdL=(a,b,t)=>a+(b-a)*t,xdE=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,xdC=v=>Math.max(0,Math.min(1,v));
/* a small sign plate with text (never floats over the middle of a picture) */
function xdPlate(c,x,y,w,h,txt,sz,col,tc){xaRR(c,x,y,w,h,Math.min(8,h/2),col||"#fffdf5",2.5);xt(txt,x+w/2,y+h/2+(sz||13)*.36,sz||13,tc||XINK,"center",1)}
/* message bubble colour: yellow while running or idle, green on success, pink after a miss */
const xdBub=(run,tip,good)=>run?"#fff8d6":tip?(good?"#d8fff1":"#ffe8e0"):"#fff8d6";
/* start the stage Mission Control asked for */
function xGo(){XL.forEach(l=>{l.x=1;l.w=-1;LV.push(l)});const xi=XP?LV.findIndex(l=>l.x&&l.id===XP.id):-1;
  $("back").textContent="← Mission Control";$("back").onclick=()=>{snd("click");xpost("close")};
  $("winNext").onclick=()=>{snd("click");xpost("close")};
  if(xi>=0){xStart(xi);requestAnimationFrame(xLoop);xpost("ready")}else{$("home").hidden=false;xpost("error",{msg:"Unknown stage"})}}
