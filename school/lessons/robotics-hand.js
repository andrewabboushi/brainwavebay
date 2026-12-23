/* R2. Where is my hand? Forward and inverse kinematics of a two-joint arm. A free object has 3 directions of position and 3 of turning, so 6 joints;
   a human arm, shoulder to wrist, has 7. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,cast}=School.K,PI=Math.PI;
const BX=700,BY=560,L1=210,L2=160;const fk=(a,b)=>{const x1=BX+L1*Math.cos(a),y1=BY-L1*Math.sin(a);return[[BX,BY],[x1,y1],[x1+L2*Math.cos(a+b),y1-L2*Math.sin(a+b)]]};
/* both answers for a target; s = +1 or -1 picks the elbow */
const ik=(x,y,s)=>{const X=x-BX,Y=BY-y,d=Math.hypot(X,Y),c=cl((d*d-L1*L1-L2*L2)/(2*L1*L2),-1,1),b=s*Math.acos(c),a=Math.atan2(Y,X)-Math.atan2(L2*Math.sin(b),L1+L2*Math.cos(b));return[a,b]};
const armS=(p,c1=C.blue,c2=C.yellow,o="")=>`<g ${o}>${line([p[0],p[1]],ink,44)}${line([p[0],p[1]],c1,31)}${line([p[1],p[2]],ink,36)}${line([p[1],p[2]],c2,24)}${dot(p[0][0],p[0][1],25,"#dfe4ee",6)}${dot(p[1][0],p[1][1],20,"#dfe4ee",6)}${dot(p[2][0],p[2][1],15,C.red,5)}</g>`;
const base=`<path d="M${BX-80} 640l30-70h100l30 70z" fill="#7d8797" ${S(7)}/>`;
const R=PI/180;
const fwd=D("fw",g=>{g.innerHTML=G("r",`<path d="M${BX} ${BY}H${BX+470}" ${S(4,"#9aa4bf")} stroke-dasharray="8 12"/>`)+base+G("a","")+G("an","")+G("tx",t(1040,150,"",46,"#1f7fb0")+t(1040,212,"",46,"#c78a00")+t(1040,290,"",46,C.brick));const[a,an,tx]=q(g,"a","an","tx"),ts=tx.querySelectorAll("text");
 return(s,TT,m)=>{const k=[[90,-60],[90,-60],[40,30],[120,-100]];let A1=k[0],B1=k[0],u=1;["p1","p2","p3"].forEach((n,i)=>{if(m(n)>=0){A1=k[i];B1=k[i+1];u=e(m(n),1.4)}});let w=m("wave");let a1=mix(A1[0],B1[0],u),b1=mix(A1[1],B1[1],u);if(w>=0){a1+=16*Math.sin(w*1.8)*Math.min(1,w);b1+=34*Math.sin(w*2.7)*Math.min(1,w)}
  const p=fk(a1*R,b1*R);a.innerHTML=armS(p);const ar=(x,y,r,s0,s1,c)=>{const n=20;return line(range(n+1,i=>{const z=(s0+(s1-s0)*i/n)*R;return[x+r*Math.cos(z),y-r*Math.sin(z)]}),c,7)};an.innerHTML=m("an")>=0?ar(p[0][0],p[0][1],80,0,a1,"#1f7fb0")+line([p[1],[p[1][0]+100*Math.cos(a1*R),p[1][1]-100*Math.sin(a1*R)]],"#9aa4bf",4,'stroke-dasharray="6 10"')+ar(p[1][0],p[1][1],58,a1,a1+b1,"#c78a00"):"";
  op(tx,m("an")*3);ts[0].textContent=`Shoulder ${Math.round(a1)}°`;ts[1].textContent=`Elbow ${Math.round(b1)}°`.replace("-","−");ts[2].textContent=m("out")>=0?`Hand: ${Math.round((p[2][0]-BX)/4).toString().replace("-","−")} across, ${Math.round((BY-p[2][1])/4)} up`:"";op(ts[2],m("out")*3)}});
