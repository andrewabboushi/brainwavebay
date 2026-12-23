/* M3. Half of a half of a half: geometric series, Zeno's puzzle, and why 1 + 1/2 + 1/3 + ... never settles */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const X=420,W=700;
const walk=D("wk",g=>{g.innerHTML=`<path d="M${X} 500H${X+W}" ${S(8)}/>`+box(X+W,330,44,176,C.brick,0,5)+G("mk",range(9,i=>`<g class="k"><path d="M${X+W*(1-2**-(i+1))} 484v32" ${S(6)}/>${i<4?t(X+W*(1-2**-(i+1)),566,["1/2","3/4","7/8","15/16"][i],i<2?46:i<3?40:0.01):""}</g>`).join(""))+G("s",`<path d="M${X} 516v0"/>`)+G("cr",at(0,-24,`<g>${`<path d="M-24-4l-14-16M24-4l14-16M-20 8l-14 12M20 8l14 12M-12 14l-8 12M12 14l8 12" ${S(5)}/><ellipse rx="26" ry="18" fill="${C.red}" ${S(5)}/><circle cx="-9" cy="-20" r="6" fill="#fff" ${S(3)}/><circle cx="9" cy="-20" r="6" fill="#fff" ${S(3)}/><circle cx="-8" cy="-20" r="2.5" fill="${ink}"/><circle cx="10" cy="-20" r="2.5" fill="${ink}"/>`}</g>`,1.2));
 const cr=q(g,"cr")[0],ks=qa(g,"k");return(s,TT,m)=>{let n=0,u=1;for(let i=1;i<=9;i++)if(m("h"+i)>=0){n=i;u=e(m("h"+i),i>4?.35:.9)}const pos=k=>1-2**-k,p=n?mix(pos(n-1),pos(n),u):0;tr(cr,X-10+(W-20)*p,500-14*Math.abs(Math.sin(u*Math.PI*2)));ks.forEach((k,i)=>op(k,i<n?u*3:0))}});
/* a square filling up, half of what's left each time */
const COL=["#ff9fa6","#ffd980","#a6e3ff","#9fe8d3","#c9baff","#ffc48a","#f7a8d8","#b9e2a4","#ff9fa6","#ffd980"];
const fill=D("sq",g=>{const s=460,x0=440,y0=110;let r=[x0,y0,s,s],o="";range(10,i=>{const[x,y,w,h]=r;let a;if(i%2===0){a=[x,y,w/2,h];r=[x+w/2,y,w/2,h]}else{a=[x,y,w,h/2];r=[x,y+h/2,w,h/2]}o+=`<g class="k">${box(a[0],a[1],a[2],a[3],COL[i],0,i<6?5:3)}${i<4?t(a[0]+a[2]/2,a[1]+a[3]/2+(i<2?22:14),"1/"+2**(i+1),[84,64,50,38][i]):""}</g>`});
 g.innerHTML=box(x0,y0,s,s,"#fff",0,6)+o+box(x0,y0,s,s,"none",0,7)+t(1070,190,"Filled",44)+G("f",t(1070,262,"0",64,C.brick))+t(1070,376,"Still empty",44)+G("l",t(1070,448,"1",64,"#1f7fb0"));
 const ks=qa(g,"k"),[f,l]=q(g,"f","l");return(s,TT,m)=>{let n=0;ks.forEach((k,i)=>{const v=m("s"+(i+1));op(k,v*4);if(v>=0)n=i+1});f.firstChild.textContent=n?`${2**n-1}/${2**n}`:"0";l.firstChild.textContent=n?`1/${2**n}`:"1"}});
/* 1 + 1/2 + 1/3 ... : a stack of bars that never stops growing */
const harm=D("hm",g=>{const hs=range(60,i=>1/(i+1));g.innerHTML=`<path d="M430 600H1190" ${S(6)}/>`+range(60,i=>G("b","")).join("")+G("up",arrow(655,140,655,86,C.brick,8))+G("n",t(1040,200,"",50))+G("v",t(1040,280,"",76,C.brick));const bs=qa(g,"b"),[n,v,up]=q(g,"n","v","up");let y=600;hs.forEach((h,i)=>{const H=h*96;y-=H;bs[i].innerHTML=box(560,y,190,H,COL[i%10],0,i<8?4:i<18?1.5:.5)+(i<3?t(i?800:655,y+H/2+14,i?`1/${i+1}`:"1",i?40:48):"")});
 const S1=k=>{let s=0;if(k>1e4)return Math.log(k)+.5772157;for(let i=1;i<=k;i++)s+=1/i;return s};return(s,TT,m)=>{const t0=m("go"),k=t0<0?1:Math.max(1,Math.floor(10**(cl(t0/11)*6)));bs.forEach((b,i)=>op(b,i<k?1:0));n.firstChild.textContent=k<2?"1 piece":k.toLocaleString("en")+" pieces";op(up,k>60?.7+.3*Math.sin(TT*4):0);v.firstChild.textContent=S1(k).toFixed(2)}});
