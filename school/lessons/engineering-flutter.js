/* E9. The bridge that danced. Tacoma Narrows, opened 1 July 1940, fell 7 November 1940 in a wind of about 42 mph (68 km/h); built for 120 mph. Solid girders 8 ft (2.4 m) deep. Twist about 45 degrees,
   one swing every 4 to 5 s; whirlpools would have come off about once a second (Billah & Scanlan 1991; STRUCTURE magazine "Revisiting the Galloping Gertie"). New bridge 1950: open trusses and gratings.
   The graphs solve twist'' + (own damping - wind) twist' + w^2 twist = 0 step by step. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,pts,person,poly,car}=School.K,PI=Math.PI,GR="#2f8f3c",BL="#2a7fb8";
const throws=D("th",g=>{g.innerHTML=["Throw more","Throw faster"].map((s,k)=>`<g class="r">${t(560+k*440,170,s,50)}${dot(560+k*440,300,k?36:60,C.orange,6)}${arrow(560+k*440+(k?50:74),300,560+k*440+(k?190:130),300,BL,10)}</g>`).join("")+G("w",t(780,520,"Same fuel? Faster wins.",60,GR));const r=qa(g,"r"),w=q(g,"w")[0];return(s,TT,m)=>{r.forEach(x=>op(x,1));op(w,m("w")*3)}});
/* the whole bridge from the side: how = twist, bounce or both */
const bridge=(id,o={})=>D(id,g=>{const L=430,R=1150,Y=390;g.innerHTML=`<path d="M300 600H1280V720H300z" fill="#4aa3d8"/>`+G("bk","")+[500,1060].map(x=>line([[x,150],[x,640]],"#5a6b87",20)).join("")+`<path class="ca" fill="none" ${S(6)}/><path class="ha" fill="none" ${S(2.5)}/>`+G("dk","")+`<path class="fa" fill="#8b98b3" ${S(4)}/>`;const[ca,ha,dk,fa,bk]=q(g,"ca","ha","dk","fa","bk");const N=48,xs=range(N+1,i=>310+i*970/N),mid=x=>(x-500)/560;const cab=x=>{const u=mid(x);return u<0?150+(500-x)*1.15:u>1?150+(x-1060)*1.15:150+190*4*u*(1-u)};
 return(s,TT,m)=>{const tw=m("tw"),go=o.bounce?1:0,a=(o.pre?66:tw<0?0:66*(1-Math.exp(-tw/3.5)))*(m("br")>0?Math.exp(-m("br")*.8):1),bo=go?26*(1-e(tw,1)):0,w=2*PI/(o.T||2.4),br=m("br"),u=x=>{const z=mid(x);return z<0||z>1?0:z};const yy=(x,k)=>{const z=mid(x),i=z>0&&z<1;let y=Y+(i?bo*Math.sin(z*3*PI)*Math.sin(TT*2.6):0)+k*(9+(i?a*Math.sin(2*PI*z)*Math.sin(w*TT):0));if(br>0&&z>.36&&z<.66)y+=520*Math.max(0,br-Math.abs(z-.5)*3)**2;return y};
 dk.innerHTML=range(N,i=>{const x=xs[i],X=xs[i+1],a1=yy(x,1),b1=yy(x,-1),a2=yy(X,1),b2=yy(X,-1);if(br>0&&(a1>640||a2>640))return"";if(br>0&&[.36,.66].some(k=>(mid(x)-k)*(mid(X)-k)<0))return"";return`<path d="M${pts([[x,a1],[X,a2],[X,b2],[x,b1]])}z" fill="${a1>b1?"#7f8ca8":"#56627d"}"/><path d="M${pts([[x,a1],[X,a2]])}M${pts([[x,b1],[X,b2]])}" ${S(5)}/>`}).join("");
 ca.setAttribute("d","M"+pts(xs.filter(x=>cab(x)<Y).map(x=>[x,cab(x)])));ha.setAttribute("d",xs.filter((x,i)=>i%2===0&&mid(x)>0&&mid(x)<1&&!(br>0&&mid(x)>.36&&mid(x)<.66)).map(x=>`M${x.toFixed(1)} ${cab(x).toFixed(1)}V${yy(x,1).toFixed(1)}`).join(""))}});
