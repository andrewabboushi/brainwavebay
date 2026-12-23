/* A3. Three keys, one door.
   ImageNet: 1.2 million training pictures, AlexNet 15.3% error against about 26% for the runner-up, two gaming cards, five to six days, a bedroom: Wikipedia "AlexNet"; IBM, "The history of AI".
   2017 transformer: Vaswani et al., "Attention is all you need" (8 chips, 3.5 days for the big model). ChatGPT, November 2022: IBM. The error is "top 5": a picture counts as right if the answer is among five guesses. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,chip,tiles,cast}=School.K,GR="#2f8f3c",KC=["#ffc93c","#4cc9f0","#8fd14f"];
const key=(c,k=1)=>`<g transform="scale(${k})"><path d="M20 0H120V26M94 0V20" fill="none" ${S(30)}/><path d="M20 0H120V26M94 0V20" fill="none" ${S(18,c)}/><circle r="38" fill="${c}" ${S(6)}/><circle r="14" fill="#fff7e0" ${S(5)}/></g>`;
const door=(id,start)=>D(id,g=>{g.innerHTML=box(560,70,440,540,"#2c1557",10,8)+G("li",`<path d="M640 610L560 340 1000 340 920 610z" fill="#ffe27a" opacity=".7"/>`+t(780,360,"AI",150,"#ffe27a"))+G("dr",box(560,70,440,540,C.wood,10,8)+box(600,110,360,200,"#b5783a",8,5)+box(600,350,360,220,"#b5783a",8,5)+range(3,i=>`<g class="lk">${dot(660+i*120,330,40,"#c3cce0",6)}<path d="M${660+i*120} 316v26" ${S(12)}/></g>`).join(""))+range(3,i=>`<g class="k">${key(KC[i],.62)}</g>`).join("");const[li,dr]=q(g,"li","dr"),ks=qa(g,"k"),lk=qa(g,"lk");return(s,TT,m)=>{const o=e(m("open"),1.2);dr.setAttribute("transform",`translate(560 0) scale(${(1-o*.86).toFixed(3)} 1) translate(-560 0)`);op(li,o*2);ks.forEach((k,i)=>{const v=m("k"+i),p=e(v,.9);op(k,start?1-o*2:v<0?0:(1-o*2));tr(k,start?660+i*120:mix(420,660+i*120-20,p),start?330:mix(180+i*130,330,p),90,.8)});lk.forEach((k,i)=>op(k,1))}});
const photos=D("ph",g=>{const N=60,col=["#ffd9b0","#cfe4ff","#e3f5c9","#ffd9d9","#e4dcff"],sh=[r=>`<circle r="${r}" fill="${C.orange}"/>`,r=>`<path d="M${-r} ${r}L0 ${-r} ${r} ${r}z" fill="${C.leaf}"/>`,r=>`<rect x="${-r}" y="${-r*.7}" width="${2*r}" height="${1.4*r}" rx="5" fill="${C.purple}"/>`,r=>`<path d="M${-r} 0Q0 ${-r*1.6} ${r} 0 0 ${r*1.6} ${-r} 0z" fill="${C.red}"/>`];g.innerHTML=range(N,i=>`<g class="p" transform="translate(${370+(i%12)*74} ${110+(i/12|0)*78})"><rect x="-33" y="-35" width="66" height="70" rx="8" fill="${col[i%5]}" ${S(4)}/>${sh[(i*7+(i/12|0))%4](17)}</g>`).join("")+t(780,560,"1,200,000 labelled photos",58,C.brick,"middle","n");const p=qa(g,"p"),[n]=q(g,"n");return(s,TT,m)=>{p.forEach((x,i)=>op(x,(s*24-i)*1));op(n,m("n")*3)}});
/* one fast worker against many slow ones: the same 96 tiles */
const race=D("ra",g=>{const N=96,cell=(X,c)=>range(N,i=>`<rect class="${c}" x="${X+(i%12)*34}" y="${190+(i/12|0)*34}" width="31" height="31" rx="4" fill="#fff" ${S(2.5)}/>`).join("");g.innerHTML=t(544,140,"One fast worker",50,"#2a7fb8")+t(1024,140,"96 slow ones",50,GR)+cell(340,"a")+cell(820,"b")+t(544,540,"",56,ink,"middle","na")+t(1024,540,"",56,ink,"middle","nb");const a=qa(g,"a"),b=qa(g,"b"),[na,nb]=q(g,"na","nb");return(s,TT,m)=>{const v=m("go"),A=v<0?0:Math.min(N,Math.floor(v*12)),p=v<0?0:cl(v/1.2);a.forEach((x,i)=>x.setAttribute("fill",i<A?C.blue:"#fff"));b.forEach(x=>x.setAttribute("fill",p>=1?"#8fd14f":p>.05?"#d9f0bf":"#fff"));na.textContent=v<0?"":A>=N?"Done!":A+" of 96";nb.textContent=v<0?"":p>=1?"Done!":"Working…"}});
const err=D("er",g=>{g.innerHTML=t(780,120,"Mistakes on the photo test, 2012",50)+[["Everyone else","26%",26,"#9aa4bf",600],["The learning machine","15%",15,"#8fd14f",980]].map(([n,p,v,c,x])=>`<g class="b"><rect class="r" x="${x-90}" width="180" rx="10" fill="${c}" ${S(6)}/>${t(x,580,n,44)}${t(x,0,p,66,ink,"middle","v")}</g>`).join("")+line([[380,520],[1200,520]],ink,6);const r=qa(g,"r"),v=qa(g,"v"),b=qa(g,"b");return(s,TT,m)=>[26,15].forEach((h,i)=>{const u=m("b"+i),p=e(u,1),H=h*11.6*p;op(b[i],u*4);r[i].setAttribute("y",520-H);r[i].setAttribute("height",H.toFixed(1));v[i].setAttribute("y",500-H)})});
/* pass a note along, or let everybody look at once */
const W=["The","crab","the","pelicans","saw","was","fast"];
const read=D("rd",g=>{const a=tiles(W,775,240,{size:44,gap:8,pad:14}),b=tiles(W,775,540,{size:44,gap:8,pad:14});g.innerHTML=t(775,130,"One at a time, passing a note",48,"#2a7fb8")+a.svg+`<g class="nt"><rect x="-26" y="-20" width="52" height="40" rx="5" fill="${C.yellow}" ${S(4)}/><path d="M-14-6h28M-14 6h18" ${S(4)}/></g>`+G("b",t(775,400,"All at once",48,GR)+range(7,i=>i===1?"":`<path d="M${b.pos[1].x} 500Q${(b.pos[1].x+b.pos[i].x)/2} ${500-24-Math.abs(i-1)*9} ${b.pos[i].x} 500" fill="none" ${S(6,i===5||i===6?C.orange:"#c5d9a8")}/>`).join("")+b.svg);const[n,bb]=q(g,"nt","b");return(s,TT,m)=>{const v=m("go"),k=v<0?0:(v*1.5)%7.5,i=Math.min(6,Math.floor(k)),j=Math.min(6,i+1),p=e(k-i,.6);tr(n,mix(a.pos[i].x,a.pos[j].x,p),316,0,1);n.setAttribute("opacity",(1-.1*i).toFixed(2));op(bb,m("all")*3)}});
const years=D("ye",g=>{const Y=[["2012","It learns to see",KC[0]],["2017","It reads all at once",KC[1]],["2022","Millions can chat with it",KC[2]]];g.innerHTML=line([[400,150],[400,560]],ink,8)+Y.map(([y,s,c],i)=>`<g class="y">${dot(400,180+i*170,26,c,6)}${t(460,200+i*170,y,66,C.brick,"start")}${t(660,197+i*170,s,46,ink,"start")}</g>`).join("");const y=qa(g,"y");return(s,TT,m)=>y.forEach((n,i)=>op(n,m("y"+i)*3))});
const blank=D("bl",g=>{const K=tiles(["Peanut","butter","and","?"],780,330,{size:66,fill:i=>i===3?C.yellow:"#fff"});g.innerHTML=K.svg;return()=>{}});
School.lesson({id:"ai-keys",who:"quill",pip:"Pip was in the pile of photos.",
 goals:["The three things that had to arrive together","Why chips made for video games were so useful","What happened in 2012, 2017 and 2022"],
 words:[["Dataset","A big collection of examples, usually with the right answers attached."],["GPU","A chip that does thousands of simple sums at the same time. It was made for drawing video games."],["Transformer","The design from 2017 that most of today's language machines use. It looks at all the words at once."]],
 boss:["What is the machine behind the door really doing when it writes?","It's guessing what comes next. It reads everything so far, gives every possible next word a score, picks one of the likely ones, adds it to the end, and starts again. The next lesson builds a small one that really works."],
 next:{place:"tech",text:"Build logic gates, the tiny parts inside every chip."},
 scenes:[
 {title:"What was missing?",bg:"#ffe9c9",host:"quill",items:[P("ti",1125,210,"Three\nkeys,\none door",60),door("d0",0)],beats:[
  {say:"Examples, fast machines and better designs. That's what was missing. So picture a door with three locks. AI is on the other side.",sfx:["thud@=door"]},
  {say:"Any one key does nothing at all. For fifty years, people kept arriving with one key, and going home again.",mark:["k0@=one key"],sfx:["wrong@=nothing"]},
  {say:"Let's see where each key came from."}]},
 {title:"Key one: examples",bg:"paper",host:"quill",items:[photos,School.K.pip(1190,520,.55)],beats:[
  {say:"Key one is examples. Lots of them. When everybody went online, people filled the world with photos and writing, and a machine could learn from them."},
  {say:"The computer scientist Fei-Fei Li led a team that collected millions of photos, and got people to label them. This is a cat. This is a teapot.",show:["pip@=teapot"]},
  {say:"Then they set a contest. Here are over a million labelled photos. Whose machine can name what's in some new ones?",mark:["n@=over a million"],sfx:["ding@=over a million"]}]},
 {title:"Key two: chips for games",bg:"paper",host:"quill",items:[race],beats:[
  {say:"Key two came from video games. A game has to colour in millions of dots, many times a second. So game chips use lots of slow little workers, all at once."},
  {say:"Here's one fast worker against ninety-six slow ones. They've each got ninety-six squares to colour. Go!",mark:["go@=Go"],sfx:["go@=Go"],dur:9.5},
  {say:"One quick worker does one square at a time. The slow ones all do a square each, and they're finished straight away.",act:["hop@=finished"]},
  {say:"Learning machines need billions of small, simple sums, and most of them can be done side by side. So those game chips were perfect."}]},
 {title:"The bedroom machine",bg:"paper",host:"quill",items:[err],beats:[
  {say:"In 2012, somebody finally turned up with both. Alex Krizhevsky trained a machine on two game chips, in a bedroom. It took five or six days."},
  {say:"In the photo contest, the next best entry got about twenty-six percent wrong. This one got about fifteen.",mark:["b0@=twenty-six","b1@=fifteen"],sfx:["tick@=twenty-six","ding@=fifteen"]},
  {say:"Nobody had seen a jump like that. Within a few years, almost everybody had switched to machines that learn.",act:["spin@=jump"]}]},
 {title:"Key three: a better design",bg:"paper",host:"quill",items:[read],beats:[
  {say:"But reading was still hard. The best machines took one word at a time, and passed along a sort of note about what they'd read so far.",mark:["go@=one word"]},
  {say:"It's like whispering a message down a long line of people. By the end, the start has gone a bit fuzzy.",dur:6},
  {say:"In 2017, a new design threw the whispering away. Let every word look at every other word, all at once. It's called a transformer.",mark:["all@=every word"],sfx:["ding@=transformer"]},
  {say:"And because it's all done at once, it's exactly the kind of work those game chips love. The keys fit together."}]},
 {title:"The door opens",bg:"#ffe9c9",host:"quill",items:[door("d1",1)],beats:[
  {say:"Examples. Chips. Design. All three keys are in the locks. Ready?",sfx:["tick@=Examples","tick@=Chips","tick@=Design"]},
  {say:"And round they go.",mark:["open@0.3"],sfx:["whoosh@0.3"],dur:3.5}]},
 {title:"Three big years",bg:"paper",host:"quill",items:[years],beats:[
  {say:"So remember three years. 2012, when learning machines got good at seeing. 2017, when they got a better way to read.",mark:["y0@=2012","y1@=2017"],sfx:["tick@=2012","tick@=2017"]},
  {say:"And 2022, when one of them was put on a web page, called ChatGPT, and millions of people started talking to it.",mark:["y2@=2022"],sfx:["ding@=2022"]},
  {say:"It felt sudden. But it was more than a hundred years after a man sat down with a poem and a pencil."}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),blank],beats:[
  {say:"Now the door's open, let's look at the machine behind it. It writes stories. It answers questions. It even tells jokes.",show:["boss@0"]},
  {say:"Here's the boss question. What is it really doing, every single time it writes? I'll give you a clue. Finish this. Peanut butter and…",show:["bl@=Peanut"],sfx:["ding@=boss question"]},
  {call:true,x:780,y:530},
  {say:"You just did it. The very same thing."}]}]});
}