/* three ways: one for you, one for me, share the rest again */
const third=D("th",g=>{g.innerHTML=t(560,250,"You",50,"#fff")+t(960,250,"Me",50,"#fff");return()=>{}});
School.lesson({id:"maths-halves",pipActs:true,who:"numi",pip:"Pip was the one doing all the walking!",
 goals:["How an endless sum can have an ordinary answer","A 2,400 year old puzzle, and what was wrong with it","Why some endless sums never settle"],
 words:[["Infinite","Without end."],["Limit","The value a list of numbers closes in on, as near as you like."],["Series","A sum of a list of numbers, which may go on without end."]],
 boss:["What do 1/3 + 1/9 + 1/27 and so on add up to?","One half. Share a cake with a friend: a third for you, a third for them, and a third left over. Share the leftover the same way, and keep going. In the end the whole cake is gone and you have equal amounts, so each of you has half."],
 next:{place:"math",level:4,text:"Hop along the number line with the Frog Pond."},
 scenes:[
 {title:"Pip goes for a walk",bg:"outside",host:"numi",items:[P("ti",740,150,"Half of a half\nof a half",84),T("la",760,350,"0 ÷ 0 = anything at all",60),walk],beats:[
  {say:"Before we start: zero divided by zero. The trouble there is that every number works. Any number times zero is zero. So we can't pick just one.",show:["la@=every"]},
  {say:"Now, meet Pip. Normally Pip hides in our lessons. Today, Pip has a job.",hide:["la"],show:["wk@=meet"],sfx:["pop@=meet"]},
  {say:"Pip is going to walk to that wall, with one rule. Each time, Pip walks half of the distance that's left.",hide:["ti"]},
  {say:"Half way. Then half of what's left. Then half again. And again.",mark:["h1@0.02","h2@=Then half of","h3@=Then half again","h4@=And"],sfx:["tick@0.02","tick@=Then half of","tick@=Then half again","tick@=And"]},
  {say:"Will Pip ever get to the wall?"},
  {call:true,x:760,y:210}]},
 {title:"A very old argument",bg:"board",host:"numi",items:[T("z",760,150,"Zeno, about 450 BC",56,C.yellow),T("al",760,320,"“There's always another\nhalf to go.”",62,"#fff"),P("s",760,310,"1/2 + 1/4 + 1/8 + 1/16 + …",60,"#fff"),P("q",760,480,"= ?",110,C.yellow)],beats:[
  {say:"A Greek thinker called Zeno asked this about two and a half thousand years ago. There's always another half to go, he said. So you can never arrive.",show:["z@=Zeno","al@=always"]},
  {say:"But Zeno also walked home every evening, and got there. So something in the argument must be wrong.",act:["hop@=got there"]},
  {say:"Let's write the walk as a sum. A half, plus a quarter, plus an eighth, plus a sixteenth, and so on, without end. What does it add up to?",hide:["al"],show:["s@=A half","q@=What does"]}]},
 {title:"Fill the square",bg:"paper",host:"numi",items:[fill],beats:[
  {say:"Here's a square with an area of exactly one. Let's pour the sum into it.",show:["sq@0.05"]},
  {say:"A half. Then a quarter. An eighth. A sixteenth. Every piece fills half of the empty space that's left.",mark:["s1@0.02","s2@=Then","s3@=An eighth","s4@=A sixteenth"],sfx:["pop@0.02","pop@=Then","pop@=An eighth","pop@=A sixteenth"]},
  {say:"The pieces always fit, so the total can never be more than one. And look at the empty part. It gets smaller every time.",mark:["s5@0.2","s6@0.5","s7@0.8"]},
  {say:"After ten pieces, less than a thousandth of the square is empty. After twenty, less than a millionth.",mark:["s8@0.05","s9@0.12","s10@0.2"]},
  {say:"Name any gap you like, however tiny. I can always add enough pieces to beat it. So the sum isn't nearly one. If you truly never stop, it's exactly one.",sfx:["ding@=exactly"],act:["hop@=exactly"]}]},
 {title:"So does Pip arrive?",bg:"outside",host:"numi",items:[walk,T("t",740,220,"Half the distance,\nhalf the time",60)],beats:[
  {say:"So here's what Zeno missed. If Pip keeps a steady speed, half the distance also takes half the time.",show:["t@=half the distance"],mark:["h1@0.05"]},
  {say:"The steps get shorter, but they also get quicker. An endless list of times can add up to an ordinary amount of time, too.",mark:["h2@0.05","h3@0.25","h4@0.4","h5@0.5","h6@0.57","h7@0.62","h8@0.66","h9@0.7"]},
  {say:"So Pip arrives, right on time. There are endless halves, but they all fit inside one short walk.",sfx:["ding@=arrives"]}]},
 {title:"Not every sum behaves",bg:"paper",host:"numi",items:[harm],beats:[
  {say:"Careful, though! Small pieces don't always mean a small total. Try one, plus a half, plus a third, plus a quarter, and so on.",show:["hm@=Try"]},
  {say:"These pieces shrink too, so it looks like it should settle down. Watch the number.",mark:["go@0.3"],dur:9},
  {say:"A million pieces, and it's only about fourteen. But it never stops! It's very slow, but it will pass a hundred, and a million, and any number you choose.",show:[]},
  {say:"The halves shrink fast enough to settle. These don't. Telling which is which is a real part of a mathematician's job."}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[School.K.boss(),P("s",760,350,"1/3 + 1/9 + 1/27 + …",84,"#fff")],beats:[
  {say:"So an endless sum can have a perfectly ordinary answer. Now for the boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"This time, start with a third, then a ninth, then a twenty-seventh. Each piece is a third of the one before. What does it all add up to?",show:["s@=a third"]},
  {call:true,x:1110,y:530},
  {say:"Here's a hint. Imagine sharing a cake with one friend, and cutting it into three."}]}]});
}
