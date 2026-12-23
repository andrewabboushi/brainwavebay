/* M5. The birthday surprise. P(no match for n people) = 365/365 x 364/365 x ...: 23 people 0.4927 (match 50.7%), 30: 70.6%, 50: 97.0%, 70: 99.9%.
   Pairs = n(n-1)/2: 23 -> 253. World Cup 2014: 16 of the 32 squads of 23 had a shared birthday (BBC News, June 2014).
   Boss: 1 - (364/365)^n passes one half at n = 253. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
const col=[C.red,C.blue,C.green,C.orange,C.purple,C.yellow,"#f15bb5","#4cc9f0"];
const head=(i,r)=>`<circle r="${r}" fill="${col[i%8]}" ${S(r>20?5:4)}/><circle cx="${-r*.34}" cy="${-r*.1}" r="${r*.12}" fill="${ink}"/><circle cx="${r*.34}" cy="${-r*.1}" r="${r*.12}" fill="${ink}"/><path d="M${-r*.3} ${r*.3}q${r*.3} ${r*.3} ${r*.6} 0" fill="none" ${S(r*.12)}/>`;
const prob=n=>1-range(n,i=>(365-i)/365).reduce((a,b)=>a*b,1);
/* people in a ring; every pair joined by a line */
const ring=(id,n,O,R,r,mi="in",mp="pairs")=>D(id,g=>{const p=range(n,i=>[O[0]+R*Math.sin(i*2*PI/n),O[1]-R*Math.cos(i*2*PI/n)]),L=[];for(let i=1;i<n;i++)for(let j=0;j<i;j++)L.push([i,j]);g.innerHTML=G("ls",L.map(([i,j])=>`<path class="l" d="M${p[i].map(v=>v.toFixed(1))}L${p[j].map(v=>v.toFixed(1))}" ${S(n>12?2.5:6,col[i%8])} opacity="0"/>`).join(""))+p.map((a,i)=>`<g class="h">${head(i,r)}</g>`).join("")+t(1010,300,"",60,ink,"start","n1")+t(1010,390,"",60,C.brick,"start","n2");const ls=qa(g,"l"),hs=qa(g,"h"),n1=g.querySelector(".n1"),n2=g.querySelector(".n2");
 return(s,TT,m)=>{const v=m(mi),w=m(mp),gap=n>12?.12:.7;let k=0;hs.forEach((h,i)=>{const u=v<0?0:cl((v-i*gap)*5);if(u>0)k++;op(h,u);tr(h,...p[i],0,.6+.4*e(u))});const T1=n>12?6:1.5,c=w<0?0:Math.min(L.length,Math.floor(cl(w/T1)*L.length+.001));ls.forEach((l,i)=>op(l,i<c?.75:0));n1.textContent=k+(k===1?" person":" people");n2.textContent=w<0?"":c+(c===1?" pair":" pairs")}});
