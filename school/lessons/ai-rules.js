/* A1. From recipes to examples. The word scores in "Learning from a pile" are real: counted from the eight messages on screen, score = ln((junk+1)/(fine+1)).
   Learned spam filters: Sahami, Dumais, Heckerman & Horvitz 1998, "A Bayesian approach to filtering junk e-mail". */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const JUNK=["win free money now","free prize click now","click to win money","you win a prize"],FINE=["lunch is free today","are you free for lunch","see you at lunch","money for the bus"];
const cnt=(L,w)=>L.reduce((a,m)=>a+m.split(" ").filter(x=>x===w).length,0),score=w=>Math.log((cnt(JUNK,w)+1)/(cnt(FINE,w)+1));
const env=(txt,c="#fff",w=520)=>box(-w/2,-42,w,84,c,12,5)+`<path d="M${-w/2+18}-26l30 26 30-26" fill="none" ${S(5)}/>`+t(-w/2+96,16,txt,44,ink,"start");
const recipe=D("re",g=>{g.innerHTML=box(350,130,570,470,"#fff",16,6)+t(635,196,"Ticket price",54,C.brick)+["1. Look at the age","2. Under 12? Half price","3. Otherwise, full price"].map((s,i)=>`<g class="s">${t(380,290+i*96,s,44,ink,"start")}</g>`).join("")+G("in",arrow(932,250,1000,250)+t(1110,240,"Age 9",54)+t(1110,340,"Half price",54,GR))+G("in2",t(1110,450,"Age 40",54)+t(1110,550,"Full price",54,GR));const s=qa(g,"s"),[a,b]=q(g,"in","in2");return(x,TT,m)=>{s.forEach((n,i)=>op(n,m("s"+i)*3));op(a,m("a")*3);op(b,m("b")*3)}});
const jokes=D("jk",g=>{const R=["Has a chicken in it","Ends with a question","Mentions a banana","Somebody laughed"];g.innerHTML=box(340,120,540,480,"#fff",16,6)+t(610,186,"It is a joke if…",50,C.brick)+R.map((s,i)=>`<g class="r">${box(372,222+i*90,30,30,"#fff",6,4)}${t(422,254+i*90,s,44,ink,"start")}</g>`).join("")+G("c",at(1060,330,`<ellipse rx="86" ry="66" fill="#fff" ${S(6)}/><path d="M-80-16l-40-36 6 60z" fill="#fff" ${S(6)}/><circle cx="66" cy="-66" r="36" fill="#fff" ${S(6)}/><path d="M50-100q8-26 18-8 12-20 18 6z" fill="#e8553f" ${S(4)}/><path d="M100-70l34 10-32 12z" fill="#ffc93c" ${S(4)}/><circle cx="76" cy="-74" r="6" fill="${ink}"/><path d="M-14 64v44M18 64v44" ${S(7,"#e08b00")}/>`)+t(1060,500,"Not laughing.",46));const r=qa(g,"r"),[c]=q(g,"c");return(x,TT,m)=>{r.forEach((n,i)=>op(n,m("r"+i)*3));op(c,m("c")*3)}});
/* the hand-written filter: messages slide at a sieve */
const sieve=D("sv",g=>{const M=[["FREE MONEY inside",1,"#ffd9d9"],["FR33 M0NEY inside",0,"#ffd9d9"],["Are you free later?",1,"#dff5d9"]];g.innerHTML=box(860,110,30,470,C.wood,8,6)+t(875,80,"The rule",44,C.brick)+G("ru",box(480,600,760,76,C.yellow,16,5)+t(860,653,"Contains “free”? Throw it away.",44))+M.map(([s,,c],i)=>`<g class="m">${env(s,c,500)}</g>`).join("")+M.map(([,b],i)=>`<g class="v">${b?line([[-22,-22],[22,22]],C.red,14)+line([[-22,22],[22,-22]],C.red,14):line([[-26,0],[-6,22],[28,-24]],GR,14)}</g>`).join("");const ms=qa(g,"m"),vs=qa(g,"v");return(x,TT,m)=>{M.forEach(([,b],i)=>{const v=m("m"+i),y=180+i*150,p=e(v,1.3);op(ms[i],v*4);tr(ms[i],mix(560,b?590:970,p),y,0,1);op(vs[i],(v-1.3)*4);tr(vs[i],b?950:660,y,0,1.3)})}});
const piles=D("pi",g=>{g.innerHTML=[["Junk",JUNK,"#ffd9d9",C.brick,530],["Fine",FINE,"#dff5d9",GR,1010]].map(([n,L,c,k,x],i)=>`<g class="p">${t(x,130,n,60,k)}${L.map((s,j)=>box(x-228,166+j*106,456,84,c,12,5)+t(x,222+j*106,s,43)).join("")}</g>`).join("");const p=qa(g,"p");return(s,TT,m)=>p.forEach((n,i)=>op(n,m("p"+i)*3))});
const scores=D("sc",g=>{const W=["win","click","money","free","lunch"],X=v=>800+v*210;g.innerHTML=line([[800,150],[800,600]],ink,5)+t(560,112,"← fine",50,GR)+t(1050,112,"junk →",50,C.brick)+W.map((w,i)=>{const v=score(w),y=190+i*92;return`<g class="w">${t(390,y+18,w,54)}<rect class="b" x="${Math.min(800,X(v))}" y="${y-28}" width="${Math.max(6,Math.abs(X(v)-800))}" height="56" rx="8" fill="${Math.abs(v)<.05?"#9aa4bf":v>0?C.red:"#5fbb4c"}" ${S(5)}/></g>`}).join("");const w=qa(g,"w");return(s,TT,m)=>w.forEach((n,i)=>op(n,m("w")<0?0:(m("w")-i*.35)*3))});
const test=D("te",g=>{const ws=["click","to","win","free","lunch"],K=tiles(ws,780,220,{size:54,fill:i=>{const v=score(ws[i]);return Math.abs(v)<.05?"#eef1f8":v>0?"#ffc2c2":"#c9efc0"}}),tot=ws.reduce((a,w)=>a+score(w),0);g.innerHTML=t(780,130,"A message it has never seen",50)+K.svg+ws.map((w,i)=>`<g class="n">${t(K.pos[i].x,340,(score(w)>0?"+":"")+score(w).toFixed(1).replace("-0.0","0.0").replace("-","−"),48,score(w)>.05?C.brick:score(w)<-.05?GR:ink)}</g>`).join("")+G("tot",t(780,460,`Total: +${tot.toFixed(1)}`,64)+box(610,500,340,90,"#ffd9d9",16,6)+t(780,564,"Junk!",60,C.brick));const n=qa(g,"n"),[a]=q(g,"tot");return(s,TT,m)=>{n.forEach((x,i)=>op(x,m("n")<0?0:(m("n")-i*.4)*3));op(a,m("to")*3)}});
const choose=D("ch",g=>{const L=["Adding up a bill","Traffic lights","Bank transfers"],R=["Knowing a face","Hearing speech","Spotting jokes"];g.innerHTML=[["Write rules",L,"#cfe4ff","#2a7fb8",540],["Show examples",R,"#e3f5c9","#4f8f1c",1010]].map(([n,l,c,k,x])=>`<g class="c">${box(x-220,130,440,450,c,20,6)}${t(x,204,n,56,k)}${l.map((s,j)=>`<g class="i">${t(x,310+j*96,s,46)}</g>`).join("")}</g>`).join("");const c=qa(g,"c"),it=qa(g,"i");return(s,TT,m)=>{c.forEach((n,i)=>op(n,m("c"+i)*3));it.forEach((n,i)=>op(n,(m("c"+(i/3|0))-.7-(i%3)*.8)*3))}});
const dates=D("da",g=>{g.innerHTML=["1812","1912","2012"].map((s,i)=>box(380+i*290,250,250,130,[C.yellow,C.blue,"#c6f0a4"][i],20,7)+t(505+i*290,336,s,74)).join("");return()=>{}});
School.lesson({id:"ai-rules",who:"quill",pip:"Pip was sitting on top of the junk messages.",
 goals:["What an ordinary computer program really is","Why some jobs can't be written down as rules","How a machine can learn a job from examples, and when that's a bad idea"],
 words:[["Program","A list of exact steps for a computer to follow, like a recipe."],["Rule","One of those steps, written by a person: if this, then that."],["Training examples","Things we show a learning machine, with the right answers, so it can find the pattern."],["Spam","Junk messages sent to huge numbers of people."]],
 boss:["Learning from examples sounds very modern. Who thought of it first, and when?","Much earlier than most people guess. In 1913 the mathematician Andrey Markov was already counting patterns in a book by hand. Alan Turing suggested building a machine that learns like a child in 1950, and by 1958 one could teach itself to tell left from right. The next lesson tells that story."],
 next:{place:"tech",text:"Write some exact rules of your own at the Tech Tower."},
 scenes:[
 {title:"A program is a recipe",bg:"paper",host:"quill",items:[recipe],beats:[
  {say:"Hello! I'm Quill. Most computer programs are recipes. A person works out the steps, and the computer follows them, exactly, every time.",mark:["s0@=steps"]},
  {say:"Here's one for selling tickets. Look at the age. If it's under twelve, charge half price. Otherwise, charge full price.",mark:["s1@=under","s2@=Otherwise"],sfx:["tick@=under","tick@=Otherwise"]},
  {say:"Nine years old? Half price. Forty? Full price. It never gets bored, and it never changes its mind.",mark:["a@=Nine","b@=Forty"],sfx:["ding@=Half","ding@=Full"]},
  {say:"For seventy years, that's how we've told computers what to do. Somebody has to know the rules, and write them all down."}]},
 {title:"Now try a joke",bg:"paper",host:"quill",items:[jokes],beats:[
  {say:"So let's write the rules for spotting a joke. Go on. I'll wait. What makes something a joke?"},
  {call:true,x:1060,y:200},
  {say:"Has a chicken in it? Ends with a question? Mentions a banana?",mark:["r0@=chicken","r1@=question","r2@=banana"],sfx:["pop@=chicken","pop@=question","pop@=banana"]},
  {say:"But a farmer talks about chickens all day, and hardly any of it is a joke.",mark:["c@=farmer"],sfx:["wrong@=hardly"]},
  {say:"You know a joke when you hear one. You just can't write down how you know. And if you can't write the rules, you can't write the recipe.",act:["shake@=can't write down"]}]},
 {title:"The leaky filter",bg:"paper",host:"quill",items:[sieve],beats:[
  {say:"Here's a real job like that. Catching junk messages. Early filters used rules that people wrote, like this one."},
  {say:"Free money? Into the bin. Good.",mark:["m0@0"],sfx:["thud@=bin"]},
  {say:"So the junk senders wrote the same thing with some numbers instead of letters. Straight through.",mark:["m1@=numbers"],sfx:["whoosh@=Straight"]},
  {say:"And then a friend asks if you're free later. Oh dear. That one goes in the bin.",mark:["m2@=friend"],sfx:["wrong@=Oh dear"],act:["shake@=Oh dear"]},
  {say:"You can add another rule, and another. But the junk keeps changing, and you'll be patching holes forever."}]},
 {title:"Learning from a pile",bg:"paper",host:"quill",items:[piles,School.K.pip(530,68,.45)],beats:[
  {say:"So turn it round. Don't write any rules. Just show it some examples. Here's a pile of junk, and here's a pile of good messages.",mark:["p0@=pile of junk","p1@=pile of good"],show:["pip@=pile of junk"],sfx:["pop@=pile of junk","pop@=pile of good"]},
  {say:"Now let the computer count. Which words turn up in the junk? Which ones turn up in the good pile?"}]},
 {title:"It found its own rules",bg:"paper",host:"quill",items:[scores],beats:[
  {say:"Here's what it found. The word win only ever turned up in the junk. And lunch only ever turned up in the good messages.",mark:["w@=Here"],sfx:["tick@=win","tick@=lunch"]},
  {say:"Look at the word free. It was in both piles, twice each. So free tells you nothing at all! My rule was built on the wrong word.",hi:["sc@=free"],act:["hop@=nothing"]},
  {say:"Nobody typed that in. It came out of the examples."}]},
 {title:"A message it's never seen",bg:"paper",host:"quill",items:[test],beats:[
  {say:"Here's a new message. Click to win free lunch. It adds up a score for every word.",mark:["n@=adds"],sfx:["tick@=adds"]},
  {say:"Click and win pull it one way, and lunch pulls it the other. The total comes out as junk. And it's right!",mark:["to@=total"],sfx:["ding@=junk"]},
  {say:"When the junk senders invent a new trick, you don't write a new rule. You add the new messages to the pile, and count again."}]},
 {title:"Which one is better?",bg:"paper",host:"quill",items:[choose],beats:[
  {say:"So is learning always better? No! If you know the rule, use the rule. Nobody wants a traffic light that's usually right.",mark:["c0@=know the rule"],act:["shake@=No"]},
  {say:"Learning is for the jobs that we can do, but can't explain. Knowing a face. Understanding speech. Getting a joke.",mark:["c1@=Learning"]},
  {say:"And it has a price. A learned answer can be wrong, and it's often hard to say why it was chosen."}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),dates],beats:[
  {say:"Rules for what we can explain. Examples for what we can't. That second idea is what most people mean by AI today.",show:["boss@0"]},
  {say:"It sounds like something brand new. So here's the boss question. Who thought of it first, and when?",show:["da@=boss question"],sfx:["ding@=boss question"]},
  {call:true,x:795,y:500},
  {say:"I'll give you a clue. It starts with a poem, a pencil, and somebody who was very, very patient."}]}]});
}
