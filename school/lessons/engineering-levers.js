/* E2. Cheating with levers. Force x distance balances about a pivot; work in = work out. Moving the Earth: 6 x 10^24 kg against 60 kg is a ratio of
   10^23, so 1 mm for the Earth is 10^20 m for the hand, over 10,000 light years. The biceps joins the forearm about 5 cm from the elbow,
   the hand is about 35 cm away, so holding a weight takes about 7 times its weight. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const piv=(x,y,k=1)=>at(x,y,`<path d="M0 0L44 76H-44z" fill="${C.orange}" ${S(6)}/>`,k);
const wt=(s,k=1,c="#7d8797")=>at(0,0,`<path d="M-62 0l12-74h100l12 74z" fill="${c}" ${S(6)}/><path d="M-16-74v-14h32v14" fill="none" ${S(6)}/>`+t(0,-22,s,38,"#fff"),k);
/* a seesaw: big weight near, small weight far */
const see=D("se",g=>{g.innerHTML=piv(760,460)+G("b",`<path d="M-330 0H330" ${S(24)}/><path d="M-330 0H330" ${S(15,C.wood)}/>`+range(7,i=>`<path d="M${(i-3)*100}-7v14" ${S(4)}/>`).join("")+G("L",at(0,-12,wt("30 kg",1.15)))+G("R",at(0,-12,wt("10 kg",.95,C.purple))))+G("n",t(760,620,"",54));const[b,L,R,n]=q(g,"b","L","R","n");
 return(s,TT,m)=>{const mv=e(m("mv"),1.6),lx=mix(-300,-100,mv);tr(L,lx,0);const a=m("r")<0?-9*e(m("in"),.6):mix(-9,0,e(m("mv"),1.7));tr(b,760,456,m("in")<0?0:a);op(L,m("in")*4);op(R,m("r0")*4);tr(R,300,0);n.firstChild.textContent=m("eq")>=0?"30 × 1 = 10 × 3":""}});
const carUp=D("cu",g=>{g.innerHTML=`<path d="M330 600H1280" ${S(5)}/>`+piv(470,524,1)+G("b",`<path d="M-90 0H700" ${S(22)}/><path d="M-90 0H700" ${S(13,C.wood)}/>`)+G("car",at(0,0,School.K.car(C.red),1))+G("hand",`<path d="M-18-70v44q-16-8-22 4l22 34q20 22 44 8 12-10 10-40l-4-50z" fill="#ffd9b0" ${S(5)}/>`+arrow(6,-150,6,-88,C.brick,11))+G("l1",t(430,385,"up 1 cm",50,C.brick))+G("l2",t(1040,385,"down 1 m",50,C.brick))+G("l0",t(760,680,"The long side is 100 times longer",46));const[b,car,h,l1,l2,l0]=q(g,"b","car","hand","l1","l2","l0");
 return(s,TT,m)=>{const p=e(m("push"),2.4),a=mix(-9,4,p);tr(b,470,520,a);const r=a*Math.PI/180;tr(car,392,520-78*Math.sin(r)-8+(-78*0),a*.35,.82);tr(h,470+690*Math.cos(r),520+690*Math.sin(r)-14);op(h,m("hand")*3);op(l1,m("l1")*3);op(l2,m("l2")*3);op(l0,m("l0")*3)}});
