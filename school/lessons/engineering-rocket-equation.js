/* E11. The rocket's cruel equation. Tsiolkovsky 1903: speed gained = exhaust speed x ln(full mass / empty mass). Exhaust 3.3 km/s, tanks and engines 8% of a stage, payload 1 t, all worked out below.
   One stage of 100 t: 8.0 km/s. Two stages, 100 t in all: 11.6 km/s. Orbit needs about 9.4 km/s with losses. Saturn V: 110 m, about 2,900 t, over nine tenths propellant; the Apollo 11 capsule that came home, about 5.5 t.
   A drink can is about 94% drink by weight (Don Pettit, NASA, "The tyranny of the rocket equation"). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,pts,person}=School.K,PI=Math.PI,GR="#2f8f3c",BL="#2a7fb8";
/* a rocket, foot at 0,0. h = height, w = width */
const rk=(w,h,c="#f3f6fc")=>`<path d="M${-w/2} 0L${-w*.95} 14V${-h*.12}L${-w/2} ${-h*.26}zM${w/2} 0L${w*.95} 14V${-h*.12}L${w/2} ${-h*.26}z" fill="${C.brick}" ${S(4)}/><path d="M${-w/2} 0V${-h*.78}Q${-w/2} ${-h*.93} 0 ${-h}Q${w/2} ${-h*.93} ${w/2} ${-h*.78}V0z" fill="${c}" ${S(5)}/>`;
const flame=(w,h,TT)=>`<path d="M${-w*.38} 2Q${-w*.3} ${h*.6} ${(w*.12*Math.sin(TT*23)).toFixed(1)} ${(h*(.85+.15*Math.sin(TT*31))).toFixed(1)}Q${w*.3} ${h*.6} ${w*.38} 2z" fill="${C.orange}" ${S(4)}/><path d="M${-w*.18} 2Q0 ${h*.7} ${w*.18} 2z" fill="${C.yellow}"/>`;
const moonr=D("mr",g=>{g.innerHTML=at(560,610,rk(74,480))+G("f","")+at(930,560,`<path d="M-46 0Q0 22 46 0L20-60H-20z" fill="#dfe4ee" ${S(5)}/>`)+t(560,80,"Launch: 2,900 tonnes",42,"#fff")+G("b",t(930,420,"Home: 5.5 tonnes",42,C.yellow))+G("tw",t(990,250,"2 kg back for every",44,"#fff")+t(990,306,"1,000 kg launched",44,"#fff"));const[b,tw]=q(g,"b","tw");return(s,TT,m)=>{op(b,m("b")*3);op(tw,m("tw")*3)}});
/* a sledge that throws pumpkins: 20 kg sledge, eight 10 kg pumpkins, thrown at 10 m/s */
const VV=(()=>{const o=[0];let v=0;for(let k=0;k<8;k++){v+=10*10/(100-10*k);o.push(v)}return o})();
const sled=D("sl",g=>{g.innerHTML=line([[330,470],[1240,470]],"#9fd4f0",10)+G("sl",`<path d="M-120 0H110q24-4 26-26M-90 0v-24M80 0v-24M-120-24H120" fill="none" ${S(9)}/>`+range(8,i=>`<g class="p" transform="translate(${-92+(i%4)*48} ${-48-(i>>2)*42})"><ellipse rx="25" ry="21" fill="${C.orange}" ${S(4)}/></g>`).join("")+box(76,-80,44,54,C.blue,8,4)+dot(98,-62,5,ink,0))+`<g class="fl"><ellipse rx="25" ry="21" fill="${C.orange}" ${S(4)}/></g>`+range(8,i=>`<g class="b">${box(420+i*96,0,66,10,GR,5,4)}</g>`).join("")+t(790,630,"",46);const sl=q(g,"sl")[0],ps=qa(g,"p"),fl=q(g,"fl")[0],bs=qa(g,"b"),tx=g.querySelector(":scope>text");return(s,TT,m)=>{const v=m("go"),k=v<0?0:Math.min(8,Math.floor(v/.95)+1),u=v<0?1:v-(k-1)*.95;tr(sl,820+4*k,466,0,1);ps.forEach((p,i)=>op(p,7-i<k?0:1));op(fl,v>=0&&u<.8?1:0);tr(fl,720-u*560,400+u*u*90);bs.forEach((b,i)=>{const H=(VV[i+1]-VV[i])*44*(i<k?e(i===k-1?u:1,.4):0),r=b.firstChild;op(b,i<k?1:0);r.setAttribute("y",(270-H).toFixed(1));r.setAttribute("height",H.toFixed(1))});tx.textContent=v<0?"20 kg sledge, 80 kg of pumpkins":`Throw ${k}: +${(VV[k]-VV[k-1]).toFixed(1)} m/s`}});
const VE=3.3,K0=.08,one=M=>VE*Math.log(M/(1+K0*(M-1)));
/* bigger and bigger rockets, with weightless tanks: 1 tonne on top */
const big=D("bi",g=>{const R=[2,4,8,16,32],hs=[60,86,124,178,256];g.innerHTML=R.map((r,i)=>`<g class="r">${at(410+i*188,430,rk(26+i*13,hs[i]))}${t(410+i*188,492,r-1+" t fuel",40)}${t(410+i*188,556,(VE*Math.log(r)).toFixed(1)+" km/s",40,C.brick)}</g>`).join("")+t(780,626,"One tonne of cargo on top",42,"#5a6480");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const curve=D("cu",g=>{const X=M=>430+M*7.2,Y=v=>560-v*30;g.innerHTML=line([[430,110],[430,560],[1190,560]],ink,6)+t(640,612,"tonnes of fuel",42)+t(350,130,"km/s",40)+line([[430,Y(9.4)],[1190,Y(9.4)]],GR,5,'stroke-dasharray="16 14"')+t(1080,Y(9.4)-16,"Orbit: 9.4",44,GR)+[4,8].map(v=>t(412,Y(v)+14,v,40,ink,"end")).join("")+`<path class="a" fill="none" ${S(9,C.purple)}/><path class="b" fill="none" ${S(9,C.brick)}/>`+G("la",t(690,92,"Tanks that weigh nothing",40,C.purple))+G("lb",t(800,Y(7)+62,"Real tanks",44,C.brick));const[a,b,la,lb]=q(g,"a","b","la","lb"),d=(f,u)=>"M"+pts(range(60,i=>{const M=1+103*u*(i/59)**1.8;return[X(M),Y(f(M))]}));return(s,TT,m)=>{const u=cl(m("a")/3),v=cl(m("b")/3);op(a,u*9);op(b,v*9);if(u>0)a.setAttribute("d",d(M=>VE*Math.log(M),u));if(v>0)b.setAttribute("d",d(one,v));op(la,(u-.9)*10);op(lb,(v-.9)*10)}});
const rule=D("ru",g=>{g.innerHTML=G("a",t(500,226,"Speed gained",54)+t(500,290,"= exhaust speed",54,BL)+t(500,354,"× log of",54)).replace("× log of","× log of")+G("fr",t(960,270,"full rocket",54,C.brick)+line([[790,296],[1130,296]],ink,7)+t(960,362,"empty rocket",54,GR))+G("n",t(780,500,"Twice the speed?",50)+t(780,566,"Square that fraction!",56,C.brick));const[n]=q(g,"n");return(s,TT,m)=>op(n,m("n")*3)});
const can=D("ca",g=>{g.innerHTML=at(560,340,`<path d="M-86-150Q-86-172-66-178H66Q86-172 86-150V150Q86 170 66 176H-66Q-86 170-86 150z" fill="${C.red}" ${S(7)}/><ellipse cy="-176" rx="66" ry="14" fill="#c3cce0" ${S(5)}/><path d="M-86-40Q0 20 86-40V60Q0 120-86 60z" fill="#fff" opacity=".85"/>`)+t(560,580,"94% drink",50)+G("r",at(980,520,rk(110,400))+t(980,580,"Over 90% fuel",50));const r=q(g,"r")[0];return(s,TT,m)=>op(r,m("r")*3)});
/* staging: two rockets of the same weight */
const stage=D("st",g=>{g.innerHTML=G("p1",at(560,540,rk(84,330)))+G("s1",at(980,540,`<path d="M-42 0L-80 14V-40L-42-86zM42 0L80 14V-40L42-86z" fill="${C.brick}" ${S(4)}/>`+box(-42,-220,84,220,"#dfe6f5",4,5)))+G("s2",at(980,316,`<path d="M-30 0V-66Q-30-96 0-116Q30-96 30-66V0z" fill="#f3f6fc" ${S(5)}/>`))+G("fa","")+t(560,640,"One stage",46,"#fff")+t(980,640,"Two stages",46,"#fff")+t(560,696,"",50,C.yellow,"middle","v1")+t(980,696,"",50,C.yellow,"middle","v2");const[p1,s1,s2,fa,v1,v2]=q(g,"p1","s1","s2","fa","v1","v2"),z2=VE*Math.log(100/17.2),z3=VE*Math.log(10/1.72);return(s,TT,m)=>{const v=m("go"),d=m("dr"),a=v>0?Math.min(1,v/3.2):0,b=d>0?Math.min(1,d/3):0;tr(p1,0,0);tr(s1,d>0?-30*d:0,d>0?170*d*d:0);if(d>0)s1.setAttribute("transform",`translate(${-20*d} ${130*d*d}) rotate(${-14*d} 980 430)`);op(s1,1-(d-1.2));tr(s2,0,d>0?-60*e(d,2):0);fa.innerHTML=(v>0&&a<1?at(560,540,flame(84,80,TT))+at(980,540,flame(84,80,TT)):"")+(d>0&&b<1?at(980,316-60*e(d,2),flame(60,70,TT)):"");v1.textContent=v<0?"100 tonnes":(one(100)*a).toFixed(1)+" km/s";v2.textContent=v<0?"100 tonnes":(z2*a+z3*b).toFixed(1)+" km/s"}});
const land=D("la",g=>{g.innerHTML=box(560,590,440,26,"#8b98b3",4,5)+G("r",at(780,0,rk(66,330)+`<path d="M-33-20L-80 26M33-20L80 26" ${S(9)}/>`))+G("f","");const[r,f]=q(g,"r","f");return(s,TT,m)=>{const u=cl(s/4.5),y=150+410*(1-(1-u)**2);tr(r,0,y);f.innerHTML=u<1?at(780,y,flame(66,90,TT)):""}});
School.lesson({id:"engineering-rocket-equation",who:"gizmo",pip:"Pip was hiding by the fins of the biggest rocket.",
 goals:["Why rockets are nearly all fuel","What the rocket equation says, and why it's so cruel","How dropping empty tanks beats it"],
 words:[["Exhaust speed","How fast the hot gas leaves the back of the rocket."],["Mass ratio","The weight of the full rocket, divided by its weight when it's empty."],["Logarithm","A way of asking how many times something has been multiplied."],["Stage","A part of a rocket, with its own fuel and engines, that drops off when it's empty."]],
 boss:["Could a big enough single-stage rocket reach any speed you like?","No. If tanks weighed nothing, yes, in theory, although the amount of fuel would soon be ridiculous. But real tanks and engines have weight, and a bigger rocket needs bigger ones. In our example, they're eight percent of the rocket. So the full rocket can never be more than about twelve times as heavy as the empty one, and its speed tops out at a little over eight kilometres a second."],
 next:{place:"engineering",text:"Fly your own rocket at the Rocket Range."},
 scenes:[
 {title:"Two kilograms in a thousand",bg:"space",host:"gizmo",items:[T("ho",780,220,"Hotter hot side",72,C.brick),T("co",780,330,"Colder cold side",72,C.blue),moonr,P("ti",850,180,"The rocket's\ncruel equation",84,C.yellow)],beats:[
  {say:"How can you raise an engine's limit without changing the engine? Make the hot side hotter, or the cold side colder. Those are the only two ways.",show:["ho@=hotter","co@=colder"]},
  {say:"Now, let's go to the Moon! And let's meet the meanest equation in engineering.",hide:["ho@0","co@0"],show:["ti@=Moon"],sfx:["go@=Moon"]},
  {say:"The rocket that took people to the Moon weighed nearly three thousand tonnes. The part that came home weighed about five and a half.",hide:["ti@0"],show:["mr@0.02"],mark:["b@=home"],sfx:["thud@=three thousand"]},
  {say:"That's two kilograms back for every thousand that they launched. Where did all the rest go? Nearly all of it was fuel, and the oxygen to burn it.",mark:["tw@=two kilo"],act:["shake@=Where"]}]},
 {title:"Fuel has to lift fuel",bg:"paper",host:"gizmo",items:[sled],beats:[
  {say:"Here's a sledge on ice, with eight pumpkins and a machine that throws them. You know how this works. Throw a pumpkin back, and the sledge goes forward."},
  {say:"Watch the green bars. The first throw hardly helps, because it's pushing the sledge and seven more pumpkins. The last throw helps the most.",mark:["go@=first throw"],sfx:["whoosh@=first throw","ding@=last throw"],dur:10.5},
  {say:"That's the whole problem. The early fuel is mostly used up carrying the later fuel. A rocket spends its life lifting its own lunch.",act:["hop@=lunch"]}]},
 {title:"Bigger, bigger, hardly faster",bg:"paper",host:"gizmo",items:[big,School.K.pip(1240,412,.45)],beats:[
  {say:"Let's put one tonne of cargo on a rocket. With one tonne of fuel, it can reach two point three kilometres a second.",mark:["r0@=one tonne of fuel"],sfx:["pop@=one tonne of fuel"]},
  {say:"With three tonnes, four point six. So with seven, or fifteen, or thirty-one tonnes...",mark:["r1@=three","r2@=seven","r3@=fifteen","r4@=thirty"],sfx:["pop@=three","pop@=seven","pop@=fifteen","pop@=thirty"]},
  {say:"Do you see the pattern? Every time the rocket doubles in weight, we only add the same two point three. Double, double, double. And it goes up in little steps.",act:["shake@=little"]}]},
 {title:"The equation itself",bg:"paper",host:"gizmo",items:[rule],beats:[
  {say:"A schoolteacher in Russia, called Konstantin {Tsiolkovsky|/tsɪəlkˈɒfski/}, published this in 1903, the same year that the first aeroplane flew."},
  {say:"The speed you gain is your exhaust speed, times the logarithm of the full rocket divided by the empty rocket."},
  {say:"Remember logarithms? They count doublings. So speed creeps up while the rocket explodes in size. I mean, while the rocket grows enormously. Never say explodes near a rocket.",act:["shake@=explodes"],sfx:["wrong@=explodes"]},
  {say:"To go twice as fast, you have to square that fraction. If you were ten times heavier full than empty, now you've got to be a hundred times heavier.",mark:["n@=twice"],sfx:["thud@=hundred"]}]},
 {title:"Like a can of drink",bg:"paper",host:"gizmo",items:[can],beats:[
  {say:"Pick up a can of fizzy drink. By weight, about ninety-four percent of it is drink, and only six percent is can."},
  {say:"A big rocket's nearly as extreme as that. Except that this can has engines, and pumps, and computers. And it has to survive being set on fire at one end!",mark:["r@=rocket"],act:["hop@=fire"]}]},
 {title:"The wall",bg:"paper",host:"gizmo",items:[curve],beats:[
  {say:"To stay in orbit, you need about nine point four kilometres a second, once you count what's lost to gravity and air. If tanks weighed nothing, you'd get there in the end.",mark:["a@=weighed nothing"],dur:9},
  {say:"But a bigger rocket needs bigger tanks and engines. Suppose those are eight percent of the total. Look what happens.",mark:["b@=eight"],dur:8.5},
  {say:"It flattens out before it reaches the line. You can add fuel for ever, and you'll never get to orbit! So how did we ever do it?",sfx:["wrong@=flattens"]},
  {call:true,x:1060,y:470}]},
 {title:"Throw the empties away",bg:"space",host:"gizmo",items:[stage],beats:[
  {say:"Here's the trick. An empty tank is just dead weight. So drop it! These two rockets weigh exactly the same. Both burn their fuel.",mark:["go@=Both"],sfx:["go@=Both"],dur:9},
  {say:"Now the second one lets go of its empty tank, and lights a small new engine.",mark:["dr@=lets go"],sfx:["pop@=lets go","whoosh@=lights"],dur:7},
  {say:"One stage gives us eight kilometres a second. Two stages give us eleven point six. It's the same fuel, and the same cargo, and now we're in orbit!",sfx:["ding@=eleven"],act:["spin@=orbit"]},
  {say:"It's like starting again with a new, light rocket that's already moving fast. That's why rockets come in slices."}]},
 {title:"Don't throw it all away",bg:"outside",host:"gizmo",items:[land],beats:[
  {say:"It used to mean dropping very expensive engines into the sea. Now, some first stages fly themselves back, and land standing up, ready to go again.",sfx:["ding@=land"],dur:9},
  {say:"There's a price, of course. They have to save some fuel for landing."},
  {say:"And engineers dream of filling up in space, so that a rocket doesn't have to lift all of its fuel at once."}]},
 {title:"The boss question",bg:"boss",host:"gizmo",items:[School.K.boss(),A("r",760,570,rk(120,390))],beats:[
  {say:"So the equation can't be beaten. But it can be tricked, one slice at a time. Now, the boss question.",show:["boss@=boss"],hide:["r@0"],sfx:["ding@=boss"]},
  {say:"Imagine a gigantic rocket, all in one piece. No stages. You can make it as big as you like.",show:["r@=gigantic"]},
  {say:"Could it reach any speed you wanted?"},
  {call:true,x:1090,y:330},
  {say:"Think about the can, as well as the drink."}]}]});
}
