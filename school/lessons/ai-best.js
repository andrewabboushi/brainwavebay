/* A16. Who's the best? The four racers and their scores are invented for this lesson, and it says so.
   Leaked tests: Zhang et al. 2024, "A careful examination of LLM performance on grade school arithmetic", arxiv 2405.00332: on a fresh set of similar questions some models did up to 8 points worse, and the leading ones barely changed.
   Tests that reward guessing: Kalai et al. 2025, arxiv 2509.04664.
   Luck: if two models both get each question right 75% of the time, on 20 questions their scores differ by 2 or more about 60% of the time (worked out below). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c",N=["Ada","Bo","Cal","Dot"],NC=[C.red,C.blue,C.yellow,"#8fd14f"];
const race=(id,R)=>D(id,g=>{g.innerHTML=t(780,84,"",54,C.brick,"middle","h")+N.map((n,i)=>t(400,196+i*116,n,54,ink,"end")+line([[430,216+i*116],[1050,216+i*116]],"#e2d3a4",5)+`<g class="r">${at(0,0,`<path d="M-44 14h88v-22q-40-34-88 0z" fill="${NC[i]}" ${S(5)}/>`+dot(-22,18,12,ink,0)+dot(22,18,12,ink,0))}</g>`+t(0,212+i*116,"",44,ink,"start","v")).join("")+line([[1050,130],[1050,600]],ink,6);const r=qa(g,"r"),v=qa(g,"v"),[h]=q(g,"h");return(s,TT,m)=>{let k=-1,u=0;R.forEach((_,i)=>{const x=m("g"+i);if(x>=0){k=i;u=x}});if(k<0){r.forEach((x,i)=>tr(x,480,186+i*116,0,1));h.textContent="On your marks…";return}const[ti,sc,lb]=R[k],top=Math.max(...sc);h.textContent=ti;sc.forEach((z,i)=>{const p=e(u,1.6)*z/top,X=480+p*526;tr(r[i],X,186+i*116,0,1);v[i].setAttribute("x",(X+62).toFixed(0));v[i].textContent=u>1.5?lb[i]:"";v[i].setAttribute("fill",z===top?GR:ink)})}});
const leak=D("lk",g=>{g.innerHTML=[["The famous test",88,540],["New, similar questions",80,1000]].map(([s,v,x],i)=>`<g class="b"><rect x="${x-100}" y="${510-v*3.9}" width="200" height="${v*3.9}" rx="10" fill="${i?C.orange:"#8fd14f"}" ${S(6)}/>${t(x,570,s,44)}${t(x,490-v*3.9,v+"%",64)}</g>`).join("")+line([[360,510],[1200,510]],ink,6)+t(780,646,"an example of an eight-point drop",44,"#5b678a");const b=qa(g,"b");return(s,TT,m)=>b.forEach((x,i)=>op(x,m("b"+i)*3))});
const luck=D("lu",g=>{const Q=20,mk=(sd,y,n,c)=>{const r=range(Q,i=>rnd(sd*50+i)<.75?1:0);return t(330,y+16,n,52,ink,"start")+r.map((v,i)=>`<g class="d">${dot(446+i*33,y,14,v?c:"#fff",4)}</g>`).join("")+`<g class="tot">${t(1160,y+18,r.reduce((a,b)=>a+b,0)+"/20",50,C.brick)}</g>`};g.innerHTML=t(780,96,"Twins: exactly the same model",54)+mk(2,220,"Tia",C.blue)+mk(7,330,"Tom",C.orange)+G("e",t(780,470,"The gap was only luck.",60,C.brick));const d=qa(g,"d"),to=qa(g,"tot"),[ee]=q(g,"e");return(s,TT,m)=>{d.forEach((x,i)=>op(x,m("d")<0?0:(m("d")-(i%Q)*.12)*5));to.forEach(x=>op(x,(m("d")-2.6)*3));op(ee,m("e")*3)}});
const own=D("ow",g=>{const R=["Pick real jobs that you do","Decide what a good answer is first","Hide which model wrote which","Use plenty, not three"];g.innerHTML=box(330,60,900,560,"#fff",18,7)+t(780,132,"Your own small test",58,C.brick)+R.map((s,i)=>`<g class="r">${dot(390,224+i*100,28,NC[i],5)}${t(390,241+i*100,i+1,46)}${t(440,241+i*100,s,46,ink,"start")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const att=D("at",g=>{g.innerHTML=t(780,300,"attention",120,"#fff")+t(780,440,"= ?",120,C.yellow);return()=>{}});
const R4=[["Quiz marks",[91,84,88,79],["91","84","88","79"]],["Cheapest to use",[1/9,1/2,1/6,1/1.2],["9p","2p","6p","1.2p"]],["Fastest answer",[1/8,1/5,1/1.5,1/3],["8 s","5 s","1.5 s","3 s"]],["Your own jobs",[13,17,11,12],["13/20","17/20","11/20","12/20"]]];
School.lesson({id:"ai-best",who:"quill",pip:"Pip was the judge at the finish line.",
 goals:["Why “the best AI” isn't one thing","How a test can be spoiled without anyone cheating","How to run a small, fair test of your own"],
 words:[["Benchmark","A set of questions that everybody's model is tested on, so that scores can be compared."],["Contamination","When the test questions, or their answers, were in the training pile."],["Blind test","A test where the judge doesn't know which answer came from which model."]],
 boss:["We've been saying “attention” since the Shallows. What sums is it actually doing?","Three simple ones. Multiply two lists of numbers together and add up, to see how well two words match. Turn those scores into shares that add up to one. Then use the shares to blend the words together. In the first lesson of The Deep, we do it with real numbers, by hand."],
 next:{place:"science",text:"Run a fair test of your own in the Science Dome."},
 scenes:[
 {title:"Four winners",bg:"paper",host:"quill",items:[race("r0",R4),School.K.pip(1050,116,.5)],beats:[
  {say:"How do you find out which one's best? You hold a race. Here are four models. I've made them up, so nobody gets upset. First, a quiz.",mark:["g0@=quiz"],sfx:["go@=quiz"],dur:9.5},
  {say:"Ada wins! So Ada's the best. Except that somebody has to pay. Which is the cheapest to use?",mark:["g1@=cheapest"],sfx:["go@=cheapest"],dur:7.5},
  {say:"Now it's Dot. And if you're in a hurry?",mark:["g2@=hurry"],sfx:["go@=hurry"],dur:5.5},
  {say:"Cal wins that one. One more race. The jobs that you actually need doing.",mark:["g3@=jobs"],sfx:["go@=jobs"],dur:6.5},
  {say:"And that one goes to Bo, who hadn't won anything. Four races, four winners. So when somebody says a model is the best, ask: best at what?",act:["hop@=best at what"],sfx:["ding@=best at what"]}]},
 {title:"It had seen the questions",bg:"paper",host:"quill",items:[leak],beats:[
  {say:"Those quizzes are called benchmarks, and they have a problem. The questions are on the internet. And what do models read? The internet."},
  {say:"Here's a model that does very well on a famous set of sums. In 2024, some researchers wrote a brand new set, just as hard.",mark:["b0@=very well"],sfx:["ding@=very well"]},
  {say:"Some models dropped by as much as eight points. It looks as if they'd remembered some answers, instead of learning how to do it.",mark:["b1@=eight points"],sfx:["wrong@=eight points"]},
  {say:"To be fair, the leading models hardly dropped at all. But you only find that out by asking new questions."}]},
 {title:"What the marks reward",bg:"paper",host:"quill",items:[A("mk",780,320,box(-420,-190,400,340,"#fff",16,6)+t(-220,-110,"Guess",56)+t(-220,40,"0 or 1",80,GR)+box(20,-190,400,340,"#fff",16,6)+t(220,-110,"“Not sure”",56)+t(220,40,"0",80,C.brick))],beats:[
  {say:"Here's another trap, and you've seen it before. If a wrong answer costs nothing, the marks go to the best bluffer.",act:["shake@=bluffer"]},
  {say:"So look at how a test is marked. If saying I'm not sure never earns anything, it's measuring confidence as well as cleverness."}]},
 {title:"Was it just luck?",bg:"paper",host:"quill",items:[luck],beats:[
  {say:"Now meet the twins. They're both exactly the same model. We'll give each of them the same twenty questions.",mark:["d@=twenty"],sfx:["tick@=twenty"],dur:8},
  {say:"Two different scores! So which twin is better?"},
  {call:true,x:780,y:540},
  {say:"Neither! There's always some luck in what they pick. With only twenty questions, twins will often be two or more marks apart.",mark:["e@=luck"],sfx:["ding@=luck"]},
  {say:"So if one model gets seventy-one percent, and another gets seventy, that may mean nothing at all."}]},
 {title:"Make your own test",bg:"paper",host:"quill",items:[own],beats:[
  {say:"The most useful test is your own, and you can do it on a piece of paper. Pick real jobs that you really do.",mark:["r0@=Pick"],sfx:["tick@=Pick"]},
  {say:"Decide what a good answer looks like before you see any. Then hide which model wrote which, so you can't have a favourite.",mark:["r1@=Decide","r2@=hide"],sfx:["tick@=Decide","tick@=hide"]},
  {say:"And use plenty of them. Three questions won't tell you much. You're a scientist now. This is just a fair test, with a feather in it.",mark:["r3@=plenty"],sfx:["tick@=plenty"],act:["spin@=feather"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),att],beats:[
  {say:"That's Open Water done. Tokens, weights, open, closed, context, harness. You can follow nearly any conversation about AI now.",show:["boss@0"]},
  {say:"But there's one word that I've been waving about since the Shallows, without ever saying what it does."},
  {say:"Here's the boss question. When a word pays attention, what sums is it actually doing?",sfx:["ding@=boss question"]},
  {call:true,x:1130,y:300},
  {say:"Take a deep breath. We're going down."}]}]});
}
