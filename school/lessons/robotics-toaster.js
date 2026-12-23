/* R1. Is a toaster a robot? The sense, decide, act loop. The word robot comes from the Czech "robota", hard or forced work, and was first used in
   Karel Capek's play R.U.R., written in 1920 and first performed in 1921. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,cast}=School.K;
const me=k=>at(-60*k,-70*k,School.CAST.bolt.svg(),k);
const toaster=`<path d="M-120 60V-40q0-50 50-50H70q50 0 50 50V60z" fill="#dfe4ee" ${S(7)}/><path d="M-78-90h156" ${S(16)}/><path d="M120-20h26v34" fill="none" ${S(10)}/><circle cx="-74" cy="20" r="16" fill="${C.red}" ${S(5)}/><path d="M-100 60v14M100 60v14" ${S(12)}/>`;
const toast=`<path d="M-44 40V-14Q-66-26-56-46-40-64 0-64T56-46Q66-26 44-14V40z" fill="#d99a55" ${S(6,"#7a4a1e")}/>`;
const pop=D("tp",g=>{g.innerHTML=G("t",at(0,0,toast,1.1))+G("k",at(0,0,`<path d="M-26-60H18V0Q18 14 30 22L60 40Q72 60 48 64L0 56Q-26 48-26 20z" fill="${C.blue}" ${S(6)}/><path d="M-26-40H18" ${S(6,"#fff")}/>`,1))+at(760,440,toaster,1.3);const[a,k]=q(g,"t","k");return(s,TT,m)=>{const p=m("pop"),h=p<0?0:Math.max(0,150*Math.sin(Math.min(1,p/.9)*Math.PI));const sk=m("sock");op(a,sk<0?1:0);op(k,sk>=0?1:0);const y=(sk>=0?360-200*(1-e(sk,.8)):330)-h-(p>.9?50:0);tr(a,760,y);tr(k,760,(m("pop2")>=0?300-Math.max(0,150*Math.sin(Math.min(1,m("pop2")/.9)*Math.PI)):mix(170,350,e(sk,.8))))}});
/* a room seen from above: Bolt goes from the left to the charger on the right, round a chair */
const RX=400,RY=180,RW=800,RH=400;
const room=D("rm",g=>{g.innerHTML=box(RX,RY,RW,RH,"#f3e3c5",10,8)+range(7,i=>`<path d="M${RX+100+i*100} ${RY+4}v${RH-8}" ${S(2,"#e0cba3")}/>`).join("")+at(770,370,`<rect x="-52" y="-52" width="104" height="104" rx="14" fill="${C.purple}" ${S(6)}/><rect x="-52" y="-66" width="104" height="26" rx="10" fill="#5a3fd0" ${S(6)}/>`)+at(1130,380,`<rect x="-44" y="-60" width="88" height="120" rx="12" fill="${C.green}" ${S(6)}/><path d="M8-36l-28 40h20l-8 34 30-44h-20z" fill="#fff" ${S(4)}/>`)+win(RX,RY,RW,RH,G("ey",`<path d="M0 0L230-70V70z" fill="${C.yellow}" opacity=".45"/>`))+G("me",me(.85))+G("q",t(0,0,"?",90,C.brick))+G("bm",`<path d="M0-44l10 24 26-10-12 24 24 16-30 2 2 28-20-20-20 20 2-28-30-2 24-16-12-24 26 10z" fill="${C.yellow}" ${S(4)}/>`)+range(3,i=>G("p"+i,box(430+i*260,86,220,68,["#fff1c9","#e4dcff","#cdf3ea"][i],14,5)+t(540+i*260,134,["Sense","Decide","Act"][i],46)+G("x",`<path d="M${450+i*260} 100l180 40m0-40l-180 40" ${S(10,C.red)}/>`))).join("");
 const[ey,b,qq,bm,p0,p1,p2]=q(g,"ey","me","q","bm","p0","p1","p2"),ps=[p0,p1,p2];
 const path=u=>{/* round the chair */const x=mix(470,1040,u),y=380-170*Math.exp(-(((x-770)/120)**4));return[x,y]};
 return(s,TT,m)=>{const go=m("all"),ns=m("nosense"),nd=m("nodecide"),na=m("noact");let mode=na>=0?3:nd>=0?2:ns>=0?1:0;let x=470,y=380,a=0;if(mode===0&&go>=0)[x,y]=path(e(go,5));if(mode===1){const u=cl((ns-1.2)/1.6);x=mix(470,668,u*u);if(ns>2.8)x=668-26*Math.abs(Math.sin((ns-2.8)*5))*Math.exp(-(ns-2.8));a=ns>2.8?-9*Math.exp(-(ns-2.8)):0}if(mode===3)x=470+(na>1.2?3*Math.sin(TT*30):0);
  tr(b,x,y,a);tr(ey,x+30,y-10,mode===0&&go>=0&&go<5?20*Math.sin(TT*3):8*Math.sin(TT*2));op(ey,mode===1?0:(go>=0||mode?1:0));op(qq,mode===2&&nd>1.2?1:0);tr(qq,x+20,y-90-6*Math.sin(TT*4));op(bm,mode===1&&ns>2.8&&ns<4.6?1:0);tr(bm,716,360,0,1.2);
  ps.forEach((p,i)=>{op(p,m("lp")*3-i*.6);const act=mode===0&&go>=0&&go<5.2&&Math.floor(TT*2.4)%3===i;p.firstChild.setAttribute("stroke-width",act?12:5);op(p.querySelector(".x"),mode===i+1?1:0)})}});
