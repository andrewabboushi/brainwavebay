/* M6. The average trap. Ten people: nine at 30 to 50 thousand and one with a billion gives a mean of about 100 million, median about 41 thousand.
   Small samples swing more: small schools are over-represented at both ends of test tables (H. Wainer, "The Most Dangerous Equation", American Scientist, 2007). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
const cols=[C.red,C.blue,C.green,C.orange,C.purple,"#f15bb5","#4cc9f0","#a0c334","#ff9f1c"],W=[30,33,36,38,40,42,44,47,50];
const cafe=D("cf",g=>{g.innerHTML=`<path d="M350 480H1230" ${S(8)}/>`+W.map((w,i)=>`<g class="p">${School.K.person(cols[i])}${t(0,58,w+"k",34)}</g>`).join("")+G("rich",School.K.person(C.yellow)+t(0,58,"1 billion",34))+G("me",t(800,170,"",58,C.brick))+G("md",t(800,250,"",58,"#2f8f3c"));const ps=qa(g,"p"),[r,me,md]=q(g,"rich","me","md");
 return(s,TT,m)=>{const u=e(m("walk"),1.8),gone=u>0;ps.forEach((p,i)=>{tr(p,mix(400+i*96,390+i*84,u),470,0,1.25);op(p,m("one")>=0?(i===4&&u===0||(u>0&&(i===4))?1:.35):1)});tr(r,mix(1200,1180,u),470,0,1.25);op(r,gone?1:0);op(me,m("me")*3);op(md,m("md")*3);me.firstChild.textContent="Mean: "+(m("boom")>=0?"100,036,000":"40,000")+" dollars";md.firstChild.textContent="Median: "+(m("b2")>=0?"41,000":"40,000")+" dollars"}});
/* sharing out piles into equal ones */
const share=D("sh",g=>{const H=[2,9,4,1,4],N=range(20,i=>i);let k=0;const src=[],dst=[];H.forEach((h,c)=>range(h,j=>src.push([c,j])));range(20,i=>dst.push([i%5,i/5|0]));/* keep blocks that already fit */const keep=src.map(([c,j])=>j<4),free=[];range(5,c=>range(4,j=>{if(j>=H[c])free.push([c,j])}));let f=0;const to=src.map((p,i)=>keep[i]?p:free[f++]);
 g.innerHTML=`<path d="M430 560H1170" ${S(8)}/>`+src.map(([c],i)=>`<g class="b">${box(-52,-38,104,38,cols[c],6,5)}</g>`).join("")+G("ln",`<path d="M430 ${560-4*42}H1170" ${S(6,C.brick)} stroke-dasharray="16 12"/>`+t(1180,560-4*42+14,"4",56,C.brick,"start"));const bs=qa(g,"b"),l=q(g,"ln")[0];return(s,TT,m)=>{const v=m("go");bs.forEach((b,i)=>{const u=e(cl((v-i*.08)/.9)),a=src[i],z=to[i];tr(b,500+140*mix(a[0],z[0],u),560-42*mix(a[1],z[1],u)-(keep[i]?0:120*Math.sin(u*PI)*.5))});op(l,m("ln")*3)}});
