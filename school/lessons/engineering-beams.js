/* E7. Squash, stretch, snap. Bending stiffness of a rectangular beam goes as width x depth^3 (second moment of area b d^3 / 12). Concrete is roughly ten times
   stronger in compression than in tension, so reinforcing steel goes on the stretched side: the bottom of a beam held at both ends. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
const hue=k=>k>0?`rgb(${mix(245,232,k)},${mix(236,72,k)},${mix(214,70,k)})`:`rgb(${mix(245,60,-k)},${mix(236,125,-k)},${mix(214,240,-k)})`;
/* a beam drawn as blocks and bent into an arc; k is how far */
const bend=(cx,cy,len,h,nx,ny,k)=>{const th=k*1.15,R=th?len/th:1e9,o=[];const P1=(u,v)=>{if(th<1e-4)return[cx+(u-.5)*len,cy+(v-.5)*h];const a=(u-.5)*th,r=R+(v-.5)*h-0;/* centre above */return[cx+r*Math.sin(a),cy-R+r*Math.cos(a)+(R-R*Math.cos(th/2))*.5]};for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=[P1(i/nx,j/ny),P1((i+1)/nx,j/ny),P1((i+1)/nx,(j+1)/ny),P1(i/nx,(j+1)/ny)];const s=-((j+.5)/ny-.5)*2;o.push(`<path d="M${p.map(a=>a.map(v=>v.toFixed(1)).join(" ")).join("L")}z" fill="${hue(cl(s*k,-1,1))}" ${S(3)}/>`)}return o.join("")};
const plank=D("pk",g=>{g.innerHTML=`<path d="M430 420l-50 110h100zM1150 420l-50 110h100z" fill="#9aa4bf" ${S(7)}/>`+G("bm","")+G("w",box(-60,-90,120,90,C.purple,10,7)+t(0,-32,"LOAD",38,"#fff"))+G("sq",t(790,190,"Squashed",54,"#d13c3c"))+G("st",t(790,610,"Stretched",54,"#2f6fe0"))+G("no",t(1210,330,"Lazy",0));const[b,w,sq,st]=q(g,"bm","w","sq","st");return(s,TT,m)=>{const v=m("go"),k=v<0?0:.8*(1-Math.exp(-v*1.6)*Math.cos(v*5));b.innerHTML=bend(790,380,760,84,18,5,k*.8);tr(w,790,mix(180,338+k*62,e(cl((v+.5)/.5))));op(w,v<-.45?0:1);op(sq,m("a")*3);op(st,m("b")*3)}});
const ruler=D("ru",g=>{g.innerHTML=[0,1].map(i=>`<g class="r">${G("b","")}${at(620+i*0,0,"")}</g>`).join("")+t(520,170,"Flat",56)+t(1010,170,"On its edge",56)+box(420,560,200,24,"#ffd98a",4,6)+box(998,500,24,200*.62,"#ffd98a",4,6)+t(520,650,"Side view above, end view below",0)+range(2,i=>`<g class="f">${arrow(0,-86,0,-14,C.brick,14)}</g>`).join("");const bs=qa(g,"b"),fs=qa(g,"f");return(s,TT,m)=>{const v=m("p"),k=v<0?0:1-Math.exp(-v*2);bs[0].innerHTML=bend(520,310,330,20,14,1,k*1.15).replace(/fill="[^"]*"/g,'fill="#ffd98a"');bs[1].innerHTML=bend(1010,350,330,110,14,1,k*.018).replace(/fill="[^"]*"/g,'fill="#ffd98a"');tr(fs[0],520,300+k*80);tr(fs[1],1010,290);fs.forEach(f=>op(f,v*4))}});
const cube=D("cu",g=>{const V=[[1,1],[2,8],[3,27]];g.innerHTML=`<path d="M400 560H1210" ${S(7)}/>`+V.map(([d,s],i)=>`<g class="k">${box(450+i*260,560-d*34,60,d*34,"#ffd98a",4,6)}${box(530+i*260,560-s*14.5,90,s*14.5,C.purple,6,6)}${t(575+i*260,546-s*14.5,"× "+s,56,C.purple)}${t(500+i*260,620,d+" deep",46)}</g>`).join("");const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
/* a square bar becomes an I */
const ibeam=D("ib",g=>{const N=6,U=38,X=700,Y=250,src=range(36,i=>[i%6,i/6|0]),mid=src.filter(([x,y])=>y>0&&y<5&&x!==2&&x!==3),left=[];/* 16 blocks to re-use: widen the flanges */range(2,r=>[-1,-2,-3,-4,6,7,8,9].forEach(x=>left.push([x,r?5:0])));
 g.innerHTML=src.map(([x,y])=>`<g class="b">${box(-U/2,-U/2,U,U,"#9fb0cc",4,5)}</g>`).join("")+G("lz",t(1125,350,"Lazy!",64,C.brick)+arrow(1030,336,880,336,C.brick,10));const bs=qa(g,"b"),lz=q(g,"lz")[0];let k=0;const to=src.map(p=>mid.includes(p)?left[k++]:p);
 return(s,TT,m)=>{const v=m("go"),dy=100*e(m("tall"),1.4);let n=0;bs.forEach((b,i)=>{const a=src[i],z=to[i],mv=mid.includes(a),u=mv?e((v-(n++)*.07)/1):0,web=!mv&&a[1]>0&&a[1]<5,row=z[1],Yz=Y+row*U+(row<=0?-dy:row>=5?dy:(row-2.5)*dy*.5);tr(b,X+mix(a[0],z[0],u)*U,mix(Y+a[1]*U,Yz,mv?u:1));if(web)b.setAttribute("transform",b.getAttribute("transform")+` scale(1 ${(1+dy*.5/U).toFixed(3)})`)});op(lz,m("lz")>=0&&v<.2?1:0)}});
const nat=D("na",g=>{g.innerHTML=[["A bone",`<circle r="100" fill="#fff3d6" ${S(8)}/><circle r="58" fill="#f2b8a8" ${S(5)}/>`],["Bamboo",`<circle r="100" fill="#9fd06b" ${S(8)}/><circle r="76" fill="#fff7e0" ${S(5)}/>`],["A bike frame",`<circle r="100" fill="#7b5cff" ${S(8)}/><circle r="86" fill="#fff7e0" ${S(5)}/>`]].map(([n,s],i)=>`<g class="k">${at(500+i*290,340,s)}${t(500+i*290,520,n,50)}</g>`).join("")+t(790,170,"Sliced across",50);const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
const pull=D("pu",g=>{g.innerHTML=[0,1].map(i=>`<g class="r"></g>`).join("")+t(790,170,"Squash it: fine",54)+t(790,420,"Stretch it: snap!",54);const rs=qa(g,"r");const bl=(y,x,w,c)=>box(x,y,w,90,"#c3c7d1",4,6)+range(5,i=>dot(x+20+((i*61)%(w-30)),y+20+((i*37)%56),6,"#9aa0ae",0)).join("");return(s,TT,m)=>{const a=e(m("sq"),.8),b=e(m("st"),.6);rs[0].innerHTML=bl(220,620+a*6,340-a*12)+arrow(480,265,590+a*20,265,"#d13c3c",16)+arrow(1100,265,990-a*20,265,"#d13c3c",16);const k=b>.7?(b-.7)*140:0;rs[1].innerHTML=bl(480,620-k,170)+bl(480,790+k,170)+(k?"":box(786,484,8,82,"#c3c7d1",0,0))+arrow(590-k,525,480-k,525,"#2f6fe0",16)+arrow(990+k,525,1100+k,525,"#2f6fe0",16);op(rs[0],m("sq")*4);op(rs[1],m("st")*4)}});
const opt=D("op",g=>{g.innerHTML=[["A",222],["B",267],["C",312]].map(([n,y],i)=>`${box(430,200+i*140,520,96,"#c3c7d1",4,7)}<g class="k"><path d="M446 ${200+i*140+[18,48,78][i]}H934" ${S(14)}/><path d="M446 ${200+i*140+[18,48,78][i]}H934" ${S(7,C.brick)}/>${t(390,266+i*140,n,60,"#fff")}</g>`).join("")+`<path d="M690 130v0" ${S(1)}/>`;const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
School.lesson({id:"engineering-beams",who:"gizmo",pip:"Pip was the load on top of the last beam.",
 goals:["What happens inside a beam when it bends","Why deeper is so much stiffer than wider","Why steel beams are shaped like a letter I"],
 words:[["Compression","Being squashed."],["Tension","Being stretched."],["Neutral line","The layer in the middle of a bent beam that is neither squashed nor stretched."],["Stiffness","How hard it is to bend something."],["Reinforced concrete","Concrete with steel bars inside it, to handle the stretching."]],
 boss:["Concrete hates being stretched. In a beam held up at both ends, where do you put the steel?","C, near the bottom. The beam sags in the middle, so its bottom edge gets stretched, and that's where concrete would crack. Steel is excellent at being stretched, so it does that job, while the concrete handles the squashing on top. A balcony sticking out from a wall droops instead, so its steel has to go near the top!"],
 next:{place:"engineering",level:1,text:"Build something that won't snap in Bridge Builder."},
 scenes:[
 {title:"The letter I",bg:"outside",host:"gizmo",items:[T("ck",770,240,"Current in = current out",72,"#1f2a44"),P("ti",770,140,"Squash, stretch, snap",84),A("ib0",770,410,`<path d="M-130-150h260v52H28v196h102v52h-260v-52h102V-98h-102z" fill="#9fb0cc" ${S(9)}/>`,{in:"pop"})],beats:[
  {say:"Does a bulb use up current? No! Just as many electrons come out as go in. It takes their energy, and hands the electrons back.",show:["ck@=No"],sfx:["ding@=No"]},
  {say:"Now, have a look at any building site. The big steel beams nearly always have the same shape. From the end, they look like a capital letter {I}.",hide:["ck"],show:["ti@0.02","ib0@=beams"],sfx:["pop@=beams"]},
  {say:"It isn't for decoration. That shape is one of the cleverest ideas in engineering, and a sponge can show you why.",act:["hop@=cleverest"]}]},
 {title:"Inside a bending beam",bg:"paper",host:"gizmo",items:[plank],beats:[
  {say:"Here's a soft beam, like a long sponge, sitting on two supports. I've drawn a grid on the side. Now let's give it something to carry.",show:["pk@0.02"],mark:["go@=carry"],sfx:["thud@0.95"]},
  {say:"Look at the top row. Those blocks have been squashed together. They've gone red.",mark:["a@=squashed"],sfx:["pop@=squashed"]},
  {say:"And look at the bottom row. Those blocks have been stretched apart. They've gone blue.",mark:["b@=stretched"],sfx:["pop@=stretched"]},
  {say:"Every time something bends, both of those happen at once. One side is squashed, and the other is stretched. You can try it with a real sponge and a pen."},
  {say:"Now look at the middle row. It's hardly changed colour at all. It isn't squashed, and it isn't stretched. It's just sitting there.",act:["hop@=middle"]}]},
 {title:"Turn the ruler",bg:"paper",host:"gizmo",items:[ruler],beats:[
  {say:"Get a plastic ruler. Lay it flat, and it bends easily. Now stand it on its edge, and try again.",show:["ru@0.05"],mark:["p@=bends"],sfx:["whoosh@=bends","thud@=edge"],dur:7},
  {say:"It hardly moves! It's the same ruler, and the same plastic. All you did was turn it round."},
  {say:"On its edge, the top and bottom are much further apart. They're a long way from the lazy middle, so they get far more grip on the bend."}]},
 {title:"Twice as deep",bg:"paper",host:"gizmo",items:[cube],beats:[
  {say:"How much difference does it make? Take a plank, and measure how stiff it is.",show:["cu@0.02"],mark:["k0@=measure"]},
  {say:"Make it twice as wide, and it's twice as stiff. That's fair. But make it twice as deep, and it's eight times as stiff!",mark:["k1@=eight"],sfx:["ding@=eight"]},
  {say:"Three times as deep is twenty-seven times. You multiply the depth by itself three times. So if you've got spare wood, stand it up tall.",mark:["k2@=twenty-seven"],sfx:["ding@=twenty-seven"],act:["hop@=tall"]},
  {say:"Look up next time you're under a wooden floor or a deck. All of the planks holding it up are standing on their edges."}]},
 {title:"Sack the middle",bg:"paper",host:"gizmo",items:[ibeam],beats:[
  {say:"So here's a solid steel bar, seen from the end. The top works hard. The bottom works hard. And the middle is being lazy.",show:["ib@0.02"],mark:["lz@=lazy"],sfx:["wrong@=lazy"]},
  {say:"So let's move the lazy steel to where the work is.",mark:["go@=move"],sfx:["whoosh@=move"],dur:4.5},
  {say:"And stretch it, to put the top and bottom even further apart.",mark:["tall@=stretch"],sfx:["whoosh@=stretch"],dur:4.5},
  {say:"There's your letter {I}! It has exactly the same amount of steel as before, and it's many times stiffer.",sfx:["ding@0.05"],act:["spin@=stiffer"]},
  {say:"You can't throw the middle away completely. That thin wall keeps the top and bottom apart, and stops them sliding past each other."}]},
 {title:"Nature got there first",bg:"outside",host:"gizmo",items:[nat],beats:[
  {say:"What if you don't know which way the push will come from? Then you want the strong stuff on the outside, all the way round. So you make a tube.",show:["na@=tube"]},
  {say:"Your leg bones are tubes. Bamboo is a tube. So is the frame of a bicycle. They're light in the middle, and strong at the edge.",mark:["k0@=bones","k1@=Bamboo","k2@=frame"],sfx:["pop@=bones","pop@=Bamboo","pop@=frame"]}]},
 {title:"Good at one, bad at the other",bg:"paper",host:"gizmo",items:[pull],beats:[
  {say:"One more thing to know. Some materials are only good at half of the job. Take concrete. You can squash it as much as you like.",show:["pu@0.05"],mark:["sq@=squash"],sfx:["thud@=squash"]},
  {say:"But stretch it, and it cracks. It's about ten times weaker that way.",mark:["st@=stretch"],sfx:["thud@=cracks"]},
  {say:"Steel doesn't mind being stretched at all. So builders pour the concrete around steel bars, and let each one do what it's good at."}]},
 {title:"The boss question",bg:"boss",host:"gizmo",items:[School.K.boss(),opt,School.K.pip(690,460,.6)],beats:[
  {say:"And that gives you a real engineer's boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"You're making a concrete beam, held up at both ends. You've got enough steel for one bar. Where does it go?",show:["op@0.02"]},
  {say:"{A}, near the top. {B}, along the middle. Or {C}, near the bottom.",mark:["k0@0.02","k1@=along","k2@=Or"],sfx:["pop@0.02","pop@=along","pop@=Or"],show:["pip@=Or"]},
  {call:true,x:1110,y:330},
  {say:"Remember the sponge. Which side went blue?"}]}]});
}
