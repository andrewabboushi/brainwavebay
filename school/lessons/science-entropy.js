/* S10. The one-way street. Entropy as counting (Boltzmann, S = k log W, carved on his grave in Vienna). 52! = 8.07 x 10^67. Coins: 1,4,6,4,1 of 16; 100 coins: 1.01 x 10^29 ways to
   get fifty heads. Gas: each particle is worked out exactly (straight flight, bouncing off walls). Earth sends out about twenty photons for each one it gets from the Sun (Lineweaver & Egan 2008). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,cast,person}=School.K,PI=Math.PI;
const eggSVG=`<path d="M0-62C34-62 50-14 50 14A50 48 0 0 1-50 14C-50-14-34-62 0-62z" fill="#fff3df" ${S(6)}/><path d="M-22-20q8-22 20-26" fill="none" ${S(7,"#fff")}/>`;
/* one film of an egg: u is the time in the story, whichever way the clock runs */
const egg=(id,x,label)=>D(id,g=>{g.innerHTML=box(x-190,150,380,420,"#dff4ff",18,6)+`<path d="M${x-187} 500h374v52q0 15-15 15h-344q-15 0-15-15z" fill="#e3b98a"/>`+line([[x-187,500],[x+187,500]],ink,5)+G("yk",`<ellipse cx="${x}" cy="512" rx="104" ry="20" fill="#fffdf4" ${S(5)}/><ellipse cx="${x+6}" cy="506" rx="34" ry="14" fill="#ffb52e" ${S(4)}/>`)+range(9,i=>`<path class="s" d="M-20-10L0-22 18-8 8 14-14 12z" fill="#fff3df" ${S(4)}/>`).join("")+G("eg",eggSVG)+t(x,630,label,46);const eg=q(g,"eg")[0],yk=q(g,"yk")[0],ss=qa(g,"s");
 return(s,TT,m)=>{const[f,b]=(id==="x"?["fx","bx"]:["fy","by"]).map(k=>m(k)),L=2.6,k=f>=0?f%(L+.9):b>=0?L-Math.min(L,b%(L+.9)):0,u=Math.min(k,L),h=u-.75;op(eg,h<0?1:0);tr(eg,x,215+245*Math.min(1,(u/.75)**2),u*20);op(yk,h<0?0:Math.min(1,h*5));yk.setAttribute("transform",`translate(${x} 0) scale(${cl(h*3,.1,1)} 1) translate(${-x} 0)`);ss.forEach((p,i)=>{const a=-PI*(.12+.76*i/8),v=-Math.sin(a)*(400+190*rnd(i))-60,tl=(v+Math.sqrt(v*v+4*900*24))/1800,hh=cl(h,0,tl),y=490-v*hh+900*hh*hh;op(p,h<0?0:1);tr(p,x+Math.cos(a)*(120+60*rnd(i+2))*hh/tl,y,hh*500*(rnd(i+7)-.5),.85)})}});
