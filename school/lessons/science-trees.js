/* S3. Trees are made of air. Sources: van Helmont's willow (College of St Benedict / St John's University: 200 lb soil, 5 lb tree, 169 lb 3 oz after
   five years, about 2 oz of soil lost); dry wood is about 50% carbon, 44% oxygen, 6% hydrogen by mass (US Forest Service wood handbook);
   carbon dioxide is about 0.04% of air (NOAA); oxygen comes from the water (Ruben and Kamen, 1941) */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const willow=`<path d="M-9 0q3-70-3-150h24q-6 80-3 150z" fill="${C.dark}" ${S(4)}/><g fill="${C.leaf}" ${S(4)}><circle cx="-34" cy="-150" r="40"/><circle cx="34" cy="-150" r="40"/><circle cy="-186" r="46"/></g><g ${S(6,"#4aa33c")}>${range(9,i=>`<path d="M${-60+i*15} ${-150+Math.abs(i-4)*6}q${(i-4)*3} 40 ${(i-4)*2} ${64+(i%3)*12}"/>`).join("")}</g>`;
const pot=`<path d="M-110-104h220l-26 104h-168z" fill="#d9774a" ${S(6)}/><path d="M-102-96h204l-4 18h-196z" fill="#5b3a22"/><rect x="-122" y="-120" width="244" height="26" rx="8" fill="#e88a5c" ${S(6)}/>`;
/* the five year experiment: tree and soil on two scales */
const five=D("fv",g=>{g.innerHTML=at(560,560,pot)+G("tr",willow)+G("rain",range(16,i=>`<path d="M0 0l-4 18" ${S(5,"#4cc9f0")}/>`).join(""))+box(780,150,430,330,"#fff",20,5)+t(995,206,"Tree",44)+G("tw",t(995,278,"",70,"#2f8f3c"))+line([[810,312],[1180,312]],"#cfd6e4",4)+t(995,364,"Dry soil",44)+G("sw",t(995,436,"91 kg",70,C.dark))+G("yr",t(560,640,"",48));const[T1,tw,sw,yr,rn]=q(g,"tr","tw","sw","yr","rain"),R=[...rn.children];
 return(s,TT,m)=>{const u=cl(m("grow")/6),k=mix(.42,1.75,e(m("grow"),6));tr(T1,560,464,0,k);tw.firstChild.textContent=(u<1?(2.3+74.5*u*u).toFixed(u?0:1):"77")+" kg";yr.firstChild.textContent=u===0?"The start":u<1?"Year "+Math.ceil(u*5):"After 5 years";op(tw,1);const w=m("soil");sw.firstChild.textContent=w<0?(u>0?"?":"91 kg"):"60 g lost";op(rn,u>0&&u<1?1:0);R.forEach((r,i)=>tr(r,440+(i*67)%240,60+((TT*300+i*83)%360)))}});
/* a leaf taking things in */
const mol={co2:`<circle cx="-24" r="14" fill="${C.red}" ${S(4)}/><circle cx="24" r="14" fill="${C.red}" ${S(4)}/><circle r="16" fill="#4a4f5e" ${S(4)}/>`,h2o:`<circle cx="-13" cy="13" r="10" fill="#fff" ${S(4)}/><circle cx="13" cy="13" r="10" fill="#fff" ${S(4)}/><circle r="16" fill="${C.red}" ${S(4)}/>`,o2:`<circle cx="-12" r="14" fill="${C.red}" ${S(4)}/><circle cx="12" r="14" fill="${C.red}" ${S(4)}/>`};
const leaf=D("lf",g=>{g.innerHTML=`<path d="M430 400q170-250 620-180-60 320-420 330-130 0-200-150z" fill="${C.leaf}" ${S(7)}/><path d="M340 470q90-40 90-70 260-10 560-150M560 384l40-110M700 350l50-130M600 380l110 110M760 326l110 90" fill="none" ${S(6,"#3c8a30")}/><path d="M340 470q70-30 92-72" ${S(16,"#3c8a30")} fill="none"/>`+G("sun",at(1205,85,School.K.sun(46))+range(4,i=>`<path d="M${1090+i*30} ${170+i*12}l-96 92" ${S(8,"#ffc93c")} stroke-dasharray="20 14" class="ry"/>`).join(""))+G("co",range(5,()=>`<g class="c">${mol.co2}</g>`).join(""))+G("wa",range(5,()=>`<g class="w">${mol.h2o}</g>`).join(""))+G("ox",range(4,()=>`<g class="o">${mol.o2}</g>`).join(""))+G("sg",range(6,i=>at(720+44*Math.cos(i*Math.PI/3),330+44*Math.sin(i*Math.PI/3),`<circle r="17" fill="#4a4f5e" ${S(4)}/>`)).join("")+t(720,436,"Sugar",46,"#fff"));
 const[su,co,wa,ox,sg]=q(g,"sun","co","wa","ox","sg"),cs=qa(g,"c"),ws=qa(g,"w"),os=qa(g,"o"),ry=qa(g,"ry");return(s,TT,m)=>{op(su,m("sun")*2);ry.forEach(r=>r.setAttribute("stroke-dashoffset",(-TT*50).toFixed(1)));op(co,m("co")*3);op(wa,m("wa")*3);op(ox,m("ox")*3);op(sg,m("sg")*2);cs.forEach((c,i)=>{const p=(TT*.22+i/5)%1;tr(c,mix(420+i*150,640+i*30,p),mix(90,300,p));op(c,Math.min(1,p*6,(1-p)*4))});ws.forEach((c,i)=>{const p=(TT*.22+i/5)%1;tr(c,mix(350,690,p),mix(470,340,p)-20*Math.sin(p*3));op(c,Math.min(1,p*6,(1-p)*4))});os.forEach((c,i)=>{const p=(TT*.25+i/4)%1;tr(c,mix(900,1180,p),mix(400,520+i*20,p),TT*40);op(c,Math.min(1,p*6,(1-p)*4))})}});
