/* T4. The 20 guesses trick: binary search. 2^20 = 1,048,576 and 2^30 = 1,073,741,824 */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const SEC=713428,N=1e6,X0=420,W=760;const steps=(()=>{let lo=1,hi=N,r=[];while(1){const k=(lo+hi)>>1;r.push([lo,hi,k]);if(k===SEC)break;if(k<SEC)lo=k+1;else hi=k-1}return r})();
const f=n=>n.toLocaleString("en");
/* the range left, drawn to scale on a line from 1 to a million, with a zoomed copy below */
const hunt=D("hu",g=>{g.innerHTML=box(X0,250,W,70,"#e6eaf3",8,5)+G("bar",`<rect x="0" y="250" width="10" height="70" fill="${C.green}" ${S(5)}/>`)+G("ln",`<path d="M0 232V338" ${S(7,C.brick)}/>`)+t(X0,380,"1",40)+t(X0+W,380,"1,000,000",40)+G("g",t(800,190,"",56,C.brick))+G("a",t(800,480,"",56))+G("c",t(800,590,"",50,"#1f7fb0"))+G("k",t(800,655,"",44));const[bar,ln,gg,a,c,k]=q(g,"bar","ln","g","a","c","k"),r=bar.firstChild,sx=v=>X0+(v-1)/(N-1)*W;
 return(s,TT,m)=>{let i=0,u=0;const fast=m("fast");if(fast>=0){const v=fast/.62;i=Math.min(steps.length-1,3+Math.floor(v));u=i===steps.length-1?.5:v%1}else for(let j=1;j<=3;j++)if(m("g"+j)>=0){i=j-1;u=m("r"+j)>=0?1:.3}
  const on=m("g1")>=0;const[lo,hi,gu]=steps[i],done=gu===SEC&&u>=.5;let L=lo,R=hi;if(u>=.55&&!done)gu<SEC?L=gu+1:R=gu-1;r.setAttribute("x",sx(L).toFixed(1));r.setAttribute("width",Math.max(5,sx(R)-sx(L)).toFixed(1));tr(ln,sx(gu),0);op(ln,on?1:0);
  gg.firstChild.textContent=on?`Guess ${i+1}: ${f(gu)}`:"";a.firstChild.textContent=!on?"":done?"That's it!":u>=.55?(gu<SEC?"Higher!":"Lower!"):"";c.firstChild.textContent=done?"Found!":`${f(R-L+1)} numbers left`}});
