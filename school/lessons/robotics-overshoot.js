/* R5. Don't overshoot! A simulated arm (inertia 1, a little friction, and its own weight pulling it down) under on/off, P, PD and PID control. All of the
   curves are worked out from the same equations. Boss: the answer opens R6. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,R=Math.PI/180;
const GOAL=60,DT=.01;
const sim=(f,fr=.7,sec=11)=>{let a=0,w=0,I=0,o=[];for(let n=0;n<sec/DT;n++){const er=(GOAL-a)*R;I+=er*DT;const u=f(er,w,I);const acc=u-fr*w-2.2*Math.cos(a*R);w+=acc*DT;a+=w*DT/R;if(a<-20){a=-20;w=0}if(n%5===0)o.push(a)}return o};
const RUN={bang:sim(er=>er>0?6:-7,0),p:sim(er=>9*er),pd:sim((er,w)=>9*er-3.4*w),pid:sim((er,w,I)=>9*er-3.6*w+1.8*I)};
/* the arm on the left and a graph of its angle on the right; marks start each run */
const arm=(id,runs)=>D(id,g=>{const O=[450,470],X=s=>720+s*46,Y=a=>520-a*3.4;g.innerHTML=`<path d="M${O[0]} ${O[1]}L${O[0]+215*Math.cos(GOAL*R)} ${O[1]-215*Math.sin(GOAL*R)}" ${S(7,C.green)} stroke-dasharray="16 14"/>`+dot(O[0]+215*Math.cos(GOAL*R),O[1]-215*Math.sin(GOAL*R),24,"none",0)+`<circle cx="${O[0]+215*Math.cos(GOAL*R)}" cy="${O[1]-215*Math.sin(GOAL*R)}" r="30" fill="none" ${S(7,C.green)}/>`+G("am",`<path d="M0 0H190" ${S(44)}/><path d="M0 0H190" ${S(30,C.blue)}/>${dot(205,0,24,C.yellow,6)}`)+box(O[0]-60,O[1]+10,120,80,"#7d8797",12,7)+dot(O[0],O[1],26,"#c6cddd",7)+`<path d="M720 150V530H1240" fill="none" ${S(7)}/><path d="M720 ${Y(GOAL)}H1236" ${S(6,C.green)} stroke-dasharray="16 12"/>`+t(1236,Y(GOAL)-190,"",40)+t(980,588,"Time",44)+runs.map(r=>`<path class="r_${r[0]}" fill="none" ${S(9,r[2])}/>`).join("")+t(980,146,"",52,ink,"middle","n");const am=q(g,"am")[0],n=g.querySelector(".n"),ps=runs.map(r=>g.querySelector(".r_"+r[0]));
 return(s,TT,m)=>{let a=0,lab="";runs.forEach((r,i)=>{const v=m(r[0]);if(v<0){ps[i].setAttribute("d","M0 0");return}const d=RUN[r[1]],k=Math.min(d.length-1,Math.floor(v/.05*(r[4]||1)));ps[i].setAttribute("d","M"+range(k+1,j=>`${X(j*.05).toFixed(1)} ${Y(d[j]).toFixed(1)}`).join("L"));op(ps[i],runs.some((z,j)=>j>i&&m(z[0])>=0)?.22:1);a=d[k];lab=r[3]});tr(am,O[0],O[1],-a);n.textContent=lab}});