const bar=D("br",g=>{const X=360,W=850,p=[[.5,"Carbon","50%","#4a4f5e"],[.44,"Oxygen","44%",C.red],[.06,"","",C.blue]];let x=X;g.innerHTML=p.map(([w,n,v,c],i)=>{const o=G("b"+i,box(x,300,W*w,120,c,0,5)+(n?t(x+W*w/2,352,n,44,"#fff")+t(x+W*w/2,402,v,40,"#fff"):t(x+W*w/2-6,470,"Hydrogen 6%",40,"#fff","end")+arrow(x+W*w/2,472,x+W*w/2,428,"#fff",6)));x+=W*w;return o}).join("");const b=q(g,"b0","b1","b2");return(s,TT,m)=>b.forEach((x,i)=>op(x,m("b"+i)*3))});
const fire=D("fi",g=>{g.innerHTML=G("lg",`<path d="M-150 0h300" ${S(58)}/><path d="M-150 0h300" ${S(46,C.wood)}/><circle cx="150" r="20" fill="#e8c08a" ${S(4)}/>`,'transform="translate(760 540)"')+G("fl",range(5,i=>`<path class="f" d="M-30 0q-24-60 30-130 54 70 30 130z" fill="${i%2?C.yellow:C.orange}" ${S(4,"#e8553f")}/>`).join(""));const F=qa(g,"f");return(s,TT)=>F.forEach((f1,i)=>tr(f1,650+i*55,520,6*Math.sin(TT*5+i),.8+.25*Math.sin(TT*7+i*2)+(i===2?.4:0)))});
School.lesson({id:"science-trees",who:"fizz",pip:"Pip was sitting on the edge of the flower pot.",
 goals:["Where a tree gets its weight from","What plants do with light, air and water","Why soil still matters"],
 words:[["Photosynthesis","Using light to build sugar out of carbon dioxide and water."],["Carbon dioxide","A gas in the air. Each molecule is one carbon atom and two oxygen atoms."],["Minerals","Small amounts of useful elements, such as nitrogen, that plants take from soil."]],
 boss:["When a log burns, where does the tree go?","Back into the air. Burning joins the tree's carbon and hydrogen with oxygen, which makes carbon dioxide and water vapour again. The small pile of ash is mostly the minerals that came from the soil. The light and heat are sunlight the tree stored years ago."],
 next:{place:"science",level:7,text:"Grow something yourself in the Greenhouse."},
 scenes:[
 {title:"The missing hole",bg:"outside",host:"fizz",items:[P("ti",740,150,"Trees are\nmade of air"),A("tree",800,612,School.K.tree(420),{in:"fade"}),A("hole",800,616,`<ellipse rx="170" ry="22" fill="#5b3a22" ${S(5)}/>`,{in:"pop"}),T("q",560,560,"No hole!",60),B("b1",560,330,"Full bottle",280),B("b2",960,330,"Empty bottle",300),T("tie",760,450,"It's a tie on the Moon",56)],beats:[
  {say:"Hello! First, last time's boss question. On the Moon, a full bottle and an empty one land together.",show:["b1@=full","b2@=empty","tie@=together"],sfx:["ding@=together"]},
  {say:"Gravity pulls harder on the full one. But the full one is also harder to speed up. The two cancel out exactly."},
  {say:"Now, here's something that has bothered people for two thousand years. This tree weighs several tonnes. It started as a seed.",hide:["b1","b2","tie","ti@=This tree"],show:["tree@=This tree"],sfx:["pop@=This tree"]},
  {say:"So where did all that wood come from? If the tree was eating the soil, there should be an enormous hole around it.",show:["hole@=enormous"],sfx:["pop@=enormous"]},
  {say:"And there never is. So what is a tree made of?",hide:["hole@=never"],show:["q@=never"]},
  {call:true,x:1120,y:330}]},
 {title:"Five years in a pot",bg:"lab",host:"fizz",items:[five,School.K.pip(660,424,.5),T("y",995,110,"Van Helmont, 1600s",48)],beats:[
  {say:"About four hundred years ago, Jan van Helmont tested it. He weighed some dry soil, put it in a pot, and planted a small willow tree.",show:["fv","y@=Jan"]},
  {say:"Then he added nothing but water, for five years.",mark:["grow@0.1"],dur:7.5},
  {say:"The tree now weighed about seventy-seven kilograms. That's as much as a grown man. So how much soil was gone?"},
  {say:"About sixty grams! That's roughly a handful.",mark:["soil@0.02"],sfx:["ding@0.02"],act:["hop@0.1","hop@0.5"]},
  {say:"So the tree was not made of soil. Van Helmont decided it must be made of water. That was a very good guess, and it was half right."}]},
 {title:"What wood is made of",bg:"board",host:"fizz",items:[bar,T("h",780,180,"Dry wood, by weight",60,C.yellow)],beats:[
  {say:"Today we can take dry wood apart and see what's inside. About half of it is carbon.",show:["h@0.3","br@0.5"],mark:["b0@=half"],sfx:["pop@=half"]},
  {say:"Most of the rest is oxygen, with a little hydrogen.",mark:["b1@=oxygen","b2@=hydrogen"],sfx:["pop@=oxygen","pop@=hydrogen"]},
  {say:"Water can give you hydrogen and oxygen. But there's no carbon in water. None at all! So where does a tree find carbon?",act:["shake@=None"]},
  {say:"It's floating past the leaves. It's in the air."}]},
 {title:"Inside a leaf",bg:"outside",host:"fizz",items:[leaf],beats:[
  {say:"Leaves have tiny holes in them, far too small to see. Through those holes comes a gas called carbon dioxide. That's one carbon atom and two oxygen atoms.",show:["lf"],mark:["co@=carbon dioxide"]},
  {say:"Water comes up from the roots.",mark:["wa@0.1"]},
  {say:"And then sunlight arrives, and the leaf uses its energy to take those molecules apart, and build something new.",mark:["sun@=sunlight"],sfx:["ding@=sunlight"]},
  {say:"Sugar! And the plant can turn sugar into wood, leaves, bark, apples, almost anything it needs.",mark:["sg@0.01"],sfx:["pop@0.01"],act:["hop@0.05"]},
  {say:"There's some oxygen left over, so the leaf lets it go. That's where the oxygen you breathe comes from. Thank you, leaf.",mark:["ox@0.15"]},
  {say:"The whole thing is called photosynthesis. It means putting together with light."}]},
 {title:"The catch",bg:"outside",host:"fizz",items:[A("tree",800,612,School.K.tree(420),{in:"fade"}),T("a",480,150,"4 in every\n10,000",58),T("s",1090,560,"Minerals",50),{id:"ar",type:"arrow",x:1060,y:590,to:[-190,20]}],beats:[
  {say:"What amazes me is how little carbon dioxide there is. Out of every ten thousand molecules of air, only about four are carbon dioxide.",show:["tree","a@=ten thousand"]},
  {say:"Trees collect it anyway, leaf by leaf, year after year, until there's enough to build a forest."},
  {say:"So is soil useless? Not at all. That missing sixty grams mattered. It holds minerals, like nitrogen, that a plant can't live without.",hide:["a"],show:["s@=minerals","ar@=minerals"]},
  {say:"Soil is more like vitamins than dinner."}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[T("w",760,260,"A tree is mostly air and water,\nput together by sunlight",56),School.K.boss(),fire],beats:[
  {say:"So next time you lean on a tree, remember. You're leaning on air and water, put together by sunlight.",show:["w@=leaning on air"]},
  {say:"Now, the boss question.",hide:["w"],show:["boss@0.2"],sfx:["ding@0.2"],act:["hop@0.2"]},
  {say:"You put a big log on the fire. In the morning there's only a small pile of ash. So where did the tree go?",show:["fi@0.1"]},
  {call:true,x:1110,y:330},
  {say:"Here's a clue. Try playing this whole lesson backwards."}]}]});
}
