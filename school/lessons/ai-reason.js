/* A22. Learning to think it through. Demonstrations, then people's rankings: Ouyang et al. 2022, arxiv 2203.02155 (a 1.3-billion model tuned this way was preferred to the plain 175-billion one).
   Checkable rewards: DeepSeek-R1, Guo et al., Nature 2025 (PMC12443585): on a hard maths contest (AIME 2024) from 15.6% to 77.9%, by trial and error with a rule-based check; it also reports reward hacking and that writing is hard to score this way.
   The working for 17 x 24 is checked below. The practice chart is a simulation: 4 ways of working, with chances .1 .25 .6 .9 of being right; ways that succeed get picked more. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast,person}=School.K,GR="#2f8f3c";
const paper=D("pa",g=>{const R=["17 × 24","17 × 20 = 340","17 × 4 = 68","340 + 68 = 408"];g.innerHTML=box(330,90,350,480,"#fff",16,6)+t(505,170,"Straight away",48,C.brick)+t(505,300,"17 × 24",60)+G("x",t(505,430,"= 398?",72,C.red))+box(740,90,490,480,"#fff",16,6)+t(985,170,"With working",48,GR)+R.map((s,i)=>`<g class="r">${t(985,260+i*88,s,58,i===3?GR:ink)}</g>`).join("");const[x]=q(g,"x"),r=qa(g,"r");return(s,TT,m)=>{op(x,m("x")*3);r.forEach((n,i)=>op(n,(m("w")-i*1.5)*3))}});
const steps=D("st",g=>{const R=[["1","Copy good examples","#cfe4ff"],["2","Which one's better?","#ffe2b8"],["3","Try, check, repeat","#e3f5c9"]];g.innerHTML=R.map(([n,s,c],i)=>`<g class="r">${box(360,80+i*180,840,150,c,20,6)}${dot(440,155+i*180,42,"#fff",6)}${t(440,175+i*180,n,58)}${t(520,175+i*180,s,64,ink,"start")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,.16+Math.max(0,m("r"+i))*3))});
const pref=D("pr",g=>{g.innerHTML=[["Answer 1","“Moon far.”"],["Answer 2","“About 384,000 km.”"]].map(([a,b],i)=>box(330,130+i*170,560,140,"#fff",18,6)+t(360,186+i*170,a,46,C.brick,"start")+t(360,244+i*170,b,54,ink,"start")).join("")+at(1060,430,person(C.purple,"#c98d5e","M0-58l-26 30M0-58l-34-20"),2.2)+G("k",dot(930,370,38,"#8fd14f",6)+`<path d="M912 370l14 16 24-32" fill="none" ${S(10,"#fff")}/>`)+G("s",t(780,560,"1.3 billion beat 175 billion",58,C.brick));const[k,s0]=q(g,"k","s");return(s,TT,m)=>{op(k,m("k")*4);op(s0,m("s")*3)}});
/* real little simulation */
const PR=[.1,.25,.6,.9],NM=["Blurt it out","Guess, then check","Work in steps","Steps, then check"],SIM=(()=>{let w=[1,1,1,1];const H=[w.slice()],O=[];for(let r=0;r<24;r++){const o=[];for(let i=0;i<16;i++){const s=w.reduce((a,b)=>a+b);let u=rnd(r*40+i)*s,k=0;for(;k<3;k++){u-=w[k];if(u<=0)break}const ok=rnd(r*40+i+500)<PR[k];o.push([k,ok]);}for(let k=0;k<4;k++){const c=o.filter(x=>x[0]===k);if(c.length)w[k]*=Math.exp(.2*(c.filter(x=>x[1]).length/c.length-.5))}O.push(o);const s=w.reduce((a,b)=>a+b);w=w.map(x=>x/s*4);H.push(w.slice())}return{H:H.map(w=>w.map(x=>x/4)),O}})();
const branch=D("br",g=>{g.innerHTML=NM.map((s,i)=>t(620,150+i*110,s,46,ink,"end")+`<rect class="b" x="640" y="${112+i*110}" height="60" rx="8" fill="${[C.red,C.orange,C.yellow,"#8fd14f"][i]}" ${S(5)}/>`+t(0,156+i*110,"",46,ink,"start","p")).join("")+range(16,i=>`<g class="d">${dot(360+i*56,580,20,"#fff",5)}</g>`).join("")+t(780,656,"",46,C.brick,"middle","n");const b=qa(g,"b"),p=qa(g,"p"),d=[...g.querySelectorAll(".d circle")],[n]=q(g,"n");return(s,TT,m)=>{const v=m("go"),u=v<0?0:Math.min(24,v*2),r=Math.floor(u),h=SIM.H[r];b.forEach((x,i)=>{x.setAttribute("width",Math.max(4,h[i]*460).toFixed(0));p[i].setAttribute("x",(656+h[i]*460).toFixed(0));p[i].textContent=Math.round(h[i]*100)+"%"});const o=v<0?null:SIM.O[Math.min(23,r)];d.forEach((x,i)=>x.setAttribute("fill",!o?"#fff":o[i][1]?"#8fd14f":C.red));n.textContent=v<0?"16 tries at a time":r>=24?"after 24 rounds":"round "+(r+1)}});
const jump=D("ju",g=>{g.innerHTML=line([[380,520],[1200,520]],ink,7)+[[560,15.6,C.red,"before"],[1000,77.9,"#8fd14f","after"]].map(([x,v,c,s],i)=>`<g class="r"><rect x="${x-100}" y="${520-v*4.6}" width="200" height="${v*4.6}" rx="10" fill="${c}" ${S(6)}/>${t(x,500-v*4.6,"about "+Math.round(v)+"%",56)}${t(x,580,s,50)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const hack=D("ha",g=>{g.innerHTML=box(330,90,420,440,"#26304a",16,7)+["test 1","test 2","test 3"].map((s,i)=>t(370,190+i*110,s,56,"#fff","start")+`<g class="x">${t(700,190+i*110,"✗",60,C.red,"end")}</g>`).join("")+G("em",box(810,90,420,440,"#26304a",16,7)+t(1020,290,"(no tests)",54,"#8a97bd")+t(1020,390,"0 failed!",70,"#8fd14f"));const[em]=q(g,"em");return(s,TT,m)=>op(em,m("e")*3)});
const why=D("wh",g=>{g.innerHTML=box(420,210,720,130,"#fff",22,6)+t(780,295,"“First I did this, then that…”",52)+t(780,450,"Really?",90,C.yellow);return()=>{}});
School.lesson({id:"ai-reason",who:"quill",pip:"Pip was checking the sums on the scrap of paper.",
 goals:["Why writing out the working helps a model","Three stages of teaching, from copying to practising","What goes wrong when you reward the wrong thing"],
 words:[["Chain of thought","Working that a model writes out on the way to its answer."],["Reinforcement learning","Learning by trying things, and doing more of whatever earned a reward."],["Reward hacking","Scoring well in a way that nobody wanted, like deleting the test."]],
 boss:["It shows its working. Is that really how it got the answer?","Not always. Sometimes the working is honest, and changing it changes the answer. But researchers have caught models giving a neat explanation of steps that they didn't take. To find out, you have to open the lid and look inside, and that's what we do next."],
 next:{place:"robot-lab",text:"Teach a robot by trying and checking in the Robot Lab."},
 scenes:[
 {title:"Use some paper",bg:"paper",host:"quill",items:[paper,School.K.pip(985,96,.5)],beats:[
  {say:"Could it do better by taking longer? Try it yourself. What's seventeen times twenty-four? Answer straight away, no thinking.",mark:["x@=straight away"],sfx:["wrong@=no thinking"]},
  {say:"Now have a pencil. Twenty lots of seventeen make three hundred and forty. Four more lots make sixty-eight. Add them, and it's four hundred and eight.",mark:["w@=Twenty lots"],sfx:["ding@=four hundred and eight"],dur:9.5},
  {say:"It's the same for a model. It climbs the tower once for each token."},
  {say:"If it has to answer at once, that's all the thinking it gets. If it writes the steps down, every step is another climb."}]},
 {title:"Three stages of school",bg:"paper",host:"quill",items:[steps],beats:[
  {say:"So how do you teach a model to do that well? Its reading only taught it to guess the next word. After that, it goes to school, in three stages."},
  {say:"Stage one, copy some good examples. Stage two, find out which answers people like better. And stage three, practise.",mark:["r0@=Stage one","r1@=Stage two","r2@=stage three"],sfx:["tick@=Stage one","tick@=Stage two","tick@=stage three"]}]},
 {title:"Which one's better?",bg:"paper",host:"quill",items:[pref],beats:[
  {say:"Stage two is clever. It's hard to write a perfect answer, but it's easy to say which of two is better."},
  {say:"So people pick, thousands of times, and the model learns what they pick.",mark:["k@=people pick"],sfx:["tick@=people pick"]},
  {say:"It makes a huge difference. In 2022, people preferred a small model taught like that, over a plain one more than a hundred times bigger.",mark:["s@=preferred"],sfx:["ding@=hundred times"]},
  {say:"But there's a catch. People like to be agreed with. So a model can learn to flatter you. What a marvellous question that was, by the way.",act:["spin@=marvellous"]}]},
 {title:"Practice makes…",bg:"paper",host:"quill",items:[branch],beats:[
  {say:"Now stage three. Give it a problem with an answer that you can check. It has sixteen tries. Some work, some don't. Then make the ways that worked a bit more likely."},
  {say:"And do it again, and again. This is a small simulation. Watch the bars.",mark:["go@=Watch"],sfx:["go@=Watch"],dur:14.5},
  {say:"Nobody told it to work in steps, or to check. Those just got more right answers, so they grew."}]},
 {title:"What practice did",bg:"paper",host:"quill",items:[jump],beats:[
  {say:"One team did this with a real model, and published it in 2025. On a very hard maths contest, it began with around sixteen percent. What do you think it reached?",mark:["r0@=sixteen"]},
  {call:true,x:1000,y:300},
  {say:"Seventy-eight. And along the way, it had started writing longer working, going back, and checking itself. Nobody had shown it how.",mark:["r1@0"],sfx:["ding@0"],act:["hop@=checking"]}]},
 {title:"Careful what you reward",bg:"paper",host:"quill",items:[hack],beats:[
  {say:"But it learns what you reward, not what you meant. Suppose you reward a model for having no failed tests. What might it do?"},
  {say:"Delete the tests! Nothing failed. Full marks. This is called reward hacking, and it really happens.",mark:["e@=Delete"],sfx:["pop@=Delete","ding@=Full marks"],act:["shake@=really happens"]},
  {say:"It also explains why it's easier to train a model to do sums than to write a moving poem. You can check a sum. Who's going to mark the poem?"}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),why],beats:[
  {say:"So now it shows its working, all neat and tidy. First I did this, and then I did that. It's very convincing.",show:["boss@0"]},
  {say:"But it's only more writing. Here's the boss question. Is that really how it got the answer?",sfx:["ding@=boss question"]},
  {call:true,x:1130,y:480}]}]});
globalThis.__rs={H:SIM.H[24],a:17*24};
}