const balls=D("ba",g=>{g.innerHTML=box(400,190,780,300,"#2f9b6a",22,8)+dot(0,0,40,C.red,6,'class="a"')+dot(0,0,40,C.yellow,6,'class="b"')+t(790,570,"",52);const[a,b]=q(g,"a","b"),tx=g.querySelector("text");return(s,TT,m)=>{const w=m("rw");let u=w<0?s%3.4:3.4-(w%3.4);u-=1.7;const A0=u<0?[750+230*u,340]:[750+30*u,340-120*u*.7],B0=u<0?[830,340]:[830+200*u,340+118*u*.7];a.setAttribute("cx",A0[0]);a.setAttribute("cy",A0[1]);b.setAttribute("cx",B0[0]);b.setAttribute("cy",B0[1]);tx.textContent=w<0?"Forwards":"Backwards"}});
const coins=D("co",g=>{const by=[[],[],[],[],[]];range(16,n=>{const b=[8,4,2,1].map(k=>n&k?1:0);by[b[0]+b[1]+b[2]+b[3]].push(b)});g.innerHTML=by.map((L,h)=>`<g class="c">${L.map((b,r)=>b.map((v,j)=>dot(394+h*182+j*35,520-r*62,15,v?C.yellow:"#cfd6e6",4)+t(394+h*182+j*35,528-r*62,v?"H":"T",22)).join("")).join("")}${t(446+h*182,604,h===4?"4 heads":h+(h===1?" head":" heads"),38)}</g>`).join("")+G("n",by.map((L,h)=>t(446+h*182,482-(L.length-1)*62,L.length,52,C.brick)).join(""));const cs=qa(g,"c"),n=q(g,"n")[0];return(s,TT,m)=>{const v=m("all");cs.forEach((c,i)=>op(c,m("four")>0&&i===4?1:(v-i*.35)*3));op(n,m("n")*3)}});
const cards=D("cd",g=>{const su=["♥","♠","♦","♣"],nm=["A",2,3,4,5,6,7,8,9,10,"J","Q","K"];g.innerHTML=range(52,i=>{const r=i/13|0;return`<g class="c">${box(-27,-40,54,80,"#fff",8,4)}${t(0,-6,nm[i%13],28,r%2?ink:"#d93a3a")}${`<text y="26" text-anchor="middle" font-size="30" fill="${r%2?ink:"#d93a3a"}">${su[r]}</text>`}</g>`}).join("");const cs=qa(g,"c"),perm=k=>range(52,i=>i).sort((a,b)=>rnd(a+k*61)-rnd(b+k*61)).reduce((o,v,i)=>(o[v]=i,o),[]),Ps=[range(52,i=>i),perm(1),perm(2),perm(3)],xy=i=>[404+(i%13)*66,170+(i/13|0)*98];return(s,TT,m)=>{const v=m("sh"),k=v<0?0:Math.min(2,Math.floor(v/1.7)),u=v<0?0:e(v-k*1.7,1.2);cs.forEach((c,i)=>{const a=xy(Ps[k][i]),b=xy(Ps[k+1][i]);tr(c,mix(a[0],b[0],u),mix(a[1],b[1],u)-Math.sin(u*PI)*40*(rnd(i)-.3),Math.sin(u*PI)*50*(rnd(i+3)-.5))})}});
const big=(()=>{let n=1n;for(let i=2n;i<=52n;i++)n*=i;return n.toString().replace(/\B(?=(\d{3})+$)/g,",").split(",")})();
/* gas in a box: exact straight-line flight with bounces */
const fold=(x,v,s,W)=>{let y=(x+v*s)%(2*W);if(y<0)y+=2*W;return y>W?[2*W-y,-v]:[y,v]};
const gas=D("ga",g=>{const N=60;g.innerHTML=box(420,130,760,370,"#fff",12,7)+range(N,i=>dot(0,0,9,[C.brick,C.purple,C.blue,C.orange][i%4],3.5,'class="p"')).join("")+G("w",box(792,130,16,370,ink,3,0))+G("n",t(610,570,"",50)+t(990,570,"",50));const ps=qa(g,"p"),w=q(g,"w")[0],nt=[...q(g,"n")[0].children],st=range(N,i=>{const a=rnd(i+20)*2*PI,v=120+110*rnd(i+90);return[rnd(i)*350,rnd(i+40)*340,v*Math.cos(a),v*Math.sin(a)]});return(s,TT,m)=>{const o=m("open");tr(w,0,-520*e(o,.5));op(w,1-o*3+.6);let L=0;ps.forEach((p,i)=>{const[x0,y0,vx,vy]=st[i];let X;if(o<0)X=fold(x0,vx,s,350)[0];else{const[a,b]=fold(x0,vx,s-o,350);X=fold(a,b,o,740)[0]}const Y=fold(y0,vy,s,350)[0];if(X<370)L++;p.setAttribute("cx",(430+X).toFixed(1));p.setAttribute("cy",(140+Y).toFixed(1))});nt[0].textContent="Left: "+L;nt[1].textContent="Right: "+(N-L)}});
const odds=D("od",g=>{g.innerHTML=[["10 particles","1 in 1,024"],["60 particles","1 in a billion billion"],["A breath of air","Write a zero for every second,"]].map(([a,b],i)=>`<g class="r">${box(330,140+i*140,890,112,i===2?"#fff1c9":"#fff",16,5)}${t(360,210+i*140,a,44,ink,"start")}${i<2?t(1190,210+i*140,b,44,C.brick,"end"):t(1190,190+i*140,"1 in a number with more",38,C.brick,"end")+t(1190,234+i*140,"zeros than there are stars",38,C.brick,"end")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("o"+i)*3))});
const tomb=D("to",g=>{g.innerHTML=`<path d="M500 600V250Q500 110 790 110T1080 250V600z" fill="#d5dae6" ${S(8)}/><path d="M460 600H1120v36H460z" fill="#aeb6c8" ${S(7)}/>`+G("e",t(790,300,"S = k log W",92))+G("l",t(790,390,"S: the entropy",44,C.brick)+t(790,454,"W: how many arrangements",41,"#2a7fb8")+t(790,518,"k: a tiny fixed number",44,"#5a6480"));const[a,l]=q(g,"e","l"),ls=[...l.children];return(s,TT,m)=>{op(a,m("e")*2);ls.forEach((x,i)=>op(x,m("l"+i)*3))}});
const wig=(x,y,k,c)=>`<path d="M${x} ${y}q9-10 0-20t0-20 0-20" fill="none" ${S(7,c)} opacity="${k.toFixed(2)}"/>`;
const tidy=D("ti",g=>{const col=[C.red,C.yellow,C.blue,C.green];g.innerHTML=line([[380,560],[1230,560]],ink,6)+range(16,i=>`<g class="k">${box(-28,-28,56,56,col[i%4],8,5)}</g>`).join("")+G("me",at(560,556,person(C.orange),2.4))+G("he","");const ks=qa(g,"k"),he=q(g,"he")[0];return(s,TT,m)=>{const v=m("go");ks.forEach((k,i)=>{const u=e(v-i*.22,.7),x0=690+rnd(i*3+1)*500,x=890+(i%4)*60,y=530-(i>>2)*58;tr(k,mix(x0,x,u),mix(530-(i%5===0?20:0),y,u)-90*Math.sin(u*PI),(1-u)*(rnd(i+5)*90-45))});he.innerHTML=v<.3?"":range(6,i=>{const a=(TT*.6+i/6)%1;return wig(490+(i%3)*66,330-a*150-(i>2?20:0),1-a,C.red)}).join("")}});
const sun=D("su",g=>{g.innerHTML=G("s",at(330,190,School.K.sun(84)))+at(850,360,School.K.earth(120))+G("w","")+t(560,140,"1 in",54,C.yellow)+G("o",t(450,620,"about 20 out",54,"#ff8f80"));const w=q(g,"w")[0],o=q(g,"o")[0];const wave=(x,y,a,n,c,L,W)=>at(x,y,line(range(25,i=>[i/24*L,W*Math.sin(i/24*n*2*PI)]),c,W>12?7:9),1,a*180/PI);return(s,TT,m)=>{const u=(TT*.45)%1,out=m("out");op(o,out*3);w.innerHTML=wave(mix(440,640,u),mix(230,298,u),.33,3,C.yellow,90,14)+(out<0?"":range(20,i=>{const a=-1.9+i*(4.6/19),r=130+((TT*.35+rnd(i))%1)*130;return wave(850+r*Math.cos(a),360+r*Math.sin(a),a,1.5,"#ff6b5a",54,8)}).join(""))}});
const fridge=D("fr",g=>{g.innerHTML=at(780,390,`<rect x="-110" y="-200" width="220" height="380" rx="18" fill="#dff4ff" ${S(8)}/><path d="M-110-50h220M76-150v60M76-10v80" ${S(7)}/><path d="M-80 180v20M80 180v20" ${S(12)}/><path d="M-30-125l0 50M-52-112l44 24M-52-88l44-24" ${S(6,C.sea)}/>`)+G("h","")+t(1090,570,"Warm?",54,"#ffb3a6");const h=q(g,"h")[0];return(s,TT)=>{h.innerHTML=range(5,i=>{const a=(TT*.5+i/5)%1;return wig(930+i*32,430-a*120,1-a,"#ff8f80")}).join("")}});
School.lesson({id:"science-entropy",who:"fizz",pip:"Pip was waiting on the neat stack of blocks.",
 goals:["Why time seems to have a direction","What entropy really counts","How living things can be tidy in an untidy universe"],
 words:[["Entropy","A measure of how many arrangements would look just the same."],["Second law of thermodynamics","The total entropy of everything together goes up, or stays the same. It doesn't go down."],["Arrangement","One exact way for all the pieces to be placed."],["Arrow of time","The one-way direction from past to future."]],
 boss:["A fridge makes things cold. So why does the kitchen get warmer?","A fridge can't destroy heat. It pumps the heat out of your food and into the room, through the warm pipes at the back. The pump needs electricity, and that turns into heat too. So the kitchen gains more heat than the food loses. Leaving the fridge door open would only warm up the room!"],
 next:{place:"science",text:"Mix things up at the Science Dome."},
 scenes:[
 {title:"Which film is backwards?",bg:"paper",host:"fizz",items:[P("ti",790,90,"The one-way street",80),A("pg",560,470,School.K.pig(),{scale:1.9,in:"up"}),A("pe",960,560,person(C.purple),{scale:2.7,in:"up"}),egg("x",560,"Film one"),egg("y",1000,"Film two")],beats:[
  {say:"Why do people get backache? Because our spines are borrowed from animals with four legs. They weren't designed for standing. They were just good enough.",show:["pe@0.05","pg@=four"]},
  {say:"Here are two films of an egg. In one of them, the film's running backwards. Which one?",hide:["ti@=Here","pg@0","pe@0"],show:["x@=Here","y@=Here"],mark:["bx@=films","fy@=films"],dur:7},
  {call:true,x:780,y:300},
  {say:"Film one, of course. You knew straight away. Eggs smash, and they never un-smash. In your whole life, you've never seen it happen.",act:["hop@=course"],sfx:["ding@=course"]},
  {say:"But why not? It sounds like a silly question. It turns out to be one of the deepest questions in science."}]},
 {title:"The strange part",bg:"paper",host:"fizz",items:[balls],beats:[
  {say:"Because look at this. One ball hits another. It's an ordinary collision."},
  {say:"Now I'll run it backwards. Does anything look wrong?",mark:["rw@=backwards"],sfx:["whoosh@=backwards"],dur:5.5},
  {say:"No! It's a perfectly good collision both ways. And an egg is only a lot of tiny particles, bumping into each other. Every one of those bumps would work backwards too."},
  {say:"So there's no rule against an egg putting itself back together. It just never does. To see why, we need to count."}]},
 {title:"Four coins",bg:"paper",host:"fizz",items:[coins],beats:[
  {say:"Toss four coins. How many ways are there to get four heads? Just one. Every coin has to behave.",mark:["four@=one"],sfx:["tick@=one"]},
  {say:"But here's every way they could land, all sixteen of them. Look at the middle.",mark:["all@=here"],sfx:["pop@=here"]},
  {say:"There are six different ways to get two heads and two tails. So a mixture is six times more likely than all heads.",mark:["n@=six"],sfx:["ding@=six"]},
  {say:"Nothing's pushing the coins to be mixed. It just wins on numbers."},
  {say:"With a hundred coins, there's still only one way to get all heads. But there are a hundred billion billion billion ways to get fifty of each!",act:["shake@=billion"]}]},
 {title:"Shuffle the deck",bg:"paper",host:"fizz",items:[cards,T("b1",790,560,big.slice(0,8).join(",")+",",46,C.brick),T("b2",790,612,big.slice(8,16).join(",")+",",46,C.brick),T("b3",790,664,big.slice(16).join(","),46,C.brick)],beats:[
  {say:"Let's try something bigger. This is a new deck of cards, all in order. There's only one arrangement that looks like this."},
  {say:"Shuffle it. Now shuffle it again. It gets messy, and it stays messy. You'd be amazed if it ever came out in order.",mark:["sh@=Shuffle"],sfx:["whoosh@=Shuffle"],dur:7},
  {say:"That's because there are this many ways to arrange fifty-two cards. It's an eight, followed by sixty-seven more digits.",show:["b1@=this many","b2@=this many","b3@=this many"],sfx:["ding@=this many"]},
  {say:"Suppose everybody on Earth had shuffled a deck once every second since the universe began."},
  {say:"They'd hardly have started. A well shuffled deck is almost certainly in an order that nobody's ever seen."}]},
 {title:"Open the door",bg:"paper",host:"fizz",items:[gas],beats:[
  {say:"Now for the real thing. Here are sixty particles of gas, bouncing around in one half of a box. I'm going to take away the wall."},
  {say:"Off they go! Nobody told them to spread out. Each one's just flying in a straight line until it bounces.",mark:["open@0.02"],sfx:["whoosh@0.02"]},
  {say:"Could they all go back to the left side, all at once? Nothing forbids it. Keep watching, if you like. I'll wait.",dur:8},
  {say:"No? They might wander to forty on one side, or even forty-five. But all sixty? The mixed-up arrangements outnumber the tidy ones by far too many."}]},
 {title:"How long would you wait?",bg:"paper",host:"fizz",items:[odds],beats:[
  {say:"With ten particles, they'd all be on the left about once in a thousand looks. You might even see it happen.",mark:["o0@=ten"],sfx:["tick@=ten"]},
  {say:"With sixty, it's about once in a billion billion looks. You'd get bored.",mark:["o1@=sixty"],sfx:["tick@=sixty"]},
  {say:"With one breath of air, the odds against it are a number with more zeros than there are stars that we could ever see. So, never. That's why eggs don't un-smash.",mark:["o2@=breath"],sfx:["thud@=never"]}]},
 {title:"Written in stone",bg:"outside",host:"fizz",items:[tomb],beats:[
  {say:"A scientist called Ludwig Boltzmann worked this out in the {1870s|eighteen seventies}. The idea mattered so much that it's carved on his grave, in Vienna.",mark:["e@=carved"]},
  {say:"The {S} is entropy. The {W} is the number of arrangements that look the same.",mark:["l0@=entropy","l1@=number"]},
  {say:"So entropy is really a way of counting. High entropy means that there are lots of ways to be like this."},
  {say:"The word log squashes huge numbers down to a sensible size. And {k} turns the answer into units that you can measure in a laboratory.",mark:["l2@=turns"]},
  {say:"And here's the law. The total entropy of everything together goes up, not down. That's the one-way street. It's why yesterday feels different from tomorrow.",sfx:["ding@=law"]}]},
 {title:"But you're so tidy!",bg:"paper",host:"fizz",items:[tidy,{...School.K.pip(1045,320,.55)}],beats:[
  {say:"Wait a minute, though. If everything gets messier, how can anybody build a wall? How did you ever grow, with every cell in its place?",act:["shake@=minute"]},
  {say:"The law's about the total. You can tidy up one place, as long as you make a bigger mess somewhere else.",mark:["go@=tidy"],dur:7},
  {say:"Stacking the blocks takes energy from your lunch, and your body gives off heat.",show:["pip@=blocks"]},
  {say:"That heat sets trillions of air particles jiggling, and they have far more ways to be messy than blocks do."},
  {say:"So nothing's been broken. The blocks got tidier. The air got a lot messier. And the total went up."}]},
 {title:"Who pays for all this?",bg:"space",host:"fizz",items:[sun],beats:[
  {say:"In the end, the Sun pays for almost everything. Light arrives at the Earth in neat, energetic little packets."},
  {say:"The Earth sends the same amount of energy back out, but as heat, in about twenty smaller packets for every one that came in.",mark:["out@=twenty"],sfx:["pop@=twenty"]},
  {say:"And twenty packets can be arranged in many more ways than one."},
  {say:"Forests, whales, cities and you. Everything tidy on Earth is built on that difference."},
  {say:"There's one mystery left. For entropy to be going up now, the universe must have started out amazingly tidy. Why? Nobody knows. Perhaps you'll find out."}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[School.K.boss(),fridge],beats:[
  {say:"Messy wins, because messy has more ways to happen. That's the whole secret of time's one-way street. Now, the boss question.",show:["boss@=boss"],hide:["fr@0"],sfx:["ding@=boss"]},
  {say:"A fridge makes your food cold. Its whole job is to be cold.",show:["fr@=fridge"]},
  {say:"So why does a fridge make the kitchen a little bit warmer?"},
  {call:true,x:1110,y:300},
  {say:"Remember, it's the total that counts."}]}]});
}
