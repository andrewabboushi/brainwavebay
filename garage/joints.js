/* The Garage: how parts are really joined together. Each joint is a cut-away close-up that the user works by hand.
   PICS[name].g  = the hand movement for each step: push {a,b} drags along a line, turn {deg,tool} goes round and round, wipe {spots} rubs
   PICS[name].draw(p,o) = the picture, p = how far each step has got (0 to 1), in a 200 x 200 space
   JOINTS[name]  = the words for each step: do (what to do) and why (how that joint works). No page code, so tests can read it. */
const Joints=(()=>{
const INK="#1f2a44",S=`stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`,S2=`stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const R=(x,y,w,h,f,r=3,s=S)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" rx="${r}" fill="${f}" ${s}/>`;
const T=(x,y,t,a="start",c=INK)=>t?`<text x="${x}" y="${y}" text-anchor="${a}" class="jt" fill="${c}">${t}</text>`:"";
const cl=v=>Math.max(0,Math.min(1,v)),mix=(a,b,k)=>a+(b-a)*k,G=(x,y,s,r=0)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})">${s}</g>`;
/* a green arrow for squeezing force; d = degrees, 0 points down */
const F=(x,y,d,k)=>k>.02?`<g transform="translate(${x} ${y}) rotate(${d}) scale(${(.55+.45*k).toFixed(2)})" opacity="${cl(k*1.4).toFixed(2)}"><path d="M-6-26h12v14h9L0 4-15-12h9z" fill="#3ccf8a" ${S2}/></g>`:"";
/* a six-sided head seen from the side: its edges travel as it turns */
const hex=(w,h,rot,f)=>R(-w/2,0,w,h,f,3)+[0,60,120,180,240,300].map(a=>{const v=(a+rot)%360*Math.PI/180;return Math.cos(v)>.05?`<path d="M${(Math.sin(v)*w/2).toFixed(1)} 2V${h-2}" stroke="${INK}" stroke-width="2" opacity=".75"/>`:""}).join("");
const thread=(w,y0,y1,rot)=>{let s="";const n=7,o=((rot%360)+360)%360/360*n;for(let y=y0-n+o;y<y1-1;y+=n)if(y>y0)s+=`<path d="M${-w/2} ${(y+3).toFixed(1)}L${w/2} ${y.toFixed(1)}"/>`;return`<g stroke="${INK}" stroke-width="1.6" opacity=".7">${s}</g>`};
const bolt=(len,rot,c="#f2c14e",th=46)=>R(-7,12,14,len,"#dfe5ef",2)+thread(14,12+len-th,12+len,rot)+hex(38,15,rot,c);
const nut=(rot,c="#f2c14e")=>hex(40,17,rot,c);
const screwDown=k=>cl(k/.78),grip=k=>cl((k-.78)/.22);/* most of the turning brings it down, the last bit squeezes */
const PICS={};
/* two layers held by a bolt (kind bolt) or by a nut on a stud (kind stud) */
PICS.stack={g:[{t:"push",a:[100,34],b:[100,96]},{t:"push",a:[100,16],b:[100,46]},{t:"turn",deg:900}],
 draw(p,o){const k=p[2],d=screwDown(k),q=grip(k),up=o.mv==="bot",mid=o.mid?10:0,m=mix(up?42:-62,0,p[0]);
  const top=96-mid,ty=up?top:top+m,by=up?122+m:122,gap=o.rub?q*3:0;
  let s="";const hole=(y,h)=>R(88,y,24,h,"#fbf3e2",1,'stroke="none"');
  const bot=()=>R(14,by,172,o.kind==="bolt"?46:30,o.bc||"#9fb2cf")+(o.kind==="bolt"?hole(by+1.5,43)+thread(26,by,by+46,0).replace("<g","<g transform=\"translate(100 0)\""):hole(by+1.5,27))+T(20,by+20,o.b,"start",o.bt||INK);
  const tp=()=>R(14,ty+gap,172,26-gap,o.tc||"#ffb35c")+hole(ty+gap+1.5,23-gap)+T(20,ty+gap+19,o.t);
  const stud=y=>G(100,y,R(-7,0,14,92,"#dfe5ef",2)+thread(14,2,50,0));
  if(o.kind==="stud"){const sy=(o.fix==="top"?ty:by)-(by-66);s+=bot();s+=(mid?R(22,122-mid+(up?0:m),156,mid-1,o.mc||"#7a8398",2)+T(178,122-mid+(up?0:m)-1,"","end"):"")+tp();s+=stud(by-62)+(up?R(76,by+25,48,10,"#7e8aa3",2):R(76,by+25,48,10,"#7e8aa3",2));
   const ny=mix(mix(6,by-70,p[1]),top-17+gap,d);if(p[0]>.96||p[1]>0)s+=G(100,ny,nut(k*900))}
  else{s+=bot()+(mid?R(22,122-mid+(p[0]<1?0:0),156,mid-1,o.mc||"#7a8398",2):"")+tp();const hy=mix(mix(-34,top-15-36,p[1]),top-15+gap,d);if(p[0]>.96||p[1]>0)s+=G(100,hy,bolt(58,k*900))}
  if(o.mid&&!o.rub)s+=T(180,122-mid/2-(up?0:0)-9<0?0:122-mid-32,"","end");
  s+=F(54,top-4,0,q)+F(146,top-4,0,q)+F(54,by+(o.kind==="bolt"?50:36),180,q)+F(146,by+(o.kind==="bolt"?50:36),180,q);return s}};
