/* M9. The primes never run out. Euclid, Elements IX.20. Primes up to 100: 25; 1,000: 168; 1,000,000: 78,498; 1,000,000,000: 50,847,534.
   Largest known (Oct 2024, still the record in Dec 2026): 2^136,279,841 - 1, with 41,024,320 digits (mersenne.org): 475 days at a digit a second. Boss: 2x3x5x7x11x13+1 = 30,031 = 59 x 509. Twin primes: unproved. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,cast}=School.K,PI=Math.PI;
const isP=n=>{if(n<2)return!1;for(let i=2;i*i<=n;i++)if(n%i===0)return!1;return!0};
/* n tiles that rearrange themselves: steps = [mark, tiles in each row, caption] */
const tiles=(id,n,steps,o={})=>D(id,g=>{const z=o.z||62,cx=o.x||780,cy=o.y||330,co=o.c||C.blue;g.innerHTML=range(n,i=>`<g class="k">${box(-z*.45,-z*.45,z*.9,z*.9,co,7,4)}</g>`).join("")+t(cx,o.ty||600,"",50);const ks=qa(g,"k"),tx=g.querySelector(":scope>text"),xy=(i,w)=>{const h=Math.ceil(n/w);return[cx+(i%w-(w-1)/2)*z,cy+((i/w|0)-(h-1)/2)*z]};return(s,TT,m)=>{let a=steps[0],b=steps[0],u=1;for(let i=1;i<steps.length;i++)if(m(steps[i][0])>=0){a=steps[i-1];b=steps[i];u=e(m(steps[i][0]),.9)}ks.forEach((k,i)=>{const p=xy(i,a[1]),r=xy(i,b[1]);tr(k,mix(p[0],r[0],u),mix(p[1],r[1],u));const lo=b[3]&&i>=n-(n%b[1]||0)&&n%b[1];k.firstChild.setAttribute("fill",lo&&u>.8?C.red:co)});tx.textContent=u>.5?b[2]:a[2]}});
const tree=D("tr",g=>{const N=[[780,150,60,-1,ink],[610,300,6,0,ink],[950,300,10,0,ink],[520,460,2,1,C.brick],[700,460,3,1,C.brick],[860,460,2,2,C.brick],[1040,460,5,2,C.brick]];g.innerHTML=N.map(([x,y,n,p,c],i)=>p<0?"":`<g class="l">${line([[N[p][0],N[p][1]],[x,y]],ink,7)}</g>`).join("")+N.map(([x,y,n,p,c])=>`<g class="n">${dot(x,y,48,c===ink?"#fff":C.yellow,6)}${t(x,y+18,n,54,c)}</g>`).join("")+G("w",t(780,600,"60 = 2 × 2 × 3 × 5",60));const ls=qa(g,"l"),ns=qa(g,"n"),w=q(g,"w")[0];return(s,TT,m)=>{const a=m("a"),b=m("b");ns.forEach((x,i)=>op(x,i===0?1:(i<3?a:b)*3));ls.forEach((x,i)=>op(x,(i<2?a:b)*3));op(w,m("w")*3)}});
const sieve=D("sv",g=>{const col={2:"#ffb4a8",3:"#ffd98a",5:"#a9dcff",7:"#cdb8ff"};g.innerHTML=range(100,i=>{const n=i+1,x=416+(i%10)*56,y=70+(i/10|0)*56;return`<g class="c">${box(x,y,50,50,"#fff",7,3)}${t(x+25,y+36,n,28)}</g>`}).join("")+["2","3","5","7"].map((p,i)=>`<g class="k">${box(1010,100+i*84,220,66,col[p],12,5)}${t(1120,147+i*84,"× "+p,46)}</g>`).join("")+G("tot",t(1120,500,"25 primes",48,C.brick)+t(1120,556,"are left",48,C.brick));const cs=qa(g,"c"),ks=qa(g,"k"),tot=q(g,"tot")[0],ps=[2,3,5,7];return(s,TT,m)=>{cs.forEach((c,i)=>{const n=i+1,p=n===1?0:ps.find(p=>n%p===0&&n>p),r=c.firstChild,x=c.children[1];let hit=n===1&&m("one")>0?1:0;if(p){const v=m("s"+p)-n*.018;if(v>0)hit=1}r.setAttribute("fill",hit?(p?col[p]:"#d8dce6"):m("tot")>0?C.yellow:"#fff");x.setAttribute("opacity",hit?.28:1)});ks.forEach((k,i)=>op(k,m("s"+ps[i])*3));op(tot,m("tot")*3)}});
const counts=D("cn",g=>{const R=[["Up to 100","25","1 in 4"],["Up to 1,000","168","1 in 6"],["Up to a million","78,498","1 in 13"],["Up to a billion","50,847,534","1 in 20"]];g.innerHTML=R.map((r,i)=>`<g class="r">${box(330,56+i*104,890,92,"#fff",14,5)}${t(356,117+i*104,r[0],44,ink,"start")}${t(960,117+i*104,r[1],46,C.brick,"end")}${t(1196,117+i*104,r[2],44,"#2a7fb8","end")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,(m("c")-i*.8)*3))});
const chips=D("cp",g=>{const c=(n,x,y,f=C.yellow)=>dot(x,y,52,f,6)+t(x,y+19,n,56);g.innerHTML=t(780,130,"The complete list?",50,"#fff")+G("l",c(2,600,230)+c(3,780,230)+c(5,960,230))+G("m",t(780,400,"2 × 3 × 5 = 30",74,"#fff"))+G("p",t(780,510,"30 + 1 = 31",84,C.yellow));const[l,mm,p]=q(g,"l","m","p");return(s,TT,m)=>{op(l,m("l")*3);op(mm,m("mu")*3);op(p,m("pl")*3)}});
const left=D("lf",g=>{g.innerHTML=[2,3,5].map((w,k)=>{const z=[25,34,50][k],x0=[470,740,1050][k],n=31,h=Math.ceil(n/w);return`<g class="r">${range(n,i=>box(x0+(i%w-(w-1)/2)*z-z*.45,120+(i/w|0)*z,z*.9,z*.9,i===30?C.red:C.blue,4,3)).join("")}${t(x0,610,"In "+w+"s",46)}</g>`}).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>{op(x,m("r"+i)*3);x.querySelectorAll("rect")[30].setAttribute("opacity",(.65+.35*Math.sin(TT*5)).toFixed(2))})});
const any=D("an",g=>{const L=[2,3,5,7,11,13,17,19,23];g.innerHTML=t(780,150,"Any list you like",54,"#fff")+L.map((n,i)=>at(420+i*86,260,dot(0,0,36,C.yellow,5)+t(0,14,n,40))).join("")+t(780,400,"multiply them all, add 1",56,"#fff")+G("o",t(780,520,"One is always left over",66,C.yellow));const o=q(g,"o")[0];return(s,TT,m)=>op(o,m("ov")*3)});
const ulam=D("ul",g=>{const N=43,pr=[];let x=0,y=0,dx=1,dy=0,n=1,st=1;const z=12.4;out:for(;;){for(let k=0;k<2;k++){for(let i=0;i<st;i++){if(isP(n))pr.push([n,780+x*z,335+y*z]);x+=dx;y+=dy;n++;if(n>N*N)break out}[dx,dy]=[dy,-dx]}st++}g.innerHTML=box(505,60,550,550,"#0f1631",12,5)+`<path class="u" fill="none" stroke="${C.yellow}" stroke-width="9.5" stroke-linecap="round"/>`;const u=q(g,"u")[0];let last=-1;return(s,TT,m)=>{const v=m("sp"),k=v<0?0:Math.min(pr.length,Math.floor(3+pr.length*cl(v/5)**2));if(k!==last){last=k;u.setAttribute("d",pr.slice(0,k).map(p=>`M${p[1].toFixed(1)} ${p[2].toFixed(1)}h.1`).join(""))}}});
const lock=D("lk",g=>{g.innerHTML=t(780,170,"8,051 = ? × ?",80)+G("a",t(780,300,"83 × 97",80,C.brick))+G("b",box(420,390,720,150,"#fff1c9",18,6)+t(780,448,"Multiply two 300-digit primes:",42)+t(780,508,"nobody can split them again",46,C.brick));const[a,b]=q(g,"a","b");return(s,TT,m)=>{op(a,m("an")*3);op(b,m("bg")*3)}});
School.lesson({id:"maths-primes",who:"numi",pip:"Pip was sitting in the spiral of primes.",
 goals:["What makes a number prime","How to prove that something never ends","Why primes are both useful and mysterious"],
 words:[["Prime number","A whole number bigger than one that only divides exactly by itself and one."],["Factor","A number that divides exactly into another number."],["Proof","A chain of reasons that shows something must always be true."],["Proof by contradiction","Suppose the opposite is true, and show that it leads to nonsense."]],
 boss:["Multiply the first few primes together and add one. Is the answer always prime?","No! Two times three times five times seven times eleven times thirteen, plus one, is 30,031. That's 59 times 509. But look: neither 59 nor 509 was on the list. The proof never said that the new number must be prime. It only says that its factors must be new primes, and they are."],
 next:{place:"math",text:"Split some numbers up at Number Peaks."},
 scenes:[
 {title:"Numbers that won't share",bg:"board",host:"numi",items:[A("lp",780,360,`<ellipse rx="300" ry="150" fill="#3aa0e0" ${S(8)}/><path d="M0-150A300 150 0 0 0 0 150z" fill="#5fbb4c" ${S(6)}/>`+range(9,i=>`<circle cx="${-60-(i%3)*76}" cy="${-70+(i/3|0)*70}" r="16" fill="#ffb3d1" ${S(4)}/>`).join("")),P("ti",770,240,"The primes\nnever run out",92,C.yellow)],beats:[
  {say:"The pond doubled every day, and it was full on day thirty. So when was it half full? On day twenty-nine! It was only one doubling away.",show:["lp@0.05"],sfx:["ding@=twenty-nine"]},
  {say:"Today I've got a promise for you. In the next few minutes, we're going to prove something about infinity, and you'll follow every step.",hide:["lp@0"],show:["ti@=promise"]}]},
 {title:"Twelve and seven",bg:"paper",host:"numi",items:[tiles("tw",12,[["",12,"12 tiles"],["a",6,"2 rows of 6"],["b",4,"3 rows of 4"]],{z:62})],beats:[
  {say:"Here are twelve tiles in a line. Twelve's a friendly number. You can share it out into rows."},
  {say:"Two rows of six. Three rows of four. It makes a neat rectangle in lots of ways.",mark:["a@=Two","b@=Three"],sfx:["pop@=Two","pop@=Three"]}]},
 {title:"Seven is stubborn",bg:"paper",host:"numi",items:[tiles("sv7",7,[["",7,"7 tiles"],["c",4,"One gap",1],["d",3,"One left over",1],["f",7,"Prime!"]],{z:84,c:C.green})],beats:[
  {say:"Now try seven. Two rows? There's a gap. Three rows? There's one left over.",mark:["c@=Two","d@=Three"],sfx:["wrong@=gap","wrong@=left"],dur:6.5},
  {say:"The only thing seven will do is make one long line. A number like that is called prime.",mark:["f@=line"],sfx:["ding@=prime"],act:["hop@=prime"]}]},
 {title:"The atoms of maths",bg:"paper",host:"numi",items:[tree],beats:[
  {say:"Primes matter because every other number is built out of them. Take sixty. Split it into six times ten."},
  {say:"Then split those as well. Now you're stuck, because they're all prime.",mark:["a@0","b@=split"],sfx:["pop@=split"]},
  {say:"Sixty is two times two times three times five. However you begin, you always end up with exactly those primes. They're the atoms of numbers.",mark:["w@0.02"],sfx:["ding@=always"]}]},
 {title:"The great sieve",bg:"paper",host:"numi",items:[sieve],beats:[
  {say:"How do you find them? A Greek scholar called {Eratosthenes|/ˌɛɹətˈɒsθəniːz/} used a sieve. Write down the numbers up to a hundred. One doesn't count as a prime, so cross it out.",mark:["one@=One"]},
  {say:"Keep two, and cross out everything else in the two times table. Then keep three, and do the same.",mark:["s2@=cross","s3@=three"],sfx:["whoosh@=cross","whoosh@=three"]},
  {say:"Then five. Then seven. And now you can stop! Whatever's left is prime.",mark:["s5@=five","s7@=seven","tot@=Whatever"],sfx:["whoosh@=five","whoosh@=seven","ding@=Whatever"],dur:7.5}]},
 {title:"They're thinning out",bg:"paper",host:"numi",items:[counts],beats:[
  {say:"There are twenty-five primes up to a hundred. That's one in every four. But the further you go, the rarer they get.",mark:["c@0.05"],dur:7},
  {say:"Near a billion, only about one number in twenty is prime. So here's the big question. Do they run out? Is there a last prime, the biggest of them all?"},
  {call:true,x:780,y:548}]},
 {title:"Suppose you had them all",bg:"board",host:"numi",items:[chips],beats:[
  {say:"More than two thousand years ago, Euclid found the answer, and it's beautiful. He said: suppose you did have a complete list. Let's pretend it's two, three, and five.",mark:["l@=two, three"]},
  {say:"Multiply them all together. That's thirty. And now, add one. Thirty-one.",mark:["mu@=Multiply","pl@=add"],sfx:["pop@=Multiply","ding@=Thirty-one"]},
  {say:"That little plus one is the cleverest plus one in history. Watch what it does.",act:["hop@=cleverest"]}]},
 {title:"Always one left over",bg:"paper",host:"numi",items:[left],beats:[
  {say:"Try to share thirty-one into twos. One left over. Into threes. One left over. Into fives. One left over!",mark:["r0@=twos","r1@=threes","r2@=fives"],sfx:["wrong@=twos","wrong@=threes","wrong@=fives"],dur:9},
  {say:"Of course! Thirty divides by all of them, so thirty-one can't. None of the primes on our list goes into it."},
  {say:"But every number is built from primes. So there must be a prime that isn't on the list. The complete list wasn't complete!",act:["shake@=complete"],sfx:["ding@=wasn't"]}]},
 {title:"It breaks every list",bg:"board",host:"numi",items:[any],beats:[
  {say:"And it isn't only that list. Make it as long as you like. A million primes, or a trillion."},
  {say:"Multiply them all, and add one. Every prime on the list leaves one left over. So there's always another prime that you missed.",mark:["ov@=leaves"],sfx:["ding@=leaves"]},
  {say:"So no list can ever hold them all. The primes never run out. You've just proved something about infinity, and nobody will ever be able to disprove it.",act:["spin@=infinity"]}]},
 {title:"The biggest one we know",bg:"space",host:"numi",items:[A("n",780,250,t(-250,0,"2",130,C.yellow)+t(-10,-52,"136,279,841",66,C.yellow)+t(270,0,"− 1",110,C.yellow),{in:"pop"}),T("d",780,370,"41,024,320 digits",64,"#fff"),T("r",780,480,"Reading it aloud: over a year",50,"#fff")],beats:[
  {say:"People still hunt for giant ones. The biggest that anybody had found by 2024 is this. Two, multiplied by itself more than a hundred and thirty-six million times, take away one.",show:["n@=this"],sfx:["thud@=this"]},
  {say:"It has more than forty-one million digits. Read them out, one a second, and it would take you more than a year. And thanks to Euclid, we know there's a bigger one.",show:["d@=digits","r@=Read"]}]},
 {title:"Useful, and strange",bg:"paper",host:"numi",items:[lock],beats:[
  {say:"They're useful, too. Multiplying two primes is easy. Going backwards isn't. Which two primes make eight thousand and fifty-one? Take your time."},
  {say:"It's eighty-three times ninety-seven. With primes that are hundreds of digits long, nobody knows a fast way to do it on an ordinary computer.",mark:["an@=eighty","bg@=hundreds"],sfx:["ding@=eighty"]},
  {say:"A lot of online secrets are locked up that way."}]},
 {title:"The spiral",bg:"paper",host:"numi",items:[ulam,School.K.pip(1012,96,.5)],beats:[
  {say:"And they're strange. Write the numbers in a spiral, starting from the middle, and put a dot on every prime.",mark:["sp@=spiral"],dur:8},
  {say:"Do you see the diagonal lines? There are some reasons for them, but there's plenty here that nobody can explain."},
  {say:"Some primes come in pairs, like eleven and thirteen. Do those pairs go on for ever? Nobody knows. It's still waiting for someone to prove it."}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[School.K.boss(),T("a",760,270,"2 × 3 + 1 = 7",60,"#fff"),T("b",760,360,"2 × 3 × 5 + 1 = 31",60,"#fff"),T("c",760,450,"2 × 3 × 5 × 7 + 1 = 211",60,"#fff")],beats:[
  {say:"One tiny plus one, and infinity falls into your lap. Now, the boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Look at Euclid's numbers. Seven is prime. Thirty-one is prime. Two hundred and eleven is prime.",show:["a@=Seven","b@=Thirty","c@=Two hundred"],sfx:["pop@=Seven","pop@=Thirty","pop@=Two hundred"]},
  {say:"So, if you multiply the first few primes together and add one, do you always get a prime?"},
  {call:true,x:1160,y:290},
  {say:"Be careful. Read the proof again. Did it ever say so?"}]}]});
}
