/* R3. Eyes made of echoes: distance = speed x time / 2, with sound at about 343 m/s in air at 20 C. 1 m away gives 2/343 s = 5.8 thousandths of a second.
   Light covers the same trip in under 7 billionths of a second. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,cast}=School.K,PI=Math.PI;
const bolt=(x,y,k)=>at(x-60*k,y-70*k,School.CAST.bolt.svg(),k);
const arcs=(cls,c)=>G(cls,range(4,i=>`<path class="w" fill="none" ${S(8,c)}/>`).join(""));
const arc=(x,y,r,d)=>{const a=.5;return`M${(x+d*r*Math.cos(a)).toFixed(1)} ${(y-r*Math.sin(a)).toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${d>0?1:0} ${(x+d*r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}`};
/* a ping crosses to the wall and comes back; the clock is slowed down a thousand times */
const ping=D("pg",g=>{g.innerHTML=G("wall",`<rect x="0" y="180" width="46" height="400" fill="${C.brick}" ${S(6)}/>`+range(6,i=>`<path d="M0 ${240+i*60}h46" ${S(4)}/>`).join(""))+`<path d="M340 582H1240" ${S(6)}/>`+bolt(470,470,1.5)+win(0,0,1280,720,arcs("o",C.purple)+arcs("b",C.green))+G("ck",box(660,86,410,86,"#fff",16,5)+t(865,146,"",50))+G("ds",`<path d="M580 630H1118M580 612v36M1118 612v36" ${S(6)}/>`+t(850,690,"How far?",48));const[wall,o,b,ck,ds]=q(g,"wall","o","b","ck","ds"),os=[...o.children],bs=[...b.children],X=560,WX=1120;
 return(s,TT,m)=>{tr(wall,WX,0);const p=m("go"),dur=4.4,u=p<0?-1:cl(p/dur),L=WX-X,d=u*2*L;os.forEach((w,i)=>{const r=d-i*20;w.setAttribute("d",arc(X-60,440,Math.max(4,r+60),1));op(w,u>=0&&r>0&&r<L?1-i*.2:0)});bs.forEach((w,i)=>{const r=2*L-(d-i*20);w.setAttribute("d",arc(X-60,440,Math.max(4,r+60),1).replace(/ 0 0 1 /," 0 0 1 "));op(w,u>=0&&d-i*20>L&&r>0&&u<1?1-i*.2:0)});op(ck,m("ck")*3);ck.querySelector("text").textContent=(u<0?0:5.83*u).toFixed(1)+" thousandths";op(ds,m("ds")*3)}});
const eq=D("eq",g=>{g.innerHTML=G("a",t(780,190,"distance = speed × time ÷ 2",64,"#fff"))+G("b",t(780,330,"343 × 0.00583 ÷ 2",64,"#fff"))+G("c",t(780,460,"= 1 metre",84,C.yellow));const[a,b,c]=q(g,"a","b","c");return(s,TT,m)=>{op(a,m("a")*3);op(b,m("b")*3);op(c,m("c")*3)}});
const bat=`<g><path d="M0-6Q-50-70-130-44-104-24-106 6-76-10-58 14-34-2-14 24z" fill="#5a4a6e" ${S(5)}/><path d="M0-6Q50-70 130-44 104-24 106 6 76-10 58 14 34-2 14 24z" fill="#5a4a6e" ${S(5)}/><ellipse cy="8" rx="24" ry="30" fill="#7a6890" ${S(5)}/><path d="M-18-16l-4-28 18 16M18-16l4-28-18 16" fill="#7a6890" ${S(5)}/><circle cx="-8" cy="0" r="4" fill="#fff"/><circle cx="8" cy="0" r="4" fill="#fff"/></g>`;
const moth=`<path d="M0 0q-30-34-40-4 6 24 40 4 34 20 40-4-10-30-40 4z" fill="#e8d6a8" ${S(4)}/><path d="M0-10v24" ${S(7)}/>`;
const batD=D("bt",g=>{g.innerHTML=G("w",arcs("o",C.yellow))+G("m",moth)+G("b",at(0,0,bat,1.2));const[m1,b]=q(g,"m","b"),w=qa(g,"w").filter(x=>x.tagName==="path");return(s,TT,m)=>{const x=mix(480,740,(TT%6)/6),y=330+30*Math.sin(TT*5);tr(b,x,y,0);tr(m1,1060,360+14*Math.sin(TT*9));w.forEach((p,i)=>{const r=60+((TT*340+i*110)%330);p.setAttribute("d",arc(x+30,y,r,1));op(p,1-r/400)})}});
/* three walls: flat, slanted, soft */
const walls=D("wl",g=>{const row=(y,w,n)=>`<g class="r">${bolt(440,y+10,.75)}${w}${t(965,y+16,n,42,ink,"start")}<path class="o" d="M500 ${y}H830" fill="none" ${S(9,C.purple)} stroke-dasharray="16 14"/><path class="b" fill="none" ${S(9,C.green)} stroke-dasharray="16 14"/></g>`;g.innerHTML=row(170,box(842,100,34,140,C.brick,4,6),"Clear echo")+row(370,at(858,370,box(-17,-74,34,148,C.brick,4,6),1,22),"Bounces away")+row(570,`<rect x="838" y="500" width="90" height="140" rx="40" fill="${C.pink}" ${S(6)}/><path d="M866 530v80M898 530v80" ${S(4)}/>`,"?");
 const rs=qa(g,"r"),B1=["M826 192H500","M826 370L690 238","M826 592H700"];return(s,TT,m)=>rs.forEach((r,i)=>{op(r,m("r"+i)*3);const o=r.querySelector(".o"),b=r.querySelector(".b");o.setAttribute("stroke-dashoffset",(-TT*90).toFixed(1));b.setAttribute("d",B1[i]);b.setAttribute("stroke-dashoffset",(-TT*90).toFixed(1));op(b,i===2?0:m("e"+i)*3)})});