/* a ball joint: a pin shaped like an ice-cream cone in a hole of the same shape, a castle nut and a split pin */
PICS.taper={g:[{t:"push",a:[100,36],b:[100,82]},{t:"turn",deg:720},{t:"push",a:[176,163],b:[118,163]}],
 draw(p){const y=mix(-46,0,p[0]),q=grip(p[1]),ny=mix(184,150,screwDown(p[1]));
  let s=R(24,92,152,44,"#9fb2cf")+`<path d="M84 90.500L90 137.500H110L116 90.500Z" fill="#fbf3e2"/>`+T(30,120,"hub");
  s+=G(0,y,`<path d="M100 60H8" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M100 60H8" stroke="#ffb35c" stroke-width="13" stroke-linecap="round"/><path d="M85 88L91 138V176H109V138L115 88Z" fill="#dfe5ef" ${S}/>${G(100,0,thread(18,140,176,0))}<circle cx="100" cy="163" r="4" fill="${INK}"/><circle cx="100" cy="64" r="24" fill="#ffb35c" ${S}/><circle cx="100" cy="66" r="13" fill="#fff3c8" ${S2}/>`)+(y>-16?T(8,34+y,"steering rod"):"");
  if(p[0]>.96)s+=G(100,ny,`<path d="M-22 0H22V14H14V22H7V14H-7V22H-14V14H-22Z" fill="#f2c14e" ${S}/>${[0,60,120,180,240,300].map(a=>{const v=(a+p[1]*720)%360*Math.PI/180;return Math.cos(v)>.05?`<path d="M${(Math.sin(v)*22).toFixed(1)} 2V12" stroke="${INK}" stroke-width="2"/>`:""}).join("")}`);
  if(p[1]>.99){const x=mix(66,0,p[2]);s+=`<g transform="translate(${x} 0)"><path d="M128 158q12-6 12 5t-12 5M128 161H78M128 165H78" fill="none" stroke="${INK}" stroke-width="5"/><path d="M128 158q12-6 12 5t-12 5M128 161H78M128 165H78" fill="none" stroke="#e8685f" stroke-width="2.600"/>${p[2]>.99?`<path d="M78 161l-7-13M78 165l-7 13" stroke="${INK}" stroke-width="5"/><path d="M78 161l-7-13M78 165l-7 13" stroke="#e8685f" stroke-width="2.600"/>`:""}</g>`}
  return s+F(62,88,0,q)+F(140,88,0,q)}};
/* a clamp round a post or tube, seen from above */
PICS.pinch={g:[{t:"push",a:[34,34],b:[84,100]},{t:"push",a:[166,24],b:[166,62]},{t:"turn",deg:720}],
 draw(p,o){const d=screwDown(p[2]),q=grip(p[2]),e=Math.max(d*.55,q),g=mix(14,5,e),ri=mix(54,45,e),ro=ri+18,X=84,Y=100,mx=mix(-52,0,p[0]),my=mix(-66,0,p[0]),z=mix(1.12,1,p[0]);
  const xi=(X+Math.sqrt(ri*ri-g*g)).toFixed(1),h=g+24,xo=(X+Math.sqrt(ro*ro-h*h)).toFixed(1),rg=o.mv==="ring";
  const ring=`<g transform="translate(${rg?mx:0} ${rg?my:0})"><path d="M${xi} ${Y-g}A${ri} ${ri} 0 1 0 ${xi} ${Y+g}H186V${Y+h}H${xo}A${ro} ${ro} 0 1 1 ${xo} ${Y-h}H186V${Y-g}Z" fill="${o.rc||"#9fb2cf"}" ${S}/><path d="M158 ${Y-h+1}v22M172 ${Y-h+1}v22M158 ${Y+g+1}v22M172 ${Y+g+1}v22" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3"/></g>`;
  const tube=`<g transform="translate(${rg?X:X+mx} ${rg?Y:Y+my}) scale(${rg?1:z.toFixed(3)})"><circle r="44" fill="${o.tc||"#ffb35c"}" ${S}/>${o.t.length<2?`<text y="16" text-anchor="middle" style="font:900 46px Nunito,sans-serif" fill="${INK}">${o.t}</text>`:T(0,6,o.t,"middle")}</g>`;
  let s=rg?tube+ring:ring+tube;
  if(p[0]>.96){const y=mix(-66,0,p[1]),hy=Y-h-15+y,L=62;s+=G(165,hy,R(-6,14,12,L+8,"#dfe5ef",2)+thread(12,44,L+20,p[2]*720)+hex(30,15,p[2]*720,"#f2c14e"));if(p[1]>.96)s+=R(150,Y+h,30,12,"#c98f5a",2)}
  return s+T(108,192,o.r)+(rg?"":"")+F(84,34,0,q)+F(17,100,-90,q)+F(84,168,180,q)}};