const loopD=D("lo",g=>{const n=["Sense","Decide","Act"],c=["#fff1c9","#e4dcff","#cdf3ea"],P3=range(3,i=>[770+190*Math.sin(i*2.094),370-170*Math.cos(i*2.094)]);g.innerHTML=`<circle cx="770" cy="370" r="180" fill="none" ${S(10,"#c3ccdf")}/>`+G("d",dot(0,0,18,C.brick,5))+P3.map((p,i)=>box(p[0]-120,p[1]-46,240,92,c[i],20,6)+t(p[0],p[1]+18,n[i],54)).join("");const d=q(g,"d")[0];return(s,TT)=>{const a=TT*2.4;tr(d,770+180*Math.sin(a),370-180*Math.cos(a))}});
const things=D("tg",g=>{const I=[["Toaster",at(0,0,toaster,.52),0],["Remote control car",at(0,20,School.K.car(C.red),.62),0],["Robot vacuum",`<ellipse rx="76" ry="30" cy="10" fill="#7d8797" ${S(6)}/><ellipse rx="76" ry="24" fill="#c6cddd" ${S(6)}/><circle r="10" cy="-4" fill="${C.green}" ${S(4)}/>`,1],["Self-driving car",at(0,20,School.K.car(C.green),.62)+`<rect x="-20" y="-54" width="40" height="18" rx="6" fill="${C.yellow}" ${S(4)}/>`,1]];g.innerHTML=I.map(([n,s,y],i)=>`<g class="k">${at(480,150+i*130,s)}${t(610,168+i*130,n,46,ink,"start")}<g class="y">${y?`<path d="M1110 ${150+i*130}l24 26 46-54" fill="none" ${S(15,"#2fa866")}/>`:`<path d="M1116 ${126+i*130}l54 54m0-54l-54 54" ${S(15,C.red)}/>`}</g></g>`).join("");const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>{op(k,m("k"+i)*3);op(k.querySelector(".y"),m("y"+i)*4)})});
const door=D("dr",g=>{g.innerHTML=`<g transform="translate(76 62) scale(.9)">`+box(520,170,480,430,"#cfe8f6",4,8)+G("l",box(530,180,230,412,"#e9f7ff",2,5))+G("r",box(760,180,230,412,"#e9f7ff",2,5))+box(700,140,120,40,ink,8,0)+dot(760,160,9,C.red,0)+G("p",at(0,0,School.K.person(C.orange),2.2))+"</g>";const[l,r,p]=q(g,"l","r","p");return(s,TT)=>{const c=TT%7,o=e(c-1.6,.8)-e(c-5,.8);tr(l,-190*o,0);tr(r,190*o,0);tr(p,mix(1120,760,e(c-.4,2.4)),610,0,1);op(p,c<4.6?1:0)}});
School.lesson({id:"robotics-toaster",who:"bolt",pip:"Pip was hiding behind the toaster.",
 goals:["What makes something a robot","The three jobs every robot does, over and over","What happens when one of them stops working"],
 words:[["Sensor","A part that notices something, such as light, sound, touch or distance."],["Controller","The part that decides. It's usually a small computer running a program."],["Actuator","A part that moves or changes something, such as a motor."],["Loop","Doing the same steps again and again."]],
 boss:["Is a self-opening door a robot?","It senses you, it decides to open, and it acts by moving. So by our three-part test, it only just passes. Many engineers would say it's too simple to count, because it can do just one thing. There's no official line, and people who build robots argue about it too."],
 next:{place:"robot-lab",text:"Meet the rest of me in the Robot Lab."},
 scenes:[
 {title:"An awkward question",bg:"lab",host:"bolt",items:[P("ti",760,150,"Is a toaster a robot?",80),pop,{id:"pip",type:"pip",x:940,y:396,scale:.5}],beats:[
  {say:"Hello! My name is Bolt. I'm a robot, and I have an awkward question. Is this toaster one of my relatives?",show:["ti@=toaster","tp@=toaster"],sfx:["pop@=toaster"]},
  {say:"It's made of metal. It plugs into the wall. It does a job, all by itself.",act:["hop@0.1"]},
  {say:"Look, the toast is ready!",mark:["pop@0.25"],sfx:["ding@0.25"],dur:3.4,hide:["ti@0"]},
  {say:"But is it really a robot? Before you decide, let's test it. I'd like to toast this sock.",mark:["sock@=sock"],sfx:["pop@=sock"]},
  {say:"It toasted the sock. It didn't notice. It didn't care. And that's a very big clue.",mark:["pop2@0.02"],sfx:["ding@0.02"],act:["shake@=care"]}]},
 {title:"Three jobs, over and over",bg:"paper",host:"bolt",items:[loopD],beats:[
  {say:"Everything I do is made of just three jobs. First, I sense. I find out what's around me.",show:["lo@=three"]},
  {say:"Then I decide. My computer works out what to do about it. Then I act. My motors turn, and something changes."},
  {say:"And then the most important bit. I go back and do it all again. Sense, decide, act. I do it hundreds of times a second.",act:["spin@=again"]},
  {say:"I need to keep going round, because the world keeps changing. If somebody moves a chair, I want to know about it."}]},
 {title:"Taking Bolt apart",bg:"paper",host:"bolt",items:[room],beats:[
  {say:"Let's try an experiment. I want to get to my charger, on the far side of the room. There's a chair in the way.",show:["rm@0.02"],mark:["lp@0.3"]},
  {say:"With all three jobs working, it's easy. I see the chair, I go round it, and I'm charging.",mark:["all@0.05"],sfx:["go@0.05"],dur:6.3},
  {say:"Now I'll switch off my sensors. I can still think, and I can still move.",mark:["nosense@=switch"],sfx:["thud@0.78"],dur:5.8},
  {say:"Ouch. I didn't know there was a chair. That's what every day is like for a toaster.",act:["shake@0.05"]},
  {say:"Next, I'll switch off the deciding part. I can see the chair perfectly. I just don't know what to do about it.",mark:["nodecide@=switch"],sfx:["wrong@=I just"]},
  {say:"And last, I'll switch off my motors. I can see the chair. I know exactly where to go. And I'm stuck here.",mark:["noact@=switch"],sfx:["wrong@=stuck"]},
  {say:"Take away any one of the three, and I'm not much of a robot any more."}]},
 {title:"So who's a robot?",bg:"paper",host:"bolt",items:[things],beats:[
  {say:"So let's use the test. The toaster acts, but it runs on a timer. It doesn't sense the toast. Sorry, cousin. Not a robot.",show:["tg@0"],mark:["k0@=toaster","y0@=Not a"],sfx:["wrong@=Not a"]},
  {say:"A remote control car? It moves very nicely, but a person does the sensing and the deciding. So the car on its own isn't one, either.",mark:["k1@=remote","y1@=So the car"],sfx:["wrong@=So the car"]},
  {say:"A robot vacuum cleaner feels the walls, picks a new direction, and drives off. Yes! Hello, cousin.",mark:["k2@=robot","y2@=Yes"],sfx:["ding@=Yes"],act:["hop@=Yes"]},
  {say:"And a self-driving car does the same three jobs, with far more to look at, and far more to get wrong. Yes.",mark:["k3@=self","y3@0.93"],sfx:["ding@0.93"]},
  {say:"Notice that none of them has a face. A robot doesn't need to look like a person. I just happen to be lovely."}]},
 {title:"Where the word comes from",bg:"board",host:"bolt",items:[P("a",760,250,"robota",120,C.yellow),T("b",760,350,"Czech for forced work",56,"#fff"),T("c",760,480,"First used in a play from 1920",52,"#fff")],beats:[
  {say:"The word robot is about a hundred years old. It comes from a play by a Czech writer called Karel {Čapek|/tʃˈɑːpɛk/}.",show:["c@=play"]},
  {say:"In Czech, robota means hard work that you're forced to do. I looked that up on my day off.",show:["a@=robota","b@=hard"],sfx:["pop@=robota"]}]},
 {title:"The boss question",bg:"boss",host:"bolt",items:[School.K.boss(760,96),door],beats:[
  {say:"Sense, decide, act, and repeat. Now you can test anything. So here's your boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"This shop door opens by itself when somebody walks up to it. Is it a robot?",show:["dr@0.02"]},
  {call:true,x:1140,y:330},
  {say:"Go through the three jobs, one at a time. And be ready to argue about it, because real engineers do."}]}]});
}
