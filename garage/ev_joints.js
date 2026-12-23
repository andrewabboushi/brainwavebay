/* The electric car's joints: orange plugs, copper bars, coils, bearings, gears and seals. Same shape as joints.js. */
(JT=>{
const {PICS,J,INK}=JT,{S,S2,R,T,G,F,cl,mix,hex,thread,gear,grip,screwDown,st,TIGHT}=JT.kit;
const wires=(d,c,w)=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+7}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
/* a plug pushed into a socket. lever: swings over a peg and locks. Without a lever, a springy tab clicks */
PICS.connect={g:[{t:"push",a:[-17,100],b:[55,100]},{t:"push",a:[53,22],b:[122,58]}],
 draw(p,o){const x=mix(-72,0,p[0]),q=p[1]||0,in1=p[0]>.96,c=o.c||"#ff8a2b",cl2=o.c2||"#ffb35c";
  let s=`<path d="M104 46H196V154H104V130H178V70H104Z" fill="${o.sc||"#b7a4ff"}" ${S}/><path d="M104 70H178V130H104Z" fill="#fbf3e2" stroke="none"/><path d="M104 70H178V130H104" fill="none" ${S2}/>`+[86,114].map(y=>R(122,y-5,58,10,"#e0a04a",2,S2)).join("")+T(150,176,o.b||"socket","middle");
  s+=G(x,0,wires("M-90 100H16",c,24)+R(80,75,88,50,cl2,5)+[86,114].map(y=>R(118,y-7,51,14,"#3a4560",2,'stroke="none"')).join("")+R(12,60,84,80,cl2,9)+`<path d="M26 74v52M38 74v52" ${S2}/>`+(o.lever?"":`<path d="M66 60V48H112l8 ${in1?10:4}" fill="none" ${S} stroke-width="6"/>`));
  if(p[0]>.02)s+=[86,114].map(y=>{const l=Math.max(0,168+x-122);return l>0?R(122,y-5,Math.min(l,48),10,"#e0a04a",2,'stroke="none"'):""}).join("");
  if(o.lever)s+=(in1||p[0]<1?"":"")+`<circle cx="122" cy="58" r="8" fill="#fff" ${S}/>`+G(56+x,100,`<g transform="rotate(${mix(-60,0,q).toFixed(1)})"><path d="M0 0L66-42" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M0 0L66-42" stroke="#ffc93c" stroke-width="9" stroke-linecap="round"/></g><circle r="8" fill="#c6cede" ${S}/>`);
  return s+T(-52,x>-20?60:60,"")+(o.lever?(q>.97?T(150,34,"locked","middle"):""):in1?T(150,34,"click!","middle"):"")}};
/* winding copper wire round a steel tooth, then switching it on */
PICS.coil={g:[{t:"turn",deg:1080,tool:"none"},{t:"push",a:[172,122],b:[172,168]}],
 draw(p){const n=p[0]*8,on=p[1]>.9;let s="";
  if(on)s+=[34,56].map(r=>`<path d="M${92-r*.4} 34Q${40-r} 100 ${92-r*.4} 164M${92+r*.4} 34Q${144+r} 100 ${92+r*.4} 164" fill="none" stroke="#7a5cf0" stroke-width="4" stroke-dasharray="9 7" opacity=".7"/>`).join("");
  s+=`<path d="M70 20H114V34H108V160H136V184H48V160H76V34H70Z" fill="#9fb2cf" ${S}/>`;
  for(let i=0;i<Math.ceil(n);i++){const k=Math.min(1,n-i),y=148-i*14.5;s+=`<path d="M58 ${y}L${(58+68*k).toFixed(1)} ${(y-4*k).toFixed(1)}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M58 ${y}L${(58+68*k).toFixed(1)} ${(y-4*k).toFixed(1)}" stroke="#e08a45" stroke-width="7" stroke-linecap="round"/>`}
  if(p[0]<1){const i=Math.floor(n),y=148-i*14.5;s+=`<path d="M126 ${y-4}Q168 ${y-20} 178 40" fill="none" stroke="${INK}" stroke-width="7"/><path d="M126 ${y-4}Q168 ${y-20} 178 40" fill="none" stroke="#e08a45" stroke-width="3"/>`+R(160,12,36,36,"#e08a45",8)}
  else{s+=wires("M126 42H160V96M128 146H146V180H160","#e08a45",3)+R(154,96,38,90,on?"#8be0b4":"#fff",8)+R(162,mix(106,152,p[1]),22,24,"#48526b",5)+T(144,30,on?"on":"off");
   const nx=(a,b)=>on?a:b;s+=[[nx(26,8),nx(30,186),nx(60,0)],[nx(38,14),nx(12,174),nx(35,0)]].map(([x,y,r])=>G(x,y,`<path d="M0 0H34" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M0 0H34" stroke="#dfe5ef" stroke-width="3" stroke-linecap="round"/><path d="M0-6V6" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,r)).join("")+(on?"":T(8,164,"nails"))}
  return s+T(92,198,"steel","middle")}};
/* ball bearing on a shaft, then into its pocket, then spin */
PICS.bearing={g:[{t:"push",a:[100,24],b:[100,72]},{t:"push",a:[100,30],b:[100,86]},{t:"turn",deg:900,tool:"none"}],
 draw(p,o={}){const by=mix(-52,0,p[0]),sy=mix(-56,0,p[1]),rot=p[2]*900,ball=(x,k)=>`<circle cx="${x}" cy="0" r="9.500" fill="#fff" ${S2}/><path d="M-9 0H9" transform="translate(${x} 0) rotate(${(rot*1.7*k).toFixed(0)})" stroke="${INK}" stroke-width="2"/>`;
  let s=`<path d="M14 112H54V152H78V190H14ZM186 112H146V152H122V190H186Z" fill="#9fb2cf" ${S}/>`+T(20,182,o.b||"housing");
  s+=G(0,sy,R(84,24,32,150,"url(#gMetalH)",3)+R(76,146,48,8,"#c6cede",2)+`<path d="M${(88+24*(.5+.5*Math.sin(rot*Math.PI/180))).toFixed(1)} 30V140" stroke="${INK}" stroke-width="2.500" opacity="${Math.cos(rot*Math.PI/180)>0?.6:.1}"/>`+G(100,132+by,R(-44,-14,28,28,"#ffb35c",3)+R(16,-14,28,28,"#ffb35c",3)+R(-38,-14,16,28,"#fff3c8",1,'stroke="none"')+R(22,-14,16,28,"#fff3c8",1,'stroke="none"')+ball(-30,1)+ball(30,-1)));
  return s+(p[0]<1?T(150,84+by*.5,"bearing"):"")+(p[1]>.96?F(38,132,-90,.7)+F(162,132,90,.7):"")}};
/* small gear meets big gear */
PICS.mesh={g:[{t:"push",a:[24,34],b:[44,104]},{t:"turn",deg:1080,tool:"none"}],
 draw(p){const a=p[1]*1080,x=mix(24,44,p[0]),y=mix(30,104,p[0]);const dot=(r,t)=>`<circle cx="${(r*Math.cos(t*Math.PI/180)).toFixed(1)}" cy="${(r*Math.sin(t*Math.PI/180)).toFixed(1)}" r="5" fill="#e8483f" ${S2}/>`;
  return G(126,104,gear(56,66,24,-a/3,"#ff9f1c")+`<circle r="14" fill="#c6cede" ${S}/>`+dot(42,-a/3-90))+G(x,y,gear(14,24,8,a+22.5,"#ffc93c")+`<circle r="5" fill="#c6cede" ${S2}/>`+dot(10,a-90))+(p[1]>0?T(8,160,(p[1]*3).toFixed(p[1]===1?0:1)+" turns")+T(126,194,(p[1]).toFixed(p[1]===1?0:1)+" turn","middle"):T(4,162,"small gear"))}};
/* something sticky is spread first, then a part is lowered onto it and bolted down */
const LINE=y=>[34,60,86,112,138,164].map(x=>[x,y]);
PICS.bed={g:[{t:"wipe",spots:LINE(136),tool:"grease"},{t:"push",a:[100,14],b:[100,70]},{t:"turn",deg:720}],
 draw(p,o,w){const y=mix(-64,0,p[1]),q=grip(p[2]),lid=o.k==="lid",on=i=>w&&w[i]||p[0]>=1;let s="";
  if(lid)s+=R(8,140,184,52,"#9fb2cf",4)+T(100,174,"battery tray","middle");
  else s+=R(8,140,184,24,"#4cc9f0",4)+[30,65,100,135,170].map(x=>`<path d="M${x} 145q-7 8 0 13q7-5 0-13z" fill="#fff" ${S2}/>`).join("")+R(8,166,184,26,"#9fb2cf",3)+T(100,185,"cooling plate","middle");
  s+=LINE(136).map(([x,z],i)=>on(i)?`<ellipse cx="${x}" cy="${z-q}" rx="17" ry="${mix(6,3.5,cl(p[1]))}" fill="${lid?"#4b5672":"#ff9bc4"}" ${S2}/>`:`<ellipse cx="${x}" cy="${z}" rx="12" ry="6" fill="none" stroke="#a06d00" stroke-width="2" stroke-dasharray="3 3"/>`).join("");
  if(p[0]>=1)s+=G(0,y+q*2,lid?`<path d="M10 132V112H38V58H162V112H190V132Z" fill="#8a97b3" ${S}/>`+T(100,94,"lid","middle"):R(38,42,124,90,"#dff5ea",6)+[0,1,2,3].map(k=>R(46+k*28,50,24,74,"#6fdca4",6,S2)).join("")+R(10,116,30,16,"#8f9ab2",2)+R(160,116,30,16,"#8f9ab2",2)+T(166,70,"module"));
  if(p[1]>.96)for(const x of[24,176])s+=G(x,mix(28,lid?97:101,screwDown(p[2]))+q*2,R(-6,12,12,60,"#dfe5ef",2)+thread(12,34,72,p[2]*720)+hex(26,14,p[2]*720,"#f2c14e"));
  return s+(p[1]>.96?F(76,lid?56:40,0,q)+F(124,lid?56:40,0,q):"")}};
/* the battery pack comes up from below; bolts go up into the car's floor */
PICS.packup={g:[{t:"push",a:[100,168],b:[100,110]},{t:"turn",deg:900}],
 draw(p){const y=mix(56,0,p[0]),q=grip(p[1]),d=screwDown(p[1]);let s=R(8,14,184,44,"#9fb2cf",4)+T(100,42,"car floor","middle")+[26,174].map(x=>R(x-8,24,16,34,"#fbf3e2",1,S2)).join("");
  s+=G(0,y,R(42,62,116,66,"#3a4560",7)+[0,1,2,3].map(k=>R(50+k*26,70,22,40,"#8be0b4",4,S2)).join("")+T(100,124,"battery pack","middle","#fff")+R(8,62,38,16,"#5b6680",2)+R(154,62,38,16,"#5b6680",2));
  if(p[0]>.96)s+=[26,174].map(x=>G(x,mix(158,79,d),`<g transform="scale(1 -1)">${R(-6,0,12,46,"#dfe5ef",2)}${thread(12,4,46,-p[1]*900)}</g>`+hex(30,14,p[1]*900,"#f2c14e"))).join("");
  return s+F(70,136,180,q)+F(130,136,180,q)}};
/* a fuse or a small switch pushed into two slots */
PICS.fuse={g:[{t:"push",a:[100,36],b:[100,92]}],
 draw(p,o){const y=mix(-56,0,p[0]);return R(28,124,144,64,"#5b6680",6)+R(62,125,18,46,"#1f2a44",1)+R(120,125,18,46,"#1f2a44",1)+T(100,184,"fuse box","middle","#fff")+G(0,y,R(64,110,14,54,"#e0a04a",2)+R(122,110,14,54,"#e0a04a",2)+R(50,62,100,56,o.c||"#7cc8ff",9)+(o.sw?R(74,76,52,28,"#fff",5,S2)+T(100,95,o.n,"middle"):`<path d="M71 116V92Q100 64 129 92V116" fill="none" ${S} stroke-width="5"/>`))+(p[0]>.96?R(62,125,18,40,"#e0a04a",1,S2)+R(120,125,18,40,"#e0a04a",1,S2)+T(166,96,"click!"):"")}};
/* a coin battery into a car key */
PICS.coin={g:[{t:"push",a:[100,22],b:[100,92]},{t:"push",a:[172,100],b:[112,100]}],
 draw(p){const y=mix(-70,0,p[0]),x=mix(92,0,p[1]);return R(28,34,144,132,"#48526b",30)+`<circle cx="100" cy="100" r="43" fill="#2b3550" ${S}/><path d="M100 62v-8M100 138v8" stroke="#e0a04a" stroke-width="9"/>`+T(100,190,"car key","middle")+G(100,100+y,`<circle r="37" fill="#dfe5ef" ${S}/><circle r="28" fill="none" ${S2}/><path d="M-9 0H9M0-9V9" ${S} stroke-width="5"/>`)+(p[0]>.96?G(x,0,R(46,50,108,100,"#7e8aa3",22)+`<path d="M84 100H116" ${S} stroke-width="6"/>`):"")}};
JT.SP.port=[[72,76],[128,76],[56,112],[100,118],[144,112]];
const w0=PICS.wipe.draw;PICS.wipe.draw=(p,o,w)=>o.k!=="port"?w0(p,o,w):`<circle cx="100" cy="100" r="92" fill="#48526b" ${S}/><circle cx="100" cy="100" r="76" fill="#2b3550" ${S}/>`+JT.SP.port.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="18" fill="#dfe5ef" ${S}/><circle cx="${x}" cy="${y}" r="7" fill="${INK}"/>`+(w&&w[i]||p[0]>=1?"":`<g fill="#d9a561" ${S2}><circle cx="${x-5}" cy="${y+3}" r="12"/><circle cx="${x+8}" cy="${y-5}" r="9"/></g>`)).join("");

/* ---- the words ---- */
J.evStand=st("stack",{kind:"bolt",mv:"top",t:"motor",b:"stand",tc:"#c9d1df"},["Line the motor's foot up with the stand.","The motor pushes hard when it spins, so it needs a firm base."],["Drop the bolt into the hole.","It goes through the foot, then meets a spiral groove in the stand."],[TIGHT,"Now the motor can only spin its insides, not itself."]);
J.packHose=st("hose",{h:"hose",p:"plate",hc:"#3f8fc0"},["Push the hose onto the plate's pipe.","The bump on the pipe helps to hold the hose."],["Slide the band past the bump.","Now the band sits where it can grip best."],["Turn the screw around and around.","A tight seal really matters here. Water and electricity must never meet."]);
J.paste=st("bed",{k:"paste"},["Spread heat paste along the plate.","Tiny air gaps would trap heat. The paste fills them, so heat can flow into the plate."],["Lower the battery module onto the paste.","A module is a box packed with battery cells. This one presses flat against the cool plate."],["Turn the wrench to bolt the module down.","The pack is the heaviest thing in the car. Each module must stay put, even on a bumpy road."]);
J.busbar=st("stack",{kind:"bolt",mv:"top",t:"copper",b:"module",tc:"#e08a45",bc:"#dff5ea"},["Lay the copper bar across to the next module.","It joins the plus side of one module to the minus side of the next."],["Drop the bolt into the hole.","Real mechanics wear thick rubber gloves for this job, and so do we."],[TIGHT,"Copper pressed flat on metal lets lots of electricity through. A loose bar would get very hot."]);
J.brainClip=st("connect",{c:"#2f6fd0",c2:"#7cb1ff",sc:"#8be0b4",b:"battery brain"},["Push the small plug into the battery brain.","Click! A springy tab holds it. These thin wires carry messages, not power."]);
J.orange=st("connect",{lever:1,b:"socket"},["Push the orange plug into its socket.","The metal pins hide deep inside, so fingers can never touch them."],["Swing the lever over until it locks.","The lever hooks onto a peg. Now the plug can't shake loose, and the car checks that it's locked before it turns on the power."]);
J.sealLid=st("bed",{k:"lid"},["Run a line of sealer along the rim.","The sealer is like sticky rubber. It keeps out rain, dust and puddles."],["Lower the lid onto the sealer.","The lid presses the sealer flat and fills every gap."],["Turn the wrench to bolt the lid down.","The bolts squeeze the lid tight all the way around. Now you could drive through a puddle with no worries."]);
J.coil=st("coil",{},["Wind copper wire around the steel. Go around and around.","Each loop adds a little more pull. A real motor has hundreds of loops."],["Flip the switch to send electricity through the wire.","Look at those nails jump! Electricity in a coil makes a magnet that you can switch on and off."]);
J.bearing=st("bearing",{},["Slide the bearing onto the shaft.","A bearing is a ring with little steel balls inside."],["Push the shaft down into the housing.","The bearing sits snugly in its pocket and holds the shaft right in the middle."],["Give the shaft a spin.","The balls roll, so almost nothing rubs. The magnets spin very close to the coils, but they never touch."]);
J.mesh=st("mesh",{},["Slide the small gear in beside the big gear.","The teeth of one gear fit into the gaps of the other."],["Turn the small gear and count the turns.","The small gear turns three times to turn the big one once. The big gear is slower, but three times stronger."]);
J.invert=st("connect",{lever:1,b:"power box"},["Push the big plug into the power box.","Three wires go to the motor, one for each color of coil."],["Swing the lever over until it locks.","Locked tight. Lots of electricity rushes through here when you speed up."]);
J.motorHose=st("hose",{h:"hose",p:"motor",hc:"#3f8fc0"},["Push the hose onto the motor's pipe.","Water flows through a jacket around the coils."],["Slide the band past the bump.","Now the band sits where it can grip best."],["Turn the screw around and around.","The hose is sealed, so the coils stay cool even on a long hill."]);
J.evMount=st("stack",{kind:"bolt",mv:"top",t:"motor",b:"rubber",tc:"#c9d1df",bc:"#5b6680",bt:"#fff"},["Rest the motor on its rubber mount.","This motor barely shakes at all. The rubber soaks up its soft hum."],["Drop the bolt into the hole.","The bolt goes through the motor's arm and into metal inside the rubber."],[TIGHT,"The motor can push as hard as it likes, and it won't twist out of place."]);
J.packUp=st("packup",{},["Lift the battery pack up to the floor of the car.","It weighs about as much as five grown-ups, so mechanics use a lifting table."],["Turn the wrench to tighten the bolts from below.","The bolts go up into the floor. The strong pack makes the whole car stiffer too."]);
J.chargeBolt=st("stack",{kind:"bolt",mv:"top",t:"charger",b:"car body",tc:"#7fdcf5"},["Set the charger box in its place.","The box gets warm while it works, so it sits flat on cool metal."],["Drop the bolt into the hole.","One bolt goes in at each corner."],[TIGHT,"Snug and firm. The metal body helps to carry the heat away."]);
J.chargePlug=st("connect",{c:"#48526b",c2:"#8d99b5",sc:"#4cc9f0",b:"charge port"},["Push the charging plug into the port.","Click! The car holds on to the plug, so nobody can pull it out while power is flowing."]);
J.fuseIn=st("fuse",{},["Push the new fuse into its slots.","A fuse is a thin strip of metal. If too much electricity flows, the strip melts and saves everything else."]);
J.keyCell=st("coin",{},["Drop the new coin battery into the key, plus side up.","This battery is as small as a coin. It lasts for a few years."],["Slide the cover back on.","It snaps shut and keeps rain and dust out."]);
J.heatSwitch=st("fuse",{c:"#ffb35c",sw:1,n:"heater"},["Push the new heater switch into its slots.","The old switch was stuck on. This one can turn the heater off again."]);
J.cleanPort=st("wipe",{k:"port",tool:"brush"},["Brush the dirt out of the charge port.","Metal must touch metal. Now the plug can go all the way in."]);
for(const k of["coil","mesh","paste","sealLid"])J[k].lead=-1;J.bearing.lead=1;J.paste.lead=1;J.sealLid.lead=1;
})(typeof Joints!=="undefined"?Joints:require("./joints.js"));