const park=D("pk",g=>{g.innerHTML=`<path d="M340 560H1240" ${S(6)}/>`+box(1130,380,50,180,"#9aa4bf",4,6)+G("w",arcs("o",C.purple))+G("c",at(0,0,School.K.car(C.blue),1.5))+G("n",t(760,200,"",84,C.brick));const[c,n]=q(g,"c","n"),w=qa(g,"w").filter(x=>x.tagName==="path");return(s,TT,m)=>{const u=e(m("go"),6),x=mix(560,930,u),gap=1130-x-168;tr(c,x,556);w.forEach((p,i)=>{const r=20+((TT*200+i*50)%Math.max(60,gap));p.setAttribute("d",arc(x+130,500,r+20,1));op(p,r<gap?1-r/420:0)});const per=mix(.9,.16,u);n.firstChild.textContent=(TT%per)<per*.5?"beep":""}});
School.lesson({id:"robotics-echoes",who:"bolt",pip:"Pip was riding on top of the parked car.",
 goals:["How to measure distance with a stopwatch and a sound","Why you have to divide by two","When echoes give the wrong answer"],
 words:[["Echo","A sound that has bounced off something and come back."],["Ultrasound","Sound that's too high for people to hear."],["Echolocation","Finding things by listening to echoes. Bats and dolphins do it."],["Speed of sound","About 343 metres every second in air at room temperature."]],
 boss:["Why does a soft cushion confuse an echo sensor?","Soft, squashy things soak up sound. The sound goes in between the fibres, wobbles them, and turns into a tiny bit of heat. Very little comes back, so the sensor hears silence and may decide there's nothing there at all. That's why robots usually carry more than one kind of sensor."],
 next:{place:"robot-lab",text:"Try out my sensors at the Sensor Station."},
 scenes:[
 {title:"Lights out",bg:"space",host:"bolt",items:[T("six",760,280,"3 to move + 3 to turn = 6 joints",62,"#fff"),P("ti",760,190,"Eyes made of echoes",88,C.yellow),T("q",760,420,"Where is the wall?",60,"#fff")],beats:[
  {say:"First, the joints. A robot arm needs six. Three to put the hand anywhere in the room, and three more to point it any way you like.",show:["six@=Three"]},
  {say:"Now, somebody has turned the lights out. It's completely dark, and there's a wall in here somewhere.",hide:["six"],show:["ti@0.05","q@=wall"],sfx:["thud@0.05"]},
  {say:"I could roll along slowly until I hit it. But I've already met one chair this week.",act:["shake@=chair"]},
  {say:"So instead, I'm going to ask the wall where it is. Hello, wall!"}]},
 {title:"Ping!",bg:"paper",host:"bolt",items:[ping],hostAt:"left",beats:[
  {say:"I make a tiny click. It's so high that people can't hear it. The sound travels to the wall, bounces, and comes back. An echo!",show:["pg@0.02"],mark:["go@=The sound","ds@=wall"],sfx:["tick@=The sound","ding@0.95"],dur:8.5},
  {say:"While it's travelling, I run a stopwatch. This is slowed down about a thousand times, so that you can see it.",mark:["ck@0.05","go@=This"],sfx:["tick@=This"],dur:8.5},
  {say:"It took just under six thousandths of a second. You couldn't even start to blink in that time."},
  {say:"But I know something useful. Sound always travels at about the same speed: three hundred and forty-three metres every second."}]},
 {title:"The sum",bg:"board",host:"bolt",items:[eq],beats:[
  {say:"So the distance is the speed, multiplied by the time. And then I divide by two.",show:["eq@0"],mark:["a@=distance"]},
  {say:"Why two? Because the sound made the trip twice! Once to get there, and once to get back. I only want to know how far it is one way.",act:["hop@=twice"]},
  {say:"Put the numbers in, and the wall is one metre away. I measured it with my ears!",mark:["b@=numbers","c@=one metre"],sfx:["ding@=one metre"]},
  {say:"You can do this, too. When you see lightning, count the seconds until the thunder. Every three seconds is about one kilometre."},
  {say:"There's no halving that time, because the thunder only has to come one way."}]},
 {title:"Who thought of it first?",bg:"space",host:"bolt",items:[batD,T("b",800,150,"Bats got there first",64,C.yellow)],beats:[
  {say:"I'd love to say that robots invented this. But bats have been doing it for around fifty million years.",show:["bt@=bats","b@=bats"]},
  {say:"A hunting bat squeaks faster and faster as it gets close, so that its picture of the moth is always fresh."},
  {say:"Dolphins do it underwater. And the moths? Some of them can hear the bat coming, and drop out of the sky."}]},
 {title:"In the car park",bg:"outside",host:"bolt",items:[park,{id:"pip",type:"pip",x:560,y:410,scale:.5}],beats:[
  {say:"And you've probably heard one of my relatives. Many cars have little echo sensors in the bumper.",show:["pk@0.05","pip@0.05"],hide:["pip@0"]},
  {say:"They ping, and listen, and work out the gap. The closer the wall, the faster the beeps.",mark:["go@0.05"],hide:["pip@0.03"],sfx:["tick@0.1","tick@0.3","tick@0.45","tick@0.58","tick@0.68","tick@0.76","tick@0.83","tick@0.89"],dur:7}]},
 {title:"When echoes lie",bg:"paper",host:"bolt",items:[walls],beats:[
  {say:"It isn't perfect, though. A flat wall sends the sound straight back. Lovely.",show:["wl@0"],mark:["r0@=flat","e0@=straight"]},
  {say:"But a slanted wall bounces it off to the side, like a ball. I hear nothing, so I might think there's nothing there.",mark:["r1@=slanted","e1@=bounces"],sfx:["wrong@=nothing there"]},
  {say:"That's a dangerous mistake for a robot to make. No echo doesn't always mean no wall."},
  {say:"So good robots don't trust one sense alone. We use echoes, and cameras, and bumpers, and sometimes laser light, which works the same way but nearly a million times faster."}]},
 {title:"The boss question",bg:"boss",host:"bolt",items:[School.K.boss(),A("cu",760,400,`<rect x="-150" y="-110" width="300" height="220" rx="70" fill="${C.pink}" ${S(8)}/><path d="M-90-60q90 50 180 0M-90 60q90-50 180 0" fill="none" ${S(5)}/><circle r="12" fill="#fff" ${S(5)}/>`,{in:"pop"})],beats:[
  {say:"Speed, times time, divided by two. That's all it takes to see in the dark. Now, your boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Here's a big, soft cushion, right in front of me. It's flat, and it's facing me. But my echo sensor hardly notices it. Why?",show:["cu@=cushion"],sfx:["pop@=cushion"]},
  {call:true,x:1110,y:330},
  {say:"Think about how a room sounds when it's empty, and how it sounds with carpets and curtains in it."}]}]});
}
