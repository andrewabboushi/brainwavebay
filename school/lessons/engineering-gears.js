/* E3. Fast or strong, pick one: gear ratios, speed against turning force (friction left out), and gear trains */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,gear=School.K.gear,PI=Math.PI;
/* angle of gear 2 that meshes with gear 1; w = direction from 1 to 2 (radians) */
const mesh=(a1,n1,n2,w=0)=>{const d=180/PI;return w*d+180-180/n2-(a1-w*d)*n1/n2};
const mark=r=>dot(r*.62,0,9,"#fff",4);
const pair=D("pr",g=>{const u=9.2,n1=12,n2=24,r1=u*n1,r2=u*n2;g.innerHTML=G("a",gear(r1,n1,C.red)+mark(r1))+G("b",gear(r2,n2,C.blue)+mark(r2))+G("l",t(560,600,"12 teeth",46)+t(900,650,"24 teeth",46))+G("ar",`<path d="M500 206a130 130 0 0 1 120 0" fill="none" ${S(9,C.brick)}/>`+arrow(612,200,640,218,C.brick,9)+`<path d="M990 110a270 270 0 0 0-150 0" fill="none" ${S(9,C.brick)}/>`+arrow(850,107,816,122,C.brick,9));const[a,b,l,ar]=q(g,"a","b","l","ar");return(s,TT,m)=>{const v=m("go"),x=v<0?0:(v<.5?v*v:v-.25)*70;tr(a,560,370,x);tr(b,560+r1+r2,370,mesh(x,n1,n2));op(l,m("n")*3);op(ar,m("ar")*3)}});
/* one motor, two gearboxes */
const race=D("rc",g=>{const u=6.4;const sm=8,bg=32,mid=16;const piano=`<path d="M-120 0v-120q0-24 26-24h188q26 0 26 24V0z" fill="#3b2a4a" ${S(6)}/><path d="M-140-64h280v26h-280z" fill="#fff" ${S(5)}/>${range(13,i=>`<path d="M${-122+i*20}-64v15" ${S(8)}/>`).join("")}`;
 g.innerHTML=`<path d="M330 610H1280" ${S(6)}/>`+G("bx",box(420,110,560,250,"#fff",22,5)+t(565,346,"Motor",38)+G("m",gear(0.1,3,C.red))+G("w","")+G("lb",t(735,346,"Wheels",38)))+G("car",at(0,0,School.K.car(C.orange),.9))+G("pn",at(0,0,piano,.86)+`<path d="M118-40L170-34" ${S(6)}/>`)+G("st",t(1140,190,"",50,C.brick)+t(1140,260,"",50,"#1f7fb0"));const[mm,w,car,pn,st,lb]=q(g,"m","w","car","pn","st","lb");let key="";
 return(s,TT,m)=>{const low=m("low")>=0,f=m("fast"),l=m("pull"),n1=low?8:24,n2=low?32:12,uu=low?4.6:5.6,k=low+"";if(k!==key){key=k;mm.innerHTML=gear(uu*n1,n1,C.red)+mark(uu*n1);w.innerHTML=gear(uu*n2,n2,C.blue)+mark(uu*n2)}
  const on=low?l:f,x=on<0?0:on*140,cx=low?600:610;tr(mm,cx-20,212,x,.66);tr(w,cx-20+(uu*(n1+n2))*.66,212,mesh(x,n1,n2),.66);const p=low?(l<0?0:l*26):(f<0?0:(f*f*170)%1500);tr(car,low?800+p:f<0?460:460+p>1420?-900:460+p,606);op(car,1);tr(pn,low?546+p:0,604);op(pn,low?1:0);const T1=st.querySelectorAll("text");T1[0].textContent=low?"Strong":"Fast";T1[1].textContent=low?"but slow":"but weak";op(st,m("st")*3>0||m("st2")>=0?1:0)}});
