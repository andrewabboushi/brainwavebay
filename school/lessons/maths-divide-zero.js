/* M2. Why you can't divide by zero. USS Yorktown, September 1997: a zero typed into a database led to a divide by zero that stopped the
   ship's engines for about 2 hours 45 minutes (Government Computer News, July and November 1998). Motor-driven mechanical calculators
   divide by repeated subtraction and spin without end when dividing by zero (TU Delft, Mechanical Calculators; Smithsonian-style demonstrations). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const cookie=(x,y,r=30)=>dot(x,y,r,"#d99a55",5)+range(5,i=>dot(x+r*.5*Math.cos(i*1.3+x),y+r*.5*Math.sin(i*1.3+x),r*.12,"#5b3a22",0)).join("");
const share=D("sh",g=>{g.innerHTML=range(3,i=>G("p",at(0,0,School.K.person([C.purple,C.green,C.orange][i]),1.35))).join("")+range(6,()=>G("c",cookie(0,0))).join("")+G("n",t(760,630,"",60));const ps=qa(g,"p"),cs=qa(g,"c"),n=q(g,"n")[0].firstChild;
 const pose=[[0,"6 cookies"],[3,"6 ÷ 3 = 2 each"],[2,"6 ÷ 2 = 3 each"],[1,"6 ÷ 1 = 6"],[0,"6 ÷ 0 = ?"]];
 const spot=(k,i)=>{const n=pose[k][0];if(!n)return[610+i*60,k?300:300];const w=i%n,lv=i/n|0,x=760+(w-(n-1)/2)*250;return[x+(n===1?(i%3-1)*68:(lv-.5*(6/n-1))*66),n===1?300-(lv>2?70:0):300]};
 return(s,TT,m)=>{let k=0;for(let j=1;j<5;j++)if(m("k"+j)>=0)k=j;const u=k?e(m("k"+k),.8):1,o=Math.max(0,k-1);cs.forEach((c,i)=>{const a=spot(o,i),b=spot(k,i);tr(c,mix(a[0],b[0],u),mix(a[1],b[1],u))});ps.forEach((p,i)=>{const N=pose[k][0];op(p,i<N?u*2:0);tr(p,760+(i-(N-1)/2)*250,560)});n.textContent=pose[k][1]}});
/* a calculator that counts how many times it can take the number away */
const mach=D("mc",g=>{g.innerHTML=box(520,170,480,390,"#7d8797",26)+box(556,206,408,96,"#e9f0d8",10)+G("s",t(760,272,"",60))+range(3,r=>range(5,c=>dot(590+c*84,360+r*60,20,r===2&&c===4?C.red:"#f3ead7",4)).join("")).join("")+G("w",at(0,0,`<circle r="46" fill="${C.wood}" ${S(6)}/><path d="M0-34V34M-34 0H34" ${S(7)}/>`))+G("ct",t(760,630,"",56));const[s1,w,ct]=q(g,"s","w","ct");
 return(s,TT,m)=>{const z=m("z"),a=m("a");let v,c,r=0;if(z>=0){const n=z<.6?0:Math.floor((z-.6)*(z-.6)*3+(z-.6)*3);v="6 − 0 = 6";c="Times taken away: "+n;r=z*z*70}else{const n=cl(Math.floor((a-.2)/1),0,3);v=a<0?"6 ÷ 2":n?`${8-2*n} − 2 = ${6-2*n}`:"6 ÷ 2";c=a<0?"":"Times taken away: "+n;r=n*120}
  s1.firstChild.textContent=v;ct.firstChild.textContent=c;tr(w,1010,300,r)}});