/* crankshaft bearing: oil, cap, bolts */
PICS.cap={g:[{t:"wipe",spots:[[70,92],[80,78],[100,72],[120,78],[130,92]],tool:"oil"},{t:"push",a:[100,20],b:[100,52]},{t:"turn",deg:720}],
 draw(p,o,w){const y=mix(-50,0,p[1]),d=screwDown(p[2]),q=grip(p[2]);
  let s=`<path d="M16 104H62A38 38 0 0 0 138 104H184V184H16Z" fill="#9fb2cf" ${S}/><path d="M62 104A38 38 0 0 0 138 104" fill="none" stroke="#e08a45" stroke-width="6"/>`+T(24,180,o.b||"block");
  s+=`<circle cx="100" cy="104" r="33" fill="url(#gBrz)" ${S}/><circle cx="100" cy="104" r="5" fill="${INK}"/>`+T(100,162,o.c||"crankshaft","middle");
  s+=[[70,92],[80,78],[100,72],[120,78],[130,92]].map(([x,z],i)=>w&&w[i]||p[0]>=1?`<circle cx="${x}" cy="${z}" r="7" fill="#ffc22e" opacity=".85"/>`:`<circle cx="${x}" cy="${z}" r="7" fill="none" stroke="#a06d00" stroke-width="2" stroke-dasharray="3 3"/>`).join("");
  if(p[0]>=1){s+=G(0,y,`<path d="M22 101V62Q22 50 34 50H166Q178 50 178 62V101H138A38 38 0 0 0 62 101Z" fill="#ffb35c" ${S}/><path d="M62 101A38 38 0 0 1 138 101" fill="none" stroke="#e08a45" stroke-width="6"/>`+T(100,46+18,"cap","middle"));
   if(p[1]>.96)for(const x of[42,158])s+=G(x,mix(2,35,d),R(-6,12,12,92,"#dfe5ef",2)+thread(12,58,104,p[2]*720)+hex(30,14,p[2]*720,"#f2c14e"))}
  return s+F(74,46,0,q)+F(126,46,0,q)}};
/* piston rings squeezed in, then into the cylinder */
PICS.ring={g:[{t:"push",a:[160,34],b:[196,34],lab:"squeeze"},{t:"push",a:[100,52],b:[100,132]}],
 draw(p){const y=mix(0,82,p[1]),in1=p[1],out=in1>.55?3:mix(12,2,p[0]);
  let s=R(18,96,40,96,"#9fb2cf")+R(142,96,40,96,"#9fb2cf")+T(38,186,"wall","middle")+`<path d="M58 97h84v95H58z" fill="#eef2f8"/>`;
  s+=G(100,y,R(-7,44,14,60,"#dfe5ef",4)+R(-39,8,78,54,"url(#gMetalH)",6)+[16,27].map(v=>R(-39-out,v,78+out*2,6,"#e08a45",2,S2)).join("")+`<circle cy="48" r="7" fill="#8f9ab2" ${S2}/>`);
  const c=mix(16,3,p[0]),lev=mix(0,34,p[0]);if(p[1]<.6){const o=1-cl(p[1]/.6);s+=`<g opacity="${(.35+.65*o).toFixed(2)}">${R(50-c,10,10,40,"#4cc9f0",2)}${R(140+c,10,10,40,"#4cc9f0",2)}<path d="M${150+c} 30H${166+lev*.8}" ${S} fill="none" stroke-width="6"/></g>`+T(100,-2,"")}
  return s+F(44-c,30,-90,p[0]*(1-cl(p[1]*3)))+(p[1]>.95?F(66,122,90,1)+F(134,122,-90,1):"")}};
/* hose on a pipe with a screw clamp */
PICS.hose={g:[{t:"push",a:[34,100],b:[92,100]},{t:"push",a:[30,60],b:[112,60]},{t:"turn",deg:1080,tool:"driver"}],
 draw(p,o){const x=mix(-74,0,p[0]),q=cl(p[2]),cx=mix(26,112,p[1]),i=q*8,hc=o.hc||"#48526b";
  let s="";const pipe=`<path d="M66 87Q71 79 78 79T90 87H198V113H90Q84 121 78 121T66 113Z" fill="#dfe5ef" ${S}/>`+T(152,105,o.p||"pipe","middle");
  const f=p[1]>.02||p[2]>0?i:0;
  s+=`<path d="M${-60+x} 66H${cx-18}q5 0 6 ${f}H${cx+12}q1 ${-f} 6 ${-f}H${136+x}V84H${-60+x}ZM${-60+x} 134H${cx-18}q5 0 6 ${-f}H${cx+12}q1 ${f} 6 ${f}H${136+x}V116H${-60+x}Z" fill="${hc}" ${S}/>`.replaceAll(`H${cx-18}`,`H${Math.min(cx-18,130+x).toFixed(1)}`)+T(4+x+ (p[0]>.9?0:40),80,o.h||"hose","start","#fff");
  s+=pipe;if(p[0]>.96){s+=R(cx-10,60+f,20,8,"#f2c14e",2)+R(cx-10,132-f,20,8,"#f2c14e",2)+G(cx,44+f,R(-13,0,26,18,"#c6cede",3)+`<g transform="rotate(${p[2]*1080} 0 9)"><circle cy="9" r="7" fill="#fff" ${S2}/><path d="M-5 9h10" ${S2}/></g>`)}
  return s+F(cx+26,60,0,grip(q))+F(cx+26,140,180,grip(q))}};
