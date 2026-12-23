/* A4. What comes next? The word guesser is real: it counts which word follows which in the 62-word story below, and the sequel is drawn from those counts (seed 16). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const STORY="the crab sat on the boat . the boat sat on the sea . the crab saw a fish . the fish saw a boat . a big fish sat on the crab . the crab ran to the sea . the big boat ran to the crab . the fish ate a big lunch . the crab ate the lunch .",W=STORY.split(" "),F={};
W.forEach((w,i)=>{const n=W[i+1]||"the";(F[w]=F[w]||{})[n]=(F[w][n]||0)+1});
const top=w=>Object.entries(F[w]).sort((a,b)=>b[1]-a[1]),SEQ=(()=>{let w="the";const o=[w];for(let i=0;i<20;i++){const E=Object.entries(F[w]);let r=rnd(16*31+i)*E.reduce((a,b)=>a+b[1],0);for(const[k,v]of E){r-=v;if(r<=0){w=k;break}}o.push(w)}return o})();
/* a paragraph of words, wrapped */
const lay=(ws,x0,y0,w,size,gap=70)=>{let x=x0,y=y0;return ws.map(s=>{const L=(s==="."?.3:[...s].reduce((a,c)=>a+(/[iltfrj]/.test(c)?.36:/[mw]/.test(c)?.86:.57),0))*size;if(s!=="."&&x+L>x0+w){x=x0;y+=gap}if(s===".")x-=size*.26;const p={x,y,L};x+=L+size*.32;return p})};
const PB=D("pb",g=>{const K=tiles(["Peanut","butter","and"],700,170,{size:60}),R=[["jelly",62],["jam",20],["honey",9],["bananas",5],["bicycles",.1]];g.innerHTML=K.svg+R.map(([w,p],i)=>`<g class="r">${t(560,310+i*68,w,50,ink,"end")}<rect x="590" y="${276+i*68}" width="${Math.max(6,p*8)}" height="46" rx="8" fill="${i<4?C.yellow:C.red}" ${S(4)}/></g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((n,i)=>op(n,i<4?m("a")<0?0:(m("a")-i*.35)*3:m("z")*3))});
const loop=D("lo",g=>{const N=["Read it all","Score every word","Pick one","Add it on"],P0=[[780,130],[1060,330],[780,530],[500,330]];g.innerHTML=P0.map(([x,y],i)=>{const[X,Y]=P0[(i+1)%4],dx=X-x,dy=Y-y;return arrow(x+dx*.36,y+dy*.36,x+dx*.68,y+dy*.68,C.purple,11)}).join("")+P0.map(([x,y],i)=>`<g class="n">${box(x-195,y-46,390,92,["#cfe4ff","#ffe2b8","#ffd9d9","#e3f5c9"][i],20,6)}${t(x,y+16,N[i],46)}</g>`).join("")+`<g class="k">${dot(0,0,18,C.yellow,5)}</g>`;const n=qa(g,"n"),[k]=q(g,"k");return(s,TT,m)=>{n.forEach((x,i)=>op(x,.25+(m("n"+i)<0?0:m("n"+i)*3)));const v=m("go"),u=v<0?0:v*.9,i=Math.floor(u),p=e(u-i,.8),a=P0[i%4],b=P0[(i+1)%4];op(k,v*4);tr(k,mix(a[0],b[0],p),mix(a[1],b[1],p)-62,0,1)}});
const story=D("st",g=>{const L=lay(W,340,92,884,48,64);g.innerHTML=box(316,60,930,480,"#fff",16,6)+L.map((p,i)=>`<g class="w"><rect x="${(p.x-6).toFixed(0)}" y="${p.y-10}" width="${(p.L+12).toFixed(0)}" height="56" rx="8" fill="${C.yellow}" opacity="0" class="h"/>${t(p.x,p.y+32,W[i],48,ink,"start")}</g>`).join("")+t(780,596,"",54,C.brick,"middle","c");const h=qa(g,"h"),[c]=q(g,"c"),I=W.map((w,i)=>w==="the"?i:-1).filter(i=>i>=0);return(s,TT,m)=>{const v=m("go"),k=v<0?0:Math.min(I.length,Math.floor(v/.42));h.forEach((r,i)=>{const j=I.indexOf(i),n=I.indexOf(i-1);r.setAttribute("opacity",j>=0&&j<k?.45:n>=0&&n<k?1:0);r.setAttribute("fill",j>=0?"#cfe4ff":W[i]==="crab"?C.yellow:"#e3f5c9")});let cr=0;for(let j=0;j<k;j++)if(W[I[j]+1]==="crab")cr++;c.textContent=v<0?"":`“the” ${k} times, then “crab” ${cr} times`}});
const table=D("ta",g=>{const R=top("the");g.innerHTML=t(780,110,"After “the”",60)+R.map(([w,n],i)=>`<g class="r">${t(560,210+i*72,w,50,ink,"end")}<rect x="590" y="${174+i*72}" width="${n*84}" height="50" rx="8" fill="${i?"#8fd14f":C.yellow}" ${S(5)}/>${t(610+n*84,212+i*72,n+" of 14",44,ink,"start")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((n,i)=>op(n,(s-.3-i*.25)*3))});
const write=D("wr",g=>{const L=lay(SEQ,350,110,860,64,88);g.innerHTML=box(316,56,930,300,"#fff",16,6)+L.map((p,i)=>`<g class="w">${t(p.x,p.y+40,SEQ[i],64,ink,"start")}</g>`).join("")+`<g class="ch"></g>`;const w=qa(g,"w"),[ch]=q(g,"ch");let last=-2;return(s,TT,m)=>{const v=m("go"),k=v<0?1:Math.min(SEQ.length,1+Math.floor(v/.95));w.forEach((n,i)=>op(n,i<k?1:0));const i=Math.max(0,Math.min(SEQ.length-2,k-1));if(i===last)return;last=i;const E=top(SEQ[i]);ch.innerHTML=t(780,424,`After “${SEQ[i]}”`,46,C.brick)+E.slice(0,6).map(([x,n],j)=>{const X=780+(j-(Math.min(6,E.length)-1)/2)*150;return box(X-68,452,136,74,x===SEQ[i+1]&&v>=0?C.yellow:"#eef1f8",12,5)+t(X,504,x,46)+t(X,574,"× "+n,44,"#5b678a")}).join("")}});
const needs=D("ne",g=>{const R=[["She put on her coat and went…","out","grammar"],["The capital of France is…","Paris","facts"],["Two plus three is…","five","sums"],["He had lied to her, so now she was…","angry","people"]];g.innerHTML=R.map(([a,b,c],i)=>`<g class="r">${box(330,84+i*132,900,110,["#cfe4ff","#ffe2b8","#e3f5c9","#ffd9d9"][i],16,5)}${t(350,128+i*132,a,44,ink,"start")}${t(350,180+i*132,b,46,C.brick,"start")}${t(1210,180+i*132,"needs "+c,44,ink,"end")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((n,i)=>op(n,m("r"+i)*3))});
const far=D("fa",g=>{const K=tiles(["…","ran","to","the","?"],780,400,{size:60,fill:i=>i===4?C.yellow:i===3?"#fff":"#8f7cc4"});g.innerHTML=K.svg+t(780,250,"It can only see one word",54,"#fff")+at(K.pos[3].x,482,`<path d="M0 0L-26 40H26z" fill="${C.yellow}" ${S(5)}/>`);return()=>{}});
School.lesson({id:"ai-next",who:"quill",pip:"Pip was peeking over the top of the story.",
 goals:["The one trick behind every AI that writes","How to build a word guesser from a very short story","Why guessing well takes a lot more than it sounds"],
 words:[["Language model","A machine that scores what could come next in some writing."],["Probability","How likely something is, from nothing to a hundred percent."],["Large language model","A language model with billions of adjustable numbers, trained on a huge amount of writing. LLM for short."]],
 boss:["Our guesser only looks at the last word. How could a machine follow a whole story?","It has to look back at everything written so far, and work out which earlier words matter for the next one. That's called attention, and it's the subject of the next lesson."],
 next:{place:"math",text:"Spot what comes next on the Pattern Bridge."},
 scenes:[
 {title:"Finish this",bg:"paper",host:"quill",items:[PB],beats:[
  {say:"Peanut butter and… You guessed what comes next. And that's what the machine behind the door does. It guesses the next word."},
  {say:"It doesn't have just one guess, though. It gives every word it knows a score. Jelly's very likely. So is jam, depending on where you live.",mark:["a@=Jelly"],sfx:["tick@=Jelly"]},
  {say:"Peanut butter and bicycles? That gets a score too. It's just a very, very small one.",mark:["z@=bicycles"],sfx:["wrong@=bicycles"],act:["shake@=bicycles"]}]},
 {title:"Round and round",bg:"paper",host:"quill",items:[loop],beats:[
  {say:"So how do you get a whole page? You go round in a loop. Read everything so far. Score every word that could come next.",mark:["n0@=Read","n1@=Score"]},
  {say:"Pick one of the likely ones. Add it on the end. And go round again, with one more word on the page.",mark:["n2@=Pick","n3@=Add","go@=round again"],sfx:["tick@=Pick","tick@=Add"]},
  {say:"That's it. Every poem, every answer, every joke that kind of AI has ever written came out of that loop, one little piece at a time.",act:["hop@=That's it"]}]},
 {title:"Let's build one",bg:"paper",host:"quill",items:[story,School.K.pip(1130,30,.6)],beats:[
  {say:"Let's build a real one. Here's all it will ever read. It's a story about a crab, a boat and a fish. It won't win any prizes.",hide:["pip@=prizes"]},
  {say:"We'll make it count. Find every place where the story says the, and see which word comes straight after.",mark:["go@=Find"],sfx:["tick@=Find"],dur:7.5}]},
 {title:"What it learned",bg:"paper",host:"quill",items:[table],beats:[
  {say:"Out of fourteen times, the next word was crab six times. So after the word the, our machine thinks a crab is the best bet."},
  {say:"It does the same for every other word in the story. And that's all of its learning finished. It took no time at all."}]},
 {title:"A sequel",bg:"paper",host:"quill",items:[write],beats:[
  {say:"Now let it write. It picks by luck, but the likely words get more tickets in the draw. Off you go, little machine!",mark:["go@=Off you go"],sfx:["go@=Off you go"]},
  {say:"The crab ate the sea.",dur:4.5,act:["shake@=ate"]},
  {say:"Well! That was never in the story. It's made up something new.",dur:7,sfx:["ding@=new"]},
  {say:"It sounds a bit like the story, too. But it's nonsense. The poor thing has no idea what a sea is, or how much of it a crab could manage.",dur:9}]},
 {title:"Guessing is hard",bg:"paper",host:"quill",items:[needs],beats:[
  {say:"So is guessing the next word a silly little trick? Try these. She put on her coat and went… That one needs grammar.",mark:["r0@=She put"]},
  {say:"The capital of France is… Now you need facts. Two plus three is… Now you need to add up.",mark:["r1@=The capital","r2@=Two plus"],sfx:["pop@=The capital","pop@=Two plus"]},
  {say:"He had lied to her, so now she was… And now you need to know something about people.",mark:["r3@=He had"],sfx:["pop@=He had"]},
  {say:"That's the surprise. To get really good at guessing the next word, a machine has to pick up a bit of nearly everything.",act:["spin@=surprise"]},
  {say:"Whether that counts as understanding is something people still argue about. What we know for sure is how the guessing works."}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),far],beats:[
  {say:"Our small guesser went wrong because it only ever looks at one word. By the time it writes the end, it's forgotten who the story was about.",show:["boss@0"]},
  {say:"So here's the boss question. How could a machine follow a whole story, and still guess just one word at a time?",sfx:["ding@=boss question"]},
  {call:true,x:780,y:560},
  {say:"Here's a clue, from one of the smallest words there is. It."}]}]});
}