const halves=D("hv",g=>{const v=[];let n=1e6;while(n>1){v.push(Math.ceil(n));n/=2}v.push(1);g.innerHTML=v.map((x,i)=>{const c=i/7|0,r=i%7;return`<g class="k">${t(610+c*250,150+r*76,f(Math.round(1e6/2**i)||1),46,i>19?C.brick:ink,"end")}</g>`}).join("")+G("n",t(800,690,"",0.01));const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,(m("go")-i*.33)*5))});
/* eight cards in order, eight cards in a mess */
const cards=D("cd",g=>{const v=[4,9,15,22,38,47,61,80],w=[38,4,80,22,61,15,9,47];const row=(y,a,c)=>range(8,i=>`<g class="${c}">${at(470+i*92,y,`<rect x="-38" y="-52" width="76" height="104" rx="10" fill="#fff" ${S(5)}/>`+t(0,18,a[i],50))}</g>`).join("");g.innerHTML=G("a",row(240,v,"x")+t(792,350,"In order: 3 looks",46))+G("b",row(480,w,"y")+t(792,590,"In a mess: up to 8 looks",46));const[a,b]=q(g,"a","b"),xs=qa(g,"x"),ys=qa(g,"y");return(s,TT,m)=>{op(a,m("a")*3);op(b,m("b")*3);const h=m("hunt");xs.forEach((x,i)=>{let o=1;if(h>=0&&i<4)o=.25;if(h>=1.2&&i<6)o=.25;if(h>=2.4&&i!==6)o=.25;x.setAttribute("opacity",o)});const k=m("mess");ys.forEach((y,i)=>y.setAttribute("opacity",k>=0&&i<Math.min(4,Math.floor(k/.7))?.25:1))}});
const fold=D("fd",g=>{g.innerHTML=G("bars",range(11,i=>`<g class="k">${box(450+i*64,600-2**i*.42,46,2**i*.42,C.purple,0,3)}</g>`).join(""))+`<path d="M430 602H1180" ${S(6)}/>`+t(640,200,"Every extra guess",50)+t(640,262,"doubles what you can search",50);const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,(m("go")-i*.35)*5))});
School.lesson({id:"tech-guesses",who:"pixel",pip:"Pip was sitting on one of the cards.",
 goals:["How to find one thing in a million, very quickly","Why halving is so powerful","Why computers love to keep things in order"],
 words:[["Binary search","Finding something by cutting the possibilities in half again and again."],["Sorted","Put in order, such as smallest to largest or A to Z."],["Algorithm","A set of exact steps for getting something done."]],
 boss:["How many guesses would you need for a number between one and a billion?","30. Going from a million to a billion makes the problem a thousand times bigger, but it only costs ten more guesses, because ten doublings multiply by 1,024. Twenty guesses and ten more makes thirty."],
 next:{place:"tech",text:"Find your way through the puzzles at Tech Tower."},
 scenes:[
 {title:"Think of a number",bg:"board",host:"pixel",items:[T("la",760,240,"255 − 0 = 255\n255 − 255 = 0",70,"#fff"),P("ti",760,170,"The 20 guesses trick",84,C.yellow),P("n",760,360,"1 to 1,000,000",100,"#fff")],beats:[
  {say:"First, that upside down photo. Black turns into white, and white turns into black. You get a negative, like the ones in old film cameras.",show:["la@=Black"]},
  {say:"Now, let's play a game. Think of a number between one and a million. Any number at all.",hide:["la"],show:["ti@=game","n@=one"],sfx:["pop@=one"]},
  {say:"I'll guess it. After every guess, you just say higher, or lower. How many guesses will I need?"},
  {call:true,x:760,y:530},
  {say:"I only need twenty. Always. Let me show you how."}]},
 {title:"Watch me guess",bg:"paper",host:"pixel",items:[hunt,T("s",800,110,"Bolt's secret number: 713,428",46),School.K.cast("bo","bolt",1170,690,.72)],beats:[
  {say:"Bolt has a secret number. My first guess is right in the middle. Five hundred thousand.",show:["hu@0.02","bo@0.02"],mark:["g1@=Five"],sfx:["pop@=Five"]},
  {by:"bolt",say:"Higher!",mark:["r1@0.2"],act:["hop@0.1"]},
  {say:"Look at that! With one guess, I've thrown away half a million numbers. So I go to the middle of what's left.",mark:["g2@=So"],sfx:["pop@=So"]},
  {by:"bolt",say:"Lower!",mark:["r2@0.2"],act:["hop@0.1"]},
  {say:"Half of what was left has gone, too. The middle again.",mark:["g3@=The middle"],sfx:["pop@=The middle"]},
  {by:"bolt",say:"Higher!",mark:["r3@0.2"],act:["hop@0.1"]},
  {say:"And now I'll do the rest at computer speed.",mark:["fast@=computer"],sfx:["go@=computer"],dur:14.5},
  {by:"bolt",say:"You found it! How did you do that?",act:["hop@0.1"],sfx:["ding@0.05"]}]},
 {title:"The power of half",bg:"paper",host:"pixel",items:[halves],beats:[
  {say:"It isn't magic. It's halving. A million, five hundred thousand, two hundred and fifty thousand, and so on.",show:["hv@=A million"],mark:["go@=A million"],dur:9},
  {say:"Halve a million just twenty times, and there's only one number left. That has to be yours."},
  {say:"If I'd started at one, and gone up by one each time, it could have taken me a million guesses."},
  {say:"With one guess a second, that's eleven and a half days without sleep."}]},
 {title:"Bigger barely matters",bg:"paper",host:"pixel",items:[fold],beats:[
  {say:"Here's the beautiful part. If you double the size of the problem, I only need one more guess.",show:["fd@=double"],mark:["go@=double"],dur:6},
  {say:"Ten guesses can search a thousand things. Twenty can search a million. The problem got a thousand times bigger, and the work only doubled.",act:["hop@=only"]},
  {say:"This trick is called binary search, and computers use it all day long."}]},
 {title:"There's one rule",bg:"paper",host:"pixel",items:[cards,{id:"pip",type:"pip",x:470,y:172,scale:.5}],beats:[
  {say:"But it only works if everything is in order. Here are eight numbers, sorted. Let's find sixty-one.",show:["cd@=eight","pip@=eight"],mark:["a@=eight"],hide:["pip@0"]},
  {say:"Look in the middle. Too small, so forget that half. Middle again. Too small. Found it!",mark:["hunt@=Too small, so"],sfx:["tick@=Too small, so","tick@=Middle again","ding@=Found"],dur:5.5},
  {say:"Now try it when they're in a mess. Looking in the middle tells you nothing. You just have to check them one by one.",mark:["b@0.02","mess@=one by one"],hide:["pip@=mess"]},
  {say:"So that's why dictionaries and contact lists are in order. Putting things in order takes work once, and then it saves work for ever."}]},
 {title:"The boss question",bg:"boss",host:"pixel",items:[School.K.boss(),P("m",760,300,"1,000,000 takes 20",84,"#fff"),P("b",760,440,"1,000,000,000 takes ?",84,C.yellow)],beats:[
  {say:"So don't search harder. Throw half of it away. And now, the boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"A million numbers took twenty guesses. How many would I need for a billion? That's a thousand times more.",show:["m@=million","b@=billion"]},
  {call:true,x:1130,y:560},
  {say:"Don't panic about the zeros. Just think about how many times you'd need to double."}]}]});
}
