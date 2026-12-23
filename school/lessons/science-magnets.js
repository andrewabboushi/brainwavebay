/* S7. The invisible push. Orsted, 1820: a current turns a compass. Faraday, 1831: a changing magnetic field drives a current.
   Maxwell, 1860s: light is an electromagnetic wave. Lenz's law slows a magnet in a copper pipe. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
const needle=r=>`<path d="M0 ${-r}L${r*.22} 0H${-r*.22}z" fill="${C.red}" ${S(3)}/><path d="M0 ${r}L${r*.22} 0H${-r*.22}z" fill="#fff" ${S(3)}/>`;
const compass=(r)=>dot(0,0,r,"#fff7e0",6)+G("nd",needle(r*.8))+dot(0,0,5,ink,0);
const battery=`<rect x="-80" y="-34" width="140" height="68" rx="8" fill="${ink}"/><rect x="0" y="-34" width="60" height="68" fill="${C.orange}"/><rect x="60" y="-14" width="16" height="28" fill="#c6cddd" ${S(4)}/><rect x="-80" y="-34" width="140" height="68" rx="8" fill="none" ${S(6)}/>`;
const bar=(w=220,h=64)=>`<rect x="${-w/2}" y="${-h/2}" width="${w/2}" height="${h}" fill="#4c7dff"/><rect y="${-h/2}" width="${w/2}" height="${h}" fill="${C.red}"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="6" fill="none" ${S(6)}/>${t(-w/4,16,"S",46,"#fff")}${t(w/4,16,"N",46,"#fff")}`;
/* Orsted's bench: the wire runs over a compass that points north */
const desk=D("dk",g=>{g.innerHTML=at(780,350,compass(120))+`<path d="M780 120V580" ${S(14)}/><path d="M780 120V580" ${S(8,"#d98a4a")}/><path d="M780 580H480V460M480 390V120H780" fill="none" ${S(14)}/><path d="M780 580H480V460M480 390V120H780" fill="none" ${S(8,"#d98a4a")}/>`+at(480,425,battery,.8,-90)+G("fl",range(14,()=>dot(0,0,8,C.yellow,3)).join(""))+t(960,250,"",44)+G("l1",t(1080,350,"Current off",50))+G("l2",t(1080,350,"Current on",50,C.brick));const nd=q(g,"nd")[0],fs=[...q(g,"fl")[0].children],[l1,l2]=q(g,"l1","l2"),pth=[[480,120],[780,120],[780,580],[480,580],[480,120]],L=[300,460,300,460],Tt=1520;
 return(s,TT,m)=>{const on=m("on"),off=m("off");let k=on<0?0:1-Math.exp(-on*2.2)*Math.cos(on*7);if(off>=0)k=Math.exp(-off*1.6)*Math.cos(off*6);const live=on>=0&&off<0;nd.setAttribute("transform",`rotate(${(72*k).toFixed(1)})`);op(l1,live?0:1);op(l2,live?1:0);fs.forEach((f,i)=>{let d=(TT*170+i*Tt/14)%Tt,j=0;while(d>L[j]){d-=L[j];j++}const u=d/L[j];f.setAttribute("cx",mix(pth[j][0],pth[j+1][0],u).toFixed(1));f.setAttribute("cy",mix(pth[j][1],pth[j+1][1],u).toFixed(1));op(f,live?1:0)})}});
/* looking along a wire: rings of field with compasses round it */
const rings=D("rg",g=>{const O=[760,370];g.innerHTML=[70,130,200].map(r=>`<circle class="r" cx="${O[0]}" cy="${O[1]}" r="${r}" fill="none" ${S(6,"#4c7dff")} stroke-dasharray="22 16"/>`).join("")+dot(O[0],O[1],30,"#d98a4a",7)+G("up",dot(O[0],O[1],9,ink,0))+G("dn",`<path d="M${O[0]-14} ${O[1]-14}l28 28m0-28l-28 28" ${S(7)}/>`)+range(8,i=>at(O[0]+265*Math.cos(i*PI/4),O[1]+265*Math.sin(i*PI/4)*.98,`<g class="cp">${compass(34)}</g>`)).join("");const rs=qa(g,"r"),nd=qa(g,"nd"),[up,dn]=q(g,"up","dn");
 return(s,TT,m)=>{const f=e(m("flip"),1),on=e(m("on"),.9),dir=1-2*f;rs.forEach(r=>{r.setAttribute("stroke-dashoffset",(TT*60*dir).toFixed(1));op(r,on)});op(up,f<.5?1:0);op(dn,f<.5?0:1);nd.forEach((n,i)=>{/* current towards us: the field runs anticlockwise, so a needle at angle a (clockwise from the right) turns by a */const w=i*45;n.setAttribute("transform",`rotate(${mix(0,((w+540)%360)-180,on)+180*f*on})`)})}});
