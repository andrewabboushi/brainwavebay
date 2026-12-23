/* S5. Nothing ever disappears. Conservation of mass (Lavoisier, 1789). CH4 + 2 O2 -> CO2 + 2 H2O. NaHCO3 + CH3COOH -> CH3COONa + H2O + CO2:
   2 g of baking soda gives 2 / 84 x 44 = 1.05 g of carbon dioxide. Iron + oxygen + water -> rust, which is heavier than the iron. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
const flame=`<path class="fl" d="M0 0q-30-26 0-86 30 60 0 86z" fill="${C.orange}" ${S(4,"#e8553f")}/>`;
const candle=(cls,x,y)=>`<g class="${cls}" transform="translate(${x} ${y})"><rect class="wx" x="-30" y="-150" width="60" height="150" rx="6" fill="#fff3d6" ${S(5)}/><g class="tp"><path d="M0 0v-18" ${S(5)}/><g transform="translate(0 -16)">${flame}</g></g></g>`;
const burn=(r,b,T1)=>{const h=mix(150,22,b);const w=r.querySelector(".wx");w.setAttribute("y",(-h).toFixed(1));w.setAttribute("height",h.toFixed(1));tr(r.querySelector(".tp"),0,-h);const f=r.querySelector(".fl");f.setAttribute("transform",`scale(${(1+.08*Math.sin(T1*9)).toFixed(3)} ${(1+.12*Math.sin(T1*13)).toFixed(3)})`);return f};
const scale=(x,y,w=360)=>box(x-w/2,y,w,26,"#c6cddd",8,5)+`<path d="M${x-w/2+30} ${y+26}h${w-60}l26 84H${x-w/2+4}z" fill="#7d8797" ${S(6)}/>`+box(x-90,y+42,180,54,"#e9f0d8",8,4);
const jar=D("jr",g=>{g.innerHTML=G("air","")+scale(560,500)+t(560,585,"",40,ink,"middle","r1")+candle("c1",560,500)+scale(1000,500)+t(1000,585,"",40,ink,"middle","r2")+candle("c2",1000,500)+`<path d="M880 498V250q0-40 40-40h160q40 0 40 40V498z" fill="#dff4ff" opacity=".45" ${S(6)}/>`+G("fog",range(7,i=>`<circle cx="${910+i*30}" cy="${260+(i*47)%90}" r="8" fill="#8fd0ee"/>`).join(""))+G("puff",range(8,i=>`<circle class="p" r="10" fill="#c3ccdf"/>`).join(""))+t(560,170,"Open air",48)+t(1000,170,"Sealed jar",48);
 const c1=g.querySelector(".c1"),c2=g.querySelector(".c2"),r1=g.querySelector(".r1"),r2=g.querySelector(".r2"),fog=q(g,"fog")[0],ps=qa(g,"p");return(s,TT,m)=>{const b=cl(m("burn")/6),b2=Math.min(b,.55);const f1=burn(c1,b,TT),f2=burn(c2,b2,TT);op(f1,b>=1?0:1);op(f2,b>=.55?0:1);r1.textContent=(100-62*b).toFixed(1)+" g";r2.textContent="800.0 g";op(fog,b*1.4);ps.forEach((p,i)=>{const u=(TT*.4+i/8)%1;p.setAttribute("cx",(560+30*Math.sin(i*2+u*5)).toFixed(1));p.setAttribute("cy",(340-150*u).toFixed(1));op(p,b>0&&b<1?.7*(1-u):0)})}});
/* one methane and two oxygens swap partners */
const col={C:"#4a4f5e",H:"#ffffff",O:"#ff6b6b"},rad={C:36,H:22,O:32};
const At=["C","H","H","H","H","O","O","O","O"],Pa=[[500,330],[500,262],[500,398],[432,330],[568,330],[720,250],[784,250],[720,420],[784,420]],Pb=[[760,250],[532,440],[628,440],[892,440],[988,440],[692,250],[828,250],[580,400],[940,400]];
const swap=D("sw",g=>{g.innerHTML=G("bd",range(9,()=>`<path class="b" ${S(12)}/>`).join(""))+At.map((a,i)=>`<g class="a"><circle r="${rad[a]}" fill="${col[a]}" ${S(6)}/>${t(0,12,a,34,a==="H"?ink:"#fff")}</g>`).join("")+G("n1",t(500,540,"Natural gas",44)+t(752,540,"Oxygen",44))+G("n2",t(760,170,"Carbon dioxide",44)+t(760,540,"Water",44))+G("ct",box(1030,190,210,250,"#fff",18,5)+t(1135,250,"C: 1",48)+t(1135,325,"H: 4",48)+t(1135,400,"O: 4",48));const as=qa(g,"a"),bs=qa(g,"b"),[n1,n2,ct]=q(g,"n1","n2","ct"),E1=[[0,1],[0,2],[0,3],[0,4],[5,6],[7,8]],E2=[[0,5],[0,6],[7,1],[7,2],[8,3],[8,4]];
 return(s,TT,m)=>{const v=m("go"),u=e(v,2.4),pos=Pa.map((p,i)=>[mix(p[0],Pb[i][0],u)+(u>0&&u<1?14*Math.sin(TT*20+i*2)*Math.sin(u*PI):3*Math.sin(TT*3+i)),mix(p[1],Pb[i][1],u)+(u>0&&u<1?14*Math.cos(TT*17+i*3)*Math.sin(u*PI):3*Math.cos(TT*2.6+i))]);as.forEach((a,i)=>tr(a,...pos[i]));const E=u<.5?E1:E2,o=u<.12?1:u>.88?1:0;bs.forEach((b,i)=>{if(i<E.length&&o){const[a,c]=E[i];b.setAttribute("d",`M${pos[a][0].toFixed(1)} ${pos[a][1].toFixed(1)}L${pos[c][0].toFixed(1)} ${pos[c][1].toFixed(1)}`);op(b,1)}else op(b,0)});op(n1,1-u*3);op(n2,u*3-2);op(ct,m("ct")*3)}});
