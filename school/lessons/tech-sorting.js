/* T5. Sorting showdown. Selection sort makes n(n-1)/2 comparisons: 1,000,000 -> 499,999,500,000. Merge sort makes about n log2 n: 1,000,000 x 20 = 20 million.
   The race runs both methods for real, at one comparison per tick each. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const N=24,DECK=(()=>{const a=range(N,i=>i+1);for(let i=N-1;i>0;i--){const j=Math.floor(rnd(i*7+3)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a})();
/* every entry is [cards, looking at, being compared, finished up to] after one comparison */
const slow=(()=>{const a=[...DECK],o=[[[...a],-1,-1,0]];for(let i=0;i<N-1;i++){let b=i;for(let j=i+1;j<N;j++){if(a[j]<a[b])b=j;o.push([[...a],j,b,i])}[a[i],a[b]]=[a[b],a[i]]}o.push([[...a],-1,-1,N]);return o})();
const fast=(()=>{const a=[...DECK],o=[[[...a],-1,-1,0]];const go=(l,r)=>{if(r-l<2)return;const m=(l+r)>>1;go(l,m);go(m,r);const L=a.slice(l,m),R=a.slice(m,r);let i=0,j=0,k=l;while(i<L.length&&j<R.length){const x=L[i]<=R[j]?L[i++]:R[j++];a[k++]=x;const rest=[...L.slice(i),...R.slice(j)];rest.forEach((v,z)=>a[k+z]=v);o.push([[...a],k-1,k,0])}};go(0,N);o.push([[...a],-1,-1,N]);return o})();
const bars=(y,h,cls)=>`<g class="${cls}">${range(N,i=>`<rect class="b" x="${420+i*32}" width="26" rx="3" ${S(3)}/>`).join("")}</g>`;
const paint=(els,st,y,h)=>els.forEach((b,i)=>{const v=st[0][i]/N*h;b.setAttribute("y",(y-v).toFixed(1));b.setAttribute("height",v.toFixed(1));b.setAttribute("fill",i===st[1]?C.brick:i===st[2]?C.yellow:i<st[3]?C.green:"#9fb4e6")});
const race=D("rc",g=>{g.innerHTML=t(420,128,"Bolt: find the smallest, again and again",44,ink,"start")+bars(330,170,"s")+t(1186,370,"",44,C.brick,"end","sc")+t(420,428,"Pixel: split, then merge",44,ink,"start")+bars(630,170,"f")+t(1186,674,"",44,C.brick,"end","fc")+`<path d="M410 332H1194M410 632H1194" ${S(5)}/>`;const s1=[...g.querySelectorAll(".s .b")],f1=[...g.querySelectorAll(".f .b")],sc=g.querySelector(".sc"),fc=g.querySelector(".fc");return(s,TT,m)=>{const v=m("go"),k=v<0?0:Math.floor(v*12),a=Math.min(k,slow.length-1),b=Math.min(k,fast.length-1);paint(s1,slow[a],330,170);paint(f1,fast[b],630,170);sc.textContent=(a===slow.length-1?"Done! ":"")+Math.min(a,slow.length-2)+" looks";fc.textContent=(b===fast.length-1?"Done! ":"")+Math.min(b,fast.length-2)+" looks"}});
const card=(n,c="#fff")=>`<rect x="-36" y="-50" width="72" height="100" rx="10" fill="${c}" ${S(5)}/>`+t(0,18,n,50);
/* pick the smallest */
const pick=D("pk",g=>{const v=[7,3,9,1,5];g.innerHTML=v.map(x=>`<g class="c">${card(x)}</g>`).join("")+G("ey",`<path d="M-26 0q26-26 52 0-26 26-52 0z" fill="#fff" ${S(5)}/>`+dot(0,0,9,ink,0))+t(800,610,"",50,C.brick,"middle","n");const cs=qa(g,"c"),ey=q(g,"ey")[0],n=g.querySelector(".n"),ord=[3,1,4,0,2];return(s,TT,m)=>{const w=m("go"),per=[2.1,1.7,1.3,.9,.5],st=[0,2.1,3.8,5.1,6];let round=-1;if(w>=0)round=st.filter(x=>w>=x).length-1;cs.forEach((c,i)=>{const k=ord.indexOf(i),u=w<0?0:e((w-st[k]-per[k]+.5)/.5);tr(c,mix(520+i*140,520+k*140,u),mix(250,480,u))});const left=range(5,i=>i).filter(i=>ord.indexOf(i)>=round),z=w<0?0:(w-st[Math.max(round,0)])/(per[Math.max(round,0)]-.5);const L=left[Math.min(left.length-1,Math.max(0,Math.floor(z*left.length)))];tr(ey,520+(L||0)*140,160);op(ey,w>=0&&w<6.4?1:0);n.textContent=w<0?"":"Looks: "+[4,7,9,10,10][Math.min(4,Math.max(0,round))]}});
/* merge two sorted piles */
const merge=D("mg",g=>{const L=[2,5,8,9],R=[1,4,6,7],o=[];let i=0,j=0;while(i<4||j<4){if(j>=4||(i<4&&L[i]<R[j]))o.push([0,i++]);else o.push([1,j++])}g.innerHTML=[L,R].map((a,s)=>a.map(x=>`<g class="c${s}">${card(x,s?"#d8f3ea":"#ffe6c9")}</g>`).join("")).join("")+t(800,140,"Only look at the front two",50)+G("h",`<rect x="-46" y="-60" width="92" height="120" rx="14" fill="none" ${S(8,C.brick)}/>`+`<rect class="h2" x="-46" y="-60" width="92" height="120" rx="14" fill="none" ${S(8,C.brick)}/>`);const cs=[qa(g,"c0"),qa(g,"c1")],hh=q(g,"h")[0],h2=g.querySelector(".h2");return(s,TT,m)=>{const v=m("go"),k=v<0?0:Math.floor(v/.75);let a=0,b=0;o.forEach(([s1,x],n)=>{const u=v<0?0:e((v-n*.75-.25)/.45);tr(cs[s1][x],mix(s1?900+x*84:460+x*84,485+n*90,u),mix(270,510,u));if(n<k)s1?b++:a++});op(hh,v>=0&&a<4&&b<4?1:0);tr(hh,460+a*84,270);h2.setAttribute("transform",`translate(${(900+b*84)-(460+a*84)} 0)`)}});
const tree=D("tr",g=>{const lv=[[8],[4,4],[2,2,2,2],[1,1,1,1,1,1,1,1]],row=(l,y)=>{const n=l.length,gap=n===1?0:n===2?60:n===4?34:20,tot=8*62+(n-1)*gap;let x=800-tot/2;return l.map(k=>{const r=range(k,i=>box(x+i*62+3,y,56,58,C.purple,8,4)).join("");x+=k*62+gap;return r}).join("")};g.innerHTML=[3,2,1,0].map((k,i)=>`<g class="k">${row(lv[k],190+i*105)}</g>`).join("")+t(800,660,"3 rounds for 8 cards",52,C.brick,"middle","n");const ks=qa(g,"k"),n=g.querySelector(".n");return(s,TT,m)=>{ks.forEach((k,i)=>op(k,i?(m("go")-i*1.1)*4:1));op(n,(m("go")-3.6)*4)}});
const table=D("tb",g=>{g.innerHTML=t(505,160,"Cards",50)+t(800,160,"Bolt's way",50)+t(1110,160,"My way",50)+[["10","45","about 30"],["1,000","about 500,000","about 10,000"],["1,000,000","500 billion","20 million"]].map((r,i)=>`<g class="k">${r.map((x,j)=>t([505,800,1110][j],270+i*110,x,[48,43,43][j],[ink,C.brick,"#1c8a63"][j])).join("")}</g>`).join("")+G("tm",t(505,600,"Time:",48)+t(800,600,"6 days",54,C.brick)+t(1110,600,"20 seconds",54,"#1c8a63"));const ks=qa(g,"k"),tm=q(g,"tm")[0];return(s,TT,m)=>{ks.forEach((k,i)=>op(k,m("k"+i)*4));op(tm,m("tm")*4)}});
School.lesson({id:"tech-sorting",who:"pixel",pip:"Pip was guarding the last card.",
 goals:["Two ways to sort a pile of cards","Why one of them falls apart when the pile gets big","How programmers compare methods without a stopwatch"],
 words:[["Selection sort","Find the smallest, put it first, and repeat with what's left."],["Merge sort","Split into small sorted piles, then join them up in order."],["Comparison","One look at two things to see which goes first."],["Scaling","How the work grows as the job gets bigger."]],
 boss:["When would the slow method be the better choice?","When the pile is tiny, or when it's nearly in order already. A simple method has no splitting and joining to organise, so it wins on short lists. Real sorting software mixes the two: it uses a clever method for the big pile, and a simple one for the last few cards."],
 next:{place:"tech",text:"Try some clever methods at Tech Tower."},
 scenes:[
 {title:"The showdown",bg:"lab",host:"pixel",items:[T("la",780,250,"1,000,000,000: 30 guesses",70),P("ti",780,170,"Sorting showdown",100),School.K.cast("bo","bolt",1040,560,1.5),A("cd",700,430,range(5,i=>at((i-2)*74,0,card([7,3,9,1,5][i]))).join(""),{in:"pop"})],beats:[
  {say:"For a billion numbers, you'd only need thirty guesses. It's just ten more than for a million. But that trick needs everything to be in order first.",show:["la@=thirty"]},
  {say:"So who puts it in order? Today, Bolt and I are having a race. We get the same cards, and we work at the same speed.",hide:["la"],show:["ti@=race","bo@=Bolt","cd@=cards"],sfx:["pop@=Bolt","pop@=cards"]},
  {by:"bolt",say:"I am ready. I will use the obvious method.",act:["hop@0.2"]},
  {say:"Good luck with that."}]},
 {title:"Bolt's way",bg:"paper",host:"pixel",items:[pick,School.K.cast("bo","bolt",330,280,.9)],beats:[
  {say:"Here's how Bolt does it. Look through all of the cards, and find the smallest. Put it at the front. Then look through what's left, and find the next smallest.",show:["pk@0.02","bo@0.02"],mark:["go@=Look"],dur:11},
  {say:"It works perfectly. And it's how most people would do it, if you handed them five cards.",act:["hop@=perfectly"]},
  {say:"But notice how much looking there is. Bolt has to check every single card, just to be sure of one."}]},
 {title:"Pixel's way",bg:"paper",host:"pixel",items:[merge],beats:[
  {say:"Here's my way. Suppose I've got two small piles, and each one is already in order. How do I join them up?",show:["mg@0.05"]},
  {say:"I only have to look at the front two. The smaller one goes next. Then I look at the front two again. I never have to search!",mark:["go@=front two"],sfx:["pop@=front two"],dur:8.5},
  {say:"That's called merging, and it's really quick. But where do I get two piles that are already in order?",act:["hop@=quick"]}]},
 {title:"Start with one",bg:"paper",host:"pixel",items:[tree,School.K.pip(1130,166,.5)],beats:[
  {say:"Here's the cheeky part. A pile with one card in it is always in order. So split everything into ones!",show:["tr@0.05","pip@=ones"],sfx:["pop@=ones"]},
  {say:"Then merge ones into twos. Merge twos into fours. Merge fours into eights. Every round, the piles double in size.",mark:["go@0.05"],dur:7.5,sfx:["pop@0.05","pop@0.3","pop@0.5","ding@0.75"]},
  {say:"You know about doubling. It means that you never need many rounds. A thousand cards only take ten."}]},
 {title:"Ready, steady, sort",bg:"paper",host:"pixel",items:[race,School.K.cast("bo","bolt",300,330,.8)],beats:[
  {say:"Twenty-four cards each. One look at a time, at exactly the same speed. Ready? Go!",show:["rc@0.02"],mark:["go@=Go"],sfx:["go@=Go"],dur:13},
  {say:"I'm done! And Bolt is still searching for the small ones.",sfx:["ding@0.05"],dur:10},
  {by:"bolt",say:"I am not slow. I am thorough.",dur:6}]},
 {title:"Now make it bigger",bg:"paper",host:"pixel",items:[table],beats:[
  {say:"With a few cards, it hardly matters. For ten cards, Bolt looks forty-five times, and I look about thirty.",show:["tb@0.02"],mark:["k0@=forty-five"],sfx:["pop@=forty-five"]},
  {say:"With a thousand cards, it's half a million looks against ten thousand.",mark:["k1@=half"],sfx:["pop@=half"]},
  {say:"And with a million cards, it's five hundred billion against twenty million.",mark:["k2@=five hundred"],sfx:["thud@=five hundred"]},
  {say:"Suppose we each do a million looks a second. Bolt would need almost six days. I'd be finished in twenty seconds.",mark:["tm@=six"],sfx:["ding@=twenty"],act:["spin@=twenty"]}]},
 {title:"Why it falls apart",bg:"board",host:"pixel",items:[T("a",780,200,"Bolt: twice the cards,",60,"#fff"),T("a2",780,280,"four times the work",60,C.yellow),T("b",780,420,"Pixel: twice the cards,",60,"#fff"),T("b2",780,500,"about twice the work",60,C.yellow)],beats:[
  {say:"Why such a huge gap? In Bolt's method, every card gets compared with nearly every other card. Double the cards, and you get four times the work.",show:["a@=Double","a2@=four times"],sfx:["thud@=four times"]},
  {say:"In mine, doubling the cards adds just one extra round of merging. So it's only a bit more than twice the work.",show:["b@=doubling","b2@=twice"],sfx:["ding@=twice"]},
  {say:"Programmers care about this more than about fast computers. A better method on an old laptop can beat a bad method on a supercomputer.",act:["hop@=beat"]}]},
 {title:"The boss question",bg:"boss",host:"pixel",items:[School.K.boss(),School.K.cast("bo","bolt",760,590,2.2)],beats:[
  {say:"Well played, Bolt. You can have the boss question.",show:["boss@=boss","bo@0.02"],sfx:["ding@=boss"]},
  {by:"bolt",say:"My method is called slow. But I do not think it is always the wrong choice.",act:["hop@=always"]},
  {by:"bolt",say:"When would the slow method be the better one?"},
  {call:true,x:1090,y:330},
  {say:"Here's a hint. Imagine sorting just three cards, and having to explain my whole method to somebody first."}]}]});
}