/* six divided by x */
const X0=780,Y0=370,kx=56,ky=5.6;const cx=x=>X0+x*kx,cy=y=>Y0-y*ky;
const curve=D("cv",g=>{const br=s=>range(90,i=>{const x=s*(6-i*(6-.11)/89);return[cx(x),cy(6/x)]}).filter(p=>p[1]>72&&p[1]<625);g.innerHTML=`<path d="M430 ${Y0}H1130M${X0} 76V625" ${S(5,"#fff")}/>`+t(1120,Y0+52,"Divide by",40,"#fff","end")+t(X0+26,664,"",40,"#fff")+G("r",line(br(1),C.yellow,9))+G("l",line(br(-1),C.blue,9))+G("pr",dot(0,0,15,C.yellow))+G("pl",dot(0,0,15,C.blue))+box(960,84,230,150,"#16463c",16,4)+G("a",t(1075,138,"",44,C.yellow))+G("b",t(1075,200,"",44,C.yellow))+`<path class="z" d="M${X0-24} ${Y0-24}l48 48m0-48l-48 48" ${S(11,C.red)}/>`;
 const[r,l,pr,pl,a,b,z]=q(g,"r","l","pr","pl","a","b","z"),pa=r.firstChild,pb=l.firstChild,La=1600;
 for(const p of[pa,pb]){p.setAttribute("pathLength",100);p.setAttribute("stroke-dasharray","100 200")}
 return(s,TT,m)=>{const R=[6,1,.1,.01],i=m("r3")>=0?3:m("r2")>=0?2:m("r1")>=0?1:0,neg=m("l1")>=0,j=m("l3")>=0?3:m("l2")>=0?2:1,x=neg?-R[j]:R[i]===6?3:R[i];
  const pos=(x)=>[cx(x),cl(cy(6/x),80,620)];const F=x=>{const ax=Math.abs(x),x1=Math.max(ax,.115);return x1};
  const sweep=(p,mm,last)=>p.setAttribute("stroke-dashoffset",(100-100*cl(mm)).toFixed(1));sweep(pa,m("r0")<0?0:e(Math.max(0,m("r0")),4));sweep(pb,neg?e(m("l1"),2.5):0);
  const A1=pos(Math.max(R[i]===6?3:R[i],.13)),B1=pos(-Math.max(R[j],.13));tr(pr,A1[0],A1[1]);op(pr,m("r0")>=0&&!neg?1:0);tr(pl,B1[0],B1[1]);op(pl,m("z")<0?m("l1")*2-3:0);
  a.firstChild.textContent=neg?`6 ÷ −${R[j]}`:`6 ÷ ${i===0?3:R[i]}`;b.firstChild.textContent="= "+(neg?"−":"")+(neg?6/R[j]:i===0?2:Math.round(6/R[i]));op(z,m("z")*4)}});
