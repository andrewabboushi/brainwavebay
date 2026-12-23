/* T11. The question no computer can answer. Turing, "On Computable Numbers", 1936 (he was 23 when he wrote it, 24 when it came out). Collatz from 27: 111 steps, highest 9,232; checked by computer
   for every start up to more than 2^68 (about 295 billion billion), never proved. The proof is the usual one: a program that asks the checker about itself, and does the opposite. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,pts}=School.K,PI=Math.PI,GR="#2f8f3c",BL="#2a7fb8";
const wheel=D("wh",g=>{g.innerHTML=box(480,170,600,340,"#1f2a44",24,7)+box(504,194,552,292,"#dff4ff",10,0)+range(12,i=>`<circle class="d" cx="${780+66*Math.cos(i*PI/6)}" cy="${318+66*Math.sin(i*PI/6)}" r="12" fill="${BL}"/>`).join("")+t(780,456,"Loading…",46);const d=qa(g,"d");return(s,TT)=>d.forEach((x,i)=>x.setAttribute("opacity",(1-(((TT*12-i)%12)+12)%12/12).toFixed(2)))});
/* two little programs, running */
const progs=D("pr",g=>{const card=(x,h,L,k)=>`<g class="p">${box(x,110,390,400,"#fff",16,6)}${box(x,110,390,70,k?"#ffd9d2":"#d9f5dc",16,6)}${t(x+195,160,h,46)}${L.map((l,i)=>t(x+30,248+i*62,l,44,ink,"start")).join("")}${t(x+195,470,"",54,k?C.brick:GR,"middle","o"+k)}</g>`;g.innerHTML=card(370,"Program one",["Start at 1","Add 1","Stop at 10"],0)+card(810,"Program two",["Say hello","Go back to","the start"],1);const p=qa(g,"p"),[a,b]=q(g,"o0","o1");return(s,TT,m)=>{op(p[0],m("a")*3);op(p[1],m("b")*3);const v=m("a"),w=m("b");a.textContent=v<.5?"":v>4.6?"10. Done!":String(1+Math.min(9,Math.floor((v-.5)/.45)));b.textContent=w<.3?"":"hello × "+(1+Math.floor((w-.3)*4))}});
/* start at 27: halve it if it's even, times three plus one if it's odd */
const CO=(()=>{const o=[27];while(o[o.length-1]!==1){const n=o[o.length-1];o.push(n%2?3*n+1:n/2)}return o})();
const collatz=D("cz",g=>{const X=i=>400+i*7.2,Y=n=>545-n*.045;g.innerHTML=G("ru",box(370,76,400,150,"#fff1c9",16,5)+t(570,134,"Even? Halve it",44)+t(570,196,"Odd? × 3, add 1",44))+line([[400,110],[400,545],[1220,545]],ink,6)+`<path class="l" fill="none" ${S(6,C.purple)}/>`+dot(0,0,12,C.yellow,4,'class="b"')+t(1120,170,"",80,C.brick,"middle","n")+t(810,612,"",46,ink,"middle","k");const[l,b,n,k]=q(g,"l","b","n","k");return(s,TT,m)=>{const v=m("go"),i=v<0?0:v<4?Math.min(6,Math.floor(v/.65)):Math.min(CO.length-1,6+Math.floor((v-4)*15));l.setAttribute("d","M"+pts([...CO.slice(0,i+1).map((c,j)=>[X(j),Y(c)]),[X(i)+.1,Y(CO[i])]]));b.setAttribute("cx",X(i));b.setAttribute("cy",Y(CO[i]));n.textContent=CO[i].toLocaleString("en-GB");k.textContent=i===0?"Start at 27":i===CO.length-1?"Step 111: it got to 1, so it stops":"Step "+i}});
const mach=(x,y,w,h,c,s)=>box(x,y,w,h,c,20,7)+t(x+w/2,y+62,s,52,"#fff");
const paper=(s,c="#fff")=>`<path d="M-66-80H40L66-54V80H-66z" fill="${c}" ${S(5)}/>`+range(3,i=>line([[-44,-30+i*24],[44-(i%2)*24,-30+i*24]],"#b6bfd3",6)).join("")+t(0,66,s,30);
const lamp=(x,y,s,c,k)=>`<g class="${k}">${dot(x,y,26,c,6)}${t(x+44,y+15,s,44,"#fff","start")}</g>`;
const check=D("ck",g=>{g.innerHTML=mach(590,150,440,330,C.purple,"The Checker")+box(560,286,60,120,ink,8,0)+lamp(660,310,"It stops",C.leaf,"y")+lamp(660,400,"It runs for ever",C.red,"n")+G("p",paper("program"))+t(810,570,"Always right. Never stuck.",50,C.brick);const[y,n,p]=q(g,"y","n","p");return(s,TT)=>{const c=TT%4.4,k=Math.floor(TT/4.4)%2,u=e(c,1.3);tr(p,mix(410,600,u),346,0,1-.55*e(c-.8,.6));op(p,c<1.35?1:0);const on=c>2;y.firstChild.setAttribute("fill",on&&!k?C.leaf:"#3d2f78");n.firstChild.setAttribute("fill",on&&k?C.red:"#3d2f78")}});
/* the troublemaker: asks the checker, then does the opposite */
const contra=D("co",g=>{g.innerHTML=G("outer",mach(440,90,720,470,C.brick,"Contrary"))+G("inn",box(500,190,290,200,C.purple,16,6)+t(645,244,"Checker",46,"#fff")+dot(556,296,18,C.leaf,5,'class="y"')+t(586,310,"stops",40,"#fff","start")+dot(556,350,18,C.red,5,'class="n"')+t(586,364,"for ever",40,"#fff","start"))+G("op",box(850,190,260,200,"#fff",16,6)+t(980,240,"Do the",44)+t(980,288,"opposite!",44)+t(980,356,"",50,C.brick,"middle","a")+arrow(796,290,846,290,"#fff",12))+t(800,500,"",50,"#fff","middle","s")+G("p",paper("Contrary","#ffe1dc"));const[outer,inn,o,y,n,a,st,p]=q(g,"outer","inn","op","y","n","a","s","p");return(s,TT,m)=>{op(outer,m("w")*3);op(inn,m("i")*3);op(o,m("o")*3);const f=m("f"),c1=m("c1"),c2=m("c2"),u=e(f,1.6);op(p,f>=0?(f<2.2?1:0):0);tr(p,mix(360,520,u),mix(420,300,u),0,1-.5*e(f-1.1,.6));const k=c2>=0?2:c1>=0?1:0;y.setAttribute("fill",k===1?C.leaf:"#3d2f78");n.setAttribute("fill",k===2?C.red:"#3d2f78");const v=k===2?c2:c1;a.textContent=k&&v>1?(k===1?"runs on…":"stops!"):"";st.textContent=k===0?"":k===1?"Checker said: it stops":"Checker said: it runs for ever"}});
const cross=D("cr",g=>{g.innerHTML=[["Checker says","Contrary does"],["“It stops”","runs for ever"],["“It runs for ever”","stops"]].map((r,i)=>`<g class="r">${box(360,110+i*130,400,106,i?"#fff":"#e4dcff",12,5)}${box(790,110+i*130,400,106,i?"#fff":"#ffe1dc",12,5)}${t(560,178+i*130,r[0],i?44:48)}${t(990,178+i*130,r[1],i?48:48,i?C.brick:ink)}</g>`).join("")+G("w",t(775,580,"Wrong both times!",72,C.brick));const r=qa(g,"r"),w=q(g,"w")[0];return(s,TT,m)=>{r.forEach((x,i)=>op(x,i?m("r"+i)*3:1));op(w,m("w2")*3)}});
const bug=D("bu",g=>{g.innerHTML=[["It's fine",C.leaf],["Found a bug",C.red],["Can't tell",C.yellow]].map(([s,c],i)=>`<g class="r">${dot(470,190+i*140,44,c,7)}${t(550,208+i*140,s,60,ink,"start")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,Math.max(.22,m("b"+i)*3)))});
School.lesson({id:"tech-halting",who:"pixel",pip:"Pip was sitting on top of the Checker.",
 goals:["Why it can be hard to tell slow from stuck","How to prove that a program can never exist","What impossible really means in computing"],
 words:[["Program","A list of steps for a computer to follow."],["Loop","A part of a program that repeats. Some loops never end."],["Halting problem","Deciding whether any program, given any input, will ever stop."],["Contradiction","When an idea leads to something that can't be true, so the idea must be wrong."]],
 boss:["Does this mean we can never prove that one particular program stops?","No! For lots of programs it's easy. A program that counts to ten obviously stops, and you can prove it. What Turing showed is that no single method works for every program that could ever be written. So you can solve plenty of cases one at a time, with a clever idea for each. You just can't build a machine that never needs a new idea."],
 next:{place:"tech",text:"Write a program of your own at the Tech Tower."},
 scenes:[
 {title:"Slow, or stuck?",bg:"paper",host:"pixel",items:[P("ov",780,240,"99% → 54%",110,C.brick),T("o2",780,360,"It learned the answers by heart",52),wheel,P("ti",745,90,"The question no computer can answer",52)],beats:[
  {say:"Why did my machine fail in real life? It had learned its examples by heart, instead of learning the idea. Or its examples weren't like the real world.",hide:["wh@0"],show:["ov@0.05","o2@=by heart"]},
  {say:"You know this one. The little wheel, going round and round. Is it still working, or is it stuck for ever? How long do you wait?",hide:["ov@0","o2@0"],show:["wh@0.02"],sfx:["tick@=wheel"]},
  {say:"Wouldn't it be lovely if the computer could just tell you? Well, today we're going to prove that it can't. Not ever. Not even the best computer that could possibly be built.",show:["ti@=prove"],sfx:["thud@=ever"]}]},
 {title:"Two easy ones",bg:"paper",host:"pixel",items:[progs],beats:[
  {say:"Let's start with two easy programs. The first one counts to ten, and stops. You can see that just by reading it.",mark:["a@=first"],sfx:["pop@=first"]},
  {say:"The second one says hello, and then goes back to the start. Hello. Hello. Hello. It'll never stop, and you can see that as well.",mark:["b@=second"],sfx:["pop@=second"],act:["hop@=Hello"]},
  {say:"So you can tell. Why shouldn't a computer? And you can't just run it and see. If it hasn't stopped after a year, it might stop tomorrow."}]},
 {title:"A tiny program that beats everybody",bg:"paper",host:"pixel",items:[collatz],beats:[
  {say:"Try this one. Pick a number. If it's even, halve it. If it's odd, multiply by three and add one. Stop when you get to one."},
  {say:"Start at twenty-seven, and off it goes. Up. Down. Way, way up. It climbs past nine thousand!",mark:["go@=Start"],sfx:["go@=Start"],dur:11.5},
  {say:"And after a hundred and eleven steps, it lands on one. So that one stops. But does it stop for every number you could start with?",sfx:["ding@=lands"]},
  {say:"Computers have checked hundreds of billions of billions of starting numbers. All of them stop."},
  {say:"But nobody has ever proved that they always will. It's three lines long, and it's beaten every mathematician on Earth.",act:["shake@=beaten"]}]},
 {title:"The dream machine",bg:"paper",host:"pixel",items:[check,School.K.pip(960,132,.55)],beats:[
  {say:"So here's the dream. We build a Checker. You give it any program, and it tells you whether that program will stop, or run for ever."},
  {say:"It has to work for every single program. It has to be right every time. And it's not allowed to get stuck itself. Could a clever enough person build one?"},
  {call:true,x:1155,y:330}]},
 {title:"Meet Contrary",bg:"paper",host:"pixel",items:[contra],beats:[
  {say:"Let's pretend that somebody has. Then I can use it to build a new program. I'll call mine Contrary, because it always does the opposite.",mark:["w@=Contrary"],sfx:["pop@=Contrary"]},
  {say:"Inside, there's a copy of the Checker. If the Checker says that a program stops, Contrary runs for ever. If it says that a program runs for ever, Contrary stops at once.",mark:["i@=copy","o@=Contrary runs"],sfx:["tick@=copy"]},
  {say:"There's nothing impossible about that. It's easy to write. And now for the naughty bit. I'm going to give Contrary a copy of itself.",mark:["f@=copy of"],sfx:["whoosh@=copy of"],act:["hop@=itself"]},
  {say:"The Checker looks at Contrary. Suppose it says: this one stops. Then Contrary does the opposite, and runs for ever. So the Checker was wrong.",mark:["c1@=Suppose"],sfx:["wrong@=wrong"]},
  {say:"So suppose it says: this one runs for ever. Then Contrary does the opposite, and stops. The Checker was wrong again!",mark:["c2@=suppose"],sfx:["wrong@=wrong again"],act:["shake@=wrong again"]}]},
 {title:"No way out",bg:"paper",host:"pixel",items:[cross],beats:[
  {say:"Look at that. Whatever the Checker says about Contrary, it's wrong.",mark:["r1@=Whatever","r2@=Contrary","w2@=wrong"],sfx:["thud@=wrong"]},
  {say:"But we said that the Checker was always right. The only thing we assumed was that it could exist."},
  {say:"So it can't! It isn't that nobody's been clever enough. There's nothing there to find."},
  {say:"It's a bit like this sentence: what I'm saying now is false. If it's true, it's false. If it's false, it's true. My circuits hurt.",act:["spin@=circuits"]}]},
 {title:"Before there were computers",bg:"board",host:"pixel",items:[T("a",780,180,"Alan Turing, 1936",72,C.yellow),T("b",780,290,"He imagined a machine",50,"#fff"),T("c",780,360,"that could follow any instructions,",50,"#fff"),T("d",780,430,"and then found what it could never do",50,"#fff")],beats:[
  {say:"Alan Turing worked this out in 1936, when he was in his early twenties. There weren't any computers like mine yet. He had to imagine one first.",show:["a@=Alan","b@=imagine"]},
  {say:"He pictured a simple machine that could follow any list of instructions.",show:["c@=any list"]},
  {say:"Every computer since then is really that same machine, only faster. And so they all have the same limit. Even me.",show:["d@=limit"],act:["hop@=Even me"]}]},
 {title:"So what do we do?",bg:"paper",host:"pixel",items:[bug],beats:[
  {say:"Does it matter? Yes! It means there'll never be a perfect bug finder, that takes any program and always gives the right answer."},
  {say:"But a tool doesn't have to be perfect. It can say: this is fine. Or: here's a bug.",mark:["b0@=fine","b1@=here"],sfx:["ding@=fine","wrong@=here"]},
  {say:"Or: I can't tell. It's only when you ban that last answer that it becomes impossible.",mark:["b2@=can't tell"],sfx:["pop@=can't tell"]},
  {say:"People use tools like that every day, to check aeroplanes, and banks, and phones. Knowing what's impossible tells you what to try instead."}]},
 {title:"The boss question",bg:"boss",host:"pixel",items:[School.K.boss(),A("o",560,390,box(-150,-110,300,220,"#fff",16,6)+t(0,-34,"Start at 1",42)+t(0,24,"Add 1",42)+t(0,82,"Stop at 10",42)),T("w",935,410,"Does it stop?",60,"#fff",{align:"start"})],beats:[
  {say:"One naughty little program, and the greatest dream in computing falls over. Boss time!",show:["boss@=Boss"],hide:["o@0","w@0"],sfx:["ding@=Boss"]},
  {say:"Here's one particular program. It's an ordinary one, sitting right in front of you.",show:["o@=program"]},
  {say:"Does Turing's proof mean that you can never be sure it stops?",show:["w@=sure"]},
  {call:true,x:1130,y:215},
  {say:"Listen carefully to the words. What's the difference between this program, and every program?"}]}]});
}