/* baking soda and vinegar in a sealed bottle */
const fizz=D("fz",g=>{g.innerHTML=scale(760,520,380)+t(760,605,"250.0 g",40,ink,"middle","rd")+`<path d="M660 516V300q0-50 60-66v-50h80v50q60 16 60 66V516z" fill="#eef7ff" opacity=".7" ${S(7)}/><path d="M664 512V430H856V512z" fill="#ffe9b8"/>`+G("bb",range(22,()=>`<circle class="b" r="7" fill="#fff" ${S(3)}/>`).join(""))+G("lid",box(708,150,104,38,C.red,8,6))+G("pow",range(9,i=>`<circle cx="${736+(i%3)*22}" cy="${0+(i/3|0)*16}" r="8" fill="#fff" ${S(3)}/>`).join(""))+G("gas",range(10,()=>`<circle class="p" r="12" fill="#c3ccdf"/>`).join(""));const rd=g.querySelector(".rd"),bs=qa(g,"b"),ps=qa(g,"p"),[lid,pow]=q(g,"lid","pow");
 return(s,TT,m)=>{const d=m("drop"),o=m("open"),u=cl(d/.8);tr(pow,0,mix(262,440,u*u));op(pow,d<0?1:1-(d-.8)*1.5);const act=d>.8?Math.exp(-(d-.8)/5):0;bs.forEach((b,i)=>{const v=(TT*(.6+rnd(i)*.6)+rnd(i+9))%1;b.setAttribute("cx",(676+rnd(i+3)*168).toFixed(1));b.setAttribute("cy",(505-v*mix(80,150,act)).toFixed(1));op(b,d>.8&&rnd(i+20)<act*1.2?1-v*.6:0)});const w=e(o,.8);tr(lid,130*w,-40*w,40*w);const L=o<.4?0:cl((o-.4)/3);rd.textContent=(250-L).toFixed(1)+" g";ps.forEach((p,i)=>{const v=(TT*.5+i/10)%1;p.setAttribute("cx",(760+40*Math.sin(i*2+v*4)).toFixed(1));p.setAttribute("cy",(180-120*v).toFixed(1));op(p,o>.4&&o<6?.8*(1-v):0)})}});
