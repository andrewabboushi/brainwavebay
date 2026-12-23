/* A19. Blame flows backwards. Working errors backwards through a network: Rumelhart, Hinton and Williams 1986, Nature 323, 533.
   The letter model is real: it's trained on the crab story when this lesson opens (3 letters in, 24 middle numbers, 28 possible letters out, by backpropagation with the Adam rule, fixed seed), and the writing shown is what it wrote at each stage. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c";
const STORY="the crab sat on the boat. the boat sat on the sea. the crab saw a fish. the fish saw a boat. a big fish sat on the crab. the crab ran to the sea. the big boat ran to the crab. the fish ate a big lunch. the crab ate the lunch. ";
const AT=[0,10,20,150];let R=null;
const train=()=>{if(R)return R;const L=[..." .abcdefghijklmnopqrstuvwxyz"],nV=L.length,E=8,Hn=24,X=[...STORY].map(c=>L.indexOf(c)),N=X.length;
 const n1=nV*E,n2=3*E*Hn,n3=Hn,n4=Hn*nV,n5=nV,tot=n1+n2+n3+n4+n5,w=new Float64Array(tot),gr=new Float64Array(tot),M=new Float64Array(tot),Vv=new Float64Array(tot);
 let sd=7;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647-.5};for(let i=0;i<tot;i++)w[i]=r()*(i<n1?1:.3);
 const o2=n1,o3=o2+n2,o4=o3+n3,o5=o4+n4,h=new Float64Array(Hn),p=new Float64Array(nV),dh=new Float64Array(Hn),x=new Float64Array(3*E);
 const fwd=(a,b,c)=>{const cs=[a,b,c];for(let k=0;k<3;k++)for(let j=0;j<E;j++)x[k*E+j]=w[cs[k]*E+j];for(let i=0;i<Hn;i++){let z=w[o3+i];const b0=o2+i*3*E;for(let j=0;j<3*E;j++)z+=w[b0+j]*x[j];h[i]=Math.tanh(z)}let mx=-1e9;for(let v=0;v<nV;v++){let z=w[o5+v];const b0=o4+v*Hn;for(let i=0;i<Hn;i++)z+=w[b0+i]*h[i];p[v]=z;if(z>mx)mx=z}let s=0;for(let v=0;v<nV;v++){p[v]=Math.exp(p[v]-mx);s+=p[v]}for(let v=0;v<nV;v++)p[v]/=s};
 const loss=[],text=[];
 const write=()=>{let a=X[N-3],b=X[N-2],c=X[N-1],o="",z=11;for(let k=0;k<26;k++){fwd(a,b,c);z=(z*16807)%2147483647;let u=z/2147483647,v=0;for(;v<nV-1;v++){u-=p[v];if(u<=0)break}o+=L[v];a=b;b=c;c=v}return o};
 for(let st=0;st<=150;st++){if(AT.includes(st))text.push(write());gr.fill(0);let l=0;
  for(let k=0;k<N;k++){const a=X[(k+N-3)%N],b=X[(k+N-2)%N],c=X[(k+N-1)%N],y=X[k],cs=[a,b,c];fwd(a,b,c);l-=Math.log(p[y]);p[y]-=1;dh.fill(0);
   for(let v=0;v<nV;v++){const d=p[v],b0=o4+v*Hn;gr[o5+v]+=d;for(let i=0;i<Hn;i++){gr[b0+i]+=d*h[i];dh[i]+=d*w[b0+i]}}
   for(let i=0;i<Hn;i++){const d=dh[i]*(1-h[i]*h[i]),b0=o2+i*3*E;gr[o3+i]+=d;for(let j=0;j<3*E;j++){gr[b0+j]+=d*x[j];gr[cs[j/E|0]*E+j%E]+=d*w[b0+j]}}}
  loss.push(l/N);const t1=st+1;for(let i=0;i<tot;i++){const d=gr[i]/N;M[i]=.9*M[i]+.1*d;Vv[i]=.99*Vv[i]+.01*d*d;w[i]-=.02*M[i]/(1-Math.pow(.9,t1))/(Math.sqrt(Vv[i]/(1-Math.pow(.99,t1)))+1e-8)}}
 return R={loss,text,tot,shown:[]}};
const surprise=D("su",g=>{const X=p=>400+p*760,Y=l=>540-l*82;g.innerHTML=line([[400,120],[400,540],[1190,540]],ink,7)+line(range(97,i=>{const p=.006+i*.01035;return[X(p),Y(-Math.log(p))]}),C.red,9)+t(780,620,"chance it gave the right word",48)+t(430,104,"surprise",50,C.brick,"start")+t(1160,590,"100%",44)+t(400,590,"0%",44)+[[.01,"1% → 4.6"],[.5,"50% → 0.7"],[1,"100% → 0"]].map(([p,s],i)=>`<g class="r">${dot(X(p),Y(-Math.log(p)),17,C.yellow,6)}${t(X(p)+[40,20,-20][i],Y(-Math.log(p))+[30,-34,-50][i],s,50,ink,i===2?"middle":"start")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const chain=D("ch",g=>{const X=[370,600,830,1060];g.innerHTML=line([[370,300],[1130,300]],ink,8)+[["2",370],["6",715],["3",1060]].map(([s,x])=>at(x,300,dot(0,0,54,"#fff",6)+t(0,22,s,64))).join("")+[["× 3",540,C.blue,"Knob A"],["× ½",890,C.orange,"Knob B"]].map(([s,x,c,n])=>box(x-68,250,136,100,c,18,6)+t(x,320,s,60)+t(x,220,n,50)).join("")+G("w",t(1120,130,"wanted 5",52,C.brick))+G("b",`<path d="M1060 390C1000 470 940 470 890 390" fill="none" ${S(12,C.red)}/><path d="M890 390C780 500 620 500 540 390" fill="none" ${S(12,C.red)}/><path d="M524 420l14-36 30 24zM874 420l14-36 30 24z" fill="${C.red}"/>`)+`<g class="r">${t(1000,540,"up by 1 → adds 6",50,"#b8640a")}</g><g class="r">${t(520,540,"up by 1 → adds 1",50,"#2a7fb8")}</g><g class="r">${t(520,620,"2 × ½ = 1",54,C.brick)}</g>`;const r=qa(g,"r"),[w,b]=q(g,"w","b");return(s,TT,m)=>{op(w,m("w")*3);op(b,m("b")*3);r.forEach((x,i)=>op(x,m("r"+i)*3))}});
const back=D("ba",g=>{const N=[4,6,6,4,1],X=i=>420+i*185,Y=(i,j)=>330+(j-(N[i]-1)/2)*80;g.innerHTML=range(4,i=>range(N[i],a=>range(N[i+1],b=>`<path class="e${i}" d="M${X(i)} ${Y(i,a)}L${X(i+1)} ${Y(i+1,b)}" ${S(3,"#d6cba6")}/>`).join("")).join("")).join("")+N.map((n,i)=>range(n,j=>dot(X(i),Y(i,j),26,"#fff",5)).join("")).join("")+t(780,630,"",56,C.brick,"middle","n");const es=range(4,i=>qa(g,"e"+i)),[n]=q(g,"n");return(s,TT,m)=>{const b=m("b"),f=m("f"),on=b>=0?3.8-(b*2)%5:f>=0?(f*2)%5-.2:-9;n.textContent=b>=0?"← blame":f>=0?"guess →":"";es.forEach((L,i)=>{const h=cl(1.1-Math.abs(on-i));L.forEach((x,k)=>{x.setAttribute("stroke",h>.1?(b>=0?C.red:C.blue):"#d6cba6");x.setAttribute("stroke-width",(3+h*(1+rnd(k*3+i)*7)).toFixed(1))})})}});
const letters=D("le",g=>{const{loss,text}=train(),X=i=>370+Math.sqrt(i/150)*820,Y=l=>300-l*62;g.innerHTML=line([[370,70],[370,300],[1200,300]],ink,6)+t(400,92,"surprise per letter",46,C.brick,"start")+`<polyline class="p" fill="none" ${S(8,C.red)}/>`+`<g class="k">${dot(0,0,17,C.yellow,6)}</g>`+text.map((s,i)=>`<g class="r">${t(410,392+i*74,AT[i],46,C.brick,"middle")}${box(480,350+i*74,750,64,"#fff",10,4)}<text x="500" y="${396+i*74}" font-family="monospace" font-weight="700" font-size="44" fill="${ink}" xml:space="preserve">${s}</text></g>`).join("");const[p,k]=q(g,"p","k"),r=qa(g,"r");return(s,TT,m)=>{const v=[0,1,2,3].map(i=>m("t"+i));let st=0;v.forEach((x,i)=>{if(x>=0)st=i?mix(AT[i-1],AT[i],e(x,1.2)):0;op(r[i],i?(x-1)*3:x*3)});const n=Math.round(st);p.setAttribute("points",loss.slice(0,n+1).map((l,i)=>X(i).toFixed(1)+","+Y(l).toFixed(1)).join(" "));tr(k,X(n),Y(loss[n]),0,1)}});
const big=D("bi",g=>{g.innerHTML=dot(500,400,8,C.yellow,3)+t(500,490,"ours",56,"#fff")+dot(960,400,190,C.yellow,8)+t(960,420,"a giant",70);return()=>{}});
School.lesson({id:"ai-backwards",who:"quill",pip:"Pip was sitting next to Knob A.",
 goals:["How to measure how wrong a guess is","How blame is shared out, with a sum called the chain rule","What learning looks like, in a small model that really trains"],
 words:[["Loss","A number for how wrong the model is. Training makes it smaller. For words, it's how surprised the model was by the right answer."],["Gradient","For every knob, how much the loss would change if you nudged it."],["Backpropagation","Working out all of those at once, by going backwards from the answer."]],
 boss:["What changes when the model is a million times bigger?","The method hardly changes at all. It's the same loss, the same blame, and the same tiny nudges. What changes is everything around it: how much there is to read, how the work is split between thousands of chips, and what you can expect for your money. That's the next lesson."],
 next:{place:"math",text:"Meet Numi's slopes in the Schoolhouse, or climb at Number Peaks."},
 scenes:[
 {title:"How surprised were you?",bg:"paper",host:"quill",items:[surprise],beats:[
  {say:"How does it find the right numbers? First, it needs to know how wrong it is. So we measure its surprise at the right answer."},
  {say:"If it was completely sure, and it was right, there's no surprise at all. If it gave the right word half a chance, a little.",mark:["r2@=no surprise","r1@=half"],sfx:["tick@=no surprise","tick@=half"]},
  {say:"But if it only gave the right word one chance in a hundred, that's a big surprise. The proper name for this score is the loss, and we want it small.",mark:["r0@=one chance"],sfx:["wrong@=big surprise"]}]},
 {title:"Who's to blame?",bg:"paper",host:"quill",items:[chain,School.K.pip(430,140,.5)],beats:[
  {say:"Here's a tiny machine with two knobs. Two goes in. Times three makes six. Times a half makes three. But we wanted five.",mark:["w@=wanted five"],sfx:["wrong@=wanted five"]},
  {say:"Which knob would help more, if you turned it up by one?"},
  {call:true,x:1130,y:480},
  {say:"Work backwards from the answer. Turn knob {b} up by one, and you add one more six. That's a lot.",mark:["b@=backwards","r0@=add one more"],sfx:["ding@=lot"],hide:["pip@0"]},
  {say:"Now for knob {a}. Turning it up by one adds two. But then that two goes through the half. So you only get one.",mark:["r1@=only get","r2@=through the half"]},
  {say:"Did you see that? To get the blame for a knob further back, you multiply along the way. It's called the chain rule. If you've met Numi's slopes, it's slopes times slopes."}]},
 {title:"Backwards through the tower",bg:"paper",host:"quill",items:[back],beats:[
  {say:"A real network does the same. Forwards, to make a guess.",mark:["f@=Forwards"],sfx:["whoosh@=Forwards"],dur:5.5},
  {say:"Then backwards, passing the blame from floor to floor. At the end, every single knob knows which way to turn, and by how much.",mark:["b@=backwards"],sfx:["whoosh@=backwards"]},
  {say:"Here's why it's so clever. You could test the knobs one at a time, but with billions of knobs, that's billions of guesses. Going backwards costs about as much as a few.",act:["hop@=a few"]},
  {say:"Then nudge every knob a tiny bit, and do it all again. It was made famous in 1986. It took years for the computers to catch up."}]},
 {title:"Watch one learn",bg:"paper",host:"quill",items:[letters],beats:[
  {say:"Now for a real one. It has just learned this on your own device, while the lesson was opening."},
  {say:"It reads our crab story, one letter at a time. Before any training, it writes this.",mark:["t0@=it writes this"],dur:8.5},
  {say:"Beautiful. Ten nudges later, it's found out that some letters are common.",mark:["t1@=Ten nudges"],sfx:["tick@=Ten nudges"],dur:7},
  {say:"Twenty nudges, and there are bits that you could almost read out.",mark:["t2@=Twenty"],sfx:["tick@=Twenty"],dur:7},
  {say:"And a hundred and fifty.",mark:["t3@=hundred"],sfx:["ding@=hundred"],dur:4.5},
  {say:"Words! Nobody told it what a word is. Nobody told it how to spell crab. It was only ever trying to be a bit less surprised by the next letter.",act:["spin@=Words"]}]},
 {title:"What it doesn't get told",bg:"paper",host:"quill",items:[A("no",780,330,["No rules of spelling","No grammar book","Just: a bit less surprised, please"].map((s,i)=>box(-430,-230+i*160,860,130,["#ffd9d9","#ffd9d9","#e3f5c9"][i],20,6)+t(0,-146+i*160,s,54)).join(""))],beats:[
  {say:"That's the thing to hold on to. There's only one goal, and it's a very dull one. Spelling, grammar and facts turn up because they help with it."},
  {say:"It also means it learned to match the writing. It never had a goal of being right. That comes back to bite us later on."}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),big],beats:[
  {say:"Our little model has about fifteen hundred knobs, and it reads one very short story. The giants have hundreds of billions, and read a library.",show:["boss@0"]},
  {say:"So here's the boss question. What has to change, when it's a hundred million times bigger?",sfx:["ding@=boss question"]},
  {call:true,x:560,y:270}]}]});
globalThis.__lt=train;
}
