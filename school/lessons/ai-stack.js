/* A7. All the way down.
   Google, August 2025: a middling Gemini text question used 0.24 watt-hours, "less than nine seconds" of television (its own figure, not independently checked), May 2025 data.
   IEA, "Key questions on energy and AI", 2026: data centres used about 485 TWh in 2025, about 950 TWh expected in 2030, about 3% of the world's electricity; long tasks and video use hundreds to thousands of times more than a simple text question. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,chip,rack,tiles,cast,win}=School.K,GR="#2f8f3c";
const F=[["The app","#dff4ff"],["The harness","#ffe2b8"],["The model","#e3f5c9"],["The engine","#e4dcff"],["The chips","#cfe9df"],["The data centre","#cfd8ee"],["The power","#fff1b8"]];
const art=[()=>at(0,0,School.K.phone(150,240))+box(-54,-70,108,36,"#8fd14f",10,3)+box(-54,-18,84,36,"#fff",10,3),
 ()=>box(-120,-80,240,160,"#fff",12,5)+["Be helpful","No secrets","+ your words"].map((s,i)=>t(0,-32+i*50,s,38,i===2?C.brick:ink)).join(""),
 ()=>range(3,i=>range(4,j=>range(4,k=>i<2?`<path d="M${-100+i*100} ${-84+j*56}L${i*100} ${-84+k*56}" ${S(2.5,"#8fae6a")}/>`:"").join("")).join("")).join("")+range(3,i=>range(4,j=>dot(-100+i*100,-84+j*56,20,[C.yellow,"#8fd14f",C.orange][i],5)).join("")).join(""),
 ()=>at(-50,16,School.K.gear(66,10,C.purple))+at(62,-32,School.K.gear(46,8,C.orange),1,12),
 ()=>chip(1.1),
 ()=>range(3,i=>at(-95+i*95,86,rack(.74))).join(""),
 ()=>at(-70,96,`<path d="M-50 0L0-190 50 0M-36-50H36M-24-100H24M-60-140H60" fill="none" ${S(8)}/>`)+at(80,96,`<path d="M0 0V-110" ${S(12)}/><g transform="translate(0 -110)"><path d="M0 0L0-74M0 0L64 37M0 0L-64 37" ${S(14,"#fff")}/><path d="M0 0L0-74M0 0L64 37M0 0L-64 37" ${S(6,"#9fb4d6")}/></g>`)];
/* the lift: one floor in view, sliding from the last one */
const lift=(id,from,to,up)=>D(id,g=>{const y0=i=>i*560;g.innerHTML=win(300,30,950,660,`<rect x="300" y="30" width="950" height="660" fill="#5b4a3a"/>`+G("w",F.map(([n,c],i)=>at(0,y0(i),box(430,60,800,520,c,16,8)+t(830,140,`${i+1}. ${n}`,64)+at(660,370,art[i](),1.15))).join(""))+`<path d="M365 30V690" ${S(10,"#2b2118")}/>`+box(312,290,106,190,C.red,12,7)+box(328,310,74,110,"#fff3dc",8,4)+at(365,416,School.PIP?"":"")+"")+G("tx","");const[w]=q(g,"w");return(s,TT,m)=>{const v=m("go"),p=v<0?0:e(v,up?6:1.4);tr(w,0,-mix(y0(from),y0(to),p),0,1)}});
const say=(id,ls,x=1010,c)=>D(id,g=>{g.innerHTML=ls.map((s,i)=>`<g class="l">${t(x,310+i*66,s,45,c||ink)}</g>`).join("");const l=qa(g,"l");return(s,TT,m)=>l.forEach((n,i)=>op(n,(m("t")-i*.5)*3))});
const floor=(i,title,lines,beats,extra=[])=>({title,bg:"#6d5a48",host:"quill",items:[lift("L"+i,Math.max(0,i-1),i),say("t"+i,lines),...extra],beats});
const bars=D("ba",g=>{const X=[[2025,485],[2030,950]];g.innerHTML=box(330,50,890,580,"#fff",18,7)+t(775,120,"How much electricity?",50)+X.map(([y,v],i)=>`<g class="b"><rect x="${470+i*330}" y="${540-v*.33}" width="170" height="${v*.33}" rx="8" fill="${i?C.orange:C.yellow}" ${S(5)}/>${t(555+i*330,520-v*.33,(i?"about ":"")+v+" TWh",50)}${t(555+i*330,598,i?"2030?":"2025",48)}</g>`).join("")+G("tv",t(775,300,"One typed question",54)+t(775,400,"under 9 seconds of TV",64,C.brick)+t(775,500,"(Google's own figure, 2025)",44,"#5b678a"));const b=qa(g,"b"),[tv]=q(g,"tv");return(s,TT,m)=>{op(tv,1-Math.max(0,m("b0"))*3);b.forEach((x,i)=>op(x,m("b"+i)*3))}});
const stack=D("sk",g=>{g.innerHTML=F.map(([n,c],i)=>`<g class="f">${box(480,170+i*66,600,60,c,10,5)}${t(780,214+i*66,n,44)}</g>`).join("");const f=qa(g,"f");return(s,TT)=>{const k=Math.floor(TT*2)%7;f.forEach((x,i)=>{x.querySelector("rect").setAttribute("stroke",i===k?C.yellow:ink)})}});
School.lesson({id:"ai-stack",who:"quill",pip:"Pip was guarding the machines in the data centre.",
 goals:["The seven layers between your question and its answer","What each layer does for the one above it","How much electricity it takes, and why that's a fair question"],
 words:[["Harness","The ordinary software wrapped round a model. It adds instructions, checks things, and fetches what the model needs."],["Model","The big file of learned numbers that scores the next word."],["Data centre","A building full of computers, with a lot of power going in and a lot of heat coming out."],["Stack","All the layers of something, each one resting on the one below."]],
 boss:["If every layer works perfectly, can the answer still be wrong?","Yes. Every layer can do its job without a single fault, and the model can still pick words that sound right and aren't true. Nothing has broken. Sounding likely and being true are simply two different things, and that's the next lesson."],
 next:{place:"engineering",text:"Wire up a circuit in the Build Yard."},
 scenes:[
 {title:"Going down",bg:"#6d5a48",host:"quill",items:[lift("L0",0,0),say("t0",["Why is the","sky blue?"])],beats:[
  {say:"Where does your question go when you press Send? Hop in the lift. There are seven floors, and we'll stop at every one.",sfx:["ding@=lift"],act:["hop@=Hop"]},
  {say:"Floor one is the app. It's the part you can see. It takes your words, and it sends them off over the internet. That's nearly all it does.",mark:["t@=your words"]}]},
 floor(1,"The harness",["Your words,","plus some","instructions"],[
  {say:"Floor two. Here's some ordinary software, called a harness. It writes a note to go with your question. Be helpful. Don't give away secrets.",mark:["go@0","t@=note"],sfx:["ding@=Floor"]},
  {say:"It might look something up for you as well, or add what you said earlier. Then it hands the whole bundle down."}]),
 floor(2,"The model",["Billions of","numbers.","One next word."],[
  {say:"Floor three. This is the part that people call the AI. The model. It's a giant file of learned numbers, and it does one thing.",mark:["go@0","t@=giant file"],sfx:["ding@=Floor"]},
  {say:"It reads the bundle, and scores what could come next. One piece of a word at a time. The harness has to keep asking it for more."}]),
 floor(3,"The engine",["Sharing out","the sums"],[
  {say:"Floor four is the engine room. A file can't run itself. So this software chops the model's work into sums, and shares them out.",mark:["go@0","t@=chops"],sfx:["ding@=Floor"]},
  {say:"It's juggling as well. It'll be answering lots of other people at the same moment as you, all mixed in together."}]),
 floor(4,"The chips",["Trillions of","sums a second"],[
  {say:"Floor five. The chips, doing sums. You met these when we opened the door. They came from video games, and the best ones do trillions of sums every second.",mark:["go@0","t@=trillions"],sfx:["ding@=Floor"]},
  {by:"pixel",say:"And inside every one are billions of tiny switches. On and off. I did a lesson about that!",act:["hop:pixel@0"]}],[cast("px","pixel",1110,640,1.15)]),
 floor(5,"The data centre",["Rows and rows,","kept cool"],[
  {say:"Floor six. The chips live in a building called a data centre. It's row after row of them, and all those sums make a lot of heat.",mark:["go@0","t@=row after"],sfx:["ding@=Floor"],show:["pip@=row after"]},
  {say:"So a big part of the job is cooling. Fans, pumps, and often a good deal of water."}],[School.K.pip(1120,560,.8)]),
 floor(6,"The power",["Everything above","needs this"],[
  {say:"And floor seven. The bottom. Electricity. Every floor above us stops if this one does.",mark:["go@0","t@=Every floor"],sfx:["ding@=floor"]},
  {say:"So how much does one question use? Is it like an hour of television? A minute? Or a few seconds?"},
  {call:true,x:1090,y:520}]),
 {title:"How much power?",bg:"#6d5a48",host:"quill",items:[bars],beats:[
  {say:"One company measured it in 2025. For an ordinary typed question, it said less than nine seconds of television. That's their own figure. Nobody outside had checked it."},
  {say:"Small! But there are billions of questions, and the big jobs, like making videos, can use hundreds of times more, or even thousands.",act:["shake@=thousands"]},
  {say:"Add up all the world's data centres, for everything they do, not just AI. In 2025, that was four hundred and eighty-five terawatt hours.",mark:["b0@=2025"],sfx:["tick@=2025"]},
  {say:"By 2030, it may be nearly double. That'd be around three percent of all the electricity in the world.",mark:["b1@=nearly double"],sfx:["tick@=nearly double"]},
  {say:"So one question is tiny, and the total is big. Both of those are true, and it's worth remembering them together."}]},
 {title:"Back up with the answer",bg:"#6d5a48",host:"quill",items:[lift("Lu",6,0,1)],beats:[
  {say:"Right. Back up we go, with the first word of your answer. Power, building, chips, engine, model, harness, app.",mark:["go@=Back up"],sfx:["whoosh@=Back up"],dur:7.5},
  {say:"And then all the way down again, for the next word. That's why you often see the answer arrive a bit at a time.",sfx:["ding@0"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),stack],beats:[
  {say:"Seven floors, each one leaning on the one below. When people talk about the stack, that's what they mean.",show:["boss@0"]},
  {say:"Now here's the boss question. Imagine that every single floor works perfectly. Not one mistake. Can the answer still be wrong?",sfx:["ding@=boss question"]},
  {call:true,x:1150,y:420}]}]});
}