const bike=D("bk",g=>{const k=[["Easy gear",16,16],["Hard gear",30,10]];g.innerHTML=k.map(([n,f,b],i)=>{const x=560+i*430,rf=f*4.2,rb=b*4.2;return`<g class="k"><path d="M${x} ${330-rf}L${x-190} ${330-rb}M${x} ${330+rf}L${x-190} ${330+rb}" ${S(7)} stroke-dasharray="10 6" class="ch"/>${G("f","")}${G("r","")}${t(x-90,510,n,50)}${t(x-90,572,"1 pedal turn makes",38)}${t(x-90,622,`${f/b} wheel turn${f/b>1?"s":""}`,38)}</g>`}).join("");const ks=qa(g,"k");ks.forEach((e1,i)=>{const[n,f,b]=k[i],x=560+i*430;e1.querySelector(".f").innerHTML=gear(f*4.2,f,C.orange,.12)+`<path d="M0 0H${f*4.2+34}" ${S(14)}/>`+box(f*4.2+16,-12,40,24,ink,4,0);e1.querySelector(".r").innerHTML=gear(b*4.2,b,C.blue,.2)});
 return(s,TT,m)=>ks.forEach((e1,i)=>{op(e1,m("k"+i)*3);const x=560+i*430,a=TT*60;tr(e1.querySelector(".f"),x,330,a);tr(e1.querySelector(".r"),x-190,330,a*k[i][1]/k[i][2]);e1.querySelector(".ch").setAttribute("stroke-dashoffset",(-TT*60*k[i][1]*4.2*PI/180).toFixed(1))})});
