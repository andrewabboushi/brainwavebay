/* A10. A map of meaning. The moving map is real: nine words, each with two numbers, trained on which helper words they turn up with (logistic word2vec-style loss), so words used alike end up together.
   King - man + woman: Mikolov, Yih & Zweig 2013 (aclanthology N13-1090): close to "queen"; the best model solved almost 40% of their analogy questions, where guessing would get nearly none. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const W=["cat","dog","rabbit","boat","ship","canoe","soup","bread","cake"],X=["fluffy","stroke","sail","harbour","eat","bake"],
 L=[[1,1,0,0,0,0],[1,1,0,0,0,0],[1,1,0,0,.3,0],[0,0,1,1,0,0],[0,0,1,1,0,0],[0,0,1,.8,0,0],[0,0,0,0,1,.3],[0,0,0,0,1,1],[0,0,0,0,1,1]];
const TR=(()=>{const w=W.map((_,i)=>[(rnd(i*2+3)-.5)*2.4,(rnd(i*2+40)-.5)*2.4]),c=X.map((_,i)=>[(rnd(i*2+80)-.5)*.6,(rnd(i*2+120)-.5)*.6]),H=[];for(let k=0;k<=400;k++){if(k%10===0)H.push(w.map(v=>[...v]));const gw=w.map(()=>[0,0]),gc=c.map(()=>[0,0]);w.forEach((v,i)=>c.forEach((u,j)=>{const p=1/(1+Math.exp(-(v[0]*u[0]+v[1]*u[1]))),d=p-L[i][j];for(let a=0;a<2;a++){gw[i][a]+=d*u[a];gc[j][a]+=d*v[a]}}));w.forEach((v,i)=>{for(let a=0;a<2;a++)v[a]-=.09*(gw[i][a]+.04*v[a])});c.forEach((v,i)=>{for(let a=0;a<2;a++)v[a]-=.09*(gc[i][a]+.04*v[a])})}return H})();
const M=Math.max(...TR.flat(2).map(Math.abs)),KC=["#ffe2b8","#ffe2b8","#ffe2b8","#cfe4ff","#cfe4ff","#cfe4ff","#e3f5c9","#e3f5c9","#e3f5c9"];
/* keep labels from sitting on top of each other: a gentle push apart, worked out once for each snapshot */
const POS=TR.map(s=>{const p=s.map(v=>[780+v[0]/M*330,325-v[1]/M*215]);for(let r=0;r<60;r++)for(let i=0;i<9;i++)for(let j=0;j<i;j++){const dx=p[i][0]-p[j][0],dy=p[i][1]-p[j][1],ox=158-Math.abs(dx),oy=74-Math.abs(dy);if(ox>0&&oy>0){const s=(dy>=0?1:-1)*oy*.5;p[i][1]+=s;p[j][1]-=s;const h=(dx>=0?1:-1)*Math.min(ox,14)*.5;p[i][0]+=h;p[j][0]-=h}if(i===j+0)0;p[i][0]=cl(p[i][0],386,1160);p[i][1]=cl(p[i][1],86,564)}return p});
const map=(id,trained)=>D(id,g=>{g.innerHTML=box(300,40,950,570,"#fff",14,6)+line([[775,60],[775,590]],"#e6ddc2",4)+line([[320,325],[1230,325]],"#e6ddc2",4)+W.map((w,i)=>`<g class="w">${box(-76,-34,152,68,KC[i],14,4)}${t(0,15,w,46)}</g>`).join("")+t(775,664,"",48,C.brick,"middle","n");const w=qa(g,"w"),[n]=q(g,"n");return(s,TT,m)=>{const v=m("go"),k=trained?40:v<0?0:Math.min(40,v/.22),a=Math.floor(k),b=Math.min(40,a+1),f=k-a;w.forEach((x,i)=>tr(x,mix(POS[a][i][0],POS[b][i][0],f),mix(POS[a][i][1],POS[b][i][1],f)));n.textContent=trained?"":k?`After ${Math.round(k*10)} nudges`:"Random positions"}});
const row=D("ro",g=>{const v=["0.21","−1.40","0.07","0.93","−0.55","…"];g.innerHTML=box(560,70,440,120,"#ffe2b8",20,6)+t(780,152,"4,217 = cat",66)+arrow(780,206,780,290,ink,10)+v.map((x,i)=>`<g class="v">${box(330+i*152,310,142,90,"#fff",12,5)}${t(401+i*152,370,x,46)}</g>`).join("")+G("n",t(780,490,"thousands of numbers",60,C.brick));const a=qa(g,"v"),[n]=q(g,"n");return(s,TT,m)=>{a.forEach((x,i)=>op(x,m("v")<0?0:(m("v")-i*.2)*3));op(n,m("n")*3)}});
const place=D("pl",g=>{g.innerHTML=box(330,50,890,560,"#cfe9c0",14,6)+`<path d="M330 420Q560 340 760 450T1220 400V610H330z" fill="#9fd4f2" ${S(5)}/>`+line([[330,230],[1220,230]],"#fff",10)+line([[690,50],[690,420]],"#fff",10)+[[480,160,"B2","Library"],[900,330,"F4","Café"],[1060,150,"H2","Park"]].map(([x,y,k,n],i)=>`<g class="p">${dot(x,y,16,C.red,5)}${t(x,y+62,n,48)}</g>`).join("")+G("n",at(900,500,box(-250,-44,500,88,"#fff",14,5)+t(0,16,"7 across, 4 up = Café",46)));const p=qa(g,"p"),[n]=q(g,"n");return(s,TT,m)=>{op(n,m("n")*3)}});
const king=D("ki",g=>{const Q={man:[470,500],woman:[790,500],king:[560,210],queen:[880,210]};g.innerHTML=box(330,50,890,560,"#fff",14,6)+G("a1",arrow(560,500,680,500,C.purple,13)+t(620,466,"",44))+G("a2",arrow(650,210,776,210,C.purple,13))+Object.entries(Q).map(([w,[x,y]],i)=>`<g class="w${i}">${box(x-92,y-40,184,80,["#cfe4ff","#ffd9d9","#cfe4ff","#ffd9d9"][i],14,5)}${t(x,y+16,w,50)}</g>`).join("")+G("qq",t(1100,226,"← queen?",1,"#fff"))+G("s",t(775,360,"king − man + woman ≈ queen",54,C.brick));const[a1,a2,w3,s0]=q(g,"a1","a2","w3","s");return(s,TT,m)=>{op(a1,m("a")*3);op(a2,m("b")*3);op(w3,m("b")<0?0:(m("b")-.5)*3);op(s0,m("s")*3)}});
const bias=D("bi",g=>{g.innerHTML=box(330,60,890,540,"#fff",14,6)+[["he",470,170,"#cfe4ff"],["she",470,470,"#ffd9d9"],["pilot",900,200,"#fff1b8"],["nurse",900,440,"#fff1b8"]].map(([w,x,y,c])=>box(x-92,y-40,184,80,c,14,5)+t(x,y+16,w,50)).join("")+G("l",line([[566,172],[804,196]],C.red,10)+line([[566,466],[804,444]],C.red,10));const[l]=q(g,"l");return(s,TT,m)=>op(l,m("l")*3)});
const big=D("bg",g=>{g.innerHTML=range(120,i=>`<circle cx="${380+rnd(i)*800}" cy="${220+rnd(i+300)*340}" r="${3+rnd(i+90)*7}" fill="${[C.yellow,"#8fd14f",C.blue,C.pink][i%4]}" class="d"/>`).join("");const d=qa(g,"d");return(s,TT)=>d.forEach((c,i)=>c.setAttribute("opacity",(.4+.6*Math.abs(Math.sin(TT*1.3+i))).toFixed(2)))});
School.lesson({id:"ai-map",who:"quill",pip:"Pip was down by the water on the town map.",
 goals:["How a number on a list gets a meaning","Why words that are used alike end up close together","What the map picks up that we didn't ask for"],
 words:[["Embedding","The row of numbers that goes with a token: its position on the map of meaning."],["Vector","A list of numbers, used as a position or a direction."],["Dimension","One of the numbers in the list. A town map has two. A language model has thousands."]],
 boss:["These positions were learned. So where is all of that learning kept?","In numbers called weights. The positions on the map are weights, and so are all the numbers inside every layer that comes afterwards. A finished model is really one very large file full of them, and the next lesson opens one."],
 next:{place:"math",text:"Find your way by numbers at Number Peaks."},
 scenes:[
 {title:"A position, not a definition",bg:"paper",host:"quill",items:[row],beats:[
  {say:"How does a number on a list come to mean something furry? It's given a place to live. Each token on the list has its own row of numbers.",mark:["v@=row of numbers"],sfx:["tick@=row of numbers"]},
  {say:"Think of them as directions to a spot on a map. It just happens to be a map with thousands of directions, instead of two.",mark:["n@=thousands"]},
  {say:"Don't try to picture that. Nobody can. We'll use an ordinary flat map, and the idea is exactly the same.",act:["shake@=Nobody"]}]},
 {title:"Close means similar",bg:"paper",host:"quill",items:[place,School.K.pip(420,560,.55)],beats:[
  {say:"On a map of a town, two numbers tell you where the café is. Seven across, four up. You wouldn't say those numbers mean café. But they take you there.",mark:["n@=Seven"],sfx:["ding@=café"]},
  {say:"On a map of meaning, close together means alike. So how do you put a hundred thousand words in the right places? You don't. You let them move themselves."}]},
 {title:"You know a word by its friends",bg:"paper",host:"quill",items:[map("m0")],beats:[
  {say:"Here are nine words, dropped down anywhere. The rule is simple. If two words get used in the same kind of sentence, pull them together. If they don't, push them apart."},
  {say:"This is real, and it's learning on your screen. It's counting things like: which words turn up near fluffy? Which ones turn up near sail? Off they go.",mark:["go@=real"],sfx:["whoosh@=Off they go"],dur:11}]},
 {title:"Three little neighbourhoods",bg:"paper",host:"quill",items:[map("m1",1)],beats:[
  {say:"Look at that! Animals here, boats there, food over there. Nobody told it what an animal is. It only knew which words keep the same company.",act:["hop@=Look"],sfx:["ding@=Look"]},
  {say:"Where would you put the word puppy? Point at the spot."},
  {call:true,x:1120,y:140},
  {say:"Next to dog, I hope. You placed a new word without a dictionary, just by thinking about how it's used."}]},
 {title:"Directions mean something too",bg:"paper",host:"quill",items:[king],beats:[
  {say:"Now for the strange bit. In 2013, some researchers looked at the step from man to woman. It's an arrow on the map.",mark:["a@=arrow"],sfx:["tick@=arrow"]},
  {say:"Then they started at king, and took the same step. They landed very close to queen.",mark:["b@=same step"],sfx:["ding@=queen"],act:["spin@=queen"]},
  {say:"King, take away man, add woman. You can do sums with meanings! Well, roughly. It solved about four in ten puzzles like that. Guessing would've solved almost none.",mark:["s@=King"]}]},
 {title:"It learns our habits too",bg:"paper",host:"quill",items:[bias],beats:[
  {say:"But be careful. The map is drawn from things that people wrote. If people mostly wrote about pilots as he, and nurses as she, the map puts them that way.",mark:["l@=mostly wrote"],sfx:["wrong@=mostly wrote"]},
  {say:"Nobody decided that. It's an old habit of ours, turned into numbers. People who build these machines have to look for it, and try to undo it."}]},
 {title:"And then they move",bg:"paper",host:"quill",items:[A("mv",780,330,tiles(["the river","bank"],0,-150,{size:56}).svg+tiles(["the money in the","bank"],0,130,{size:56,fill:i=>i?C.yellow:"#fff"}).svg+t(0,0,"same start, different ending",52,C.brick))],beats:[
  {say:"One more thing. The word bank starts from one spot, whichever bank you mean. It's attention that moves it, once it's had a look at its neighbours."},
  {say:"So a word goes in as a place on the map. And layer by layer, it's nudged along, to the exact meaning that it has in your sentence.",act:["hop@=nudged"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),big],beats:[
  {say:"A hundred thousand words, and thousands of numbers for every one. That's hundreds of millions of numbers, just for the map.",show:["boss@0"]},
  {say:"And nobody typed any of them in. They were all learned. So here's the boss question. Where is all that learning kept?",sfx:["ding@=boss question"]},
  {call:true,x:780,y:390}]}]});
}
