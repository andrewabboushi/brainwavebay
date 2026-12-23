/* A20. Two thousand chips, one model. Hoffmann et al. 2022 (Chinchilla), arxiv 2203.15556: over 400 models; loss = 1.69 + 406.4/N^0.34 + 410.7/D^0.28, compute about 6 x N x D; 70 billion weights on 1.4 trillion tokens beat 280 billion on 300 billion at about the same compute. The curves here are drawn from that formula.
   Regular curves: Kaplan et al. 2020, arxiv 2001.08361. DeepSeek-V3 report, arxiv 2412.19437: 2,048 chips, 2.788 million chip-hours (57 days), 671 billion weights with 37 billion used per token, 14.8 trillion tokens.
   Many newer models are trained on more reading than the "balanced" amount, because a smaller model is cheaper to run. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast,chip}=School.K,GR="#2f8f3c";
const L=(N,Dd)=>1.69+406.4/Math.pow(N,.34)+410.7/Math.pow(Dd,.28),CC=6*70e9*1.4e12,best=c=>{let b=9;for(let x=7;x<14;x+=.01){const n=10**x;b=Math.min(b,L(n,c/6/n))}return b};
const smooth=D("sm",g=>{const X=c=>400+(c-19)*135,Y=l=>560-(l-1.6)*250,pt=c=>[X(c),Y(best(10**c))];g.innerHTML=line([[400,110],[400,560],[1210,560]],ink,7)+t(430,120,"loss",52,C.brick,"start")+t(800,630,"sums done in training (each step is ×10)",44)+G("ln",line(range(26,i=>pt(19+i*.12)),C.blue,10))+`<g class="f">${line(range(28,i=>pt(22+i*.105)).filter((_,i)=>i%1===0),C.blue,10).replace(/\/>/,' stroke-dasharray="4 26"/>')}</g>`+range(5,i=>`<g class="d">${dot(...pt(19.3+i*.62),17,C.yellow,6)}</g>`).join("")+G("n",dot(...pt(24.4),24,C.red,6));const d=qa(g,"d"),[f,n,ln]=q(g,"f","n","ln");return(s,TT,m)=>{op(ln,(m("d")-1.6)*2);d.forEach((x,i)=>op(x,(m("d")-i*.3)*3));op(f,m("f")*3);op(n,m("n")*3)}});
const N0=range(61,i=>9.3+i*.045);
const split=D("sp",g=>{const X=n=>400+(n-9.3)*290,Y=l=>560-(l-1.92)*2600,f=n=>L(10**n,CC/6/10**n);g.innerHTML=line([[400,110],[400,560],[1210,560]],ink,7)+t(430,106,"loss (zoomed in)",52,C.brick,"start")+t(470,624,"small, reads a lot",46)+t(1040,624,"huge, reads little",46)+G("c",line(N0.map(n=>[X(n),Math.max(100,Y(f(n)))]).filter(p=>p[1]>100),C.purple,10))+[[280e9,"280 billion",C.red],[70e9,"70 billion","#8fd14f"]].map(([n,s,c],i)=>{const x=X(Math.log10(n)),y=Y(f(Math.log10(n)));return`<g class="r">${dot(x,y,22,c,6)}${t(x+(i?0:0),y-46,s,48)}</g>`}).join("");const[c]=q(g,"c"),r=qa(g,"r");return(s,TT,m)=>{op(c,m("c")*3);r.forEach((x,i)=>op(x,m("r"+i)*3))}});
const chips=D("cp",g=>{g.innerHTML=range(64,i=>`<rect class="h" x="${352+(i%16)*54}" y="${100+(i/16|0)*78}" width="44" height="60" rx="7" ${S(4)}/>`).join("")+t(780,500,"",56,C.brick,"middle","n")+t(780,590,"",46,ink,"middle","s");const h=qa(g,"h"),[n,s0]=q(g,"n","s"),co=[C.red,C.blue,C.yellow,"#8fd14f"];return(s,TT,m)=>{const md=m("c")>=0?3:m("b")>=0?2:m("a")>=0?1:0;n.textContent=["2,048 chips","Split the reading","Split the floors","Split each big sum"][md];s0.textContent=["(each square is 32 of them)","everyone reads different pages","floors 1 to 10 here, 11 to 20 there","each chip does some of the columns"][md];h.forEach((x,i)=>{const r=i/16|0,c=i%16,k=md===0?-1:md===1?r:md===2?c/4|0:c%4,bl=.55+.45*Math.sin(TT*3-(md===2?k*1.4:0)+(md===1?0:0));x.setAttribute("fill",k<0?"#2f6b57":co[k]);x.setAttribute("opacity",(md===2?bl:1).toFixed(2))})}});
const days=D("da",g=>{const R=["2,788,000 chip-hours","÷ 2,048 chips","= 1,361 hours","= 57 days"];g.innerHTML=R.map((s,i)=>`<g class="r">${t(780,170+i*130,s,i===3?92:66,i===3?C.brick:ink)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const moe=D("mo",g=>{g.innerHTML=box(330,290,170,90,C.yellow,16,6)+t(415,350,"crab",54)+box(590,280,190,110,"#cfe4ff",18,6)+t(685,350,"Sorter",52)+range(32,i=>`<rect class="x" x="${880+(i%4)*84}" y="${84+(i/4|0)*62}" width="70" height="50" rx="8" ${S(4)}/>`).join("")+arrow(510,335,580,335)+arrow(790,335,866,335)+t(780,650,"671 billion weights, 37 billion used at a time",46,C.brick);const x=qa(g,"x");return(s,TT)=>{const k=Math.floor(TT/1.6);x.forEach((r,i)=>r.setAttribute("fill",i===Math.floor(rnd(k*7)*16)||i===16+Math.floor(rnd(k*7+3)*16)?"#8fd14f":"#eadfb9"))}});
const crowd=D("cr",g=>{g.innerHTML=box(1010,220,200,280,"#3b4666",16,7)+t(1110,350,"one",56,"#ffe27a")+t(1110,420,"model",56,"#ffe27a")+range(27,i=>at(350+(i%9)*68,330+(i/9|0)*110,School.K.person([C.red,C.blue,C.yellow,"#8fd14f",C.orange][i%5],["#ffd9b0","#c98d5e","#8a5a3a"][i%3]),.8)).join("");return()=>{}});
School.lesson({id:"ai-scale",who:"quill",pip:"Pip was counting the experts, and had got as far as nine.",
 goals:["Why bigger models get better in such a predictable way","How to split a training budget between size and reading","How thousands of chips can work on one model"],
 words:[["Scaling law","A smooth curve that says how much the loss drops when you spend more on training."],["Parallel training","Splitting the reading, the floors or the sums between many chips."],["Mixture of experts","A design where each token only uses a few parts of the model, so most of it rests."]],
 boss:["Now millions of people want answers at once. What's the bottleneck?","You'd expect it to be the sums. Very often it isn't. It's fetching the weights out of memory, because the whole lot has to be fetched again for every token that's written. The next lesson is about a very fast chef with a very slow pantry."],
 next:{place:"math",text:"Read a curve or two at Number Peaks."},
 scenes:[
 {title:"A suspiciously tidy curve",bg:"paper",host:"quill",items:[smooth],beats:[
  {say:"What changes when it's a hundred million times bigger? Mostly the bill. So before anybody spends the money, they'd like to know what they'll get."},
  {say:"Here's the strange thing. Train some small models, and plot how wrong each one is. They land on a lovely smooth curve.",mark:["d@=plot"],sfx:["tick@=smooth curve"]},
  {say:"So you can carry the curve on, and say how good a giant will be before you build it. And it works surprisingly well.",mark:["f@=carry the curve","n@=before you build"],sfx:["ding@=surprisingly"]},
  {say:"But look along the bottom. Each step is ten times the work, and each step helps less than the last."},
  {say:"And it only predicts the loss. It can't tell you what the model will be able to do."}]},
 {title:"Spend it wisely",bg:"paper",host:"quill",items:[split],beats:[
  {say:"Now it's your budget. You can afford a fixed number of sums."},
  {say:"You could build a huge model that reads a little, or a smaller one that reads a lot more. Which would you choose?"},
  {call:true,x:780,y:320},
  {say:"Neither end! Here's the curve that researchers worked out in 2022, from more than four hundred models. The best place is a balance.",mark:["c@=curve"],sfx:["whoosh@=curve"]},
  {say:"One giant had two hundred and eighty billion weights. They built one a quarter of the size, for about the same cost, and gave it nearly five times the reading.",mark:["r0@=two hundred","r1@=quarter"],sfx:["tick@=two hundred","tick@=quarter"]},
  {say:"The small one won. Most people had been building their models too big, and not reading to them enough.",act:["hop@=small one won"],sfx:["ding@=small one won"]},
  {say:"Lots of people now go even further, and give a small model far more reading than that. It costs more to train, but it's cheaper every time somebody uses it."}]},
 {title:"Two thousand chips",bg:"paper",host:"quill",items:[chips],beats:[
  {say:"One chip would take centuries. So how do you share one model between two thousand?"},
  {say:"Way one. Give every group a copy, and different pages to read. Then they all meet up, and average their nudges.",mark:["a@=Way one"],sfx:["tick@=Way one"]},
  {say:"Way two. Cut the tower up, so each group looks after a few floors, and passes the work along.",mark:["b@=Way two"],sfx:["tick@=Way two"]},
  {say:"Way three. Split up each giant multiplication. The big ones use all three at once, and a lot of the cleverness goes into keeping nobody waiting.",mark:["c@=Way three"],sfx:["tick@=Way three"]}]},
 {title:"How long does it take?",bg:"paper",host:"quill",items:[days],beats:[
  {say:"One team wrote down their numbers in 2024. The main training run took nearly two point eight million chip hours.",mark:["r0@0"]},
  {say:"Share that between two thousand and forty-eight chips, and it's fifty-seven days. Day and night.",mark:["r1@=two thousand","r2@=it's fifty","r3@=fifty-seven"],sfx:["ding@=fifty-seven"]},
  {say:"And that's only the final run. It doesn't count all the experiments that went wrong first. When you hear what a model cost, always ask what's been left out."}]},
 {title:"Most of it's asleep",bg:"paper",host:"quill",items:[moe,School.K.pip(1210,40,.5)],beats:[
  {say:"That model had another trick. Instead of one big thinking part, each block has lots of small ones, called experts. A sorter picks a few for each token."},
  {say:"So it has six hundred and seventy-one billion weights, but only thirty-seven billion of them wake up for any one token. You keep a huge memory, and pay for a small one.",sfx:["ding@=thirty-seven"]},
  {say:"The name's a bit misleading. You'd hope for a history expert and a crab expert. What they've really learned to share out is often much harder to describe.",act:["shake@=misleading"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),crowd],beats:[
  {say:"So it's trained. The hard part's over. Except that now there's a queue outside, and it goes round the block.",show:["boss@0"]},
  {say:"Here's the boss question. If millions of people want an answer at the same moment, what's the bottleneck?",sfx:["ding@=boss question"]},
  {call:true,x:200,y:140}]}]});
globalThis.__sc={a:L(70e9,1.4e12),b:L(280e9,CC/6/280e9),best:best(CC)};
}
