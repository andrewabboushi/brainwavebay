/* A18. One block, stacked high. Heads, feed-forward network, shortcuts, position signal: Vaswani et al. 2017, arxiv 1706.03762 (8 heads, 6 layers).
   Reading a best guess at each floor: Belrose et al. 2023, "tuned lens", arxiv 2303.08112. The guesses shown are an example made up for this lesson.
   GPT-3 (Brown et al. 2020, arxiv 2005.14165): width 12,288, 96 layers, 96 heads. Per layer 4d^2 for attention + 8d^2 for the feed-forward part, so 12 x d x d x 96 = 173.9 billion; the word list makes up the rest of the 175 billion. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const heads=D("he",g=>{const K=tiles(["The","tired","crab","ate","its","lunch"],780,420,{size:52,gap:18,fill:i=>i===5?C.yellow:"#fff"}),P0=K.pos,A0=[[5,4,C.red],[5,3,C.blue],[5,2,"#3d9a3a"]];g.innerHTML=K.svg+A0.map(([a,b,c],i)=>{const x=P0[a].x+(i-1)*26,X=P0[b].x,h=120+i*80;return`<g class="r"><path d="M${x} 374C${x} ${374-h} ${X} ${374-h} ${X} 374" fill="none" ${S(13)}/><path d="M${x} 374C${x} ${374-h} ${X} ${374-h} ${X} 374" fill="none" ${S(7,c)}/></g>`}).join("")+[["whose?",C.brick],["doing what?","#2a7fb8"],["who did it?",GR]].map(([s,c],i)=>`<g class="n">${t(460+i*320,560,s,52,c)}</g>`).join("");const r=qa(g,"r"),n=qa(g,"n");return(s,TT,m)=>r.forEach((x,i)=>{op(x,m("r"+i)*3);op(n[i],m("r"+i)*3)})});
const net=D("ne",g=>{const N=[4,9,4],X=[470,780,1090],Y=(i,j)=>330+(j-(N[i]-1)/2)*(i===1?58:92);g.innerHTML=range(2,i=>range(N[i],a=>range(N[i+1],b=>`<path d="M${X[i]} ${Y(i,a)}L${X[i+1]} ${Y(i+1,b)}" ${S(2.5,"#d6cba6")}/>`).join("")).join("")).join("")+N.map((n,i)=>range(n,j=>`<circle class="d" cx="${X[i]}" cy="${Y(i,j)}" r="${i===1?22:28}" fill="#fff" ${S(5)}/>`).join("")).join("")+t(470,630,"in",50)+t(780,640,"wide middle",50,C.brick)+t(1090,630,"out",50);const d=qa(g,"d");return(s,TT)=>d.forEach((x,i)=>{const col=i<4?0:i<13?1:2,ph=(TT*.9)%4-col*.7,on=ph>0&&ph<1.2&&rnd(i*7+Math.floor(TT*.9/4))>.45;x.setAttribute("fill",on?[C.blue,C.yellow,"#8fd14f"][col]:"#fff")})});
const skip=D("sk",g=>{g.innerHTML=line([[340,560],[1220,560]],ink,14)+line([[340,560],[1220,560]],C.yellow,7)+[["Attention",560,"#cfe4ff"],["Thinking",960,"#ffe2b8"]].map(([s,x,c])=>`<g class="r"><path d="M${x-150} 555V330H${x-110}M${x+110} 330H${x+150}V545" fill="none" ${S(8,C.purple)}/>${box(x-115,270,230,120,c,18,6)}${t(x,346,s,50)}${dot(x+150,560,30,"#fff",6)}${t(x+150,577,"+",54)}</g>`).join("")+`<g class="k">${dot(0,0,20,C.yellow,6)}</g>`+t(780,180,"the shortcut runs along the bottom",46,C.brick);const r=qa(g,"r"),[k]=q(g,"k");return(s,TT,m)=>{r.forEach(x=>op(x,m("r")*3));tr(k,340+((TT*230)%880),560,0,1)}});
const order=D("or",g=>{const a=tiles(["the","crab","ate","the","shark"],780,190,{size:56}),b=tiles(["the","shark","ate","the","crab"],780,400,{size:56});g.innerHTML=a.svg+b.svg+G("n",[a,b].map((K,k)=>K.pos.map((p,i)=>at(p.x,(k?400:190)+74,dot(0,0,26,C.yellow,5)+t(0,16,i+1,44))).join("")).join("")+t(780,590,"stamp every word with its place",52,C.brick));const[n]=q(g,"n");return(s,TT,m)=>op(n,m("n")*3)});
const GS=[["1","of",18],["2","the",22],["3","a city",30],["4","London",38],["5","Paris",61],["6","Paris",93]];
const tower=D("to",g=>{g.innerHTML=t(780,64,"“The Eiffel Tower is in…”",50,C.brick)+GS.map(([f,w,p],i)=>{const y=560-i*92;return`<g class="f">${box(360,y,300,80,i%2?"#cfe4ff":"#ffe2b8",12,6)}${t(510,y+55,"Floor "+f,46)}</g><g class="w">${t(860,y+55,w,50,ink,"start")}<rect x="1050" y="${y+18}" width="${p*1.7}" height="44" rx="6" fill="${i>3?"#8fd14f":C.yellow}" ${S(4)}/></g>`}).join("")+`<g class="k">${dot(0,0,24,C.yellow,6)}</g>`;const w=qa(g,"w"),[k]=q(g,"k");return(s,TT,m)=>{const v=m("go"),u=v<0?0:Math.min(5,Math.floor(v/1.5)+e((v/1.5)%1,.4));tr(k,720,600-(v>=9?5:u)*92,0,1);w.forEach((x,i)=>op(x,v<0?0:(v-i*1.5)*3))}});
const count=D("co",g=>{const R=["12 × width × width × floors","12 × 12,288 × 12,288 × 96","= 174 billion"];g.innerHTML=R.map((s,i)=>`<g class="r">${t(780,190+i*150,s,[62,62,92][i],i===2?C.brick:ink)}</g>`).join("")+G("a",t(780,620,"attention 4, thinking 8: that makes 12",46,"#5b678a"));const r=qa(g,"r"),[a]=q(g,"a");return(s,TT,m)=>{r.forEach((x,i)=>op(x,m("r"+i)*3));op(a,m("a")*3)}});
const noise=D("no",g=>{g.innerHTML=range(6,i=>box(400,560-i*76,600,68,"#4a2f8a",10,5)+range(8,j=>t(440+j*74,606-i*76,"",44,"#ffe27a","middle","v")).join("")).join("");const v=qa(g,"v");return(s,TT)=>v.forEach((x,i)=>x.textContent=(rnd(i+Math.floor(TT*4+rnd(i))*53)*9|0))});
School.lesson({id:"ai-block",who:"quill",pip:"Pip was riding along on the shortcut.",
 goals:["What happens in one block of a language model","Why blocks are stacked, and what changes as you climb","How to work out a model's size on the back of an envelope"],
 words:[["Head","One copy of attention, with its own queries, keys and values. A block has many, side by side."],["Feed-forward network","The small network that each word passes through by itself after attention."],["Residual connection","The shortcut: each step adds to what was there, instead of replacing it."],["Transformer","The whole design: attention and feed-forward blocks, stacked up."]],
 boss:["The tower starts out with random numbers. How does it find the right ones?","It guesses, finds out how wrong it was, and works backwards through the tower to find how much each number was to blame. Then every number gets nudged a tiny bit the right way. Do that millions of times. Working backwards is the next lesson, and it's the cleverest trick in the whole subject."],
 next:{place:"engineering",text:"Stack something tall in the Build Yard."},
 scenes:[
 {title:"Many heads",bg:"paper",host:"quill",items:[heads],beats:[
  {say:"Where does the thinking happen? Just after the mixing. But first, a confession. There isn't only one lot of attention. There are lots, side by side. They're called heads."},
  {say:"Each one can look for something different. Take the word lunch. One head might ask: whose is it? Another: what's being done with it? And another: who's doing it?",mark:["r0@=whose","r1@=what's being","r2@=who's doing"],sfx:["tick@=whose","tick@=what's being","tick@=who's doing"]},
  {say:"Nobody hands out those jobs, though. Each head finds something useful to do during training. Some have neat jobs like these, and plenty don't."}]},
 {title:"Now think about it",bg:"paper",host:"quill",items:[net],beats:[
  {say:"Then every word goes, all alone, into a small network. Numbers in, a much wider middle, and numbers out."},
  {say:"This is where it can react. If the mixture looks like a tower, and like Paris, that might light something up in the middle, and add a hint of Eiffel."},
  {say:"A lot of what a model knows seems to be kept in here. Attention gathers, and this part digests.",act:["hop@=digests"]}]},
 {title:"The shortcut",bg:"paper",host:"quill",items:[skip,School.K.pip(420,532,.5)],beats:[
  {say:"Here's the neat part. Neither step replaces the word. It goes straight along the bottom, and each step just adds something to it.",mark:["r@=each step"],sfx:["pop@=each step"]},
  {say:"So nothing gets lost on the way up. If a step's got nothing useful to say, it can add nearly nothing."},
  {say:"It helps with the learning, too. Without those shortcuts, very tall towers are hard to train at all."}]},
 {title:"Who bit whom?",bg:"paper",host:"quill",items:[order],beats:[
  {say:"There's a problem, though. Attention just compares lists. It doesn't care where a word is sitting. Is that a problem? Look at these two."},
  {call:true,x:290,y:130},
  {say:"The same words, and a very different day for the crab! So every word gets stamped with its place in the line, mixed into its numbers.",mark:["n@=stamped"],sfx:["thud@=stamped"],act:["shake@=crab"]}]},
 {title:"Up the tower",bg:"paper",host:"quill",items:[tower],beats:[
  {say:"One attention step and one thinking step make a block. Now stack them up. Every floor has the same design, but its own numbers."},
  {say:"Let's ride up with one word, and at every floor, ask what it would guess next. This one's a made-up example, but people really do this.",mark:["go@=ride up"],sfx:["go@=ride up"],dur:11},
  {say:"Near the bottom it's hopeless. Higher up, it's thinking about cities. And at the top, the last list of numbers is turned into a score for every token. Paris.",sfx:["ding@=Paris"]}]},
 {title:"Count the knobs",bg:"paper",host:"quill",items:[count],beats:[
  {say:"Now you can work out the size of a giant. Call the length of each word's list the width. A block needs twelve times the width, times the width again.",mark:["r0@0","a@=twelve times"]},
  {say:"Here's a famous model from 2020. It was twelve thousand, two hundred and eighty-eight wide, and ninety-six floors tall.",mark:["r1@=twelve thousand"],sfx:["tick@=twelve thousand"]},
  {say:"A hundred and seventy-four billion. Add the word list, and you've got the hundred and seventy-five billion that everybody talked about. On the back of an envelope!",mark:["r2@0"],sfx:["ding@0"],act:["spin@=envelope"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),noise],beats:[
  {say:"So that's the whole machine. Mix, think, add, and climb. But on its first day, every one of those numbers is random. It talks complete rubbish.",show:["boss@0"]},
  {say:"Here's the boss question. How does it find the right numbers, when there are a hundred and seventy-five billion of them?",sfx:["ding@=boss question"]},
  {call:true,x:1130,y:300}]}]});
}