const earthL=D("el",g=>{g.innerHTML=G("b",`<path d="M-210 0H610" ${S(16)}/><path d="M-210 0H610" ${S(8,C.wood)}/>`+at(-150,-128,School.K.earth(118))+at(570,-8,School.K.person(C.purple),.8))+piv(640,470,.9);const b=q(g,"b")[0];return(s,TT)=>tr(b,640,466,-4+1.2*Math.sin(TT*1.5))});
const three=D("th",g=>{const L=(x,p,l,f,n,u)=>`<g class="k">`+at(x,360,`<path d="M-120 0H120" ${S(18)}/><path d="M-120 0H120" ${S(10,C.wood)}/><path d="M${p} 8l26 46h-52z" fill="${C.orange}" ${S(5)}/><rect x="${l-24}" y="-58" width="48" height="50" rx="6" fill="#7d8797" ${S(5)}/>${u?arrow(f,104,f,20,C.brick,10):arrow(f,-110,f,-16,C.brick,10)}`)+t(x,520,n,46)+`</g>`;g.innerHTML=L(500,0,-96,96,"Crowbar")+L(790,-110,-10,104,"Wheelbarrow",1)+L(1080,-110,96,-30,"Tweezers",1);const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*3))});
const armD=D("am",g=>{g.innerHTML=`<path d="M560 170V470" ${S(74)}/><path d="M560 170V470" ${S(62,"#ffd9b0")}/>`+G("bi",`<path d="M0 0" fill="none"/>`)+G("f",`<path d="M0 0H330" ${S(66)}/><path d="M0 0H330" ${S(54,"#ffd9b0")}/><circle cx="352" r="36" fill="#ffd9b0" ${S(6)}/>`+at(352,-24,wt("1 kg",.9,C.purple)))+dot(560,470,14,C.orange,5)+t(560,574,"Elbow",44)+G("n",t(690,130,"Pulls with about 7 kg",46,C.brick,"start")+`<path d="M680 136L622 250" ${S(5,C.brick)}/>`);const[bi,f,n]=q(g,"bi","f","n");return(s,TT,m)=>{const a=m("lift")<0?0:-32*e(m("lift"),1.5)*(1+.05*Math.sin(TT*3)),r=a*Math.PI/180,x=560+64*Math.cos(r)-10*Math.sin(r)*-1,y=470+64*Math.sin(r)-14,w=mix(24,38,-a/32);tr(f,560,470,a);bi.innerHTML=`<path d="M580 190Q${600+w} ${(190+y)/2} ${x} ${y}" fill="none" ${S(w+10)}/><path d="M580 190Q${600+w} ${(190+y)/2} ${x} ${y}" fill="none" ${S(w,"#e8706b")}/>`;op(n,m("n")*3)}});
const sciss=`<g fill="none"><path d="M-190-70L150 60M-190 70L150-60" ${S(28)}/><path d="M-190-70L150 60M-190 70L150-60" ${S(17,"#dfe4ee")}/><ellipse cx="194" cy="86" rx="56" ry="38" ${S(26)}/><ellipse cx="194" cy="86" rx="56" ry="38" ${S(15,C.red)}/><ellipse cx="194" cy="-86" rx="56" ry="38" ${S(26)}/><ellipse cx="194" cy="-86" rx="56" ry="38" ${S(15,C.red)}/></g>${dot(-6,0,13,C.yellow,5)}`;
const hexa=D("hx",g=>{const P1=range(6,i=>[760+150*Math.cos(i*Math.PI/3),370+150*Math.sin(i*Math.PI/3)]),b=(i,j,c)=>line([P1[i],P1[j]],ink,24)+line([P1[i],P1[j]],c,15);g.innerHTML=range(6,i=>b(i,(i+1)%6,C.pink)).join("")+G("x",b(0,2,C.yellow)+b(0,3,C.yellow)+b(0,4,C.yellow))+P1.map(p=>dot(p[0],p[1],13,"#dfe4ee",5)).join("");const x=q(g,"x")[0];return(s,TT,m)=>op(x,m("x")*3)});
School.lesson({id:"engineering-levers",who:"gizmo",pip:"Pip was sitting on the long end of the plank.",
 goals:["How a small push can lift something huge","What you have to pay for that","Where levers are hiding in your kitchen and in your arm"],
 words:[["Lever","A stiff bar that turns around a fixed point."],["Pivot","The point a lever turns around. It's also called a fulcrum."],["Force","A push or a pull."],["Work","Force times the distance you push. A simple machine can't give you more than you put in."]],
 boss:["Where is the lever in a pair of scissors?","There are two levers, and they share one pivot, which is the screw. You push on the handles and the blades push on the paper. That's why tough cardboard is easier to cut close to the screw: the blade's side of the lever is shorter there, so the force is bigger."],
 next:{place:"engineering",level:13,text:"Balance, prise and lift in the Lever Lab."},
 scenes:[
 {title:"One hand, one car",bg:"outside",host:"gizmo",items:[hexa,P("ti",760,170,"Cheating with levers",80),A("ca",760,560,School.K.car(C.red),{scale:2,in:"up"})],beats:[
  {say:"First, that wobbly hexagon. You needed three extra bars. They cut it into four triangles, and then nothing could move.",show:["hx@0.02"],mark:["x@=three"],sfx:["thud@=three"]},
  {say:"Today, I'm going to lift a car. A real one, that weighs a thousand kilograms. And I'll do it with one hand.",hide:["hx"],show:["ca@=lift a car","ti@=one hand"],sfx:["pop@=one hand"]},
  {say:"I'm not very strong. So I'm going to cheat. Well, it's not really cheating. It's engineering.",act:["hop@=engineering"]}]},
 {title:"The seesaw deal",bg:"paper",host:"gizmo",items:[see],beats:[
  {say:"Let's start with a seesaw. It's just a plank, and a point it turns around, called the pivot.",show:["se@0.05"]},
  {say:"Thirty kilograms on this end. Down it goes.",mark:["in@0.1"],sfx:["thud@0.3"]},
  {say:"Now ten kilograms on the other end. It isn't enough. But look what happens if I slide the heavy one closer to the middle.",mark:["r0@=ten","r@=slide","mv@=slide"],sfx:["pop@=ten","whoosh@=slide"],dur:9},
  {say:"They balance! What matters is the weight times how far it is from the pivot. Thirty times one step is the same as ten times three steps.",mark:["eq@=Thirty"],sfx:["ding@=Thirty"]},
  {say:"So being far away from the pivot is as good as being heavy."}]},
 {title:"Up goes the car",bg:"outside",host:"gizmo",items:[carUp,{id:"pip",type:"pip",x:1000,y:404,scale:.5}],beats:[
  {say:"So here's my plan. I need a very long, very stiff plank. The car sits near the pivot. I stand a long, long way from it.",show:["cu@0.05"],mark:["hand@=I stand"],hide:["pip@=I stand"]},
  {say:"My side is a hundred times longer. That makes my push a hundred times bigger. So to lift a thousand kilograms, I only need to push as hard as ten.",mark:["l0@=hundred"]},
  {say:"And up it goes!",mark:["push@=up"],sfx:["whoosh@=up"],dur:4},
  {say:"But did you see the catch? To lift the car by one centimetre, I had to push my end down by a whole metre.",mark:["l1@=one centimetre","l2@=a whole metre"],sfx:["pop@=one centimetre","pop@=a whole metre"]},
  {say:"That's the deal with every lever. You get more force, and you pay for it with distance. Multiply the two together, and both sides come out the same."},
  {say:"There's no such thing as a free lift.",act:["shake@0.2"]}]},
 {title:"Moving the world",bg:"space",host:"gizmo",items:[earthL,T("c",800,170,"“Give me a place to stand,\nand I will move the Earth.”",52,C.yellow),T("d",800,640,"More than 10,000 light years",50,"#fff")],beats:[
  {say:"A Greek engineer called Archimedes was so pleased with levers that he said: give me a place to stand, and I will move the Earth.",show:["el@0.3","c@=give me"]},
  {say:"He was right! The lever would work. But I've done the sums on the distance."},
  {say:"To lift the Earth by one millimetre, his end of the lever would have to travel more than ten thousand light years. He'd need a lot of sandwiches.",show:["d@=more than ten"],sfx:["ding@=more than ten"]}]},
 {title:"Levers in disguise",bg:"paper",host:"gizmo",items:[three],beats:[
  {say:"Levers come in three kinds. The red arrow is your push. With a crowbar, the pivot is in the middle.",show:["th@0.1"],mark:["k0@=crowbar"],sfx:["pop@=crowbar"]},
  {say:"With a wheelbarrow, the load is in the middle and the wheel is the pivot. You lift the handles a long way, and the heavy part rises a little.",mark:["k1@=wheelbarrow"],sfx:["pop@=wheelbarrow"]},
  {say:"And with tweezers, you squeeze in the middle. That's the deal in reverse! You lose force, but the tips move further than your fingers do.",mark:["k2@=tweezers"],sfx:["pop@=tweezers"]}]},
 {title:"The one you're wearing",bg:"paper",host:"gizmo",items:[armD],beats:[
  {say:"And you're wearing one of those right now. Your elbow is a pivot. The muscle that bends your arm is joined on just next to it.",show:["am@0.3"],mark:["lift@=bends"]},
  {say:"So to hold up one kilogram, that muscle has to pull about seven times harder. It sounds like a terrible design!",mark:["n@=seven"],sfx:["pop@=seven"]},
  {say:"But the muscle only shortens a tiny bit, and your hand swings a long way, very fast. That's why you can throw a ball."}]},
 {title:"The boss question",bg:"boss",host:"gizmo",items:[School.K.boss(),A("sc",760,370,sciss,{in:"pop"})],beats:[
  {say:"More force or more distance. You choose, but you never get both. Now, the boss question!",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Here's a pair of scissors. Where's the lever? Where's the pivot?",show:["sc@0.02"]},
  {call:true,x:1130,y:330},
  {say:"And why is thick cardboard easier to cut close to the screw? If you've got some scissors, go and feel it for yourself."}]}]});
}