/* iron core, coil, scrap */
const crane=D("cr",g=>{g.innerHTML=`<path d="M760 90V150" ${S(12)}/>`+box(700,150,120,190,"#9aa4bf",10,6)+range(6,i=>`<path d="M688 ${172+i*28}q72 22 144 0" fill="none" ${S(16)}/><path d="M688 ${172+i*28}q72 22 144 0" fill="none" ${S(9,"#d98a4a")}/>`).join("")+G("gl",range(3,i=>`<path d="M${650-i*36} ${250-i*10}q-20 60 40 120M${870+i*36} ${250-i*10}q20 60 -40 120" fill="none" ${S(6,"#4c7dff")}/>`).join(""))+range(12,i=>`<g class="n">${i%3?`<path d="M-24 0h40" ${S(10)}/><path d="M-24-8v16" ${S(8)}/><path d="M-22 0h38" ${S(5,"#c6cddd")}/>`:`<circle r="14" fill="none" ${S(13)}/><circle r="14" fill="none" ${S(6,"#c6cddd")}/>`}</g>`).join("")+`<path d="M420 604H1140" ${S(7)}/>`;const ns=qa(g,"n"),gl=q(g,"gl")[0];
 return(s,TT,m)=>{const on=m("on"),off=m("off"),live=on>=0&&off<0;op(gl,live?1:0);ns.forEach((n,i)=>{const X=560+i*36,Y=584,tx=704+(i%6)*22,ty=354+(i/6|0)*26;let u=on<0?0:cl((on-rnd(i)*.4)/.35);let x=mix(X,tx,u*u),y=mix(Y,ty,u*u),a=i*67*(1-u)+i*30;if(off>=0){const d=cl((off-rnd(i)*.15)/.5);x=mix(tx,X,d);y=mix(ty,Y,d*d)}tr(n,x,y,a)})}});
const dom=D("dm",g=>{g.innerHTML=box(440,180,640,360,"#c6cddd",12,6)+range(32,i=>`<g class="k">${arrow(-24,0,28,0,C.brick,7)}</g>`).join("");const ks=qa(g,"k");return(s,TT,m)=>{const u=e(m("al"),1.6);ks.forEach((k,i)=>tr(k,500+(i%8)*74,230+(i/8|0)*88,(1-u)*(rnd(i)*360-180)+4*Math.sin(TT*3+i)))}});
/* a magnet and a coil with a meter */
const farad=D("fd",g=>{g.innerHTML=range(7,i=>`<path d="M${640+i*26} 200q-34 90 0 180" fill="none" ${S(15)}/><path d="M${640+i*26} 200q-34 90 0 180" fill="none" ${S(8,"#d98a4a")}/>`).join("")+G("mg",bar(230,70))+range(7,i=>`<path d="M${640+i*26} 200q34 90 0 180" fill="none" ${S(15)}/><path d="M${640+i*26} 200q34 90 0 180" fill="none" ${S(8,"#e9a468")}/>`).join("")+`<path d="M640 380V470H1010M796 380V430H1090V470" fill="none" ${S(7)}/>`+`<path d="M940 590a110 110 0 0 1 220 0z" fill="#fff7e0" ${S(7)}/>`+range(7,i=>{const a=(-60+i*20)*PI/180;return`<path d="M${1050+92*Math.sin(a)} ${590-92*Math.cos(a)}L${1050+78*Math.sin(a)} ${590-78*Math.cos(a)}" ${S(5)}/>`}).join("")+G("nd",`<path d="M0 0V-82" ${S(8,C.brick)}/>`)+dot(1050,590,12,ink,0);const[mg,nd]=q(g,"mg","nd");
 return(s,TT,m)=>{const mv=m("mv");let x=1060,v=0;if(m("rest")>=0&&mv<0)x=718;if(mv>=0){const w=2.6;x=718+190*(1-Math.cos(mv*w))*.5*1.6;v=Math.sin(mv*w)}if(m("in")>=0&&m("rest")<0){x=mix(1060,718,e(m("in"),1));v=m("in")<1?-Math.sin(m("in")*PI):0}tr(mg,x,290);tr(nd,1050,590,58*v)}});
