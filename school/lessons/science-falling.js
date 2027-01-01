/* S2. The great falling contest. Sources: Apollo 15 hammer and feather drop (NASA NSSDC); Galileo, Two New Sciences (PBS NOVA) */
{
const INK="#1f2a44";
const HAMMER=`<rect x="-9" y="-26" width="18" height="104" rx="7" fill="#c98a4b" stroke="${INK}" stroke-width="5"/><path d="M-46-58h70q22 4 26 24h-20v8h-76z" fill="#8d96ab" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-36-48h48" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
const FEATHER=`<path d="M-6 66Q-4 10 12-52" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-3 40C-44 26-36-30 14-66 44-26 40 22-3 40z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-2 36Q2-8 12-50M0 18l-22-8M2 0l-22-12M4-16l-14-14M0 18l24-10M3 0l24-14M6-18l18-14" stroke="#9aa4bf" stroke-width="4" fill="none" stroke-linecap="round"/>`;
/* two things held on a beam and let go together; how[i](t) gives [x shift, y, turn] */
const drop=(xs,arts,how,floor,opt={})=>({make(g,k){
  g.innerHTML=(opt.beam===false?"":`<path d="M${xs[0]-150} 116H${xs[1]+150}" stroke="#7a4a24" stroke-width="22" stroke-linecap="round"/><path d="M${xs[0]-150} 116H${xs[1]+150}" stroke="#c98a4b" stroke-width="13" stroke-linecap="round"/>${xs.map(x=>`<g class="cl" transform="translate(${x} 128)"><path class="l" d="M0 0q-26 12-16 36" /><path class="r" d="M0 0q26 12 16 36"/></g>`).join("")}`)+arts.map(a=>`<g class="th">${a}</g>`).join("")+`<g class="dust" fill="#fff" stroke="${INK}" stroke-width="3">${[-1,1].map(s=>`<circle class="d" data-s="${s}" r="14"/><circle class="d" data-s="${s*1.8}" r="9"/>`).join("")}</g>`;
  g.querySelectorAll(".cl path").forEach(p=>{p.setAttribute("fill","none");p.setAttribute("stroke",INK);p.setAttribute("stroke-width",7);p.setAttribute("stroke-linecap","round")});
  const th=[...g.querySelectorAll(".th")],d=[...g.querySelectorAll(".d")],cl=[...g.querySelectorAll(".cl")];
  return(s,T,m)=>{const t=Math.max(0,m("drop"));cl.forEach(c=>{const o=Math.min(1,t*6)*28;c.children[0].setAttribute("transform",`rotate(${o})`);c.children[1].setAttribute("transform",`rotate(${-o})`)});
    th.forEach((e,i)=>{const[dx,y,r]=how[i](t,s,m);e.setAttribute("transform",`translate(${xs[i]+dx} ${y}) rotate(${r})`)});
    const h=t-opt.hit,q=k.clamp(h/.6);d.forEach(e=>{e.style.display=opt.hit&&h>0&&h<.6?"":"none";e.setAttribute("cx",xs[0]+e.dataset.s*(40+70*q));e.setAttribute("cy",floor-14-30*q*(1-q));e.setAttribute("opacity",1-q)})}}});
const fall=(y0,y1,d)=>t=>[0,y0+(y1-y0)*Math.min(1,(t/d)**2),0];
const float=(y0,y1,d,w=70)=>t=>{const p=Math.min(1,t/d);return[Math.sin(p*9)*w*Math.min(1,p*3)*(1-.3*p),y0+(y1-y0)*p,Math.sin(p*9+.8)*34*Math.min(1,p*4)*(1-p)+p*p*78]};
const rock=(r,c="#9aa4bf")=>`<path d="M${-r} ${r*.3}L${-r*.8} ${-r*.6}L${-r*.1} ${-r}L${r*.8} ${-r*.65}L${r} ${r*.25}L${r*.5} ${r*.9}L${-r*.6} ${r*.85}z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M${-r*.55} ${-r*.45}l${r*.4} ${-r*.22}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
const SHEET=`<path d="M-86 4Q-44-12 0 2T86-2V6Q44 18 0 10T-86 12z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`,BALL=`<path d="M-30 6l-6-22 18-20 26-2 24 16 2 26-20 24-28 2z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-18-14l16 10 18-14M-14 12l18-6 14 12" stroke="#9aa4bf" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
const ASTRO=`<ellipse cx="0" cy="256" rx="120" ry="14" fill="#7d859d"/><path d="M-44 140v104M44 140v104" stroke="${INK}" stroke-width="58" stroke-linecap="round"/><path d="M-44 140v104M44 140v104" stroke="#fff" stroke-width="48" stroke-linecap="round"/><path d="M-66 250h44M22 250h44" stroke="#8d96ab" stroke-width="20" stroke-linecap="round"/><path d="M-60 40Q-110 40-150 10M60 40Q110 40 150 10" stroke="${INK}" stroke-width="50" fill="none" stroke-linecap="round"/><path d="M-60 40Q-110 40-150 10M60 40Q110 40 150 10" stroke="#fff" stroke-width="40" fill="none" stroke-linecap="round"/><rect x="-92" y="-10" width="184" height="150" rx="26" fill="#cfd6e4" stroke="${INK}" stroke-width="5"/><rect x="-74" y="0" width="148" height="166" rx="34" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-36" y="64" width="72" height="46" rx="8" fill="#8d96ab" stroke="${INK}" stroke-width="4"/><circle cx="-16" cy="86" r="7" fill="#ff6b6b"/><circle cx="8" cy="86" r="7" fill="#ffc93c"/><circle cx="0" cy="-54" r="66" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-48" y="-88" width="96" height="64" rx="30" fill="#e5a000" stroke="${INK}" stroke-width="5"/><path d="M-30-68q14-12 30-10" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8"/>`;
School.lesson({id:"science-falling",who:"fizz",pip:"Pip was sunbathing in a Moon crater.",
 goals:["Why a feather loses to a hammer on Earth","Why everything falls the same way without air","How one thought experiment beat a 2,000 year old idea"],
 words:[["Air resistance","The push of the air on something moving through it."],["Mass","How much stuff is in something."],["Inertia","How hard it is to change the way something is moving. More mass means more inertia."],["Acceleration","How quickly speed changes."]],
 boss:["On the Moon, you drop a full bottle of water and an empty one at the same moment. Which lands first, and why?","They land together. The Moon has no air, so only gravity acts. The full bottle is pulled harder, but it is harder to speed up by exactly the same amount."],
 next:{place:"science",level:10,text:"Jump on worlds with different gravity in Space Hop."},
 scenes:[
 {title:"The contest",bg:"outside",host:"fizz",items:[
   {id:"d",type:"demo",x:0,y:0,...drop([640,960],[HAMMER,FEATHER],[fall(196,520,.95),float(196,540,6)],600,{hit:.95})},
   {id:"ti",type:"text",x:760,y:290,size:92,text:"The great\nfalling contest",in:"pop"},{id:"la",type:"text",x:760,y:290,size:64,text:"A solid wobbles on the spot"},
   {id:"giz",type:"cast",who:"gizmo",x:1150,y:640,scale:1.25},
   {id:"hn",type:"card",x:470,y:220,w:190,h:78,text:"Hammer"},{id:"fn",type:"card",x:1130,y:220,w:190,h:78,text:"Feather"},
   {id:"q",type:"text",x:800,y:62,size:56,text:"Heavy things fall faster?"}],
  beats:[
   {say:"First, your chair. Its particles never stop jiggling. But they hold on to each other so tightly that they only wobble on the spot. So the chair stays a chair.",show:["la@=wobble"]},
   {say:"Welcome to the great falling contest! I'm Fizz, and I've been told to stay calm. I will not be staying calm.",hide:["la"],show:["ti@0.1"],sfx:["ding@0.1"],act:["hop@0.5"]},
   {say:"On this side, a hammer. It's heavy, it's shiny, and it's borrowed.",hide:["ti"],show:["d","hn@0.3"],sfx:["pop@0.3"]},
   {by:"gizmo",say:"Hey! That's MY hammer!",show:["giz"],act:["hop:gizmo@0.1"],sfx:["pop"]},
   {say:"And on that side, one feather. It weighs almost nothing.",show:["fn@0.3"],hide:["giz"],sfx:["pop@0.3"]},
   {say:"I'll let go of both at exactly the same moment. Which one lands first?"},
   {call:true,x:800,y:330},
   {say:"Drop!",dur:2.6,mark:["drop@0.2"],sfx:["thud@0.56"],hide:["hn@0.2","fn@0.2"]},
   {say:"The hammer wins! And the feather is still going. It's having a lovely time.",act:["hop"]},
   {say:"So heavy things fall faster. Case closed?",show:["q"]},
   {say:"That's what most people believed for about two thousand years. Then somebody spotted a crack in it.",act:["shake@0.6"]}]},
 {title:"Galileo's sneaky question",bg:"paper",host:"fizz",items:[
   {id:"big",type:"art",x:640,y:320,svg:rock(86)},{id:"sml",type:"art",x:920,y:320,svg:rock(42,"#ffb36b")},
   {id:"str",type:"path",x:780,y:320,d:"M-54 0q76 40 154 0",sw:7,stroke:"#8a5a2b"},
   {id:"up",type:"arrow",x:920,y:250,to:[0,-120]},{id:"upt",type:"text",x:920,y:90,size:46,text:"Slows it down"},
   {id:"dn",type:"arrow",x:640,y:430,to:[0,130]},{id:"dnt",type:"text",x:720,y:610,size:46,text:"Heavier, so faster"},
   {id:"no",type:"text",x:780,y:150,size:84,text:"Impossible!",color:"#c22f36",rot:-6,in:"pop"},
   {id:"ok",type:"text",x:780,y:110,size:56,text:"They must fall the same"}],
  beats:[
   {say:"Almost four hundred years ago, Galileo asked a sneaky question. Take a heavy rock and a light rock.",show:["big@0.6","sml@0.8"],sfx:["pop@0.6","pop@0.8"]},
   {say:"Now tie them together with string, and let them fall.",show:["str@0.2"]},
   {say:"If light things fall slower, the light rock should hold the heavy one back, like a parachute. So the pair falls slower.",show:["up@0.5","upt@0.6"]},
   {say:"But hang on. Tied together, they make one even heavier thing. So the pair should fall faster!",show:["dn@0.6","dnt@0.7"]},
   {say:"Slower and faster, at the same time? That can't happen. So the idea we started with must be wrong.",show:["no@0.3"],hide:["up@0.28","upt@0.28","dn@0.28","dnt@0.28"],sfx:["wrong@0.3"],act:["spin@0.3"]},
   {say:"There's only one way out. If nothing else gets in the way, heavy and light must fall exactly the same.",hide:["no"],show:["ok@0.6"],move:{"big@0.65":{y:560,over:1.3,how:"fall"},"sml@0.65":{y:560,over:1.3,how:"fall"},"str@0.65":{y:560,over:1.3,how:"fall"}},sfx:["ding@0.6"]}]},
 {title:"The sneaky air",bg:"outside",host:"fizz",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){g.innerHTML=`<g class="a">${SHEET}</g><g class="b">${BALL}</g><g class="c">${SHEET}</g><g class="w">${[-60,-20,20,60].map(x=>`<path d="M${x} 96v-54m-12 14l12-14 12 14" stroke="#1f7fc0" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</g>`;const[a,b,c,w]=[..."abcw"].map(x=>g.querySelector("."+x));
     return(s,T,m)=>{const q=k.ease(k.clamp(m("scrunch")/.7)),t=Math.max(0,m("drop")),yb=190+388*Math.min(1,(t/1)**2),p=Math.min(1,t/4.4),fx=Math.sin(p*8)*90*Math.min(1,p*3)*(1-p),cy=190+398*p;
      a.setAttribute("transform",`translate(620 ${yb}) scale(${1-.6*q} ${1+q})`);a.setAttribute("opacity",1-q);b.setAttribute("transform",`translate(620 ${yb-4}) rotate(${q*200+t*60*(t<1?1:0)}) scale(${.3+.7*q})`);b.setAttribute("opacity",q);
      c.setAttribute("transform",`translate(${980+fx} ${cy}) rotate(${Math.cos(p*8)*16*(1-p)*Math.min(1,p*5)})`);const z=m("why");w.setAttribute("opacity",k.clamp(z*2)*(1-p));w.setAttribute("transform",`translate(${980+fx} ${cy+Math.sin(T*6)*6})`)}}},
   {id:"d2",type:"art",x:800,y:360,svg:`<g transform="translate(-60 -30) scale(1.9)">${SHEET}</g>${[-170,-100,-30,40].map(x=>`<path d="M${x} 130v-100m-20 24l20-24 20 24" stroke="#1f7fc0" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}`,in:"fade"},
   {id:"t",type:"text",x:760,y:90,size:54,text:"Same paper, same weight"},{id:"ar",type:"text",x:760,y:90,size:64,text:"Air resistance",in:"pop"}],
  beats:[
   {say:"So what slowed our feather down? Let's ask two sheets of paper.",show:["d"]},
   {say:"They're the same size and the same weight. But I'll scrunch one of them into a ball.",show:["t"],mark:["scrunch@0.7"],sfx:["pop@0.72"]},
   {say:"Ready? Drop!",dur:4.6,mark:["drop@0.3"],sfx:["thud@0.51"]},
   {say:"The ball wins easily, and it weighs exactly the same. So it was never about weight!",act:["hop@0.5"],sfx:["ding@0.5"]},
   {say:"A flat sheet has to shove lots of air out of its way. And the air shoves back.",hide:["d","t"],show:["d2@0.1"]},
   {say:"That push has a name. It's called air resistance, and it's what held our feather up.",show:["ar@0.35"],sfx:["pop@0.35"]}]},
 {title:"A place with no air",bg:"moon",host:"fizz",items:[
   {id:"pip",type:"pip",x:1010,y:630,scale:.5},
   {id:"rim",type:"path",x:1010,y:640,d:"M-74 0A74 18 0 0 0 74 0L70 26H-70z",fill:"#b9bfd0",stroke:"#b9bfd0",sw:3,in:"fade"},{id:"rim2",type:"path",x:1010,y:640,d:"M-74 0A74 18 0 0 0 74 0",stroke:"#7d859d",sw:4,in:"fade"},
   {id:"as",type:"art",x:720,y:356,svg:ASTRO,in:"fade"},
   {id:"d",type:"demo",x:0,y:0,...drop([556,884],[HAMMER,FEATHER],[t=>[0,Math.min(550,330+110*t*t),0],t=>[0,Math.min(556,336+110*t*t),0]],600,{beam:false,hit:1.41})},
   {id:"y",type:"card",x:470,y:120,w:300,h:96,text:"Moon, 1971"},{id:"na",type:"text",x:830,y:136,size:52,text:"No air at all"},
   {id:"tie",type:"text",x:720,y:130,size:100,text:"It's a tie!",color:"#ffc93c",in:"pop"}],
  beats:[
   {say:"To run a fair contest, we need somewhere with no air at all. And in 1971, somebody was standing in exactly the right place.",show:["y@0.6"]},
   {say:"This is the Moon, and that's astronaut David Scott of Apollo fifteen. He has a real hammer, and a real falcon's feather.",show:["as","d@0.55"],sfx:["pop@0.55"]},
   {say:"There's no air to push back. So think about Galileo's rocks. What happens this time?",show:["na@0.1"]},
   {call:true,x:1090,y:330},
   {say:"Drop!",dur:3.2,mark:["drop@0.25"],hide:["y","na"],sfx:["thud@0.69"]},
   {say:"They land together! A hammer and a feather, side by side!",show:["tie"],act:["hop","hop@0.5"],sfx:["ding"]},
   {say:"They fell slowly, because the Moon pulls about six times more gently than the Earth. But it treated them both the same."}]},
 {title:"Why it's a tie",bg:"board",host:"fizz",items:[
   {id:"h1",type:"text",x:600,y:120,size:56,text:"Small rock",color:"#ffc93c"},{id:"h2",type:"text",x:1000,y:120,size:56,text:"Big rock",color:"#ffc93c"},
   {id:"r1",type:"art",x:600,y:210,svg:rock(26,"#ffb36b")},{id:"r2",type:"art",x:1000,y:210,svg:rock(56)},
   {id:"p1",type:"card",x:600,y:340,w:300,h:88,text:"Pull: 1"},{id:"p2",type:"card",x:1000,y:340,w:300,h:88,text:"Pull: 100"},
   {id:"i1",type:"card",x:600,y:450,w:300,h:88,text:"Inertia: 1",fill:"#d9ccff"},{id:"i2",type:"card",x:1000,y:450,w:300,h:88,text:"Inertia: 100",fill:"#d9ccff"},
   {id:"e",type:"text",x:800,y:542,size:54,text:"1 ÷ 1  =  100 ÷ 100"}],
  beats:[
   {say:"But why is it a tie? Gravity really does pull harder on a bigger rock. So why doesn't the bigger rock win?",show:["h1","r1","h2","r2"]},
   {say:"Let's say it has a hundred times the mass. Then gravity pulls it a hundred times harder.",show:["p1@0.3","p2@0.6"],sfx:["pop@0.6"]},
   {say:"But it's also a hundred times harder to get moving. Think of pushing a toy wagon, then pushing a truck."},
   {say:"That stubbornness is called inertia. More mass means more inertia.",show:["i1@0.2","i2@0.5"],sfx:["pop@0.5"]},
   {say:"A hundred times the pull, on something a hundred times as stubborn. The two cancel out perfectly, every single time.",show:["e@0.4"],sfx:["ding@0.45"],act:["hop@0.6"]}]},
 {title:"Ten more every second",bg:"outside",host:"fizz",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){const Y=[100,146,284,514],V=[0,10,20,30];g.innerHTML=`<path d="M520 70V576" stroke="${INK}" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/>`+Y.map((y,i)=>`<g class="r"><circle cx="520" cy="${y}" r="26" fill="#ffc93c" opacity=".55"/>${i?`<path d="M560 ${y}h${V[i]*7}" stroke="#e8553f" stroke-width="13" stroke-linecap="round"/><path d="M${560+V[i]*7+30} ${y}l-32-20v40z" fill="#e8553f"/>`:""}${(i?k.tx(620+V[i]*7,y+16,V[i]+" metres a second",44,INK,"start"):k.tx(478,y+8,"Let go",44,INK,"end"))}</g>`).join("")+`<circle class="b" cx="520" r="28" fill="#ff6b6b" stroke="${INK}" stroke-width="6"/>`;const r=[...g.querySelectorAll(".r")],b=g.querySelector(".b");
     return(s,T,m)=>{const t=Math.min(3,Math.max(0,m("go")/2.2));b.setAttribute("cy",100+46*t*t);r.forEach((e,i)=>e.setAttribute("opacity",k.clamp((t-i+.1)*12)))}}},
   {id:"n",type:"text",x:900,y:654,size:44,text:"The exact number is about 9.8"}],
  beats:[
   {say:"So near the ground, anything that falls freely speeds up in the same way. It gains about ten metres per second, every second.",show:["d"]},
   {say:"After one second, it's doing ten. After two, twenty. After three, thirty, which is as fast as a car on a motorway.",mark:["go"]},
   {say:"The exact number is nine point eight. And that's without air. In real air, falling things stop speeding up once the air pushes as hard as gravity pulls.",show:["n@0.1"]}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[
   {id:"a",type:"text",x:780,y:240,size:64,text:"The hammer never beat\nthe feather. The air did."},
   {id:"h",type:"text",x:780,y:110,size:70,text:"Boss question",color:"#ffc93c",in:"pop"},
   {id:"b1",type:"art",x:640,y:350,svg:`<path d="M-24-110h48v34q34 20 34 60v110q0 20-20 20h-76q-20 0-20-20v-110q0-40 34-60z" fill="#3aa0e0" stroke="${INK}" stroke-width="6"/><rect x="-28" y="-134" width="56" height="30" rx="8" fill="#ff6b6b" stroke="${INK}" stroke-width="5"/>`},
   {id:"b2",type:"art",x:920,y:350,svg:`<path d="M-24-110h48v34q34 20 34 60v110q0 20-20 20h-76q-20 0-20-20v-110q0-40 34-60z" fill="#e8f4ff" stroke="${INK}" stroke-width="6"/><rect x="-28" y="-134" width="56" height="30" rx="8" fill="#ff6b6b" stroke="${INK}" stroke-width="5"/>`},
   {id:"l1",type:"text",x:640,y:530,size:50,text:"Full"},{id:"l2",type:"text",x:920,y:530,size:50,text:"Empty"},
   {id:"giz",type:"cast",who:"gizmo",x:1150,y:640,scale:1.25}],
  beats:[
   {say:"So remember. The hammer never beat the feather. The air did.",show:["a"]},
   {say:"And now, the boss question!",hide:["a"],show:["h@0.4"],sfx:["ding@0.4"],act:["hop@0.4"]},
   {say:"You're on the Moon. You drop a full bottle of water and an empty bottle, at the same moment. Which one lands first, and why?",show:["b1@0.3","l1@0.35","b2@0.45","l2@0.5"]},
   {call:true,x:1140,y:330},
   {say:"I'm not telling you yet! Have a think. For now, I need to give somebody their hammer back."},
   {by:"gizmo",say:"Yes. You do.",show:["giz"],sfx:["pop"],act:["hop:gizmo@0.3"]}]}]});
}
School.voice("science-falling",{"sig":"1t36gs2","env":"000000023321222222110000003211332032332222221013211110000000223213333321211222222221122121100003132133333233322122222121101000000001331233322322121221110000000000000000133312332221331003222212211211210000001332023321100233313312331222221222121000000233333122232221221110000000000000000033332212222100022233211000000032132322100212233322200000023322032222111000000000000133322000000231233323221100000000000000000023333212222210013331221110000001323333322222011000000000000000001333302331132201222123210222222222221111000000032233322221221111000000000000000000000000000000000000000000000000000000000000000000000000002223322001000000000000000000000000000002133332232222100000033203332122222122111000000032232332232132221111000000000000000012323230332123203221111100000013321232111000000000000133213233202213132333210232321113303222222111110000000001333223332221222211221111000000000000000000333321103323222221111100002333333332221112223302003111110000000033232333222200023223212210000000000000000000333312233332232222122232221002332132021110000000000000000231332023321222222322210000033332133202210332222232222221100002322123222111000000002331233203222223211000000000000000002123333211100000113323132221003330123312323213122102110000000013312332312321232212111000000000000000012233332220321111110002233332221220000000321231230111000000023333331233222232221021232122221000000000000000000033223333222332222110100000022232232322221222122220000013232333331232212322112320122222211100000000000000000133331223333122212211210000002322331012322221201221110000000000000000013332223332232222210232222222210100000002332203322132122212223211100000000000123222200000001233210000000000000000000000000000000000000000000000000000001333332333212212111000033133322113301212222111000000002332233332312211211010000000000000000031133212221122222233123322213322222212111100000002331232211221122100000000000000000003310232222332211100000023211332133322231122221000232232133231222221000000000000000000133333212320121121121000333312232202232222222110000000033333321322232211111100000133333322222222222111232102221221012111100000000000000001322132133332111000033331233213332113322221332202211222202111111000000002333322332122211100033223331132022212211000000000000032333323220221221100000000132333331232222222122210110000001322313322211211210000000000000000000000000000000000000000000000000000000000000000000000000002223322101000000000000000000000000000000000000002333322221110000002123332231032211000223331322221110000000000000000003203322212211110000213233333202222232122211122222221123112212212210000000003312223133233102222111100000000000000002323332332121111100000003332331333222200321332221221302222100000000001233333232312222223210221100000000000000000233223322122213332112222221111210000000233313332221022122123221122212221100000000000000000332233223221332321122211322111222331110000000023320232322123322211200013312222211320000000000000023123333331221122123332221100000023333322222222222222221110000000000000000000313323212222220121110002332323321332212222212213221100000000322331232222320031201111003323223322112211100000000000000001233333221221111000013330333202322200232222022213212222223211100000000311333332320113333221021220111000332322301111000000000000000023123333221121000312233212221100000023021223210133111000000032121023321023221100003233322232122211222222233221110000000000000000013323320332222222331131121010000000333222122321211000000003323332222110000023333213232132121223322002322212220222221211232221133221011111100000000000000002322332221100000021333333231210112211100000022233322111000000000000000000000000033322221003233220222111100000000000000000132233332211000000332320211232233222122222212220322212111110021233333321102000000003213333321122111002323211000000000000000000000000000000000000000000000000000000000000000000000000002333221233221211100000001322023110000000033322221003332213133323222211222121100000000000000233212100000023222110000000000000","b":[[10.027,0.0443,0.75,0.1203,1.602,0.3418,3.546,0.8291,8.59],[7.051,0.3519,2.857,0.4444,3.701,0.75,5.71],[5.112,0.2121,1.35,0.3636,2.317,0.5455,3.055,0.7273,3.785],[1.772,0.2273,0.793],[3.528,0.3214,1.315,0.5536,2.415],[4.577,0.6857,3.413],[0],[1.016],[4.812,0.2267,1.668,0.6533,3.446],[3.07,0.7073,2.285],[5.486,0.6364,3.437],[6.428,0.3131,2.05,0.6465,4.251],[3.079,0.6604,2.282],[7.118,0.2437,2.111,0.6387,4.416,0.7899,5.777],[5.987,0.1398,1.414,0.3011,2.298,0.6667,4.146],[6.587,0.1939,1.75,0.3776,3.007,0.5714,3.95],[6.39,0.2549,2.162,0.5784,3.918],[3.9,0.5238,2.239],[4.705,0.5119,2.978],[1.401,0.5833,0.887],[5.334,0.2651,1.825,0.6506,3.603],[4.901,0.6923,3.623],[4.942,0.2619,1.886,0.5952,3.596],[8.365,0.187,1.875,0.4959,3.581,0.6016,5.656],[7.816,0.15,1.6,0.5833,4.721,0.7667,6.396],[5.195,0.3452,1.734,0.7262,3.931],[0],[1.016],[3.786,0.3509,1.516,0.7719,2.772],[6.906,0.1513,1.65,0.7143,5.027],[6.695,0.1981,1.843,0.6698,4.593],[5.211,0.4886,2.883],[6.016,0.5049,3.031,0.7961,4.992],[4.023,0.5606,2.225],[7.224,0.2241,1.9,0.5862,4.007,0.8448,6.085],[7.954,0.16,1.65,0.592,4.626,0.896,7.151],[7.82,0.1579,1.419,0.2982,2.697,0.3947,3.41,0.4649,3.965,0.5789,5.109,0.6491,5.748],[9.478,0.25,2.631,0.4079,3.833,0.4934,5.258],[4.519,0.2167,1.432,0.8,3.258,1,4.019],[1.986,0.3333,1.029],[7.588,0.1613,1.535,0.5887,4.429,0.75,5.555,0.9355,7.069],[0],[5.619,0.2778,1.905,0.4333,2.975,0.5333,3.689],[1.517,0.4167,0.848]]});
