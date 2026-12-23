/* M4. Pi is hiding in everything round. Circle area by rearranged slices (Archimedes' idea); Earth's equator is about 40,075 km around */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
/* a wheel rolls one turn and leaves its edge behind as a line */
const roll=D("rl",g=>{const R=92,X=470,Y=500;g.innerHTML=`<path d="M400 ${Y+4}H1200" ${S(6)}/>`+G("tr",line([[X,Y],[X+1,Y]],C.brick,14))+G("d",range(4,i=>i<3?`<path d="M${X+i*2*R+5} ${Y+46}h${2*R-10}" ${S(16,[C.blue,C.green,C.purple][i])}/>`+t(X+(i+.5)*2*R,Y+110,"1",48):`<path d="M${X+6*R+5} ${Y+46}h${2*R*(PI-3)-8}" ${S(16,C.orange)}/>`+t(X+6*R+44,Y+110,"0.14",44)).map((s,i)=>`<g class="dd">${s}</g>`).join(""))+G("w",dot(0,0,R,"#fff",8)+`<path d="M${-R} 0H${R}" ${S(9,C.blue)}/>`+dot(0,R,9,C.brick)+dot(0,0,7,ink,0));
 const[tr1,w]=q(g,"tr","w"),dd=qa(g,"dd");return(s,TT,m)=>{const p=e(m("roll"),4),L=2*PI*R*p;tr(w,X+L,Y-R,360*p);tr1.firstChild.setAttribute("d",`M${X} ${Y}h${Math.max(1,L).toFixed(1)}`);op(tr1,p>0?1:0);dd.forEach((d,i)=>op(d,(m("d")-i*.55)*4))}});
/* slices rearranged into a rectangle */
const N=[8,24];const slices=D("sl",g=>{const R=170,O=[620,250];const mk=(n,c)=>range(n,i=>{const h=PI/n;return`<g class="${c}"><path d="M0 0L${(-R*Math.sin(h)).toFixed(2)} ${(-R*Math.cos(h)).toFixed(2)}A${R} ${R} 0 0 1 ${(R*Math.sin(h)).toFixed(2)} ${(-R*Math.cos(h)).toFixed(2)}z" fill="${i%2?"#ffd06b":"#ffb04a"}" stroke="${ink}" stroke-width="${n>10?2.5:5}" stroke-linejoin="round"/><path d="M${(-R*Math.sin(h)).toFixed(2)} ${(-R*Math.cos(h)).toFixed(2)}A${R} ${R} 0 0 1 ${(R*Math.sin(h)).toFixed(2)} ${(-R*Math.cos(h)).toFixed(2)}" fill="none" ${S(11,C.brick)} stroke-linecap="butt"/>${dot(0,-R*.66,n>10?7:20,C.red,n>10?2:3)}</g>`}).join("");
 g.innerHTML=mk(8,"a")+mk(24,"b")+G("lb",`<path d="M400 576V${576-R}" ${S(0)}/>`+t(420,460,"r",60,ink)+t(730,626,"half of the edge",48)+t(730,676,"π × r",0.01));const as=qa(g,"a"),bs=qa(g,"b"),lb=q(g,"lb")[0];
 const put=(els,n,p,show)=>els.forEach((x,i)=>{op(x,show?1:0);if(!show)return;const up=i%2,w=2*R*Math.sin(PI/n),h=R*Math.cos(PI/n),row=PI*R/(n/2)*.999,tx=730-PI*R/2+(i+.5)*row/1*(1)*.5*2/2,ty=up?0:h;const a0=i*360/n+180/n;
  const X=730-PI*R/2+(i+.5)*(PI*R/n),Y=up?376+R+0:376+0;const a1=up?0:180;let da=a1-a0;const u=e(cl(p*1.6-i/n*.6));tr(x,mix(O[0],X,u),mix(O[1],up?376+R:376,u),mix(a0,a1+(a0>180&&up?360:0),u))});
 return(s,TT,m)=>{const b=m("many")>=0;put(as,8,m("go")/2.4,!b);put(bs,24,m("many")<.6?0:(m("many")-.6)/2.4,b);op(lb,m("lb")*3)}});
