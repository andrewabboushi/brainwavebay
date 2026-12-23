/* R4. If this, then that: ordered rules, a rule for everything else, and counting orders (5 x 4 x 3 x 2 x 1 = 120) */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,cast}=School.K;
const IT={ball:dot(0,-34,34,C.red,6)+`<path d="M-34-34H34M0-68q-26 34 0 68M0-68q26 34 0 68" fill="none" ${S(4)}/>`,
 peel:`<path d="M0-54q-8 24-44 40 30 6 44-10 4 22-4 26 26-2 18-28 20 14 42 6-34-10-44-36z" fill="${C.yellow}" ${S(5)}/>`,
 teddy:`<ellipse cy="-24" rx="28" ry="26" fill="#c98a4b" ${S(5)}/><circle cy="-66" r="24" fill="#c98a4b" ${S(5)}/><circle cx="-20" cy="-86" r="10" fill="#c98a4b" ${S(5)}/><circle cx="20" cy="-86" r="10" fill="#c98a4b" ${S(5)}/><circle cx="-8" cy="-70" r="3.5" fill="${ink}"/><circle cx="8" cy="-70" r="3.5" fill="${ink}"/><path d="M-6-58q6 5 12 0" fill="none" ${S(3)}/>`,
 cat:`<path d="M-50 0q-6-52 40-54h20q30-4 34 54z" fill="#8a8fa6" ${S(5)}/><path d="M-46-8q-34-6-24-40" fill="none" ${S(10)}/><path d="M12-86l-8-30 22 16h16l22-16-8 30a27 27 0 1 1-44 0z" fill="#8a8fa6" ${S(5)}/><circle cx="24" cy="-76" r="4" fill="${ink}"/><circle cx="44" cy="-76" r="4" fill="${ink}"/><path d="M34-68v6M20-60l-18-2M48-60l18-2" ${S(3)}/>`};
const bin=`<path d="M-62-100h124l-14 100h-96z" fill="#7d8797" ${S(6)}/><path d="M-74-104H74" ${S(14)}/>`,chest=`<path d="M-84-84h168v84h-168z" fill="${C.wood}" ${S(6)}/><path d="M-84-52h168" ${S(5)}/><circle cy="-52" r="9" fill="${C.yellow}" ${S(4)}/>${t(0,-12,"Toy box",36,"#fff")}`;
const names=["ball","peel","teddy","cat"];
/* k: which place each thing goes. mode a = floor rule first, b = toy rule first, c = with a last rule */
const tidy=D("td",g=>{g.innerHTML=G("bn",at(1090,560,bin)+t(1090,618,"Bin",42))+G("bx",at(1090,390,chest))+names.map(n=>G(n,IT[n])).join("");const its=q(g,...names),X0=[420,550,680,820];
 const dest={a:["bin","bin","bin","bin"],b:["box","bin","box","bin"],c:["box","bin","box","stay"]};
 return(s,TT,m)=>{let k="",t0=-1;for(const n of["a","b","c"])if(m(n)>=0&&m(n)<1e6){k=n;t0=m(n)}its.forEach((el,i)=>{let x=X0[i],y=560,sc=1;if(k){const u=e(t0-i*.75,.9),d=dest[k][i];if(d!=="stay"){const X=1090+(i-1.5)*18,Y=d==="bin"?470:310;x=mix(X0[i],X,u);y=mix(560,Y,u)-150*Math.sin(Math.PI*u)*(d==="bin"?1:.4);sc=mix(1,.72,u)}else y=560-26*Math.abs(Math.sin(u*Math.PI*2))}tr(el,x,y,0,sc)})}});