const back=D("bk",g=>{g.innerHTML=G("zone",`<path d="M${BX-L1-L2} ${BY}A${L1+L2} ${L1+L2} 0 0 1 ${BX+L1+L2} ${BY}H${BX+L1-L2}A${L1-L2} ${L1-L2} 0 0 0 ${BX-L1+L2} ${BY}z" fill="${C.green}" opacity=".22"/>`)+base+G("a","")+G("cup","")+t(1110,150,"",0.01);g.innerHTML+=G("tg",at(0,0,`<path d="M-24-34h48l-6 62h-36z" fill="${C.pink}" ${S(5)}/><path d="M24-24q26 0 20 22-6 14-24 12" fill="none" ${S(6)}/>`));const[z,a,tg]=q(g,"zone","a","tg");
 return(s,TT,m)=>{const X=900,Y=360;let tx=X,ty=Y;const far=m("far");if(far>=0){const u=e(far,1.2);tx=mix(X,1150,u);ty=mix(Y,250,u)}const one=m("one"),two=m("two");let[a1,b1]=ik(X,Y,-1),[a2,b2]=ik(X,Y,1);const r0=100*R,r1=-40*R;let h="";
  if(far>=0){const[f1,f2]=ik(tx,ty,-1);h=armS(fk(f1,f2))}else{const u=one<0?0:e(one,1.4);const p=fk(mix(r0,a1,u),mix(r1,b1,u));if(two>=0){const v=e(two,1.4);h+=armS(p,"#bfe6f5","#ffe9a8",'opacity=".75"')+armS(fk(mix(a1,a2,v),mix(b1,b2,v)))}else h=armS(p)}
  a.innerHTML=h;tr(tg,tx+(one>=0?0:0),ty);op(z,m("zone")*2)}});
