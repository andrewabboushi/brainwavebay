/* A13. Training, tuning and running. The dial is real: the crab story's counts from "What comes next?" (with a small chance for every other word), turned into shares with p^(1/T).
   Adding a small trained part to frozen weights: Hu et al. 2021, LoRA, arxiv 2106.09685 (about 10,000 times fewer numbers to train). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const W="the crab sat on the boat . the boat sat on the sea . the crab saw a fish . the fish saw a boat . a big fish sat on the crab . the crab ran to the sea . the big boat ran to the crab . the fish ate a big lunch . the crab ate the lunch .".split(" "),V=[...new Set(W)].filter(w=>w!=="."),F={};
W.forEach((w,i)=>{const n=W[i+1]||"the";(F[w]=F[w]||{})[n]=(F[w][n]||0)+1});
const share=(w,T0)=>{const r=V.map(v=>[v,Math.pow((F[w]&&F[w][v]||0)+.04,1/T0)]),s=r.reduce((a,b)=>a+b[1],0);return r.map(([v,p])=>[v,p/s])};
const gen=(T0,seed,n=9)=>{let w="the";const o=[w];for(let i=0;i<n;i++){const R=share(w,T0);let r=rnd(seed*31+i*7);for(const[v,p]of R){r-=p;if(r<=0){w=v;break}}o.push(w)}return o};
const TV=[.2,1,5],SEED=[3,16,8],SHOW=["crab","boat","sea","fish","big","lunch","sat","to"];
const dial=D("di",g=>{g.innerHTML=t(560,84,"After “the”",48,C.brick)+SHOW.map((w,i)=>t(480,150+i*56,w,44,ink,"end")+`<rect class="b" x="500" y="${118+i*56}" height="42" rx="6" fill="${C.yellow}" ${S(4)}/>`).join("")+at(1050,250,dot(0,0,120,"#fff",8)+range(9,i=>{const a=(-220+i*32.5)*Math.PI/180;return line([[Math.cos(a)*92,Math.sin(a)*92],[Math.cos(a)*108,Math.sin(a)*108]],ink,6)}).join("")+`<g class="nd">${line([[0,0],[78,0]],C.red,14)}</g>`+dot(0,0,18,ink,0))+t(1050,440,"",52,C.brick,"middle","tl")+box(320,586,910,84,"#fff",14,5)+t(775,644,"",46,ink,"middle","o");const b=qa(g,"b"),[nd,tl,o]=q(g,"nd","tl","o");return(s,TT,m)=>{const v=[m("t0"),m("t1"),m("t2")],i=v[2]>=0?2:v[1]>=0?1:0,u=v[i]<0?1:e(v[i],.8),pr=i?TV[i-1]:.2,T0=Math.exp(mix(Math.log(pr),Math.log(TV[i]),u)),R=Object.fromEntries(share("the",T0));SHOW.forEach((w,k)=>b[k].setAttribute("width",Math.max(4,R[w]*360).toFixed(1)));nd.setAttribute("transform",`rotate(${(-220+260*(Math.log(T0/.2)/Math.log(25))).toFixed(1)})`);tl.textContent=["Low","Medium","High"][i];const L=gen(TV[i],SEED[i]),n=v[i]<0?0:Math.min(L.length,Math.floor((v[i]-.6)/.35));o.textContent=v[0]<0?"":L.slice(0,Math.max(0,n)).join(" ")}});
const jobs=D("jo",g=>{const R=[["Pretraining","Read a mountain","Months of work","#ffe2b8"],["Tuning","Practise a few skills","Hours or days","#cfe4ff"],["Running","Answer one person","Seconds","#e3f5c9"]];g.innerHTML=R.map(([a,b,c,f],i)=>`<g class="r">${box(360,70+i*180,840,156,f,18,6)}${t(390,132+i*180,a,58,ink,"start")}${t(390,194+i*180,b,44,C.brick,"start")}${t(1174,194+i*180,c,43,ink,"end")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,.16+Math.max(0,m("r"+i))*3))});
const frozen=D("fz",g=>{const n=12,m0=6;g.innerHTML=range(n*m0,i=>`<rect x="${370+(i%n)*52}" y="${130+(i/n|0)*62}" width="46" height="56" rx="6" fill="#cfe4ff" ${S(3)}/>`).join("")+t(680,556,"finished weights, left alone",48,"#2a7fb8")+G("a",range(6,i=>`<rect class="s" x="1070" y="${130+i*62}" width="46" height="56" rx="6" ${S(4)}/>`).join("")+t(1093,100,"new",50,C.brick));const[a]=q(g,"a"),s0=qa(g,"s");return(s,TT,m)=>{op(a,m("a")*3);s0.forEach((x,i)=>x.setAttribute("fill",rnd(i+Math.floor(TT*3))>.5?C.orange:C.yellow))}});
const cut=D("cu",g=>{g.innerHTML=line([[340,330],[1220,330]],ink,8)+`<rect x="340" y="250" width="480" height="150" fill="#e3f5c9" opacity=".8"/>`+line([[340,330],[1220,330]],ink,8)+t(560,222,"things it has read",48,GR)+G("c",line([[820,200],[820,450]],C.red,12)+t(820,510,"the cut-off",56,C.red))+G("n",at(1140,330,dot(0,0,28,C.yellow,6))+t(1140,270,"today",50)+t(1020,410,"?",90,C.brick));const[c,n]=q(g,"c","n");return(s,TT,m)=>{op(c,m("c")*3);op(n,m("n")*3)}});
const twice=D("tw",g=>{g.innerHTML=box(480,70,600,90,"#cfe4ff",20,6)+t(780,130,"Name my new boat",52)+[["Salty Biscuit"],["The Wobbler"],["Seas the Day"]].map(([s],i)=>`<g class="r">${box(480,210+i*130,600,96,"#fff",20,6)}${t(780,275+i*130,s,56,[C.brick,GR,"#2a7fb8"][i])}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const chat=D("ch",g=>{g.innerHTML=[["Hi! I'm Priya.",0],["Hello, Priya!",1],["What's my name?",0],["Priya!",1]].map(([s,r],i)=>`<g class="r">${box(r?680:400,190+i*104,470,84,r?"#8fd14f":"#fff",22,5)}${t(r?915:635,248+i*104,s,50)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,(m("c")-i*.8)*3))});
School.lesson({id:"ai-running",who:"quill",pip:"Pip was standing on the cut-off line.",
 goals:["Three separate jobs: pretraining, tuning and running","Why a model doesn't know this morning's news","What the temperature dial does, on one that really works"],
 words:[["Inference","Running a finished model to get an answer. Nothing is learned while it happens."],["Fine-tuning","Training a finished model a little more, on chosen examples."],["Knowledge cut-off","The date after which nothing was in the reading pile."],["Temperature","A setting for how much luck goes into picking the next token."]],
 boss:["If it isn't learning while you chat, how does it remember your name?","It doesn't, really. Every time you send a message, the whole conversation so far is handed to it again from the top. It reads your name again, a moment before it answers. Start a fresh chat, and it's gone, unless some other software kept a note. The next lesson looks at that desk full of pages."],
 next:{place:"math",text:"Follow patterns and chances at Number Peaks."},
 scenes:[
 {title:"Three different jobs",bg:"paper",host:"quill",items:[jobs],beats:[
  {say:"You can't unbake a cake, but you can ice it. And that's where people get muddled, because there are three separate jobs here."},
  {say:"Pretraining is the baking. The huge pile of reading, thousands of chips, and months of work. It's done once.",mark:["r0@=Pretraining"],sfx:["tick@=Pretraining"]},
  {say:"Tuning is the icing. You take the finished weights, and train them a bit more on something special. That takes hours, or days.",mark:["r1@=Tuning"],sfx:["tick@=Tuning"]},
  {say:"And running it is eating the cake. You ask, it answers. The proper word for that is inference, and it happens billions of times a day.",mark:["r2@=running"],sfx:["tick@=running"]}]},
 {title:"Tuning on the cheap",bg:"paper",host:"quill",items:[frozen],beats:[
  {say:"Here's a clever way to do the tuning. Leave all of the finished weights exactly as they are. Don't touch them."},
  {say:"Then add a small set of new numbers beside them, and train only those. On one giant model, that meant ten thousand times fewer numbers to train.",mark:["a@=small set"],sfx:["pop@=small set"],act:["hop@=ten thousand"]},
  {say:"So a hospital or a school can teach a big model its own way of doing things, without a building full of chips."}]},
 {title:"It stopped reading",bg:"paper",host:"quill",items:[cut,School.K.pip(860,170,.5)],beats:[
  {say:"Now for something that surprises people. When it's running, it isn't learning. The weights are fixed. You could talk to it all day, and not one of them would change.",hide:["pip@0"]},
  {say:"Its reading stopped on some date, months ago or more. That's its knowledge cut-off.",mark:["c@=cut-off"],show:["pip@=cut-off"],sfx:["thud@=cut-off"]},
  {say:"So if you ask about this morning, it can't know, unless something looks it up. The worry is that it might guess, and not tell you.",mark:["n@=this morning"],act:["shake@=can't know"]}]},
 {title:"Same question, new answer",bg:"paper",host:"quill",items:[twice],beats:[
  {say:"But if nothing changes inside, why does it give a different answer each time? Name my new boat. Salty Biscuit.",mark:["r0@=Salty"]},
  {say:"Ask again. The Wobbler. And again. Seas the Day.",mark:["r1@=The Wobbler","r2@=Seas"],sfx:["pop@=The Wobbler","pop@=Seas"]},
  {say:"It's because of the last step. The model gives you the scores. Then something has to pick, and it rolls a dice. And you can choose how lucky it's allowed to get."}]},
 {title:"The temperature dial",bg:"paper",host:"quill",items:[dial],beats:[
  {say:"Here's our crab machine again, with a dial. It's called temperature. Turn it right down, and the most likely word nearly always wins.",mark:["t0@=right down"],dur:9},
  {say:"Safe, but a bit dull. Now turn it up to the middle. The other words get a fair chance.",mark:["t1@=middle"],sfx:["tick@=middle"],dur:8},
  {say:"What happens if we turn it all the way up?"},
  {call:true,x:1050,y:240},
  {say:"Let's see.",mark:["t2@0"],sfx:["whoosh@0"],dur:6.5},
  {say:"It's gone to pieces! Every word's got nearly the same chance now. Low for sums, a bit higher for stories, and never all the way.",act:["spin@=pieces"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),chat],beats:[
  {say:"So its weights are frozen, and it isn't learning from you. But look at this chat.",show:["boss@0"],mark:["c@=look at this"],dur:6},
  {say:"It got the name right! So here's the boss question. If it isn't learning while you chat, how did it remember?",sfx:["ding@=boss question"]},
  {call:true,x:1150,y:120}]}]});
globalThis.__gen=()=>TV.map((x,i)=>gen(x,SEED[i]).join(" ")).concat(range(30,k=>k+": "+gen(1,k).join(" ")+" | "+gen(5,k).join(" ")+" | "+gen(.2,k).join(" ")));
}
