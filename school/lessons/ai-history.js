/* A2. The idea that waited.
   Markov 1913 (20,000 letters of Eugene Onegin, 43% vowels) and Shannon 1948: IEEE Spectrum, "Andrey Markov and Claude Shannon built the first language generation models".
   Dartmouth: the 1955 proposal, quoted in Wikipedia "Dartmouth workshop". Perceptron, July 1958, 50 trials, headline: Cornell news, "Professor's perceptron paved the way for AI".
   Turing 1950 "Computing machinery and intelligence". Winters and expert systems: IBM, "The history of AI". */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,cast,person,tiles}=School.K,GR="#2f8f3c";
/* Markov's grid: real vowels and consonants of a line of text, counted */
const TXT="myunclewhatsaworthymanfallingilljustlikethatwellhemadehimselfrespectedtherehecouldnthavechosenbetterandiknow",VOW=/[aeiouy]/;
const grid=D("gr",g=>{const N=80;g.innerHTML=range(N,i=>{const v=VOW.test(TXT[i]),x=380+(i%10)*50,y=150+(i/10|0)*56;return`<g class="c"><rect class="b" x="${x-23}" y="${y-25}" width="46" height="50" rx="6" fill="#fff" ${S(3)}/>${t(x,y+15,TXT[i],44)}</g>`}).join("")+t(1050,150,"Vowels",50,C.brick)+G("n",t(1050,250,"",96,C.brick,"middle","nv"))+t(1050,370,"The rest",50,"#2a7fb8")+t(1050,470,"",96,"#2a7fb8","middle","nc");const b=qa(g,"b"),[nv,nc]=q(g,"nv","nc");return(s,TT,m)=>{const v=m("go"),k=v<0?0:Math.min(N,Math.floor(v/.075));let a=0;b.forEach((r,i)=>{const w=VOW.test(TXT[i]);if(i<k&&w)a++;r.setAttribute("fill",i<k?w?"#ffc2c2":"#cfe4ff":"#fff")});nv.textContent=a;nc.textContent=k-a}});
const swing=D("sw",g=>{const w=["vowel","other"],K=[[480,300],[1080,300]];g.innerHTML=K.map(([x,y],i)=>dot(x,y,96,i?"#cfe4ff":"#ffc2c2",7)+t(x,y+16,w[i],50)).join("")+arrow(585,260,966,260,C.purple,13)+arrow(975,345,594,345,C.purple,13)+t(780,220,"usually swaps",48,C.purple)+`<g class="k">${dot(0,0,24,C.yellow,6)}</g>`;const[k]=q(g,"k");return(s)=>{const T=s*1.1,i=Math.floor(T),p=e(T-i,.7),a=i%2,x0=K[a][0],x1=K[1-a][0];tr(k,mix(x0,x1,p),420+Math.sin(p*Math.PI)*-10,0,1)}});
const shan=D("sh",g=>{const R=[["Any letters","XFOML RXKHRJFFJUJ"],["Common letters more often","OCRO HLI RGWR NMIELWIS"],["Whole words, in likely pairs","THE HEAD AND IN FRONTAL ATTACK"]];g.innerHTML=R.map(([a,b],i)=>`<g class="r">${t(770,130+i*166,a,46,C.yellow)}${box(360,152+i*166,820,84,"#fff",14,5)}${t(770,210+i*166,b,46)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((n,i)=>op(n,m("r"+i)*3))});
const card=(x,y,name,yr,c,shirt,skin)=>at(x,y,box(-150,-180,300,350,c,20,6)+at(0,76,School.K.person(shirt,skin),1.5)+t(0,140,name,48)+t(0,-124,yr,48,C.brick));
const summer=D("su",g=>{g.innerHTML=G("p",range(10,i=>at(410+i*84,520,School.K.person([C.purple,C.red,C.blue,C.green,C.orange][i%5],["#ffd9b0","#e8b88a","#ffe4c4"][i%3]),1)).join(""))+G("c",box(420,130,720,190,"#fff",18,6)+t(780,206,"The plan for 1956",50,C.brick)+t(780,280,"10 people, 2 months",60))+G("s",t(780,600,"A machine that can learn anything",50));const[p,c,s]=q(g,"p","c","s");return(x,TT,m)=>{op(c,m("c")*3);op(s,m("s")*3)}});
const perc=D("pe",g=>{g.innerHTML=box(960,170,240,330,"#8a97bd",16,7)+range(5,i=>range(3,j=>`<circle class="l" cx="${1010+j*70}" cy="${220+i*48}" r="14" ${S(4)}/>`).join("")).join("")+t(1080,560,"The perceptron",46)+`<g class="cd">${box(-110,-70,220,140,"#fff3c9",10,5)}<rect class="mk" y="-44" width="44" height="88" fill="${ink}"/></g>`+t(560,560,"",60,ink,"middle","an")+t(560,160,"",50,C.brick,"middle","n");const[cd,mk,an,n]=q(g,"cd","mk","an","n"),l=qa(g,"l");return(s,TT,m)=>{const v=m("go"),k=v<0?0:Math.floor(v/1.1),p=v<0?0:cl((v-k*1.1)/.7),L=rnd(k*5+2)>.5,num=[1,8,19,31,44,50][Math.min(5,k)],right=k>=3||rnd(k*3)>.6;tr(cd,mix(430,760,e(p)),340,0,1);mk.setAttribute("x",L?-90:46);n.textContent=v<0?"":`Try ${num}`;an.textContent=v>=0&&p>.8?(right===L?"Left!":"Right!")+(right?" ✓":" ✗"):"";l.forEach((x,i)=>x.setAttribute("fill",rnd(i*7+Math.floor(TT*4))>.5?C.yellow:"#4a5578"))}});
const temp=D("tw",g=>{const E=[[1950,"Turing",.5],[1956,"The summer",.85],[1974,"",.08],[1983,"",.78],[1989,"",.1],[2000,"",.4],[2012,"",.95]],X=y=>370+(y-1948)*12.6,Y=v=>520-v*330,F=y=>{for(let i=0;i<E.length-1;i++)if(y<=E[i+1][0]){const p=cl((y-E[i][0])/(E[i+1][0]-E[i][0]));return mix(E[i][2],E[i+1][2],e(p))}return .95};g.innerHTML=line([[350,540],[1220,540]],ink,6)+t(520,120,"Hope and money",48,C.brick)+[1956,1974,1989,2012].map(y=>t(X(y),598,y,44)).join("")+`<path class="p" fill="none" ${S(11,C.red)}/>`+[1974,1989].map((y,i)=>`<g class="w">${at(X(y),400,range(6,k=>`<path d="M0 0V-46M-12-34L0-24 12-34" ${S(6,"#4aa3df")} transform="rotate(${k*60})"/>`).join(""))}</g>`).join("");const[p]=q(g,"p"),w=qa(g,"w");return(s,TT,m)=>{const v=m("go"),end=v<0?1950:mix(1950,2012,cl(v/9));p.setAttribute("d","M"+School.K.pts(range(80,i=>{const y=mix(1950,end+.01,i/79);return[X(y),Y(F(y))]})));w.forEach((n,i)=>op(n,(end-[1973,1988][i])*.8))}});
const pack=D("pk",g=>{g.innerHTML=["Lots of examples","Fast enough machines","Better designs"].map((s,i)=>`<g class="b">${box(420,170+i*140,720,104,["#ffe2b8","#cfe4ff","#e3f5c9"][i],20,6)}${t(780,238+i*140,s+"?",56)}</g>`).join("");const b=qa(g,"b");return(s,TT,m)=>b.forEach((n,i)=>op(n,(m("b")-i*.7)*3))});
School.lesson({id:"ai-history",who:"quill",pip:"Pip was at the end of the row at the summer meeting.",
 goals:["How a poem and a pencil started it all in 1913","What people promised in the 1950s","Why AI had two long winters"],
 words:[["Markov chain","Guessing what comes next using only the last thing you saw."],["Turing test","Alan Turing's idea of 1950: chat by typing, and see whether you can tell a machine from a person."],["Perceptron","A learning machine of the 1950s that adjusted its own settings when it was wrong."],["AI winter","A time when promises were broken, and most of the money and interest went away."]],
 boss:["People had the ideas by 1960. What was missing for the next fifty years?","Three things. Enough examples to learn from, which mostly arrived with the internet. Machines fast enough to get through them, which came from chips made for video games. And better designs for learning machines. Any one of them alone wasn't enough, as the next lesson shows."],
 next:{place:"tech",text:"Turn letters into secret codes at the Tech Tower."},
 scenes:[
 {title:"A poem and a pencil",bg:"paper",host:"quill",items:[P("ti",780,70,"The idea that waited",70),grid],beats:[
  {say:"A poem, a pencil, and a very patient person. The year is 1913. Andrey Markov, a mathematician, sits down with a long poem, and he doesn't read it.",show:["gr@=sits"]},
  {say:"He counts it. Vowel, or not a vowel? Twenty thousand letters, by hand. We'll just do eighty.",mark:["go@=counts"],sfx:["tick@=counts"],dur:9},
  {say:"Counting letters sounds like a very dull hobby. But he noticed something."}]},
 {title:"What comes next",bg:"paper",host:"quill",items:[swing],beats:[
  {say:"The letters aren't random. After a vowel, you usually get something that isn't a vowel. And after that, a vowel is much more likely."},
  {say:"So if you know this letter, you can make a decent guess at the next one. Remember that. It's going to turn out to be very important.",act:["hop@=Remember"]}]},
 {title:"A machine that writes nonsense",bg:"board",host:"quill",items:[shan],beats:[
  {say:"In 1948, Claude Shannon turned that round. If you can guess what comes next, you can write. Letters picked at random look like this.",mark:["r0@=Letters"]},
  {say:"Pick the common letters more often, and you can almost say it out loud.",mark:["r1@=common"],sfx:["tick@=common"]},
  {say:"Now use whole words, and pick each one by looking at the word before it. The head and in frontal attack. It means nothing. But it sounds like English!",mark:["r2@=whole words"],sfx:["ding@=sounds"],act:["spin@=sounds"]}]},
 {title:"A summer of big promises",bg:"paper",host:"quill",items:[A("tu",780,330,card(0,0,"Turing","1950","#e3f5c9",C.blue)),summer,School.K.pip(1220,512,.5)],beats:[
  {say:"Two years later, Alan Turing asks: can machines think? His suggestion is to build one like a child, and teach it.",show:["tu@=Alan"]},
  {say:"Then, in 1956, a group of scientists plan a summer meeting. Ten people, for two months. And they give their subject a name. Artificial intelligence.",hide:["tu@0"],show:["su@=group","pip@=group"],mark:["c@=Ten"],sfx:["ding@=Artificial"]},
  {say:"They believed that every part of learning could be described so exactly that a machine could copy it. They hoped to make real progress in one summer.",mark:["s@=every part"]},
  {say:"It was a very good meeting. It was not quite enough time.",act:["shake@=not quite"]}]},
 {title:"It taught itself left from right",bg:"paper",host:"quill",items:[perc],beats:[
  {say:"In 1958, Frank Rosenblatt showed off the perceptron. You feed it cards with a mark on the left, or on the right. At first, it just guesses.",mark:["go@=At first"]},
  {say:"Whenever it's wrong, it adjusts itself a little. After fifty tries, it had taught itself the difference between left and right.",dur:9,sfx:["ding@=taught itself"]},
  {say:"The newspapers went wild. One magazine called it the first serious rival to the human brain. It could tell left from right."}]},
 {title:"Two long winters",bg:"paper",host:"quill",items:[temp],beats:[
  {say:"And that's how the trouble starts. Watch the hope and the money. Up they go, with the promises.",mark:["go@=Up they go"],dur:6},
  {say:"Then the machines don't deliver, and nearly everybody stops paying. People call that an AI winter. The first came in the nineteen seventies.",sfx:["whoosh@=winter"]},
  {say:"In the eighties, programs built from thousands of expert rules became big business. They were expensive to look after, and they broke easily. So came a second winter.",sfx:["whoosh@=second"]},
  {say:"All that time, a few stubborn people carried on with machines that learn. They were right. They were just early."}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),pack],beats:[
  {say:"So by 1960 we had guessing the next letter, and machines that learn from mistakes. Those are two of the biggest ideas in AI today.",show:["boss@0"],sfx:["ding@=biggest"]},
  {say:"Here's the boss question. If the ideas were already there, what was missing for fifty years?"},
  {call:true,x:780,y:330},
  {say:"Was it examples? Faster machines? Better designs? Next time, we'll find a door with three locks on it.",mark:["b@=examples"]}]}]});
}