/* toothed shaft (spline): line up the teeth, then slide it in */
const gear=(r0,r1,n,rot,f)=>`<path d="${Array.from({length:n*4},(_,i)=>{const a=(i+.5)/(n*4)*Math.PI*2+rot*Math.PI/180,r=i%4<2?r1:r0;return(i?"L":"M")+(r*Math.cos(a)).toFixed(1)+" "+(r*Math.sin(a)).toFixed(1)}).join("")}Z" fill="${f}" ${S}/>`;
PICS.spline={g:[{t:"turn",deg:130,tool:"none"},{t:"push",a:[30,152],b:[84,152]}],
 draw(p,o){const a=mix(22.5,0,p[0]),x=mix(-56,0,p[1]);
  return`<circle cx="100" cy="56" r="52" fill="#c98f5a" ${S}/>${G(100,56,gear(24,33,8,0,"#fbf3e2")+gear(21,30,8,a+(p[1]?0:0),p[0]>.98?"#8be0b4":"#b7a4ff"))}`+T(o.c?196:150,o.c?117:20,o.c||"clutch",o.c?"end":"start")+T(8,20,"face on")
  +R(92,122,18,64,"#c98f5a")+R(92,140,18,28,"#fbf3e2",0,'stroke="none"')+`<g transform="translate(${x} 0)">${R(-60,134,126,40,"#b7a4ff")}${R(66,140,58,28,"#dfe5ef",2)}<path d="M68 147h54M68 154h54M68 161h54" ${S2}/></g>`+T(194,192,"from the side","end")}};
/* a shaft that clicks in with a springy ring */
PICS.snap={g:[{t:"push",a:[168,100],b:[122,100]},{t:"push",a:[122,100],b:[160,100],tug:1}],
 draw(p){const tug=p[1]>0&&p[1]<1?Math.sin(p[1]*Math.PI)*5:0,x=mix(66,0,p[0])+tug,k=p[0],rr=k<.12?mix(9,1,k/.12):k<.96?1:9;
  let s=`<path d="M10 40H112V78H58V66H40V78H26V122H40V134H58V122H112V160H10Z" fill="#b7a4ff" ${S}/><path d="M112 78H58V66H40V78H26V122H40V134H58V122H112Z" fill="#fbf3e2" ${S2}/>`+T(18,58,"gearbox");
  s+=G(x,0,R(30,81,96,38,"#dfe5ef",4)+R(120,70,90,60,"#ffb35c",8)+T(134,105,"shaft")+R(44,81-rr,10,38+rr*2,"#e8685f",3,S2)+`<path d="M62 90h48M62 100h48M62 110h48" stroke="${INK}" stroke-width="1.6" opacity=".5"/>`);
  return s+T(49,180,"snap ring","middle")+`<path d="M49 166V${k>.96?140:146}" ${S2}/>`+(p[1]>.2?F(178,154,-90,cl(p[1]*2)):"")}};
/* rubber O-rings and a clip */
PICS.oring={g:[{t:"wipe",spots:[[78,62],[122,62],[78,74],[122,74]],tool:"oil"},{t:"push",a:[100,30],b:[100,84]},{t:"push",a:[176,60],b:[130,60]}],
 draw(p,o,w){const y=mix(0,56,p[1]),i=p[1]>.25?0:6;
  let s=`<path d="M20 100H78V160H88V190H20Z" fill="#a9e2f7" ${S}/><path d="M180 100H122V160H112V190H180Z" fill="#a9e2f7" ${S}/>`+T(28,184,o.b||"air pipe");
  s+=G(0,y,R(84,-26,32,74,"#ff8a2b",4)+R(80,42,40,44,"#dfe5ef",3)+[62,74].map((v,j)=>R(80-i,v-4,40+i*2,8,w&&w[j*2]&&w[j*2+1]||p[0]>=1?"#ffc22e":"#5a657f",4,S2)).join("")+`<path d="M94 86h12l-3 14h-6z" fill="#8f9ab2" ${S2}/>`)+T(124,18+y,"injector");
  if(p[1]>.96){const x=mix(66,0,p[2]);s+=`<g transform="translate(${x} 0)"><path d="M138 88H74V96H138M138 80v24" fill="none" stroke="${INK}" stroke-width="9"/><path d="M138 88H74V96H138M138 80v24" fill="none" stroke="#e8685f" stroke-width="4"/></g>`}
  if(p[2]>.96)s+=`<g fill="#ff8a2b" opacity=".8">${[[100,170],[92,178],[108,179],[100,188]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3"/>`).join("")}</g>`;
  return s+(p[1]>.96?F(62,128,-90,1)+F(138,128,90,1):"")}};
/* spark plug: by hand, then the washer is squashed */
PICS.plug={g:[{t:"turn",deg:1080,tool:"hand"},{t:"turn",deg:220}],
 draw(p){const y=mix(-46,-4,p[0])+p[1]*4,h=mix(9,5,p[1]);
  let s=`<path d="M12 112H84V178H12ZM188 112H116V178H188Z" fill="#9fb2cf" ${S}/>`+G(100,0,thread(34,114,178,0))+T(20,150,"head");
  s+=G(100,y,R(-15,118,30,46,"#dfe5ef",2)+thread(30,120,164,p[0]*1080)+`<path d="M0 164v10M-12 164v18h14" fill="none" ${S}/>`+R(-13,40,26,52,"#fff",5)+`<path d="M-13 54h26M-13 64h26" stroke="#c9d1df" stroke-width="2.500"/>`+R(-6,28,12,14,"#ffc22e",3)+G(0,92,hex(46,16,p[0]*1080+p[1]*220,"#c6cede")));
  s+=R(76,112+(y+4)-h+(p[1]?0:0)-p[1]*4,48,h,"#ff8a2b",3,S2)+T(130,106+(y+4)*(1-p[0]),"washer");
  return s+F(62,106,0,p[1])+F(150,98,0,p[1]*0)+F(84,186,180,0)+(p[1]>.95?`<path d="M96 186l8 6" stroke="#ffc22e" stroke-width="4" stroke-linecap="round"/>`:"")}};
/* belt over two pulleys */
PICS.belt={g:[{t:"push",a:[150,176],b:[110,110]}],
 draw(p){const x=mix(40,0,p[0]),y=mix(58,0,p[0]),ok=p[0]>.98;const c=(a,b,r,f,t)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${f}" ${S}/><circle cx="${a}" cy="${b}" r="${r*.7}" fill="none" ${S2}/><circle cx="${a}" cy="${b}" r="5" fill="${INK}"/>`;
  return c(60,122,36,"#9fb2cf")+c(148,56,24,"#8be0b4")+T(60,190,"engine","middle")+T(146,15,"alternator","middle")+`<g transform="translate(${x} ${y})"><path d="M38 91L133 34A27 27 0 0 1 168 75L88 151A39 39 0 1 1 38 91Z" fill="none" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><path d="M38 91L133 34A27 27 0 0 1 168 75L88 151A39 39 0 1 1 38 91Z" fill="none" stroke="${ok?"#ffc22e":"#6b7690"}" stroke-width="5" stroke-dasharray="6 5"/></g>`}};