const train=D("tn",g=>{const u=6.6,G1=[[18,470,300,C.red],[10,0,0,C.yellow],[18,0,0,C.blue]];g.innerHTML=G1.map(([n,,,c],i)=>G("g"+i,gear(u*n,n,c)+mark(u*n))).join("")+range(3,i=>t([520,704,889][i],520,["This way","That way","This way"][i],38)).join("");const gs=q(g,"g0","g1","g2");return(s,TT)=>{const a=TT*30,x1=520+u*28,x2=x1+u*28,b=mesh(a,18,10);tr(gs[0],520,330,a);tr(gs[1],x1,330,b);tr(gs[2],x2,330,mesh(b,10,18))}});
const tri=D("t3",g=>{const n=14,u=7.4,r=n*u,O=[[760-r,455],[760+r,455],[760,455-r*Math.sqrt(3)]];g.innerHTML=O.map((p,i)=>at(p[0],p[1],gear(r,n,[C.red,C.blue,C.yellow][i]),1,[0,180-180/n,90+90/n][i])).join("")+t(760,650,"?",0.01);return()=>{}});
const sc=`<g fill="none"><path d="M-190-70L150 60M-190 70L150-60" ${S(28)}/><path d="M-190-70L150 60M-190 70L150-60" ${S(17,"#dfe4ee")}/><ellipse cx="194" cy="86" rx="56" ry="38" ${S(26)}/><ellipse cx="194" cy="86" rx="56" ry="38" ${S(15,C.red)}/><ellipse cx="194" cy="-86" rx="56" ry="38" ${S(26)}/><ellipse cx="194" cy="-86" rx="56" ry="38" ${S(15,C.red)}/></g>${dot(-6,0,17,C.yellow,5)}`;
School.lesson({id:"engineering-gears",who:"gizmo",pip:"Pip was sitting on the big orange gear.",
 goals:["How gears swap speed for strength","What the number of teeth tells you","What bicycle gears are really doing"],
 words:[["Gear","A wheel with teeth that pushes another toothed wheel round."],["Gear ratio","How many times one gear turns for each turn of the other. You get it by dividing the numbers of teeth."],["Torque","A turning force."],["Meshed","Fitted together, tooth into gap."]],
 boss:["Three gears are placed in a triangle, so each one touches the other two. What happens when you turn one?","Nothing. They lock solid. Gears that touch must turn in opposite directions. If the first goes clockwise, the second must go anticlockwise, and the third must go clockwise. But the third also touches the first, so it would have to go anticlockwise at the same time. It can't do both."],
 next:{place:"engineering",level:10,text:"Match the speeds in Gear Works."},
 scenes:[
 {title:"One motor, two jobs",bg:"lab",host:"gizmo",items:[A("sc",760,380,sc,{in:"fade"}),T("sl",760,655,"One pivot, two levers",54),P("ti",760,190,"Fast or strong?\nPick one",90),A("g1",620,480,gear(90,14,C.red),{in:"pop"}),A("g2",846,480,gear(136,21,C.blue),{in:"pop",rot:0})],beats:[
  {say:"Last time: scissors are two levers that share a pivot, and that's the screw. Close to the screw, the blades push hardest.",show:["sc@0.02","sl@=share"]},
  {say:"I've got one little electric motor, and I want it to do two jobs. I want it to win a race. And I want it to move a piano.",hide:["sc","sl"],show:["ti@=win"],sfx:["pop@=win"]},
  {say:"It can do both, with the right toothed wheels. They're called gears.",show:["g1@=toothed","g2@=toothed"],sfx:["pop@=toothed"]}]},
 {title:"Tooth by tooth",bg:"paper",host:"gizmo",items:[pair],beats:[
  {say:"Here's a small gear with twelve teeth, and a big one with twenty-four.",show:["pr@0.02"],mark:["n@=twelve"]},
  {say:"I'll turn the small one. Every tooth pushes exactly one tooth on its neighbour, so they can never slip.",mark:["go@0.05"],sfx:["go@0.05"]},
  {say:"The first thing to notice is that they turn in opposite directions. Meshed gears always do.",mark:["ar@=opposite"],sfx:["pop@=opposite"]},
  {say:"The second thing is the speed. The small gear has to go round twice, to get past all twenty-four teeth. So the big gear turns half as fast."},
  {say:"And here's the reward. It turns with twice the force. A turning force is called torque.",act:["hop@=twice"]}]},
 {title:"Why slower is stronger",bg:"paper",host:"gizmo",items:[A("sp",620,350,gear(170,24,C.blue),{in:"fade"}),{id:"ar1",type:"arrow",x:620,y:350,to:[165,0]},A("sm",1040,350,gear(85,12,C.red),{in:"fade"}),{id:"ar2",type:"arrow",x:1040,y:350,to:[82,0]},T("a",620,590,"A long lever",50),T("b",1040,590,"A short lever",50)],beats:[
  {say:"Does that remind you of anything? A gear is a lever that goes all the way round!",show:["sp@0.02","sm@0.02"]},
  {say:"The tooth pushes at the edge. On the big gear, the edge is far from the middle, so it's a long lever. On the small one, it's a short lever.",show:["ar1@=On the big","a@=long","ar2@=On the small","b@=short"]},
  {say:"It's the same deal as last time. More force means less movement. You can't have both."}]},
 {title:"The race and the piano",bg:"outside",host:"gizmo",items:[race],beats:[
  {say:"So, for the race, I put a big gear on the motor, and a small one on the wheels. Two turns of the wheels for every turn of the motor.",show:["rc@0.02"]},
  {say:"And, go!",mark:["fast@=go","st@0.6"],sfx:["go@=go","whoosh@0.6"],dur:4.5},
  {say:"Now for the piano. I'll swap them. There's a small gear on the motor and a big one on the wheels. Four turns of the motor for every turn of the wheels.",mark:["low@=swap","st2@=swap"],sfx:["pop@=swap"]},
  {say:"It isn't quick. But it's four times stronger.",mark:["pull@0.02"],sfx:["go@0.02"],dur:7},
  {say:"It's the same motor, with the same battery. I only changed the teeth."}]},
 {title:"What your bike is doing",bg:"paper",host:"gizmo",items:[bike,School.K.pip(990,194,.5)],beats:[
  {say:"Bicycle gears work the same way, with a chain in between. In an easy gear, one turn of the pedals gives you about one turn of the wheel.",hide:["pip@0"],show:["bk@0.1"],mark:["k0@=easy"]},
  {say:"It's light work, and it's lovely for climbing hills. But on a flat road, your legs spin like a hamster's and you hardly go anywhere.",act:["spin@=spin"]},
  {say:"In a hard gear, one turn of the pedals gives you three turns of the wheel. You fly along, but every push is heavy.",mark:["k1@=hard"],show:["pip@=hard"],sfx:["pop@=hard"]},
  {say:"The hill is the same height, whichever gear you choose. You can do a few hard pushes, or lots of easy ones."}]},
 {title:"Passing it along",bg:"paper",host:"gizmo",items:[train],beats:[
  {say:"What if you want two gears to turn the same way? Put a third gear in between.",show:["tn@=third"]},
  {say:"This way, that way, this way. The middle gear's size doesn't change the final speed at all. It just turns the direction around."}]},
 {title:"The boss question",bg:"boss",host:"gizmo",items:[School.K.boss(760,96),tri],beats:[
  {say:"So count the teeth, and you'll know everything: the speed, the strength, and the direction. Now, the boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Here are three gears in a triangle. Each one touches both of the others. I turn the red one. What do the other two do?",show:["t3@0.02"]},
  {call:true,x:1130,y:330},
  {say:"Follow it round, one gear at a time, and remember the rule about directions."}]}]});
}