const ship=`<path d="M-230 0h460l-46 62h-360z" fill="#8fa0b8" ${S(6)}/><path d="M-120 0v-50h210v50M-70-50v-46h110v46M-20-96v-56M-44-130h48" fill="#b9c6d8" ${S(6)}/><path d="M130 0v-22h50" fill="none" ${S(9)}/>`;
School.lesson({id:"maths-divide-zero",who:"numi",pip:"Pip was sitting on the deck of the ship.",
 goals:["What division is really asking","Why nothing can answer when you divide by zero","Why infinity isn't the answer either"],
 words:[["Undefined","It has no answer that makes sense, so maths leaves it without one."],["Inverse","The operation that undoes another. Division undoes multiplication."],["Infinity","The idea of going on without end. It isn't an ordinary number."]],
 boss:["So what about zero divided by zero?","It has the opposite problem. The question is: what times zero gives zero? One works. So does seven. So does a million. Every number works, so there isn't one answer, and we still can't write one down."],
 next:{place:"math",text:"Share things out fairly at Number Peaks."},
 scenes:[
 {title:"The one button combination",bg:"board",host:"numi",items:[T("la",760,220,"19 × 21 = 400 − 1",80,"#fff"),P("ti",760,145,"Why you can't\ndivide by zero",72,C.yellow),P("x",760,385,"6 ÷ 0",140,"#fff"),T("er",760,540,"Error",72,C.red)],beats:[
  {say:"First, last time's boss question. Slice one strip off a nineteen by twenty-one rectangle, lay it on top, and you get a twenty by twenty square with a single tile missing.",show:["la@=single"]},
  {say:"Now, find a calculator and type six divided by zero.",hide:["la"],show:["ti@0.05","x@=six"],sfx:["pop@=six"]},
  {say:"It gives up. Every calculator gives up. A phone, a laptop, a computer as big as a house. They can guide a rocket, but they can't do this.",show:["er@=gives up"],sfx:["wrong@=gives up"]},
  {say:"Why not? Is it just a rule that somebody made up? No. Let's find out what goes wrong."}]},
 {title:"Sharing cookies",bg:"outside",host:"numi",items:[share],beats:[
  {say:"Here are six cookies.",show:["sh@0.05"]},
  {say:"Share them between three people, and they get two each.",mark:["k1@=three"],sfx:["pop@=three"]},
  {say:"Share them between two people, and it's three each.",mark:["k2@=two"],sfx:["pop@=two"]},
  {say:"Give them all to one person, and that person gets six. And probably a tummy ache.",mark:["k3@=one"],sfx:["pop@=one"]},
  {say:"Now share six cookies between nobody. How many does each person get?",mark:["k4@=nobody"],sfx:["whoosh@=nobody"]},
  {call:true,x:1130,y:300},
  {say:"There is no each person! The question has stopped making sense."}]},
 {title:"Division runs backwards",bg:"board",host:"numi",items:[P("a",760,130,"6 ÷ 2 = ?",80,"#fff"),P("b",760,245,"? × 2 = 6",80,C.yellow),P("c",760,385,"6 ÷ 0 = ?",80,"#fff"),P("d",760,500,"? × 0 = 6",80,C.red)],beats:[
  {say:"Here's a more careful way to see it. Division undoes multiplication. When you ask for six divided by two, you're really asking, what times two makes six?",show:["a@=six divided","b@=what"]},
  {say:"The answer's three, because three times two is six. Lovely."},
  {say:"So six divided by zero is asking, what times zero makes six?",show:["c@0.05","d@=what"]},
  {say:"But anything times zero is zero. One times zero. A billion times zero. Nothing will ever make six. The answer doesn't exist."}]},
 {title:"The machine that never stopped",bg:"lab",host:"numi",items:[mach],beats:[
  {say:"Old mechanical calculators had a wonderful way of showing this. They divided by taking away, again and again, and counting.",show:["mc@0.05"]},
  {say:"Six divided by two. Take away two, take away two, take away two. Nothing left. The answer is three.",mark:["a@=Take"],sfx:["tick@=Take","tick@0.6"]},
  {say:"Now six divided by zero. Take away zero, and you still have six. So it takes away zero again. And again. The wheels just spin, until somebody pulls the plug!",mark:["z@=Take"],sfx:["whoosh@=The wheels"],act:["spin@=The wheels"]}]},
 {title:"Is it infinity?",bg:"board",host:"numi",items:[curve],beats:[
  {say:"Some people say the answer must be infinity. It's a clever idea, so let's test it. We'll divide six by smaller and smaller numbers.",show:["cv@0.4"]},
  {say:"Six divided by three is two. Divided by one, it's six. Divided by a tenth, it's sixty. By a hundredth, six hundred. It's heading for the sky!",mark:["r0@0.02","r1@=Divided by one","r2@=Divided by a tenth","r3@=By a"],sfx:["whoosh@=heading"]},
  {say:"But there's another way to reach zero. We can come from below, with negative numbers.",mark:["l1@=from below"]},
  {say:"Now the answers go to minus sixty, then minus six hundred. They're diving the other way!",mark:["l2@=minus sixty","l3@=minus six hundred"],sfx:["whoosh@=diving"]},
  {say:"So at zero, should the answer be up there, or down there? It can't be both. So mathematicians call it undefined. It means there's no sensible answer to give.",mark:["z@=undefined"],sfx:["ding@=undefined"]}]},
 {title:"The ship that stopped",bg:"outside",host:"numi",items:[A("sea",0,0,win(0,0,1280,720,`<path d="M270 740Q300 600 420 560q40-26 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V740z" fill="#3aa0e0" ${S(5)}/>`)),A("sp",800,520,ship,{in:"left"}),School.K.pip(960,506,.45),P("z",800,240,"0",130,C.brick)],beats:[
  {say:"This can cause real trouble. In 1997, an American warship called the Yorktown was testing new computers.",show:["sp@=Yorktown","pip@=testing"],hide:["pip@0"]},
  {say:"Somebody typed a zero into the wrong box. The computers tried to divide by it, one crash led to another, and the engines stopped.",show:["z@=zero"],sfx:["pop@=zero","thud@=stopped"]},
  {say:"The whole ship sat in the water for nearly three hours. So today, good programmers always check for zero before they divide."}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[School.K.boss(),P("q",760,360,"0 ÷ 0",170,"#fff")],beats:[
  {say:"Now you know why the calculator gives up. It isn't being lazy. It's being honest.",act:["hop@=honest"]},
  {say:"And here's your boss question. What about zero divided by zero?",show:["boss@=boss","q@=zero divided"],sfx:["ding@=boss"]},
  {call:true,x:1120,y:330},
  {say:"Try turning it round, like we did before. What times zero makes zero? Something new goes wrong."}]}]});
}
School.voice("maths-divide-zero",{"sig":"b4p2ae","env":"000333211133311222213210221022110000000000013321333213031233321122232122223323301222221000233312211320000000023332212322222212211123322221232211222221121100000000000013333212322133122321220000032232113111223312022213222110000000000003223133200331312321223121221320000000000212333322320121111212222212222212221111000013313323322231121102121122122221111000000000000233333201122222121233222122222222210000133221000013321123323213112222322210000000000000123333321221113112212100000000000001233333212211321220221002332301122210121000000000000023333322222122022022112311122221011100000000000023133233122322133112212232023212222111310110000001302322223112222221000000000000001333322331121112212211122233132210000001333323221202311212210110000000000000000000000000000000000000000000000000000000000000000000001333233322212023112210000021321222221231123112113220110000000000000133323331133022232111122211100000023332222133233213211121222221100001333331021220122332212221222210000133333323210221012123221222201221011000000000000133331221133221210232233221223113201110000002331222100000000000001332130113233221232132322212321122100000231233322323222011210110000000000000213322211322113232211222221000000233123221332221000003133222112221122221100002332023333322221113201100000333211223222112311111000000000000333223123212212311223212211000033223321121332222332221111000003331333221311221222332200022332222322101212221111000000000000012311223322123212221000000001323332223213123322222120232122222320222321010002333112221012221000000000000133321230122333120222132221000000131233313332222221331211121011000001331231223321232332222110002223321000000000333331221112322222212222012212023211000000000000013331230221332223311222110222023211210000031212323332133211223111121122010000000133233311311122112333322112232222222110000000000000113111323322123201222122221100000323332123323221112210110000023333220332123210211120112210000000333133231011211123222100012113222122112222110000000000002223323332223221220213222100000001213213312323333221123211221222121110000000000001333322321121133122322211201121000033333321121112212110000023322333222222122322110000000000000123312333322212232121232023321223322221000000221231122331000000001333202211222221123321222203222110000000132333123323321232112323111111232100000000000000311132133221333113222100000000033333212233222223211113222100000333332122222220122123311122112112111222201201211111100000000000013332212311213323222122322132101100000000021321322211232112333113222110000133213222231122232221012223322211221010000000000000332332322113312221331121022222102222221110000013312233321013201331322212322122200213322101102222122221110000000000001333323333233221321222111213210000000002323122233321210002111321222111120000000000001331333212213111311222100000012223311233321223322022212222210000000000000000000000000000000000000000000000000000000000000000000000233123333123321120213111122220000000032123331232322211232221000013212222213213321100000000000","b":[[10.206],[3.665],[7.887,0.6496,5.291],[5.045,0.6353,3.052],[1.547],[2.725],[2.479],[4.73],[4.212],[0],[3.671],[9.259,0.451,4.323],[3.544],[4.283],[8.433,0.5726,4.928],[7.494,0.5203,3.847],[6.21],[9.852,0.414,4.246],[7.973,0.3435,2.57],[9.377,0.3901,3.821],[4.653],[5.467,0.6705,3.61],[9.4,0.4841,4.046],[7.71],[7.555],[7.005,0.4516,2.814],[4.838],[4.037],[0],[5.553]]});