/* brakes: caliper over the disc, bolt, then the pedal */
PICS.pads={g:[{t:"push",a:[100,18],b:[100,56]},{t:"turn",deg:720},{t:"push",a:[24,150],b:[40,182],lab:"pedal"}],
 draw(p,o){const y=mix(-60,0,p[0]),q=p[2],g=mix(8,0,q);
  let s=R(92,66,16,130,"url(#gMetalH)",2)+T(112,192,"disc");
  s+=G(0,y,`<path d="M40 34H160V112H138V62H62V112H40Z" fill="#e8685f" ${S}/>`+R(62+(8-g),66,12,46,"#59657e",2)+R(74+(8-g),68,10,42,"#c98f5a",1)+R(126-(8-g),66,12,46,"#59657e",2)+R(116-(8-g),68,10,42,"#c98f5a",1)+T(100,54,"caliper","middle","#fff"))+T(144,132+y,"pad");
  if(p[0]>.96)s+=G(148,mix(-22,18,screwDown(p[1])),R(-6,12,12,52,"#dfe5ef",2)+thread(12,34,64,p[1]*720)+hex(30,14,p[1]*720,"#f2c14e"));
  if(p[1]>.99)s+=`<path d="M8 118L${mix(24,38,q)} ${mix(152,180,q)}" ${S} fill="none" stroke-width="8"/>`+G(mix(24,38,q),mix(154,182,q),R(-15,-5,30,11,"#48526b",4),20)+`<path d="M22 128H48V112" fill="none" stroke="#1fb3ad" stroke-width="5"/>`;
  return s+F(70,90,-90,q)+F(130,90,90,q)}};