const many=D("mn",g=>{const it=[["Coin",dot(0,0,44,"#e6c34a",6)+dot(0,0,32,"none",3)],["Plate",dot(0,0,78,"#fff",6)+dot(0,0,50,"none",3)],["Planet",School.K.earth(112)]];g.innerHTML=it.map(([n,s],i)=>`<g class="k">${at([480,720,1020][i],300,s)}${t([480,720,1020][i],480,n,50)}<g class="v">${t([480,720,1020][i],550,"3.14159…",46,C.brick)}</g></g>`).join("");const vs=qa(g,"v");return(s,TT,m)=>vs.forEach((v,i)=>op(v,(m("v")-i*.45)*4))});
const rope=D("rp",g=>{const O=[780,390],R=160;g.innerHTML=G("r1",`<circle cx="${O[0]}" cy="${O[1]}" r="${R+6}" fill="none" ${S(9,C.yellow)}/>`)+at(O[0],O[1],School.K.earth(R))+G("h",arrow(O[0],O[1]-R-52,O[0],O[1]-R-2,"#fff",6)+t(O[0]+30,O[1]-R-36,"?",60,"#fff","start"));const[r,h]=q(g,"r1","h");return(s,TT,m)=>{const p=e(m("up"),1.2);r.firstChild.setAttribute("r",(R+6+p*26).toFixed(1));op(h,m("up")*2-1)}});
School.lesson({id:"maths-pi",who:"numi",pip:"Pip was sitting on top of the pizza.",
 goals:["What pi is, and where it comes from","Why every circle has the same one","How to turn a pizza into a rectangle"],
 words:[["Circumference","The distance around a circle."],["Diameter","The distance straight across a circle, through the middle."],["Radius","The distance from the middle to the edge. It's half of the diameter."],["Irrational","A number that can't be written as one whole number over another. Its decimals never end or settle into a repeating pattern."]],
 boss:["A rope fits snugly around the Earth's equator. You add just one metre to it, and lift it evenly all the way round. How high off the ground is it?","About 16 centimetres, high enough for a cat to crawl under. The distance around is 2 × π × radius, so one extra metre of rope adds 1 ÷ (2 × π) = 0.159 metres to the radius. The size of the circle never comes into it. You'd get the same gap around a football."],
 next:{place:"math",text:"Go looking for shapes at Number Peaks."},
 scenes:[
 {title:"A coin and a planet",bg:"board",host:"numi",items:[T("ck",760,250,"1/3 + 1/9 + 1/27 + … = 1/2",66,"#fff"),P("ti",760,170,"Pi is hiding in\neverything round",76,C.yellow),A("co",560,460,dot(0,0,56,"#e6c34a",6)+dot(0,0,40,"none",3),{in:"pop"}),A("ea",920,460,School.K.earth(130),{in:"pop"})],beats:[
  {say:"Did you get the cake one? You and a friend take a third each, then share out the last third, for ever. You end up with half the cake.",show:["ck@=half"]},
  {say:"Today I've got a coin and a planet. One fits in your pocket. The other one doesn't.",hide:["ck"],show:["ti@0.02","co@=coin","ea@=planet"],sfx:["pop@=coin","pop@=planet"]},
  {say:"But there's a number hiding in both of them, and it's exactly the same number. Let's go and find it."}]},
 {title:"Roll it out",bg:"paper",host:"numi",items:[roll,P("pi",1040,200,"π = 3.14159…",62,C.brick)],beats:[
  {say:"Take any circle. The blue line across the middle is called the diameter. Now I'll paint the edge, and roll it once.",show:["rl@0.02"],mark:["roll@=roll"],dur:9,sfx:["whoosh@=roll"]},
  {say:"That red line is the distance all the way around. It's called the circumference. So how many blue lines fit along it?"},
  {say:"One. Two. Three. And a little bit more.",mark:["d@0.02"],sfx:["pop@0.05","pop@=Two","pop@=Three","tick@=And"],gap:1.2},
  {say:"About three point one four. That number is called pi, and it's written with a Greek letter that looks like a tiny table.",show:["pi@=pi"],sfx:["ding@=pi"]}]},
 {title:"Always the same",bg:"paper",host:"numi",items:[many],beats:[
  {say:"What if we use a bigger circle? A plate, or a whole planet?",show:["mn@0.05"]},
  {say:"You get the same number, every time.",mark:["v@0.3"],sfx:["pop@0.3"]},
  {say:"It has to be. A big circle is just a small circle, zoomed in. When you zoom in on something, the distance around and the distance across grow together."},
  {say:"And pi never ends. People have worked out trillions of its digits, and they've never settled into a repeating pattern. We've even proved that they can't.",act:["hop@=never"]}]},
 {title:"The pizza trick",bg:"paper",host:"numi",items:[slices,School.K.pip(620,66,.5),B("eq",770,120,"Area = π × r × r",430,C.yellow)],beats:[
  {say:"Now for my favourite trick. How much pizza is inside the circle? Curved shapes are awkward, so let's make it into one that isn't.",show:["sl@0.2"]},
  {say:"Cut it into slices, and lay them side by side, one up, one down.",hide:["pip@=lay"],mark:["go@=lay"],sfx:["whoosh@=lay"],dur:5.5},
  {say:"It's a bit lumpy. So let's start again with thinner slices.",mark:["many@=start"],sfx:["whoosh@=thinner"],dur:6},
  {say:"Much better! The thinner the slices, the straighter the edges. It's turning into a rectangle.",act:["hop@0.05"]},
  {say:"Its height is the radius, from the middle of the pizza to the crust. Half of the crust runs along the bottom, and half along the top.",mark:["lb@0.1"]},
  {say:"The whole crust is two times pi times the radius. So half of it is pi times the radius."},
  {say:"Multiply that by the height, and you have the area: pi, times the radius, times the radius.",show:["eq@=Multiply"],sfx:["ding@=pi, times the radius, times"]},
  {say:"And we didn't throw away one crumb."}]},
 {title:"Pi turns up everywhere",bg:"outside",host:"numi",items:[D("sw",g=>{g.innerHTML=G("p",`<path d="M0 0V280" ${S(6)}/><circle cy="280" r="34" fill="${C.orange}" ${S(6)}/>`)+`<path d="M500 160H620" ${S(12)}/>`;const p=q(g,"p")[0];return(s,TT)=>tr(p,560,160,20*Math.sin(TT*2.6))},{in:"fade"}),A("wv",960,330,line(range(60,i=>[-190+i*6.4,-70*Math.sin(i/59*4*PI)]),C.purple,10),{in:"fade"}),T("a",560,530,"A swinging weight",44),T("b",960,530,"A sound wave",44)],beats:[
  {say:"And once you know pi, you'll find it in places with no circle to be seen. It's in the time a pendulum takes to swing.",show:["sw@=pendulum","a@=pendulum"]},
  {say:"It's in the maths of sound waves, and radio, and the way hot things cool. Usually, there's a circle hiding somewhere underneath.",show:["wv@=sound","b@=sound"]}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[School.K.boss(760,100),rope],beats:[
  {say:"Now, a boss question that surprises almost everybody.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Imagine a rope that fits tightly around the whole Earth. It's about forty thousand kilometres long.",show:["rp@=rope"]},
  {say:"You add one single metre to it, and lift it by the same amount all the way round. How big is the gap underneath?",mark:["up@=lift"]},
  {call:true,x:1120,y:330},
  {say:"Could you slide a piece of paper through? Could a cat get under it? Make a guess before you work it out."}]}]});
}