const line9=D("ln9",g=>{g.innerHTML=`<path d="M380 470H1210" ${S(8)}/>`+range(5,i=>`<g class="p">${School.K.person(cols[i])}${t(0,60,[31,36,40,48,900][i],40)}</g>`).join("")+G("mk",arrow(790,180,790,290,"#2f8f3c",10)+t(790,150,"The middle one",54,"#2f8f3c"));const ps=qa(g,"p"),mk=q(g,"mk")[0];return(s,TT,m)=>{ps.forEach((p,i)=>tr(p,450+i*170,460,0,1.5));op(mk,m("mk")*3)}});
const river=D("rv",g=>{const top=260,pts=[[330,top],[330,330],[470,325],[640,330],[730,360],[800,560],[900,575],[960,400],[1060,335],[1280,325],[1280,top]];g.innerHTML=win(300,60,980,660,`<rect x="300" y="${top}" width="980" height="460" fill="#c99a5b"/><path d="M${pts.map(p=>p.join(" ")).join("L")}z" fill="#6cc3ee" ${S(6)}/><path d="M330 ${top+120}H1280" ${S(5,"#fff")} stroke-dasharray="16 14"/>`)+G("w",School.K.person(C.orange))+t(560,470,"Average: 1 metre",48,"#fff")+at(1130,190,box(-110,-60,220,100,"#ffe9b8",10,6)+t(0,-12,"Average",36)+t(0,28,"depth 1 m",36)+`<path d="M0 40V130" ${S(10,"#8a5a2b")}/>`);const w=q(g,"w")[0];return(s,TT,m)=>{const v=m("go"),x=v<0?400:Math.min(850,400+v*85),y=x<700?330:x<800?mix(340,470,(x-700)/100):470+6*Math.sin(TT*3);tr(w,x,y,x>=790?6*Math.sin(TT*4):0,1.35)}});
const spread=D("sp",g=>{const mk=(y,c,sd,n)=>range(24,i=>{const z=[-1.9,-1.4,-1.1,-.9,-.75,-.6,-.45,-.32,-.2,-.12,-.05,0,0,.05,.12,.2,.32,.45,.6,.75,.9,1.1,1.4,1.9][i];return dot(800+z*sd,y-((i*7)%4)*26,12,c,4)}).join("")+`<path d="M420 ${y+22}H1180" ${S(6)}/>`+t(500,y+72,n,46);g.innerHTML=G("a",mk(270,C.blue,45,"Town A"))+G("b",mk(480,C.orange,185,"Town B"))+`<path d="M800 150V505" ${S(5,C.brick)} stroke-dasharray="12 12"/>`+t(800,130,"Average day: 20 degrees",48,C.brick)+t(420,630,"0",44)+t(1180,630,"40",44);const[a,b]=q(g,"a","b");return(s,TT,m)=>{op(a,m("a")*3);op(b,m("b")*3)}});
/* repeated coin-toss experiments, small and large */
const toss=D("ts",g=>{const row=(n,y,sd0,k)=>{const o=range(26,i=>{let h=0;for(let j=0;j<n;j++)if(rnd(i*977+j*31+n)<.5)h++;return h/n});return o.map((p,i)=>`<circle class="${k}" cx="${(430+p*740).toFixed(1)}" cy="${y-((i*5)%6)*17}" r="13" fill="${k==="s"?C.orange:C.blue}" ${S(4)}/>`).join("")};g.innerHTML=[290,510].map(y=>`<path d="M430 ${y+24}H1170" ${S(6)}/>`).join("")+row(8,290,0,"s")+row(400,510,0,"l")+t(800,160,"Toss it 8 times",50)+t(800,392,"Toss it 400 times",50)+t(430,600,"All tails",42)+t(800,600,"Half",42)+t(1160,600,"All heads",42);const a=qa(g,"s"),b=qa(g,"l");return(s,TT,m)=>{a.forEach((x,i)=>op(x,(m("s")-i*.13)*6));b.forEach((x,i)=>op(x,(m("l")-i*.13)*6))}});
const school=D("sc",g=>{const n=range(44,i=>{const big=i%2,sz=big?.55+.45*rnd(i):.02+.2*rnd(i),z=(rnd(i+70)+rnd(i+170)+rnd(i+270)-1.5)*1.2;return[430+sz*730,cl(350-z*(big?55:215)*(big?1:1-.6*sz),170,545)]});g.innerHTML=`<path d="M420 150V570H1190" fill="none" ${S(7)}/><path d="M420 350H1190" ${S(4,"#9aa4bf")} stroke-dasharray="10 12"/>`+n.map(p=>dot(p[0],p[1],12,p[0]<600?C.orange:C.blue,4)).join("")+t(530,625,"Small schools",44)+t(1040,625,"Big schools",44)+G("hi",`<ellipse cx="500" cy="190" rx="120" ry="66" fill="none" ${S(8,C.brick)}/>`+t(640,190,"The best",50,C.brick,"start"))+G("lo",`<ellipse cx="500" cy="505" rx="120" ry="66" fill="none" ${S(8,C.brick)}/>`+t(640,525,"And the worst",50,C.brick,"start"));const[h,l]=q(g,"hi","lo");return(s,TT,m)=>{op(h,m("hi")*3);op(l,m("lo")*3)}});
School.lesson({id:"maths-averages",who:"numi",pip:"Pip was standing by the river sign.",
 goals:["What the mean and the median each tell you","Why the spread matters as much as the middle","Why small samples can fool you"],
 words:[["Mean","Add everything up and share it out equally. It's what most people mean by average."],["Median","The value in the middle, once everything is in order."],["Spread","How far apart the values are."],["Outlier","A value that sits a long way from all the others."],["Sample","The part of a group that you actually measured."]],
 boss:["Can nearly everyone be above average?","Yes! Take legs. Most people have two, and a few people have one or none. Nobody has three. So the mean is a tiny bit less than two, and nearly everybody has more legs than average. A few low values can pull the mean down below almost everyone. The median can't be tricked that way."],
 next:{place:"math",text:"Crunch some numbers at Number Peaks."},
 scenes:[
 {title:"Everyone's a millionaire",bg:"board",host:"numi",items:[T("ck",770,230,"253 people",96,"#fff"),P("ti",760,220,"The average trap",100,C.yellow)],beats:[
  {say:"To find someone who shares your own birthday, you'd need about two hundred and fifty-three people. It's the same number as the pairs among twenty-three. Lovely!",show:["ck@=two hundred"]},
  {say:"Now, a mystery. A billionaire walks into a small café. On average, everybody inside is now a millionaire. So why can't any of them buy a bigger cake?",hide:["ck"],show:["ti@0.02"],act:["hop@0.95"]}]},
 {title:"Share it out",bg:"paper",host:"numi",items:[T("av",780,320,"average = mean?",96,C.purple),share],beats:[
  {say:"When people say average, they usually mean the mean. That isn't a joke. That's its name!",show:["av@=mean the"],act:["hop@=joke"]},
  {say:"Here are five friends, with different piles of blocks. To find the mean, put everything together, and share it out equally.",hide:["av"],show:["sh@0.02"],mark:["go@=share"],sfx:["whoosh@=share"],dur:8.5},
  {say:"Four each. That's the mean. Notice that the second friend started with nine. The mean doesn't tell you that. It has flattened the story.",mark:["ln@=Four"],sfx:["ding@=Four"]}]},
 {title:"In the café",bg:"lab",host:"numi",items:[cafe],beats:[
  {say:"Back to the café. Here are nine people, and how much each of them earns in a year, in thousands of dollars.",show:["cf@0.02"]},
  {say:"The mean is forty thousand. There's another kind of average, called the median. Line everybody up in order, and pick the one in the middle.",mark:["me@=mean","md@=median","one@=pick"],sfx:["pop@=mean","pop@=median"]},
  {say:"That's forty thousand, too. So far, they agree. Then the door opens. In comes somebody who makes a billion.",mark:["walk@=In comes"],sfx:["whoosh@=In comes"],dur:8.5},
  {say:"The mean leaps to a hundred million dollars!",mark:["boom@=leaps"],sfx:["ding@=leaps"]},
  {say:"But the median only shuffles along by half a person. It goes to forty-one thousand. It hardly noticed.",mark:["b2@=forty-one"],act:["hop@=hardly"]},
  {say:"So which one is true? They both are. But if you want to know what a normal person in the café earns, ask for the median."}]},
 {title:"Who's in the middle?",bg:"paper",host:"numi",items:[line9],beats:[
  {say:"That's why news about house prices and wages often uses the median. A few enormous numbers can't push it around.",show:["ln9@0.05"],mark:["mk@=median"],sfx:["ding@=median"]},
  {say:"The mean is still useful, though. If you want to know how much pizza to order, you need the total, and the mean remembers the total. The median doesn't."}]},
 {title:"Don't wade in",bg:"outside",host:"numi",items:[river,School.K.pip(1130,120,.5)],beats:[
  {say:"There's a second trap. This river is one metre deep, on average. So it's safe to walk across, isn't it?",show:["rv@0.02","pip@0.02"]},
  {say:"Off we go.",mark:["go@0.02"],dur:6.5,sfx:["whoosh@0.75"]},
  {say:"Oh dear. Most of it is shallow, and one part is very deep. The average was perfectly true, and no help at all.",act:["shake@0.05"]},
  ]},
 {title:"The spread",bg:"paper",host:"numi",items:[spread],beats:[
  {say:"An average hides the spread. That's how far apart the numbers are. Here's a town where every day is around twenty degrees.",show:["sp@0.05"],mark:["a@=Here's"]},
  {say:"And here's one that freezes, and then bakes. They have exactly the same average, but you'd need a much bigger wardrobe.",mark:["b@0.05"],sfx:["pop@0.05"]}],
 },
 {title:"Too few to trust",bg:"paper",host:"numi",items:[toss],beats:[
  {say:"The third trap is my favourite, because it catches experts. Toss a coin eight times, and count the heads. Then do it all again, lots of times.",show:["ts@=Toss"],mark:["s@=lots"],dur:10.5},
  {say:"The results are all over the place. Sometimes you get nearly all heads, just by luck."},
  {say:"Now toss it four hundred times, and repeat that. Every single result is close to a half.",mark:["l@0.1"],dur:7,sfx:["ding@0.9"]},
  {say:"Small samples swing about. Big samples settle down."}]},
 {title:"The best schools are small?",bg:"paper",host:"numi",items:[school],beats:[
  {say:"This once fooled a lot of people. Somebody looked at the schools with the very best test scores, and noticed that many of them were small.",show:["sc@0.05"],mark:["hi@=best"],sfx:["ding@=best"]},
  {say:"So they decided that small schools must be better, and spent a fortune making schools smaller. Can you see what they forgot to check?",gap:2},
  {say:"The very worst scores were from small schools as well! With only a few students, one brilliant year, or one bad year, swings the average a long way.",mark:["lo@=worst"],sfx:["wrong@=worst"]},
  {say:"So when you hear an average, ask three things. Which average? How spread out? And how many did you count?",act:["hop@=ask"]}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[School.K.boss(),T("q",700,270,"Above average?",80,"#fff"),D("cr",g=>{g.innerHTML=range(7,i=>at(440+i*105,560,School.K.person(cols[i]),1.7)).join("")})],beats:[
  {say:"Now then. Boss question. It sounds like a silly one, but it isn't.",show:["boss@=Boss"],sfx:["ding@=Boss"]},
  {say:"Can nearly everybody be above average? Not half of them. Nearly all of them.",show:["cr@0.05","q@=above"]},
  {call:true,x:1130,y:190},
  {say:"If you think it's impossible, start by counting everyone's legs."}]}]});
}
