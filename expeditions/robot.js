/* Robot Lab (Bolt): its stages in the six Expeditions. Loaded by robot/index.html only when Mission Control opens a stage. */
const xMini=h=>{$("miniBolt").innerHTML=bolt(h)};
/* Mars stage 3 rover simulation (pure: no drawing). The rover drives along the lane to the cave and swerves round rocks its sensor spots. */
const XDF={W:8,H:5,lane:2.5,cave:7.45,rr:.22,lat:.7,dust:.3};
function xdRocks(land){const r=[[2.2,2.5,.42,1],[3.9,2.47,.45],[5.6,2.53,.42]];if(land>=1)r.splice(2,0,[4.75,2.5,land>=2?.38:.3]);return r}
function xdNew(o){const land=o.land|0;return{x:.6,y:XDF.lane,v:o.v,tg:o.tg,spare:o.spare?1:0,rocks:xdRocks(land),ty:XDF.lane,sw:-1,t:0,done:false,crash:false,reached:false,bumps:0,msg:"",sense:9,seen:-1,tr:[],why:"",passed:{}}}
function xdSense(S){let best=9,hit=-1;S.rocks.forEach((r,i)=>{if(S.passed[i])return;if(Math.abs(r[1]-S.y)<r[2]+XDF.rr+.08&&r[0]>S.x){const d=Math.max(0,r[0]-r[2]-S.x-XDF.rr)+(r[3]?XDF.dust:0);if(d<best){best=d;hit=i}}});return[best,hit]}
function xdStep(S,dt){if(S.done)return;S.t+=dt;const[d,hit]=xdSense(S);S.sense=d;S.seen=hit;
  if(hit>=0&&d<=S.tg&&S.sw!==hit){const r=S.rocks[hit],up=S.y>=r[1];S.sw=hit;S.ty=r[1]+(up?1:-1)*(r[2]+XDF.rr+.3)}
  S.rocks.forEach((r,i)=>{if(!S.passed[i]&&S.x>r[0]+r[2]+.15){S.passed[i]=1;if(S.sw===i){S.sw=-1;S.ty=XDF.lane}}});
  const dy=S.ty-S.y,rate=S.sw>=0?XDF.lat:.5;S.y+=Math.max(-rate*dt,Math.min(rate*dt,dy));S.x+=S.v*dt;
  const l=S.tr[S.tr.length-1];if(!l||Math.hypot(S.x-l[0],S.y-l[1])>.06)S.tr.push([S.x,S.y]);
  if(S.x>=XDF.cave){S.done=true;S.reached=true;S.msg="Made it to the ice cave!";return}
  let bump=-1;S.rocks.forEach((r,i)=>{if(bump<0&&Math.hypot(S.x-r[0],S.y-r[1])<r[2]+XDF.rr)bump=i});
  if(bump>=0){S.bumps++;const r=S.rocks[bump];
    if(S.spare>0){S.spare--;S.passed[bump]=1;S.sw=-1;S.ty=XDF.lane;S.x=r[0]+r[2]+XDF.rr+.06;S.y=XDF.lane;S.msg="Bump! Good thing you packed a spare wheel.";S.why="spare"}
    else{S.done=true;S.crash=true;S.why="rock";S.msg="Crunch! The rover hit a rock."}}}

/* Mars stage 3: Drive to the ice cave (Bolt) */
const XQLAND=xn(XC0.land,0,2,1),XQSPARE=xb(XC0.wheel);
const XQ={v:1.0,tg:.3,S:null,run:false,acc:0,reached:false,best:null,tip:"",last:null};
function xqReset(){XQ.S=xdNew({land:XQLAND,v:XQ.v,tg:XQ.tg,spare:XQSPARE});XQ.run=false;XQ.acc=0}
function xqGo(){if(XQ.run)return;xqReset();XQ.run=true;XQ.tip="";XS.tries++;snd("click");$("xqGo").disabled=true;tick()}
function xqJudge(){const S=XQ.S;XQ.run=false;$("xqGo").disabled=false;XQ.last={v:XQ.v,tg:XQ.tg,bumps:S.bumps,reached:S.reached};
  if(S.reached){const clean=S.bumps===0;if(!XQ.reached||(XQ.v>=1.2-1e-9&&clean))XQ.best={v:XQ.v,bumps:S.bumps};XQ.reached=true;
    XQ.tip=clean?(XQ.v>=1.2-1e-9?`Ice cave reached at ${XQ.v.toFixed(1)} m/s with no bumps!`:`Ice cave reached with no bumps! Now try 1.2 m/s or faster.`):`Made it, but the spare wheel saved you. Try again with no bumps!`;snd("ok")}
  else{XQ.tip=`${S.msg} At ${XQ.v.toFixed(1)} m/s the rover needs more room to swerve. Tip: swerve when the rock is farther away, or slow down.`;snd("buzz")}}
function xqRock(x,y,r,seed){const c=g,px=x*BS,py=(5-y)*BS,R=r*BS,rn=xaRng(seed||5),pts=[];for(let k=0;k<11;k++){const a=k/11*Math.PI*2,rr=R*(.84+rn()*.22);pts.push([px+Math.cos(a)*rr,py+Math.sin(a)*rr])}
  const path=(dx,dy)=>{c.beginPath();pts.forEach((p,k)=>k?c.lineTo(p[0]+dx,p[1]+dy):c.moveTo(p[0]+dx,p[1]+dy));c.closePath()};
  path(6,7);c.fillStyle="rgba(60,20,8,.3)";c.fill();path(0,0);c.fillStyle="#8a4a2e";c.fill();c.save();c.clip();
  const sh=c.createRadialGradient(px-R*.35,py-R*.4,R*.1,px,py,R*1.1);sh.addColorStop(0,"rgba(255,215,180,.55)");sh.addColorStop(.5,"rgba(255,215,180,0)");sh.addColorStop(1,"rgba(40,10,0,.35)");c.fillStyle=sh;c.fillRect(px-R,py-R,R*2,R*2);
  c.strokeStyle="rgba(40,10,0,.35)";c.lineWidth=2;c.beginPath();c.moveTo(px-R*.05,py-R*.45);c.lineTo(px+R*.1,py-R*.15);c.moveTo(px+R*.25,py+R*.1);c.lineTo(px+R*.4,py+R*.25);c.stroke();c.restore();path(0,0);xaStroke(c,3)}
function xqRover(x,y,h,t,spin){const c=g;c.save();c.translate(x*BS,(5-y)*BS);c.rotate(-h);
  c.fillStyle="rgba(60,20,8,.25)";c.beginPath();c.roundRect(-24,-22,54,50,12);c.fill();
  [-15,1,17].forEach(wx=>[-25,17].forEach(wy=>{xaRR(c,wx-7,wy,14,8,3,"#3a4256",2);c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=1.5;for(let k=0;k<3;k++){const ox=((spin*8+k*5)%14)-7;c.beginPath();c.moveTo(wx+ox,wy+1);c.lineTo(wx+ox,wy+7);c.stroke()}}));
  c.beginPath();c.roundRect(-24,-18,46,36,9);xaFillShade(c,"#4cc9f0",-24,22,-18,18,"rgba(20,60,110,.2)","rgba(255,255,255,.35)");xaStroke(c,3);
  xaRR(c,-20,-13,26,26,3,"#2b3a73",2);c.strokeStyle="rgba(159,247,255,.5)";c.lineWidth=1;c.beginPath();for(let k=1;k<3;k++){c.moveTo(-20+k*8.7,-12);c.lineTo(-20+k*8.7,12);c.moveTo(-19,-13+k*8.7);c.lineTo(5,-13+k*8.7)}c.stroke();
  c.beginPath();c.roundRect(10,-11,18,22,6);xaFillShade(c,"#f4f6fb",10,28,-11,11);xaStroke(c,2.5);
  [-5,5].forEach(o=>{c.beginPath();c.arc(22,o,4,0,7);c.fillStyle="#fff";c.fill();xaStroke(c,1.5);c.beginPath();c.arc(23.5,o,2,0,7);c.fillStyle=XINK;c.fill()});
  c.beginPath();c.arc(-16,-15,3,0,7);c.fillStyle=Math.sin(t*5)>0?"#ff6b6b":"#ffd0d0";c.fill();xaStroke(c,1.2);
  c.restore()}