const nose=D("ns",g=>{g.innerHTML=at(760,560,`<path d="M-110 90q0-120 110-120t110 120z" fill="${C.purple}" ${S(7)}/><circle cy="-130" r="100" fill="#ffd9b0" ${S(7)}/><path d="M-52-150q14 12 30 0M22-150q14 12 30 0" fill="none" ${S(7)}/><path d="M0-132q-16 26 4 28" fill="none" ${S(6)}/><path d="M-30-76q30 22 60 0" fill="none" ${S(7)}/>`)+G("h","");const h=q(g,"h")[0];return(s,TT,m)=>{const u=e(m("go")<0?0:m("go"),1.3),x=mix(1080,786,u),y=mix(520,448,u),ex=mix(1010,980,u),ey=mix(620,640,u);h.innerHTML=line([[860,580],[ex,ey],[x,y]],ink,52)+line([[860,580],[ex,ey],[x,y]],"#ffd9b0",38)+line([[x+6,y+2],[x-14,y-10]],ink,26)+line([[x+6,y+2],[x-14,y-10]],"#ffd9b0",15)}});
School.lesson({id:"robotics-hand",who:"bolt",pip:"Pip was sitting on the base of the robot arm.",
 goals:["How a robot knows where its hand is without looking","Why working backwards is harder","Why some places have two answers, and some have none"],
 words:[["Joint","A place where an arm can bend or turn."],["Forward kinematics","Working out where the hand is from the angles of the joints."],["Inverse kinematics","Working out the angles that will put the hand where you want it."],["Workspace","All the places an arm can reach."]],
 boss:["How many joints does a robot arm need to reach any point, from any direction?","Six. Three are needed to choose where the hand goes: left or right, up or down, near or far. Three more are needed to choose which way it points: tilt, turn and roll. Most factory robot arms have exactly six. Your own arm has seven between shoulder and wrist, so you can keep your hand still and still move your elbow."],
 next:{place:"robot-lab",text:"Set the angles yourself in the Arm Workshop."},
 scenes:[
 {title:"Touch your nose",bg:"paper",host:"bolt",items:[T("dr",760,280,"Self-opening door:\njust about a robot",64),P("ti",760,120,"Where is my hand?",84),nose],beats:[
  {say:"Did you decide about the shop door? It senses, it decides, and it acts. So it just about passes. But it only knows one trick, so some engineers say no.",show:["dr@=passes"]},
  {say:"Now, try something for me. Close your eyes, and touch the end of your nose.",hide:["dr"],show:["ti@0.05","ns@=Close"],mark:["go@=touch"],sfx:["pop@0.95"]},
  {say:"You didn't miss, did you? But you couldn't see your hand. So how did you know where it was?"},
  {say:"Your muscles and joints were quietly telling your brain how bent they were. And I do exactly the same thing. With numbers."}]},
 {title:"From angles to hand",bg:"paper",host:"bolt",items:[fwd,{id:"pip",type:"pip",x:628,y:614,scale:.45}],beats:[
  {say:"Here's one of my arms. It has a shoulder, an elbow, and a red fingertip. Each joint has a sensor that measures its angle.",show:["fw@0.02","pip@0.02"],mark:["an@=measures"],hide:["pip@0"]},
  {say:"If I change the shoulder, everything moves. If I change the elbow, only the last part moves.",mark:["p2@0.1","p3@=elbow"],sfx:["go@0.1","go@=elbow"],hide:["pip@0.05"]},
  {say:"Now, my bones never change length. So if you know the two angles, there's only one place my fingertip can be.",act:["hop@=only one"]},
  {say:"I start at the shoulder. I go along the first bone, turn by the elbow angle, and go along the second. And I know where my hand is, without looking.",mark:["out@=And I"],sfx:["ding@=And I"]},
  {say:"I redo that sum hundreds of times a second, so I always know.",mark:["wave@0.02"],dur:6}]},
 {title:"Now do it backwards",bg:"paper",host:"bolt",items:[back],beats:[
  {say:"But that isn't what I usually need. Usually, somebody says: Bolt, pass me that cup. I know where the hand should go. I need to find the angles.",show:["bk@0.3"]},
  {say:"That's the same puzzle backwards, and it's trickier. Here's one answer. It gets there with the elbow up.",mark:["one@=one answer"],sfx:["go@=one answer"]},
  {say:"But here's another. It's the same cup, and the same fingertip, with the elbow down!",mark:["two@=another"],sfx:["go@=another"]},
  {say:"Both are right, so I have to choose. Which one is closer to how my arm is now? Which one won't knock over the lamp?"}]},
 {title:"And sometimes there's no answer",bg:"paper",host:"bolt",items:[back],beats:[
  {say:"The green area shows everywhere I can reach. The outside edge is my arm at full stretch.",show:["bk@0"],mark:["one@0","zone@=green"]},
  {say:"Move the cup out here, and there's no answer at all. No clever sum will help. My arm just isn't long enough.",mark:["far@=out here"],sfx:["wrong@=no answer"]},
  {say:"There's a hole near my shoulder, too. My first bone is longer than my second, so I can't fold up small enough to touch it."},
  {say:"So inside the green there are two answers. On the edge there's exactly one. And outside, there are none."}]},
 {title:"You do this all day",bg:"outside",host:"bolt",items:[A("p",620,590,School.K.person(C.green,undefined,"M0-58l-26 30M0-58l24-26 22-20"),{scale:3,in:"fade"}),A("b",830,270,dot(0,0,44,C.orange,6)+`<path d="M-44 0H44M0-44V44M-32-31q24 31 0 62M32-31q-24 31 0 62" fill="none" ${S(4)}/>`,{in:"pop"})],beats:[
  {say:"Every time you catch a ball, your brain solves this backwards puzzle, with far more joints than I've got, and in less than a second.",show:["p@0.05","b@=ball"],sfx:["pop@=ball"]},
  {say:"Nobody taught you the sums. You practised, by waving your arms around when you were a baby. It looked silly, but it was research.",act:["hop@=research"]}]},
 {title:"The boss question",bg:"boss",host:"bolt",items:[School.K.boss(),T("w",760,280,"Angles to hand: one answer\nHand to angles: two, one or none",58,"#fff"),A("cu",860,440,`<path d="M-56-80h112l-14 146h-84z" fill="${C.pink}" ${S(7)}/><path d="M54-56q60 0 46 52-14 32-56 28" fill="none" ${S(10)}/>`,{in:"pop"}),{id:"a1",type:"arrow",x:600,y:440,to:[170,0]},{id:"a2",type:"arrow",x:860,y:210,to:[0,120]},{id:"a3",type:"arrow",x:1120,y:600,to:[-160,-90]}],beats:[
  {say:"From angles to hand, there's one answer. From hand to angles, there might be two, or one, or none.",show:["w@0.1"]},
  {say:"My arm in this lesson was flat, like a drawing. A real arm works in a real room. So here's your boss question.",hide:["w@=So"],show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"To reach any point, and to be able to come at it from any direction you like, how many joints does an arm need?",show:["cu@=point","a1@=any direction","a2@=any direction","a3@=any direction"]},
  {call:true,x:1130,y:260},
  {say:"Here's a hint. First count the ways you can move a cup. Then count the ways you can turn it."}]}]});
}
