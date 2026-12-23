/* A11. What is a weight, exactly? The 4 by 4 model is real: a row of scores for each word, turned into shares with softmax. File sizes are plain arithmetic: 7 billion x 2 bytes = 14 GB, x half a byte = 3.5 GB.
   Rounded-off ("quantised") weights are routine. Facts are spread out, though some places matter more than others: Meng et al. 2022, "Locating and editing factual associations in GPT" (arxiv 2202.05262). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast,win}=School.K,GR="#2f8f3c";
const file=D("fi",g=>{g.innerHTML=box(300,40,950,570,"#26304a",16,7)+`<rect x="300" y="40" width="950" height="64" rx="16" fill="#3b4666" ${S(6)}/>`+t(330,88,"model file",46,"#ffe27a","start")+win(312,112,926,486,`<g class="r">${range(30,r=>range(5,c=>`<text x="${340+c*186}" y="${170+r*62}" font-family="Fredoka" font-weight="500" font-size="44" fill="#9ff7c8">${(rnd(r*5+c)*.2-.1).toFixed(4).replace("-","−")}</text>`).join("")).join("")}</g>`);const[r]=q(g,"r");return(s,TT)=>tr(r,0,-((TT*70)%(62*22)))});
const sound=D("so",g=>{g.innerHTML=box(330,120,890,420,"#fff",18,6)+range(5,i=>`<g>${line([[420+i*175,180],[420+i*175,480]],"#c3cce0",14)}<g class="k">${box(-46,-24,92,48,[C.red,C.yellow,"#8fd14f",C.blue,C.purple][i],10,5)}</g></g>`).join("");const k=qa(g,"k");return(s,TT)=>k.forEach((x,i)=>tr(x,420+i*175,330+110*Math.sin(TT*(.7+i*.23)+i*1.7)))});
/* the tiny real model */
const IN=["the","crab","sat","on"],OUT=["crab","sat","on","the"],W0=[[2.1,-1.2,-1.5,-2],[-1.6,2.3,-.4,-1.1],[-1.3,-1.5,2.4,.2],[-1.1,-1.4,-1.8,2.2]];
const soft=r=>{const e0=r.map(Math.exp),s=e0.reduce((a,b)=>a+b);return e0.map(x=>x/s)};
const tiny=(id)=>D(id,g=>{const X=i=>480+i*110,Y=i=>200+i*84;g.innerHTML=OUT.map((w,i)=>t(X(i),142,w,42,"#5b678a")).join("")+IN.map((w,i)=>t(420,Y(i)+15,w,46,ink,"end")).join("")+range(4,i=>range(4,j=>`<rect class="c${i}" x="${X(j)-51}" y="${Y(i)-36}" width="102" height="72" rx="8" fill="#fff" ${S(4)}/>${t(X(j),Y(i)+15,W0[i][j].toFixed(1).replace("-","−"),44,ink,"middle","v"+i+j)}`).join("")).join("")+G("o",t(1060,142,"After “crab”:",44,C.brick)+OUT.map((w,j)=>t(970,Y(j)+15,w,44,ink,"end")+`<rect class="b" x="985" y="${Y(j)-26}" height="52" rx="6" fill="${C.yellow}" ${S(4)}/>`+t(0,Y(j)+15,"",44,ink,"start","p")).join(""))+`<rect class="hl" x="${X(1)-55}" y="${Y(1)-40}" width="110" height="80" rx="10" fill="none" ${S(10,C.red)}/>`+t(650,560,"16 weights",52,GR);const[o,hl,v]=q(g,"o","hl","v11"),b=qa(g,"b"),p=qa(g,"p"),c=qa(g,"c1");return(s,TT,m)=>{op(o,m("o")*3);c.forEach(x=>x.setAttribute("fill",m("o")>=0?"#fff1b8":"#fff"));op(hl,m("hl")*3);const u=m("nu"),z=u<0?0:e(u-.3,2),R=[...W0[1]];R[1]=mix(2.3,-1.8,z);v.textContent=R[1].toFixed(1).replace("-","−");soft(R).forEach((x,j)=>{b[j].setAttribute("width",Math.max(4,x*170).toFixed(1));p[j].setAttribute("x",(1000+Math.max(4,x*170)).toFixed(0));p[j].textContent=Math.round(x*100)+"%"})}});
const sizes=D("si",g=>{const R=[["7 billion weights","",0],["2 bytes each","14 GB",14],["half a byte each","3.5 GB",3.5]];g.innerHTML=t(780,110,"7,000,000,000 weights",64)+[[1,C.yellow],[2,"#8fd14f"]].map(([i,c],k)=>`<g class="r">${t(350,260+k*180,R[i][0],50,ink,"start")}<rect x="350" y="${285+k*180}" width="${R[i][2]*42}" height="70" rx="10" fill="${c}" ${S(5)}/>${t(370+R[i][2]*42,338+k*180,R[i][1],56,C.brick,"start")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const spread=D("sp",g=>{const N=[4,7,7,4],X=i=>430+i*230,Y=(i,j)=>320+(j-(N[i]-1)/2)*78;let k=0;g.innerHTML=range(3,i=>range(N[i],a=>range(N[i+1],b=>{k++;return`<path class="e" d="M${X(i)} ${Y(i,a)}L${X(i+1)} ${Y(i+1,b)}" ${S(3,"#d6cba6")}/>`}).join("")).join("")).join("")+N.map((n,i)=>range(n,j=>dot(X(i),Y(i,j),22,"#fff",5)).join("")).join("")+t(775,646,"",50,C.brick,"middle","f");const es=qa(g,"e"),[f]=q(g,"f");return(s,TT,m)=>{const a=m("a"),b=m("b"),md=b>=0?2:a>=0?1:0;f.textContent=["","“Paris is in France”","“Crabs walk sideways”"][md];es.forEach((x,i)=>{const on=md&&rnd(i*3+md*77)>.72;x.setAttribute("stroke",on?md===1?C.orange:C.blue:"#d6cba6");x.setAttribute("stroke-width",on?9:3)})}});
const need=D("ne",g=>{const R=[["The weights","billions of numbers","#ffe2b8"],["The design","which sum comes after which","#cfe4ff"],["The token list","chunks and their numbers","#e3f5c9"]];g.innerHTML=R.map(([a,b,c],i)=>`<g class="r">${box(380,80+i*180,800,150,c,18,6)}${t(780,142+i*180,a,56)}${t(780,204+i*180,b,46,"#5b4a1f")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const usb=D("us",g=>{g.innerHTML=at(780,360,`<g transform="rotate(-12)">${box(-200,-70,300,140,C.red,26,7)}${box(100,-44,110,88,"#c3cce0",6,6)}${box(130,-24,24,16,ink,2,0)}${box(130,10,24,16,ink,2,0)}${t(-50,18,"MODEL",60,"#fff")}</g>`);return(s,TT)=>g.firstChild.setAttribute("transform",`translate(780 ${(360+8*Math.sin(TT*2)).toFixed(1)})`)});
School.lesson({id:"ai-weights",who:"quill",pip:"Pip was sliding along with the fourth slider.",
 goals:["What is actually inside a model file","What a weight does, with sixteen real ones","Why no single weight holds a fact"],
 words:[["Weight","A number inside a model that says how strongly one thing counts towards another. Training sets it."],["Parameter","Any number that training adjusts. Nearly all of them are weights, so people use the two words almost as if they were the same."],["Quantising","Storing the weights with fewer digits, so that the file is smaller and faster to use."]],
 boss:["If the model is only a file, what happens when someone gives the file away?","Then anybody with a powerful enough computer can run it, study it, and even train it a bit more, without asking. It can't be taken back. But having the file doesn't tell you what it was trained on, or how. That's the difference between open weight and open source, and it's the next lesson."],
 next:{place:"tech",text:"Store pictures as numbers in Pixel Studio."},
 scenes:[
 {title:"Open the file",bg:"paper",host:"quill",items:[file],beats:[
  {say:"Where's all the learning kept? In a file. A model is a file, like a photo or a song, only much bigger. And we're going to open one."},
  {say:"And there it is. Numbers. Billions of them. No words, no rules, no list of facts. Not even a label to tell you what each one's for.",act:["shake@=No words"]},
  {say:"Those numbers are called weights. You'll hear that word all the time now. So let's find out what one of them does."}]},
 {title:"Like a mixing desk",bg:"paper",host:"quill",items:[sound,School.K.pip(1000,480,.5)],beats:[
  {say:"Imagine a sound desk, with a slider for each instrument. Push one up, and you hear more of that. Pull it down, and you hear less. A weight is a slider."},
  {say:"It says how much this thing should count towards that thing. And training is just somebody moving the sliders, a tiny bit at a time, until it sounds right."}]},
 {title:"Sixteen weights",bg:"paper",host:"quill",items:[tiny("t0")],beats:[
  {say:"Here's a complete model, with sixteen weights. Down the side is the word it's just read. Along the top is what might come next."},
  {say:"Say it's just read crab. Take that row, turn the numbers into shares, and it's nearly sure that the next word is sat.",mark:["o@=Take that row"],sfx:["ding@=sat"]},
  {say:"I'm going to reach in, and drag that one weight right down. Just one, out of sixteen. What do you think will happen?",mark:["hl@=that one weight"]},
  {call:true,x:1130,y:560},
  {say:"It's changed its mind! Now it wants to write: the crab on. Whatever that means. One number, and it's a different machine.",mark:["nu@0"],sfx:["wrong@=changed"],act:["hop@=changed"]}]},
 {title:"Now make it bigger",bg:"paper",host:"quill",items:[spread],beats:[
  {say:"But a big model has billions. Move one of those, and nothing much happens. So where does it keep a fact, like Paris is in France?"},
  {say:"Not in one place. Lots of weights each do a little bit of it.",mark:["a@=Lots"],sfx:["tick@=Lots"]},
  {say:"And here's a fact about crabs. It uses lots of weights too, and some of them are the very same ones. Every weight helps with a great many things.",mark:["b@=crabs"],sfx:["tick@=crabs"]},
  {say:"So you can't open the file and look something up. You can't just rub out one wrong fact, either."},
  {say:"Some parts matter more than others, and people are still learning to read them."}]},
 {title:"How big is it?",bg:"paper",host:"quill",items:[sizes],beats:[
  {say:"How big is the file? You can work it out. A smallish model might have seven billion weights. If each one takes two bytes, that's fourteen gigabytes.",mark:["r0@=two bytes"],sfx:["tick@=fourteen"]},
  {say:"Now round every number off, so it only takes half a byte. Three and a half gigabytes. That'd fit on a good phone!",mark:["r1@=round"],sfx:["ding@=Three and a half"]},
  {say:"Rounding off like that is called quantising. The model gets a tiny bit worse, and a lot easier to carry about."},
  {say:"When people say a model has so many billion parameters, this is what they're counting. The sliders."}]},
 {title:"Three things in the box",bg:"paper",host:"quill",items:[need],beats:[
  {say:"The weights can't do anything by themselves. You also need the design, which says which sums to do, and in what order. That's a surprisingly short program.",mark:["r0@=weights","r1@=design"]},
  {say:"And you need the list of tokens, to turn words into numbers, and back again. Those three things together are a model you can run.",mark:["r2@=list"],sfx:["ding@=together"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),usb],beats:[
  {say:"So all that reading, all those chips, all those months of work end up as one file. You could put a small one on a memory stick.",show:["boss@0"]},
  {say:"Which leads to the boss question. If it's only a file, what happens when somebody gives it away?",sfx:["ding@=boss question"]},
  {call:true,x:1130,y:300}]}]});
}
