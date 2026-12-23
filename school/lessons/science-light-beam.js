/* S11. Riding a light beam. Sources: J. Norton, University of Pittsburgh (Einstein's chase); Lawrence Berkeley Lab (muons);
   R. Pogge, Ohio State University (GPS clocks). Say "measure", not "see": what you would see also includes light travel time. */
{
const INK="#1f2a44",Y="#ffc93c",R="#ff6b6b",B="#4cc9f0";
const rocket=(s=1)=>`<g transform="scale(${s})"><path d="M-84-14l-34-26v80l34-26z" fill="#e8553f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-90-36H34q60 6 84 36-24 30-84 36H-90z" fill="#eef3ff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="26" r="19" fill="${B}" stroke="${INK}" stroke-width="5"/><path d="M-60 0h50" stroke="#7b5cff" stroke-width="10" stroke-linecap="round"/></g>`;
const flame=(cls)=>`<path class="${cls}" d="M0-22L-70 0 0 22z" fill="${Y}" stroke="#ff9f1c" stroke-width="5" stroke-linejoin="round"/>`;
const earth=r=>`<circle r="${r}" fill="#3aa0e0" stroke="${INK}" stroke-width="6"/><g fill="#5fbb4c" transform="scale(${r/100})"><path d="M-70-34q26-40 60-34 20 14-4 32-6 30-30 24-20 0-26-22z"/><path d="M10 10q34-20 56 4 4 34-26 50-26 0-30-54z"/><path d="M-50 40q20-8 26 10-4 20-20 16z"/></g>`;
/* zigzag height for light bouncing between two mirrors: n = how many crossings so far */
const zig=n=>{const f=n%2;return f<1?f:2-f};
const mir=(x,y,w=96)=>`<path d="M${x-w/2} ${y}h${w}" stroke="#cfd8ea" stroke-width="13" stroke-linecap="round"/>`;
const H=180,V=200,X0=470,X1=440;
School.lesson({id:"science-light-beam",who:"fizz",pip:"Pip was riding on the GPS satellite.",
 goals:["Why everyone measures the same speed for light","How a clock made of light shows that moving time runs slow","How we know it's real, from space rays to the map on your phone"],
 words:[["Speed of light","About 300,000 kilometres every second, written c."],["Light clock","Two mirrors with a flash of light bouncing between them. Each bounce is a tick."],["Time dilation","A moving clock ticks more slowly than one that stays with you."],["Muon","A tiny particle, like a heavy electron. It lasts about 2 millionths of a second."],["Relativity","Einstein's idea that space and time depend on how you move, and light speed doesn't."]],
 boss:["I fly past you, and you measure my clock running slow. What do I measure about your clock?","It runs slow too! From my rocket, I'm still and you're the one flying past, so your light takes the long slanted path. We're both right. In the ten-year trip there is one winner, because the traveller had to turn round to come home and the person on Earth never did."],
 next:{place:"science",text:"Play with colours of light at the Science Dome."},
 scenes:[
 {title:"A daydream at sixteen",bg:"space",host:"fizz",items:[
   {id:"fg",type:"art",x:780,y:350,in:"pop",svg:`<rect x="-110" y="-200" width="220" height="380" rx="18" fill="#dff4ff" stroke="#1f2a44" stroke-width="8"/><path d="M-110-50h220M76-150v60M76-10v80" stroke="#1f2a44" stroke-width="7" stroke-linecap="round"/><path d="M160 60q20-20 0-40t0-40M210 90q20-20 0-40t0-40M260 60q20-20 0-40t0-40" fill="none" stroke="#ff8f80" stroke-width="9" stroke-linecap="round"/>`},
   {id:"ti",type:"text",x:760,y:200,size:88,text:"Riding a\nlight beam",color:Y,in:"pop"},
   {id:"d",type:"demo",x:0,y:0,make(g,k){g.innerHTML=`<path class="w" fill="none" stroke="${Y}" stroke-width="11" stroke-linecap="round"/><g class="r">${rocket(1.1)}</g>`;const w=g.querySelector(".w"),r=g.querySelector(".r");return s=>{let d="";for(let x=360;x<=1220;x+=12)d+=(d?"L":"M")+x+" "+(470+26*Math.sin(x/34-s*5)).toFixed(1);w.setAttribute("d",d);r.setAttribute("transform",`translate(${780+20*Math.sin(s)} ${385+6*Math.sin(s*2)})`)}}}],
  beats:[
   {say:"Why does a fridge warm up the kitchen? Because it can't destroy heat. It only moves the heat out into the room, and its motor adds some more.",show:["fg@0.02"]},
   {say:"When Albert Einstein was sixteen, he had a daydream. What if you could chase a beam of light, and catch it?",hide:["fg@0"],show:["ti@0.05","d@0.45"],sfx:["ding@0.05","whoosh@0.45"]},
   {say:"It sounds harmless. But ten years later, that daydream changed the way we think about time. I'm Fizz, and this is my favourite story in all of science.",act:["hop@0.5"]}]},
 {title:"Catching a bus",bg:"outside",host:"fizz",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){g.innerHTML=`<rect x="250" y="560" width="1028" height="70" fill="#6b7280"/><path class="rd" d="M254 596H1276" stroke="#fff" stroke-width="8" stroke-dasharray="60 60"/>
     <g class="bus"><rect x="-150" y="-150" width="300" height="130" rx="22" fill="${Y}" stroke="${INK}" stroke-width="6"/>${[-110,-40,30].map(x=>`<rect x="${x}" y="-126" width="54" height="46" rx="8" fill="#dff4ff" stroke="${INK}" stroke-width="4"/>`).join("")}<circle cx="-84" cy="-18" r="26" fill="${INK}"/><circle cx="84" cy="-18" r="26" fill="${INK}"/><circle cx="-84" cy="-18" r="9" fill="#fff"/><circle cx="84" cy="-18" r="9" fill="#fff"/></g>
     <g class="me"><path d="M-52 0h104M34 0l-14-96M4-96h28" fill="none" stroke="#7b5cff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-40" cy="8" r="13" fill="${INK}"/><circle cx="42" cy="8" r="13" fill="${INK}"/><circle cx="-14" cy="-108" r="25" fill="#ffd9b0" stroke="${INK}" stroke-width="5"/><path d="M-14-82v48l-16 32M-14-34l14 32M-14-66l28-26" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`;
     const q=c=>g.querySelector("."+c),rd=q("rd"),bus=q("bus"),me=q("me");return(s,T)=>{const c=k.ease(k.clamp(s/5));rd.setAttribute("stroke-dashoffset",(s*260%120).toFixed(1));bus.setAttribute("transform",`translate(${1000} ${588+2*Math.sin(T*22)})`);me.setAttribute("transform",`translate(${k.lerp(400,740,c)} 606)`)}}},
   {id:"t",type:"text",x:740,y:130,size:56,text:"Same speed? It looks still."},{id:"t2",type:"text",x:740,y:210,size:56,text:"Would light look still too?"}],
  beats:[
   {say:"Chase a bus. When you're going as fast as the bus, it seems to sit still beside you.",show:["d","t@0.55"]},
   {say:"So if you caught up with light, would you find a beam of light just hanging there, frozen? Einstein thought that was very strange. Nobody has ever found frozen light.",show:["t2@0.1"]}]},
 {title:"How fast is light?",bg:"space",host:"fizz",items:[
   {id:"d",type:"demo",x:760,y:360,make(g,k){const N=7.5,P=t=>{const w=t*2*Math.PI-Math.PI/2,r=165+t*9;return[r*Math.cos(w),r*Math.sin(w)]};g.innerHTML=`${earth(140)}<path class="l" fill="none" stroke="${Y}" stroke-width="6" stroke-linecap="round"/><circle class="p" r="13" fill="#fff" stroke="${Y}" stroke-width="6"/>`;const l=g.querySelector(".l"),p=g.querySelector(".p");return(s,T,m)=>{const n=k.clamp(m("go")/4.5)*N;let d="M"+P(0).map(v=>v.toFixed(1)).join(" ");for(let t=.04;t<n;t+=.04)d+="L"+P(t).map(v=>v.toFixed(1)).join(" ");l.setAttribute("d",d);const q=P(n);p.setAttribute("cx",q[0]);p.setAttribute("cy",q[1])}}},
   {id:"a",type:"text",x:760,y:80,size:58,text:"300,000 km every second",color:Y},{id:"b",type:"text",x:760,y:665,size:46,text:"7 and a half laps (slowed down!)"}],
  beats:[
   {say:"First, you should know who you're racing. Light covers three hundred thousand kilometres in one second.",show:["d@0.2","a@0.5"]},
   {say:"That's seven and a half times around the Earth, before you can say, wait for me!",mark:["go@0.05"],show:["b@0.3"],sfx:["whoosh@0.05"],dur:6.5}]},
 {title:"The headlight puzzle",bg:"space",host:"fizz",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){g.innerHTML=`<g class="s">${Array.from({length:16},(_,i)=>`<path d="M${(i*173)%980} ${110+(i*97)%440}h${40+i%4*20}" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>`).join("")}</g><g transform="translate(540 340)"><path class="b" fill="#fff3b0" opacity=".85"/><g transform="translate(-92 0)">${flame("f")}</g>${rocket(1)}</g>`;const q=c=>g.querySelector("."+c),b=q("b"),f=q("f"),st=[...q("s").children];return(s,T,m)=>{st.forEach((e,i)=>{const x=(((i*173)-s*420)%870+870)%870;e.setAttribute("transform",`translate(${300+x-(i*173)%980} 0)`)});f.setAttribute("transform",`scale(${1+.14*Math.sin(T*19)} 1)`);const L=k.clamp(m("on")/1.2)*600;b.setAttribute("d",`M116-8L${116+L} ${-8-L*.09}V${8+L*.09}L116 8z`)}}},
   {id:"sp",type:"text",x:540,y:462,size:46,text:"90% of light speed"},
   {id:"l1",type:"card",x:900,y:150,w:644,h:80,size:44,text:"On the rocket: 300,000 km/s"},{id:"l2",type:"card",x:900,y:570,w:644,h:80,size:44,text:"On the ground: 300,000 km/s"}],
  beats:[
   {say:"Here's my rocket, going at ninety percent of the speed of light. I may have adjusted it a little.",show:["d","sp@0.4"]},
   {say:"I switch on the headlights. You're standing on the ground, measuring that light. How fast is it going?",mark:["on@0.08"],sfx:["pop@0.08"]},
   {call:true,x:1100,y:510},
   {say:"If you said nearly double, that's a great guess! It's how a ball works, if you throw it from a moving bus. But light doesn't do that.",act:["shake@0.85"]},
   {say:"On the rocket, I measure three hundred thousand kilometres a second. And on the ground, you measure exactly the same.",show:["l1@0.3","l2@0.75"],sfx:["pop@0.3","ding@0.75"]},
   {say:"Scientists checked this very carefully in 1887. They looked for a change in light's speed as the Earth moved through space. They didn't find one, and that surprised everybody."}]},
 {title:"Something has to give",bg:"board",host:"fizz",items:[
   {id:"e",type:"text",x:760,y:190,size:76,text:"speed = distance ÷ time",in:"pop"},
   {id:"a",type:"card",x:520,y:350,w:336,h:80,size:44,text:"Speed: locked",fill:"#ffe08a"},{id:"b",type:"card",x:980,y:350,w:314,h:80,size:44,text:"Time: hmm...",fill:"#d8c9ff"},
   {id:"c",type:"text",x:760,y:480,size:56,text:"1905: Einstein lets time change",color:Y}],
  beats:[
   {say:"But that's a real problem. Speed is distance divided by time. You and I don't agree about how far the light went.",show:["e@0.25"]},
   {say:"And yet we get the same speed. So we can't agree about the time, either.",show:["a@0.2","b@0.75"],sfx:["pop@0.2","pop@0.75"]},
   {say:"Most scientists tried to change their ideas about light. In 1905, Einstein said, no, light is fine. It's time that changes.",show:["c@0.4"],sfx:["ding@0.4"],act:["hop@0.85"]}]},
 {title:"A clock made of light",bg:"space",host:"fizz",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){g.innerHTML=`${mir(X0,90)}${mir(X0,90+H)}<path d="M${X0} 90v${H}" stroke="#fff" stroke-width="3" stroke-dasharray="6 10" opacity=".45"/><circle class="p1" r="15" fill="${Y}"/>${k.tx(X0+90,150,"Your clock",48,"#fff","start")}<g class="n1">${k.tx(X0+90,232,"0",76,Y,"start")}</g>
     <g class="mv"><path class="tr" fill="none" stroke="${R}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><g class="cl"><path d="M-72 400l-34-26v212l34-26z" fill="#e8553f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-76 362H30q56 40 66 118-10 78-66 118H-76z" fill="#8fa2d8" fill-opacity=".38" stroke="#cfd8ea" stroke-width="5" stroke-linejoin="round"/>${mir(0,390)}${mir(0,390+H)}</g><circle class="p2" r="15" fill="${Y}"/>${k.tx(990,150,"My clock",48,"#fff","start")}<g class="n2">${k.tx(990,232,"0",76,R,"start")}</g></g>`;
     const q=c=>g.querySelector("."+c),p1=q("p1"),p2=q("p2"),tr=q("tr"),cl=q("cl"),mv=q("mv"),n1=q("n1").firstChild,n2=q("n2").firstChild;
     return(s,T,m)=>{const go=m("go"),run=go<0?-1:Math.min(go*.75,4.5),free=m("fly")<0?s*V/H:0,c1=run<0?free:run*V/H,c2=run<0?0:run*V/300;p1.setAttribute("cx",X0);p1.setAttribute("cy",90+H-H*zig(c1));n1.textContent=Math.floor(c1+1e-6)%100;mv.setAttribute("opacity",k.clamp(m("fly")*2));const x=X1+240*c2;cl.setAttribute("transform",`translate(${x} 0)`);p2.setAttribute("cx",x);p2.setAttribute("cy",390+H-H*zig(c2));let d=`M${X1} ${390+H}`;for(let i=1;i<=Math.floor(c2);i++)d+=`L${X1+240*i} ${390+H-H*zig(i)}`;tr.setAttribute("d",d+`L${x} ${390+H-H*zig(c2)}`);n2.textContent=Math.floor(c2+1e-6)}}},
   {id:"sp",type:"text",x:800,y:650,size:46,text:"Flying past at 80% of light speed"}],
  beats:[
   {say:"To catch time in the act, we need a very simple clock. Two mirrors, and one flash of light bouncing between them. Every time it hits a mirror, that's a tick.",show:["d@0.3"]},
   {say:"You keep that one. I'll take another just like it on my rocket, and I'll fly past you at eighty percent of the speed of light.",mark:["fly@0.4"],show:["sp@0.6"],sfx:["pop@0.4"]},
   {say:"While my flash goes up, my mirrors are moving sideways. So from where you're standing, is my light's path longer than yours, or shorter?"},
   {call:true,x:900,y:440},
   {say:"Watch it go!",mark:["go"],sfx:["whoosh"],dur:7.5},
   {say:"It's longer! You measure my light going on a slant. But it isn't allowed to go any faster. So it takes more time to reach each mirror.",act:["hop@0.05"]},
   {say:"Your clock ticked five times, and mine ticked three. And it isn't a fault in my clock. Everything on my rocket runs slow by the same amount. Even my heartbeat."},
   {say:"But I can't feel it. On my rocket, one second still feels like one second."}]},
 {title:"Numi knew it",bg:"board",host:"fizz",items:[
   {id:"nu",type:"cast",who:"numi",x:1130,y:640,scale:1.15},
   {id:"d",type:"demo",x:0,y:0,make(g,k){const u=78,O=[480,450];g.innerHTML=`<path d="M${O[0]} ${O[1]}h${4*u}v${-3*u}z" fill="#fff7e0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><g class="h">${`<path d="M${O[0]} ${O[1]}h${4*u}" stroke="${B}" stroke-width="13" stroke-linecap="round"/>`}${k.tx(O[0]+2*u,O[1]+58,"4 sideways",46,B)}</g><g class="v"><path d="M${O[0]+4*u} ${O[1]}v${-3*u}" stroke="${R}" stroke-width="13" stroke-linecap="round"/>${k.tx(O[0]+4*u+26,O[1]-1.4*u,"3 up",46,"#ff9a9a","start")}</g><g class="s"><path d="M${O[0]} ${O[1]}l${4*u} ${-3*u}" stroke="${Y}" stroke-width="13" stroke-linecap="round"/>${k.tx(O[0]+2*u-30,O[1]-1.5*u-40,"5 on the slant",46,Y,"end")}</g>`;const q=["h","v","s"].map(c=>g.querySelector("."+c));return(s,T,m)=>["h","v","s"].forEach((c,i)=>q[i].setAttribute("opacity",k.clamp(m(c)*4)))}},
   {id:"tt",type:"text",x:760,y:280,size:110,text:"5 and 3?",color:Y,in:"pop"},{id:"t",type:"text",x:760,y:110,size:56,text:"5 seconds for you, 3 for me"}],
  beats:[
   {by:"numi",say:"Did somebody say five and three?",show:["nu","tt@0.4"],sfx:["pop"],act:["hop:numi@0.2"]},
   {say:"Numi! How long have you been behind the blackboard?"},
   {by:"numi",say:"Long enough. In the time the light goes five steps along the slant, the rocket goes four steps sideways. So how far does the light climb?",hide:["tt"],show:["d@0.12"],mark:["s@0.35","h@0.62"]},
   {by:"numi",say:"Three! It's a right triangle. Nine plus sixteen is twenty-five. It's Pythagoras! I told you it was everywhere.",mark:["v@0.02"],sfx:["ding@0.02"],act:["hop:numi@0.1","hop:numi@0.6"]},
   {say:"So when five seconds pass for you, only three pass for me. And all it took was a triangle.",show:["t@0.2"]}]},
 {title:"How much time do you save?",bg:"board",host:"fizz",items:[
   {id:"e",type:"text",x:760,y:105,size:50,text:"my time = your time × √(1 − v² ÷ c²)",color:Y},
   {id:"d",type:"demo",x:0,y:0,make(g,k){const D=[["A jet",0,"10"],["10% of light speed",.1,"9.95"],["50%",.5,"8.7"],["80%",.8,"6"],["99%",.99,"1.4"]];g.innerHTML=k.tx(1060,172,"My seconds for 10 of yours",40,"#fff","end")+D.map(([n,v,t],i)=>{const y=196+i*72,w=430*Math.sqrt(1-v*v);return`<g class="b" data-w="${w}">${k.tx(650,y+38,n,40,"#fff","end")}<rect x="672" y="${y}" width="${w}" height="50" rx="8" fill="${i===4?R:B}" stroke="${INK}" stroke-width="4"/>${k.tx(672+w+16,y+38,t,42,Y,"start")}</g>`}).join("");const b=[...g.querySelectorAll(".b")];return(s,T,m)=>b.forEach((e,i)=>{const t=i<2?m("a")-i*.6:i<4?m("b")-(i-2)*.8:m("c");e.setAttribute("opacity",k.clamp(t*3));e.querySelector("rect").setAttribute("width",e.dataset.w*k.ease(k.clamp(t/.7)))})}}],
  beats:[
   {say:"Here's that triangle written as an equation. {v} is how fast I'm going, and {c} is the speed of light.",show:["e@0.1"]},
   {say:"In a jet, the difference is far too small to notice. Even at a tenth of light speed, ten of your seconds are nine point nine five of mine.",show:["d"],mark:["a@0.05"]},
   {say:"At half the speed of light, it's about eight point seven. At eighty percent, it's six.",mark:["b@0.05"]},
   {say:"And at ninety-nine percent, you live ten whole seconds, and I get one point four. You could say a whole sentence before I finished one word.",mark:["c@0.08"],sfx:["ding@0.1"],act:["shake@0.85"]}]},
 {title:"Raining muons",bg:"outside",host:"fizz",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){const XS=[660,780,900];g.innerHTML=`<path d="M400 90V560" stroke="${INK}" stroke-width="5"/><path d="M386 90h28M386 560h28" stroke="${INK}" stroke-width="5"/>${k.tx(424,106,"15 km up",42,INK,"start")}${k.tx(424,552,"Ground",42,INK,"start")}<g class="no"><path d="M610 112H960" stroke="#c23b28" stroke-width="6" stroke-dasharray="14 10"/>${k.tx(950,182,"Should stop here",40,"#a32c1c","start")}</g>${XS.map(()=>`<g class="m"><path d="M0-70V-16" stroke="#7b5cff" stroke-width="7" stroke-linecap="round" opacity=".5"/><circle r="17" fill="#7b5cff" stroke="${INK}" stroke-width="5"/></g>`).join("")}`;const M=[...g.querySelectorAll(".m")],no=g.querySelector(".no");return(s,T,m)=>{no.setAttribute("opacity",k.clamp(m("no")*3));M.forEach((e,i)=>{const t=m("fall")-i*.5,y=t<0?90+4*Math.sin(T*8+i):90+470*k.clamp((t%2.6)/1.7);e.setAttribute("transform",`translate(${XS[i]} ${y})`);e.setAttribute("opacity",t>0&&t%2.6>1.75?0:1)})}}},
   {id:"t",type:"text",x:740,y:650,size:46,text:"About one a second through your hand"}],
  beats:[
   {say:"It's a lovely story. But is it true? Let's ask some muons. They're tiny particles, made high in the air when rays from space crash into it.",show:["d@0.35"]},
   {say:"A muon lasts about two millionths of a second. Even at nearly the speed of light, that's enough time to go about six hundred and sixty metres.",mark:["no@0.6"],sfx:["wrong@0.7"]},
   {say:"The ground is fifteen kilometres down. Hardly any should make it. And yet, hold out your hand. About one every second goes right through it!",mark:["fall@0.3"],show:["t@0.6"],act:["hop@0.6"]},
   {say:"They're moving so fast that we measure their time running slow. So they last long enough to reach the ground. Relativity is passing through your hand right now."}]},
 {title:"The map on your phone",bg:"space",host:"fizz",items:[
   {id:"pip",type:"pip",x:930,y:130,scale:.8},
   {id:"d",type:"demo",x:760,y:640,make(g,k){g.innerHTML=`<path d="M-248 78A260 260 0 1 1 248 78z" fill="#3aa0e0" stroke="${INK}" stroke-width="6"/><path d="M-180-120q60-90 150-70 40 40-20 70-20 60-70 40-50 4-60-40z" fill="#5fbb4c"/><path d="M60-150q90-20 130 50-30 60-90 30z" fill="#5fbb4c"/><path class="w" d="M150-420L20-246" stroke="${Y}" stroke-width="6" stroke-dasharray="14 12"/><g transform="translate(170 -450)"><path d="M-120-22h76v44h-76zM44-22h76v44H44z" fill="#2f6fd0" stroke="#fff" stroke-width="4"/><path d="M-44 0H44" stroke="#fff" stroke-width="8"/><rect x="-34" y="-36" width="68" height="72" rx="10" fill="#eef3ff" stroke="${INK}" stroke-width="5"/></g><g transform="translate(10 -262)"><rect x="-19" y="-34" width="38" height="68" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cy="-6" r="8" fill="${R}"/></g>`;const w=g.querySelector(".w");return s=>w.setAttribute("stroke-dashoffset",-s*50)}},
   {id:"a",type:"card",x:450,y:110,w:380,h:80,size:44,text:"Speed: 7 slower"},{id:"b",type:"card",x:450,y:200,w:600,h:80,size:44,text:"Weaker gravity: 45 faster"},{id:"c",type:"card",x:450,y:290,w:402,h:80,size:44,text:"Total: 38 faster",fill:"#ffe08a"},
   {id:"u",type:"text",x:425,y:368,size:44,text:"millionths of a second a day"}],
  beats:[
   {say:"Here's one you can use. Your phone finds where it is by listening to very exact clocks on satellites.",show:["d@0.1"]},
   {say:"Those satellites are moving fast, so their clocks lose about seven millionths of a second a day.",show:["a@0.5","u@0.7"]},
   {say:"But Einstein found that gravity slows time too. Up there, gravity is weaker, so the clocks also gain about forty-five.",show:["b@0.7"]},
   {say:"Altogether, they gain thirty-eight. If engineers ignored that, your map would drift by about ten kilometres every day. You'd order a pizza, and it would visit someone else.",show:["c@0.08"],sfx:["ding@0.08"],act:["shake@0.9"]}]},
 {title:"The ten-year trip",bg:"space",host:"fizz",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){g.innerHTML=`<g transform="translate(450 330)">${earth(80)}</g><circle cx="1150" cy="330" r="34" fill="${Y}"/><path d="M550 330H1100" stroke="#fff" stroke-width="4" stroke-dasharray="6 14" opacity=".5"/><g class="r">${rocket(.62)}</g>${k.tx(450,480,"Earth",44,"#fff")}<g>${k.tx(450,540,"0 years",56,B)}</g>${k.tx(800,480,"Rocket",44,"#fff")}<g>${k.tx(800,540,"0 years",56,R)}</g>`;const r=g.querySelector(".r"),t=[...g.querySelectorAll("text")],a=t[1],b=t[3];return(s,T,m)=>{const p=k.clamp(m("go")/6),o=p<.5?p*2:2-p*2;r.setAttribute("transform",`translate(${k.lerp(600,1050,o)} 330) scale(${p<.5?1:-1} 1)`);a.textContent=(p*10).toFixed(p===1?0:1)+" years";b.textContent=(p*6).toFixed(p===1?0:1)+" years"}}},
   {id:"t",type:"text",x:760,y:140,size:58,text:"A one-way trip to the future",color:Y}],
  beats:[
   {say:"So, let's go on a trip. I fly away at eighty percent of the speed of light, turn round, and come home.",show:["d@0.1"],mark:["go@0.4"],sfx:["whoosh@0.4"],dur:11},
   {say:"Ten years have gone by on Earth, but I'm only six years older. If I had a twin at home, my twin would now be four years older than me!",},
   {say:"It's a real way to travel into the future. There's just no return ticket.",show:["t@0.05"],sfx:["ding@0.05"]}]},
 {title:"Einstein's answer",bg:"space",host:"fizz",items:[
   {id:"a",type:"text",x:760,y:190,size:60,text:"More speed needs more energy.\nLight speed needs endless energy."},{id:"b",type:"text",x:760,y:380,size:72,text:"You can never catch light",color:Y,in:"pop"}],
  beats:[
   {say:"So could you ever catch that beam? The closer you get to light speed, the more energy it takes to go just a little faster.",show:["a@0.5"]},
   {say:"To get all the way there, you'd need an endless amount. And my fuel tank is quite small."},
   {say:"And however hard you chase it, light still leaves you at full speed. So there's no frozen light. The daydream finally had its answer.",show:["b@0.1"],sfx:["ding@0.1"],act:["hop@0.6"]}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[
   {id:"h",type:"text",x:760,y:110,size:70,text:"Boss question",color:Y,in:"pop"},
   {id:"d",type:"demo",x:0,y:0,make(g,k){g.innerHTML=`<g class="r">${rocket(.9)}</g><g transform="translate(1010 480)">${earth(70)}</g>${k.tx(1010,600,"You",48,"#fff")}<g class="q">${k.tx(1010,390,"?",96,Y)}</g>`;const r=g.querySelector(".r");return(s,T)=>r.setAttribute("transform",`translate(${640+16*Math.sin(T*1.3)} ${300+7*Math.sin(T*2)})`)}}],
  beats:[
   {say:"You made it to the boss question! And this one has kept university students awake.",show:["h@0.4"],sfx:["ding@0.4"],act:["hop@0.4"]},
   {say:"When I fly past, you measure my clock running slow.",show:["d@0.2"]},
   {say:"But from my window, I'm the one sitting still, and you're the one flying past. So what do I measure about your clock?"},
   {call:true,x:690,y:500},
   {say:"Think about whose light goes on the slant. Then look under the video for the answer. I'll wait. I have plenty of time."}]}]});
}