function drawXDrive(){const S=XQ.S,c=g,T=performance.now()/1000;
  const gg=c.createLinearGradient(0,0,0,400);gg.addColorStop(0,"#d06a3c");gg.addColorStop(.5,"#dc7a49");gg.addColorStop(1,"#cc6537");c.fillStyle=gg;c.fillRect(0,0,640,400);
  const rn=xaRng(21);for(let k=0;k<26;k++){const x=rn()*640,y=rn()*400,r=20+rn()*50;c.fillStyle=rn()>.5?"rgba(255,200,160,.08)":"rgba(120,40,10,.08)";c.beginPath();c.ellipse(x,y,r*1.6,r,0,0,7);c.fill()}
  [[90,70,24],[470,320,30],[300,345,16],[420,62,15],[150,330,13],[60,250,10],[520,150,12]].forEach(([x,y,r])=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle="rgba(120,40,12,.35)";c.fill();c.beginPath();c.arc(x+r*.12,y+r*.12,r*.8,0,7);c.fillStyle="rgba(90,26,6,.25)";c.fill();c.beginPath();c.arc(x,y,r,3.4,5.6);c.strokeStyle="rgba(70,20,5,.4)";c.lineWidth=3;c.stroke();c.beginPath();c.arc(x,y,r,.3,2.6);c.strokeStyle="rgba(255,210,170,.5)";c.lineWidth=2.5;c.stroke()});
  for(let k=0;k<70;k++){const x=rn()*600,y=24+rn()*352,s=1.5+rn()*3;c.beginPath();c.ellipse(x,y,s*1.3,s,0,0,7);c.fillStyle="rgba(100,30,8,.45)";c.fill();c.beginPath();c.arc(x-s*.3,y-s*.3,s*.45,0,7);c.fillStyle="rgba(255,210,170,.4)";c.fill()}
  /* rocky ridges at the top and bottom */
  const ridge=(y0,dir)=>{c.beginPath();c.moveTo(0,y0-dir*30);for(let x=0;x<=640;x+=16)c.lineTo(x,y0+dir*(6+Math.abs(Math.sin(x*.07))*10+((x*7)%5)));c.lineTo(640,y0-dir*30);c.closePath();c.fillStyle="#8c3a1a";c.fill();xaStroke(c,2.5)};ridge(0,1);ridge(400,-1);
  c.setLineDash([10,12]);c.strokeStyle="rgba(255,240,220,.45)";c.lineWidth=3;c.beginPath();c.moveTo(0,(5-XDF.lane)*BS);c.lineTo(590,(5-XDF.lane)*BS);c.stroke();c.setLineDash([]);
  /* ice cave in a cliff */
  const cx=XDF.cave*BS-6,cy=(5-XDF.lane)*BS;c.beginPath();c.moveTo(640,0);c.lineTo(612,0);for(let y=0;y<=400;y+=20)c.lineTo(600+((y*13)%17)+(Math.abs(y-cy)<70?14:0),y);c.lineTo(640,400);c.closePath();xaFillShade(c,"#7a2f12",596,640,0,400,0,"rgba(255,200,160,.15)");xaStroke(c,3);
  c.beginPath();c.ellipse(cx+34,cy,26,60,0,0,7);const cg=c.createLinearGradient(cx+10,0,cx+60,0);cg.addColorStop(0,"#1d3a5a");cg.addColorStop(1,"#120c2b");c.fillStyle=cg;c.fill();xaStroke(c,3);xaGlow(c,cx+30,cy,60,"rgba(120,240,255,.35)");
  [[-6,-34],[4,-12],[-4,12],[6,34]].forEach(([dx,dy],k)=>{const x=cx+34+dx,y=cy+dy;c.beginPath();c.moveTo(x,y-11);c.lineTo(x+7,y);c.lineTo(x,y+11);c.lineTo(x-7,y);c.closePath();c.fillStyle=k%2?"#bff6ff":"#7fe9ff";c.fill();c.lineWidth=1.5;c.strokeStyle=XINK;c.stroke()});
  xaRR(c,548,cy-100,84,24,6,"#f2d3a2",2.5);xt("ICE CAVE",590,cy-83,13,XINK,"center");
  S.rocks.forEach((r,i)=>{xqRock(r[0],r[1],r[2],i*7+3);if(r[3]){const px=r[0]*BS,py=(5-r[1])*BS;[[-30,-18,30],[10,-26,26],[28,6,28],[-18,20,26],[0,0,34]].forEach(([dx,dy,rad],k)=>{const gr=c.createRadialGradient(px+dx,py+dy,2,px+dx,py+dy,rad);gr.addColorStop(0,"rgba(248,214,180,.75)");gr.addColorStop(1,"rgba(248,214,180,.15)");c.fillStyle=gr;c.beginPath();c.arc(px+dx+Math.sin(T+k)*2,py+dy,rad,0,7);c.fill()});xt("dust cloud",px,py+66,13,"#fff","center")}});
  /* trail */
  c.strokeStyle="rgba(90,30,10,.4)";c.lineWidth=4;c.setLineDash([2,8]);c.lineCap="round";[-11,11].forEach(o=>{c.beginPath();S.tr.forEach((p,k)=>k?c.lineTo(p[0]*BS,(5-p[1])*BS+o):c.moveTo(p[0]*BS,(5-p[1])*BS+o));c.stroke()});c.setLineDash([]);
  /* sensor beam and swerve point */
  const rx=S.x*BS,ry=(5-S.y)*BS,seen=S.seen>=0&&S.sense<9,len=Math.min(seen?S.sense:3,3)*BS,warn=seen&&S.sense<=XQ.tg;
  const bg=c.createLinearGradient(rx+20,0,rx+20+len,0);bg.addColorStop(0,warn?"rgba(255,107,107,.45)":"rgba(255,201,60,.4)");bg.addColorStop(1,"rgba(255,201,60,0)");c.fillStyle=bg;c.beginPath();c.moveTo(rx+24,ry-4);c.lineTo(rx+20+len,ry-16);c.lineTo(rx+20+len,ry+16);c.lineTo(rx+24,ry+4);c.closePath();c.fill();
  c.strokeStyle=warn?"#ff6b6b":"#ffc93c";c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.moveTo(rx+24,ry);c.lineTo(rx+20+len,ry);c.stroke();c.setLineDash([]);
  c.beginPath();c.arc(rx+20+XQ.tg*BS,ry,7,0,7);c.fillStyle="#ff6b6b";c.fill();c.lineWidth=3;c.strokeStyle=XINK;c.stroke();
  const prev=S.tr.length>2?S.tr[S.tr.length-3]:null,hd=prev?Math.atan2(S.y-prev[1],S.x-prev[0]):0;
  xqRover(S.x,S.y,hd,T,S.x);
  if(XQSPARE){xaRR(c,466,30,130,28,9,S.spare?"#fff":"#e0e3ea",2);c.beginPath();c.arc(484,44,8,0,7);c.fillStyle=S.spare?"#3a4256":"#9aa3b8";c.fill();xaStroke(c,1.5);c.beginPath();c.arc(484,44,3,0,7);c.fillStyle="#cfd6e4";c.fill();xt(S.spare?"Spare wheel: 1":"Spare used",540,49,13,XINK,"center")}
  const msg=XQ.run?(S.sw>=0?"Rock spotted! Swerving...":"Driving..."):XQ.tip||"Set my speed and when to swerve, then press Go!";
  xbubble(msg,12,30,XQSPARE?440:520,XQ.run?"#fff8d6":XQ.tip?(XQ.last&&XQ.last.reached?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Speed: ${XQ.v.toFixed(1)} m/s`,`Swerve when closer than: ${XQ.tg.toFixed(1)} m`,XQ.run?`Rock ahead: ${seen?S.sense.toFixed(1)+" m":"none"}`:`Tries: ${XS.tries}`]);}
XD.xdrive=()=>{drawXDrive();xstars(LV[cur])};
const XL=[{id:"mars-3",sn:3,k:"xdrive",n:"Drive to the ice cave",
 say:()=>"Bolt here, and now I'm a Mars rover! Drive me to the ice cave. My sensor beam spots rocks ahead. Choose my speed and how close a rock can get before I swerve, then press Go! Careful: the first rock hides in a dust cloud, so my sensor spots it late."+(XQSPARE?" You packed a spare wheel, so I can survive one bump.":""),
 hint:()=>"Faster means swerve sooner. At speed 1.2, swerve when a rock is 1 m away. At 1.6, try 1.4 m. The dusty rock is the trickiest one!",
 fact:"A radio message takes several minutes to travel between Earth and Mars. That's far too slow to steer a rover with a joystick, so Mars rovers <b>sense, think and act</b> all by themselves!",
 bonusName:"1.2 m/s or faster, no bumps",
 init(){XQ.v=1.0;XQ.tg=.3;XQ.reached=false;XQ.best=null;XQ.tip="";XQ.last=null;xqReset()},
 ui:()=>`<label class="sl"><span>Speed <output id="o-xv"></output></span><input type="range" id="xv" min="0.4" max="1.6" step="0.1" value="${XQ.v}"></label><label class="sl"><span>Swerve when a rock is closer than <output id="o-xg"></output></span><input type="range" id="xg" min="0.3" max="2.5" step="0.1" value="${XQ.tg}"></label><div class="row"><button class="btn go" id="xqGo">Go!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const sv=()=>{$("o-xv").textContent=XQ.v.toFixed(1)+" m/s";$("o-xg").textContent=XQ.tg.toFixed(1)+" m"};sv();
   $("xv").oninput=()=>{XQ.v=+$("xv").value;sv();if(!XQ.run){xqReset();XQ.tip=""}tick()};$("xg").oninput=()=>{XQ.tg=+$("xg").value;sv();if(!XQ.run){xqReset();XQ.tip=""}tick()};$("xqGo").onclick=xqGo},
 step(dt){if(!XQ.run)return false;XQ.acc+=dt;while(XQ.acc>=1/60&&XQ.run){XQ.acc-=1/60;xdStep(XQ.S,1/60);if(XQ.S.done)xqJudge()}return true},
 checks:()=>[{t:"Drive to the ice cave",ok:XQ.reached}],
 bonus:()=>({t:"Bonus star: reach it at 1.2 m/s or faster with no bumps",ok:!!XQ.best&&XQ.best.v>=1.2-1e-9&&XQ.best.bumps===0}),
 result:()=>({v:XQ.best?XQ.best.v:XQ.v,bumps:XQ.best?XQ.best.bumps:0}),
 report:r=>`The rover reached the ice cave at ${r.v.toFixed(1)} m/s and dug out ice. That ice will water the greenhouse!`}];

/* Volcano stage 4: Steer the rescue robot (Bolt). Top-down map, 1 m = 50 px, y points up. */
const VRH=xn(XC0.hrs,3,6,5),VRBAT=xb(XC0.batt),VRTREAT=xb(XC0.treat);
const VRS=50,VRB=[6.4,.9],VRT=14,VRRR=.3;
const VRG=[{n:"the baker",x:6.4,y:6.6,r:.55,who:"baker"},{n:"Farmer Lani",x:9.4,y:3.9,r:.55,who:"farmer"},{n:"Coco the goat",x:2.4,y:1.0,r:VRTREAT?.8:.55,who:"goat"}];
const VRL=(()=>{const g=(6-VRH)*.06,L=[[4.6,4.4,.55+g],[7.9,4.9,.5+g],[8.25,2.0,.55+g],[4.4,1.35,.75+g],[10.9,6.3,.6],[2.0,5.6,.7]];if(VRH<=4)L.push([6.4,8.6,.5]);if(VRH<=3)L.push([11.9,1.6,.45]);return L})();
const VR={i:0,v:1.0,w:0,S:null,run:false,acc:0,saved:[],drives:0,tip:"",last:null,hop:0};
const vrPx=(x,y)=>[x*VRS,400-y*VRS];
function vrNew(){return{x:VRB[0],y:VRB[1],h:Math.PI/2,t:0,tr:[[VRB[0],VRB[1]]],done:false,why:"",d:0}}
function vrStep(S,v,w,goal,dt){if(S.done)return;S.t+=dt;S.h+=w*dt;S.x+=v*Math.cos(S.h)*dt;S.y+=v*Math.sin(S.h)*dt;S.d+=v*dt;
  const l=S.tr[S.tr.length-1];if(Math.hypot(S.x-l[0],S.y-l[1])>.08)S.tr.push([S.x,S.y]);
  if(Math.hypot(S.x-goal.x,S.y-goal.y)<=goal.r){S.done=true;S.why="goal";return}
  for(const p of VRL){if(Math.hypot(S.x-p[0],S.y-p[1])<p[2]+VRRR){S.done=true;S.why="lava";return}}
  if(S.x<.3||S.x>12.5||S.y<.3||S.y>7.7){S.done=true;S.why="edge";return}
  if(S.t>=VRT){S.done=true;S.why="time"}}
function vrGo(){if(VR.run||VR.i>=3)return;XS.tries++;VR.drives++;VR.S=vrNew();VR.run=true;VR.acc=0;VR.tip="";snd("click");$("vrGo").disabled=true;tick()}
function vrJudge(){const S=VR.S,G=VRG[VR.i];VR.run=false;$("vrGo").disabled=false;VR.last={v:VR.v,w:VR.w,why:S.why};
  const R=Math.abs(VR.w)>1e-6?VR.v/Math.abs(VR.w):Infinity,side=VR.w>0?"left":"right";
  if(S.why==="goal"){VR.saved.push(VR.i);VR.hop=1;snd("ok");VR.i++;
    VR.tip=VR.i<3?`Rescued ${G.n}! Bolt brings them back to base. Next: ${VRG[VR.i].n}.`:`Rescued Coco too! Everyone is safe. Amazing driving, crew!`;VR.S=null}
  else{snd("buzz");const why=S.why==="lava"?"Too hot! Bolt stopped at the edge of the lava.":S.why==="edge"?"Bolt drove off the edge of the map.":"Bolt ran out of time in the ash cloud.";
    let help="";if(VR.i===0)help=Math.abs(VR.w)>1e-6?" The baker is straight ahead. Set turn to 0 so Bolt drives in a straight line.":(S.why==="time"?" Try a faster speed.":"");
    else{const want=VR.i===1?3:2,dir=VR.i===1?"right":"left";if(Math.abs(VR.w)<1e-6)help=` Driving straight won't get round the lava. Turn ${dir} so Bolt drives in a curve.`;
      else if((VR.i===1&&VR.w>0)||(VR.i===2&&VR.w<0))help=` Bolt curved ${side}, but ${G.n} is to the ${dir}. Turn the other way.`;
      else if(S.why==="time")help=" Bolt was too slow. Speed up, and keep speed ÷ turn the same.";
      else help=R<want-.25?` That curve was too tight (speed ÷ turn = ${R.toFixed(1)}). Make it wider: more speed or less turn.`:R>want+.25?` That curve was too wide (speed ÷ turn = ${R.toFixed(1)}). Make it tighter: less speed or more turn.`:" So close! Try a tiny change.";}
    VR.tip=why+help}}
function vrRoverTop(x,y,h,t,col){const c=g,[px,py]=vrPx(x,y);c.save();c.translate(px,py);c.rotate(-h);
  c.fillStyle="rgba(20,20,30,.25)";c.beginPath();c.roundRect(-20,-17,44,40,10);c.fill();
  [-12,12].forEach(wx=>[-20,13].forEach(wy=>{xaRR(c,wx-7,wy,14,7,3,"#3a4256",2)}));
  c.beginPath();c.roundRect(-20,-14,38,28,8);xaFillShade(c,col||"#4cc9f0",-20,18,-14,14,"rgba(20,60,110,.2)","rgba(255,255,255,.35)");xaStroke(c,2.5);
  xaRR(c,-15,-9,14,18,3,"#fff8e0",1.8);c.fillStyle="#ff4d3d";c.fillRect(-12,-2,8,4);c.fillRect(-10,-6,4,12);
  const fl=Math.sin(t*8)>0;xaRR(c,0,-12,6,10,2,fl?"#ff4d3d":"#ffb3a8",1.4);xaRR(c,0,2,6,10,2,fl?"#9fd8ff":"#3d7cff",1.4);
  c.beginPath();c.roundRect(8,-9,12,18,5);xaFillShade(c,"#f4f6fb",8,20,-9,9);xaStroke(c,2);[-4,4].forEach(o=>{c.beginPath();c.arc(15,o,3,0,7);c.fillStyle="#fff";c.fill();xaStroke(c,1.2);c.beginPath();c.arc(16.3,o,1.5,0,7);c.fillStyle=XINK;c.fill()});
  if(VRBAT){const lg=c.createLinearGradient(20,0,80,0);lg.addColorStop(0,"rgba(255,245,180,.55)");lg.addColorStop(1,"rgba(255,245,180,0)");c.fillStyle=lg;c.beginPath();c.moveTo(20,-5);c.lineTo(80,-22);c.lineTo(80,22);c.lineTo(20,5);c.closePath();c.fill()}
  c.restore()}