const gen=D("gn",g=>{g.innerHTML=[-1,1].map(s=>range(6,i=>`<path d="M${620+s*190+i*16-40} 200v210" ${S(13)}/><path d="M${620+s*190+i*16-40} 200v210" ${S(7,"#d98a4a")}/>`).join("")).join("")+G("mg",bar(230,66))+dot(620,305,12,ink,0)+`<path d="M930 440H1230M930 300V580" ${S(5)}/><path class="w" fill="none" ${S(9,C.brick)}/>`+at(1080,230,"",1)+G("b1",at(1080,210,School.K.bulb(1),1))+G("b0",at(1080,210,School.K.bulb(0),1))+t(620,500,"Spin the magnet",46)+t(1040,640,"Current, back and forth",42);const[mg,b1]=q(g,"mg","b1"),w=g.querySelector(".w");return(s,TT)=>{const a=TT*200;tr(mg,620,305,a);w.setAttribute("d","M"+range(75,i=>`${930+i*4} ${(440-90*Math.sin(TT*3.49-(74-i)*.12)).toFixed(1)}`).join("L"));op(b1,.35+.65*Math.abs(Math.sin(TT*3.49)))}});
const pipe=D("pp",g=>{const row=(x,n)=>`<g>${`<path d="M${x-54} 236V600M${x+54} 236V600" ${S(24)}/><path d="M${x-54} 236V600M${x+54} 236V600" ${S(13,"#d98a4a")}/>`}${t(x,668,n,44,"#fff")}</g>`;g.innerHTML=row(600,"A stone")+row(920,"A magnet")+G("st",`<path d="M-26-18l22-14 28 10 6 26-20 20-32-4-10-20z" fill="#9aa4bf" ${S(5)}/>`)+G("mg",at(0,0,bar(80,44).replace(/<text.*?<\/text>/g,""),1,90));const[a,b]=q(g,"st","mg");return(s,TT,m)=>{const d=m("go"),u=d<0?0:d;tr(a,600,Math.min(570,196+u*u*620));tr(b,920,Math.min(560,196+(u<.15?u*u*620:14+(u-.15)*72)))}});
School.lesson({id:"science-magnets",who:"fizz",pip:"Pip was hanging from the big electromagnet.",
 goals:["How electricity makes magnetism","How magnetism makes electricity","Why they're two sides of the same thing"],
 words:[["Current","Electric charge on the move."],["Magnetic field","The space around a magnet or a current where it can push and pull."],["Electromagnet","A magnet made with a coil of wire. It only works while current flows."],["Induction","Making a current by changing a magnetic field."],["Generator","A machine that turns movement into electricity."]],
 boss:["Drop a magnet down a copper pipe. Copper isn't magnetic, but the magnet floats down slowly. Why?","As the magnet falls, the magnetic field in each part of the pipe changes, and that drives electric currents round and round in the copper. Those currents make their own magnetic field, which pushes back against the falling magnet. The faster it falls, the harder it's pushed, so it settles at a slow, steady speed."],
 next:{place:"science",level:13,text:"Push and pull things in the Magnet Lab."},
 scenes:[
 {title:"A very important twitch",bg:"space",host:"fizz",items:[A("mo",760,360,School.K.moon(140),{in:"fade"}),T("bl",760,580,"No air, so no blue",56,C.yellow)],beats:[
  {say:"The sky on the Moon is black, even at noon. There's no air up there, so there's nothing to scatter the blue.",show:["mo@0.02","bl@=no air"]},
  {say:"Now, let me take you to a classroom in Denmark, in 1820."}]},
 {title:"The compass that moved",bg:"lab",host:"fizz",items:[P("ti",800,60,"The invisible push",66),desk],beats:[
  {say:"A teacher called Hans Christian {Ørsted|/ˈɜːstɛd/} is showing his students some electricity. There happens to be a compass lying near the wire.",show:["dk@0.05"]},
  {say:"He switches the current on.",mark:["on@=on"],sfx:["tick@=on"],dur:4},
  {say:"The needle swings round! Nothing touched it. There's no magnet in the wire. It's only copper, with electricity running through it.",act:["hop@0.05"]},
  {say:"He switches it off, and the needle swings back.",mark:["off@=off"],sfx:["tick@=off"]},
  {say:"Until that day, everybody thought that electricity and magnets were two separate things. That little twitch proved everybody wrong."}]},
 {title:"Rings around a wire",bg:"paper",host:"fizz",items:[rings],beats:[
  {say:"Let's look along the wire, so the current is coming straight towards us. I'll put compasses all the way round it.",show:["rg@0.1"]},
  {say:"With the current on, they line up in a circle! The push goes round and round the wire. We call that a magnetic field.",mark:["on@=on"],sfx:["ding@=circle"]},
  {say:"Send the current the other way, and every single needle turns round.",mark:["flip@=other way"],sfx:["whoosh@=other way"]},
  {say:"So here's rule number one. Moving electric charge makes a magnetic field."}]},
 {title:"Coil it up",bg:"lab",host:"fizz",items:[crane,School.K.pip(798,136,.5)],beats:[
  {say:"One wire is quite a weak magnet. But wind it into a coil, and all the little pushes add up. Put some iron in the middle, and it gets much, much stronger.",show:["cr@0.05","pip@=iron"]},
  {say:"This is an electromagnet. Switch it on.",mark:["on@=on"],sfx:["go@=on"],dur:4},
  {say:"And switch it off.",mark:["off@=off"],sfx:["thud@0.85"],dur:3},
  {say:"That's the clever part. You can't switch off a fridge magnet! Scrapyards use these to pick up whole cars, and then let them go."}]},
 {title:"What about ordinary magnets?",bg:"paper",host:"fizz",items:[dom],beats:[
  {say:"But a fridge magnet isn't plugged in. So where's its moving charge? It's inside the atoms.",show:["dm@=inside"]},
  {say:"Every electron behaves like a tiny magnet. In most materials they point all over the place, and they cancel each other out."},
  {say:"In iron, they can be made to line up. When enough of them agree, you've got a magnet.",mark:["al@=line up"],sfx:["ding@=line up"]}]},
 {title:"Now run it backwards",bg:"lab",host:"fizz",items:[farad],beats:[
  {say:"In London, Michael Faraday wondered if it worked the other way. Electricity makes magnetism. So could a magnet make electricity?",show:["fd@=other way"]},
  {say:"He put a magnet inside a coil, and looked at the meter. Nothing. It sat there, doing nothing, for as long as he liked.",mark:["in@=put","rest@=Nothing"],sfx:["wrong@=Nothing"]},
  {say:"It took him years to spot the trick. In 1831, he saw that the magnet has to move!",mark:["mv@=move"],sfx:["ding@=move"],act:["hop@=move"],dur:9},
  {say:"Push it in, and the current goes one way. Pull it out, and it goes the other way. Hold it still, and it stops."},
  {say:"So here's rule number two. A changing magnetic field makes a current. That's called induction."}]},
 {title:"Lighting up the world",bg:"paper",host:"fizz",items:[gen],beats:[
  {say:"And if you spin the magnet, it never stops changing. So the current never stops coming. You've built a generator!",show:["gn@0.1"],sfx:["ding@=generator"]},
  {say:"Nearly all of our electricity is made like this. Wind, falling water, or steam pushes something round, and it spins magnets past coils of wire."},
  {say:"Solar panels are the big exception. They do it with light, and no moving parts at all."}]},
 {title:"Two sides of one coin",bg:"board",host:"fizz",items:[P("a",760,170,"Electricity makes magnetism",60,"#fff"),P("b",760,270,"Magnetism makes electricity",60,"#fff"),P("c",760,440,"Together, they make light",68,C.yellow)],beats:[
  {say:"So each of them can make the other. Around 1860, James Clerk Maxwell wrote all of this down as mathematics, and found a surprise.",show:["a@0.05","b@=other"]},
  {say:"A changing electric field makes a magnetic one. That makes another electric one. And so on. They keep each other going, as a wave, through empty space."},
  {say:"He worked out how fast that wave should go. It was the speed of light. It was light!",show:["c@=It was light"],sfx:["ding@=It was light"],act:["spin@=It was light"]}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[School.K.boss(),pipe],beats:[
  {say:"It all began with a twitchy compass. Now, a boss question that looks like a magic trick.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Here are two copper pipes. Copper isn't magnetic. A magnet won't stick to it. I'm going to drop a stone down one, and a magnet down the other.",show:["pp@0.02"]},
  {say:"Ready? Go!",mark:["go@=Go"],sfx:["go@=Go","thud@0.35"],dur:6.6},
  {say:"The stone falls straight through. The magnet drifts down, as if the pipe were full of honey. Why?"},
  {call:true,x:1140,y:330},
  {say:"You need both of the rules for this one. Start with this: what does the pipe feel, when a magnet goes past?"}]}]});
}
