/* S6. Why the sky is blue. Rayleigh scattering goes as 1 / wavelength^4: (700/450)^4 = 5.9. At the horizon sunlight crosses about 38 times as much air
   as from overhead. Violet: less in sunlight, partly absorbed high up, and our eyes respond weakly to it (NASA Space Place; G. Smith, Am. J. Phys. 2005).
   Sunsets on Mars look blue because fine dust sends blue light forwards (NASA, Curiosity). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
const RB=["#ff4b4b","#ff9a2e","#ffd93b","#3fc96b","#3b8bff","#8a4bff"];
const prism=D("pm",g=>{g.innerHTML=`<path d="M340 430L668 372" ${S(20,"#fff")} class="wh"/>`+G("fan",RB.map((c,i)=>`<path d="M700 ${362+i*5}L1240 ${300+i*56}L1240 ${352+i*56}L700 ${366+i*5}z" fill="${c}"/>`).join(""))+`<path d="M700 220L850 500H550z" fill="#dff4ff" opacity=".6" ${S(7,"#fff")}/>`+t(420,530,"White light",48,"#fff");const f=q(g,"fan")[0],w=g.querySelector(".wh");return(s,TT,m)=>{op(f,m("go")*2);op(w,m("in")*3)}});
const waves=D("wv",g=>{const W=[["Red",150,"#ff4b4b"],["Green",112,"#2fb45c"],["Blue",84,"#3b7bff"],["Violet",70,"#8a4bff"]];g.innerHTML=W.map(([n,l,c],i)=>`<g class="k">${t(430,196+i*130,n,48,c,"start")}<path class="w" fill="none" ${S(10,c)}/></g>`).join("");const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>{op(k,m("k")*3-i*.7);const l=W[i][1];k.querySelector(".w").setAttribute("d","M"+range(111,j=>`${620+j*5} ${(180+i*130-34*Math.sin((j*5-TT*160)/l*2*PI)).toFixed(1)}`).join("L"))})});
/* light crossing air: each streak goes straight until (perhaps) it meets a molecule */
const scat=D("sc",g=>{const n=54;g.innerHTML=win(330,90,950,560,range(46,i=>dot(360+rnd(i)*900,110+rnd(i+50)*520,8,"#dfe4ee",2)).join("")+range(n,i=>`<path class="s" fill="none" stroke-width="12" stroke-linecap="round"/>`).join(""));const ss=qa(g,"s");
 return(s,TT,m)=>{const only=m("blue")>=0;ss.forEach((p,i)=>{const c=i%6,per=3.4,cyc=Math.floor(TT/per+rnd(i)),u=(TT/per+rnd(i))%1,y=130+rnd(i*7+cyc*13)*480,k=[.06,.09,.14,.24,.5,.62][c],hit=rnd(i*3+cyc*5)<k*1.5,hx=420+rnd(i*11+cyc*3)*700,a=(rnd(i*17+cyc)*2-1)*PI,X=330+u*1500;let x1,y1,x0,y0;if(!hit||X<hx){x1=X;y1=y;x0=X-64;y0=y}else{const d=X-hx;x1=hx+d*Math.cos(a);y1=y+d*Math.sin(a);x0=hx+(d-64>0?(d-64)*Math.cos(a):0);y0=y+(d-64>0?(d-64)*Math.sin(a):0)}p.setAttribute("d",`M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`);p.setAttribute("stroke",RB[c]);op(p,only&&c<4?.18:1)})}});
