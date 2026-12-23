/* The Garage: how a car drives on the Tarmac. Meters, seconds, kilograms. No page code, fixed 1/60 s steps. */
const Sim=(()=>{
const DT=1/60,G=9.81,SIDE=1.34,WORLD={w:330,h:150};
const CARS={gas:{mass:1100,gears:[3.5,2.05,1.4,1.05,.82],eff:.88,wheel:.3,torque:r=>r<700?70:r<3800?95+(r-700)/3100*37:r<5200?132-(r-3800)/1400*10:Math.max(20,122-(r-5200)/1300*50),cda:.68,base:2.6,final:{quick:4.7,thrifty:3.3},red:6300,len:4,wid:1.8},
/* one gear, full push from standstill, then the power limit (110 kW). regen: how hard the motor slows the car when the pedal is up, in m/s2 */
ev:{ev:1,mass:1600,gears:[1],final:{strong:9,gentle:9},eff:.93,wheel:.32,torque:r=>Math.min(265,110000/Math.max(1,r*Math.PI/30)),cda:.62,base:2.6,red:13000,regen:{strong:2.3,gentle:.7},keep:.75,len:4,wid:1.8},
/* engine and motors together through the power mixer, so no gears either. limit: power in watts for each mode. wake: speed in m/s at which the engine joins in with the pedal down */
hyb:{ev:1,hy:1,mass:1380,gears:[1],final:{power:9,saver:9},eff:.92,wheel:.31,limit:{power:92000,saver:66000},torque:(r,m)=>Math.min(m==="saver"?170:235,(m==="saver"?66000:92000)/Math.max(1,r*Math.PI/30)),cda:.6,base:2.6,red:13000,wake:{power:3,saver:9},regen:{power:1.5,saver:1.5},keep:.7,len:4,wid:1.8},
/* motorcycle with its rider: light, so it leaps off the line. It has to lean before it can turn, and lean says how far (radians, right is plus) */
moto:{bike:1,mass:280,gears:[5.2,3.45,2.7,2.2,1.9],final:{quick:3.1,thrifty:2.1},eff:.9,wheel:.315,torque:r=>r<1000?34:r<6500?44+(r-1000)/5500*20:r<8800?64-(r-6500)/2300*7:Math.max(12,57-(r-8800)/900*45),cda:.5,base:2.1,red:9400,idle:1200,up:8600,down:5200,drag:40,push:.8,lag:.11,len:2.1,wid:.7},
/* big rig: x, y is the kingpin over the back wheels. The trailer follows on its own (car.th). loads: total mass in kg. air: the brakes need a moment, because air has to travel */
rig:{rig:1,mass:30000,loads:{full:30000,empty:14000},gears:[11,8.2,6.1,4.6,3.4,2.55,1.9,1.4,1],final:{full:3.7,empty:3.7},eff:.88,wheel:.5,torque:r=>r<700?1500:r<1500?2100:Math.max(300,2100-(r-1500)*1.6),cda:6,base:4.7,red:2150,idle:650,up:1750,down:1050,drag:2500,push:.45,sh:.16,air:1,brk:.8,side:.8,len:7.3,wid:2.5,tl:8,edge:8},
/* farm tractor: heavy and strong, but it tops out at 40 km/h on the road. soft: how fast it can pull a plow through soil */
trac:{trac:1,mass:5200,gears:[9,6.6,4.8,3.5,2.6,1.9,1.4,1],final:{quick:17.6,thrifty:26},eff:.84,wheel:.85,torque:r=>r<900?420:r<1700?520:Math.max(120,520-(r-1700)*.45),cda:4,base:2.5,red:2250,idle:750,up:1950,down:1200,drag:900,push:.6,sh:.14,soft:3.4,len:4.6,wid:2.3}};
const LANE={x0:30,y:26,line:200,h:22};/* sprint: 200 m along the top lane. stop box: same lane, brake line and box */
const BOX={x0:128,x1:142,brake:104,min:45/3.6};
/* a truck with its trailer needs a longer box, and it takes longer to reach the line */
const RIGBOX={x0:138,x1:164,brake:112,min:35/3.6},TRACBOX={...BOX,min:20/3.6},box=k=>CARS[k].rig?RIGBOX:CARS[k].trac?TRACBOX:BOX;
/* the boxes that can touch things: [middle x, y, heading, half length, half width] */
const bodies=c=>{const K=CARS[c.kind];if(!K.rig)return[[c.x,c.y,c.h,K.len/2,K.wid/2]];const a=Math.cos(c.h),b=Math.sin(c.h),p=Math.cos(c.th),q=Math.sin(c.th);return[[c.x+2.45*a,c.y+2.45*b,c.h,3.65,1.25],[c.x-4.3*p,c.y-4.3*q,c.th,5.3,1.25]]};
/* the loading dock: back the trailer up to the green door */
const DOCK={x:16,y:72,tol:1.7,turn:.2,at:[60,76]};
/* the field to plow: 32 m long, four furrows wide. The plow hangs behind and only works inside the field */
const FIELD={x0:196,x1:228,y0:62,y1:74.4,cell:.8,wide:1.7,back:3.7,goal:.9,at:[184,63.6]};
const field=()=>({n:0,cut:new Set(),all:Math.round((FIELD.x1-FIELD.x0)/FIELD.cell)*Math.round((FIELD.y1-FIELD.y0)/FIELD.cell+.01)});
const plowAt=c=>[c.x-FIELD.back*Math.cos(c.h),c.y-FIELD.back*Math.sin(c.h)],inField=(x,y)=>x>FIELD.x0&&x<FIELD.x1&&y>FIELD.y0&&y<FIELD.y1;
function plow(f,c){const [x,y]=plowAt(c),q=FIELD.cell;if(c.v<.15||x<FIELD.x0-1||x>FIELD.x1+1||y<FIELD.y0-3||y>FIELD.y1+3)return 0;let k=0;const nx=Math.round((FIELD.x1-FIELD.x0)/q),ny=Math.round((FIELD.y1-FIELD.y0)/q+.01);for(let i=Math.max(0,Math.floor((x-3-FIELD.x0)/q));i<=Math.min(nx-1,Math.floor((x+3-FIELD.x0)/q));i++)for(let j=Math.max(0,Math.floor((y-3-FIELD.y0)/q));j<=Math.min(ny-1,Math.floor((y+3-FIELD.y0)/q));j++){const dx=FIELD.x0+(i+.5)*q-x,dy=FIELD.y0+(j+.5)*q-y,u=dx*Math.cos(c.h)+dy*Math.sin(c.h),w=Math.abs(dy*Math.cos(c.h)-dx*Math.sin(c.h));if(Math.abs(u)<1&&w<FIELD.wide){const id=i*100+j;if(!f.cut.has(id)){f.cut.add(id);k++}}}f.n=f.cut.size/f.all;return k}
const PUD=[[118,112,9,5],[196,92,11,6],[262,122,8,5]];
const CONES=[];for(let k=0;k<7;k++)CONES.push([70+k*13,86]);for(let k=0;k<12;k++){const a=k*Math.PI/6;CONES.push([246+17*Math.cos(a),100+17*Math.sin(a)])}[[150,120],[156,124],[162,120],[156,116]].forEach(p=>CONES.push(p));
/* Balloon dash: g = green (pop them all), r = red (stay away). Greens are listed in the order the test driver takes them. */
const ring=(cx,cy,R,a0,a1,n)=>Array.from({length:n},(_,k)=>{const a=(a0+(a1-a0)*k/(n-1))*Math.PI/180;return[Math.round(cx+R*Math.cos(a)),Math.round(cy+R*Math.sin(a))]});
const DASH={time:60,cost:5,hitG:1.7,hitR:1.15,maps:[
 {n:"Big loop",at:[34,62,0],g:[[66,62],[98,68],[130,60],[164,68],[200,60],[238,64],[272,82],[268,112],[232,122],[196,118],[160,112]],r:[[82,74],[114,54],[147,75],[182,53],[219,74],[292,66],[250,96],[214,132],[178,104]]},
 {n:"Zigzag",at:[24,84,0],g:[[52,66],[84,104],[116,66],[148,104],[180,66],[212,106],[244,68],[276,104]],r:[[68,100],[84,76],[100,66],[116,94],[132,102],[148,76],[164,68],[196,104],[212,76],[244,96],[260,70]]},
 {n:"Figure eight",at:[34,78,0],g:[[70,76],[104,72],...ring(136,92,30,-60,60,3),[104,122],[78,110],[100,86],[190,66],...ring(220,92,28,-90,60,4)].map(p=>p.slice()),r:[[136,92],[86,92],[118,100],[182,96],[220,92],[152,58],[262,92],[60,100]]}]};
/* one step of the balloons: returns what was popped. d = {g,r,hit} made by dash() */
/* the truck gets its own courses with wider turns */
const RIGMAPS=[
 {n:"Big loop",at:[40,40,0],g:[[76,44],[118,56],[160,50],[204,56],[240,80],[214,110],[168,114],[124,108]],r:[[98,34],[140,68],[182,36],[214,86],[190,98],[146,126]]},
 {n:"Zigzag",at:[24,70,0],g:[[60,66],[96,84],[134,66],[172,84],[210,66],[248,84]],r:[[78,56],[96,64],[134,88],[154,94],[172,62],[210,90],[230,56]]},
 {n:"Big S",at:[40,38,0],g:[[80,40],[122,48],[144,74],[164,102],[204,112],[242,98],[262,70]],r:[[104,62],[150,48],[132,96],[182,88],[222,84],[204,128]]}];
const maps=kind=>CARS[kind].rig||CARS[kind].trac?RIGMAPS:DASH.maps;
const dash=(k,kind="gas")=>({k,g:maps(kind)[k].g.map(([x,y])=>({x,y,up:true})),r:maps(kind)[k].r.map(([x,y])=>({x,y,up:true})),hit:0});
const touch=(c,o,R)=>bodies(c).some(([x,y,h,l,d])=>{const dx=o.x-x,dy=o.y-y,u=Math.abs(dx*Math.cos(h)+dy*Math.sin(h)),w=Math.abs(dy*Math.cos(h)-dx*Math.sin(h));return Math.hypot(Math.max(0,u-l),Math.max(0,w-d))<R});
function pops(c,d){const out=[];for(const o of d.g)if(o.up&&touch(c,o,DASH.hitG)){o.up=false;out.push(["g",o])}for(const o of d.r)if(o.up&&touch(c,o,DASH.hitR)){o.up=false;d.hit++;out.push(["r",o])}return out}
/* a careful test driver: takes the greens in order. pace 0..1 caps the speed */
function drive(k,gear,pace=1,kind="gas"){const RG=CARS[kind].rig,[x,y,h]=maps(kind)[k].at,c=make(kind,gear,{x,y,h,cones:false}),d=dash(k,kind);let n=0;while(d.g.some(o=>o.up)&&n++<60*90){const i=d.g.findIndex(o=>o.up),t=d.g[i];let a=Math.atan2(t.y-c.y,t.x-c.x)-c.h;a=Math.atan2(Math.sin(a),Math.cos(a));let push=0;for(const o of d.r)if(o.up){const dx=o.x-c.x,dy=o.y-c.y,u=dx*Math.cos(c.h)+dy*Math.sin(c.h),w=dy*Math.cos(c.h)-dx*Math.sin(c.h);const z=RG?4.5:3;if(u>-1&&u<(RG?20:13)&&Math.abs(w)<z)push-=(w>=0?1:-1)*(z-Math.abs(w))*(RG?.2:.4)}
  const want=Math.min(17*pace,Math.abs(a)>1?5.5:Math.abs(a)>.5?8:Math.abs(a)>.25?12:17);step(c,{gas:c.v<want?1:0,brake:c.v>want+1.5?.7:0,steer:Math.max(-1,Math.min(1,a*2.2+push))});pops(c,d)}
  return{time:c.t+d.hit*DASH.cost,left:d.g.filter(o=>o.up).length,red:d.hit}}
function make(kind,gear,o={}){return{kind,gear,x:o.x??LANE.x0,y:o.y??LANE.y,h:o.h||0,v:0,g:1,rpm:CARS[kind].ev?0:CARS[kind].idle||850,lean:0,th:o.h||0,br:0,shift:0,fuel:0,used:0,back:0,flow:0,eng:0,engT:0,dist:0,t:0,st:0,slip:0,wet:!!o.wet,cones:(o.cones===false?[]:CONES).map(([x,y])=>({x,y,vx:0,vy:0,hit:false})),hits:0}}
const inPud=c=>PUD.some(([x,y,a,b])=>((c.x-x)/a)**2+((c.y-y)/b)**2<1);
const ratio=(c,g=c.g)=>CARS[c.kind].gears[g-1]*CARS[c.kind].final[c.gear];
const rpmAt=(c,v,g)=>v/CARS[c.kind].wheel*ratio(c,g)*30/Math.PI;
function step(c,i){/* i: gas, brake 0..1, steer -1..1 */
  const K=CARS[c.kind],mu=c.wet||inPud(c)?.45:.82,M=K.loads?K.loads[c.gear]:K.mass;let v=c.v;c.br=K.air?Math.max(0,Math.min(i.brake,c.br+DT/.5)):i.brake;const bk=c.br*(K.brk||1);
  /* automatic gear changes: later when the pedal is down */
  if(c.shift>0)c.shift-=DT;else if(v>0){const up=K.ev?1e9:i.gas>.5?K.up||5700:2600*(K.bike?1.7:1),r=rpmAt(c,v,c.g);if(r>up&&c.g<K.gears.length&&i.gas>.02){c.g++;c.shift=K.sh||.32}else if(c.g>1&&rpmAt(c,v,c.g-1)<(i.gas>.5?K.down||4600:1700*(K.bike?1.7:1))){c.g--;c.shift=.12}}
  let rpm=Math.max(K.ev?0:(K.idle||850)+(i.gas>.5&&v<3?1100:0),rpmAt(c,Math.abs(v),K.rig&&v<0?3:c.g));rpm=Math.min(rpm,K.red+100);c.rpm+=(rpm-c.rpm)*.25;
  let F=0,P=0;
  if(i.gas>0&&c.shift<=0&&rpm<=K.red){F=i.gas*K.torque(rpm,c.gear)*ratio(c)*K.eff/K.wheel;const cap=mu*M*G*(K.push||.62);c.slip=F>cap?1:0;F=Math.min(F,cap);P=i.gas*K.torque(rpm,c.gear)*rpm*Math.PI/30}else c.slip=0;
  if(v<-.05&&i.gas>0)F=Math.max(F,3.6*M);
  const roll=(K.rig?.007:.013)*M*G,air=.6*K.cda*v*v;let a=(F-(Math.abs(v)>.01?Math.sign(v):0)*(roll+air+(i.gas>0||K.ev?0:K.drag||140)))/M;
  /* the electric motor slows the car and charges the battery, gently fading out near a stop */
  let R=0;if(K.ev&&v>0&&(!i.gas||i.brake>0)){R=Math.min(i.brake>0?2.3:K.regen[c.gear],mu*G*.5);if(!i.brake)a-=R*Math.min(1,.25+v/3)}
  if(K.hy){/* the engine wakes up at speed, stays on for a moment, and then does most of the pushing */c.eng=i.gas>0&&v>K.wake[c.gear]?.6:Math.max(0,c.eng-DT);if(c.eng>0){c.engT+=DT;c.fuel+=(.00025+P*.7/(.38*32e6))*DT;P*=.3}}
  if(K.ev){const out=P/K.eff,inn=R*K.mass*v*K.keep;c.used+=out*DT;c.back+=inn*DT;c.flow+=((out-inn)/(K.hy?46000:118000)-c.flow)*.2}
  if(i.brake>0){if(v>.15){a-=bk*mu*G;c.slip=mu*i.brake>.8||c.wet&&i.brake>.9?2:0}else if(i.rev!==false){a=v>-(K.rig?2.6:3)?-(K.rig?1.2:1.8)*i.brake:0}else if(v<=.15){v=0;a=0}}
  let nv=v+a*DT;if(v>0&&nv<0&&(i.brake>0||K.ev))nv=0;if(Math.abs(nv)<.06&&!i.gas&&!i.brake)nv=0;c.v=nv;
  /* steering: grip limits how tightly it can turn. A family hatchback manages about 0.84 g sideways; this one has sporty tires (about 1.1 g dry, 0.6 g wet) so it stays fun at speed. Asking for more than the tires can give scrubs off some speed. */
  c.st+=(i.steer-c.st)*(K.lag||.16);let k=c.st*Math.tan(K.rig&&nv<0?.4:.56)/K.base;const kmax=mu*G*(K.side||SIDE)/Math.max(4,nv*nv);if(Math.abs(k)>kmax){const over=Math.min(1,Math.abs(k)/kmax-1);k=Math.sign(k)*kmax;if(Math.abs(nv)>4){if(over>.5)c.slip=3;c.v=nv-=Math.sign(nv)*over*1.6*DT}}
  if(K.rig){/* the trailer is pulled along by its pin. Going backward it swings the other way, and it can only fold so far */c.th+=nv/K.tl*Math.sin(c.h-c.th)*DT;const q=Math.atan2(Math.sin(c.h-c.th),Math.cos(c.h-c.th));if(Math.abs(q)>1.15){c.th=c.h-Math.sign(q)*1.15;if(nv<0)c.v=nv=0;c.fold=1}else if(Math.abs(q)<1)c.fold=0}
  if(K.soft&&c.plow&&nv>0){const p=plowAt(c);if(inField(p[0],p[1])&&nv>K.soft)c.v=nv=Math.max(K.soft,nv-6*DT)}
  if(K.bike)c.lean+=(Math.atan(nv*nv*k/G)-c.lean)*.2;
  c.h+=nv*k*DT;c.x+=nv*Math.cos(c.h)*DT;c.y+=nv*Math.sin(c.h)*DT;c.dist+=Math.abs(nv)*DT;c.t+=DT;
  let wall=false;for(const [q,m] of[["x",WORLD.w],["y",WORLD.h]]){const e=K.edge||4;if(c[q]<e){c[q]=e;wall=true}if(c[q]>m-e){c[q]=m-e;wall=true}}if(wall)c.v*=.9;
  if(!K.ev)c.fuel+=(.00018*rpm/850+P/(.36*32e6))*DT;
  const BD=bodies(c);for(const o of c.cones){for(const [bx,by,h,hl,hw]of BD){const dx=o.x-bx,dy=o.y-by,u=dx*Math.cos(h)+dy*Math.sin(h),w=-dx*Math.sin(h)+dy*Math.cos(h);if(Math.abs(u)<hl+.3&&Math.abs(w)<hw+.35&&Math.abs(c.v)>.3){const s=c.v*1.15;o.vx=Math.cos(h)*s-Math.sin(h)*w*3;o.vy=Math.sin(h)*s+Math.cos(h)*w*3;o.x+=Math.cos(h)*.4*Math.sign(c.v);o.y+=Math.sin(h)*.4*Math.sign(c.v);if(!o.hit){o.hit=true;c.hits++}}}o.x+=o.vx*DT;o.y+=o.vy*DT;o.vx*=.94;o.vy*=.94}
  return c}
/* a run with nobody steering, for tests and for comparing the two gear sets */
function sprint(kind,gear){const c=make(kind,gear);let n=0;while(c.x<LANE.x0+LANE.line&&n++<6000)step(c,{gas:1,brake:0,steer:0});return{time:c.t,top:c.v*3.6,fuel:c.fuel}}
function stop(kind,gear,wet,at){const c=make(kind,gear,{wet});let n=0,on=false,x0=0,v0=0;while(n++<6000){if(!on&&c.x>=at){on=true;x0=c.x;v0=c.v}step(c,{gas:on?0:1,brake:on?1:0,steer:0,rev:false});if(on&&c.v===0)break}return{x:c.x,len:c.x-x0,v:v0*3.6}}
return{DT,WORLD,CARS,LANE,BOX,PUD,CONES,make,step,ratio,rpmAt,inPud,sprint,stop,DASH,maps,dash,pops,drive,box,bodies,DOCK,FIELD,field,plow,plowAt,inField}})();
if(typeof module!=="undefined")module.exports=Sim;