/* a stone wedged between a pad and the disc */
PICS.stone={g:[{t:"push",a:[78,96],b:[30,172]}],
 draw(p){const k=p[0],x=mix(78,30,k),y=mix(96,172,k);return PICS.pads.draw([1,0,0],{}).replace(/<g transform="translate\(148[\s\S]*$/,"")+`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(k*200).toFixed(0)})"><path d="M-9 5L-7-7L3-11L11-3L8 8L-2 11Z" fill="#b79a78" ${S}/></g>`+(k>.97?T(44,190,"stone"):"")}};
/* strap round the fuel tank */
PICS.strap={g:[{t:"push",a:[100,176],b:[100,136]},{t:"turn",deg:900}],
 draw(p,o){const y=mix(44,mix(7,0,p[1]),p[0]),q=grip(p[1]);
  return R(8,20,184,20,"#9fb2cf")+T(100,35,o.b||"car floor","middle")+R(44,46,112,76,"url(#gMetal)",16)+T(100,90,"tank","middle")+G(0,y,`<path d="M22 44V108Q22 130 46 130H154Q178 130 178 108V44" fill="none" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M22 44V108Q22 130 46 130H154Q178 130 178 108V44" fill="none" stroke="#ffb35c" stroke-width="8" stroke-linejoin="round"/>`)
  +(p[0]>.96?[22,178].map(x=>G(x,mix(74,52,screwDown(p[1])),`<g transform="scale(1 -1)">${R(-5,0,10,44,"#dfe5ef",2)}</g>`+hex(26,12,p[1]*900,"#f2c14e"))).join(""):"")+F(74,142,180,q)+F(126,142,180,q)}};
/* door hinge */
PICS.hinge={g:[{t:"push",a:[170,110],b:[124,110]},{t:"push",a:[92,14],b:[92,52]}],
 draw(p){const x=mix(56,0,p[0]),y=mix(-64,0,p[1]);return R(6,30,52,150,"#9fb2cf")+T(12,50,"body")+[62,134].map(v=>R(54,v,52,22,"#c6cede",4)).join("")+G(x,0,R(126,24,90,160,"#ffb35c",8)+T(134,46,"door")+R(78,92,54,34,"#dfe5ef",4))+[62,134].map(v=>`<path d="M85 ${v}v22M99 ${v}v22" ${S2} stroke-dasharray="3 3"/>`).join("")+(p[0]>.96?G(92,y,R(-7,40,14,128,"#e8685f",4)+R(-13,32,26,10,"#e8685f",4)):"")}};
/* door latch */
PICS.latch={g:[{t:"push",a:[166,60],b:[110,60]}],
 draw(p){const k=cl((p[0]-.5)/.5),x=mix(72,0,p[0]),done=k>.98;return R(6,20,56,164,"#9fb2cf")+T(12,42,"body")
  +`<path d="M62 100H94" stroke="${INK}" stroke-width="15"/><path d="M60 100H94" stroke="#f2c14e" stroke-width="8"/>`
  +G(x,0,R(78,20,140,164,"#ffb35c",8).replace("<rect",'<rect opacity=".5"')+T(136,42,"door"))+`<circle cx="98" cy="100" r="10" fill="#f2c14e" ${S}/>`
  +G(x+112,132,`<g transform="rotate(${mix(-52,-20,k).toFixed(1)})"><path d="M-12-50L-12-22A12 12 0 0 0 12-22L12-50A51 51 0 0 1 38 32A50 50 0 0 1-38 32A51 51 0 0 1-12-50Z" fill="#b7a4ff" ${S}/></g><circle r="7" fill="${INK}"/>`)
  +G(x+176,150,`<path d="M4 6L${done?"-20-22L-8-26":"-8-26L6-22"}L12 2Z" fill="#e8685f" ${S}/><circle cx="6" cy="4" r="5" fill="${INK}"/>`)+(done?T(132,66,"locked"):"")}};
/* bulb: push and twist */
PICS.bulb={g:[{t:"push",a:[100,40],b:[100,76]},{t:"turn",deg:90,tool:"hand"}],
 draw(p){const y=mix(-50,0,p[0]),on=p[1]>.98;return(on?`<circle cx="100" cy="66" r="64" fill="#ffe27a" opacity=".5"/>`:"")+R(48,116,104,70,"#9fb2cf")+R(76,117,48,52,"#fbf3e2",1)+`<path d="M76 146H88V158H76M124 146H112V158H124" fill="none" ${S2}/>`+T(54,182,"lamp socket")+G(100,y,R(-20,96,40,54,"#c6cede",3)+`<circle cy="62" r="38" fill="${on?"#fff6b0":"#eef6ff"}" ${S}/><path d="M-10 94V70l6-10 4 8 4-8 6 10V94" fill="none" stroke="${on?"#ff8a2b":"#8f9ab2"}" stroke-width="3"/>${R(mix(-28,-24,p[1]),mix(138,150,p[1])-6,9,7,"#e8685f",2,S2)}${R(mix(19,15,p[1]),mix(138,150,p[1])-6,9,7,"#e8685f",2,S2)}`)}};
/* rub something clean, or rub grease on */
const SP={term:[[70,70],[92,56],[116,62],[132,82],[84,90],[108,92]],pins:[[56,78],[84,78],[112,78],[56,134],[84,134],[112,134]],crumb:[[78,96],[100,88],[122,98],[92,112],[112,114]]};
PICS.wipe={g:[{t:"wipe"}],spots:SP,
 draw(p,o,w){const sp=SP[o.k],on=i=>w&&w[i]||p[0]>=1;
  if(o.k==="term")return R(16,122,168,70,"#3a4560",8)+R(16,122,168,18,"#ffc22e",6)+R(64,58,74,66,"url(#gMetalH)",8)+sp.map(([x,y],i)=>on(i)?(p[0]>=1&&i%3===0?`<path d="M${x} ${y-7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>`:""):`<g fill="#7fd0b0" ${S2}><circle cx="${x}" cy="${y}" r="13"/><circle cx="${x+9}" cy="${y+6}" r="7"/><circle cx="${x-9}" cy="${y+5}" r="6"/></g>`).join("");
  if(o.k==="pins")return[78,134].map(y=>R(24,y-13,118,26,"url(#gMetal)",6)+R(142,y-22,30,44,"#e8685f",6)).join("")+sp.map(([x,y],i)=>on(i)?`<path d="M${x-14} ${y}q7-9 14 0t14 0" fill="none" stroke="#ffc22e" stroke-width="9" stroke-linecap="round"/>`:`<path d="M${x-10} ${y-6}l7 8 6-7 7 9" fill="none" stroke="#9a5a2a" stroke-width="5" stroke-linecap="round"/>`).join("");
  return R(40,40,120,140,"#48526b",16)+R(62,66,76,70,"#2b3550",8)+R(76,146,48,22,"#e8483f",6)+sp.map(([x,y],i)=>on(i)?"":`<path d="M${x-10} ${y+4}l3-12 12-3 7 9-5 10-11 2z" fill="#d9a561" ${S2}/><circle cx="${x+1}" cy="${y}" r="2.500" fill="#7a4a24"/>`).join("")}};

/* ---- the words ---- */
const TIGHT="Now turn the wrench around and around.",J={};
const st=(pic,o,...w)=>({pic,o,steps:w.map(([a,b])=>({do:a,why:b}))});
J.strutTop=st("stack",{kind:"stud",mv:"bot",t:"car body",b:"spring",tc:"#9fb2cf",bc:"#ffb35c"},["Push the spring up so its bolt pokes through the body.","The hole keeps the spring from sliding sideways."],["Drop the nut onto the bolt.","The nut has a spiral groove inside. It matches the spiral on the bolt."],[TIGHT,"Each turn pulls the nut down. Now the body and the spring are squeezed together so hard that they can't slip."]);
J.strutLow=st("pinch",{t:"spring",r:"wheel hub",hollow:0},["Slide the spring's tube into the clamp on the wheel hub.","The clamp is a ring with a gap in it, so it can open and close."],["Push the bolt through both ears of the clamp.","It goes through one ear and screws into the other."],[TIGHT,"The bolt pulls the two ears together. The ring gets smaller and hugs the tube tight."]);
J.steer=st("taper",{},["Push the steering rod's pin down into the hub.","The pin gets thinner, like an ice-cream cone. The hole is the same shape, so it wedges in with no wobble."],["Now turn the wrench to pull the pin tight.","The nut drags the cone deeper into its hole. The ball on top can still swivel, so the wheels can turn."],["Slide the split pin through the hole.","Its ends bend apart so it can't fall out. Now the nut can never shake loose."]);
J.caliper=st("pads",{},["Lower the caliper over the edge of the disc.","The disc runs between two pads, with a tiny gap on each side."],["Turn the wrench to bolt the caliper on.","The caliper is bolted to the car. The disc spins with the wheel, but the caliper stays still."],["Press the pedal down.","Fluid pushes the pads in from both sides. They squeeze the disc like fingers stopping a spinning plate."]);
J.wheelOn=st("stack",{kind:"stud",mv:"top",t:"wheel",b:"wheel hub"},["Slide the wheel onto the hub.","Five bolts stick out of the hub. They go through five holes in the wheel."],["Put the first nut on by hand.","When you start by hand, you can feel the spiral grooves line up."],["Now turn the wrench.","The nut presses the wheel flat against the hub. That squeeze is what holds the wheel on."]);
J.stand=st("stack",{kind:"bolt",mv:"top",t:"engine",b:"stand",tc:"#c9d1df"},["Line the engine up with the stand.","The holes have to match before a bolt can go in."],["Drop the bolt into the hole.","The bolt slides through the engine, then meets a spiral groove cut into the stand."],[TIGHT,"The bolt stretches a tiny bit, like a very stiff rubber band. It keeps pulling the two pieces together."]);
J.crank=st("cap",{},["Rub oil all over the shiny part of the crankshaft.","The oil makes a slippery layer thinner than a hair, so metal never rubs on metal."],["Push the cap down over the crankshaft.","The cap makes a round tunnel. The crankshaft can spin in it, but it can't jump out."],["Turn the wrench to tighten both bolts.","Every bang pushes hard on the crankshaft. These bolts hold it down while it spins about 40 times a second at highway speed."]);
J.rings=st("ring",{},["Squeeze the rings with the clamp.","The piston rings are springy. They are a little wider than the cylinder, so they have to be squeezed to get in."],["Push the piston down into the cylinder.","Snap! The rings spring out and press on the walls. That keeps the hot gas above the piston."]);
J.rod=st("cap",{b:"piston rod",c:"crankshaft"},["Rub oil onto the crankshaft.","Slippery again, because the rod has to swing around it."],["Close the cap around the crankshaft.","The rod and its cap make a hug with two halves."],["Turn the wrench to tighten both bolts.","Now the piston and the crankshaft move together. Up and down becomes round and round."]);
J.head=st("stack",{kind:"bolt",mv:"top",t:"head",b:"block",mid:1,mc:"#4cc9f0",tc:"#9fd3c4"},["Lower the head onto the thin blue gasket.","The gasket is a soft, flat sheet. It fills tiny scratches so that no gas can sneak out."],["Drop in a long bolt.","It goes through the head and deep into the block."],["Turn the wrench.","The gasket is squashed flat and seals tight. Mechanics start with the middle bolts and work outward, so the head sits flat."]);
J.plug=st("plug",{},["Screw the spark plug in by hand. Go around and around.","By hand first! If it went in crooked, a wrench would ruin the grooves."],["Now give it a small turn with the wrench.","The orange washer squashes flat. It makes a seal, so the bang can't leak out."]);
J.hoseAir=st("hose",{h:"hose",p:"pipe"},["Push the rubber hose over the end of the pipe.","The pipe has a bump at the end. The stretchy hose slips over it."],["Slide the metal band along, past the bump.","If the hose tries to slide off, the band will bump into the bump."],["Turn the screw around and around.","The screw pulls the band tighter, like a belt. It squeezes the hose onto the pipe so no dusty air can sneak in."]);
J.hoseCool=st("hose",{h:"hose",p:"radiator",hc:"#c8504a"},["Push the hose onto the radiator's pipe.","The bump on the pipe helps to hold the hose."],["Slide the band past the bump.","Now the band sits where it can grip best."],["Turn the screw around and around.","The band squeezes the hose all the way around. Hot coolant pushes hard, but it can't get out."]);
J.hoseTight=Object.assign({from:2},J.hoseCool);
J.inject=st("oring",{},["Rub a little oil on the rubber rings.","Dry rubber can tear. Oil helps it slide."],["Push the injector into its hole.","The rubber rings get squashed against the walls, so no fuel can leak."],["Slide the clip in.","The clip stops the injector from popping back out."]);
J.exhaust=st("stack",{kind:"stud",mv:"bot",t:"engine",b:"exhaust",mid:1,mc:"#8a93a8",tc:"#c9d1df",bc:"#d08a5c"},["Push the pipe up against the engine.","A metal gasket sits in the middle. It can take the heat that would burn rubber."],["Drop the nut onto the bolt.","Exhaust bolts get very hot and rusty, so mechanics often use new nuts."],[TIGHT,"The gasket is squashed flat. A leak here would be loud and smelly."]);
J.mount=st("stack",{kind:"bolt",mv:"top",t:"engine",b:"rubber",tc:"#c9d1df",bc:"#5b6680",bt:"#fff"},["Rest the engine on its rubber mount.","An engine shakes. The thick rubber soaks up the shaking so you don't feel it."],["Drop the bolt into the hole.","The bolt goes through the engine's arm and into metal inside the rubber."],[TIGHT,"Now the engine is held firmly, but it can still wiggle a little on the rubber."]);
J.tank=st("strap",{},["Lift the strap up around the tank.","Two metal straps cradle the tank, like a hammock."],["Turn the wrench to tighten the strap.","The strap hugs the tank against the floor. No bolt ever goes through the tank, so there is no hole to leak."]);
J.clutch=st("stack",{kind:"bolt",mv:"top",t:"clutch",b:"flywheel",tc:"#c98f5a"},["Set the clutch on the flywheel.","The flywheel is the heavy wheel on the end of the engine."],["Drop a bolt into the hole.","Bolts go all the way around the edge."],[TIGHT,"The bolts hold the clutch cover to the flywheel, so the cover always spins with the engine."]);
J.gearbox=st("spline",{},["Twist the shaft until its teeth line up with the gaps.","The shaft has long teeth. They only fit when they line up with the gaps in the clutch."],["Slide the shaft into the clutch.","The teeth push on each other, so when the clutch spins, the shaft has to spin too. No bolt needed!"]);
J.shaft=st("snap",{},["Push the shaft into the gearbox until it clicks.","Click! A springy ring was squeezed small. Then it popped open in a groove."],["Give the shaft a tug to test it.","It holds! The ring is now wider than the hole, so the shaft can't slide out."]);
J.batRed=st("pinch",{mv:"ring",t:"+",r:"red clamp",tc:"#c6cede",rc:"#f0837c"},["Drop the red clamp over the plus post.","The clamp is a ring with a gap, so it fits over the post."],["Push the bolt through.","The bolt joins the two ears of the clamp."],[TIGHT,"The ring closes and grips the post. A tight fit lets lots of electricity through."]);
J.batBlack=st("pinch",{mv:"ring",t:"−",r:"black clamp",tc:"#c6cede",rc:"#8a93a8"},["Now drop the black clamp over the minus post.","The black cable goes to the metal body of the car."],["Push the bolt through.","Just like the red one."],[TIGHT,"Now there is a full loop, so electricity can flow. The car has power!"]);
J.starter=st("stack",{kind:"bolt",mv:"top",t:"starter",b:"gearbox",tc:"#e08a45",bc:"#b7a4ff"},["Slide the starter into its hole.","Its small gear now sits right beside the big flywheel."],["Drop a bolt into the hole.","Two bolts hold the starter in place."],[TIGHT,"It has to be very tight. When the starter turns the engine, it tries to twist itself out."]);
J.belt=st("belt",{},["Loop the belt over both wheels.","The belt has grooves that fit the wheels. When the engine's wheel turns, the belt drags the other one around."]);
J.hinge=st("hinge",{},["Bring the door up to the body.","The door has a metal loop that fits between two loops on the body."],["Drop the hinge pin through the loops.","The pin goes through all three loops. The door can swing, but it can't come off."]);
J.latch=st("latch",{},["Push the door shut.","Clunk! A hook in the door turned and grabbed the metal loop. A little catch keeps the hook from turning back."]);
/* repairs and checks */
J.scrub=st("wipe",{k:"term",tool:"brush"},["Scrub off the crust. Rub back and forth over the post.","Crust blocks electricity. Clean, shiny metal lets it through."]);
J.fan=st("stack",{kind:"bolt",mv:"top",t:"fan motor",b:"radiator",tc:"#4cc9f0"},["Set the new fan motor in place.","Its legs line up with the frame around the radiator."],["Drop a bolt into the hole.","One of three bolts that hold the fan."],[TIGHT,"Nice and firm. A loose fan would rattle and could hit the radiator."]);
J.thermo=st("stack",{kind:"bolt",mv:"top",t:"cover",b:"engine",mid:1,mc:"#e8685f",tc:"#c9d1df"},["Lower the cover over the new thermostat.","The thermostat sits under this cover. A rubber seal goes around it."],["Drop a bolt into the hole.","Two bolts hold the cover down."],[TIGHT,"The rubber seal is squashed flat, so no coolant can leak."]);
J.grease=st("wipe",{k:"pins",tool:"grease"},["Rub grease over the two rusty pins.","The brake slides on these pins. Now it can slide back and let go."]);
J.stone=st("stone",{},["Pull the stone out with the pliers.","Out it comes! A stone can sneak in from a gravel road and scrape every time the wheel turns."]);
J.nut=Object.assign({from:2},st("stack",{kind:"stud",mv:"top",t:"wheel",b:"wheel hub"},["",""],["",""],["Turn the wrench until the nut is tight.","The nut sits flat again and presses the wheel onto the hub."]));
J.rodNut=Object.assign({from:1},J.steer);
J.bulb=st("bulb",{},["Push the new bulb into the socket.","Two little pins slide down two slots."],["Give the bulb a twist.","The pins turn into a corner of the slot, so the bulb can't shake out."]);
J.crumb=st("wipe",{k:"crumb",tool:"brush"},["Brush the crumbs out of the buckle.","Now the metal tongue can reach the catch inside."]);
J.rings.lead=1;J.crank.lead=-1;J.inject.lead=1;J.rod.lead=-1;
const gestures=(j,i)=>{const g=PICS[j.pic].g[i];return j.pic==="wipe"?{t:"wipe",spots:SP[j.o.k],tool:j.o.tool}:g};
return{PICS,J,gestures,INK,SP,kit:{S,S2,R,T,G,F,cl,mix,hex,thread,gear,grip,screwDown,st,TIGHT}}})();
if(typeof module!=="undefined"){module.exports=Joints;require("./ev_joints.js");require("./hy_joints.js");require("./mc_joints.js");require("./rg_joints.js");require("./tr_joints.js")}
