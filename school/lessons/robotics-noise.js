/* R7. Trust nobody, especially your sensors. The average of n independent readings scatters by 1 / sqrt(n): 100 readings, a tenth of the wobble. A constant
   error survives any amount of averaging. The readings and averages below are computed, not drawn. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,cast}=School.K,PI=Math.PI;
const gauss=i=>range(6,j=>rnd(i*13.7+j*101.3+5)).reduce((a,b)=>a+b,0)/6*3.46*1.0-1.73;/* close to a bell curve, spread about 0.4 */
const NR=200,RAW=(()=>{const r=range(NR,i=>gauss(i)),m=r.reduce((a,b)=>a+b)/NR;return r.map(x=>x-m)})();
const wall=D("wa",g=>{const v=[2.03,1.98,2.11,1.94,2.05,2.08,1.97,2.13,2.01,2.09];g.innerHTML=box(1130,170,60,420,"#d98a4a",4,7)+range(5,i=>`<path d="M1130 ${250+i*80}h60" ${S(4)}/>`).join("")+cast("x","bolt",0,0,1).id+"";g.innerHTML=box(1130,170,60,420,"#d98a4a",4,7)+range(5,i=>`<path d="M1130 ${250+i*80}h60" ${S(4)}/>`).join("")+range(3,i=>`<path class="w" fill="none" ${S(8,C.blue)}/>`).join("")+`<path d="M330 330H1120" ${S(5)} stroke-dasharray="14 12"/>`+t(740,180,"",96,C.brick,"middle","n")+range(10,i=>`<g class="k">${t(420+(i%5)*160,440+(i/5|0)*84,v[i].toFixed(2),54)}</g>`).join("");const n=g.querySelector(".n"),ks=qa(g,"k"),ws=qa(g,"w");return(s,TT,m)=>{const z=m("go"),i=z<0?-1:Math.min(9,Math.floor(z/.75));n.textContent=i<0?"":v[i].toFixed(2)+" m";ks.forEach((k,j)=>op(k,j<=i?1:0));ws.forEach((w,j)=>{const u=(TT*.7+j/3)%1,x=mix(340,1100,u);w.setAttribute("d",`M${x.toFixed(1)} ${290}q18 40 0 80`);op(w,z>=0?1-u*.5:0)})}});
/* running average of the readings, with an optional constant offset */
const avg=(id,off)=>D(id,g=>{const X=i=>430+i*3.8,Y=v=>360-v*(off?150:190),mean=[];let a=0;RAW.forEach((r,i)=>{a+=r;mean.push(a/(i+1))});g.innerHTML=`<path d="M430 150V570H1210" fill="none" ${S(7)}/><path d="M430 ${Y(0)}H1206" ${S(7,C.green)} stroke-dasharray="18 12"/>`+RAW.map((r,i)=>i%2?"":`<circle class="d" cx="${X(i)}" cy="${Y(r+off).toFixed(1)}" r="7" fill="#9fb4e6" ${S(2)}/>`).join("")+`<path class="m" fill="none" ${S(9,C.brick)}/>`+box(990,Y(0)+22,216,60,"#fff7e0",12,4)+t(1098,Y(0)+68,"The truth",46,"#1c8a63")+t(820,630,"",50,C.brick,"middle","n");const ds=qa(g,"d"),mm=g.querySelector(".m"),n=g.querySelector(".n");return(s,TT,m)=>{const v=m("go"),k=v<0?0:Math.min(NR,Math.floor(1+(v/8)**1.6*NR));ds.forEach((d,i)=>op(d,i*2<k?1:0));mm.setAttribute("d",k<2?"M0 0":"M"+range(k,i=>`${X(i).toFixed(1)} ${Y(mean[i]+off).toFixed(1)}`).join("L"));n.textContent=k?`Average of ${k} reading${k>1?"s":""}`:""}});
const root=D("ro",g=>{g.innerHTML=t(560,150,"Readings",50)+t(1020,150,"Wobble",50)+[["1","1",300],["4","a half",150],["100","a tenth",30]].map(([a,b,w],i)=>`<g class="k">${t(560,262+i*130,a,68)}${box(880,214+i*130,w,60,C.brick,8,5)}${t(900+w,262+i*130,b,48,ink,"start")}</g>`).join("");const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
const rule=D("ru",g=>{const r=(x,y,w,n,c,o)=>`<rect x="${x}" y="${y}" width="${w}" height="80" fill="${c}" ${S(7)}/>`+range(n*2+1,i=>`<path d="M${x+20+i*50} ${y}v${i%2?20:36}" ${S(5)}/>`).join("")+range(n+1,i=>t(x+20+i*100,y+72,i+o,34)).join("");g.innerHTML=t(790,150,"A ruler with its end worn off",50)+G("b",box(450,240,400,70,C.purple,10,6)+t(650,290,"4 long",46,"#fff"))+r(430,330,740,7,"#ffe08a",1)+G("n",t(790,530,"It says 5. Every time.",60,C.brick));const n=q(g,"n")[0];return(s,TT,m)=>op(n,m("n")*4)});
/* satellite fixes that jump, wheel counting that drifts, and the two mixed */
const fuse=D("fu",g=>{const N=60,X=i=>440+i*12.6,tru=i=>370-120*Math.sin(i/11),gps=range(N,i=>tru(i)+gauss(i+400)*62),odo=(()=>{let y=tru(0);const o=[y];for(let i=1;i<N;i++){y+=tru(i)-tru(i-1)+1.9+gauss(i+700)*1.6;o.push(y)}return o})(),mixd=(()=>{let y=tru(0);const o=[y];for(let i=1;i<N;i++){y+=odo[i]-odo[i-1];y+=.16*(gps[i]-y);o.push(y)}return o})();const pth=a=>"M"+a.map((y,i)=>`${X(i).toFixed(1)} ${y.toFixed(1)}`).join("L");g.innerHTML=`<path d="${pth(range(N,tru))}" fill="none" ${S(26,"#d9dfec")}/>`+G("a",gps.map((y,i)=>dot(X(i),y,7,C.orange,3)).join("")+t(560,140,"Satellites: jumpy",46,"#c46a00"))+G("b",`<path d="${pth(odo)}" fill="none" ${S(8,C.blue)}/>`+t(560,610,"Wheels: drifting",46,"#1f7fb0"))+G("c",`<path d="${pth(mixd)}" fill="none" ${S(11,C.brick)}/>`+t(1040,610,"Mixed: just right",46,C.brick))+t(1080,140,"",40);const ps=q(g,"a","b","c");return(s,TT,m)=>{const c=m("c");op(ps[0],Math.min(cl(m("a")*3),c>0?.3:1));op(ps[1],Math.min(cl(m("b")*3),c>0?.3:1));op(ps[2],c*3)}});
const scale=D("sc",g=>{g.innerHTML=at(760,470,`<path d="M-190 0h380l30 100h-440z" fill="#7d8797" ${S(8)}/><rect x="-210" y="-34" width="420" height="36" rx="10" fill="#c6cddd" ${S(7)}/><rect x="-110" y="24" width="220" height="58" rx="8" fill="#e9f0d8" ${S(5)}/>`)+t(760,542,"0.3 kg",48)+at(760,436,`<path d="M-60 0q0-70 60-70t60 70z" fill="${C.orange}" ${S(7)}/>`)});
School.lesson({id:"robotics-noise",who:"bolt",pip:"Pip was sitting on the kitchen scale.",
 goals:["Why every measurement wobbles","What averaging can fix, and what it can't","Why robots use several sensors at once"],
 words:[["Noise","Random wobble in a measurement."],["Bias","An error that is the same every time."],["Average","Add up the readings and share them out equally."],["Sensor fusion","Mixing different sensors so that each covers for the others."],["Calibrate","To check an instrument against something you already know, and correct it."]],
 boss:["How would you find an error that's exactly the same every time?","Measure something you already know. Put nothing on the scale, and see if it says zero. Point the distance sensor at a wall exactly two metres away. If it says 2.06, subtract 0.06 from then on. That's called calibration. Taking more readings with the same sensor could never have told you."],
 next:{place:"robot-lab",text:"Test my sensors at the Sensor Station."},
 scenes:[
 {title:"How far is that wall?",bg:"lab",host:"bolt",items:[T("ck",780,240,"One foot, for a long time",76),P("ti",780,130,"Trust nobody, especially\nyour sensors",78),A("ey",780,440,dot(-90,0,70,"#fff",9)+dot(90,0,70,"#fff",9)+dot(-70,8,26,ink,0)+dot(70,8,26,ink,0),{in:"pop"})],beats:[
  {say:"Walking slowly on two legs is wobbly, because you spend so long balancing on one foot. Go faster, and you've caught yourself before you can topple.",show:["ck@=one foot"]},
  {say:"Now, I've got a confession. I've got excellent sensors. They're expensive. And they lie to me, all day long.",hide:["ck"],show:["ti@0.02","ey@=sensors"],act:["shake@=lie"]}]},
 {title:"Ten readings, ten answers",bg:"paper",host:"bolt",items:[wall],beats:[
  {say:"There's a wall over there. I'll measure how far away it is. Then I'll do it again, without moving.",show:["wa@0.02"]},
  {say:"Let's see.",mark:["go@0.02"],sfx:["tick@0.05","tick@0.2","tick@0.35","tick@0.5","tick@0.65"],dur:8.5},
  {say:"Ten readings, and ten different answers! The wall didn't move. I didn't move. So which one is right?",gap:1},
  {say:"Probably none of them. A bit of warm air, a rough brick, a flicker in my wiring. Every reading gets nudged a little, at random. That's called noise.",act:["hop@=noise"]}]},
 {title:"Ask again and again",bg:"paper",host:"bolt",items:[avg("av",0)],beats:[
  {say:"But random nudges have a weakness. Some push the answer up, and some push it down. So if I take the average, they start to cancel out.",show:["av@0.02"]},
  {say:"Watch the red line. That's my average so far.",mark:["go@0.05"],dur:9.5},
  {say:"It jumps about at first, and then it settles right on the truth. Every single reading was wrong, and together they're nearly perfect!",sfx:["ding@=truth"],act:["hop@=perfect"]}]},
 {title:"The price of patience",bg:"paper",host:"bolt",items:[root],beats:[
  {say:"How much does it help? With four readings, the wobble gets cut in half. To cut it to a tenth, you need a hundred.",show:["ro@0.02"],mark:["k0@0.05","k1@=four","k2@=tenth"],sfx:["pop@=four","pop@=tenth"]},
  {say:"So the first few readings help a lot, and after that it gets slow and expensive. A robot can't stand in front of a wall all day.",act:["shake@=stand"]}]},
 {title:"The sneaky one",bg:"paper",host:"bolt",items:[avg("bi",.7)],beats:[
  {say:"I was very pleased with myself. Then I tried another sensor. Here come the readings.",show:["bi@0.02"],mark:["go@=Here"],dur:11},
  {say:"It settles down beautifully. It's calm, and it's confident. And it's in the wrong place!",sfx:["wrong@=wrong"],act:["shake@=wrong"]},
  {say:"This error isn't random. It's the same every time, so there's nothing to cancel it out. A million readings would only make me more sure of the wrong answer."}]},
 {title:"A worn-out ruler",bg:"paper",host:"bolt",items:[rule],beats:[
  {say:"Think of a wooden ruler with the first centimetre worn away. Everything you measure comes out one too long.",show:["ru@0.02"],mark:["n@=one too"],sfx:["ding@=one too"]},
  {say:"Measuring twice doesn't help. Neither does measuring carefully. That kind of error is called a bias, and it's the one that good scientists worry about most."}]},
 {title:"Two bad sensors are better than one",bg:"paper",host:"bolt",items:[fuse],beats:[
  {say:"Here's what I do when I'm outside. The satellites tell me where I am. They're right on average, but they jump all over the place.",show:["fu@0.02"],mark:["a@=satellites"],sfx:["pop@=satellites"]},
  {say:"I also count how many times my wheels turn. That's nice and smooth. But little errors keep adding up, and I slowly drift off the path.",mark:["b@=count"],sfx:["pop@=count"]},
  {say:"So I mix them. I trust my wheels from one moment to the next, and let the satellites pull me gently back.",mark:["c@=mix"],sfx:["ding@=mix"]},
  {say:"Each one covers for the other one's weak spot. It's called sensor fusion, and your phone does it as well. So do you, with your eyes, your ears, and your balance.",act:["hop@=your phone"]}]},
 {title:"The boss question",bg:"boss",host:"bolt",items:[School.K.boss(),scale,School.K.pip(850,420,.6)],beats:[
  {say:"Noise is loud, and easy to spot. Bias is quiet. So your boss question is about catching the quiet one.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Say you've got a kitchen scale. It's wrong by exactly the same amount every time you use it.",show:["sc@=scale","pip@=wrong"]},
  {say:"Weighing things again won't help. It'll just repeat itself. So how could you ever find out?"},
  {call:true,x:1110,y:330},
  {say:"You don't need another scale. You only need one thing that you're already sure about."}]}]});
}
