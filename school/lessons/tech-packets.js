/* T7. Where does a message go? A packet usually carries up to 1,500 bytes, so a 3 MB photo is about 2,000 packets. Light in glass fibre covers about
   200,000 km a second, so 6,000 km of cable takes about 30 milliseconds. More than 95% of data between continents goes by undersea cable. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const PX=[430,170,720,420],photo=`<rect x="430" y="170" width="720" height="420" fill="#a9e2ff"/><circle cx="1040" cy="260" r="46" fill="${C.yellow}"/><path d="M430 470q180-120 380-30t340-60V590H430z" fill="#f3d79a"/><path d="M430 420h720v40q-160 50-340 20t-380 40z" fill="#4cb1ec" opacity=".0"/>`+at(690,470,School.K.house(),1.15)+at(990,540,School.K.tree(150));
const tile=(i,c=3,r=2)=>{const w=PX[2]/c,h=PX[3]/r,x=PX[0]+(i%c)*w,y=PX[1]+(i/c|0)*h;return{x,y,w,h,s:win(x,y,w,h,photo)+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" ${S(6)}/>`}};
const cut=D("ct",g=>{g.innerHTML=range(6,i=>{const T1=tile(i);return`<g class="k">${T1.s}<g class="n">${dot(T1.x+44,T1.y+44,32,"#fff",5)}${t(T1.x+44,T1.y+60,i+1,46)}</g></g>`}).join("");const ks=qa(g,"k"),ns=qa(g,"n");return(s,TT,m)=>{const u=e(m("cut"),.9);ks.forEach((k,i)=>tr(k,(i%3-1)*34*u,((i/3|0)-.5)*40*u));ns.forEach((n,i)=>op(n,(m("num")-i*.18)*5))}});
const envelope=D("en",g=>{g.innerHTML=box(440,190,700,380,"#fff7e0",18,8)+[["To","Grandma's phone"],["From","Your phone"],["Piece","847 of 2,000"],["Inside","a bit of the photo"]].map(([a,b],i)=>`<g class="k">${t(480,268+i*86,a+":",50,C.brick,"start")}${t(680,268+i*86,b,50,ink,"start")}</g>`).join("");const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
/* a small network; packets follow the route and change it when a link breaks */
const ND=[[420,360],[590,220],[600,500],[780,150],[790,370],[800,580],[980,240],[990,500],[1170,370]],ED=[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,6],[4,6],[4,7],[5,7],[6,8],[7,8]],RT=[[0,1,4,6,8],[0,2,4,7,8],[0,1,3,6,8]];
const plen=r=>r.slice(1).reduce((a,n,i)=>a+Math.hypot(ND[n][0]-ND[r[i]][0],ND[n][1]-ND[r[i]][1]),0),onR=(r,d)=>{for(let i=1;i<r.length;i++){const a=ND[r[i-1]],b=ND[r[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=l)return[mix(a[0],b[0],d/l),mix(a[1],b[1],d/l)];d-=l}return ND[r[r.length-1]]};
const net=(id)=>D(id,g=>{g.innerHTML=ED.map(([a,b],i)=>`<path class="l l${i}" d="M${ND[a]}L${ND[b]}" ${S(9,"#aab4cc")}/>`).join("")+G("br",`<path d="M-26-26L26 26M26-26L-26 26" ${S(14,"#e0484f")}/>`)+range(8,i=>`<g class="p">${box(-24,-18,48,36,[C.brick,C.orange,C.yellow,C.green][i%4],6,5)}</g>`).join("")+ND.map((n,i)=>i&&i<8?dot(n[0],n[1],28,"#e4dcff",7)+`<path d="M${n[0]-11} ${n[1]}h22M${n[0]} ${n[1]-11}v22" ${S(5)}/>`:"").join("")+at(420,360,School.K.phone(),.75)+at(1170,370,School.K.phone(),.75);const br=q(g,"br")[0],ps=qa(g,"p"),l7=g.querySelector(".l7");
 return(s,TT,m)=>{const v=m("send"),b=m("break"),mid=[(ND[4][0]+ND[6][0])/2,(ND[4][1]+ND[6][1])/2];tr(br,...mid);op(br,b>=0?1:0);l7.setAttribute("opacity",b>=0?.3:1);const many=m("many");ps.forEach((p,i)=>{if(v<0||(many<0&&i>0)){op(p,0);return}const t0=many>=0?many-i*.35:v;const per=4.4;let u=many>=0?t0%(per+1):v%(per+.8);if(t0<0){op(p,0);return}const r=many>=0?RT[b>=0?1+(i%2):i%3]:(b>=0?RT[1]:RT[0]);const L=plen(r),d=Math.min(L,u/per*L);tr(p,...onR(r,d));op(p,u>per?0:1)})}});
const sea=D("se",g=>{g.innerHTML=`<rect x="330" y="250" width="950" height="470" fill="#5aaee0"/><path d="M330 250H470q20 200 130 330 60 60 230 70t240-60q90-90 100-340h110V720H330z" fill="#c99a5b" ${S(6)}/><path d="M400 246q90 60 110 180t130 190q200 60 400-10 80-60 100-220t70-140" fill="none" ${S(16)}/><path d="M400 246q90 60 110 180t130 190q200 60 400-10 80-60 100-220t70-140" fill="none" ${S(6,C.yellow)}/>`+G("sh",`<path d="M-110-20h220l-30 50h-160zM-40-20v-44h70v44" fill="${C.brick}" ${S(6)}/>`)+at(560,540,"")+at(840,430,School.K.fish(C.orange),1)+t(740,140,"6,000 km in about 0.03 seconds",52);const sh=q(g,"sh")[0];return(s,TT)=>tr(sh,800+30*Math.sin(TT*.4),236+4*Math.sin(TT*2))});
/* six pieces arrive out of order; number 4 is missing and gets sent again */
const re=D("re",g=>{const o=[2,0,5,1,4];g.innerHTML=range(6,i=>{const T1=tile(i);return`<rect x="${T1.x}" y="${T1.y}" width="${T1.w}" height="${T1.h}" fill="#eef1f8" ${S(4,"#aab4cc")} stroke-dasharray="12 10"/>`}).join("")+range(6,i=>`<g class="k">${tile(i).s}${dot(tile(i).x+44,tile(i).y+44,32,"#fff",5)}${t(tile(i).x+44,tile(i).y+60,i+1,46)}</g>`).join("")+G("ask",box(560,40,460,84,C.yellow,16,6)+t(790,98,"Missing number 4!",50));const ks=qa(g,"k"),ask=q(g,"ask")[0];return(s,TT,m)=>{ks.forEach((k,i)=>{const n=o.indexOf(i),v=i===3?m("again"):m("go")-n*1.1,u=e(v/.8);op(k,v*5);tr(k,mix(110,0,u),mix(-90,0,u))});op(ask,m("ask")>=0&&m("again")<.5?1:0)}});
const nand2=D("nd",g=>{g.innerHTML=["NOT","AND","OR"].map((n,i)=>`<g>${range(i+1,j=>at(560+j*130+(i===1?0:0),200+i*160,`<path d="M-44-40h36a40 40 0 0 1 0 80h-36z" fill="${C.yellow}" ${S(6)}/>${dot(40,0,9,"#fff",5)}`)).join("")}${t(1080,220+i*160,"= "+n,64)}</g>`).join("")});
School.lesson({id:"tech-packets",who:"pixel",pip:"Pip was riding along on the fish.",
 goals:["Why a photo gets chopped into thousands of pieces","How the pieces find their own way","What happens when one gets lost"],
 words:[["Packet","A small piece of data with an address on it."],["Router","A computer that passes packets on towards their address."],["IP address","The number that says where on the internet something is."],["Protocol","The rules that both ends agree to follow."]],
 boss:["If the packets arrive out of order, how does the phone put the photo back together?","Every packet carries its place in line, like the page numbers in a book. The phone sets them out by number, notices any gaps, and asks for the missing ones again. It doesn't matter at all which one gets there first."],
 next:{place:"tech",text:"Send some secret messages at Tech Tower."},
 scenes:[
 {title:"Under a second",bg:"lab",host:"pixel",items:[nand2,P("ti",780,150,"Where does\na message go?",92),A("p1",600,480,School.K.phone()+at(0,10,School.K.house(),.36),{in:"pop",scale:1.4}),A("p2",960,480,School.K.phone()+at(0,0,dot(0,0,40,"#ffd3a8",5)+dot(-14,-8,5,ink,0)+dot(14,-8,5,ink,0)+`<path d="M-18 10q18 20 36 0" fill="none" ${S(5)}/>`),{in:"pop",scale:1.4})],beats:[
  {say:"Yes! You can build every gate out of NAND. One of them makes a NOT, two of them make an AND, and three of them make an OR.",show:["nd@=One"],sfx:["ding@=One"]},
  {say:"Now, you take a photo at the beach, and send it to your grandma, across the ocean. A second later, she's smiling at it.",hide:["nd"],show:["ti@0.02","p1@=send","p2@=ocean"],sfx:["pop@=send","pop@=ocean"]},
  {say:"What happened during that second? It's quite an adventure."}]},
 {title:"Chop it up",bg:"paper",host:"pixel",items:[cut],beats:[
  {say:"The first thing your phone does is chop the photo up.",show:["ct@0.02"],mark:["cut@=chop"],sfx:["whoosh@=chop"],dur:4.5},
  {say:"I've cut it into six, so that you can see. For real, a photo makes about two thousand pieces. They're called packets, and each one gets a number.",mark:["num@=number"],sfx:["pop@=number"]},
  {say:"Why bother? Because if one tiny piece goes wrong, you only have to send that piece again. And lots of people's packets can share the same wire, taking turns.",act:["hop@=share"]}]},
 {title:"Address it",bg:"paper",host:"pixel",items:[envelope],beats:[
  {say:"Each packet is like a tiny letter. On the outside, it says where it's going, and where it came from.",show:["en@0.02"],mark:["k0@=where it's going","k1@=where it came"],sfx:["tick@=where it's going","tick@=where it came"]},
  {say:"It says which piece it is. And inside, there's one small bit of your photo.",mark:["k2@=which piece","k3@=inside"],sfx:["tick@=which piece","tick@=inside"]}]},
 {title:"No map, no boss",bg:"paper",host:"pixel",items:[net("n1")],beats:[
  {say:"Now off it goes. Those circles are routers. A router doesn't know the whole journey. It only knows which neighbour is a good next step.",show:["n1@0.02"],mark:["send@=off"],dur:9.5},
  {say:"So the packet hops from one to the next, and asks for directions at every stop. It might make ten or twenty hops in all."},
  {say:"Oh no! Somebody has dug up a cable.",mark:["break@=dug"],sfx:["wrong@=dug"],act:["shake@=dug"],dur:3.5},
  {say:"No problem. The router next to the break spots it, and sends the packets another way. Nobody has to be in charge.",dur:9},
  {say:"The routers swap news about which roads are open. And packets from the same photo can even take different routes.",mark:["many@=different"],dur:9.5}]},
 {title:"Along the sea bed",bg:"outside",host:"pixel",items:[sea,School.K.pip(850,396,.5)],beats:[
  {say:"How does it get across the ocean? Lots of people guess satellites. But nearly all of it goes through cables, lying on the bottom of the sea.",show:["se@=cables","pip@=cables"]},
  {say:"Each one is about as thick as a garden hose. In the middle are threads of glass, as thin as a hair, and your photo goes through them as flashes of light."},
  {say:"Light in glass can cross six thousand kilometres in about three hundredths of a second. That's quicker than you can blink.",sfx:["ding@=blink"],act:["hop@=blink"]}]},
 {title:"Lost and found",bg:"paper",host:"pixel",items:[re],beats:[
  {say:"At grandma's end, the pieces start to arrive. They're not in order, and that's fine.",show:["re@0.02"],mark:["go@=arrive"],dur:8,sfx:["pop@=arrive"]},
  {say:"But number four never turned up. Maybe a router was too busy, and dropped it. That happens all the time.",mark:["ask@=never"],sfx:["wrong@=never"]},
  {say:"So her phone keeps telling yours what it's got so far. When yours sees that something's missing, it sends that one again.",mark:["again@=again"],sfx:["ding@=again"]},
  {say:"The internet never promises that a packet will arrive. The phones at each end do the checking. It's a shaky network, with very careful users.",act:["hop@=careful"]}]},
 {title:"The boss question",bg:"boss",host:"pixel",items:[School.K.boss(),D("sc",g=>{g.innerHTML=[4,1,6,2,5,3].map((n,i)=>`<g class="k">${at(480+i*110,400+(i%2)*70,box(-44,-34,88,68,[C.brick,C.orange,C.yellow,C.green,C.blue,"#f15bb5"][i],8,6)+t(0,18,"?",54))}</g>`).join("");const ks=qa(g,"k");return(s,TT)=>ks.forEach((k,i)=>tr(k,0,8*Math.sin(TT*2+i)))})],beats:[
  {say:"So a photo becomes two thousand little letters, and each finds its own way over the sea. Here's your boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"The packets took different routes, so they arrive all jumbled up. Yet the photo comes out perfectly.",show:["sc@=jumbled"]},
  {say:"How does the phone know which piece goes where? And how does it know when one is missing?"},
  {call:true,x:1120,y:240},
  {say:"I did show you the answer. It was only on the screen for a moment."}]}]});
}
