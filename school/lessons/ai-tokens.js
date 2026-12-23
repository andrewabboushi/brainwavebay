/* A9. Tokens: the alphabet of AI. The chunk-builder is real byte-pair-style merging, run on the tongue twister on screen.
   Method and list sizes (about 130,000 to 250,000; roughly 4 to 5 letters of English a token): Liu et al. 2025, SuperBPE, arxiv 2503.13423.
   Counting letters: Fu et al. 2024, arxiv 2412.18626: models can usually say WHICH letters are there; the counting itself is the main trouble, not the chunks alone. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const TXT="she sells sea shells by the sea shore the shells she sells are sea shells".split(" "),LINES=[[0,4],[4,8],[8,12],[12,15]];
/* real merging */
const BP=(()=>{let W=TXT.map(w=>[...w]);const H=[{W,p:null,n:W.flat().length}];for(let k=0;k<9;k++){const F={};W.forEach(w=>{for(let i=0;i<w.length-1;i++){const p=w[i]+"|"+w[i+1];F[p]=(F[p]||0)+1}});const b=Object.entries(F).sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1))[0];if(!b||b[1]<2)break;const[x,y]=b[0].split("|");W=W.map(w=>{const o=[];for(let i=0;i<w.length;i++)if(w[i]===x&&w[i+1]===y){o.push(x+y);i++}else o.push(w[i]);return o});H.push({W,p:x+" + "+y,j:x+y,c:b[1],n:W.flat().length})}return H})();
const COL=["#fff","#ffe2b8","#cfe4ff","#e3f5c9","#ffd9d9","#e4dcff","#fff1b8","#cfe9df","#ffd0ea","#d9e2f5"];
const merge=(id,fixed)=>D(id,g=>{const col=j=>{const k=BP.findIndex(h=>h.j===j);return k<0?"#fff":COL[k]},pic=h=>LINES.map(([a,b],r)=>{let x=0;const S0=46,s=h.W.slice(a,b).map(w=>{const o=w.map(c=>{const wd=[...c].length*30+14,z=`<rect x="${x}" y="${-36}" width="${wd}" height="72" rx="9" fill="${col(c)}" ${S(3.5)}/>`+t(x+wd/2,16,c,S0);x+=wd+3;return z}).join("");x+=22;return o}).join("");return at(780-(x-25)/2,96+r*92,s)}).join("");g.innerHTML=`<g class="p"></g>`+t(780,470,"",56,C.brick,"middle","a")+t(780,556,"",52,ink,"middle","n");const[p,a,n]=q(g,"p","a","n");let last=-1;return(s,TT,m)=>{const v=m("go"),k=fixed!=null?fixed:v<0?0:Math.min(BP.length-1,1+Math.floor(v/1.5));if(k===last)return;last=k;p.innerHTML=pic(BP[k]);a.textContent=k?`Merge ${k}: ${BP[k].p}  (seen ${BP[k].c} times)`:"";n.textContent=`${BP[k].n} pieces`}});
const nums=D("nu",g=>{const w=["The"," crab"," ate"," my"," sand","wich"],id=["976","56,812","30,117","1,204","7,731","22,968"],K=tiles(w.map(x=>x.trim()),775,170,{size:52,gap:28,fill:i=>COL[i+1]});g.innerHTML=K.svg+w.map((_,i)=>`<g class="n">${arrow(K.pos[i].x,222,K.pos[i].x,290,ink,8)}${at(K.pos[i].x,350,box(-id[i].length*10-13,-36,id[i].length*20+26,72,"#fff",10,4)+t(0,15,id[i],44))}</g>`).join("")+G("l",t(780,500,"The model gets the numbers.",52,C.brick)+t(780,570,"Nothing else.",52,C.brick));const n=qa(g,"n"),[l]=q(g,"l");return(s,TT,m)=>{n.forEach((x,i)=>op(x,m("n")<0?0:(m("n")-i*.25)*3));op(l,m("l")*3)}});
const straw=D("st",g=>{const K=tiles(["straw","berry"],780,150,{size:80,fill:i=>COL[i+2]}),L=[..."strawberry"];g.innerHTML=K.svg+G("q",t(780,300,"How many letters “r”?",56))+G("s",L.map((c,i)=>box(422+i*72,360,66,84,c==="r"?C.yellow:"#fff",10,4)+t(455+i*72,420,c,58)).join("")+t(780,540,"Three",72,GR));const[a,b]=q(g,"q","s");return(s,TT,m)=>{op(a,m("q")*3);op(b,m("s")*3)}});
const lang=D("la",g=>{const R=[["Common words",["Good"," morning"],"2 tokens"],["Rare words",["fl","ib","bert","ig","ib","bet"],"6 tokens"]];g.innerHTML=R.map(([a,w,n],i)=>`<g class="r">${t(780,120+i*270,a,52,C.brick)}${tiles(w.map(x=>x.trim()),690,210+i*270,{size:54,gap:4,fill:j=>COL[1+(j%6)]}).svg}${t(1150,230+i*270,n,46)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const meter=D("me",g=>{g.innerHTML=box(420,110,720,430,"#26304a",24,8)+t(780,190,"Tokens",60,"#ffe27a")+[["Your words in",0],["Its words out",1]].map(([s,i])=>t(470,300+i*120,s,52,"#fff","start")+t(1090,300+i*120,"0",70,"#8fd14f","end","v")).join("");const v=qa(g,"v");return(s,TT,m)=>{const a=m("a"),b=m("b");v[0].textContent=a<0?0:Math.round(84*cl(a/.8));v[1].textContent=b<0?0:Math.round(cl(b/5)*412)}});
const cat=D("ca",g=>{g.innerHTML=box(560,230,440,170,"#fff",24,8)+t(780,350,"4,217",110);return()=>{}});
School.lesson({id:"ai-tokens",who:"quill",pip:"Pip was keeping an eye on the merge counter.",
 goals:["What a token is, and how the list of tokens is made","Why AI has trouble with spelling","Why everything about AI is counted in tokens"],
 words:[["Token","A chunk of writing: a whole word, a part of a word, or a mark. A language model reads and writes in tokens."],["Vocabulary","The model's full list of tokens. Most lists have between a hundred thousand and a quarter of a million."],["Tokenizer","The small program that chops writing into tokens, and joins them up again."]],
 boss:["A token is just a number on a list. How does number 4,217 come to mean “cat”?","On its own, it doesn't. Each number on the list has its own row of adjustable numbers, like a position on a map. At first the positions are random. Training moves them about, until things that are used in the same way sit close together. The meaning is in the position, and the next lesson draws the map."],
 next:{place:"tech",text:"Swap letters for numbers with the Tech Tower's secret codes."},
 scenes:[
 {title:"Not words. Numbers.",bg:"paper",host:"quill",items:[nums],beats:[
  {say:"What does it see, if it doesn't see words? Welcome to Open Water. First, the writing gets chopped into chunks. They're called tokens."},
  {say:"Some are whole words. Some are only bits of words. Then each one is swapped for its number on a very long list.",mark:["n@=swapped"],sfx:["tick@=swapped"]},
  {say:"The model gets the numbers, and nothing else. I've made these numbers up, but that's just how it works.",mark:["l@=numbers"],sfx:["ding@=nothing else"]}]},
 {title:"Why not letters, or words?",bg:"paper",host:"quill",items:[merge("m0",0)],beats:[
  {say:"Why chunks? You could use single letters. But then even a short sentence is a long, long line of pieces to work through."},
  {say:"You could use whole words. But then a new word, or a spelling mistake, isn't on the list, and the machine's stuck."},
  {say:"So the list is built by a neat trick, and we can do it right here. It starts with nothing but letters."}]},
 {title:"Building the list",bg:"paper",host:"quill",items:[merge("m1"),School.K.pip(1160,404,.5)],beats:[
  {say:"Look through the writing, and find the two pieces that sit side by side most often. Glue them together. That's a new piece. Then look again.",mark:["go@=Glue"],sfx:["pop@=Glue"],show:["pip@=look again"],dur:9},
  {say:"Now glue the next most common pair. And the next one. Watch the sea shells come together.",sfx:["pop@0.1","pop@0.35","pop@0.6"],dur:7},
  {say:"We began with fifty-nine pieces, and look how few are left. Common words end up whole. Rare ones stay in bits, but nothing ever gets stuck.",act:["hop@=how few"]},
  {say:"Real lists do this over a mountain of writing. They stop at somewhere between a hundred thousand and a quarter of a million tokens."}]},
 {title:"The strawberry problem",bg:"paper",host:"quill",items:[straw],beats:[
  {say:"Now you can understand a famous muddle. Ask how many times the letter {r} turns up in strawberry, and some clever machines have said two.",mark:["q@=how many"],sfx:["wrong@=two"]},
  {say:"You can see three. But the machine never sees any letters. It sees two numbers, and it has to remember how each chunk is spelled.",mark:["s@=three"],sfx:["ding@=three"]},
  {say:"That's not the whole story, though. When researchers tested it, the machines mostly knew which letters were in a word. It was the counting that tripped them up.",act:["shake@=counting"]}]},
 {title:"Not everyone pays the same",bg:"paper",host:"quill",items:[lang],beats:[
  {say:"Good morning is a common thing to say, so it might be just two tokens. In English, a token is about four or five letters long.",mark:["r0@0"]},
  {say:"Flibbertigibbet isn't common at all. So it's in bits. How many would you say?",mark:["r1@=in bits"],sfx:["pop@=in bits"]},
  {say:"It's the same with whole languages. If there wasn't much of yours in the pile, it gets chopped finer. The same message takes more tokens."}]},
 {title:"The meter is running",bg:"paper",host:"quill",items:[meter],beats:[
  {say:"That matters, because almost everything in AI is counted in tokens. How much it can read at once. How fast it writes. And what it costs.",mark:["a@=counted"],sfx:["tick@=counted"]},
  {say:"Your words go in, and its words come out, and there's a meter on both. When somebody says a model writes a hundred tokens a second, now you know what they mean.",mark:["b@=come out"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),cat],beats:[
  {say:"So all the machine ever gets is a row of numbers from a list. Number four thousand, two hundred and seventeen might be the word cat.",show:["boss@0"]},
  {say:"Here's the boss question. How does a number on a list ever come to mean something furry, that sits on your keyboard?",sfx:["ding@=boss question"],act:["hop@=furry"]},
  {call:true,x:780,y:530}]}]});
}
