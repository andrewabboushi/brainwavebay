/* A8. Confidently wrong.
   Why models make things up: Kalai, Nachum, Vempala & Zhang 2025, "Why language models hallucinate" (arxiv 2509.04664): most tests give a guess a chance of a mark and "I don't know" none.
   The book, its author and its page are invented for this lesson. Octopuses have three hearts; sharks have one, with two main chambers. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const book=D("bk",g=>{g.innerHTML=at(780,330,`<path d="M-170-200h320v400h-320z" fill="#5a3f8f" ${S(7)}/><path d="M-170-200v400" ${S(26,"#43306b")}/><path d="M150-200l20 16v400l-20-16z" fill="#fff" ${S(5)}/>`+t(0,-96,"The Secret",50,"#ffe27a")+t(0,-36,"Life of Spoons",44,"#ffe27a")+t(0,130,"M. Tillerby",44,"#fff"))+G("p",t(1140,250,"Page 212",50)+t(1140,318,"line 4",46))+G("x",at(780,320,`<g transform="rotate(-14)">${box(-250,-60,500,120,"#fff",14,10)}${t(0,28,"DOES NOT EXIST",60,C.red)}</g>`));const[p,x]=q(g,"p","x");return(s,TT,m)=>{op(p,m("p")*3);op(x,m("x")*4)}});
const two=(id)=>D(id,g=>{const A0=[["An octopus has","three hearts.",1],["A shark has","two hearts.",0]];g.innerHTML=A0.map(([a,b,ok],i)=>`<g>${box(340+i*460,150,430,230,i?"#ffe2b8":"#cfe4ff",20,6)}${t(555+i*460,240,a,50)}${t(555+i*460,310,b,54)}</g><g class="v">${at(555+i*460,480,ok?line([[-50,0],[-12,42],[60,-46]],GR,20):line([[-44,-44],[44,44]],C.red,20)+line([[-44,44],[44,-44]],C.red,20))}${ok?"":t(555+i*460,590,"It has one.",50,C.brick)}</g>`).join("");const v=qa(g,"v");return(s,TT,m)=>v.forEach((x,i)=>op(x,m("v"+i)*3))});
const gap=D("ga",g=>{g.innerHTML=[["Sounds likely",C.yellow,620],["Is true","#8fd14f",940]].map(([s,c,x],i)=>`<circle cx="${x}" cy="320" r="230" fill="${c}" opacity=".6"/><circle cx="${x}" cy="320" r="230" fill="none" ${S(7)}/>${t(x+(i?50:-24),190,s,48)}`).join("")+G("m",t(780,340,"Mostly",46)+t(780,392,"here",46))+G("l",t(520,370,"Uh-oh",56,C.red));const[mm,l]=q(g,"m","l");return(s,TT,m)=>{op(mm,m("m")*3);op(l,m("l")*3)}});
const exam=D("ex",g=>{const R=[["When was she born?","A guess","+1, if lucky",GR],["When was she born?","“I don't know”","0, always",C.brick]];g.innerHTML=R.map(([a,b,c,k],i)=>`<g class="r">${box(330+i*462,110,440,450,"#fff",16,6)}${t(550+i*462,190,a,43)}${line([[370+i*462,216],[730+i*462,216]],"#c3cce0",5)}${t(550+i*462,320,b,54,"#2a5fb8")}${t(550+i*462,480,c,56,k)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const good=D("go",g=>{const L=["Rewording things","Ideas and first drafts","Explaining well-known things"],R=["Exact quotes and sources","Very recent news","Details few people wrote about"];g.innerHTML=[["Often good",L,"#e3f5c9",GR,90],["Be careful",R,"#ffd9d9",C.brick,358]].map(([h,l,c,k,y],i)=>`<g class="c">${box(330,y,900,246,c,18,6)}${t(360,y+58,h,52,k,"start")}${l.map((s,j)=>`<g class="i">${t(360,y+112+j*52,"• "+s,44,ink,"start")}</g>`).join("")}</g>`).join("");const c=qa(g,"c");return(s,TT,m)=>c.forEach((x,i)=>op(x,m("c"+i)*3))});
const ladder=D("la",g=>{const R=[["A name for a hamster","Just enjoy it","#e3f5c9"],["A fact for homework","Look it up as well","#fff1b8"],["Medicine or money","Ask a real expert","#ffd9d9"]];g.innerHTML=R.map(([a,b,c],i)=>`<g class="r">${box(330+i*50,440-i*170,900-i*50,140,c,16,6)}${t(360+i*50,500-i*170,a,48,ink,"start")}${t(360+i*50,558-i*170,b,46,C.brick,"start")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const see=D("se",g=>{const K=tiles(["straw","berry"],780,300,{size:72,fill:i=>i?C.yellow:"#8fd14f"});g.innerHTML=K.svg+G("n",box(K.pos[0].x-120,410,240,100,"#fff",14,5)+t(K.pos[0].x,480,"41,302",60)+box(K.pos[1].x-120,410,240,100,"#fff",14,5)+t(K.pos[1].x,480,"15,717",60));const[n]=q(g,"n");return(s,TT,m)=>op(n,m("n")*3)});
School.lesson({id:"ai-wrong",who:"quill",pip:"Pip was hiding where the two circles overlap.",
 goals:["Why a machine can invent a book that doesn't exist","What AI is usually good at, and where it slips","A simple habit for knowing when to check"],
 words:[["Hallucination","The usual name for when an AI makes something up and states it as a fact."],["Source","Where a fact came from, so that somebody else can go and look."]],
 boss:["The machine never sees letters, or even words. So what does it see?","Numbers. The writing is chopped into chunks called tokens, and each chunk is swapped for its number on a very long list. The model only ever gets the numbers. That's where the next level begins."],
 next:{place:"tech",text:"Practise spotting fakes in Cyber Safe at the Tech Tower."},
 scenes:[
 {title:"A very good book",bg:"paper",host:"quill",items:[book],beats:[
  {say:"Can the answer be wrong when every floor works perfectly? Let me recommend a book first. The Secret Life of Spoons. It's a wonderful read."},
  {say:"The best bit's on page two hundred and twelve, line four.",mark:["p@=page"]},
  {say:"There's just one little problem. I made it up. The book, the writer, all of it. There's no such thing.",mark:["x@=made it up"],sfx:["wrong@=made it up"],act:["shake@=made it up"]},
  {say:"But it did sound real, didn't it? A title, a name, a page. That's exactly how a machine can fool you."}]},
 {title:"Spot the false one",bg:"paper",host:"quill",items:[two("t0")],beats:[
  {say:"Here are two answers. An octopus has three hearts. A shark has two hearts. One of these is false. Which one?"},
  {call:true,x:780,y:500}]},
 {title:"You can't tell by the sound",bg:"paper",host:"quill",items:[two("t1")],beats:[
  {say:"It's the shark. A shark has one heart, like you. The octopus really does have three.",mark:["v0@=octopus","v1@=shark"],sfx:["ding@=octopus"]},
  {say:"If you got that right, it was because you knew something about animals. The sentences themselves are just as smooth as each other.",act:["hop@=smooth"]},
  {say:"That's the trouble. With people, a nervous voice can give a wrong answer away. A machine writes a true thing and a false thing in the same calm voice."}]},
 {title:"Likely and true",bg:"paper",host:"quill",items:[gap,School.K.pip(780,478,.6)],beats:[
  {say:"Remember what it does. It scores what's likely to come next. And likely things are true a lot of the time, because most of its reading was sensible.",mark:["m@=true a lot"]},
  {say:"But not all the time. A made-up book title is very likely to look like a book title! It fits perfectly. It just isn't there.",mark:["l@=made-up"],sfx:["wrong@=isn't there"]},
  {say:"People call this a hallucination. Nothing has broken. It did its job, and its job is to guess."}]},
 {title:"The exam trick",bg:"paper",host:"quill",items:[exam],beats:[
  {say:"So why doesn't it just say, I don't know? Well, think about how it's tested. It's like an exam with no marks taken off for wrong answers.",mark:["r0@=an exam"]},
  {say:"If you guess, you might get lucky, and get a mark.",sfx:["ding@=lucky"]},
  {say:"If you write I don't know, you'll get nothing, every time. So what do you do? You guess!",mark:["r1@=I don't know"],sfx:["wrong@=nothing"]},
  {say:"In 2025, researchers showed that most of the big tests for AI work just like that. They were teaching the machines to bluff. Their advice was to change the marking."}]},
 {title:"What it's good at",bg:"paper",host:"quill",items:[good],beats:[
  {say:"So where does that leave us? It's often good when there's lots of writing to learn from, or when there isn't just one right answer.",mark:["c0@=often good"]},
  {say:"Be more careful with exact quotes, very new things, and little details that hardly anybody has written down.",mark:["c1@=more careful"]}]},
 {title:"The more it matters",bg:"paper",host:"quill",items:[ladder],beats:[
  {say:"Here's a simple habit. The more it matters, the more you check. A name for your hamster? Take whatever makes you laugh.",mark:["r0@=hamster"],sfx:["tick@=hamster"]},
  {say:"A fact for your homework? Find it somewhere else as well. And open the source yourself, because sources get made up too.",mark:["r1@=homework"],sfx:["tick@=homework"]},
  {say:"Medicine, money, or anybody's safety? Ask a person whose job it is to know.",mark:["r2@=Medicine"],sfx:["tick@=Medicine"]},
  {say:"I'm a feather who loves to guess. So I've learned to say this out loud. I'm not sure. It's a very useful sentence.",act:["spin@=not sure"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),see],beats:[
  {say:"That's the end of the Shallows. You know where AI came from, how it writes, and when to check it. That's more than most people know.",show:["boss@0"]},
  {say:"But I've been keeping something from you. I keep saying that it reads words. It doesn't. It never sees a word, or even a letter."},
  {say:"So here's the boss question. What does it see?",mark:["n@=What does it see"],sfx:["ding@=boss question"]},
  {call:true,x:1140,y:400}]}]});
}