function drawVRescue(){const c=g,T=performance.now()/1000;
  /* ash field */const gg=c.createLinearGradient(0,0,0,400);gg.addColorStop(0,"#8d8790");gg.addColorStop(1,"#a49c98");c.fillStyle=gg;c.fillRect(0,0,640,400);
  const R=xaRng(41);for(let k=0;k<30;k++){const x=R()*640,y=R()*400,r=18+R()*46;c.fillStyle=R()>.5?"rgba(255,255,255,.07)":"rgba(40,30,40,.08)";c.beginPath();c.ellipse(x,y,r*1.5,r,R()*3,0,7);c.fill()}
  for(let k=0;k<90;k++){const x=R()*640,y=R()*400,s=1+R()*2.4;c.fillStyle="rgba(50,40,50,.35)";c.beginPath();c.ellipse(x,y,s*1.3,s,0,0,7);c.fill()}
  /* grass patches near the base and the farm */c.fillStyle="rgba(110,170,80,.55)";[[320,380,120,30],[470,190,60,30],[110,350,60,26]].forEach(([x,y,a,b])=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()});
  /* lava cracks between pools for flavour */c.strokeStyle="rgba(255,120,40,.6)";c.lineWidth=3;c.lineCap="round";[[[4.6,4.4],[4.4,1.35]],[[7.9,4.9],[8.25,2.0]],[[10.9,6.3],[12.8,7.2]]].forEach(([a,b])=>{const[x0,y0]=vrPx(a[0],a[1]),[x1,y1]=vrPx(b[0],b[1]);c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2+14,(y0+y1)/2,x1,y1);c.stroke()});
  VRL.forEach((p,k)=>{const[x,y]=vrPx(p[0],p[1]);xvLava(c,x,y,p[2]*VRS,p[2]*VRS*.86,T+k,k+3)});
  /* base station */const[bx,by]=vrPx(VRB[0],VRB[1]);c.beginPath();c.arc(bx,by+4,30,0,7);c.fillStyle="#cfd6e4";c.fill();xaStroke(c,3);c.beginPath();c.arc(bx,by+4,22,0,7);c.strokeStyle="#ffc93c";c.lineWidth=4;c.stroke();xaRR(c,bx+34,by-14,64,26,8,"#fffdf5",2.5);xt("BASE",bx+66,by+4,13,XINK,"center",1);
  /* rescued friends at base */VR.saved.forEach((k,j)=>{const x=bx-48-j*22,y=by+22;if(k===2)xvGoat(c,x,y,.55,{});else xvPerson(c,x,y,.55,{shirt:k?"#22c3a6":"#ff9f1c",skin:XV_SKIN[k+1],hat:k===1,wave:1,t:T+j})});
  /* targets */VRG.forEach((G,k)=>{const[x,y]=vrPx(G.x,G.y),act=k===VR.i,done=VR.saved.includes(k);
    if(k===0){xvHut(c,x+46,y+4,.5,{col:"#ffd6c2",lit:1})}if(k===1){c.fillStyle="#7aa83a";c.fillRect(x+16,y-30,50,40);c.strokeStyle="#4f7a22";c.lineWidth=2;for(let j=0;j<5;j++){c.beginPath();c.moveTo(x+20+j*10,y-28);c.lineTo(x+20+j*10,y+8);c.stroke()}xaStroke(c,0)}
    if(k===2){c.strokeStyle="#8a5a32";c.lineWidth=3;c.beginPath();c.moveTo(x-46,y-26);c.lineTo(x-46,y+20);c.moveTo(x-46,y-18);c.lineTo(x-22,y-18);c.moveTo(x-46,y+6);c.lineTo(x-22,y+6);c.stroke()}
    if(!done){c.save();c.setLineDash([7,6]);c.lineWidth=act?3.5:2;c.strokeStyle=act?"#5ff0a0":"rgba(255,255,255,.55)";c.beginPath();c.arc(x,y,G.r*VRS,0,7);c.stroke();c.restore();if(act){c.fillStyle="rgba(95,240,160,.18)";c.beginPath();c.arc(x,y,G.r*VRS,0,7);c.fill()}
      if(G.who==="goat")xvGoat(c,x,y+12,.6,{bleat:act,t:T});else xvPerson(c,x,y+14,.6,{shirt:k?"#22c3a6":"#ff9f1c",skin:XV_SKIN[k+1],hat:k===1,wave:act,t:T,worry:1})}
    xaRR(c,x-34,y-G.r*VRS-24,68,18,6,act?"#d8fff1":"#fffdf5",2);xt(["Baker","Farmer","Coco"][k],x,y-G.r*VRS-11,11,XINK,"center",1)});
  /* path preview with the battery headlight */
  if(VRBAT&&!VR.run&&VR.i<3){const S=vrNew();c.save();c.setLineDash([3,6]);c.strokeStyle="rgba(255,245,180,.95)";c.lineWidth=3;c.beginPath();let [px,py]=vrPx(S.x,S.y);c.moveTo(px,py);for(let n=0;n<240&&S.d<2.6;n++){S.h+=VR.w/60;S.x+=VR.v*Math.cos(S.h)/60;S.y+=VR.v*Math.sin(S.h)/60;S.d+=VR.v/60;[px,py]=vrPx(S.x,S.y);c.lineTo(px,py)}c.stroke();c.restore()}
  /* trail and rover */
  const S=VR.S||vrNew();c.strokeStyle="rgba(40,30,40,.4)";c.lineWidth=4;c.setLineDash([2,7]);c.lineCap="round";[-8,8].forEach(o=>{c.beginPath();S.tr.forEach((p,k)=>{const[x,y]=vrPx(p[0],p[1]);const nx=-Math.sin(S.h)*o,ny=-Math.cos(S.h)*o;k?c.lineTo(x+nx,y+ny):c.moveTo(x+nx,y+ny)});c.stroke()});c.setLineDash([]);
  vrRoverTop(S.x,S.y,S.h,T);
  /* ash haze vignette */const vg=c.createRadialGradient(320,200,150,320,200,420);vg.addColorStop(0,"rgba(120,110,120,0)");vg.addColorStop(1,"rgba(90,80,90,.45)");c.fillStyle=vg;c.fillRect(0,0,640,400);
  /* rescue tally plate (corner) */xaRR(c,520,10,110,30,10,"#fffdf5",2.5);xt(`Rescued: ${VR.saved.length} of 3`,575,30,13,XINK,"center",1);
  const msg=VR.run?"Driving...":VR.tip||`Rescue ${VRG[Math.min(2,VR.i)].n}! Set Bolt's speed and turn, then press Go.`;
  xbubble(msg,10,10,500,VR.run?"#fff8d6":VR.tip?(VR.last&&VR.last.why==="goal"||/^Rescued/.test(VR.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  const Rr=Math.abs(VR.w)>1e-6?(VR.v/Math.abs(VR.w)).toFixed(1)+" m":"straight";
  xchips([`Speed: ${VR.v.toFixed(1)} m/s`,`Turn: ${VR.w>0?"left ":VR.w<0?"right ":""}${Math.abs(VR.w).toFixed(1)}`,`Curve size (speed ÷ turn): ${Rr}`,`Drives: ${VR.drives}`]);}
XD.vrescue=()=>{drawVRescue();xstars(LV[cur])};
XL.push(xvM({id:"volc-4",sn:4,k:"vrescue",n:"Steer the rescue robot",
 say:()=>"Bolt here, rescue robot! The ash is too thick for people, so I'll fetch the last three: the baker, Farmer Lani and Coco the goat. Set my speed and turn, then press Go. Turning while I drive makes a curve!"+(VRBAT?" Your battery pack powers my headlight, so you can see where I'll start to go.":"")+(VRTREAT?" Coco smells the treats, so she'll come to meet me.":""),
 hint:()=>VR.i===0?"The baker is straight ahead: set turn to 0 and press Go.":VR.i===1?"Farmer Lani needs a curve to the right about 3 m wide. Try speed 0.9 and turn right 0.3 (0.9 ÷ 0.3 = 3).":"Coco needs a tighter U-turn to the left about 2 m wide. Try speed 1.0 and turn left 0.5 (1.0 ÷ 0.5 = 2).",
 fact:"Rescue robots go where it's too dangerous for people, like into smoke, rubble or ash. Speed ÷ turn gives the size of the <b>circle</b> a robot drives, so engineers can plan curves with a bit of maths.",
 bonusName:"all three rescues in 5 drives or fewer",
 init(){Object.assign(VR,{i:0,v:1.0,w:0,S:null,run:false,acc:0,saved:[],drives:0,tip:"",last:null,hop:0})},
 ui:()=>`<label class="sl"><span>Speed <output id="o-vrv"></output></span><input type="range" id="vrv" min="0.3" max="1.6" step="0.1" value="${VR.v}"></label><label class="sl"><span>Turn <output id="o-vrw"></output></span><input type="range" id="vrw" min="-0.8" max="0.8" step="0.1" value="${VR.w}" style="direction:rtl"></label><p style="margin:-4px 0 10px;font-weight:700;font-size:14px;display:flex;justify-content:space-between"><span>← left</span><span>straight</span><span>right →</span></p><div class="row"><button class="btn go" id="vrGo">Go!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const sv=()=>{$("o-vrv").textContent=VR.v.toFixed(1)+" m/s";$("o-vrw").textContent=Math.abs(VR.w)<1e-6?"0 (straight)":(VR.w>0?"left ":"right ")+Math.abs(VR.w).toFixed(1)};sv();
   const ch=()=>{if(!VR.run){VR.S=null;VR.tip=""}sv();tick()};$("vrv").oninput=()=>{if(VR.run){$("vrv").value=VR.v;return}VR.v=Math.round(+$("vrv").value*10)/10;ch()};$("vrw").oninput=()=>{if(VR.run){$("vrw").value=VR.w;return}VR.w=Math.round(+$("vrw").value*10)/10;ch()};$("vrGo").onclick=vrGo},
 step(dt){if(!VR.run)return true;VR.acc+=dt*1.5;while(VR.acc>=1/60&&VR.run){VR.acc-=1/60;vrStep(VR.S,VR.v,VR.w,VRG[VR.i],1/60);if(VR.S.done)vrJudge()}return true},
 checks:()=>[{t:"Rescue the baker",ok:VR.saved.includes(0)},{t:"Rescue Farmer Lani",ok:VR.saved.includes(1)},{t:"Rescue Coco the goat",ok:VR.saved.includes(2)}],
 bonus:()=>({t:"Bonus star: all three rescues in 5 drives or fewer",ok:VR.saved.length>=3&&VR.drives<=5}),
 result:()=>({drives:VR.drives,saved:3}),
 report:r=>`Bolt rescued the baker, Farmer Lani and Coco in ${r.drives} drives. Everyone is safe on Safe Hill!`}));

/* Storm stage 5: Sort the storm mess (Bolt). If-then rules, checked from top to bottom. */
const RSPUMP=xb(XC0.pump);
const RSI={can:{n:"tin can",m:1,p:0,h:0,bin:0},sign:{n:"metal sign",m:1,p:0,h:1,bin:0},leaves:{n:"pile of leaves",m:0,p:1,h:0,bin:1},log:{n:"log",m:0,p:1,h:1,bin:1},weed:{n:"seaweed",m:0,p:1,h:0,bin:1},
  brick:{n:"brick",m:0,p:0,h:1,bin:2},rock:{n:"rock",m:0,p:0,h:1,bin:2},duck:{n:"rubber duck",m:0,p:0,h:0,bin:3}};
const RSBIN=[{n:"Recycling",s:"RECYCLE",c:"#3a6fd8"},{n:"Compost",s:"COMPOST",c:"#3fae3a"},{n:"Rubble",s:"RUBBLE",c:"#8a90a3"},{n:"Lost and found",s:"LOST &\nFOUND",c:"#ff9f1c"}];
const RSS=[{k:"m",n:"it's metal",long:"it's metal (a magnet sticks)"},{k:"p",n:"it's from a plant",long:"it's from a plant"},{k:"h",n:"it's heavy",long:"it's heavy"}];
const RS={rules:[{s:"h",b:2},{s:"m",b:0},{s:"",b:1}],other:1,run:false,i:0,u:0,fast:false,items:[],out:[],tip:"",runs:0,best:0,perfect:false,ok:false,fired:-1};
const rsSort=(it,rules,other)=>{const I=RSI[it];for(let r=0;r<rules.length;r++){const R=rules[r];if(R.s&&I[R.s])return{bin:R.b,rule:r}}return{bin:other,rule:-1}};
function rsGo(){if(RS.run)return;XS.tries++;RS.runs++;Object.assign(RS,{run:true,i:0,u:0,out:[],tip:"",fired:-1,cfg:{rules:RS.rules.map(r=>({...r})),other:RS.other}});snd("click");rsUI();tick()}
function rsEnd(){RS.run=false;const tot=RS.items.length,right=RS.out.filter(o=>o.ok).length;RS.best=Math.max(RS.best,right);
  if(right>=tot-1){RS.ok=true;if(right===tot)RS.perfect=true;snd("ok");RS.tip=right===tot?`Every piece is in the right bin: ${right} of ${tot}! Puffin Point's streets are clean.`:`${right} of ${tot} in the right bin. The streets are clean enough! Can you get all ${tot} for the bonus star?`+rsWhy(RS.out.find(o=>!o.ok))}
  else{snd("buzz");RS.tip=`${right} of ${tot} in the right bin. Bolt needs at least ${tot-1}.`+rsWhy(RS.out.find(o=>!o.ok))}
  rsUI()}
function rsWhy(o){if(!o)return"";const I=RSI[o.it],cf=RS.cfg,want=RSBIN[I.bin].n,got=RSBIN[o.bin].n,props=RSS.filter(s=>I[s.k]).map(s=>s.n.replace("it's ",""));
  const desc=props.length?`is ${props.join(" and ")}`:"isn't metal, from a plant, or heavy";
  if(o.rule<0)return ` The ${I.n} ${desc}, so no rule matched and it went to “Otherwise: ${got}”. It belongs in ${want}.`;
  const R=cf.rules[o.rule],later=cf.rules.findIndex((r,k)=>k>o.rule&&r.s&&I[r.s]&&r.b===I.bin);
  if(later>=0)return ` The ${I.n} ${desc}. Rule ${o.rule+1} caught it first and sent it to ${got}. Rules are checked from the top, so move rule ${later+1} higher.`;
  return ` The ${I.n} ${desc}, so rule ${o.rule+1} sent it to ${got}. It belongs in ${want}.`}
function rsUI(){const s=$("rsGo");if(!s)return;s.disabled=RS.run;RS.rules.forEach((r,k)=>{$("rsS"+k).value=r.s;$("rsB"+k).value=r.b;$("rsS"+k).disabled=RS.run;$("rsB"+k).disabled=RS.run||!r.s;if(k)$("rsU"+k).disabled=RS.run});$("rsO").value=RS.other;$("rsO").disabled=RS.run;
  $("rsF").textContent=RS.fast?"Speed: fast":"Speed: normal";$("rsF").style.background=RS.fast?"#ffc93c":""}
/* ---- drawing ---- */
function rsBot(c,x,y,scan,T,lights){c.save();c.lineJoin="round";
  /* scanner arch over the belt */
  xaRR(c,x-46,y-96,10,96,3,"#9aa3b8",2);xaRR(c,x+36,y-96,10,96,3,"#9aa3b8",2);xaRR(c,x-52,y-110,104,20,8,"#5a6278",2.5);
  if(scan)xaGlow(c,x,y-40,60,"rgba(124,242,154,.25)");if(scan){c.fillStyle="rgba(124,242,154,.25)";c.fillRect(x-36,y-90,72,90)}
  xaRR(c,x-56,y-130,112,17,6,"#fffdf5",1.5);[["m","#4cc9f0","metal"],["p","#3fbf5a","plant"],["h","#ff9f1c","heavy"]].forEach(([k,col,lab],i)=>{const lx=x-32+i*32;xt(lab,lx,y-118,9.5,XINK,"center",1);const on=lights&&lights[k];c.beginPath();c.arc(lx,y-100,6.5,0,7);c.fillStyle=on?col:"#2b2f3a";c.fill();xaStroke(c,1.6);if(on)xaGlow(c,lx,y-100,14,"rgba(255,255,255,.5)")});
  /* Bolt beside the arch */
  const bx=x+84,by=y+6,bob=Math.sin(T*3)*2;c.beginPath();c.roundRect(bx-26,by-70+bob,52,46,12);xaFillShade(c,"#4cc9f0",bx-26,bx+26,by-70,by-24);xaStroke(c,2.5);xaRR(c,bx-18,by-62+bob,36,24,8,"#0f1a2e",2);
  c.fillStyle="#9ff7ff";[-8,8].forEach(dx=>{c.beginPath();c.arc(bx+dx,by-51+bob,3.5,0,7);c.fill()});c.strokeStyle="#9ff7ff";c.lineWidth=2;c.beginPath();c.arc(bx,by-48+bob,6,.3,2.8);c.stroke();
  xaRR(c,bx-2,by-82+bob,4,12,1,"#5a6278",1.5);c.beginPath();c.arc(bx,by-84+bob,4,0,7);c.fillStyle=scan?"#ff6b6b":"#ffc93c";c.fill();xaStroke(c,1.5);
  c.beginPath();c.roundRect(bx-20,by-24,40,22,6);xaFillShade(c,"#3a6fd8",bx-20,bx+20,by-24,by-2);xaStroke(c,2.5);[-12,12].forEach(dx=>{c.beginPath();c.arc(bx+dx,by,6,0,7);c.fillStyle="#2b2f3a";c.fill();xaStroke(c,1.6)});c.restore()}
function drawRStorm(){const c=g,T=performance.now()/1000,cf=RS.run?RS.cfg:{rules:RS.rules,other:RS.other};
  xsSky(c,640,250,{storm:.05,sun:[590,46],rainbow:[150,240,150,.55]});xaCloud(c,330,60,.6,.9);
  /* street with puddles */
  c.fillStyle="#8fd06e";c.fillRect(0,150,640,40);xsHouse(c,460,170,.6,{col:"#ffd6c2"});xsHouse(c,540,168,.55,{col:"#bfeaff",roof:"#3a6fd8"});xsPole(c,610,172,.55,true);xsPole(c,410,172,.55,false);
  c.fillStyle="#7d8396";c.fillRect(0,186,640,214);c.fillStyle="rgba(76,160,220,.45)";[[90,300,40,6],[520,214,50,7],[250,380,60,7]].forEach(([x,y,rx,ry])=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()});
  /* debris pile waiting (left) */
  const left=RS.run?RS.items.slice(RS.i+1):RS.out.length?[]:RS.items;left.slice(0,10).forEach((it,k)=>xsItem(c,it,30+(k%5)*24,180-Math.floor(k/5)*16,.65,(k*1.7)%1-.5));
  /* conveyor */
  const by=238;xaRR(c,10,by-4,360,22,10,"#3a4256",3);c.fillStyle="#5a6278";for(let x=20;x<360;x+=18){const off=RS.run?(T*60)%18:0;c.fillRect(x+off-4,by,8,3)}[24,356].forEach(x=>{c.beginPath();c.arc(x,by+7,8,0,7);c.fillStyle="#9aa3b8";c.fill();xaStroke(c,2)});xaRR(c,40,by+18,8,40,2,"#5a6278",2);xaRR(c,330,by+18,8,40,2,"#5a6278",2);
  /* bins */
  const bx=k=>380+k*63;RSBIN.forEach((b,k)=>{const hot=RS.run&&RS.cur&&RS.cur.bin===k&&RS.u>.65;xsBin(c,bx(k),270,58,92,b.c,b.s,hot);
    const inb=RS.out.filter(o=>o.bin===k);inb.slice(-6).forEach((o,j)=>xsItem(c,o.it,bx(k)+14+(j%3)*15,265-Math.floor(j/3)*12,.5,j*.6))});
  RS.out.forEach((o,j)=>{});
  /* current item */
  let lights=null;if(RS.run&&RS.i<RS.items.length){const it=RS.items[RS.i],u=RS.u,sx=300;let x,y,rot=0;
    if(u<.45){x=40+(sx-40)*u/.45;y=by-10}else if(u<.65){x=sx;y=by-10;lights=RSI[it]}else{const v=(u-.65)/.35,tx=bx(RS.cur.bin)+29;x=sx+(tx-sx)*v;y=by-10-Math.sin(v*Math.PI)*70+v*40;rot=v*4;lights=RSI[it]}
    xsItem(c,it,x,y,.8,rot)}
  rsBot(c,300,by-4,RS.run&&RS.u>=.45&&RS.u<.65,T,lights);
  /* rule board */
  xaRR(c,10,276,360,118,12,"#fffdf5",3);xt("Bolt's rules (checked from the top)",20,296,12,"#3a6fd8","left",1);
  cf.rules.forEach((r,k)=>{const y=318+k*20,on=RS.run&&RS.cur&&RS.cur.rule===k&&RS.u>=.5;if(on)xaRR(c,16,y-14,348,19,5,"#fff3b0",0);xt(`${k+1}.`,22,y,12,XINK,"left",1);
    xt(r.s?`If ${RSS.find(s=>s.k===r.s).n}, put it in ${RSBIN[r.b].n}`:"(empty rule)",42,y,12,r.s?XINK:"#8a90a3")});
  {const y=378,on=RS.run&&RS.cur&&RS.cur.rule<0&&RS.u>=.5;if(on)xaRR(c,16,y-14,348,19,5,"#fff3b0",0);xt(`Otherwise, put it in ${RSBIN[cf.other].n}`,22,y,12,XINK,"left",1)}
  const tot=RS.items.length,right=RS.out.filter(o=>o.ok).length;
  const msg=RS.run?(RS.cur&&RS.u>=.45?`A ${RSI[RS.items[RS.i]].n}! `+(RS.cur.rule>=0?`Rule ${RS.cur.rule+1} says ${RSBIN[RS.cur.bin].n}.`:`No rule matched, so: ${RSBIN[RS.cur.bin].n}.`):"Here comes the next piece..."):RS.tip||`Set Bolt's rules, then press Run the sorter! The bins are on the right.`;
  xbubble(msg,10,8,620,RS.run?"#fff8d6":RS.tip?(RS.ok&&/Every|clean enough/.test(RS.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Pieces: ${tot}`,`In the right bin: ${RS.run?right:RS.out.length?right:"-"}`,`Runs: ${RS.runs}`,RSPUMP?"The pump kept the streets dry":"The flood left seaweed"])}
XD.rstorm=()=>{drawRStorm();xstars(LV[cur])};
XL.push(xsM({id:"storm-5",sn:5,k:"rstorm",n:"Sort the storm mess",
 say:()=>"Bolt here! Ziggy has gone, but the streets are a mess. My scanner can tell if a piece is metal, from a plant, or heavy. Give me if-then rules to sort it all into the right bins!"+(RSPUMP?"":" The flood left some seaweed too."),
 hint:()=>"Metal goes to Recycling, plant stuff to Compost, and stones and bricks to Rubble. But the metal sign and the log are heavy too! Put the metal and plant rules ABOVE the heavy rule. Then think: where should the rubber duck go?",
 fact:"Robots that sort recycling use <b>sensors</b>, like magnets for metal, and follow <b>rules</b> in order. The order matters: the first rule that matches decides where each piece goes.",
 bonusName:"every piece in the right bin",
 init(){const base=["can","leaves","brick","can","log","duck","leaves","sign","rock","can","leaves","brick"];if(!RSPUMP)base.splice(3,0,"weed"),base.splice(9,0,"weed");
   Object.assign(RS,{rules:[{s:"h",b:2},{s:"m",b:0},{s:"",b:1}],other:1,run:false,i:0,u:0,items:base,out:[],tip:"",runs:0,best:0,perfect:false,ok:false,cur:null})},
 ui:()=>{const so=`<option value="">(no rule)</option>`+RSS.map(s=>`<option value="${s.k}">${s.long}</option>`).join(""),bo=RSBIN.map((b,k)=>`<option value="${k}">${b.n}</option>`).join("");
   return`<p style="margin:0 0 6px;font-weight:800">Bolt's rules, checked from the top</p>`+[0,1,2].map(k=>`<div class="row" style="margin-bottom:8px;align-items:center;flex-wrap:wrap;gap:6px"><b>${k+1}. If</b><select id="rsS${k}" style="font:inherit;font-weight:700;padding:6px;border:3px solid #1f2a44;border-radius:10px;max-width:100%">${so}</select><b>then</b><select id="rsB${k}" style="font:inherit;font-weight:700;padding:6px;border:3px solid #1f2a44;border-radius:10px">${bo}</select>${k?`<button class="btn" id="rsU${k}" aria-label="Move rule ${k+1} up" style="padding:6px 10px">↑ Move up</button>`:""}</div>`).join("")+
   `<div class="row" style="margin:4px 0 12px;align-items:center;gap:6px"><b>Otherwise</b><select id="rsO" style="font:inherit;font-weight:700;padding:6px;border:3px solid #1f2a44;border-radius:10px">${bo}</select></div><div class="row"><button class="btn go" id="rsGo">Run the sorter</button><button class="btn" id="rsF"></button><button class="btn" id="hintB">Hint</button></div>`},
 bind(){const ch=()=>{if(!RS.run){RS.tip="";RS.out=[]}rsUI();tick()};[0,1,2].forEach(k=>{$("rsS"+k).onchange=()=>{if(RS.run)return;RS.rules[k].s=$("rsS"+k).value;ch()};$("rsB"+k).onchange=()=>{if(RS.run)return;RS.rules[k].b=+$("rsB"+k).value;ch()};
     if(k)$("rsU"+k).onclick=()=>{if(RS.run)return;const t=RS.rules[k];RS.rules[k]=RS.rules[k-1];RS.rules[k-1]=t;snd("click");ch()}});
   $("rsO").onchange=()=>{if(RS.run)return;RS.other=+$("rsO").value;ch()};$("rsF").onclick=()=>{RS.fast=!RS.fast;snd("click");rsUI()};$("rsGo").onclick=rsGo;rsUI()},
 step(dt){if(!RS.run)return true;if(!RS.cur){const it=RS.items[RS.i],r=rsSort(it,RS.cfg.rules,RS.cfg.other);RS.cur=r}
   RS.u+=dt/(RS.fast?.45:.95);if(RS.u>=1){const it=RS.items[RS.i],ok=RS.cur.bin===RSI[it].bin;RS.out.push({it,bin:RS.cur.bin,rule:RS.cur.rule,ok});snd(ok?"click":"buzz");RS.i++;RS.u=0;RS.cur=null;if(RS.i>=RS.items.length)rsEnd()}return true},
 checks:()=>[{t:`Sort the storm mess: at least ${RS.items.length-1} of ${RS.items.length} in the right bin`,ok:RS.ok}],
 bonus:()=>({t:"Bonus star: every piece in the right bin",ok:RS.perfect}),
 result:()=>({right:RS.best,total:RS.items.length,runs:RS.runs}),
 report:r=>`Streets cleaned! Bolt sorted ${r.right} of ${r.total} pieces into the right bins.`}));

/* Rainforest stage 4: Count the night visitors (Bolt). A camera-trap robot with a size filter, a wait after each photo, and flash or infrared. */
const RFG=xn(XC0.grown,0,9,5),RFDEER=RFG>=6;
const RFSZ={leaf:1,moth:1,frog:2,agouti:3,monkey:3,toucan:3,ocelot:4,sloth:4,deer:4,tapir:5};
const RFNM={leaf:"falling leaf",moth:"moth",frog:"frog",agouti:"agouti",monkey:"monkey",toucan:"toucan",ocelot:"ocelot",sloth:"Moss the sloth",deer:"deer",tapir:"tapir"};
const RFTHR=[{v:1,n:"Count everything"},{v:2,n:"Ignore things smaller than a frog"},{v:3,n:"Ignore things smaller than an agouti"},{v:4,n:"Ignore things smaller than an ocelot"}];
const RFNIGHT=RFDEER?72:66,RFZ0=250,RFZ1=390,RFGY=318;
function rfEvents(){const E=[["frog",4,1.5],["leaf",8,.6],["agouti",12,1],["moth",11.2,.6],["agouti",19,1],["leaf",26.2,.5],["sloth",27,4.5],["moth",33,1],["tapir",35,3],["ocelot",42,1],["leaf",46,.6],["monkey",49,1.4],["moth",53,1],["toucan",56,1]];
  if(RFDEER)E.push(["deer",63,1.2]);return E.map(([k,t,d],i)=>({k,t,d,i,sz:RFSZ[k],an:RFSZ[k]>=2,dir:i%3===1?1:-1}))}
const RF={thr:1,wait:2,ir:false,fast:false,run:false,t:0,ev:[],photos:[],cool:-1,flashA:0,res:null,tip:"",runs:0,ok:false,perfect:false,best:null,scared:{}};
function rfGo(){if(RF.run)return;XS.tries++;RF.runs++;Object.assign(RF,{run:true,t:0,photos:[],cool:-1,flashA:0,res:null,tip:"",scared:{},cfg:{thr:RF.thr,wait:RF.wait,ir:RF.ir}});RF.ev=rfEvents();snd("click");rfUI();tick()}
/* where an event is at time t: x position and whether it's inside the camera zone */
function rfPos(e,t){const enter=e.t,leave=e.t+e.d,walk=2;if(RF.scared[e.i]){const u=(t-(enter-walk))/walk;if(u<0)return null;const dx=e.dir<0?1:-1;if(u<.6){const s=u/.6;return{x:e.dir<0?lerpR(680,460,s):lerpR(-40,180,s),zone:false,f:dx}}const s=(u-.6)/.8;if(s>1)return null;return{x:e.dir<0?lerpR(460,700,s):lerpR(180,-60,s),zone:false,f:-dx,run:1}}
  if(e.k==="leaf"){const u=(t-(enter-1.2))/1.2;if(u<0)return null;const x=300+((e.i*37)%60);return u<1?{x,y:lerpR(60,RFGY-4,u),zone:false,fall:1}:t<leave?{x,y:RFGY-4,zone:true,fall:1}:{x,y:RFGY-2,zone:false,rest:1}}
  if(e.k==="moth"){if(t<enter-1.5||t>leave+1.5)return null;const u=(t-(enter-1.5))/(e.d+3);return{x:lerpR(560,120,u),y:RFGY-60+Math.sin(t*6)*14,zone:t>=enter&&t<=leave,fly:1}}
  const a=enter-walk,b=leave+walk;if(t<a||t>b)return null;const L=e.dir<0,X0=L?680:-40,XA=L?RFZ1:RFZ0,XB=L?RFZ0:RFZ1,X1=L?-60:700;
  let x;if(t<enter)x=lerpR(X0,XA,(t-a)/walk);else if(t<=leave)x=lerpR(XA,XB,(t-enter)/e.d);else x=lerpR(XB,X1,(t-leave)/walk);return{x,zone:t>=enter&&t<=leave,f:L?-1:1}}
const lerpR=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u));
function rfStep(dt){const cf=RF.cfg,T0=RF.t;RF.t=Math.min(RFNIGHT,RF.t+dt*(RF.fast?13:5));RF.flashA=Math.max(0,RF.flashA-dt*3);
  /* the flash scares the animals that come after the first photo: every second one turns back */
  if(!cf.ir&&RF.photos.length){let n=0;RF.ev.forEach(e=>{if(e.an&&e.t-2>RF.photos[0].t){n++;if(n%2===1)RF.scared[e.i]=1}})}
  if(RF.t>=RF.cool){const inz=RF.ev.filter(e=>{const p=rfPos(e,RF.t);return p&&p.zone&&e.sz>=cf.thr});if(inz.length){const e=inz[0];RF.photos.push({k:e.k,i:e.i,t:RF.t,an:e.an});RF.cool=RF.t+cf.wait;if(!cf.ir)RF.flashA=1;snd("click")}}
  if(RF.t>=RFNIGHT)rfEnd();return true}
function rfEnd(){RF.run=false;const cf=RF.cfg,ev=RF.ev.filter(e=>e.an),real=ev.length,C=RF.photos.length;
  const noise=RF.photos.filter(p=>!p.an).length,seen={};RF.photos.filter(p=>p.an).forEach(p=>seen[p.i]=(seen[p.i]||0)+1);
  const dbl=Object.entries(seen).filter(([i,n])=>n>1).map(([i,n])=>({e:RF.ev[i],n})),missed=ev.filter(e=>!seen[e.i]),small=missed.filter(e=>e.sz<cf.thr&&!RF.scared[e.i]),waitM=missed.filter(e=>e.sz>=cf.thr&&!RF.scared[e.i]),sc=Object.keys(RF.scared).length;
  RF.res={C,real,noise,dbl,small,waitM,sc,ir:cf.ir};const close=Math.abs(C-real)<=1,perfect=cf.ir&&!noise&&!dbl.length&&!missed.length;
  const why=[];if(noise)why.push(`Bolt took ${noise} photo${noise>1?"s":""} of falling leaves and moths. Ignore things smaller than a frog.`);
  if(dbl.length){const d=dbl.find(x=>x.e.k==="sloth")||dbl[0];why.push(`${d.e.k==="sloth"?"Moss the sloth is so slow that":`The ${RFNM[d.e.k]} stayed so long that`} Bolt counted ${d.e.k==="sloth"?"him":"it"} ${d.n} times! Make Bolt wait longer after each photo.`)}
  if(waitM.length){const w=waitM.find(x=>x.k==="agouti")||waitM[0];why.push(`Bolt was still waiting after a photo when the ${w.k==="agouti"&&waitM.length?"second agouti":RFNM[w.k]} ran past, so it got missed. Make the wait a little shorter.`)}
  if(small.length)why.push(`Bolt ignored the ${small.map(e=>RFNM[e.k]).join(" and the ")}, because ${small.length>1?"they were":"it was"} smaller than your size setting.`);
  if(!cf.ir){snd("buzz");RF.tip=`Flash! The bright light scared ${sc} animal${sc===1?"":"s"} away from the plot. Scientists use invisible infrared light at night, so the animals never notice the camera.`}
  else if(close){RF.ok=true;if(perfect)RF.perfect=true;if(!RF.best||perfect||Math.abs(C-real)<Math.abs(RF.best.C-RF.best.real))RF.best={C,real};snd("ok");
    RF.tip=perfect?`Bolt counted ${C} visitors, and there really were ${real}! Every animal got exactly one photo.`:`Bolt counted ${C}, and there really were ${real}. That's close enough to send! For the bonus star, get every animal exactly once. `+(why[0]||"")}
  else{snd("buzz");RF.tip=`Bolt counted ${C}, but ${real} animals really visited. `+(why[0]||"")+(why.length>1?` (And ${why.length-1} more thing${why.length>2?"s":""} to fix.)`:"")}
  rfUI()}
function rfUI(){const go=$("rfGo");if(!go)return;go.disabled=RF.run;RFTHR.forEach((o,k)=>{const b=$("rfT"+k);b.style.background=RF.thr===o.v?"#ffc93c":"";b.disabled=RF.run});
  $("rfw").value=RF.wait;$("rfw").disabled=RF.run;$("o-rfw").textContent=RF.wait+(RF.wait>1?" seconds":" second");
  $("rfF").style.background=RF.ir?"":"#ffc93c";$("rfI").style.background=RF.ir?"#ffc93c":"";$("rfF").disabled=$("rfI").disabled=RF.run;$("rfS").textContent=RF.fast?"Speed: fast":"Speed: normal";$("rfS").style.background=RF.fast?"#ffc93c":""}
/* ---- drawing ---- */
function rfClock(t){const m=20*60+Math.round(t/RFNIGHT*600);return xsClock(m)+(m%1440>=720?" PM":" AM")}
function drawRFor(){const c=g,T=performance.now()/1000,cf=RF.run?RF.cfg:{thr:RF.thr,wait:RF.wait,ir:RF.ir},t=RF.run?RF.t:RF.res?RFNIGHT:0;
  xfForest(c,640,400,RFGY-60,{night:1,moon:[560,62],t:T});xfTree(c,600,RFGY-60,.5,{t:T,night:1});xfTree(c,30,RFGY-60,.45,{t:T,night:1,kind:"fig"});
  c.fillStyle="#1d3326";c.fillRect(0,RFGY-60,640,400);c.fillStyle=XA_INK;c.fillRect(0,RFGY-61,640,2);
  /* the study plot with its seedlings and rope */c.fillStyle="#2a4632";c.fillRect(196,RFGY-40,400,50);c.strokeStyle="#c9a060";c.lineWidth=3;c.setLineDash([6,5]);c.strokeRect(196,RFGY-40,400,50);c.setLineDash([]);
  for(let k=0;k<Math.max(1,RFG);k++){xfSeedling(c,214+k*(372/Math.max(1,RFG-1||1)),RFGY-30+(k%2)*12,.75,.9,1,{})}
  xfFern(c,170,RFGY+14,.9,T,1);xfFern(c,620,RFGY+20,1,T,1);
  /* camera zone */const zoneOn=RF.run;c.save();c.globalAlpha=cf.ir?.22:.12;c.fillStyle=cf.ir?"#ff3d5a":"#ffffff";c.beginPath();c.moveTo(172,RFGY-58);c.lineTo(RFZ0,RFGY-96);c.lineTo(RFZ1,RFGY-96);c.lineTo(RFZ1,RFGY+16);c.lineTo(RFZ0,RFGY+16);c.lineTo(172,RFGY-50);c.closePath();c.fill();c.restore();
  c.setLineDash([5,5]);c.strokeStyle=cf.ir?"rgba(255,110,130,.8)":"rgba(255,255,255,.6)";c.lineWidth=2;c.strokeRect(RFZ0,RFGY-96,RFZ1-RFZ0,112);c.setLineDash([]);
  xaRR(c,RFZ0+20,RFGY+20,RFZ1-RFZ0-40,18,6,"#fffdf5",1.5);xt("camera zone",(RFZ0+RFZ1)/2,RFGY+33,10.5,XINK,"center",1);
  /* visitors */(RF.ev.length?RF.ev:[]).forEach(e=>{if(!RF.run&&!RF.res)return;const p=rfPos(e,t);if(!p||(!RF.run&&!p.rest))return;
    if(e.k==="leaf")xfAnimal(c,"leaf",p.x,p.y,1.2,{t:T+e.i});else if(e.k==="moth")xfAnimal(c,"moth",p.x,p.y,1.1,{t:T+e.i});
    else{const s=e.k==="tapir"?1:e.k==="frog"?1.3:1.05;xfAnimal(c,e.k,p.x,RFGY+4,s,{t:e.k==="sloth"?T*.25:T,walk:!p.zone||e.k!=="sloth",dir:p.f||1})}});
  /* Bolt on the tripod */xfCamBot(c,140,RFGY+12,1,{t:T,ir:cf.ir,blink:RF.run&&RF.t<RF.cool});
  if(RF.flashA>0){c.save();c.globalAlpha=RF.flashA*.75;c.fillStyle="#fffbe8";c.fillRect(0,0,640,400);c.restore()}
  /* night clock and counter plates */xaRR(c,8,334,150,58,10,"#fffdf5",2.5);xt("Night clock",83,352,11,"#5a6278","center",1);xt(RF.run||RF.res?rfClock(t):"8:00 PM",83,380,17,XINK,"center",1);
  xaRR(c,166,334,128,58,10,"#fffdf5",2.5);xt("Bolt's count",230,352,11,"#5a6278","center",1);xt(String(RF.photos.length),230,382,22,"#2e9e5b","center",1);
  /* camera roll */xaRR(c,302,334,330,58,10,"#2b2f3a",2.5);xt("Camera roll",312,350,10,"#cfd6e4","left",1);const ph=RF.photos.slice(-13);
  if(!ph.length)xt(RF.run?"waiting for visitors...":"no photos yet",467,374,11,"#8a90a3","center");
  const cnt={};RF.photos.forEach(p=>cnt[p.i]=(cnt[p.i]||0)+1);const seen={};
  ph.forEach((p,j)=>{const x=312+j*24.5,y=356;xaRR(c,x,y,22,30,3,"#e8eef8",1.2);c.save();c.beginPath();c.rect(x+1,y+1,20,28);c.clip();c.fillStyle=cf.ir?"#5a2a3a":"#3a4a5a";c.fillRect(x,y,22,30);
    xfAnimal(c,p.k,x+11,y+(p.k==="moth"||p.k==="leaf"?18:26),p.k==="tapir"?.3:p.k==="moth"||p.k==="leaf"?.7:.42,{t:0});c.restore();
    seen[p.i]=(seen[p.i]||0)+1;if(!p.an||seen[p.i]>1){c.strokeStyle="#ff4d3d";c.lineWidth=2.5;c.beginPath();c.moveTo(x+3,y+3);c.lineTo(x+19,y+27);c.moveTo(x+19,y+3);c.lineTo(x+3,y+27);c.stroke()}});
  /* size chart on a sign by the tree */xaRR(c,470,96,160,92,10,"#fffdf5",2);xt("Size chart",550,112,11,"#2e9e5b","center",1);
  [["1","leaf, moth"],["2","frog"],["3","agouti, monkey, toucan"],["4","ocelot, sloth, deer"],["5","tapir"]].forEach(([n,w],k)=>{const y=126+k*14;xt(n,482,y,10.5,cf.thr>+n?"#b0b5c3":XINK,"center",1);xt(w,494,y,10,cf.thr>+n?"#b0b5c3":XINK,"left")});
  const msg=RF.run?`Night at the study plot... ${rfClock(t)}`:RF.tip||`Set up Bolt's camera, then press Start the night! Bolt should take ONE photo of each animal that visits.`;
  xbubble(msg,10,8,450,RF.run?"#fff8d6":RF.tip?(RF.ok?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Ignore: ${cf.thr===1?"nothing":"smaller than size "+cf.thr}`,`Wait: ${cf.wait} s`,`Light: ${cf.ir?"infrared":"bright flash"}`,RFDEER?`From stage 3: ${RFG} strong seedlings (a deer may visit!)`:`From stage 3: ${RFG} strong seedlings`])}
XD.rfor=()=>{drawRFor();xstars(LV[cur])};
XL.push(xfM({id:"rain-4",sn:4,k:"rfor",n:"Count the night visitors",
 say:()=>`Bolt here! The ${RFG} seedlings are planted. Tonight I'm a camera trap, counting the animals that visit the study plot. I take a photo when something moves in my camera zone. Help me count each animal exactly once!`,
 hint:()=>"Falling leaves and moths are size 1, so ignore things smaller than a frog. Moss the sloth stays in the zone for about 4 seconds, and the two agoutis come 7 seconds apart, so wait 5 to 7 seconds after each photo. And use infrared!",
 fact:"Scientists hide <b>camera traps</b> in the forest to learn which animals live there, without disturbing them. A <b>motion sensor</b> wakes the camera, and invisible <b>infrared</b> light lets it see at night without scaring anyone.",
 bonusName:"every animal counted exactly once",
 init(){Object.assign(RF,{thr:1,wait:2,ir:false,run:false,t:0,ev:rfEvents(),photos:[],cool:-1,flashA:0,res:null,tip:"",runs:0,ok:false,perfect:false,best:null,scared:{}})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">What should Bolt ignore?</p><div class="row" style="margin-bottom:12px;flex-wrap:wrap">${RFTHR.map((o,k)=>`<button class="btn" id="rfT${k}">${o.n}</button>`).join("")}</div>
  <label class="sl"><span>Wait after each photo <output id="o-rfw"></output></span><input type="range" id="rfw" min="1" max="10" step="1" value="${RF.wait}"></label>
  <p style="margin:0 0 6px;font-weight:800">Camera light</p><div class="row" style="margin-bottom:12px"><button class="btn" id="rfF">Bright flash</button><button class="btn" id="rfI">Infrared (invisible)</button></div>
  <div class="row"><button class="btn go" id="rfGo">Start the night</button><button class="btn" id="rfS"></button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const ch=()=>{if(RF.run)return;RF.tip="";RF.res=null;RF.photos=[];rfUI();tick()};RFTHR.forEach((o,k)=>$("rfT"+k).onclick=()=>{if(RF.run)return;RF.thr=o.v;snd("click");ch()});
   $("rfw").oninput=()=>{if(RF.run){$("rfw").value=RF.wait;return}RF.wait=+$("rfw").value;ch()};$("rfF").onclick=()=>{if(RF.run)return;RF.ir=false;snd("click");ch()};$("rfI").onclick=()=>{if(RF.run)return;RF.ir=true;snd("click");ch()};
   $("rfS").onclick=()=>{RF.fast=!RF.fast;snd("click");rfUI()};$("rfGo").onclick=rfGo;rfUI()},
 step(dt){if(!RF.run)return true;return rfStep(dt)},
 checks:()=>[{t:"Don't scare the animals away",ok:RF.ok},{t:"Count the visitors (off by 1 at most)",ok:RF.ok}],
 bonus:()=>({t:"Bonus star: every animal counted exactly once",ok:RF.perfect}),
 result:()=>({count:RF.best?RF.best.C:0,real:RF.best?RF.best.real:rfEvents().filter(e=>e.an).length,deer:RFDEER?1:0}),
 report:r=>`Bolt's camera counted ${r.count} night visitors at the study plot. There really were ${r.real}!`}));

/* Space stage 4: Spacewalk (Bolt). Program jetpack puffs. In space nothing slows you down: a puff starts you drifting, and only a puff the other way stops you. Stop inside the green zone. */
const ROF=xn(XC0.fuel,10,14,12),ROB=xn(XC0.bolts,1,20,12);
const ROX0=48,ROY0=104,ROC=46,RONX=9,RONY=5;
const RODEB=[[3,3,"panel"],[4,2,"sock"],[2,0,"can"]],ROBLK=[[5,0],[6,0],[7,0]];
const ROLEG=[{n:"Fly to the new panel",from:[0,3],zone:[[5,1],[6,1]],lab:"panel"},{n:"Fly back to the airlock",from:null,zone:[[0,3]],lab:"airlock"}];
const ROK={R:[1,0],L:[-1,0],U:[0,-1],D:[0,1],W:[0,0]},ROSYM={R:"▶",L:"◀",U:"▲",D:"▼",W:"⏸"},ROMAX=14;
const RO={li:0,prog:[],run:false,a:0,res:null,tip:"",fuel:ROF,used:[],fails:0,runs:0,pos:[0,3],done:[],ok:false,ghost:null,bolting:0};
const roPuffs=p=>p.filter(k=>k!=="W").length;
const roZone=()=>ROLEG[RO.li].zone;
const roSave=()=>RO.li===0?4:0; /* keep 4 puffs for the trip home */
/* simulate a program: positions at each second, plus collision / tether checks */
function roSim(prog,start){let x=start[0],y=start[1],vx=0,vy=0;const P=[[x,y]],V=[[0,0]];let hit=null;
  for(let i=0;i<prog.length;i++){const[dx,dy]=ROK[prog[i]];vx+=dx;vy+=dy;const x0=x,y0=y;x+=vx;y+=vy;
    for(let s=1;s<=8&&!hit;s++){const px=x0+(x-x0)*s/8,py=y0+(y-y0)*s/8;
      if(px<-.5||py<-.5||px>RONX-.5||py>RONY-.5)hit={k:"edge",i,at:[px,py]};
      else{const d=RODEB.concat(ROBLK).find(([a,b])=>Math.hypot(px-a,py-b)<.6);if(d)hit={k:d.length>2?"bump":"panel",i,at:[px,py],d}}}
    P.push([x,y]);V.push([vx,vy]);if(hit)break}
  return{P,V,hit,vx,vy,end:[x,y]}}
function roGo(){if(RO.run||RO.ok)return;if(!RO.prog.length){RO.tip="Add some commands first! A puff starts Bolt moving, and Coast keeps him drifting for one second.";snd("buzz");tick();return}
  const np=roPuffs(RO.prog),avail=RO.fuel-roSave();if(np>avail){RO.tip=`That program uses ${np} puffs, but Bolt can only spend ${avail} on this trip`+(roSave()?", because he must keep 4 puffs to fly home.":".")+" Try a path with fewer puffs.";snd("buzz");tick();return}
  XS.tries++;RO.runs++;const sim=roSim(RO.prog,RO.pos);const inZone=roZone().some(([a,b])=>a===sim.end[0]&&b===sim.end[1]);
  sim.stopped=sim.vx===0&&sim.vy===0;sim.good=!sim.hit&&sim.stopped&&inZone;RO.res=sim;RO.dur=ROSTEP*(sim.P.length-1)+(sim.good?.4:1.0);RO.run=true;RO.a=0;RO.tip="";snd("whoosh");roUI();tick()}
const ROSTEP=.55;
function roEnd(){RO.run=false;const r=RO.res,np=roPuffs(RO.prog);RO.ghost=r.P.slice(0,r.hit?r.hit.i+2:r.P.length);
  if(r.good){snd("ok");RO.fuel-=np;RO.used.push(np);RO.done.push({prog:RO.prog.slice(),puffs:np});RO.pos=r.end.slice();RO.prog=[];RO.ghost=null;
    if(RO.li===0){RO.li=1;RO.bolting=1;RO.tip=`Bolt stopped right at the panel and bolted it on with all ${ROB} bolts! That trip used ${np} puffs. Now fly back to the airlock with ${RO.fuel} puffs left.`}
    else{RO.ok=true;RO.tip=`Home safe! Bolt stopped at the airlock with ${RO.fuel} puff${RO.fuel!==1?"s":""} to spare. The station has all four solar wings again!`}}
  else{RO.fails++;snd("buzz");
    if(r.hit&&r.hit.k==="panel")RO.tip=`Bonk! Bolt bumped into the new panel. Stop one row below it, in the green zone.`;
    else if(r.hit&&r.hit.k==="bump")RO.tip=`Bonk! Bolt bumped into floating junk, and his safety tether pulled him back. Plan a path around the junk (the red rings).`;
    else if(r.hit)RO.tip=`Bolt drifted too far, and his safety tether pulled him back. Remember: he keeps drifting until a puff the other way stops him.`;
    else if(!r.stopped){const dir=[r.vx>0?"right":r.vx<0?"left":"",r.vy>0?"down":r.vy<0?"up":""].filter(Boolean).join(" and ");RO.tip=`Bolt is still drifting ${dir}! In space nothing slows you down. Add a puff the other way (${r.vx>0?"◀":r.vx<0?"▶":""}${r.vy>0?"▲":r.vy<0?"▼":""}) at the end to stop him.`}
    else{const Z=roZone(),zx=Z[0][0],zy=Z[0][1],ex=r.end[0],ey=r.end[1];const dx=ex<zx?zx-ex:ex>Z[Z.length-1][0]?Z[Z.length-1][0]-ex:0,dy=zy-ey;
      const parts=[dx?`${Math.abs(dx)} square${Math.abs(dx)>1?"s":""} ${dx>0?"right":"left"}`:"",dy?`${Math.abs(dy)} square${Math.abs(dy)>1?"s":""} ${dy>0?"down":"up"}`:""].filter(Boolean).join(" and ");
      RO.tip=`Bolt stopped, but not in the green zone. It's ${parts} from where he stopped. Each Coast moves him one more square while he's drifting.`}}
  roUI()}
function roUI(){const go=$("roGo");if(!go)return;const off=RO.run||RO.ok;go.disabled=off;["R","L","U","D","W"].forEach(k=>$("ro"+k).disabled=off||RO.prog.length>=ROMAX);$("roBack").disabled=off||!RO.prog.length;$("roClr").disabled=off||!RO.prog.length}
/* ---- drawing ---- */
const roCX=i=>ROX0+i*ROC+ROC/2,roCY=j=>ROY0+j*ROC+ROC/2;
function roTile(c,x,y,k,hl,dim){xaRR(c,x,y,28,32,6,k==="W"?"#e9edf5":"#fff3b0",hl?3:1.6);if(hl){c.strokeStyle="#ff9f1c";c.lineWidth=3;c.beginPath();c.roundRect(x-3,y-3,34,38,8);c.stroke()}if(k==="W"){c.fillStyle="#5a6278";c.fillRect(x+9,y+9,3.5,14);c.fillRect(x+15.5,y+9,3.5,14)}else xt(ROSYM[k],x+14,y+22,15,dim?"#8a90a3":XINK,"center",1)}
function drawROrb(){const c=g,T=performance.now()/1000,r=RO.res,a=RO.a;
  xoSky(c,640,400,{t:T,ey:372,sun:[600,70]});
  /* grid */c.strokeStyle="rgba(255,255,255,.14)";c.lineWidth=1;for(let i=0;i<=RONX;i++){c.beginPath();c.moveTo(ROX0+i*ROC,ROY0);c.lineTo(ROX0+i*ROC,ROY0+RONY*ROC);c.stroke()}for(let j=0;j<=RONY;j++){c.beginPath();c.moveTo(ROX0,ROY0+j*ROC);c.lineTo(ROX0+RONX*ROC,ROY0+j*ROC);c.stroke()}
  /* station hull on the left with the airlock */c.save();c.beginPath();c.moveTo(0,80);c.lineTo(30,80);c.quadraticCurveTo(46,220,30,340);c.lineTo(0,340);c.closePath();xaFillShade(c,XO_HULL,0,46,80,340);xaStroke(c,3);c.fillStyle=XO_VIO;c.fillRect(8,80,5,260);c.restore();
  xaRR(c,22,roCY(3)-22,22,44,6,"#5a6278",2.2);xaRR(c,26,roCY(3)-17,14,34,4,RO.ok?"#5fe0a0":"#1b1440",1.6);
  /* the new panel held by the repair arm (top right) */const fixed=RO.li>0||RO.ok;c.strokeStyle=XA_INK;c.lineWidth=12;c.lineCap="round";c.beginPath();c.moveTo(640,330);c.lineTo(560,230);c.lineTo(roCX(7)+20,ROY0+24);c.stroke();c.strokeStyle="#ffc93c";c.lineWidth=7;c.stroke();
  [[560,230],[roCX(7)+20,ROY0+24]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,7,0,7);c.fillStyle="#5a6278";c.fill();xaStroke(c,2)});
  c.save();c.translate(roCX(5)-20,ROY0+3);xaRR(c,0,0,130,40,4,XO_PANEL,2.4);c.save();c.beginPath();c.roundRect(0,0,130,40,4);c.clip();c.strokeStyle="rgba(200,220,255,.5)";c.lineWidth=1.2;for(let k=1;k<8;k++){c.beginPath();c.moveTo(k*16.25,0);c.lineTo(k*16.25,40);c.stroke()}c.beginPath();c.moveTo(0,20);c.lineTo(130,20);c.stroke();if(fixed){c.fillStyle=`rgba(255,240,140,${.25+.15*Math.sin(T*3)})`;c.fillRect(0,0,130,40)}c.restore();
  if(fixed)for(let k=0;k<6;k++){c.beginPath();c.arc(8+k*22.8,36,2.6,0,7);c.fillStyle="#dfe4ee";c.fill();xaStroke(c,1)}c.restore();
  /* green target zone */const Z=roZone();if(!RO.ok){const zx=ROX0+Z[0][0]*ROC,zy=ROY0+Z[0][1]*ROC,zw=Z.length*ROC;c.fillStyle="rgba(95,224,160,.22)";c.fillRect(zx+2,zy+2,zw-4,ROC-4);c.setLineDash([7,5]);c.strokeStyle="#5fe0a0";c.lineWidth=3;c.strokeRect(zx+2,zy+2,zw-4,ROC-4);c.setLineDash([])}
  /* junk with red danger rings */RODEB.forEach(([i,j,k],n)=>{const x=roCX(i),y=roCY(j);c.setLineDash([5,4]);c.strokeStyle="rgba(255,77,61,.85)";c.lineWidth=2;c.beginPath();c.arc(x,y,20,0,7);c.stroke();c.setLineDash([]);
    if(k==="panel"){c.save();c.translate(x,y);c.rotate(.6+Math.sin(T+n)*.1);xaRR(c,-14,-9,28,18,3,"#3a3f73",2);c.strokeStyle="rgba(255,255,255,.3)";c.lineWidth=1;c.beginPath();c.moveTo(0,-9);c.lineTo(0,9);c.stroke();c.restore()}else xoItem(c,k,x,y,1,T*.4+n)});
  /* ghost of the last try */if(RO.ghost&&!RO.run){c.setLineDash([3,5]);c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=2.5;c.beginPath();RO.ghost.forEach(([i,j],k)=>{const x=roCX(i),y=roCY(j);k?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();c.setLineDash([])}
  /* plan preview: where the program would take Bolt (dots), with an arrow if he'd still be drifting */if(!RO.run&&!RO.ok&&RO.prog.length){const s=roSim(RO.prog,RO.pos);c.fillStyle="#ffe066";s.P.forEach(([i,j],k)=>{if(!k)return;c.beginPath();c.arc(roCX(i),roCY(j),4,0,7);c.fill();xaStroke(c,1)});
    if(!s.hit&&(s.vx||s.vy)){const[ex,ey]=s.end,x=roCX(ex),y=roCY(ey),ang=Math.atan2(s.vy,s.vx);c.save();c.translate(x,y);c.rotate(ang);c.strokeStyle="#ffe066";c.lineWidth=3;c.beginPath();c.moveTo(6,0);c.lineTo(24,0);c.stroke();c.beginPath();c.moveTo(28,0);c.lineTo(20,-6);c.lineTo(20,6);c.closePath();c.fillStyle="#ffe066";c.fill();c.restore()}}
  /* Bolt */let bx=roCX(RO.pos[0]),by=roCY(RO.pos[1]),puff=[0,0],hl=-1;
  if(RO.run){const tt=a*RO.dur,i=Math.min(r.P.length-2,Math.floor(tt/ROSTEP)),f=Math.min(1,tt/ROSTEP-i);hl=i;
    if(i>=0&&r.P[i+1]){const p0=r.P[i],p1=r.P[i+1];bx=roCX(p0[0]+(p1[0]-p0[0])*f);by=roCY(p0[1]+(p1[1]-p0[1])*f);if(f<.45)puff=ROK[RO.prog[i]]}
    if(r.hit&&i>=r.hit.i&&f>=.5){const p0=r.P[r.hit.i];const at=r.hit.at;bx=roCX(at[0]);by=roCY(at[1])}
    if(tt>ROSTEP*(r.P.length-1)){const e=r.P[r.P.length-1],back=xoCl((tt-ROSTEP*(r.P.length-1))/.9);const hx=r.hit?r.hit.at[0]:e[0],hy=r.hit?r.hit.at[1]:e[1];
      if(r.good){bx=roCX(e[0]);by=roCY(e[1])}else if(!r.hit&&!r.stopped){const dx=r.vx*back*1.2,dy=r.vy*back*1.2;bx=roCX(hx+dx*(1-back*back));by=roCY(hy+dy*(1-back*back))}else{bx=roCX(hx);by=roCY(hy)}
      if(!r.good&&back>.5){const u=(back-.5)/.5;bx=xoLerp(bx,roCX(RO.pos[0]),u);by=xoLerp(by,roCY(RO.pos[1]),u)}}}
  /* tether from the airlock */c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=2;c.beginPath();c.moveTo(40,roCY(3));c.quadraticCurveTo((40+bx)/2,(roCY(3)+by)/2+30,bx-8,by+4);c.stroke();
  xoBot(c,bx,by+8,.9,{t:T,puff,happy:RO.ok||(RO.li===1&&RO.bolting>0),wrench:RO.li===1&&RO.bolting>0&&!RO.run});
  /* program strip (bottom) */xaRR(c,8,346,470,48,10,"#3a3f73",2.5);xt("Program",14+26,374,10.5,"#fff","center",1);for(let i=0;i<ROMAX;i++){const x=72+i*29;if(RO.prog[i])roTile(c,x-1,354,RO.prog[i],hl===i,false);else{c.setLineDash([3,4]);c.strokeStyle="rgba(255,255,255,.3)";c.lineWidth=1.3;c.strokeRect(x,355,26,30);c.setLineDash([])}}
  /* fuel (bottom right corner) */xaRR(c,486,346,146,48,10,"#fffdf5",2.5);xt(`Fuel: ${RO.fuel} puffs`,559,364,12,XINK,"center",1);for(let k=0;k<14;k++){c.beginPath();c.arc(496+k*9.4,380,3.6,0,7);c.fillStyle=k<RO.fuel?(k<RO.fuel-roPuffs(RO.prog)||RO.run?"#22c3a6":"#ffc93c"):"#e3e7ef";c.fill();xaStroke(c,1)}
  if(roSave()&&!RO.ok)xt("keep 4 for home",559,392,9,"#5a6278","center");
  const msg=RO.run?(r.good?"Puff... drift... puff!":"Puff... drift..."):RO.tip||`Spacewalk time! Program Bolt's jetpack to fly to the new panel and stop in the green zone. In space, a puff starts him drifting, and he keeps going until a puff the other way stops him.`;
  xbubble(msg,10,8,620,RO.run?"#fff8d6":RO.tip?(RO.ok||/stopped right|Home safe/.test(RO.tip)?"#d8fff1":"#ffe8e0"):"#fff8d6");
  xchips([`Trip ${RO.li+1} of 2: ${ROLEG[RO.li].n}`,`Puffs in program: ${roPuffs(RO.prog)}`,`Fuel left: ${RO.fuel}`,`From stage 2: ${ROB} bolts`])}
XD.rorb=()=>{drawROrb();xstars(LV[cur])};
XL.push(xoM({id:"space-4",sn:4,k:"rorb",n:"Spacewalk",
 say:()=>`Bolt here! The repair arm is holding the new panel, and I have ${ROB} bolts in my tool bag. I'll fly out with my jetpack and bolt it on. Careful though: in space there's no air to slow me down!`,
 hint:()=>RO.li===0?"Try ▶ ▲ Coast ▼ Coast ◀. The ▶ starts Bolt moving right, the ▲ adds an upward drift, the ▼ stops the upward drift, and the ◀ stops him moving right.":`Bolt needs to go ${RO.pos[0]} squares left and 2 down. Try ◀ then ${RO.pos[0]-1} Coasts then ▶ to drift left to the airlock column and stop, then ▼ Coast ▲ to drift down two squares and stop.`,
 fact:"In space there's no air to rub against, so things keep moving until something pushes them the other way. Isaac Newton figured this out more than 300 years ago! Astronauts on spacewalks wear jetpacks called <b>SAFER</b> and stay clipped on with a <b>tether</b>, just like Bolt.",
 bonusName:"the whole spacewalk with 8 puffs",
 init(){Object.assign(RO,{li:0,prog:[],run:false,a:0,res:null,tip:"",fuel:ROF,used:[],fails:0,runs:0,pos:ROLEG[0].from.slice(),done:[],ok:false,ghost:null,bolting:0,dur:1})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Jetpack puffs</p><div class="row" style="margin-bottom:8px"><button class="btn" id="roL" aria-label="Puff left">◀</button><button class="btn" id="roU" aria-label="Puff up">▲</button><button class="btn" id="roD" aria-label="Puff down">▼</button><button class="btn" id="roR" aria-label="Puff right">▶</button></div>
  <div class="row" style="margin-bottom:8px"><button class="btn" id="roW">Coast 1 second</button></div>
  <div class="row" style="margin-bottom:12px"><button class="btn" id="roBack">⌫ Remove last</button><button class="btn" id="roClr">Clear</button></div>
  <div class="row"><button class="btn go" id="roGo">Go, Bolt!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){["R","L","U","D","W"].forEach(k=>$("ro"+k).onclick=()=>{if(RO.run||RO.ok||RO.prog.length>=ROMAX)return;RO.prog.push(k);RO.tip="";snd("click");roUI();tick()});
   $("roBack").onclick=()=>{if(RO.run||RO.ok)return;RO.prog.pop();RO.tip="";snd("click");roUI();tick()};$("roClr").onclick=()=>{if(RO.run||RO.ok)return;RO.prog=[];RO.tip="";snd("click");roUI();tick()};
   $("roGo").onclick=roGo;roUI()},
 step(dt){if(RO.run){RO.a=Math.min(1,RO.a+dt/RO.dur);if(RO.a>=1)roEnd()}else if(RO.bolting>0)RO.bolting=Math.max(0,RO.bolting-dt/2.2);return true},
 checks:()=>ROLEG.map((L,k)=>({t:L.n+(k===0?" and bolt it on":""),ok:RO.done.length>k})),
 bonus:()=>({t:"Bonus star: do the whole spacewalk with 8 puffs",ok:RO.ok&&RO.used.reduce((s,v)=>s+v,0)<=8}),
 result:()=>({puffs:RO.used.reduce((s,v)=>s+v,0),left:RO.fuel,fails:RO.fails}),
 report:r=>`Bolt bolted the new panel on and flew home using ${r.puffs} puffs, with ${r.left} to spare. Pinwheel Station has all four solar wings again!`}));

/* Deep Sea stage 4: Collect the samples (Bolt). The Puffer's claw arm turns to an angle (0° right, 90° up, 180° left, in 15° steps)
   and stretches out to ring 1-4. Reach the glowing water, the glowing rock and the camera spot without bumping the baby jellies. */
const DAJ=[{k:"water",n:"Scoop up glowing water",thing:"glowing water"},{k:"rock",n:"Grab a glowing rock",thing:"glowing rock"},{k:"cam",n:"Set up the deep-sea camera",thing:"camera spot"}];
const DAL=[{t:[[75,3],[150,2],[30,4]],o:[[60,3],[90,3],[75,4],[135,2],[165,2],[150,3],[15,4],[45,4],[105,2]]},
  {t:[[105,3],[30,2],[150,4]],o:[[120,3],[90,3],[105,4],[45,2],[15,2],[30,3],[165,4],[135,4],[75,2]]},
  {t:[[120,4],[45,3],[165,3]],o:[[105,4],[135,4],[30,3],[60,3],[45,4],[150,3],[165,4],[90,2],[15,2]]}];
const DAB={x:320,y:300},DARR=k=>12+k*42; /* ring k radius: 54, 96, 138, 180 */
const DA={ji:0,lay:0,ang:90,ring:1,cur:90,run:false,a:0,res:null,tip:"",miss:0,bump:0,tries:0,done:[],ok:false};
const daPt=(ang,k)=>[DAB.x+Math.cos(ang*Math.PI/180)*DARR(k),DAB.y-Math.sin(ang*Math.PI/180)*DARR(k)];
function daRun(){if(DA.run||DA.ok)return;XS.tries++;DA.tries++;const L=DAL[DA.lay],[ta,tr]=L.t[DA.ji];
  const hits=L.o.filter(([oa,or])=>oa===DA.ang&&or<=DA.ring).sort((p,q)=>p[1]-q[1]);const why=hits.length?"bump":(DA.ang===ta&&DA.ring===tr)?"":"miss";
  DA.res={from:DA.cur,ang:DA.ang,ring:DA.ring,why,hit:hits[0]||null,ta,tr};DA.run=true;DA.a=0;DA.tip="";DA.good=false;snd("click");daUI();tick()}
function daEnd(){DA.run=false;const r=DA.res,J=DAJ[DA.ji];DA.cur=r.ang;DA.good=!r.why;
  if(r.why==="bump"){DA.bump++;snd("buzz");DA.tip=`Careful! The claw bumped a baby jelly at ${r.ang}°, ring ${r.hit[1]}. Baby jellies are fragile, so the arm pulled back. Check the angle, or don't reach so far.`}
  else if(r.why==="miss"){DA.miss++;snd("buzz");const da=r.ta-r.ang,dr=r.tr-r.ring;
    DA.tip=`The claw closed on plain water at ${r.ang}°, ring ${r.ring}. `+(da?`The ${J.thing} is on a different line: turn ${da>0?"to a bigger angle (more to the left)":"to a smaller angle (more to the right)"}. Each line is 15°. `:"The angle is right! ")+(dr?`And reach ${dr>0?"farther":"less far"}.`:da?"The ring is right.":"")}
  else{snd("ok");DA.done.push({ang:r.ang,ring:r.ring});
    if(DA.ji<2){DA.ji++;DA.tip=(DA.ji===1?`Got a jar of glowing water at ${r.ang}°, ring ${r.ring}! `:`Got the glowing rock at ${r.ang}°, ring ${r.ring}! `)+`Next: ${DAJ[DA.ji].n.toLowerCase()}.`}
    else{DA.ok=true;DA.tip=`The camera is set up at ${r.ang}°, ring ${r.ring}, and its red light is blinking. Now scientists can watch the Glow Trench any time!`}}
  daUI()}
function daUI(){const go=$("daGo");if(!go)return;const off=DA.run||DA.ok;go.disabled=off;$("daL").disabled=off||DA.ang>=180;$("daR").disabled=off||DA.ang<=0;for(let k=1;k<=4;k++){const b=$("daK"+k);b.disabled=off;b.style.background=DA.ring===k?"#ffc93c":""}
  $("o-daa").textContent=DA.ang+"°"}
/* ---- drawing ---- */
function daSpire(c,x,y,flat){/* rock column from the floor up to (x,y) */c.beginPath();c.moveTo(x-16,372);c.lineTo(x-10,y+12);c.quadraticCurveTo(x,y+(flat?6:2),x+10,y+12);c.lineTo(x+18,372);c.closePath();xaFillShade(c,"#4f5b80",x-16,x+18,y,372);xaStroke(c,2.4);if(flat){c.beginPath();c.ellipse(x,y+12,12,4,0,0,7);c.fillStyle="#6b7699";c.fill();xaStroke(c,2)}}
function drawDArm(){const c=g,T=performance.now()/1000,L=DAL[DA.lay],J=DAJ[DA.ji],r=DA.res,a=DA.a;
  xdSea(c,640,400,{t:T,top:.78,bot:1,rays:false,snow:36,seed:31});xdPlankton(c,640,300,T,26,8);
  /* friends lighting the way */xdJelly(c,586,112,.7,{t:T,glow:.9,stars:1});xdLantern(c,64,150,.8,{t:T,glow:.8});xdSquid(c,590,250,.55,{t:T,glow:.8});
  xdFloor(c,640,366,400,{dark:.8,seed:8,rocks:3});xdInky(c,72,346,.62,{t:T,wave:1});
  /* protractor fan: rays every 15°, rings 1-4 */c.save();c.beginPath();c.moveTo(DAB.x+DARR(4)+14,DAB.y);c.arc(DAB.x,DAB.y,DARR(4)+14,0,Math.PI,true);c.closePath();c.fillStyle="rgba(125,249,255,.07)";c.fill();
  for(let d=0;d<=180;d+=15){const big=d%30===0,[x1,y1]=daPt(d,4),ex=DAB.x+Math.cos(d*Math.PI/180)*(DARR(4)+14),ey=DAB.y-Math.sin(d*Math.PI/180)*(DARR(4)+14);c.strokeStyle=big?"rgba(190,250,255,.45)":"rgba(190,250,255,.22)";c.lineWidth=big?1.6:1;c.beginPath();c.moveTo(DAB.x,DAB.y);c.lineTo(ex,ey);c.stroke()}
  for(let k=1;k<=4;k++){const sel=!DA.run&&!DA.ok&&k===DA.ring;c.setLineDash(sel?[]:[4,5]);c.strokeStyle=sel?"rgba(255,201,60,.95)":"rgba(190,250,255,.4)";c.lineWidth=sel?3:1.4;c.beginPath();c.arc(DAB.x,DAB.y,DARR(k),Math.PI,0);c.stroke()}c.setLineDash([]);c.restore();
  for(let d=0;d<=180;d+=30){const R=DARR(4)+26,x=DAB.x+Math.cos(d*Math.PI/180)*R,y=DAB.y-Math.sin(d*Math.PI/180)*R;xdPlate(c,x-17,y-9,34,18,d+"°",10,"#fffdf5")}
  for(let k=1;k<=4;k++){const[x,y]=daPt(0,k);xaRR(c,x-8,y+4,16,15,5,"#fff3b0",1.4);xt(String(k),x,y+15.5,10,XINK,"center",1)}xt("ring",DAB.x+DARR(4)+20,DAB.y+16,9.5,"#bff4ff","left",1);
  /* things done so far: camera stays on its spire */DA.done.forEach((d,k)=>{if(DAJ[k].k==="cam"){const[x,y]=daPt(d.ang,d.ring);daSpire(c,x,y,1);xdThing(c,"cam",x,y-2,1.1,{t:T})}});
  /* the current target, with a dashed circle */if(!DA.ok){const[ta,tr]=L.t[DA.ji],[x,y]=daPt(ta,tr),grab=DA.run&&!r.why&&a>.6;
    if(J.k==="water"){if(!grab){xdGlow(c,x,y,26,"rgba(125,249,255,.6)");for(let q=0;q<7;q++){c.fillStyle="#e9ffff";c.beginPath();c.arc(x+Math.cos(T*1.5+q)*10,y+Math.sin(T*1.2+q*2)*8,1.8,0,7);c.fill()}}}
    else if(J.k==="rock"){daSpire(c,x,y+10,0);if(!grab)xdThing(c,"rock",x,y,1,{t:T})}
    else{daSpire(c,x,y,1)}
    if(!DA.run){c.setLineDash([5,4]);c.strokeStyle="#ff6b4a";c.lineWidth=2.6;c.beginPath();c.arc(x,y,19,0,7);c.stroke();c.setLineDash([])}}
  /* baby jellies (don't bump them) */L.o.forEach(([oa,or],k)=>{const[x,y]=daPt(oa,or);let gl=.6,dx=0;if(DA.run&&r.hit&&r.hit[0]===oa&&r.hit[1]===or&&a>.5){gl=1;dx=Math.sin(a*50)*3*(1-a)}xdJelly(c,x+dx,y+4,.42,{t:T+k,glow:gl,col:k%2?"#ff9ae0":"#9cc0ff",gc:k%2?"rgba(255,140,220,.4)":"rgba(140,180,255,.4)"})});
  /* the sub and its arm */xdSub(c,DAB.x+6,DAB.y+56,.86,{t:T,light:.3,crew:["bolt","pixel"],prop:1});
  let ang=DA.cur,len=34,open=.6,carry=null;const hold=J.k==="cam"&&!DA.ok;
  if(!DA.run){ang=DA.ok?DA.cur:DA.ang}else{const u=xdE(xdC(a/.22));ang=xdL(r.from,r.ang,u);const stopK=r.why==="bump"?r.hit[1]-.45:r.ring,full=DARR(stopK)-4;
    if(a>.22&&a<.55)len=xdL(34,full,xdE((a-.22)/.33));else if(a>=.55&&a<.68)len=full;else if(a>=.68)len=xdL(full,34,xdE(xdC((a-.68)/.27)));
    if(a>.55&&a<.68)open=r.why==="bump"?.8:.6-(a-.55)/.13*.6;if(a>=.68)open=r.why?.6:J.k==="cam"?.8:0;
    if(!r.why&&a>=.6&&J.k!=="cam")carry=J.k}
  /* arm (drawn from the roof of the sub) */const holdCam=hold&&!(DA.run&&!r.why&&a>.62);
  if(holdCam||carry){const ex=DAB.x+Math.cos(ang*Math.PI/180)*(len+16),ey=DAB.y-Math.sin(ang*Math.PI/180)*(len+16);if(holdCam)xdThing(c,"cam",ex,ey+6,.9,{t:T});else if(carry==="rock")xdThing(c,"rock",ex,ey,.9,{t:T});else{xdThing(c,"jar",ex,ey+2,1,{t:T})}}
  if(DA.run&&!r.why&&J.k==="cam"&&a>.62){const[x,y]=daPt(r.ang,r.ring);xdThing(c,"cam",x,y-2,1.1,{t:T})}
  xdArm(c,DAB.x,DAB.y,{ang,len,open},T);
  if(DA.run&&r.why==="bump"&&a>.52&&a<.9){const[x,y]=daPt(r.hit[0],r.hit[1]);xdPlate(c,x-30,y+26,60,20,"bump!",10.5,"#ffe8e0","#c1440e")}
  /* sample basket (bottom right) */xaRR(c,496,330,132,48,10,"rgba(255,253,245,.94)",2.2);xt("Sample basket",562,346,10.5,XINK,"center",1);
  [["jar","water"],["rock","rock"],["cam","camera"]].forEach(([k,n],q)=>{const got=DA.done.length>q;c.globalAlpha=got?1:.25;xdThing(c,k,524+q*38,366,.75,{t:T});c.globalAlpha=1;if(got){c.fillStyle="#22c3a6";c.beginPath();c.arc(536+q*38,356,5,0,7);c.fill()}});
  const msg=DA.run?(a<.22?"Turning...":a<.55?"Reaching out...":r.why==="bump"?"Oops!":r.why?"Closing the claw...":"Got it!"):DA.tip||`Bolt here! I'm working the claw arm today. 0° points right, 90° straight up and 180° left. Find the ${J.thing} on the dial, set the angle and the ring, then press Reach!`;
  xbubble(msg,10,8,620,xdBub(DA.run,DA.tip,DA.good));
  xchips([`Job ${DA.ji+1}: ${J.n}`,`Angle ${DA.ang}°`,`Ring ${DA.ring}`,`Samples: ${DA.done.length} of 3`,`Misses: ${DA.miss+DA.bump}`])}
XD.darm=()=>{drawDArm();xstars(LV[cur])};
XL.push(xdM({id:"deep-4",sn:4,k:"darm",n:"Collect the samples",
 say:()=>"Bolt here! Scientists back at Brainwave Bay want samples from the Glow Trench, and a camera left behind to keep watch. The Puffer's claw arm turns to an angle and stretches out. Don't bump the baby jellies!",
 hint:()=>{const[ta,tr]=DAL[DA.lay].t[DA.ji];return`The ${DAJ[DA.ji].thing} sits on the ${ta}° line: ${ta%30?`halfway between ${ta-15}° and ${ta+15}°`:`the line with the ${ta}° label`}. It's on ring ${tr}. Set the angle to ${ta}° and the reach to ring ${tr}.`},
 fact:"Angles measure <b>how much something turns</b>. A full turn is 360°, so half a turn, like this dial, is 180°, and a quarter turn is 90°. Real deep-sea robot arms are steered by pilots using angles just like these, and some have soft fingers so they don't hurt fragile animals.",
 bonusName:"no misses or bumps",
 init(){Object.assign(DA,{ji:0,lay:Math.floor(Math.random()*DAL.length),ang:90,ring:1,cur:90,run:false,a:0,res:null,tip:"",miss:0,bump:0,tries:0,done:[],ok:false,good:false})},
 ui:()=>`<p style="margin:0 0 6px;font-weight:800">Angle: <output id="o-daa" style="font-size:20px"></output></p><div class="row" style="margin-bottom:10px"><button class="btn" id="daR">− 15° (right)</button><button class="btn" id="daL">+ 15° (left)</button></div>
  <p style="margin:0 0 6px;font-weight:800">Reach</p><div class="row" style="margin-bottom:12px;flex-wrap:wrap">${[1,2,3,4].map(k=>`<button class="btn" id="daK${k}">Ring ${k}</button>`).join("")}</div>
  <div class="row"><button class="btn go" id="daGo">Reach!</button><button class="btn" id="hintB">Hint</button></div>`,
 bind(){const ch=()=>{DA.tip="";DA.res=null;snd("click");daUI();tick()};$("daL").onclick=()=>{if(DA.run||DA.ok||DA.ang>=180)return;DA.ang+=15;ch()};$("daR").onclick=()=>{if(DA.run||DA.ok||DA.ang<=0)return;DA.ang-=15;ch()};
   for(let k=1;k<=4;k++)$("daK"+k).onclick=()=>{if(DA.run||DA.ok)return;DA.ring=k;ch()};$("daGo").onclick=daRun;
   cv.onclick=e=>{if(LV[cur].k!=="darm"||DA.run||DA.ok)return;const[x,y]=xdTapAt(e),dx=x-DAB.x,dy=DAB.y-y,rr=Math.hypot(dx,dy);if(dy<-10||rr<34||rr>DARR(4)+20)return;let d=Math.round(Math.atan2(Math.max(0,dy),dx)*180/Math.PI/15)*15;DA.ang=Math.max(0,Math.min(180,d));DA.ring=Math.max(1,Math.min(4,Math.round((rr-12)/42)));ch()};
   cv.onmousemove=e=>{if(LV[cur].k!=="darm")return;const[x,y]=xdTapAt(e),rr=Math.hypot(x-DAB.x,DAB.y-y);cv.style.cursor=!DA.run&&!DA.ok&&y<DAB.y+10&&rr>34&&rr<DARR(4)+20?"pointer":""};daUI()},
 step(dt){if(DA.run){DA.a=Math.min(1,DA.a+dt/3.4);if(DA.a>=1)daEnd()}return true},
 checks:()=>DAJ.map((J,k)=>({t:J.n,ok:DA.done.length>k})),
 bonus:()=>({t:"Bonus star: all three jobs with no misses or bumps",ok:DA.ok&&DA.miss+DA.bump===0}),
 result:()=>({miss:DA.miss,bump:DA.bump,cam:DA.done[2]?DA.done[2].ang:90,ring:DA.done[2]?DA.done[2].ring:3}),
 report:r=>`The claw arm collected glowing water and a glowing rock, then set up the camera at ${r.cam}°, ring ${r.ring}. ${r.miss+r.bump?`It took ${r.miss+r.bump} extra tr${r.miss+r.bump>1?"ies":"y"}.`:"Every reach was spot on!"}`}));
xGo();
