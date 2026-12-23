/* A12. Open weight is not open source.
   The Open Source AI Definition 1.0 (Open Source Initiative, October 2024, opensource.org/ai): four freedoms (use, study, modify, share) and three things: detailed information about the data, the complete code, and the parameters.
   The full data itself is not required (OSI FAQ); some people think it should be. No current model is named, because the list changes. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast,person}=School.K,GR="#2f8f3c";
const cake=(c=C.pink,k=1)=>`<g transform="scale(${k})"><path d="M-90 0v-70q90 34 180 0V0q-90 36-180 0z" fill="#e9b872" ${S(6)}/><ellipse cy="-70" rx="90" ry="26" fill="${c}" ${S(6)}/><path d="M-90-70v26q10 16 22 0 12 26 28 6 14 26 34 4 16 22 34-2 16 18 30-6 14 14 32-10v-18" fill="${c}" ${S(5)}/><circle cy="-94" r="15" fill="${C.red}" ${S(4)}/></g>`,
 dome=`<path d="M-116 14v-90a116 110 0 0 1 232 0v90z" fill="#cfeaff" opacity=".5"/><path d="M-116 14v-90a116 110 0 0 1 232 0v90z" fill="none" ${S(6,"#7aa7c7")}/><circle cy="-196" r="12" fill="#7aa7c7" ${S(4)}/>`,
 sheet=(k=1)=>`<g transform="scale(${k})"><rect x="-60" y="-80" width="120" height="160" rx="8" fill="#fff" ${S(5)}/><path d="M-40-50h80M-40-24h80M-40 2h60M-40 28h80M-40 54h44" ${S(6,"#8a97bd")}/></g>`,
 bag=`<path d="M-50-60q50 24 100 0l14 120q-64 26-128 0z" fill="#fff3dc" ${S(5)}/><path d="M-46-62q46-26 92 0" fill="none" ${S(6)}/>${t(0,22,"flour",54)}`;
const counter=(id)=>D(id,g=>{const X=[470,780,1090],N=["Closed","Open weight","Open source"],S1=["Taste it here","Take it home","+ the recipe"];g.innerHTML=box(320,440,920,50,C.wood,8,6)+box(340,490,880,130,"#b5783a",4,6)+X.map((x,i)=>`<g class="k">${at(x,428,cake([C.pink,"#8fd14f",C.yellow][i],i===2?.8:1))}${i===0?at(x,424,dome):""}${i===2?at(x+112,350,sheet(.8)):""}${t(x,110,N[i],46,[C.brick,"#4f8f1c","#b86a00"][i])}</g><g class="s">${t(x,560,S1[i],44,"#fff")}</g>`).join("");const k=qa(g,"k"),s0=qa(g,"s");return(s,TT,m)=>{k.forEach((x,i)=>op(x,m("k")>=0?1:m("k"+i)*3));s0.forEach((x,i)=>op(x,m("k")>=0?1:m("s"+i)*3))}});
const can=D("cn",g=>{const R=[["Run it on your own computer",1],["Keep your questions private",1],["Train it a bit more",1],["Find out what it read",0],["Make it again from scratch",0]];g.innerHTML=t(780,96,"With only the weights, can you…",54,C.brick)+R.map(([s,y],i)=>`<g class="r">${t(440,204+i*96,s,50,ink,"start")}${at(380,188+i*96,y?line([[-24,0],[-6,20],[28,-24]],GR,13):line([[-20,-20],[20,20]],C.red,13)+line([[-20,20],[20,-20]],C.red,13))}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const three=D("th",g=>{const R=[["The weights","#e3f5c9",()=>cake("#8fd14f",.6)],["All the code","#cfe4ff",()=>sheet(.7)],["Data details","#ffe2b8",()=>`<g transform="scale(.75)">${bag}</g>`]];g.innerHTML=R.map(([n,c,d],i)=>`<g class="r">${box(330+i*305,150,285,330,c,18,6)}${at(472+i*305,i?290:320,d())}${t(472+i*305,440,n,44)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const free=D("fr",g=>{const F=["Use it for anything","Study how it works","Change it","Share it"];g.innerHTML=F.map((s,i)=>`<g class="r">${box(380,80+i*132,800,108,["#fff1b8","#cfe4ff","#e3f5c9","#ffd9d9"][i],18,6)}${t(780,152+i*132,s,58)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const scales=D("sc",g=>{const L=["Anyone can study it","No one can switch it off","Small teams can join in"],R=["It can't be taken back","Safety can be removed","Rivals get it for free"];g.innerHTML=[["For giving it away",L,"#e3f5c9",GR,545],["Against",R,"#ffd9d9",C.brick,1015]].map(([h,l,c,k,x])=>`<g class="c">${box(x-226,90,452,470,c,18,6)}${t(x,164,h,50,k)}${l.map((s,j)=>`<g class="i">${t(x,280+j*106,s,40)}</g>`).join("")}</g>`).join("");const c=qa(g,"c"),it=qa(g,"i");return(s,TT,m)=>{c.forEach((x,i)=>op(x,m("c"+i)*3));it.forEach((x,i)=>op(x,(m("c"+(i/3|0))-.9-(i%3)*1.9)*3))}});
const lic=D("li",g=>{g.innerHTML=at(780,320,`<rect x="-260" y="-230" width="520" height="470" rx="12" fill="#fff" ${S(7)}/>`+t(0,-150,"The small print",58,C.brick)+["Fine for homework","Ask first if you're big","Not for these uses…"].map((s,i)=>`<g class="l">${t(0,-40+i*90,s,48)}</g>`).join(""));const l=qa(g,"l");return(s,TT,m)=>l.forEach((x,i)=>op(x,(m("l")-i*.8)*3))});
const bake=D("bk",g=>{g.innerHTML=at(780,470,cake("#8fd14f",1.7))+t(780,600,"Already baked",54,"#ffe27a");return()=>{}});
School.lesson({id:"ai-open",who:"quill",pip:"Pip was waiting for crumbs under the counter.",
 goals:["The difference between closed, open weight and open source","What you can and can't do with only the weights","The honest arguments on both sides"],
 words:[["Open weight","The finished numbers are given away, so anybody can run the model."],["Open source","You also get the code and detailed information about the training data, and you're free to use, study, change and share all of it."],["Licence","The rules that come with something you're given. Always worth reading."],["Closed","You can use the model through a website or an app, but the file stays with its owner."]],
 boss:["Can you change a cake that is already baked?","You can't take the eggs back out, but you can add icing. With a model, that's called fine-tuning: you start from the finished weights and train a little more, on your own examples. It's far cheaper than starting again. The next lesson sorts out training, tuning and running."],
 next:{place:"engineering",text:"Follow a plan, or make your own, in the Build Yard."},
 scenes:[
 {title:"Three cakes",bg:"paper",host:"quill",items:[counter("c0"),School.K.pip(1160,600,.5)],beats:[
  {say:"What happens when somebody gives the file away? People will tell you it's open. But open can mean very different things. So come into my bakery.",mark:["k0@=bakery"],sfx:["ding@=bakery"]},
  {say:"This cake's under glass. You can have a taste, if you eat it here. That's a closed model. You send it a question, and you get an answer back.",mark:["s0@=taste"]},
  {say:"This one you can take home. It's all yours, the whole cake. But nobody will tell you what's in it. That's open weight.",mark:["k1@=This one","s1@=take home"],sfx:["pop@=This one"]},
  {say:"And this one comes with the recipe. You could bake it yourself. That's open source.",mark:["k2@=this one","s2@=recipe"],sfx:["pop@=this one"]}]},
 {title:"What the weights give you",bg:"paper",host:"quill",items:[can],beats:[
  {say:"Taking the cake home is worth a lot. You can run it on your own computer. Nobody else sees your questions. You can even train it some more.",mark:["r0@=run it","r1@=Nobody else","r2@=train it"],sfx:["tick@=run it","tick@=Nobody else","tick@=train it"]},
  {say:"But could you work out what it had read, just by looking at the weights?"},
  {call:true,x:1130,y:560},
  {say:"No. They're only numbers, remember. And you couldn't make it again from the beginning, or check whether the maker did what they said.",mark:["r3@=No","r4@=make it again"],sfx:["wrong@=No"]}]},
 {title:"What is open source, then?",bg:"paper",host:"quill",items:[free],beats:[
  {say:"Open source is an old idea from ordinary software. It means you get four freedoms. You can use it for anything, without asking.",mark:["r0@=use it"],sfx:["tick@=use it"]},
  {say:"You can study how it works. You can change it. And you can share it, with your changes or without.",mark:["r1@=study","r2@=change","r3@=share"],sfx:["tick@=study","tick@=change","tick@=share"]}]},
 {title:"Three things to hand over",bg:"paper",host:"quill",items:[three],beats:[
  {say:"In 2024, the group that looks after the meaning of open source wrote down what that takes for AI. The weights, of course.",mark:["r0@=The weights"]},
  {say:"All of the code that prepared the data, and did the training, and runs it.",mark:["r1@=code"],sfx:["pop@=code"]},
  {say:"And enough detail about the data for a skilled person to build something very similar. What was in it, where it came from, and how it was cleaned up.",mark:["r2@=data"],sfx:["pop@=data"]},
  {say:"They didn't insist on the data itself, because some of it can't legally be passed on. Not everybody agrees with that. Some say no data, no recipe."}]},
 {title:"Read the small print",bg:"paper",host:"quill",items:[lic],beats:[
  {say:"There's something else to look for. Many open weight models come with rules. You might have to ask first, or there might be things you're not allowed to do.",mark:["l@=rules"]},
  {say:"That may be perfectly sensible. But it isn't open source, because that lets you use it for anything. So when you hear open, ask: open how?",act:["hop@=open how"],sfx:["ding@=open how"]}]},
 {title:"Should they give it away?",bg:"paper",host:"quill",items:[scales],beats:[
  {say:"Is it a good idea to give a powerful model away? People who know a lot about this disagree. Here's the case for it.",mark:["c0@=case for"],dur:8},
  {say:"And here's the case against. Once it's out, you can't get it back, and somebody could strip out the safety training.",mark:["c1@=case against"],dur:8.5},
  {say:"I'm not going to tell you who's right. But you'll be able to follow the argument, and that puts you ahead of a lot of the people having it.",act:["spin@=ahead"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),bake],beats:[
  {say:"Closed, open weight, open source. Taste it, take it home, or bake it yourself.",show:["boss@0"]},
  {say:"Now, suppose you've taken one home, and it's nearly what you wanted, but not quite. Here's the boss question. Can you change a cake that's already baked?",sfx:["ding@=boss question"]},
  {call:true,x:1130,y:330}]}]});
}