const loop=D("lo",g=>{const N=[["Look",560,240,C.blue],["Compare",1010,240,C.yellow],["Push",1010,480,C.brick],["Move",560,480,C.green]];g.innerHTML=[[680,240,870,240],[1010,300,1010,412],[880,480,690,480],[560,412,560,304]].map(a=>arrow(...a,ink,10)).join("")+N.map(([n,x,y,c])=>box(x-130,y-54,260,108,c,22,7)+t(x,y+18,n,54)).join("")+G("d",dot(0,0,20,"#fff",6));const d=q(g,"d")[0],P1=[[560,240],[1010,240],[1010,480],[560,480],[560,240]];return(s,TT)=>{const u=(TT*.5)%4,i=Math.floor(u);tr(d,mix(P1[i][0],P1[i+1][0],u-i),mix(P1[i][1],P1[i+1][1],u-i)-(i%2?0:0)-74*(i%2?0:0))}});
const knobs=D("kn",g=>{g.innerHTML=[["P","How far off am I?","Now",C.blue],["D","How fast am I closing in?","Next",C.green],["I","How long have I been off?","So far",C.brick]].map(([l,q1,w,c],i)=>`<g class="k">${dot(470,200+i*165,58,c,8)}${t(470,222+i*165,l,66,"#fff")}${t(560,190+i*165,q1,52,ink,"start")}${t(560,246+i*165,w,46,c,"start")}</g>`).join("");const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
const shower=D("sh",g=>{g.innerHTML=`<g transform="translate(0 62)"><path d="M620 560V190q0-60 60-60h70q50 0 50 50" fill="none" ${S(30)}/><path d="M620 560V190q0-60 60-60h70q50 0 50 50" fill="none" ${S(18,"#c6cddd")}/><path d="M740 180h120l20 34H720z" fill="#7d8797" ${S(6)}/>`+range(18,i=>`<path class="w" d="M0 0v24" ${S(7,C.blue)}/>`).join("")+at(800,590,School.K.person(C.orange),2)+G("tp",dot(620,440,36,C.brick,7)+`<path d="M620 440v-28" ${S(8,"#fff")}/>`)+t(1010,330,"",60,C.brick,"middle","n")+"</g>";const ws=qa(g,"w"),tp=q(g,"tp")[0],n=g.querySelector(".n");return(s,TT,m)=>{const hot=Math.sin(TT*1.1);ws.forEach((w,i)=>{tr(w,730+(i%6)*28,226+((TT*330+i*61)%180));w.setAttribute("stroke",hot>.3?C.brick:hot<-.3?"#6cc3ee":"#b9a4d8")});tp.setAttribute("transform",`rotate(${(-70*Math.cos(TT*1.1)).toFixed(1)} 620 440)`);n.textContent=hot>.3?"Too hot!":hot<-.3?"Too cold!":"";}});
School.lesson({id:"robotics-overshoot",who:"bolt",pip:"Pip was riding on the end of the arm.",
 goals:["Why simple on and off control swings about","What the three knobs of a PID controller do","Where the same idea is hiding in everyday machines"],
 words:[["Feedback","Using what just happened to decide what to do next."],["Error","The gap between where you are and where you want to be."],["Overshoot","Going past the target."],["PID","Proportional, integral, derivative: react to the error now, the error so far, and how it's changing."]],
 boss:["What happens if the sensor tells Bolt about half a second late?","The arm starts swinging again, and it can get worse and worse. Bolt keeps pushing towards the target after the arm has already arrived, and then does the same thing coming back. It's the same as a shower that takes a moment to answer the tap. The cures are a faster sensor, a gentler push, or predicting where the arm will be by now."],
 next:{place:"robot-lab",text:"Steady some wild arms in the Robot Lab."},
 scenes:[
 {title:"I keep missing",bg:"paper",host:"bolt",items:[T("ck",780,240,"5 × 4 × 3 × 2 × 1 = 120",76),P("ti",780,66,"Don't overshoot!",68),arm("a0",[["b","bang",C.brick,"All or nothing"]])],beats:[
  {say:"Five rules can go in a hundred and twenty different orders. I tried all of them. It took me the whole weekend.",show:["ck@=hundred"]},
  {say:"Today I need your help with my arm. I only want to point it at the green circle. How hard can that be?",hide:["ck"],show:["ti@0.02","a0@=green"]},
  {say:"My plan is simple. If the arm is too low, push up. If it's too high, push down.",mark:["b@=push up"],dur:7},
  {say:"Whoa! It goes past, and comes back, and goes past again. It never stops!",act:["shake@=Whoa"],sfx:["whoosh@=Whoa","whoosh@=again"],dur:6}]},
 {title:"The loop",bg:"paper",host:"bolt",items:[loop],beats:[
  {say:"I'm using feedback. I look where the arm is, compare that with where I want it, push, and let it move. Then I look again.",show:["lo@0.02"]},
  {say:"I go round that loop hundreds of times every second. The loop is a very good idea. It's my pushing that's bad.",act:["hop@=good"]},
  {say:"I only know two ways to push. All the way up, or all the way down. That's like driving a car with only full speed and full brakes."}]},
 {title:"Knob one: how far?",bg:"paper",host:"bolt",items:[arm("a1",[["p","p",C.blue,"P: push by how far off"]])],beats:[
  {say:"So here's a better idea. The gap between where I am and where I want to be is called the error. Push hard when it's big, and gently when it's small.",show:["a1@0.02"]},
  {say:"Let's try it.",mark:["p@=try"],sfx:["go@=try"],dur:9},
  {say:"That's better. But it still wobbles, because the arm is heavy. When it gets to the target, it's already moving, and it sails straight past."},
  {say:"And look where it settles. It's a bit too low! The arm's weight is pulling it down, and with a small gap, I only push a little."}]},
 {title:"Knob two: how fast?",bg:"paper",host:"bolt",items:[arm("a2",[["p","p",C.blue,"P only",20],["d","pd",C.green,"P and D: add brakes"]])],beats:[
  {say:"What would you do on a bike, rolling up to a wall? You'd brake before you got there. So I need to notice how fast I'm closing in.",show:["a2@0.02"],mark:["p@0.02"]},
  {say:"The faster the gap is shrinking, the more I ease off.",mark:["d@=ease"],sfx:["go@=ease"],dur:8},
  {say:"No more wobble! It glides in and stops. That's lovely. But it's still a tiny bit too low.",sfx:["ding@=glides"],act:["hop@=lovely"]}]},
 {title:"Knob three: how long?",bg:"paper",host:"bolt",items:[arm("a3",[["d","pd",C.green,"P and D",20],["i","pid",C.brick,"P, I and D: spot on"]])],beats:[
  {say:"This last bit needs some patience. If I've been a little bit low for a long time, then I should admit that I'm not pushing enough.",show:["a3@0.02"],mark:["d@0.02"]},
  {say:"So I keep adding up the error. The longer it goes on, the harder I push, until it's gone.",mark:["i@=adding"],sfx:["go@=adding"],dur:9.5},
  {say:"Perfect! It's exactly on the target, and it's holding still, even with gravity pulling on it.",sfx:["ding@=Perfect"],act:["spin@=Perfect"]}]},
 {title:"Three knobs",bg:"paper",host:"bolt",items:[knobs],beats:[
  {say:"Engineers call those knobs {P}, {I} and {D}. {P} looks at the error right now.",show:["kn@0.02"],mark:["k0@=right now"],sfx:["pop@=right now"]},
  {say:"{D} looks at how it's changing, so it's thinking about what comes next. {I} looks at how it's added up so far.",mark:["k1@=changing","k2@=added"],sfx:["pop@=changing","pop@=added"]},
  {say:"The present, the future, and the past. That's all there is to it, and it runs most of the machines in the world.",act:["hop@=world"]},
  {say:"Turn any of them up too high, though, and the wobble comes straight back. Finding the right settings is called tuning, and it takes a lot of practice."}]},
 {title:"It's everywhere",bg:"outside",host:"bolt",items:[A("ca",620,540,School.K.car(C.blue),{in:"left",scale:1.6}),A("dr",980,240,`<path d="M-120-20h240M-120-20v-20M120-20v-20" ${S(12)}/><path d="M-170-44h100M70-44h100" ${S(9,"#7d8797")}/><rect x="-54" y="-34" width="108" height="56" rx="18" fill="${C.purple}" ${S(7)}/>${dot(0,-4,15,"#fff",5)}<path d="M-40 22v24M40 22v24" ${S(7)}/>`,{in:"pop"}),School.K.pip(980,190,.5)],beats:[
  {say:"A car with cruise control does this to hold its speed up a hill. A drone does it to stay level in the wind.",show:["ca@=car","dr@=drone","pip@=drone"],sfx:["pop@=car","pop@=drone"]},
  {say:"Ovens do it. Ships do it. Even you do it, when you reach for a cup and slow your hand down just before you touch it."}]},
 {title:"The boss question",bg:"boss",host:"bolt",items:[School.K.boss(),shower],beats:[
  {say:"My arm is happy now. So here's a boss question, to make it unhappy again.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Suppose my sensor is slow. It tells me where the arm was half a second ago, instead of where it is now. What happens?"},
  {say:"If you've ever used an old shower, you know this feeling. You turn the tap, and nothing happens. So you turn it more. And then...",show:["sh@=shower"]},
  {call:true,x:1110,y:470},
  {say:"So, what will my arm do?"}]}]});
}
