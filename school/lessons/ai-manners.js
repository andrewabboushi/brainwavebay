/* A6. Manners for a word machine. The replies are written by us to show the idea, and the lesson says so.
   Stages: Ouyang et al. 2022 (arxiv 2203.02155): examples written by people, then learning from people's rankings. A 1.3 billion number model trained this way was preferred to a 175 billion one that wasn't.
   14.8 trillion tokens is far more than a lifetime of reading: DeepSeek-V3 report, 2024 (arxiv 2412.19437). At 250 words a minute, non-stop, 10 trillion words takes about 76,000 years. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast,person}=School.K,GR="#2f8f3c";
const machine=(c="#c3cce0")=>`<path d="M-150-70h300l30 200h-360z" fill="${c}" ${S(6)}/><rect x="-110" y="-150" width="220" height="86" rx="10" fill="#7d8bb3" ${S(6)}/><path d="M-90-150v-60h180v60" fill="#fff" ${S(5)}/>${range(3,r=>range(7,i=>dot(-108+i*36,-34+r*46,13,"#fff",4)).join("")).join("")}`;
const stage=(id,ls,c,lab,col)=>D(id,g=>{g.innerHTML=at(520,360,machine(c),.9)+t(520,560,lab,48,col)+box(730,90,500,90,"#cfe4ff",20,6)+t(980,150,"How do I boil an egg?",46)+G("a",box(715,210,530,60+ls.length*66,"#fff",20,6)+ls.map((s,i)=>`<g class="l">${t(738,282+i*66,s,44,ink,"start")}</g>`).join(""));const[a]=q(g,"a"),l=qa(g,"l");return(s,TT,m)=>{op(a,m("a")*3);l.forEach((x,i)=>op(x,m("a")<0?0:(m("a")-.4-i*.7)*3))}});
const books=D("bo",g=>{const cs=[C.red,C.blue,C.yellow,C.green,C.purple,C.orange,C.pink];g.innerHTML=range(9,r=>range(22-r*2,i=>{const h=44,x=400+r*36+i*36;return`<rect class="b" x="${x}" y="${520-r*h}" width="32" height="${h-4}" rx="4" fill="${cs[(i*3+r*5)%7]}" ${S(3)}/>`}).join("")).join("")+G("n",box(410,70,760,110,"#fff",18,6)+t(790,146,"About 76,000 years of reading",52,C.brick));const b=qa(g,"b"),[n]=q(g,"n");return(s,TT,m)=>{b.forEach((x,i)=>op(x,(s*36-i)));op(n,m("n")*3)}});
const cards=D("cd",g=>{const Q=[["Why is grass green?","It's full of a green…"],["Fix my spelling, please","Here it is, corrected…"],["Explain gravity simply","Everything pulls on…"]];g.innerHTML=Q.map(([a,b],i)=>`<g class="c">${box(400,84+i*172,790,150,"#fff",16,6)}<rect x="400" y="${84+i*172}" width="790" height="70" rx="16" fill="#cfe4ff" ${S(6)}/>${t(424,134+i*172,a,46,ink,"start")}${t(424,208+i*172,b,46,GR,"start")}</g>`).join("");const c=qa(g,"c");return(s,TT,m)=>c.forEach((x,i)=>op(x,(m("c")-i*.8)*3))});
const vote=D("vo",g=>{g.innerHTML=t(780,96,"Which answer is better?",54)+[["Boil it. Ten minutes.","That's it."],["6 for soft, 10 for hard.","Mind the steam!"]].map((l,i)=>`<g class="o">${box(330+i*462,140,440,190,"#fff",18,6)}<rect class="h" x="${330+i*462}" y="140" width="440" height="190" rx="18" fill="none" ${S(12,GR)}/>${t(550+i*462,214,l[0],43)}${t(550+i*462,282,l[1],43)}</g>`).join("")+range(9,i=>`<g class="p">${person([C.purple,C.red,C.blue,C.green,C.orange][i%5],["#ffd9b0","#c98a5b","#ffe4c4"][i%3])}</g>`).join("");const p=qa(g,"p"),h=qa(g,"h"),V=[1,1,0,1,1,1,0,1,1];return(s,TT,m)=>{const v=m("v");p.forEach((x,i)=>{const side=V[i],k=V.slice(0,i).filter(z=>z===side).length,X=side?800+k*66:440+k*90,u=v<0?0:e(v-i*.12,1);tr(x,mix(480+i*80,X,u),590-Math.abs(Math.sin(u*Math.PI*3))*16,0,1)});op(h[1],(v-2)*3);op(h[0],0)}});
const dial=D("di",g=>{g.innerHTML=[["What people like",C.yellow,"#fff3c9",540],["What's true","#8fd14f","#e3f5c9",1010]].map(([s,c,b,x],i)=>`<g class="d">${box(x-215,150,430,360,b,20,6)}${t(x,220,s,48)}${i?at(x,390,line([[-60,0],[-15,50],[70,-60]],GR,20)):at(x,370,`<path d="M0 66Q-110-14-54-66-14-90 0-40 14-90 54-66 110-14 0 66z" fill="${C.red}" ${S(6)}/>`)}</g>`).join("")+t(775,600,"Close, but not the same",56,C.brick);return()=>{}});
const press=D("pr",g=>{g.innerHTML=at(780,390,School.K.laptop("#dff4ff"),1.6)+t(780,220,"Why is the",48)+t(780,280,"sky blue?",48)+at(960,330,box(-70,-32,140,64,C.red,16,5)+t(0,16,"Send",44,"#fff"));return()=>{}});
School.lesson({id:"ai-manners",who:"quill",pip:"Pip was reading along on top of the pile of books.",
 goals:["The three stages of a language machine's schooling","Why a machine fresh from reading isn't helpful yet","What it means to learn from people's opinions"],
 words:[["Pretraining","The first stage: guessing the next word through a huge amount of writing."],["Fine-tuning","Teaching a machine that's already trained a bit more, with chosen examples."],["Human feedback","People compare answers and say which is better, and the machine is nudged towards that kind of answer."]],
 boss:["When you press Send, where does your question actually go?","It goes from the app on your screen, over the internet, to a building full of computers. There, software adds some instructions, feeds your words to the model, and runs it on special chips that use electricity. Then the answer comes all the way back, a piece at a time. The next lesson rides along."],
 next:{place:"robot-lab",text:"Teach a robot some rules of its own."},
 scenes:[
 {title:"Not helpful yet",bg:"paper",host:"quill",items:[stage("s1",["How do I fry an egg?","How do I poach an egg?","How long do eggs keep?"],"#c3cce0","After reading",C.brick)],beats:[
  {say:"To turn a word guesser into a helper, you send it to school. Three stages. Let's follow one machine through all of them, with the same question each time."},
  {say:"How do I boil an egg? Straight after its reading, it just carries on with a list of questions about eggs.",mark:["a@=carries on"],sfx:["wrong@=carries on"]},
  {say:"We wrote these answers ourselves, to show you the idea. But real ones do this too. It's guessing what comes next, and that's all."}]},
 {title:"Stage one: read",bg:"paper",host:"quill",items:[books,School.K.pip(1034,322,.5)],beats:[
  {say:"Stage one is the reading. Web pages, books, computer code. It hides the next word, guesses it, and gets nudged when it's wrong. Trillions of times."},
  {say:"How much is that? Suppose you read ten trillion words, without ever stopping to sleep. It'd take you about seventy-six thousand years.",mark:["n@=seventy-six"],sfx:["ding@=seventy-six"],act:["shake@=sleep"]},
  {say:"This is the longest and most expensive stage. Nearly everything the machine picks up about the world, it picks up here."}]},
 {title:"Stage two: good examples",bg:"paper",host:"quill",items:[cards],beats:[
  {say:"Stage two. People write out thousands of questions, each with a really good answer. And the machine trains on those.",mark:["c@=questions"],sfx:["pop@=questions"]},
  {say:"It isn't learning many new facts. It's learning what a helpful reply looks like. Somebody asks, and you answer.",act:["hop@=helpful"]}]},
 {title:"Better already",bg:"paper",host:"quill",items:[stage("s2",["Put it in boiling","water for ten minutes."],"#cfe4ff","After examples","#2a7fb8")],beats:[
  {say:"So now ask it again. How do I boil an egg?"},
  {say:"Put it in boiling water for ten minutes. There we are! That's an answer. A bit short, perhaps. What if you like yours soft?",mark:["a@=Put it"],sfx:["ding@=There"]}]},
 {title:"Stage three: which is better?",bg:"paper",host:"quill",items:[vote],beats:[
  {say:"Stage three. Ask the machine the same thing twice, and you'll get two different answers. Now let people choose. Which would you pick?"},
  {call:true,x:780,y:420},
  {say:"Most people like the one on the right. So the machine gets nudged to write more like that, and less like the other one.",mark:["v@=Most"],sfx:["ding@=nudged"]},
  {say:"Do that for a great many answers, and it learns what people prefer. In one well-known test, a small machine with this schooling beat one a hundred times bigger without it."}]},
 {title:"Liked isn't the same as true",bg:"paper",host:"quill",items:[dial],beats:[
  {say:"But there's a catch. It learned what people like. And people like answers that sound sure, and agree with them."},
  {say:"That's close to being right, but it isn't the same thing. Some machines learned to flatter people. That's a very clever question, by the way!",act:["spin@=clever"]},
  {say:"So these days there's usually more to stage three, with tests that can be checked. We'll open that up in The Deep."}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),press],beats:[
  {say:"Read, copy good examples, learn from feedback. And now our word guesser has manners.",show:["boss@0"]},
  {say:"So you type a question, and you press Send. Here's the boss question. Where does it actually go?",sfx:["tick@=press Send","ding@=boss question"]},
  {call:true,x:1155,y:230},
  {say:"Next time, we're getting in a lift, and we're going all the way down."}]}]});
}
