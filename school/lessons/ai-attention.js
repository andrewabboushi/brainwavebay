/* A17. Attention, by hand. Vaswani et al. 2017, "Attention is all you need", arxiv 1706.03762: softmax(QK^T / sqrt(d)) V; the division keeps large scores from making the softmax's slopes vanish.
   Every number on screen is computed below from the hand-picked lists (two numbers per word; the 2017 model used 64). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,tiles,cast}=School.K,GR="#2f8f3c",QC="#cfe4ff",KC="#ffe2b8",VC="#e3f5c9";
const W=["crab","ate","because","it"],Q=[[1,1],[2,0],[0,1],[2,1]],K=[[2,1],[0,1],[0,0],[1,0]],V=[[8,2],[1,6],[0,1],[1,0]];
const dotp=(a,b)=>a[0]*b[0]+a[1]*b[1],soft=r=>{const x=r.map(Math.exp),s=x.reduce((a,b)=>a+b);return x.map(v=>v/s)};
const SC=K.map(k=>dotp(Q[3],k)),DV=SC.map(s=>s/Math.SQRT2),SH=soft(DV),BL=[0,1].map(d=>SH.reduce((a,s,i)=>a+s*V[i][d],0));
const cell=(x,y,v,c,w=70)=>box(x-w/2,y-34,w,68,c,8,4)+t(x,y+16,v,46);
const list=(x,y,p,c)=>cell(x-37,y,p[0],c)+cell(x+37,y,p[1],c);
const TX=[430,650,880,1110];
const words=(y=100)=>W.map((w,i)=>`<g class="w">${box(TX[i]-(i===2?105:80),y-42,i===2?210:160,84,i===3?C.yellow:"#fff",14,5)}${t(TX[i],y+17,w,50)}</g>`).join("");
const three=D("th",g=>{g.innerHTML=[["Query","what am I looking for?",QC],["Key","what have I got to offer?",KC],["Value","what I'll actually pass on",VC]].map(([a,b,c],i)=>`<g class="r">${box(350,80+i*180,860,150,c,20,6)}${t(390,175+i*180,a,68,ink,"start")}${t(1180,172+i*180,b,46,C.brick,"end")}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,.16+Math.max(0,m("r"+i))*3))});
/* the sum: stages q, k, one, all, dv, sh */
const sum=(id,full)=>D(id,g=>{g.innerHTML=words(90)+G("qq",t(330,232,"“it” asks",44,ink,"start")+list(600,218,Q[3],QC))+G("kk",W.map((_,i)=>list(TX[i],340,K[i],KC)).join(""))+range(4,i=>`<g class="sc">${t(TX[i],458,"= "+SC[i],64,C.brick)}</g>`).join("")+G("wk",t(1000,234,"2 × 2 + 1 × 1 = 5",56,C.brick))+(full?W.map((_,i)=>`<g class="sh"><rect x="${TX[i]-60}" y="${640-SH[i]*140}" width="120" height="${SH[i]*140}" fill="${C.yellow}" ${S(5)}/>${t(TX[i],SH[i]>.5?590:628-SH[i]*140,Math.round(SH[i]*100)+"%",54)}</g>`).join(""):"");const sc=qa(g,"sc"),sh=qa(g,"sh"),[qq,kk,wk]=q(g,"qq","kk","wk");return(s,TT,m)=>{op(qq,full?1:m("q")*3);op(kk,full?1:m("k")*3);op(wk,full?0:m("one")*3);sc.forEach((x,i)=>op(x,full?1:i?(m("all")-i*.3)*3:m("one")*3-1.5));sh.forEach((x,i)=>op(x,(m("sh")-i*.2)*3))}});
const divide=D("dv",g=>{const a=[5,1,0,2],b=a.map(x=>x*4),R=[["Small scores",soft(a.map(x=>x/Math.SQRT2)),"#8fd14f"],["Scores four times bigger",soft(b.map(x=>x/Math.SQRT2)),C.red]];g.innerHTML=R.map(([n,p,c],k)=>`<g class="r">${t(520+k*460,110,n,44)}${p.map((v,i)=>`<rect x="${345+k*460+i*92}" y="${500-v*330}" width="78" height="${Math.max(3,v*330)}" fill="${c}" ${S(5)}/>`).join("")}${line([[335+k*460,500],[715+k*460,500]],ink,6)}${t(520+k*460,570,k?"one word takes it all":"others still get a say",44,C.brick)}</g>`).join("");const r=qa(g,"r");return(s,TT,m)=>r.forEach((x,i)=>op(x,m("r"+i)*3))});
const blend=D("bl",g=>{const nn=v=>v.toFixed(1);g.innerHTML=words(90)+W.map((_,i)=>`<g class="v">${list(TX[i],230,V[i],VC)}</g>${`<g class="p">${t(TX[i],330,"× "+Math.round(SH[i]*100)+"%",50,C.brick)}${arrow(TX[i],350,mix(TX[i],770,.6),440,C.purple,4+SH[i]*16)}</g>`}`).join("")+G("o",cell(712,515,nn(BL[0]),C.yellow,108)+cell(828,515,nn(BL[1]),C.yellow,108)+t(770,630,"the new “it”: mostly crab",54,C.brick));const v=qa(g,"v"),p=qa(g,"p"),[o]=q(g,"o");return(s,TT,m)=>{v.forEach(x=>op(x,m("v")*3));p.forEach((x,i)=>op(x,(m("p")-i*.15)*3));op(o,m("o")*3)}});
const grid=D("gr",g=>{const M=Q.map((qv,i)=>{const s=soft(K.slice(0,i+1).map(k=>dotp(qv,k)/Math.SQRT2));return range(4,j=>j<=i?s[j]:null)});g.innerHTML=t(820,66,"looks at…",44,"#5b678a")+W.map((w,j)=>t(610+j*160,124,w,44)).join("")+W.map((w,i)=>t(510,202+i*108,w,46,ink,"end")).join("")+range(4,i=>range(4,j=>`<g class="c">${box(532+j*160,140+i*108,156,102,M[i][j]===null?"#cfc6ae":"#fff",10,4)}${M[i][j]===null?`<path d="M${590+j*160} ${171+i*108}l40 40m0-40l-40 40" ${S(8,"#9b9279")}/>`:`<rect x="${532+j*160}" y="${140+i*108}" width="156" height="102" rx="10" fill="${C.yellow}" opacity="${M[i][j].toFixed(2)}"/>`+t(610+j*160,208+i*108,Math.round(M[i][j]*100)+"%",46)}</g>`).join("")).join("");const c=qa(g,"c");return(s,TT,m)=>c.forEach((x,k)=>{const i=k/4|0,j=k%4;op(x,j>i?m("no")*3:(m("go")-i*.45)*3)})});
const formula=D("fo",g=>{g.innerHTML=t(780,300,"softmax( Q · K ÷ √d ) × V",74,"#fff")+t(780,400,"2017",60,C.yellow);return()=>{}});
School.lesson({id:"ai-attention",who:"quill",pip:"Pip was hiding behind the word it.",
 goals:["What queries, keys and values are","How to work out attention with a pencil","Why every word can do it at the same moment"],
 words:[["Query, key, value","Three short lists of numbers made from each word: what it's looking for, what it offers, and what it passes on."],["Dot product","Multiply two lists together, number by number, and add up. A big answer means that they match well."],["Softmax","A sum that turns any scores into shares that add up to one."]],
 boss:["Attention mixes words together. Where does the thinking about the mixture happen?","In the step that comes straight after. Each word's new list of numbers goes through a small network of its own, which can react to what has just been mixed in. Attention gathers, and that network digests. Then the pair of them is repeated, floor after floor. The next lesson climbs the tower."],
 next:{place:"math",text:"Warm up your times tables at Number Peaks."},
 scenes:[
 {title:"Three lists for every word",bg:"paper",host:"quill",items:[three],beats:[
  {say:"What sums is attention actually doing? Multiplying, adding, and sharing out. That's all. And today, we'll do every one of them ourselves."},
  {say:"Every word gets turned into three short lists of numbers. The first is its query. That's what the word is looking for.",mark:["r0@=query"],sfx:["tick@=query"]},
  {say:"The second is its key. That's what it's got to offer. And the third is its value. That's what it hands over, if somebody picks it.",mark:["r1@=key","r2@=value"],sfx:["tick@=key","tick@=value"]},
  {say:"It's like a very keen library. A query is what you ask for, a key is the label on the spine, and a value is what's inside the book.",act:["hop@=library"]}]},
 {title:"Does it match?",bg:"paper",host:"quill",items:[sum("s0"),School.K.pip(1110,34,.5)],beats:[
  {say:"Four words. Crab ate because it. The word it needs to know what it means. So here's its query: two, one. I picked these numbers. A real model learns them.",mark:["q@=its query"],sfx:["pop@=its query"]},
  {say:"And here's everybody's key. To see how well two lists match, multiply them together, and add it up.",mark:["k@=everybody's"],sfx:["pop@=everybody's"]},
  {say:"Take the crab. Two times two is four. One times one is one. That's five.",mark:["one@=four"],sfx:["ding@=five"]},
  {say:"Your turn. The last word's key is one, zero. What does it score with its own query, two, one?"},
  {call:true,x:1110,y:470},
  {say:"Two times one, plus one times nothing. That's two. And the others come to one, and zero. The crab wins.",mark:["all@0"],sfx:["ding@=crab wins"]}]},
 {title:"Scores into shares",bg:"paper",host:"quill",items:[sum("s1",1)],beats:[
  {say:"Now turn those scores into shares that add up to a whole. First, make them all a bit smaller. Then a sum called softmax does the sharing.",mark:["sh@=softmax"],sfx:["whoosh@=softmax"]},
  {say:"So the word it gives most of its attention to the crab. Around four fifths. It has a little look at itself, and hardly bothers with the rest."}]},
 {title:"Why make them smaller?",bg:"paper",host:"quill",items:[divide],beats:[
  {say:"Why did I shrink them first? These are fine. The biggest score wins, but the others still get a say.",mark:["r0@=fine"]},
  {say:"But real lists are long, sixty-four numbers or more, and long sums give big scores. Then one word grabs everything. The learning gets stuck, because a tiny nudge makes no difference.",mark:["r1@=big scores"],sfx:["thud@=grabs"]},
  {say:"So you divide by the square root of how long the list is. It's a small tidy-up, and without it, the big ones train badly."}]},
 {title:"Mix it together",bg:"paper",host:"quill",items:[blend],beats:[
  {say:"Last step. Here are the values, what each word hands over. Take four fifths of the crab's, and a little bit of everybody else's.",mark:["v@=values","p@=four fifths"],sfx:["pop@=values"]},
  {say:"Add them up, and that's added to the word it. The word went in meaning nearly nothing. It comes out meaning, mostly, crab.",mark:["o@=Add them up"],sfx:["ding@=mostly"],act:["hop@=mostly"]}]},
 {title:"Everybody at once",bg:"paper",host:"quill",items:[grid],beats:[
  {say:"And it isn't only that one word. Every word does it, for all the words before it. Here's the whole table.",mark:["go@=Every word"]},
  {say:"None of these sums has to wait for another. So thousands of little workers can do them all at the same time. That's why those chips matter so much."},
  {say:"The grey boxes are crossed out. When you're learning to guess the next word, it's cheating to peek at it.",mark:["no@=crossed"],sfx:["wrong@=cheating"],act:["shake@=cheating"]}]},
 {title:"The boss question",bg:"boss",host:"quill",items:[School.K.boss(),formula],beats:[
  {say:"And that's it. That's the line from the famous paper in 2017. You've just done every part of it with a pencil.",show:["boss@0"]},
  {say:"But look at what it does. It shares, and it mixes. It never stops to think. So here's the boss question. Where does the thinking about the mixture happen?",sfx:["ding@=boss question"]},
  {call:true,x:780,y:510}]}]});
globalThis.__att={SC,SH,BL};
}
