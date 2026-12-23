/* A23. Opening the lid. More ideas than directions: Elhage et al. 2022, "Toy models of superposition" (transformer-circuits.pub).
   Finding ideas: "Scaling monosemanticity", 2024 (up to 34 million candidate ideas in one model; the bridge one answers to several languages and to pictures; turned up, the model said it was the bridge; many ideas were missing).
   Tracing answers: "On the biology of a large language model" / "Tracing the thoughts of a large language model", 2025 (36 + 59 by two routes; plans rhymes ahead; the written explanation described carrying the one; only a part is captured, after hours of work on short prompts). All by researchers at Anthropic.
   The five-arrow picture is worked out: five directions in a flat space, 72 degrees apart; overlap between neighbours = cos 72 = 0.31. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const lid=D("li",g=>{g.innerHTML=box(430,250,700,350,"#3b4666",20,8)+range(4,r=>range(12,i=>`<circle class="d" cx="${478+i*55}" cy="${300+r*82}" r="18" ${S(4)}/>`).join("")).join("")+`<g class="l">${box(-370,-36,740,64,"#8a97bd",14,8)}${box(-60,-66,120,34,"#8a97bd",10,7)}</g>`;const d=qa(g,"d"),[l]=q(g,"l");return(s,TT,m)=>{const v=e(m("o"),1);tr(l,780+v*60,226-v*70,v*-9,1);d.forEach((x,i)=>x.setAttribute("fill",rnd(i+Math.floor(TT*1.5+rnd(i))*61)>.7?C.yellow:"#26304a"))}});
const AR=[["boats",C.blue],["crabs",C.red],["Tuesdays",C.purple],["sums",C.orange],["jokes",GR]],ang=i=>(-90+i*72)*Math.PI/180;
const five=D("fi",g=>{const cx=760,cy=350;g.innerHTML=dot(cx,cy,215,"#fff",5)+`<g class="ax">${line([[cx-215,cy],[cx+215,cy]],"#c3cce0",5)}${line([[cx,cy-215],[cx,cy+215]],"#c3cce0",5)}</g>`+AR.map(([s,c],i)=>{const a=ang(i),x=Math.cos(a),y=Math.sin(a);return`<g class="r">${arrow(cx,cy,cx+x*200,cy+y*200,c,12)}${t(cx+x*(Math.abs(x)>.5?330:235),cy+y*245+(i===0?-8:18),s,50,c)}</g>`}).join("")+G("n",t(990,650,"neighbours overlap a bit",44,C.brick));const r=qa(g,"r"),[n]=q(g,"n");return(s,TT,m)=>{r.forEach((x,i)=>{const on=m("one"),k=Math.floor(Math.max(0,on)/1.3)%5;op(x,i<2?(on<0?1:i===k?1:.18):(m("five")-(i-2)*.25)*3*(on<0?1:0)+(on>=0?(i===k?1:.18):0))});op(n,m("n")*3)}});
const bridge=D("bg",g=>{g.innerHTML=`<path d="M340 470H1220" ${S(14,C.red)}/><path d="M540 560V200M1020 560V200" ${S(22,C.red)}/><path d="M340 440Q440 420 540 210Q780 560 1020 210Q1120 420 1220 440" fill="none" ${S(9,C.red)}/>`+range(9,i=>{const x=580+i*50,u=(x-540)/480;return line([[x,210+(1-Math.pow(2*u-1,2))*175],[x,470]],C.red,4)}).join("")+`<path d="M320 580q40-24 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0" fill="none" ${S(8,C.blue)}/>`+G("s",box(400,60,760,100,"#fff",24,6)+t(780,128,"“I am the bridge.”",62,C.brick));const[s0]=q(g,"s");return(s,TT,m)=>op(s0,m("s")*3)});
const add=D("ad",g=>{g.innerHTML=t(780,110,"36 + 59",84)+[["Rough route","90-something","#ffe2b8"],["Last-digit route","6 + 9 ends in 5","#cfe4ff"]].map(([a,b,c],i)=>`<g class="r">${box(330+i*460,180,430,170,c,20,6)}${t(545+i*460,244,a,50)}${t(545+i*460,316,b,46,C.brick)}</g>`).join("")+G("o",arrow(560,365,710,440,C.purple,10)+arrow(1000,365,850,440,C.purple,10)+dot(780,500,66,C.yellow,7)+t(780,524,"95",76))+G("sy",box(400,590,760,76,"#fff",18,5)+t(780,644,"“I carried the one.”",50));const r=qa(g,"r"),[o,sy]=q(g,"o","sy");return(s,TT,m)=>{r.forEach((x,i)=>op(x,m("r"+i)*3));op(o,m("o")*3);op(sy,m("sy")*3)}});
const rhyme=D("rh",g=>{const L2=["and","went","to","dinner","with","a","cat"],K=tiles(L2,770,390,{size:46,fill:i=>i===6?C.yellow:"#fff"});g.innerHTML=t(780,190,"The crab put on his Sunday hat,",58)+K.svg.replace(/class="tl"/g,'class="w"')+G("p",t(K.pos[6].x-60,520,"chosen first",46,C.brick)+arrow(K.pos[6].x,476,K.pos[6].x,440,C.brick,8));const w=qa(g,"w"),[p]=q(g,"p");return(s,TT,m)=>{w.forEach((x,i)=>op(x,i===6?m("c")*4:(m("go")-i*.3)*4));op(p,m("c")*3)}});
const dark=D("dk",g=>{g.innerHTML=`<rect x="330" y="80" width="900" height="480" rx="20" fill="#1b2236" ${S(7)}/>`+range(150,i=>`<circle cx="${356+rnd(i)*848}" cy="${106+rnd(i+300)*428}" r="${5+rnd(i+600)*7}" fill="${i<18?C.yellow:"#3b4666"}"/>`).join("")+t(780,640,"what we can read so far, more or less",46,C.brick);return()=>{}});
const lock=D("lo",g=>{g.innerHTML=box(660,320,240,200,C.yellow,24,8)+`<path d="M700 320V250a80 80 0 0 1 160 0V320" fill="none" ${S(30)}/><path d="M700 320V250a80 80 0 0 1 160 0V320" fill="none" ${S(16,"#c3cce0")}/>`+t(780,460,"?",120);return()=>{}});
School.lesson({id:"ai-inside",who:"quill",pip:"Pip was in the picture of what we can read so far.",
 goals:["Why the parts of a model are so hard to read","How researchers find ideas inside, and turn them up","How a model can add up one way, and say it did it another"],
 words:[["Interpretability","The science of working out what's going on inside a model."],["Feature","A pattern inside a model that stands for one idea."],["Superposition","Packing more ideas than there are numbers, by letting them overlap a little."]],
 boss:["If we can't fully read it, how do we keep it safe?","By not relying on any one thing. Test it hard, by people trying to break it. Give it only the permissions that it needs. Check the work, and have a person agree to anything that can't be undone. Keep watching after it's in use. And keep learning to read it. The last lesson is about what's still unsolved."],
 next:{place:"science",text:"Investigate something hidden in the Science Dome."},
 scenes:[
 {title:"Lift the lid",bg:"paper",host:"quill",items:[lid],beats:[
  {say:"Is the working real? The only way to know is to open it up and look. And here's a thing you can't do with a person. You can see every single number."},
  {say:"So watch one spot, and see when it lights up. You'd hope for one idea each. A crab spot, a boat spot.",mark:["o@=watch one"],sfx:["pop@=watch one"]},
  {say:"But no. The same spot might light up for crabs, for car adverts, and for Tuesdays. It's a mess. Why would it be such a mess?",act:["shake@=mess"]}]},
 {title:"Five into two",bg:"paper",host:"quill",items:[five],beats:[
  {say:"Here's a good idea about why. This flat space has two directions. So you'd think it could hold two ideas, with no muddle. Boats, and crabs."},
  {say:"How could you ever squeeze in five?"},
  {call:true,x:1150,y:480},
  {say:"Spread them out, and let them overlap a little! If only one or two are used at a time, you can still tell which is which.",mark:["five@0","one@=one or two","n@=still tell"],sfx:["pop@0"],dur:10.5},
  {say:"Give it thousands of directions, and it can pack in millions of ideas. So no single spot stands for one idea. The idea is a direction, made out of lots of spots."}]},
 {title:"The bridge",bg:"paper",host:"quill",items:[bridge],beats:[
  {say:"Once you know that, you can train a second machine to pull the ideas apart. In 2024, some researchers pulled out millions, and one of them was for a famous bridge."},
  {say:"It lit up for the name of the bridge, in lots of languages, and even for a photo of it. So they reached in, and turned it right up.",sfx:["whoosh@=turned it"]},
  {say:"They asked the model about itself. It said that it was the bridge.",mark:["s@=it was"],sfx:["ding@=it was"],act:["spin@=it was"]}]},
 {title:"Two routes to ninety-five",bg:"paper",host:"quill",items:[add],beats:[
  {say:"In 2025, they followed a sum through a model. Thirty-six plus fifty-nine. It used two routes at the same time."},
  {say:"One route worked out roughly how big it was. The other one only cared about the last digit. Put them together, and you get ninety-five.",mark:["r0@=roughly","r1@=last digit","o@=Put them"],sfx:["tick@=roughly","tick@=last digit","ding@=ninety-five"]},
  {say:"Then they asked how it had done it. And it said: I carried the one, just like at school!",mark:["sy@=carried"],sfx:["wrong@=school"]},
  {say:"It wasn't lying, exactly. It had read thousands of explanations of adding up, so it wrote one of those."},
  {say:"It didn't know how it had really done it. Do you know how you catch a ball?"}]},
 {title:"It plans ahead",bg:"paper",host:"quill",items:[rhyme],beats:[
  {say:"Here's a lovely one. Ask for a poem. It writes one token at a time, so you'd think it would get to the end of the line, and panic about the rhyme.",mark:["go@=one token"]},
  {say:"But they looked inside, and it had often picked the rhyme first. Then it wrote the rest of the line to get there. Even I do it that way.",mark:["c@=picked the rhyme"],sfx:["ding@=picked the rhyme"],act:["hop@=Even I"]}]},
 {title:"Mostly dark",bg:"paper",host:"quill",items:[dark,School.K.pip(420,520,.5)],beats:[
  {say:"Now for the honest bit. These methods only catch part of what's going on. For one short question, it can take a person hours to follow it through."},
  {say:"So don't believe anyone who says that we understand these machines completely. And don't believe anyone who says that we can't understand them at all."}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),lock],beats:[
  {say:"So there it is. Millions of people use something that nobody can fully read. Not even the people who made it.",show:["boss@0"]},
  {say:"Here's the boss question. If we can't fully read it, how do we keep it safe?",sfx:["ding@=boss question"]},
  {call:true,x:1120,y:380}]}]});
}
