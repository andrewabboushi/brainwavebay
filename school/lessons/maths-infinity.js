/* M10. Some infinities are bigger. Cantor 1874 and 1891 (the diagonal argument); Hilbert's hotel (lectures, 1924-25). New digit rule: 5, unless the digit is 5, then 6; that avoids the 0.4999... = 0.5 trap. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,person,cast}=School.K,PI=Math.PI;
const face=(r,c)=>dot(0,0,r,c,5)+dot(-r*.32,-r*.12,r*.1,ink,0)+dot(r*.32,-r*.12,r*.1,ink,0)+`<path d="M${-r*.34} ${r*.28}q${r*.34} ${r*.3} ${r*.68} 0" fill="none" ${S(4)}/>`,PC=[C.purple,C.orange,C.green,C.blue,C.pink,C.yellow];
const cups=D("cu",g=>{g.innerHTML=range(7,i=>`<g class="s">${`<ellipse rx="54" ry="16" fill="#dfe6f5" ${S(5)}/>`}</g>`).join("")+range(7,i=>`<g class="c"><path d="M-34-46H34L26 0H-26z" fill="${PC[i%6]}" ${S(5)}/><path d="M34-38q24 4 2 26" fill="none" ${S(6)}/></g>`).join("");const s0=qa(g,"s"),c0=qa(g,"c");return(s,TT,m)=>{const u=e(m("pair"),1.4);s0.forEach((x,i)=>tr(x,mix(420+rnd(i)*330,400+i*125,u),mix(190+rnd(i+9)*330,400,u)));c0.forEach((x,i)=>tr(x,mix(850+rnd(i+4)*340,400+i*125,u),mix(200+rnd(i+30)*330,396,u)))}});
/* the endless hotel. Rooms carry on off the right-hand side. */
const hotel=(id,bus)=>D(id,g=>{const W=112,X=i=>372+i*W;g.innerHTML=win(310,60,970,620,`<path d="M316 170H1400V500H316z" fill="#fff" ${S(7)}/><path d="M300 170L340 104H1400V170z" fill="${C.brick}" ${S(6)}/>`+t(790,152,"Hotel Infinity",44,"#fff")+range(9,i=>box(X(i)-44,280,88,216,"#ffe9b8",8,5)+t(X(i),258,i+1,46)).join("")+G("o","")+range(22,i=>`<g class="g">${face(33,PC[i%6])}</g>`).join("")+range(bus?11:1,i=>`<g class="n">${face(33,C.red)}</g>`).join(""))+t(790,576,"",50);const gs=qa(g,"g"),ns=qa(g,"n"),tx=g.querySelector(":scope>text");return(s,TT,m)=>{const a=m("mv"),b=m("in");gs.forEach((x,i)=>{const u=e(a-Math.min(i,9)*.05,1.3),j=bus?2*i+1:i+1;tr(x,mix(X(i),X(j),u),400-Math.abs(Math.sin(u*PI*(bus?i+1:1)))*(u<1?24:0))});ns.forEach((x,i)=>{const u=e(b-i*.18,1);op(x,m("ar")*3);tr(x,mix(345+i*92,X(bus?2*i:0),u),mix(626,400,u))});tx.textContent=a>0?(bus?"Room n moves to room 2n":"Room n moves to room n + 1"):"Every room is full"}});
const evens=D("ev",g=>{const X=i=>400+i*106;g.innerHTML=win(330,80,950,480,range(9,i=>`<g class="p">${dot(X(i),190,42,C.blue,5)+t(X(i),206,i+1,46)+arrow(X(i),244,X(i),376,ink,6)+dot(X(i),424,42,C.yellow,5)+t(X(i),440,2*i+2,46)}</g>`).join(""));const p=qa(g,"p");return(s,TT,m)=>p.forEach((x,i)=>op(x,(m("go")-i*.25)*4))});
const grid=D("gr",g=>{const z=88,X=c=>450+c*z,Y=r=>130+r*z,ord=[];for(let d=0;d<12;d++)for(let k=0;k<=d;k++){const r=d%2?k:d-k,c=d-r;ord.push([X(c),Y(r)])}g.innerHTML=win(340,60,940,560,`<path class="sn" fill="none" ${S(12,"#ffb4a8")}/>`+range(6,r=>range(10,c=>t(X(c),Y(r)-8,c+1,34)+line([[X(c)-17,Y(r)+1],[X(c)+17,Y(r)+1]],ink,4)+t(X(c),Y(r)+32,r+1,34)).join("")).join(""));const sn=q(g,"sn")[0];return(s,TT,m)=>{const v=m("sn"),k=v<0?0:cl(v*4.2,0,ord.length-1.01),i=Math.floor(k),f=k-i,p=ord.slice(0,i+1);if(v>0)p.push([mix(ord[i][0],ord[i+1][0],f),mix(ord[i][1],ord[i+1][1],f)]);op(sn,v*3);sn.setAttribute("d","M"+School.K.pts(p))}});
const DG=range(6,i=>range(8,j=>i===2&&j===2?5:Math.floor(rnd(i*17+j*5+2)*10))),NW=DG.map((r,i)=>r[i]===5?6:5);
const diag=D("dg",g=>{const X=j=>640+j*66,Y=i=>126+i*66;g.innerHTML=range(6,i=>`<g class="r">${t(410,Y(i),(i+1)+".",44,"#8a93ab","start")+t(590,Y(i),"0.",52,ink,"end")+range(8,j=>t(X(j)-22,Y(i),DG[i][j],52)).join("")+t(X(8),Y(i),"…",48)}</g>`).join("")+range(6,i=>`<g class="d">${dot(X(i)-22,Y(i)-18,33,"none",7).replace(ink,C.brick)}</g>`).join("")+G("nl",box(396,540,800,86,"#fff1c9",16,6)+t(590,602,"0.",56,C.brick,"end"))+range(6,i=>`<g class="n">${t(X(i)-22,602,NW[i],56,C.brick)}</g>`).join("")+G("el",t(X(6)-22,602,"…",52,C.brick));const[r,d,n]=["r","d","n"].map(c=>qa(g,c)),[nl,el]=q(g,"nl","el");return(s,TT,m)=>{r.forEach((x,i)=>op(x,(m("li")-i*.35)*3));d.forEach((x,i)=>op(x,(m("di")-i*.45)*4));n.forEach((x,i)=>op(x,(m("nw")-i*.55)*4));op(nl,m("nw")*3);op(el,(m("nw")-3.4)*3)}});
const lines2=D("l2",g=>{g.innerHTML=line([[600,270],[920,270]],C.yellow,14)+line([[420,500],[1100,500]],C.blue,14)+t(760,240,"Short",48,"#fff")+t(760,470,"Long",48,"#fff");return()=>{}});
School.lesson({id:"maths-infinity",who:"numi",pip:"Pip was looking down from the roof of Hotel Infinity.",
 goals:["How to compare sizes without counting","Why a full endless hotel always has room","How to prove that some infinities are bigger than others"],
 words:[["Infinite","Never coming to an end."],["Pairing","Matching each thing in one group with exactly one thing in another."],["Countable","Able to be put in a list: first, second, third, and so on, with nothing missed out."],["Diagonal argument","Cantor's trick for building a number that isn't on a list."]],
 boss:["Are there more points on a long line than on a short one?","No, exactly the same! Put the short line above the long one, and pick a spot above them both where lines from their ends meet. Every straight line down from that spot crosses each of them once. That pairs every point on the short line with one point on the long line, and nobody's left out."],
 next:{place:"math",text:"Follow some patterns at Number Peaks."},
 scenes:[
 {title:"Bigger than endless?",bg:"board",host:"numi",items:[T("a",770,260,"30,031 = 59 × 509",84,"#fff"),P("ti",770,230,"Some infinities\nare bigger",92,C.yellow)],beats:[
  {say:"Did we always get a prime? No! After thirteen, Euclid's trick gives thirty thousand and thirty-one, and that's fifty-nine times five hundred and nine. Two new primes, though!",show:["a@=thirty thousand"],sfx:["ding@=fifty-nine"]},
  {say:"So the primes go on for ever. And so do the whole numbers. Which leads to a very cheeky question. Can one infinity be bigger than another?",hide:["a@=Which"],show:["ti@=Which"]}]},
 {title:"Comparing without counting",bg:"paper",host:"numi",items:[cups],beats:[
  {say:"We can't count to infinity, so we need another way to compare. Look at these cups and saucers. Are there the same number of each?"},
  {say:"Don't count! Just put a cup on every saucer. No cups left over, no empty saucers. So the numbers are equal, whatever they are.",mark:["pair@=put"],sfx:["whoosh@=put","ding@=equal"]},
  {say:"That's our rule. If you can pair two groups up perfectly, they're the same size. It works for cups. Let's see what it does to infinity."}]},
 {title:"The endless hotel",bg:"outside",host:"numi",items:[hotel("h1",0),School.K.pip(1100,92,.55)],beats:[
  {say:"Welcome to Hotel Infinity. It has a room for every whole number. One, two, three, and on for ever. And tonight, every single room is full."},
  {say:"Then somebody turns up at the front desk, tired, with a suitcase. Can we find them a room?",mark:["ar@=somebody"],sfx:["pop@=somebody"]},
  {call:true,x:1130,y:520},
  {say:"We can! Ask every guest to move up by one. Room one goes to room two. Room two goes to room three. There's always a next room.",mark:["mv@=move"],sfx:["whoosh@=move"]},
  {say:"And now room one is empty. In you go! Infinity plus one is still just infinity.",mark:["in@=In you"],sfx:["ding@=In you"],act:["hop@=In you"]}]},
 {title:"The endless bus",bg:"outside",host:"numi",items:[hotel("h2",1)],beats:[
  {say:"Then an endless bus arrives, with infinitely many passengers on board. Oh dear.",mark:["ar@=passengers"],sfx:["thud@=bus"]},
  {say:"It's no trouble. Ask every guest to double their room number. One goes to two. Two goes to four. Three goes to six.",mark:["mv@=double"],sfx:["whoosh@=double"],dur:7.5},
  {say:"Now all the odd rooms are free, and there are infinitely many of those. Everybody off the bus!",mark:["in@=Now"],sfx:["ding@=Everybody"]}]},
 {title:"Half is as big as the whole",bg:"paper",host:"numi",items:[evens],beats:[
  {say:"Do you see what we've just shown? Pair one with two, two with four, three with six. Nothing's left over on either side.",mark:["go@=Pair"],sfx:["tick@=Pair"]},
  {say:"So there are exactly as many even numbers as there are whole numbers!"},
  {say:"With infinity, a part can be as big as the whole thing. It feels wrong. But it's what the rule says."}]},
 {title:"What about fractions?",bg:"paper",host:"numi",items:[grid],beats:[
  {say:"Surely there are more fractions, then? Between any two of them, there's always another one. They're packed in everywhere."},
  {say:"But put them in a grid, and follow this path, up and down the diagonals. You'll reach every fraction in the end.",mark:["sn@=follow"],dur:9},
  {say:"That gives us a list. First, second, third, with nothing missed. And a list can be paired with the whole numbers. So even the fractions are the same size of infinity!",act:["shake@=even"]}]},
 {title:"One list too many",bg:"paper",host:"numi",items:[T("d1",780,240,"0.3333333333…",76),T("d2",780,350,"0.1415926535…",76),T("d3",780,460,"0.7182818284…",76),diag],beats:[
  {say:"So is every infinity the same? People thought so. Then Georg Cantor looked at decimals, the ones that go on for ever.",show:["d1@=decimals","d2@=go on","d3@=for ever"],hide:["dg@0"]},
  {say:"Suppose you'd listed every decimal between zero and one. A complete list, with nothing missing. I'm going to build one that you've missed.",hide:["d1@0","d2@0","d3@0"],show:["dg@0.02"],mark:["li@=listed"]},
  {say:"Go down the diagonal. Take the first digit of the first number, the second digit of the second number, and carry on.",mark:["di@=first digit"],sfx:["tick@=first digit","tick@=second digit"]},
  {say:"Now change every one of them. I'll write a five each time, unless it's a five already. Then I'll write a six.",mark:["nw@=change"],sfx:["pop@=five each"]},
  {say:"Is my new number on your list? It can't be the first one. The first digit's different. It can't be the second, because the second digit's different.",act:["hop@=new number"]},
  {say:"It's different from every number on the list, in at least one place. So the list was never complete. And that would happen to any list at all.",sfx:["ding@=never"]}]},
 {title:"A bigger infinity",bg:"space",host:"numi",items:[P("w",780,180,"Whole numbers\nEven numbers\nFractions",58,"#fff"),P("lt",780,390,"are fewer than",48,C.yellow),P("d",780,500,"All the decimals",84,C.brick)],beats:[
  {say:"So the decimals can't be listed. They can't be paired with the whole numbers. There are more of them. It really is a bigger infinity!",show:["w@=whole numbers","lt@=more","d@=bigger"],sfx:["ding@=bigger"]},
  {say:"Cantor didn't stop there. He proved that there's a bigger infinity than that, and a bigger one than that. The infinities never run out, either!",act:["spin@=never"]},
  {say:"Some people hated it. But the great David Hilbert called it a paradise, and said that nobody would ever throw us out of it."}]},
 {title:"Numbers with no name",bg:"paper",host:"numi",items:[T("a",780,210,"Everything you could ever write",50),T("b",780,290,"can be listed",60,"#2a7fb8"),T("c",780,420,"The decimals can't be listed",50),P("d",780,530,"Some numbers have no name",64,C.brick)],beats:[
  {say:"Here's my favourite part. Think of every sentence that anybody could ever write, and every computer program. You could put all of those in a list, with the shortest first.",show:["a@=sentence","b@=list"]},
  {say:"But the decimals don't fit in a list. So there must be numbers that no sentence will ever describe, and no computer can ever work out.",show:["c@=decimals","d@=must be"],sfx:["thud@=must be"]},
  {say:"In fact, nearly all of them are like that!"}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[School.K.boss(),lines2],beats:[
  {say:"A full hotel with room for everybody, and an infinity that's too big to list. Now, the boss question.",show:["boss@=boss"],hide:["l2@0"],sfx:["ding@=boss"]},
  {say:"Here's a short line, and here's a long line. Each one's made of points.",show:["l2@=short"]},
  {say:"Are there more points on the long one?"},
  {call:true,x:1150,y:300},
  {say:"Don't count. Try to pair them up."}]}]});
}
