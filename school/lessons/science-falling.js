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
School.voice("science-falling",{"sig":"1t36gs2","env":"00033211211221100000321023322223323213210231211100002233133233322212221123201221122100013231333332233222222111221101000000002331233212222121221100000000000002332133222132102222212221211111000003331233221102331321232121221122111000000003333321212222212211100000000000023331132221122111000000221132321121222233223112222111000000000000023320002311321122100000000000000333321122221002332021111000022332333212211110000000000000333312332032211222113210222112222221111000000031133322210211111000000000000000000000000000000000000000000000000000000000000000000000223322100000000000000000000000000000000221333323322211000033103232211221222111000003123233223212212111100000000000012323230332123203221111100001332113211100000000000003321132331022032222322110223211132032222222111100001333123332210222201220110000000000000033332111331321221111110000013333333322211121133020031111100000232223332222000232232121100000000000000233311232322222221111222110002332231121100000000000003123310333122211233222000033332123212221333222232222221100002222122221111000000012331233122211122211000000000000221333322110000001332123222100332012331232321312210111000001332233231132103211111100000000000011333332312321122112123331221120000013113212211100000133323322332221222210202211222110000000000000033123333223332222110100000000313303233112112222222100001323233232012211222111232012121221010000000000000133311133331222222111100000231232101232222120122111000000000000033332213332132222210232112222211100000002331213322132122212213211100000000000023322210012321100000000000000000000000000000000000000000000000000000031333323321222211110000033123222113201212122101000001322233322322212211110000000000003213321222112112123312332221232222221111110000000333133321132102110000000000000023201322122222111100000013111332133222121122211002331231232321322210000000000000023233320221121111111100003333113322023322222221100002333333222221211222212122111000001233333221122222121111321022222210121011000000000000132123123332111000003333112321232212222211232111202222021111100000133332233212211110000332233311320221121100000000000001332333222211122021100000013223223123222222212221011100001313323312211211110000000000000000000000000000000000000000000000000000000000000000000002233220000000000000000000000000000000000000000003333321211100000221333323202211100113231221221110000000000000232033211222111000000023313333311222222111201122221322123202212221210000023212323233232012122111000000000000132223221221211110000000333223233331221022123222222222222100000001332333131311222222200211100000000000013311232212121332211222122111111000000133321333222002222213321122221221100000000000002321331232212323211222113211112213311000000333102323211123322211110000331132222132000000000000002311132332212211221122221111000000333332221222213222222111000000000000022233231122221102211000000331322321232212222212112221100000312331232122320021211111000033232133221222110000000000000113333322132111100000033323331032211002322110222131122112232111000013033332232112333222021121111100002322122011100000000000023223333222122121122221221100000033031123211321110000330220133220032211100000323322123212221122222323322111000000000000023223320232222222232022121111000013332112232221110000233333223221100000033333132211221102232210013212122201222211111322210222220111011000000000000113233332210001223333323121010211110000213321211100000000000023332232212221022111110000000000001332333332110000000033232021023222222212222211222132121211111002021222222111100002313333331022111122222110000000000000000000000000000000000000000000000000000000000000000000002333211233221211110000222022210000000013333322113332223112322222211222121100000000000000233211100232211000000000000","b":[[9.562,0.3418,3.12],[6.602],[3.595],[1.354],[3.033],[4.259],[0],[0.587],[4.306],[2.666],[5.173,0.6364,3.166],[5.979,0.6465,3.865],[2.738],[6.723],[5.473,0.6667,3.668],[5.815,0.5714,3.288],[6.151],[3.502],[4.456],[1.142],[4.91,0.6506,3.191],[4.551],[4.645],[8.374,0.4959,3.24],[7.168,0.5833,4.136],[4.992],[0],[0.587],[3.297],[6.468,0.7143,4.652],[6.1,0.6698,4.037],[4.884],[5.631,0.5049,2.612],[3.959],[6.944,0.5862,3.661],[7.53,0.592,4.261],[7.198,0.4649,3.27],[8.971,0.4079,3.321],[3.308],[1.497],[7.036,0.75,5.159],[0],[5.076],[1.101]]});
