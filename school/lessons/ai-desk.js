/* A14. The desk, not the diary. Pages in the middle of a very long input get used less well: Liu et al. 2023, "Lost in the middle", arxiv 2307.03172 (newer models vary).
   Looking things up first: Lewis et al. 2020, "Retrieval-augmented generation", arxiv 2005.11401. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast,person}=School.K,GR="#2f8f3c";
const page=(n,c="#fff")=>`<rect x="-62" y="-80" width="124" height="160" rx="8" fill="${c}" ${S(5)}/><path d="M-42-10h84M-42 14h84M-42 38h56" ${S(6,"#b9c2da")}/>${t(0,-34,n,48)}`;
const desk=(x=340,w=880)=>`<rect x="${x}" y="470" width="${w}" height="36" rx="8" fill="${C.wood}" ${S(6)}/><path d="M${x+60} 506V640M${x+w-60} 506V640" ${S(22,C.dark)}/>`;
const reread=D("rr",g=>{g.innerHTML=desk()+range(5,i=>`<g class="p">${page(["I'm Priya","Hello!","Rain?","No.","Name?"][i].length>6?"":"" )}${t(0,-34,["1","2","3","4","5"][i],54,C.brick)}</g>`).join("")+`<path class="sc" d="M0 270V450" ${S(12,C.orange)}/>`+t(780,150,"",54,C.brick,"middle","n");const p=qa(g,"p"),[sc,n]=q(g,"sc","n");p.forEach((x,i)=>tr(x,450+i*165,380,0,1));return(s,TT,m)=>{const v=m("go"),K=[1,3,5],k=v<0?0:Math.min(2,Math.floor(v/2.6)),u=v<0?0:cl((v-k*2.6)/2);p.forEach((x,i)=>op(x,i<K[k]?1:0));op(sc,v>=0&&u<1?1:0);sc.setAttribute("transform",`translate(${mix(380,380+K[k]*165,u).toFixed(0)} 0)`);n.textContent=v<0?"":`Message ${k+1}: read ${K[k]} page${k?"s":""}`}});
const slide=(id,sum)=>D(id,g=>{const N=11;g.innerHTML=desk()+range(N,i=>`<g class="p">${page("",i===0?"#fff1b8":"#fff")}${t(0,-34,i+1,54,C.brick)}</g>`).join("")+G("r",t(560,130,"",44))+(sum?G("su",at(450,380,page("","#8fd14f")+t(0,-34,"1–4",48))):"");const p=qa(g,"p"),[su]=q(g,"su");return(s,TT,m)=>{const v=m("go"),k=v<0?0:cl(v/.8,0,N-5),f=Math.floor(k),u=e(k-f);const fold=sum?e(m("su"),1.2):0;p.forEach((x,i)=>{const pos=i-f-u;let X=450+pos*165,Y=380,r=0,o=1;if(sum){X=mix(450+i*165,i<4?450:615,fold);o=i>4?0:i<4&&fold>.95?0:1}else{if(pos<0){const d=-pos;X=450-Math.min(d,1)*110;Y=380+Math.min(d,1)*230;r=-40*d;o=d<1?1-d*.6:0}if(pos>4.2)o=0}tr(x,X,Y,r,1);op(x,o)});if(su)op(su,(fold-.8)*6)}});
const middle=D("mi",g=>{const L=[.92,.8,.62,.5,.46,.5,.6,.76,.88];g.innerHTML=t(780,96,"How well each page gets used",52,C.brick)+L.map((v,i)=>`<rect class="b" x="${356+i*94}" y="${500-v*330}" width="78" height="${v*330}" rx="8" fill="${v<.6?C.red:"#8fd14f"}" ${S(5)}/>`).join("")+line([[330,500],[1230,500]],ink,6)+t(400,560,"first",48)+t(780,560,"middle",48)+t(1160,560,"last",48)+t(780,630,"(the shape, not exact numbers)",44,"#5b678a");const b=qa(g,"b");return(s,TT,m)=>b.forEach((x,i)=>op(x,(m("b")-Math.abs(i-4)*-.12)*3))});
const fetch0=D("fe",g=>{const cs=[C.red,C.blue,C.yellow,C.green,C.purple,C.orange];g.innerHTML=box(330,90,330,520,C.dark,10,6)+range(4,r=>range(8,i=>`<rect x="${348+i*37}" y="${112+r*122}" width="32" height="92" rx="4" fill="${cs[(i+r*3)%6]}" ${S(3)}/>`).join("")+`<path d="M340 ${208+r*122}h310" ${S(6)}/>`).join("")+box(790,110,430,110,"#cfe4ff",18,6)+t(1005,180,"When's the picnic?",48)+`<rect x="780" y="490" width="450" height="32" rx="8" fill="${C.wood}" ${S(6)}/>`+`<g class="pg">${page("","#fff1b8")}${t(0,-34,"Plan",46,C.brick)}</g>`;const[pg]=q(g,"pg");return(s,TT,m)=>{const v=m("go"),u=v<0?0:e(v,1.4);tr(pg,mix(500,1005,u),mix(300,404,u)-Math.sin(u*Math.PI)*90,0,mix(.55,1,u));op(pg,v<0?0:1)}});
const say0=D("sa",g=>{g.innerHTML=box(420,240,740,120,"#fff",22,6)+t(790,318,"“I've booked your table!”",56)+G("x",t(790,460,"Has it, though?",60,"#ffe27a"));const[x]=q(g,"x");return(s,TT,m)=>op(x,m("x")*3)});
School.lesson({id:"ai-desk",who:"quill",pip:"Pip was guarding the bottom shelf of the library.",
 goals:["What the context window is","Why a long chat can forget its own beginning","How looking things up first makes a better answer"],
 words:[["Context window","Everything the model can see at once, measured in tokens. Your messages, its replies and any extra pages all share it."],["Retrieval","Finding a few useful pages first, and putting them on the desk before the model answers."],["Compaction","Swapping old pages for a short summary, to make room."]],
 boss:["A model can only write words. So how can it book, search or send anything?","By itself, it can't. If all it does is write “I've booked your table”, nothing has been booked. But ordinary software can watch for a special kind of note, such as a request to search, and really do it, then put the result back on the desk. That software is the harness, and it's the next lesson."],
 next:{place:"tech",text:"Pack a message into bits at the Tech Tower."},
 scenes:[
 {title:"It reads it all again",bg:"paper",host:"quill",items:[reread],beats:[
  {say:"How does it know your name, if it never learns? It cheats. Every time you send a message, it reads the whole chat again, from the very top.",mark:["go@=Every time"],dur:10.5},
  {say:"So it isn't keeping a diary about you. It's got a desk, with some pages on it. If your name's on a page, it can see it."},
  {say:"Start a new chat, and somebody has cleared the desk. Unless some other software has kept a note, you're strangers again.",act:["shake@=strangers"]}]},
 {title:"The desk is only so big",bg:"paper",host:"quill",items:[slide("s0")],beats:[
  {say:"The desk has a proper name. It's the context window. Everything the model can see has to fit on it. Your words, its own words, and any pages that you give it."},
  {say:"Some desks are enormous now, and hold several long books. But they all have an edge. Keep adding pages, and the oldest ones fall off.",mark:["go@=Keep adding"],sfx:["whoosh@=fall off"],dur:12},
  {say:"Remember that rule you gave it on page one? It isn't being stubborn. It just can't see it any more.",act:["hop@=page one"]}]},
 {title:"Squash the old pages",bg:"paper",host:"quill",items:[slide("s1",1)],beats:[
  {say:"One way round it is to tidy up. Take the old pages, and swap them for one short summary.",mark:["su@=swap"],sfx:["pop@=swap"]},
  {say:"That leaves lots of room. But every summary leaves something out. So if there's a rule that really matters, say it again."}]},
 {title:"Lost in the middle",bg:"paper",host:"quill",items:[middle],beats:[
  {say:"And there's a second problem. Suppose there are a hundred pages on the desk, and the answer is on one of them. Does it matter which one?"},
  {call:true,x:780,y:290},
  {mark:["b@=start and the end"],say:"It can. When researchers tried it in 2023, pages near the start and the end got used well. The ones in the middle were more likely to be missed."},
  {say:"Newer models are better at this. But a big desk covered in clutter is still a cluttered desk."}]},
 {title:"Send a helper to the library",bg:"paper",host:"quill",items:[fetch0,School.K.pip(700,590,.6)],beats:[
  {say:"So here's a better idea. Don't pile everything on the desk. Keep it in a library, and send somebody to fetch the one page you need.",mark:["go@=fetch"],sfx:["whoosh@=fetch"]},
  {say:"How does the helper know which page? Remember the map of meaning.",act:["hop@=map"]},
  {say:"Every page gets a position on a map like that, and so does your question. Then you fetch the closest ones."},
  {say:"Now the answer's right in front of it, and you can ask which page it came from. That's called retrieval. It's how a model can answer questions about your own notes."},
  {say:"It isn't perfect. If the helper brings the wrong page, you'll get a confident answer from the wrong page."}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),say0],beats:[
  {say:"So it reads pages, and it writes words. That's all that it ever does. And then it tells you: I've booked your table.",show:["boss@0"]},
  {say:"Has it, though? It hasn't got a phone. It hasn't got any hands. Here's the boss question. How could something that only writes words ever do anything?",mark:["x@0"],sfx:["ding@=boss question"]},
  {call:true,x:1100,y:500}]}]});
}
