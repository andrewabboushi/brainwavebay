/* A21. Waiting for memory. Reading the prompt is limited by sums, writing by memory: Yuan et al. 2024, arxiv 2402.16363.
   The worked sum: 14 GB of weights over a 700 GB-per-second connection = 50 trips a second (example numbers, chosen to be easy).
   Notes kept per token (KV cache): Kwon et al. 2023, arxiv 2309.06180: about 800 KB a token for one 13-billion model, up to 1.6 GB; 20 to 38% of that memory was really in use before they borrowed "paging" from operating systems.
   Drafting: Leviathan et al. 2022, arxiv 2211.17192: 2 to 3 times faster with identical results. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast,person}=School.K,GR="#2f8f3c";
const chefs=c=>at(480,520,person("#fff"),2.5)+at(480,520,`<path d="M-50-292q-30-60 14-70 36-40 72 0 44 10 14 70z" fill="#fff" ${S(5)}/>`,1);
const pantry=(lbl)=>box(960,150,260,400,"#8a6a4a",10,7)+range(4,r=>range(4,i=>`<rect x="${980+i*56}" y="${170+r*92}" width="46" height="60" rx="8" fill="${[C.yellow,C.orange,"#8fd14f",C.blue][(i+r)%4]}" ${S(4)}/>`).join("")).join("")+box(940,300,34,120,ink,4,0)+t(1090,616,lbl,50,C.brick);
const slow=D("sl",g=>{g.innerHTML=chefs()+pantry("memory")+line([[330,526],[1240,526]],ink,8)+t(480,616,"the chip",50,C.brick)+`<g class="k">${box(-34,-34,68,68,C.yellow,14,5)}</g>`+t(700,130,"",54,ink,"middle","n");const[k,n]=q(g,"k","n");return(s,TT,m)=>{const v=m("go"),u=v<0?0:(v%2.6)/2.6,mv=cl(u/.85);tr(k,mix(950,600,mv),470,0,1);op(k,v<0?0:u<.86?1:0);n.textContent=v<0?"":u<.86?"waiting…":"chop!"}});
const two=D("tw",g=>{const W1=["What","is","a","crab","?"],W2=["A","crab","is","a","shellfish"];const a=tiles(W1,780,200,{size:58}),b=tiles(W2,780,440,{size:58,fill:"#e3f5c9"});g.innerHTML=t(780,110,"Reading: all at once",50,"#2a7fb8")+a.svg.replace(/class="tl"/g,'class="a"')+t(780,350,"Writing: one at a time",50,GR)+b.svg.replace(/class="tl"/g,'class="b"');const x=qa(g,"a"),y=qa(g,"b");return(s,TT,m)=>{x.forEach(n=>op(n,m("r")*4));y.forEach((n,i)=>op(n,(m("w")-i*.8)*5))}});
const trip=D("tr",g=>{const R=["14 GB to carry for one token","700 GB each second","= 50 tokens a second, at best"];g.innerHTML=R.map((s,i)=>`<g class="r">${t(780,200+i*140,s,[60,60,68][i],i===2?C.brick:ink)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const share=D("sh",g=>{g.innerHTML=box(330,240,170,190,"#8a6a4a",10,6)+t(415,350,"weights",42,"#fff")+range(8,i=>`<g class="p">${at(800+(i%4)*120,330+(i/4|0)*210,person([C.red,C.blue,C.yellow,"#8fd14f",C.orange,C.purple,C.pink,C.green][i],["#ffd9b0","#c98d5e","#8a5a3a"][i%3]),1.4)}</g>`).join("")+`<g class="k">${box(-34,-34,68,68,C.yellow,14,5)}</g>`+t(780,630,"one trip, everybody's next word",50,C.brick);const p=qa(g,"p"),[k]=q(g,"k");return(s,TT,m)=>{p.forEach((x,i)=>op(x,i?(m("all")-i*.1)*4:1));const u=(TT%1.8)/1.8;tr(k,mix(520,690,cl(u*1.4)),335,0,1)}});
const notes=D("no",g=>{const W=["The","crab","ate","its","lunch","and"],K=tiles(W,780,170,{size:52});g.innerHTML=K.svg.replace(/class="tl"/g,'class="w"')+K.pos.map((p,i)=>`<g class="c">${box(p.x-46,270,92,54,"#cfe4ff",8,4)}${box(p.x-46,332,92,54,"#ffe2b8",8,4)}</g>`).join("")+t(780,460,"a key and a value, kept for every word",48,"#5b678a")+G("s",t(780,560,"0.8 MB × 2,048 tokens = 1.6 GB",60,C.brick));const w=qa(g,"w"),c=qa(g,"c"),[s0]=q(g,"s");return(s,TT,m)=>{const v=m("go");w.forEach((x,i)=>op(x,i<2?1:(v-(i-2)*1.1)*5));c.forEach((x,i)=>op(x,v<0?0:(v-Math.max(0,i-1)*1.1)*4));op(s0,m("s")*3)}});
const draft=D("dr",g=>{const W=["ran","to","the","sea","."],K=tiles(W,780,400,{size:62,gap:18});g.innerHTML=t(780,120,"The crab…",60)+at(400,250,box(-90,-44,180,88,"#ffe2b8",16,5)+t(0,17,"Small",50))+at(1130,250,box(-90,-44,180,88,"#cfe4ff",16,5)+t(0,17,"Big",50))+K.svg.replace(/class="tl"/g,'class="w"')+K.pos.map((p,i)=>`<g class="k">${i<4?`<path d="M${p.x-22} 490l16 18 30-38" fill="none" ${S(11,GR)}/>`:`<path d="M${p.x-18} 474l36 36m0-36l-36 36" ${S(11,C.red)}/>`}</g>`).join("")+G("f",box(K.pos[4].x-125,540,250,90,"#cfe4ff",14,5)+t(K.pos[4].x,602,"to rest",52));const w=qa(g,"w"),k=qa(g,"k"),[f]=q(g,"f");return(s,TT,m)=>{w.forEach((x,i)=>op(x,(m("d")-i*.25)*5));k.forEach(x=>op(x,m("c")*4));op(f,m("f")*3)}});
const clock=D("cl",g=>{g.innerHTML=dot(780,370,150,"#fff",9)+range(12,i=>{const a=i*Math.PI/6;return line([[780+Math.cos(a)*122,370+Math.sin(a)*122],[780+Math.cos(a)*138,370+Math.sin(a)*138]],ink,7)}).join("")+`<g class="h">${line([[0,0],[0,-104]],C.red,12)}</g>`+dot(780,370,14,ink,0);const[h]=q(g,"h");return(s,TT)=>tr(h,780,370,TT*60,1)});
School.lesson({id:"ai-memory",who:"quill",pip:"Pip had one claw in the pantry.",
 goals:["Why reading your question is quick, and writing the answer is slow","What a model keeps in its notes, and why long chats cost more","Three tricks that make it faster without making it sillier"],
 words:[["Bandwidth","How much can be carried from one place to another each second."],["KV cache","The saved keys and values of every word so far, so that they don't have to be worked out again."],["Batching","Answering lots of people with the same trip to memory."],["Speculative decoding","A small model guesses ahead, and the big one checks all the guesses at once."]],
 boss:["Could a model do better by taking longer?","Yes, and this was one of the big discoveries of the 2020s. If it writes out its working before it answers, it gets more steps to think with, and hard problems come out right more often. And it can be trained to do that well. The next lesson shows how."],
 next:{place:"tech",text:"Count in bits and bytes at the Tech Tower."},
 scenes:[
 {title:"Fast chef, slow pantry",bg:"paper",host:"quill",items:[slow,School.K.pip(1090,130,.6)],beats:[
  {say:"What's the bottleneck? You'd think it was the sums. But the chip's a wonderfully fast chef. Give it the ingredients, and it's done before you've blinked."},
  {say:"The trouble's the pantry. The weights live in memory, and they've got to be carried to the chef through one door. So the chef mostly stands about, waiting.",mark:["go@=carried"],sfx:["tick@=waiting"],dur:12,act:["shake@=waiting"]}]},
 {title:"Reading and writing",bg:"paper",host:"quill",items:[two],beats:[
  {say:"Reading your question isn't so bad. All the words are there already, so one trip to the pantry does the whole lot.",mark:["r@=All the words"],sfx:["whoosh@=one trip"]},
  {say:"Writing is different. It can't write word five until it's chosen word four. So every new token needs another trip, for all of the weights.",mark:["w@=every new"],dur:10.5},
  {say:"That's why there's sometimes a pause, and then the answer dribbles out a bit at a time. It isn't doing it to be dramatic."}]},
 {title:"Work out the speed",bg:"paper",host:"quill",items:[trip],beats:[
  {say:"Let's work it out. Say the weights come to fourteen gigabytes, and the door lets through seven hundred gigabytes every second. How many tokens a second, at the very most?",mark:["r0@0","r1@=seven hundred"]},
  {call:true,x:780,y:460},
  {say:"Seven hundred divided by fourteen is fifty. It doesn't matter how fast the chef is. Fifty's the limit.",mark:["r2@=fifty"],sfx:["ding@=fifty"]},
  {say:"So round the weights off, till they're a quarter of the size, and you can go nearly four times faster. That's the other reason why people do it."}]},
 {title:"Share the trip",bg:"paper",host:"quill",items:[share],beats:[
  {say:"And here's a better trick. Once the weights have come through the door, why use them for only one person?"},
  {say:"Work out the next word for lots of people at once. Same trip, many answers. That's why it's cheaper to run a model for a crowd than for one.",mark:["all@=lots of people"],sfx:["pop@=lots of people"],act:["hop@=many answers"]}]},
 {title:"Keep your notes",bg:"paper",host:"quill",items:[notes],beats:[
  {say:"Now for the other thing that fills up memory. Remember keys and values? It'd be silly to work them all out again for every new word. So it keeps them.",mark:["go@=keeps them"],dur:11.5},
  {say:"But they add up. For one middle-sized model, it's nearly a megabyte for every token. Two thousand tokens, and that's one point six gigabytes. For one chat!",mark:["s@=Two thousand"],sfx:["thud@=gigabytes"]},
  {say:"In 2023, some researchers found that more than half of the memory set aside for these notes was being wasted."},
  {say:"They fixed it with an idea that ordinary computers had been using for sixty years."}]},
 {title:"Guess ahead",bg:"paper",host:"quill",items:[draft],beats:[
  {say:"One more, and this one's my favourite. A small, quick model guesses the next five words. It's often right, because a lot of words are easy.",mark:["d@=guesses"],sfx:["pop@=guesses"]},
  {say:"The big model checks all five in one trip. Checking is like reading, so it's quick. These four are fine.",mark:["c@=one trip"],sfx:["tick@=four"]},
  {say:"The last one isn't, so it puts in its own, and off they go again.",mark:["f@=puts in"]},
  {say:"It can be two or three times faster. And the answers are just as good as the big model's own.",sfx:["ding@=faster"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),clock],beats:[
  {say:"So we've spent this whole lesson trying to hurry it up. Every trick was about getting an answer sooner.",show:["boss@0"]},
  {say:"But you don't do your best work in a hurry, and neither do I. Here's the boss question. Could a model do better by taking longer?",sfx:["ding@=boss question"]},
  {call:true,x:1130,y:350}]}]});
}