/* a swing, pushed in time or out of time: worked out step by step */
const SW=[1,.62].map(r=>{const o=[];let x=.06,v=0;const w=2*PI/2.2;for(let i=0;i<2400;i++){v+=(-w*w*x-.16*v+.62*Math.sin(r*w*i/200))/200;x+=v/200;if(i%5===0)o.push(x)}return o});
const swing=D("sw",g=>{g.innerHTML=["In time","Out of time"].map((s,k)=>{const x=560+k*440;return line([[x-120,540],[x-60,150],[x+60,150],[x+120,540]],"#5a6b87",14)+`<g class="s" transform="translate(${x} 158)"><path d="M-16 0V250M16 0V250" ${S(5)}/>${at(0,264,box(-34,-6,68,14,C.wood,5,4)+at(0,30,person([C.purple,C.orange][k]),1))}</g>`+t(x,128,s,48,k?C.brick:GR)}).join("");const ss=qa(g,"s");return(s,TT,m)=>{const v=m("pu");ss.forEach((z,k)=>{const i=Math.max(0,Math.min(SW[k].length-1,Math.floor(v*40)));z.setAttribute("transform",`translate(${560+k*440} 158) rotate(${v<0?0:(SW[k][i]*52).toFixed(2)})`)})}});
const deck=`<path d="M-120-44V44M120-44V44" ${S(17)}/><path d="M-120-44V44M120-44V44" ${S(8,"#8b98b3")}/><path d="M-120 0H120" ${S(17)}/><path d="M-120 0H120" ${S(8,"#8b98b3")}/>`,air=(TT,y0=140,n=8)=>range(n,i=>{const x=330+((TT*260+i*137)%230),y=y0+i*(400/n);return`<path d="M${x.toFixed(1)} ${y}h60" ${S(6,"#7cc4ee")}/>`}).join("");
const swirl=(r,c,d)=>`<path d="M${r} 0A${r} ${r} 0 1 1 0 ${-r*d}Q${r*.55} ${-r*.5*d} ${r*.2} 0" fill="none" ${S(6,c)}/>`;
const vort=D("vo",g=>{g.innerHTML=G("a","")+at(640,330,deck)+G("v","")+G("tx",box(420,520,740,120,"#fff1c9",16,5)+t(790,570,"Whirlpools: one every second",44,BL)+t(790,622,"The bridge: one twist every 5 seconds",40,C.brick));const[a,v,tx]=q(g,"a","v","tx");return(s,TT,m)=>{a.innerHTML=air(TT);v.innerHTML=range(6,i=>{const k=Math.floor(TT)-i,u=TT-k;return at(780+u*82,330+(k%2?-52:52),swirl(12+Math.min(30,u*22),BL,k%2?1:-1),Math.max(.01,Math.min(1,(5.2-u))))}).join("");op(tx,m("no")*3)}});
/* the deck end-on: the twist and the push it makes */
const RUN=(k)=>{const o=[];let x=.055,v=0;const w=2*PI/2.2;for(let i=0;i<4000;i++){v+=(-w*w*x-(k)*v*(1-Math.min(1,(x/.95)**2)*(k<0?1:0)))/200;x+=v/200;if(i%5===0)o.push(x)}return o},RS=[RUN(.55),RUN(0),RUN(-.62)],MX=Math.max(...RS[2].map(Math.abs));RS[2]=RS[2].map(v=>v/MX);
const end=D("en",g=>{g.innerHTML=G("a","")+G("d",deck)+G("p","")+G("s","");const[a,d,p,sw]=q(g,"a","d","p","s");return(s,TT,m)=>{const v=m("tw"),x=v<0?0:RS[2][Math.min(799,Math.floor(v*40))],x2=v<0?0:RS[2][Math.min(799,Math.floor(v*40)+4)],dir=x2>x?1:-1,A=x*46;tr(d,800,330,A);a.innerHTML=air(TT);const r=A*PI/180,mg=Math.min(1,Math.abs(x)*2.2);p.innerHTML=mg<.12||m("pu")<0?"":[-1,1].map(k=>{const X=800+k*150*Math.cos(r),Y=330+k*150*Math.sin(r),up=k*dir;return arrow(X,Y,X-up*Math.sin(r)*0,Y+up*(40+70*mg),C.brick,11)}).join("");sw.innerHTML=mg<.15?"":at(720,330-Math.sign(x)*70,swirl(16+28*mg,BL,Math.sign(x)))}});
const graph=D("gr",g=>{const nm=["Gentle wind: it dies away","Critical wind: it carries on","Stronger wind: it grows!"],co=[GR,"#b87800",C.brick];g.innerHTML=nm.map((n,i)=>`<g class="r">${box(330,66+i*186,890,168,"#fff",14,5)}${line([[356,162+i*186],[1196,162+i*186]],"#d9d2bd",4)}<path class="l" fill="none" ${S(6,co[i])}/>${t(356,108+i*186,n,40,co[i],"start")}</g>`).join("");const r=qa(g,"r"),l=qa(g,"l");return(s,TT,m)=>r.forEach((x,i)=>{const v=m("g"+i);op(x,v*3);if(v>=0)l[i].setAttribute("d","M"+pts(range(Math.max(2,Math.floor(cl(v/5)*168)),k=>[356+k*5,166+i*186-RS[i][Math.min(799,k*4)]*(i===2?64:420)])))})});
const eq=D("eq",g=>{g.innerHTML=box(330,150,890,230,"#fff",18,6)+t(775,226,"What slows the twist down",50)+t(566,320,"the bridge's grip",50,GR)+t(786,320,"−",60)+t(990,320,"the wind's push",50,C.brick)+G("z",t(775,480,"Below zero, every swing",54)+t(775,550,"is bigger than the last",54));const z=q(g,"z")[0];return(s,TT,m)=>op(z,m("z")*3)});
const newb=D("nb",g=>{const X=range(9,i=>380+i*100);g.innerHTML=t(780,120,"Old: a solid wall",48)+box(380,150,800,70,"#8b98b3",4,6)+G("n",t(780,340,"New: let the wind through",48,GR)+line([[380,380],[1180,380]],ink,12)+line([[380,500],[1180,500]],ink,12)+`<path d="M${X.map((x,i)=>x+" "+(i%2?380:500)).join("L")}" fill="none" ${S(9)}/>`+`<path d="${X.map(x=>`M${x} 380V500`).join("")}" ${S(7)}/>`)+G("w","");const[n,w]=q(g,"n","w");return(s,TT,m)=>{op(n,m("n")*3);w.innerHTML=m("n")<.3?"":range(4,i=>{const u=(TT*.6+i/4)%1,x=500+i*200;return`<path d="M${x} ${(420+u*40).toFixed(1)}q-10 18 6 30t-4 30" fill="none" ${S(6,"#3aa0e0")} opacity="${(1-u).toFixed(2)}"/>`}).join("")}});
const good=D("go",g=>{g.innerHTML=G("f",line([[440,170],[440,560]],"#5a6b87",14)+`<path class="fl" fill="${C.red}" ${S(6)}/>`+t(560,620,"A flag",46))+G("v",dot(990,320,120,"#ffb3c7",7)+`<path class="vo" fill="#5a1f33" ${S(6)}/>`+t(990,520,"Your voice",46)+t(990,572,"(looking down your throat)",36));const[fl,f,v,vo]=q(g,"fl","f","v","vo");return(s,TT,m)=>{const p=range(21,i=>[446+i*12.5,180+(i/20)*26*Math.sin(TT*7-i*.42)]);fl.setAttribute("d","M"+pts([...p,...[...p].reverse().map(a=>[a[0],a[1]+150])])+"z");op(v,m("v")*3);const o=8+26*Math.max(0,Math.sin(TT*14));vo.setAttribute("d",`M990 230Q${990+o} 320 990 410Q${990-o} 320 990 230z`)}});
School.lesson({id:"engineering-flutter",who:"gizmo",pip:"Pip was holding on to the top of a bridge tower.",
 goals:["What resonance is, and why it isn't the whole story","How a steady wind can make something shake harder and harder","How engineers stop it"],
 words:[["Resonance","When small pushes, at just the right rhythm, build up a big swing."],["Damping","Anything that takes energy out of a swing, so it dies away."],["Flutter","When a moving thing makes the wind push it further, so it feeds itself."],["Feedback","When what comes out goes back in, and changes what happens next."]],
 boss:["How could you stop a bridge from fluttering, without making it any heavier?","Change how it meets the wind. Cut slots in the road, or use open frames, so the air slips through. Give the edges a smooth, pointed shape, like a wing, so the wind can't get a grip. Make the deck a closed box, which is very stiff against twisting for its weight. Or add dampers, which soak up the energy. Modern bridges use all of these tricks."],
 next:{place:"engineering",text:"Test your own bridge at the Build Yard."},
 scenes:[
 {title:"A new bridge, and a windy day",bg:"outside",host:"gizmo",items:[throws,P("ti",740,96,"The bridge that danced",70),bridge("b0"),School.K.pip(1060,132,.5)],beats:[
  {say:"What's better for a rocket, throwing more or throwing faster? For a single throw, it's a tie.",hide:["ti@0","b0@0","pip@0"],show:["th@0.04"]},
  {say:"But for the same amount of fuel, faster wins, because you have to carry whatever you throw.",mark:["w@=faster wins"]},
  {say:"Now, here's a detective story. In July 1940, a beautiful new bridge opened at Tacoma, in America. It was built to survive a wind of a hundred and twenty miles an hour.",hide:["th@0"],show:["b0@=beautiful","pip@=beautiful","ti@=detective"],sfx:["ding@=beautiful"]},
  {say:"Four months later, in a wind of only forty-two miles an hour, it tore itself to pieces. So, what happened?",act:["shake@=tore"],sfx:["thud@=pieces"]}]},
 {title:"Galloping Gertie",bg:"outside",host:"gizmo",items:[bridge("b1",{bounce:1,T:2.6})],beats:[
  {say:"It was a wobbly bridge from the start. Even a light breeze made the road ripple. People called it Galloping Gertie, and drove over it for fun!",act:["hop@=fun"]},
  {say:"But on the seventh of November, it did something new. It began to twist.",mark:["tw@=twist"],sfx:["whoosh@=twist"]},
  {say:"One side of the road went up while the other side went down, and it got worse, and worse.",dur:10}]},
 {title:"Suspect number one",bg:"outside",host:"gizmo",items:[swing],beats:[
  {say:"Here's our first suspect. It's called resonance, and you've used it yourself, on a swing. A swing has its own favourite rhythm."},
  {say:"Push in time with it, and tiny pushes add up to a huge swing. Push at the wrong rhythm, and you get nowhere.",mark:["pu@=Push"],dur:9},
  {say:"So perhaps the wind was pushing in time with the bridge? That's what lots of books still say. But a steady wind doesn't push in time with anything. Does it?"}]},
 {title:"Checking the alibi",bg:"paper",host:"gizmo",items:[vort],beats:[
  {say:"Well, it can. When wind blows past a blunt shape, it leaves a trail of whirlpools, first on one side, and then on the other. Each one gives a little tug."},
  {say:"So let's check the rhythm. In that wind, the whirlpools would have come about once every second.",sfx:["tick@=once"]},
  {say:"But the bridge was twisting once every five seconds. It's the wrong rhythm! Our suspect has an alibi.",mark:["no@=five"],sfx:["wrong@=wrong"],act:["shake@=wrong"]}]},
 {title:"The real culprit",bg:"paper",host:"gizmo",items:[end],beats:[
  {say:"Let's look at the bridge from the end. It's shaped like a letter {H}, with solid walls to catch the wind."},
  {say:"Suppose it tips, just a tiny bit. Now the wind curls over the edge, and pushes. Not back to where it was, but the way that it's already going!",mark:["tw@=tips","pu@=pushes"],dur:9},
  {say:"The road springs back, swings past the middle, and tips the other way. And the wind pushes again, the same way that it's moving. Every swing gets a bit more energy."},
  {say:"So the wind doesn't need a rhythm. The bridge makes the rhythm by itself, and the wind just feeds it. That's called flutter.",sfx:["ding@=flutter"]}]},
 {title:"A tug of war",bg:"paper",host:"gizmo",items:[eq],beats:[
  {say:"Anything that swings loses a little energy each time. That's damping. It's why a swing stops when you stop pushing."},
  {say:"The wind works against that. The faster it blows, the more of the damping it cancels. And if it cancels more than all of it, every swing is bigger than the last.",mark:["z@=every swing"],sfx:["thud@=every swing"]}]},
 {title:"One small step in wind speed",bg:"paper",host:"gizmo",items:[graph],beats:[
  {say:"Here's what that looks like, when you do the sums. In a gentle wind, a wobble dies away.",mark:["g0@=gentle"],dur:6.5},
  {say:"At one exact speed, it neither grows nor shrinks. That's the critical speed.",mark:["g1@=neither"],dur:6.5},
  {say:"Go just a little bit faster, and the same tiny wobble grows and grows. It doesn't take a hurricane. It only takes a few miles an hour too many.",mark:["g2@=faster"],sfx:["whoosh@=grows"],dur:9}]},
 {title:"Eleven o'clock",bg:"outside",host:"gizmo",items:[bridge("b2",{T:3,pre:1})],beats:[
  {say:"By ten o'clock that morning, the road was tipping by as much as forty-five degrees, one way and then the other."},
  {say:"Steel bends, and bends back. But not for ever. Just after eleven, the middle of the bridge let go.",mark:["br@=let go"],sfx:["thud@=let go"],dur:8.5},
  {say:"Nobody was killed, but a dog called Tubby was lost in a car on the bridge. And engineers all over the world stopped, and went back to their drawing boards."}]},
 {title:"Letting the wind through",bg:"paper",host:"gizmo",items:[newb],beats:[
  {say:"The old bridge had solid walls along its sides, taller than a person. To the wind, it was one long sail."},
  {say:"The new one opened in 1950. It has open frames instead of walls, and slots in the road, so the air goes straight through.",mark:["n@=open frames"],sfx:["ding@=straight"]},
  {say:"And ever since then, models of big bridges have been tested in a wind tunnel first. Aeroplane wings are tested as well, because wings can flutter too."}]},
 {title:"Flutter can be friendly",bg:"paper",host:"gizmo",items:[good],beats:[
  {say:"Flutter isn't always a villain. It's why a flag flaps in a steady wind. Nobody's shaking it. The cloth and the air take turns pushing each other."},
  {say:"And you're doing it every time you speak! You blow steady air between two small folds in your throat.",mark:["v@=speak"]},
  {say:"They start to flutter, more than a hundred times a second, and that's your voice.",sfx:["ding@=voice"],act:["hop@=voice"]}]},
 {title:"The boss question",bg:"boss",host:"gizmo",items:[School.K.boss(),A("br",770,400,`<path d="M-330 0H330" ${S(26)}/><path d="M-330 0H330" ${S(14,"#8b98b3")}/><path d="M-180-170V150M180-170V150" ${S(18,"#c3cce0")}/><path d="M-330-10Q-250-60-180-170Q0 60 180-170Q250-60 330-10" fill="none" ${S(7,"#fff")}/>`)],beats:[
  {say:"So the wind didn't knock that bridge down. It talked the bridge into shaking itself apart. Now, the boss question.",show:["boss@=boss"],hide:["br@0"],sfx:["ding@=boss"]},
  {say:"You could stop the flutter by making the bridge very heavy and very stiff. But steel costs money, and the cables have to hold it all up.",show:["br@=bridge"]},
  {say:"So how would you stop it without adding any weight?"},
  {call:true,x:1150,y:290},
  {say:"Don't fight the wind. Think about where the wind wants to go."}]}]});
}