/* a year as 365 squares; birthdays land one at a time until two share */
const days=[41,300,122,205,17,339,88,251,160,63,278,196,9,231,140,325,102,270,54,184,217,346,122];
const year=D("yr",g=>{const X=i=>390+(i%31)*27,Y=i=>150+(i/31|0)*36;g.innerHTML=range(365,i=>box(X(i),Y(i),23,30,"#fff",4,2)).join("")+days.map((d,i)=>`<g class="b">${at(X(d)+11,Y(d)+15,head(i,17))}</g>`).join("")+G("hit",dot(X(122)+11,Y(122)+15,34,"none",8).replace(/stroke="[^"]*"/,`stroke="${C.brick}"`))+t(800,640,"",56,ink,"middle","n");const bs=qa(g,"b"),h=q(g,"hit")[0],n=g.querySelector(".n");return(s,TT,m)=>{const v=m("go");let k=0;bs.forEach((b,i)=>{const u=v<0?0:cl((v-i*.32)*5);op(b,u);if(u>0)k++});const done=v>22*.32+.3;op(h,done?(Math.sin(TT*9)>-.4?1:.2):0);n.textContent=v<0?"One year, 365 days":done?`A match, with ${k} people!`:`${k} people`}});
/* the multiplication, one person at a time */
const mult=D("mu",g=>{g.innerHTML=t(800,150,"Chance that everyone is different",50)+range(3,i=>`<g class="k">${t(500+i*290,270,(364-i)+"/365",64,[C.blue,C.green,C.purple][i])}${i<2?t(645+i*290,266,"×",52):""}${t(500+i*290,330,"person "+(i+2),40)}</g>`).join("")+box(440,410,720,76,"#fff",16,6)+`<rect class="f" x="443" y="413" height="70" rx="14" fill="${C.green}"/>`+t(800,570,"",56,ink,"middle","r");const ks=qa(g,"k"),f=g.querySelector(".f"),r=g.querySelector(".r");return(s,TT,m)=>{ks.forEach((k,i)=>op(k,m("k"+i)*4));const v=m("run"),n=v<0?(m("k2")>=0?4:m("k1")>=0?3:m("k0")>=0?2:1):Math.round(mix(4,23,cl(v/5.5))),p=1-prob(n);f.setAttribute("width",(714*p).toFixed(1));f.setAttribute("fill",p<.5?C.brick:C.green);r.textContent=`${n} ${n===1?"person":"people"}: ${(p*100).toFixed(1)}%`}});
const curve=D("cv",g=>{const X=n=>430+n*10.6,Y=p=>560-p*390;g.innerHTML=`<path d="M430 160V560H1200" fill="none" ${S(7)}/><path d="M430 ${Y(.5)}H1190" ${S(4,"#9aa4bf")} stroke-dasharray="10 12"/>`+t(416,Y(.5)+14,"50%",40,ink,"end")+t(416,Y(1)+14,"100%",40,ink,"end")+range(3,i=>t(X([10,40,70][i]),612,[10,40,70][i],40)).join("")+t(815,668,"People in the room",44)+`<path class="c" fill="none" ${S(11,C.purple)}/>`+range(3,i=>`<g class="p">${dot(X([23,50,70][i]),Y(prob([23,50,70][i])),15,[C.yellow,C.orange,C.red][i],5)}${t([X(23)+34,X(50)-10,X(70)-190][i],[Y(.5)+58,Y(.97)-30+130,Y(1)-36][i],["23: 50.7%","50: 97%","70: 99.9%"][i],46,ink,"start")}</g>`).join("");const c=g.querySelector(".c"),ps=qa(g,"p");return(s,TT,m)=>{const k=Math.max(1,Math.round(cl(m("go")/3.5)*70));c.setAttribute("d","M"+range(k+1,i=>`${X(i).toFixed(1)} ${Y(prob(i)).toFixed(1)}`).join("L"));ps.forEach((p,i)=>op(p,m("p"+i)*4))}});
const flags=D("fg",g=>{g.innerHTML=range(32,i=>`<g class="f">${box(420+(i%8)*98,190+(i/8|0)*92,80,66,col[(i*3)%8],8,5)}${dot(460+(i%8)*98,223+(i/8|0)*92,17,"#fff",4)}</g>`).join("")+t(805,620,"16 out of 32 teams",60);const fs=qa(g,"f"),x=g.querySelector(":scope>text");return(s,TT,m)=>{const v=m("half");fs.forEach((f,i)=>op(f,v<0||(i*5)%32<16?1:.16));op(x,v*3)}});
const boxes=D("bx",g=>{g.innerHTML=range(12,i=>box(430+(i%6)*128,330+(i/6|0)*130,112,112,"#e9e4ff",12,6)).join("")+range(6,i=>`<g class="b">${box(-30,-30,60,60,col[i],10,5)}</g>`).join("");const bs=qa(g,"b"),sl=[2,7,10,5,0,7];return(s,TT,m)=>{const v=m("go");bs.forEach((b,i)=>{const u=v<0?0:cl((v-i*.8)/.6),S1=sl[i],X=486+(S1%6)*128+(i===5?22:i===1?-20:0),Y=386+(S1/6|0)*130+(i===5?16:i===1?-10:0);op(b,u>0?1:0);tr(b,X,mix(150,Y,u*u))})}});
School.lesson({id:"maths-birthdays",who:"numi",pip:"Pip was sitting on the bar chart.",
 goals:["Why 23 people are enough for a likely match","Why counting pairs beats counting people","How to work out a chance by asking the opposite question"],
 words:[["Probability","How likely something is, from 0 (never) to 1 (always)."],["Pair","Any two people from the group."],["Complement","The opposite of an event. The chance of a match is one minus the chance of no match."],["Collision","When two things land in the same slot, like two people on one date."]],
 boss:["How many people do you need before somebody probably shares your birthday?","253. Now only the pairs with you in them count, so each new person is just one chance in 365. The chance that they all miss is 364/365 multiplied by itself, over and over, and it takes 253 people to push that below a half. It's the same number as the pairs among 23 people, because you need about 253 chances either way."],
 next:{place:"math",text:"Practise with numbers at Number Peaks."},
 scenes:[
 {title:"The bet",bg:"board",host:"numi",items:[T("ck",770,230,"1 ÷ (2 × π) = 0.16 metres",68,"#fff"),P("ti",760,190,"The birthday surprise",82,C.yellow),A("a1",600,560,School.K.person(C.green),{scale:2}),A("a2",760,560,School.K.person(C.purple),{scale:2}),A("a3",920,560,School.K.person(C.orange),{scale:2})],beats:[
  {say:"Remember the rope around the Earth? One extra metre lifts it sixteen centimetres off the ground. And it's the same for a planet or a football.",show:["ck@=sixteen"]},
  {say:"Now, let's make a bet. I'll ask people to come into this room, one by one.",hide:["ck"],show:["ti@0.02","a1@=one by","a2@0.8","a3@0.92"],sfx:["pop@=one by","pop@0.8","pop@0.92"]},
  {say:"I win if any two of them have the same birthday. How many people do I need, before I'll probably win?"},
  {call:true,x:1120,y:330},
  {say:"There are three hundred and sixty-five days in a year. So lots of people guess about half of that. A hundred and eighty or so."},
  {say:"The real answer is twenty-three.",sfx:["ding@=twenty"],act:["hop@=twenty"],gap:1}]},
 {title:"Watch it happen",bg:"paper",host:"numi",items:[year],beats:[
  {say:"Let's try it. Here's a whole year, one square for every day. And here come the people.",show:["yr@0.02"],mark:["go@=here come"],dur:11.5},
  {say:"There! Two of them landed on the same day, and most of the year is still empty.",sfx:["ding@0.02"],act:["hop@0.02"]},
  {say:"It won't happen every time. With twenty-three people, it works about half the time. But how can it be so few?"}]},
 {title:"Count pairs, not people",bg:"paper",host:"numi",items:[ring("r5",5,[700,360],190,40),ring("r23",23,[690,350],245,24,"in2","pairs2")],beats:[
  {say:"Here's the secret. We've been counting the wrong thing. We don't need people. We need pairs.",show:["r5@0.02"],mark:["in@0.1"]},
  {say:"With five people, how many pairs are there? Everybody can be matched with everybody else, so join them all up.",mark:["pairs@=join"],dur:7.5},
  {say:"Ten pairs, from only five people! Now let's try it with twenty-three.",hide:["r5@=Now"],show:["r23@=Now"],mark:["in2@=Now"],sfx:["ding@=Ten"]},
  {say:"Two hundred and fifty-three pairs. That's two hundred and fifty-three chances for a match. Suddenly it doesn't sound so surprising.",mark:["pairs2@0"],act:["hop@=Suddenly"],dur:9}]},
 {title:"Ask the opposite",bg:"paper",host:"numi",items:[mult],beats:[
  {say:"To get the exact answer, I'm going to use a sneaky trick. Counting all the ways to match is messy. So let's work out the chance of no match at all.",show:["mu@=no match"]},
  {say:"The first person can have any birthday. The second one has to miss it. That leaves three hundred and sixty-four days out of three hundred and sixty-five.",mark:["k0@=second"],sfx:["pop@=second"]},
  {say:"The third has to miss two days. The fourth has to miss three. Multiply them all together.",mark:["k1@=third","k2@=fourth"],sfx:["pop@=third","pop@=fourth"]},
  {say:"Each of those numbers is nearly one. But multiply lots of nearly ones, and the total slides downhill, faster and faster.",mark:["run@=slides"],dur:10},
  {say:"At twenty-three people, the chance of no match drops below a half. So the chance of a match is just above a half!",sfx:["ding@=above"]}]},
 {title:"Up the hill",bg:"paper",host:"numi",items:[curve,School.K.pip(1240,556,.5)],beats:[
  {say:"Here's the chance of a match as the room fills up. Twenty-three people gets you fifty point seven percent.",show:["cv@0.02","pip@0.02"],mark:["go@0.05","p0@=Twenty"],sfx:["ding@=Twenty"]},
  {say:"With fifty people, it's ninety-seven. With seventy, it's ninety-nine point nine. You'd be amazed if there wasn't a match.",mark:["p1@=fifty","p2@=seventy"],sfx:["pop@=fifty","pop@=seventy"]},
  {say:"To be completely certain, though, you'd need three hundred and sixty-seven people. That's one more than all the possible birthdays, with leap day included."}]},
 {title:"Does it work in real life?",bg:"paper",host:"numi",items:[flags],beats:[
  {say:"A good pattern should work outside the classroom, too. At the 2014 football World Cup, every team had a squad of twenty-three players.",show:["fg@=every"]},
  {say:"There were thirty-two teams, so we'd expect about half of them to have a shared birthday. How many did?"},
  {say:"Sixteen. Exactly half! I promise you, I did not arrange that.",mark:["half@=Sixteen"],sfx:["ding@=Sixteen"],act:["spin@=Exactly"]}]},
 {title:"Crashes in computers",bg:"paper",host:"numi",items:[boxes,T("w",800,150,"A collision",64,C.brick)],beats:[
  {say:"Pixel worries about this one, too. Computers like to drop things into numbered boxes, and hope that no two things land in the same one.",show:["bx@=boxes"],mark:["go@=drop"],dur:8},
  {say:"But they start to crash into each other much sooner than you'd think. It's the birthday surprise again, and it's called a collision.",show:["w@=collision"],sfx:["thud@=crash"]},
  {say:"So secret codes on the internet are made extra long, partly because of birthdays."}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[School.K.boss(),A("me",760,590,School.K.person(C.yellow),{scale:3.4,in:"up"}),T("y",760,195,"You",60,"#fff")],beats:[
  {say:"When something looks impossible, check whether you're counting people, or counting pairs. Here's your boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"This time, any old match won't do. It has to match you. How many other people do you need in the room, before one of them probably shares your birthday?",show:["me@=you.","y@=you."]},
  {call:true,x:1110,y:340},
  {say:"Is it still twenty-three? Is it a hundred and eighty-three? Think about how many of the pairs have you in them."}]}]});
}
