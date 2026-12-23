/* A5. What does "it" mean? The trophy sentence is from the Winograd Schema Challenge (Levesque, Davis & Morgenstern 2012).
   A published test used a trained model's attention to answer such questions, and it was right about 60% of the time on the main set, where a coin toss gives 50% (Klein & Nabi 2019, arxiv 1905.13497).
   The threads here are drawn by hand to show the idea, and the narration says so. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const trophy=(k=1)=>`<g transform="scale(${k})"><path d="M-70-70q-50 0-40 40 10 36 56 34M70-70q50 0 40 40-10 36-56 34" fill="none" ${S(12,"#e0a800")}/><path d="M-74-90H74q0 100-50 120v26h26v28h-100v-28h26V30q-50-20-50-120z" fill="${C.yellow}" ${S(6)}/><path d="M-10-50l10-20 10 20 22 2-16 15 5 22-21-11-21 11 5-22-16-15z" fill="#fff" ${S(3)}/></g>`,
 caseA=(k=1)=>`<g transform="scale(${k})"><path d="M-34-70v-26h68v26" fill="none" ${S(12)}/><rect x="-120" y="-70" width="240" height="150" rx="16" fill="#a0673a" ${S(6)}/><path d="M-76-70V80M76-70V80" ${S(10,"#6f4522")}/></g>`;
const L1=["The","trophy","didn't","fit","in","the","suitcase"],L2=["because","it","was","too"];
const sent=(id,mode)=>D(id,g=>{const a=tiles(L1,780,390,{size:46,gap:8,pad:16}),b=tiles([...L2,"small"],780,560,{size:46,gap:8,pad:16}),it=b.pos[1],tp=a.pos[1],sc=a.pos[6],cur=(p,c,w,cls)=>`<path class="${cls}" d="M${it.x} 522Q${(it.x+p.x)/2} 470 ${p.x} 430" fill="none" ${S(w,c)}/>`;
 g.innerHTML=at(560,190,trophy(1.05))+at(1010,220,caseA(1.05))+a.pos.map((p,i)=>i===1||i===6?"":cur(p,"#d9cfb0",4,"th")).join("")+cur(tp,C.orange,14,"tt")+cur(sc,C.orange,14,"ts")+a.svg+b.svg+`<rect x="${it.x-it.w/2}" y="${it.y-it.h/2}" width="${it.w}" height="${it.h}" rx="12" fill="none" class="ir" ${S(8,C.purple)}/>`;
 const[tt,ts,ir]=q(g,"tt","ts","ir"),th=qa(g,"th"),tl=qa(g,"tl"),last=tl[tl.length-1],tx=last.querySelector("text"),rc=last.querySelector("rect"),A0=tl[1].querySelector("rect"),A1=tl[6].querySelector("rect");
 return(s,TT,m)=>{const sm=m("sm")>=0,go=m("go"),c0=go<0?0:sm?1-e(m("sm"),.6):e(go,.6),c1=go<0||!sm?0:e(m("sm"),.6);tx.textContent=sm?"small":"big";rc.setAttribute("fill",sm?"#ffd9d9":"#fff");op(tt,c0);op(ts,c1);th.forEach(x=>op(x,go*2));A0.setAttribute("fill",c0>.5?C.yellow:"#fff");A1.setAttribute("fill",c1>.5?C.yellow:"#fff");op(ir,go<0?.5+.5*Math.sin(TT*5):1)}});
const bank=D("bk",g=>{const R=[["We","had","a","picnic","on","the","bank"],["She","paid","the","money","into","the","bank"]].map((w,i)=>tiles(w,780,170+i*330,{size:46,gap:8,pad:16,fill:j=>j===6?C.yellow:"#fff"})),K=[3,3];g.innerHTML=R.map((r,i)=>`<g class="r">${r.svg}<path class="l" d="M${r.pos[6].x} ${r.pos[6].y+40}Q${(r.pos[6].x+r.pos[K[i]].x)/2} ${r.pos[6].y+120} ${r.pos[K[i]].x} ${r.pos[6].y+40}" fill="none" ${S(12,C.orange)}/>${t(780,r.pos[0].y+166,i?"a place for money":"the side of a river",50,i?"#2a7fb8":GR,"middle","m")}</g>`).join("");const r=qa(g,"r"),l=qa(g,"l"),mm=qa(g,"m");return(s,TT,m)=>r.forEach((x,i)=>{op(x,m("r"+i)*3);op(l[i],m("l"+i)*3);op(mm[i],m("l"+i)*3)})});
const party=D("py",g=>{const w=["crab","ran","sea","it","fast","boat"],R=205,cx=780,cy=345,P0=range(6,i=>[cx+R*1.45*Math.cos(i*Math.PI/3-Math.PI/2),cy+R*Math.sin(i*Math.PI/3-Math.PI/2)]);g.innerHTML=range(6,i=>range(6,j=>i<j?`<path class="e e${i}${j}" d="M${P0[i][0]} ${P0[i][1]}L${P0[j][0]} ${P0[j][1]}" ${S(5,"#e2d3a4")}/>`:"").join("")).join("")+P0.map(([x,y],i)=>`<g class="n">${dot(x,y,66,"#fff",6,'class="c"')}${t(x,y+16,w[i],46)}</g>`).join("");const es=qa(g,"e"),cs=qa(g,"c");return(s,TT)=>{const k=Math.floor(TT/1.1)%6;cs.forEach((c,i)=>c.setAttribute("fill",i===k?C.yellow:"#fff"));let n=0;range(6,i=>range(6,j=>{if(i<j){const x=es[n++],on=i===k||j===k;x.setAttribute("stroke",on?C.orange:"#e2d3a4");x.setAttribute("stroke-width",on?6+10*rnd(i*7+j*3):4)}}))}});
const layers=D("ly",g=>{const R=[["Who does “it” mean?","#cfe4ff"],["What sort of story is this?","#e3f5c9"],["So what fits next?","#ffe2b8"]];g.innerHTML=R.map(([s,c],i)=>`<g class="r">${box(410,470-i*160,740,110,c,18,6)}${t(780,542-i*160,s,52)}${i<2?arrow(780,466-i*160,780,424-i*160,ink,10):""}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const reply=D("rp",g=>{g.innerHTML=box(450,190,740,100,"#cfe4ff",22,6)+t(820,256,"What should I have for tea?",50)+G("a",box(450,330,740,250,"#fff",22,6)+["What should I have for lunch?","What should I have for a snack?","Why is tea called tea?"].map((s,i)=>t(820,396+i*70,s,46)).join(""));const[a]=q(g,"a");return(s,TT,m)=>op(a,m("a")*3)});
School.lesson({id:"ai-it",who:"quill",pip:"Pip was hiding behind the suitcase.",
 goals:["Why tiny words are hard for a machine","The idea called attention","How every word can look back at every other word"],
 words:[["Attention","A way for each word to look at the others, and take the most from the ones that matter to it."],["Context","Everything around a word that helps you work out what it means."]],
 boss:["A great word guesser might answer your question with more questions. How do you turn it into a helper?","You keep teaching it. First you show it thousands of good questions with good answers, written by people. Then you let people compare its answers and say which one is better, and it learns from that. The next lesson sends a machine through all three stages."],
 next:{place:"tech",text:"Crack some codes by looking at the letters around them."},
 scenes:[
 {title:"A very small word",bg:"paper",host:"quill",items:[sent("s0",0),School.K.pip(1180,150,.55)],beats:[
  {say:"It. Two letters. You use it all day long, and you never look it up. So here's a sentence for you.",hide:["pip@0.2"]},
  {say:"The trophy didn't fit in the suitcase because it was too big. What was too big? The trophy, or the suitcase?"},
  {call:true,x:785,y:150}]},
 {title:"One word changes everything",bg:"paper",host:"quill",items:[sent("s1",1)],beats:[
  {say:"The trophy, of course. You looked back, and picked the right word. These threads show how much each word helps. The thick one matters most.",mark:["go@=looked back"],sfx:["ding@=trophy"]},
  {say:"Now watch. I'll change just one word. The trophy didn't fit because it was too small.",mark:["sm@=small"],sfx:["whoosh@=small"]},
  {say:"The thread jumps across! Now it's the suitcase. The word it hasn't changed at all. Its meaning came from the words around it.",act:["hop@=jumps"]},
  {say:"I drew these threads by hand, to show you the idea. In a real machine, they come out of a sum. We'll do that sum ourselves, down in The Deep."}]},
 {title:"Words borrow their meaning",bg:"paper",host:"quill",items:[bank],beats:[
  {say:"Plenty of words do this. We had a picnic on the bank. Look back, find picnic, and it's the side of a river.",mark:["r0@=We had","l0@=find picnic"],sfx:["tick@=find picnic"]},
  {say:"She paid the money into the bank. Look back, find money, and it's a completely different place. You wouldn't want a picnic there.",mark:["r1@=She paid","l1@=find money"],sfx:["tick@=find money"]},
  {say:"So a machine can't just keep a dictionary, with one meaning for each word. It has to look around."}]},
 {title:"Everybody looks at everybody",bg:"paper",host:"quill",items:[party],beats:[
  {say:"That looking around is called attention. Every word asks the same question. Which of you others matter to me?"},
  {say:"Then it takes a lot from the words that matter, and hardly anything from the rest. Every word does this, at the same moment."},
  {say:"It's like a party where everybody can hear everybody else, but each guest listens hardest to the few people talking about their favourite thing.",act:["spin@=favourite"]}]},
 {title:"Then they do it again",bg:"paper",host:"quill",items:[layers],beats:[
  {say:"Once is not enough. The first time round, a word might sort out who it means.",mark:["r0@=sort out"]},
  {say:"Now it knows a bit more. So everybody looks again, and works out something bigger. A real machine does this dozens of times, one layer on top of another.",mark:["r1@=something bigger"],sfx:["tick@=something bigger"]},
  {say:"At the top, there's enough in there to score the next word. That's how it follows a story, and still guesses only one word at a time.",mark:["r2@=score"],sfx:["ding@=score"]},
  {say:"I've made it sound very tidy. In real ones, the layers share the jobs out in ways that people are still trying to untangle."}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),reply],beats:[
  {say:"So we've got a machine that's read a mountain of writing, and follows a story beautifully. Let's ask it for some help.",show:["boss@0"]},
  {say:"What should I have for tea? And it writes: what should I have for lunch? What should I have for a snack? Why is tea called tea?",mark:["a@=And it writes"],sfx:["wrong@=lunch"]},
  {say:"It isn't being rude. It's seen lists of questions like that, so it carried on with the list!",act:["shake@=rude"]},
  {say:"Here's the boss question. How would you turn a brilliant word guesser into a helper?",sfx:["ding@=boss question"]},
  {call:true,x:310,y:120}]}]});
}