const bun=(k,x,y)=>at(x,y,k?`<path d="M-44-10h88l-14 20h-60z" fill="${C.yellow}" ${S(4)}/>`:`<path d="M-50 12V-6q0-22 50-22t50 22v18z" fill="#e0a55e" ${S(5)}/>`);
const limit=D("lm",g=>{g.innerHTML=t(560,150,"10 slices of bread",46)+t(1000,150,"3 slices of cheese",46)+range(10,i=>`<g class="s">${bun(0,0,0)}</g>`).join("")+range(3,i=>`<g class="c">${bun(1,0,0)}</g>`).join("")+G("n",t(780,610,"3 sandwiches, and 4 slices left over",50));const ss=qa(g,"s"),cs=qa(g,"c"),n=q(g,"n")[0];return(s,TT,m)=>{const u=e(m("mk"),1.6);ss.forEach((x,i)=>{const a=[450+(i%5)*56*1.02,220+(i/5|0)*70],b=i<6?[520+(i/2|0)*250,i%2?452:404]:[870+(i-6)*100-120,250];tr(x,mix(a[0],b[0],u),mix(a[1],b[1],u))});cs.forEach((x,i)=>tr(x,mix(1000,520+i*250,u),mix(210+i*50,426,u)));op(n,m("n")*3)}});
const tilt=D("tl",g=>{g.innerHTML=at(420,350,School.K.sun(60))+at(780,350,School.K.earth(50))+`<path d="M780 312L1230 330V370L780 388z" fill="#05071a" opacity=".6"/>`+G("m",School.K.moon(24))+`<path d="M560 415L1010 285" ${S(4,"#fff")} stroke-dasharray="6 12"/>`+at(1010,285,School.K.moon(24))+t(1010,230,"Misses!",46,"#fff");q(g,"m")[0].remove();return()=>{}});
const nail=(rust)=>`<path d="M-150-26v52M-150 0H110l44 0" ${S(34)}/><path d="M-150-26v52M-150 0H110" ${S(22,rust?"#b5541f":"#c6cddd")}/><path d="M108-16L160 0 108 16z" fill="${rust?"#b5541f":"#c6cddd"}" ${S(5)}/>${rust?range(9,i=>`<circle cx="${-130+i*28}" cy="${(i*7)%13-6}" r="6" fill="#7a3413"/>`).join(""):""}`;
School.lesson({id:"science-nothing-disappears",who:"fizz",pip:"Pip was sitting on the lid of the sealed jar.",
 goals:["Where things go when they burn","What a chemical reaction really does to atoms","Why reactions stop"],
 words:[["Atom","The tiny building blocks that everything is made of."],["Molecule","Atoms joined together."],["Chemical reaction","Atoms letting go of each other and joining up in a new way."],["Conservation of mass","The total mass at the end is the same as at the start."],["Limiting ingredient","The one that runs out first and stops the reaction."]],
 boss:["A rusty iron nail weighs more than it did when it was clean. Why?","Rusting is a slow reaction between iron and oxygen from the air, with water helping. The oxygen atoms join on to the iron, so their mass is added to the nail. Nothing appeared from nowhere: the air lost exactly what the nail gained."],
 next:{place:"science",level:4,text:"Cook up a reaction with the Fizz Volcano."},
 scenes:[
 {title:"The vanishing candle",bg:"space",host:"fizz",items:[tilt,T("a",780,560,"The Moon's path is tilted by 5 degrees",52,"#fff"),P("ti",760,300,"Nothing ever\ndisappears",120,C.yellow)],beats:[
  {say:"First, why isn't there an eclipse every month? It's because the Moon's path is tilted. Most months, the full Moon slips just above or below our shadow.",show:["tl@0.02","a@=tilted"]},
  {say:"Now, let's burn something.",hide:["tl@0","a@0"],show:["ti@0.05"],act:["hop@=burn"]}]},
 {title:"Is it gone?",bg:"lab",host:"fizz",items:[jar,School.K.pip(1000,196,.5)],beats:[
  {say:"Here's a candle on a scale. I'll light it, and leave it. The wax gets shorter, and the number goes down.",show:["jr@0.02","pip@0.02"],mark:["burn@=light"],dur:9},
  {say:"By the end, most of the candle has gone. There's no wax on the table, and hardly any ash. So where is it?"},
  {say:"Now look at the other one. It was burning inside a sealed jar, and the scale under it hasn't moved at all.",sfx:["ding@=hasn't"]},
  {say:"That candle went out early, because it used up its oxygen. But whatever the wax turned into, it's still in the jar.",act:["hop@=still"]},
  {say:"In the {1780s|seventeen eighties}, a French chemist called Antoine Lavoisier did this again and again. He weighed everything, even the air. The total never changed."}]},
 {title:"Changing partners",bg:"paper",host:"fizz",items:[swap],beats:[
  {say:"To see why, let's zoom in on a flame. Candle wax is complicated, so I'll use the gas from a cooker instead.",show:["sw@0.4"]},
  {say:"This gas is one carbon atom holding four hydrogens. And here are two molecules of oxygen from the air."},
  {say:"Heat them up, and they crash together so hard that they let go of their partners, and grab new ones!",mark:["go@=let go"],sfx:["whoosh@=let go","ding@0.95"],dur:8},
  {say:"Now we've got carbon dioxide, and water. The water is a gas too, because it's so hot. That's why a flame seems to leave nothing behind."},
  {say:"Count the atoms. One carbon, four hydrogens, four oxygens. Exactly the same as before. Not one was made, and not one was lost.",mark:["ct@=One carbon"],sfx:["pop@=One carbon"]},
  {say:"That's what a chemical reaction is. It's a dance where everybody changes partners, and nobody leaves the room."}]},
 {title:"The fizzy bottle",bg:"lab",host:"fizz",items:[fizz],beats:[
  {say:"Let's test it with my favourite reaction. Vinegar in the bottle. Two grams of baking soda. And the lid goes on tight.",show:["fz@0.05"]},
  {say:"In goes the powder!",mark:["drop@0.1"],sfx:["pop@0.35","whoosh@0.45"],dur:6.5},
  {say:"Look at all that fizz. That's carbon dioxide gas, being made right in front of you. And the scale still says two hundred and fifty grams.",act:["hop@=still"]},
  {say:"Now I'll open the lid.",mark:["open@=open"],sfx:["whoosh@=open"],dur:5.5},
  {say:"One gram has gone. That's the gas, escaping into the room. Gas has weight, too! People missed that for hundreds of years.",sfx:["ding@=One gram"]},
  {say:"I used a tiny amount, in a very thick bottle. Please don't try it with the lid on at home. The gas can burst a bottle.",act:["shake@=Please"]}]},
 {title:"Why did it stop?",bg:"paper",host:"fizz",items:[limit],beats:[
  {say:"After a while, the fizzing stopped. Why? It's the same reason that you can run out of cheese sandwiches.",show:["lm@=cheese"]},
  {say:"With ten slices of bread and three slices of cheese, you can make three sandwiches. Then you're stuck.",mark:["mk@=three sandwiches","n@=stuck"],sfx:["pop@=three sandwiches","wrong@=stuck"]},
  {say:"More bread won't help. The cheese ran out first, so the cheese is in charge. Chemists call that the limiting ingredient."},
  {say:"In my bottle, the baking soda ran out. I can pour in vinegar all day, and nothing more will happen."}]},
 {title:"You're second hand",bg:"space",host:"fizz",items:[A("pe",520,590,School.K.person(C.green),{scale:3,in:"fade"}),D("at",g=>{g.innerHTML=range(26,i=>dot(0,0,9,[C.red,C.blue,"#fff",C.yellow][i%4],3)).join("");const c=[...g.children];return(s,TT)=>c.forEach((x,i)=>{const a=i*2.4+TT*(.2+.1*(i%3)),r=110+((i*53)%150);x.setAttribute("cx",(520+r*Math.cos(a)).toFixed(1));x.setAttribute("cy",(420+r*.8*Math.sin(a)).toFixed(1))})}),T("w",990,300,"Your atoms are older\nthan the Earth",50,C.yellow)],beats:[
  {say:"This leads to something wonderful. Your atoms weren't made for you. They've been used before.",show:["pe@0.05","at@=used"]},
  {say:"Some of your carbon has been in trees, and in dinosaurs, and in the air. Almost every atom in you is older than the Earth.",show:["w@=Almost"]},
  {say:"There is one exception. Inside stars, and in nuclear reactors, atoms really can be changed into other atoms. But fire, food, and fizz only ever rearrange them."}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[School.K.boss(),A("n1",760,230,nail(0),{in:"left"}),A("n2",760,380,nail(1),{in:"left"}),T("w1",1050,248,"10.0 g",56,"#fff"),T("w2",1050,398,"10.6 g",56,C.yellow)],beats:[
  {say:"So nothing ever disappears. It only goes somewhere else. Now, here's your boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"This is a clean iron nail. I left it outside in the rain until it went rusty.",show:["n1@=clean","w1@=clean","n2@=rusty"]},
  {say:"You might expect it to weigh less, because rust is crumbly and old. But it weighs more. Why?",show:["w2@=more"],sfx:["ding@=more"]},
  {call:true,x:1110,y:520},
  {say:"Extra weight can't come from nowhere. So something must have joined in. What was touching the nail the whole time?"}]}]});
}