const bars=D("ba",g=>{g.innerHTML=[["Red","#ff4b4b",1],["Blue","#3b7bff",5.9]].map(([n,c,v],i)=>`<g class="k">${t(560,262+i*150,n,54,c,"end")}${box(590,206+i*150,v*72,84,c,10,5)}${t(612+v*72,264+i*150,i?"about 6":"1",54,ink,"start")}</g>`).join("")+t(800,570,"How much each one gets scattered",48);const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("b"+i)*3))});
/* torch through milky water */
const milk=D("mk",g=>{g.innerHTML=`<defs><linearGradient id="mlk" x1="0" x2="1"><stop offset="0" stop-color="#8fc4ff"/><stop offset=".5" stop-color="#e8ddb8"/><stop offset="1" stop-color="#ff9a4a"/></linearGradient></defs>`+box(480,260,560,250,"#e8f3fb",8,0)+G("lt",`<rect x="480" y="260" width="560" height="250" fill="url(#mlk)"/>`)+`<path d="M480 220V510H1040V220" fill="none" ${S(8)}/>`+at(420,385,`<path d="M-90-26h100l40-24V50L10 26H-90z" fill="#5b6488" ${S(6)}/>`)+G("sp",`<ellipse cx="1190" cy="385" rx="40" ry="90" fill="#ff8a3a" ${S(6)}/>`)+G("l1",t(620,210,"Blue from the side",44,"#2a62d9")+arrow(620,226,620,300,"#2a62d9",8))+G("l2",t(1050,570,"Orange at the end",44,"#d9541e"));const[lt,sp,l1,l2]=q(g,"lt","sp","l1","l2");return(s,TT,m)=>{op(lt,m("on")*2);op(sp,m("on")*2);op(l1,m("a")*3);op(l2,m("b")*3)}});
/* noon and sunset paths through the air */
const path=D("pa",g=>{const O=[760,1180],R=700,H=770;g.innerHTML=win(300,60,980,660,`<circle cx="${O[0]}" cy="${O[1]}" r="${H}" fill="#7cc6ff" opacity=".45"/><circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="#3a9b57" ${S(6)}/>`+G("n",`<path d="M760 160V470" ${S(12,"#ffd93b")}/><path d="M760 410V470" ${S(18,"#fff3b0")}/>`+at(760,130,School.K.sun(34)))+G("s",`<path d="M300 474H760" ${S(12,"#ff8a3a")}/><path d="M440 474H760" ${S(18,"#ff6b3a")}/>`+at(352,474,School.K.sun(34)))+at(760,484,School.K.person(C.purple),.6))+G("t1",t(850,250,"Noon: a little air",46,"#fff","start"))+G("t2",t(780,590,"Sunset: about 40 times as much",50,"#fff"));const[n,s2,t1,t2]=q(g,"n","s","t1","t2");return(s,TT,m)=>{op(n,m("n")*3);op(t1,m("n")*3);op(s2,m("s")*3);op(t2,m("s")*3)}});
const mars=`<rect x="-280" y="-190" width="560" height="380" fill="#c98f6a"/><circle cx="60" cy="40" r="150" fill="#9fc3e0" opacity=".5"/><circle cx="60" cy="40" r="90" fill="#bfe0f7" opacity=".7"/><circle cx="60" cy="40" r="26" fill="#fff"/><path d="M-280 110q140-50 280-20t280-10V190h-560z" fill="#8a4a2e"/><rect x="-280" y="-190" width="560" height="380" fill="none" ${S(8)}/>`;
School.lesson({id:"science-blue-sky",who:"fizz",pip:"Pip was sitting on the torch.",
 goals:["What white light is hiding","Why air makes the sky blue and sunsets red","Why the sky isn't violet"],
 words:[["Wavelength","The distance from one wave crest to the next. For light, it decides the colour."],["Scatter","To knock light off in a new direction."],["Atmosphere","The layer of air around a planet."],["Spectrum","All the colours of light, spread out in order."]],
 boss:["What colour is the sky on the Moon?","Black, even in the middle of the day. There's no air to scatter sunlight sideways, so the only light you see comes straight from the Sun or off the ground. The astronauts' photos show bright sunlit rocks under a black sky."],
 next:{place:"science",level:1,text:"Mix some light in the Colour Lab."},
 scenes:[
 {title:"Who painted the sky?",bg:"outside",host:"fizz",items:[T("ru",760,280,"iron + oxygen = rust",68),P("ti",740,190,"Why the sky\nis blue",100),A("tr",620,612,School.K.tree(220),{in:"fade"})],beats:[
  {say:"That rusty nail was heavier, because oxygen from the air had joined on to the iron. The air got lighter, and the nail got heavier, by the same amount.",show:["ru@=oxygen"]},
  {say:"Now, look up. Sunlight is white. Air has no colour. If you breathe out, you don't see a puff of blue.",hide:["ru"],show:["ti@=look","tr@=look"],sfx:["pop@=look"]},
  {say:"So why is the whole sky blue? And why does it turn red when the Sun goes down?"},
  {say:"It isn't the sea reflected in the sky, by the way. It's blue in the middle of a desert, too.",act:["shake@=isn't"]}]},
 {title:"What white is made of",bg:"space",host:"fizz",items:[prism],beats:[
  {say:"First, a secret about white light. It isn't one colour. It's all of them at once.",show:["pm@0.1"],mark:["in@0.1"]},
  {say:"Send it through a wedge of glass, and each colour bends by a different amount. Out comes a rainbow!",mark:["go@=Out"],sfx:["ding@=Out"],act:["hop@=Out"]}]},
 {title:"Long waves, short waves",bg:"paper",host:"fizz",items:[waves],beats:[
  {say:"Light travels as a wave, and the colour depends on how long each wave is. That's called its wavelength.",show:["wv@0.02"],mark:["k@0.3"]},
  {say:"Red waves are the longest that we can see. Blue ones are much shorter, and violet ones are shorter still."},
  {say:"They're all tiny. You could fit about a hundred waves of red light across the width of a hair."}]},
 {title:"Pinball with light",bg:"space",host:"fizz",items:[scat],beats:[
  {say:"Now send that light into the air. Air is full of molecules, and they're far smaller than a wave of light.",show:["sc@0.05"]},
  {say:"Long red waves hardly notice them. They roll straight past, like an ocean wave going past a post."},
  {say:"But short blue waves get knocked off in every direction. We say that they're scattered.",mark:["blue@=short"],sfx:["ding@=scattered"]},
  {say:"So the blue light bounces all over the sky. Whichever way you look, some of it is coming towards you. The whole sky glows blue!",act:["hop@=glows"]}]},
 {title:"How much more?",bg:"paper",host:"fizz",items:[bars],beats:[
  {say:"The difference is bigger than you'd guess. Blue waves are about two thirds as long as red ones.",show:["ba@0"],mark:["b0@0.3"]},
  {say:"But the scattering depends on the wavelength multiplied by itself four times. So blue gets scattered about six times as much.",mark:["b1@=about six"],sfx:["ding@=about six"]}]},
 {title:"Then why isn't it violet?",bg:"board",host:"fizz",items:[T("a",780,190,"1. There's less violet in sunlight",56,"#fff"),T("b",780,310,"2. High air soaks some of it up",56,"#fff"),T("c",780,430,"3. Your eyes barely see it",56,C.yellow)],beats:[
  {say:"But hold on. Violet waves are even shorter than blue. So shouldn't the sky be violet? That's an excellent question, and lots of books skip it.",act:["hop@=excellent"]},
  {say:"There are three reasons. The Sun sends out less violet than blue. Some of it gets soaked up high in the air.",show:["a@=The Sun","b@=Some"],sfx:["tick@=The Sun","tick@=Some"]},
  {say:"And the biggest reason is you. Human eyes are much better at seeing blue than violet. When your brain adds up the mixture, the answer is sky blue.",show:["c@=biggest"],sfx:["ding@=biggest"]}]},
 {title:"A sunset in a fish tank",bg:"lab",host:"fizz",items:[milk,School.K.pip(384,346,.5)],beats:[
  {say:"You can make a sky at home. Fill a clear tank with water, and stir in a few drops of milk. The tiny bits of milk do the job of the air.",show:["mk@0.05","pip@0.05"]},
  {say:"Now shine a white torch through it. From the side, the water looks a little bit blue.",mark:["on@=shine","a@=From"],sfx:["tick@=shine","pop@=From"]},
  {say:"But look at the light that comes out of the far end. It's orange! The blue got knocked out on the way, so the red and yellow are what's left.",mark:["b@=orange"],sfx:["ding@=orange"]},
  {say:"And that's a sunset."}]},
 {title:"The long way round",bg:"space",host:"fizz",items:[path],beats:[
  {say:"At noon, sunlight comes almost straight down, through a thin layer of air. It only loses a little blue.",show:["pa@0.02"],mark:["n@=noon"]},
  {say:"At sunset, it comes in sideways, and it has to cross about forty times as much air. Nearly all of the blue is gone before it reaches you.",mark:["s@=sideways"],sfx:["whoosh@=sideways"]},
  {say:"That missing blue isn't wasted. It's somebody else's blue sky, further west.",act:["hop@=somebody"]}]},
 {title:"Sunset on Mars",bg:"space",host:"fizz",items:[A("ma",800,340,mars,{in:"fade"}),T("mt",800,610,"A blue sunset on Mars",54,C.yellow)],beats:[
  {say:"It depends on the planet, though. Mars has very little air, but lots of fine dust. Its daytime sky is a sort of butterscotch.",show:["ma@=dust"]},
  {say:"And around the setting Sun, the dust sends the blue light forward, straight to you. So on Mars, the sky is orange, and the sunset is blue.",show:["mt@=sunset"],sfx:["ding@=sunset"]}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[School.K.boss(),A("mo",760,380,School.K.moon(130),{in:"pop"})],beats:[
  {say:"White light comes in, blue gets scattered, and red carries on. That's the whole trick. Time for your boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"You're standing on the Moon, in the middle of the day. The Sun is shining. You look up. What colour is the sky?",show:["mo@=Moon"]},
  {call:true,x:1110,y:330},
  {say:"Before you answer, think about what the Moon hasn't got."}]}]});
}