const rule=(id,x,y,s,w,c)=>B(id,x,y,s,w,c);
/* how the rule list is read: one question at a time, stop at the first yes */
const flow=D("fl",g=>{const R=["Is it a toy?","Is it rubbish?","Anything else?"],Z=["Toy box","Bin","Leave it and ask"],K=["#cdf3ea","#ffd9d9","#fff1c9"];g.innerHTML=R.map((r,i)=>`<g class="r">${box(410,130+i*165,340,96,K[i],18,6)}${t(580,194+i*165,r,46)}${arrow(762,178+i*165,850,178+i*165,"#2fa866",10)}${t(806,158+i*165,i<2?"yes":"",36,"#2fa866")}${box(866,130+i*165,350,96,"#fff",18,5)}${t(1041,194+i*165,Z[i],44)}${i<2?arrow(580,232+i*165,580,288+i*165,C.brick,10)+t(622,272+i*165,"no",36,C.brick):""}</g>`).join("")+G("dot",at(0,0,IT.cat,.6));const rs=qa(g,"r"),d=q(g,"dot")[0];return(s,TT,m)=>{rs.forEach((r,i)=>op(r,m("r"+i)*3));const c=m("cat");op(d,c>=0?1:0);const P1=[[430,160],[430,325],[430,490],[1051,606]],u=cl(c/1.1,0,3),i=Math.min(2,Math.floor(u)),v=e(u-i,.6);tr(d,mix(P1[i][0],P1[i+1][0],v)-10,mix(P1[i][1],P1[i+1][1],v)+36)}});
const orders=D("or",g=>{const L=["A","B","C"],p=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],K=[C.red,C.blue,C.yellow];g.innerHTML=p.map((o,i)=>`<g class="k">${o.map((c,j)=>box(440+(i%3)*270+j*76,150+(i/3|0)*130,68,90,K[c],12,5)+t(474+(i%3)*270+j*76,212+(i/3|0)*130,L[c],54)).join("")}</g>`).join("")+G("s",t(800,520,"3 × 2 × 1 = 6 orders",70));const ks=qa(g,"k"),s1=q(g,"s")[0];return(s,TT,m)=>{ks.forEach((k,i)=>op(k,(m("k")-i*.4)*5));op(s1,m("s")*3)}});
School.lesson({id:"robotics-rules",who:"bolt",pip:"Pip was hiding next to the toy box.",
 goals:["How a robot chooses what to do","Why the order of the rules changes everything","Why you always need a rule for surprises"],
 words:[["Condition","A question with a yes or no answer, such as: is it a toy?"],["Rule","If the condition is true, then do this."],["Default","What to do when none of the rules fit."],["Priority","Which rule gets to go first."]],
 boss:["How many different orders can five rules go in?","120. There are five choices for which rule goes first, then four for the next, then three, then two, then one. 5 × 4 × 3 × 2 × 1 = 120. With ten rules there are more than three and a half million orders, which is why programmers keep their lists of rules short."],
 next:{place:"robot-lab",text:"Write the rules yourself in the Sorting Factory."},
 scenes:[
 {title:"Please tidy the room",bg:"lab",host:"bolt",items:[T("cu",760,280,"Soft things soak up sound",66),P("ti",760,130,"If this, then that",84),tidy],beats:[
  {say:"About that cushion. It's soft, so it soaks up the sound, and hardly any echo comes back. That's why a room full of carpets sounds so quiet.",show:["cu@=soaks"]},
  {say:"Today I've been asked to tidy a room. There's a ball, a banana skin, a teddy, and a cat.",hide:["cu"],show:["ti@0.05","td@=ball"],sfx:["pop@=ball"]},
  {say:"The cat isn't part of the mess. The cat lives here. Remember that, because it's about to matter."}]},
 {title:"Two simple rules",bg:"lab",host:"bolt",items:[tidy,rule("r1",640,130,"1. If it's on the floor, put it in the bin",800,"#ffd9d9"),rule("r2",640,230,"2. If it's a toy, put it in the toy box",730,"#cdf3ea")],beats:[
  {say:"I've been given two rules. If it's on the floor, put it in the bin. If it's a toy, put it in the toy box.",show:["td@0","r1@=If it's on","r2@=If it's a toy"],sfx:["pop@=If it's on","pop@=If it's a toy"]},
  {say:"They sound sensible, don't they? I start at the top, and I use the first rule that fits. Here I go!",mark:["a@=Here"],sfx:["go@=Here"],dur:9},
  {say:"Everything was on the floor. So everything went in the bin. The ball. The teddy. And the cat.",act:["shake@=cat"],sfx:["wrong@=cat"]},
  {say:"The cat is fine, by the way. But the cat would like a word with whoever wrote those rules."}]},
 {title:"Swap them round",bg:"lab",host:"bolt",items:[tidy,rule("r2",640,130,"1. If it's a toy, put it in the toy box",730,"#cdf3ea"),rule("r1",640,230,"2. If it's on the floor, put it in the bin",800,"#ffd9d9")],beats:[
  {say:"I never even got to the toy rule. The floor rule caught everything first. So let's swap them, and put the toy rule on top.",show:["td@0","r1@=toy rule on","r2@=toy rule on"],sfx:["whoosh@=toy rule on"]},
  {say:"Now, is it a toy? Yes. Toy box. If it isn't a toy, then I try the next rule.",mark:["b@=Yes"],sfx:["go@=Yes"],dur:8.5},
  {say:"The ball and the teddy are safe! They were the same two rules, with the same words. I only changed the order."},
  {say:"So with a robot, the order is part of the meaning. The careful, special rules go first. The big, general ones go last.",act:["hop@=order"]},
  {say:"But we still have a cat in the bin."}]},
 {title:"A plan for surprises",bg:"paper",host:"bolt",items:[flow],beats:[
  {say:"The trouble is that nobody told me about cats. So first, I need a better question. Not, is it on the floor? But, is it rubbish?",show:["fl@0"],mark:["r0@=better","r1@=is it rubbish"],sfx:["pop@=is it rubbish"]},
  {say:"And I need one last rule, for anything that doesn't fit. Leave it alone, and ask a person.",mark:["r2@=one last"],sfx:["ding@=Leave"]},
  {say:"Let's try the cat. Is it a toy? No. Is it rubbish? Certainly not. So I leave it alone, and I ask.",mark:["cat@=cat"],sfx:["tick@=No","tick@=Certainly","ding@=So I"],dur:6},
  {say:"That last rule is called a default. The people who write rules can't think of everything. But they can plan for the things they haven't thought of."}]},
 {title:"Tidy at last",bg:"lab",host:"bolt",items:[tidy,School.K.pip(1012,386,.5),P("y",620,200,"Tidy!",120,"#2fa866")],beats:[
  {say:"One more time.",show:["td@0"],mark:["c@0.1"],sfx:["go@0.1"],dur:5},
  {say:"The toys are in the toy box, the skin is in the bin, and the cat is exactly where it wants to be.",show:["y@0.7"],sfx:["ding@0.7"],act:["hop@0.75"]}]},
 {title:"How many ways to get it wrong?",bg:"paper",host:"bolt",items:[orders],beats:[
  {say:"With two rules, there are two possible orders. With three rules, there are six.",show:["or@=three"],mark:["k@=three"],dur:5},
  {say:"You have three choices for the first rule, then two for the next, and then there's only one left. Three times two times one.",mark:["s@=Three times"],sfx:["ding@=Three times"]}]},
 {title:"The boss question",bg:"boss",host:"bolt",items:[School.K.boss(),D("fv",g=>{g.innerHTML=range(5,i=>box(490+i*112,290,96,130,[C.red,C.blue,C.yellow,C.green,C.pink][i],16,6)+t(538+i*112,378,"ABCDE"[i],76)).join("");return()=>{}})],beats:[
  {say:"So put your rules in the right order, and always have a plan for the cat. Now, the boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"I've got five rules. How many different orders could I put them in?",show:["fv@=five"]},
  {call:true,x:1140,y:350},
  {say:"Guess first, and then work it out. I think the answer will surprise you."}]}]});
}
