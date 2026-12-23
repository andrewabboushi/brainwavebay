/* T2. Counting with two digits: place value in base ten and base two; ten fingers reach 2^10 - 1 = 1,023; capital A is 65 in ASCII and Unicode */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const digits=D("dg",g=>{const v=[["3","hundreds","300",C.red],["4","tens","40",C.blue],["7","ones","7",C.green]];g.innerHTML=v.map(([d,n,x,c],i)=>`<g class="k">${box(480+i*200,190,160,190,"#fff",16,6)}${t(560+i*200,334,d,130,c)}${t(560+i*200,430,n,42)}<g class="v">${t(560+i*200,540,x,70,c)}${i<2?t(660+i*200,536,"+",60):""}</g></g>`).join("");const vs=qa(g,"v");return(s,TT,m)=>vs.forEach((x,i)=>op(x,(m("v")-i*.5)*4))});
/* four lamps worth 8 4 2 1 */
const lamp=on=>at(0,0,School.K.bulb(on),1.0);
const lamps=D("lm",g=>{g.innerHTML=range(4,i=>`<g class="k">${G("on",at(520+i*170,330,lamp(1)))}${G("of",at(520+i*170,330,lamp(0)))}${t(520+i*170,450,"",90)}${G("w",t(520+i*170,130,[8,4,2,1][i],64,C.brick))}</g>`).join("")+G("n",t(775,610,"",80,"#1f7fb0"));const ks=qa(g,"k"),n=q(g,"n")[0];
 return(s,TT,m)=>{let v=0;const c=m("count"),f=m("set");if(f>=0)v=[0,8,12,13][cl(Math.floor(f/.8),0,3)];else if(c>=0)v=cl(Math.floor(c/.75),0,15);ks.forEach((k,i)=>{const b=v>>(3-i)&1;op(k.querySelector(".on"),b);op(k.querySelector(".of"),1-b);k.querySelectorAll("text").forEach(x=>{if(!x.closest(".w")&&!x.closest(".on")&&!x.closest(".of"))x.textContent=b});op(k.querySelector(".w"),m("w")<0?0:(m("w")-(3-i)*.35)*4)});n.firstChild.textContent=f>=0?["","8","8 + 4","8 + 4 + 1 = 13"][cl(Math.floor(f/.8),0,3)]:c>=0?"= "+v:"";op(n,1)}});
/* two hands, ten fingers, each worth twice the one before */
const F=[[-150,-60,-34,96],[-86,-128,-10,120],[-28,-146,0,132],[30,-132,8,122],[96,-20,44,92]];
const hand=(side)=>`<path d="M-170-40q-10 170 40 210h160q70-50 70-190z" fill="#ffd9b0" ${S(7)}/>`;
const hands=D("hn",g=>{const O=[[560,430,1],[1010,430,-1]];let o="";O.forEach(([x,y,d],h)=>{o+=`<g transform="translate(${x} ${y}) scale(${d*.82} .82)">${range(5,i=>`<g class="f" transform="translate(${F[i][0]} ${F[i][1]+60}) rotate(${F[i][2]})"><g class="up"><rect x="-26" y="${-F[i][3]}" width="52" height="${F[i][3]+40}" rx="26" fill="#ffd9b0" ${S(7)}/></g><g class="dn"><rect x="-26" y="-20" width="52" height="60" rx="24" fill="#e8b98a" ${S(7)}/></g></g>`).join("")}${hand()}</g>`});
 const val=[];O.forEach(([x,y,d],h)=>range(5,i=>{const a=F[i][2]*Math.PI/180,L=F[i][3]+34,px=x+d*.82*(F[i][0]+Math.sin(a)*L),py=y+.82*(F[i][1]+60-Math.cos(a)*L);val.push([px,py])}));
 g.innerHTML=o+G("n",t(785,688,"0",84,C.brick))+G("w","");const fs=qa(g,"f"),n=q(g,"n")[0].firstChild,w=q(g,"w")[0];
 /* finger order from the right: far right finger = 1 */
 const ord=[...range(5,i=>[5+i,i]),...range(5,i=>[4-i,5+i])],bit=Array(10);ord.forEach(([f,b])=>bit[f]=b);w.innerHTML=val.map((p,f)=>t(p[0],p[1]+8,2**bit[f],bit[f]>8?34:38,"#1f7fb0")).join("");const ws=[...w.children];
 return(s,TT,m)=>{const c=m("go"),a=m("all");let v=0;if(a>=0)v=1023;else if(c>=0)v=Math.min(1023,Math.floor(c<4?c/.8:5+((c-4)*3.1)**2.05));else if(m("one")>=0)v=m("two")>=0?(m("three")>=0?3:2):1;fs.forEach((f,i)=>{const b=v>>bit[i]&1;op(f.querySelector(".up"),b);op(f.querySelector(".dn"),1-b)});n.textContent=v.toLocaleString("en");ws.forEach((x,i)=>op(x,(m("w")-bit[i]*.25)*4))}});
/* telling levels apart when the signal shakes */
const noise=D("ns",g=>{const row=(y,n)=>range(n,i=>`<path d="M430 ${y-i*200/(n-1)}H850" ${S(3,"#b9c2d8")}/>`+(n<3||i%3===0?t(405,y-i*200/(n-1)+14,i,38,ink,"end"):"")).join("");g.innerHTML=G("a",row(330,10)+`<path class="pa" fill="none" ${S(6,C.brick)}/>`+t(1040,220,"Ten levels:",46)+t(1040,276,"6? Or 7?",46,C.brick))+G("b",row(620,2)+`<path class="pb" fill="none" ${S(6,"#1f7fb0")}/>`+t(1040,510,"Two levels:",46)+t(1040,566,"clearly 1",46,"#1f7fb0"));const[a,b]=q(g,"a","b"),pa=g.querySelector(".pa"),pb=g.querySelector(".pb");const w=(y,TT)=>"M"+range(70,i=>`${430+i*6} ${(y+13*Math.sin(i*.9+TT*7)+9*Math.sin(i*2.3-TT*11)).toFixed(1)}`).join("L");return(s,TT,m)=>{op(a,m("a")*3);op(b,m("b")*3);pa.setAttribute("d",w(330-6.5*22.2,TT));pb.setAttribute("d",w(620-185,TT))}});
School.lesson({id:"tech-binary",who:"pixel",pip:"Pip was sitting between the two hands.",
 goals:["What the places in a number really mean","How to count using only 0 and 1","Why computers prefer two digits to ten"],
 words:[["Binary","A way of writing numbers with only two digits, 0 and 1."],["Bit","One binary digit."],["Byte","Eight bits in a row, enough for 256 different patterns."],["Place value","How much a digit is worth because of where it stands."]],
 boss:["How would you count in threes, with only the digits 0, 1 and 2?","Make each place worth three times the one before: 1, 3, 9, 27. So you count 1, 2, 10, 11, 12, 20, 21, 22, 100. Ten is written 101, because it's one 9, no 3s, and one 1."],
 next:{place:"tech",level:7,text:"Light up numbers in Binary Bulbs."},
 scenes:[
 {title:"Ten fingers",bg:"paper",host:"pixel",items:[T("sl",760,300,"Tiny steps.\nName every single thing.",64),P("ti",760,200,"Counting with\ntwo digits",92),P("t10",560,460,"10?",130,C.brick),P("t1k",920,460,"1,023!",130,"#1f7fb0")],beats:[
  {say:"How did your shoelace instructions go? The trick was to make every step tiny, and to name every single thing. Which lace. Which hand. How tight.",show:["sl@=trick"]},
  {say:"Today I've got a much easier question. How high can you count on your fingers?",hide:["sl"],show:["ti@0.1"]},
  {say:"Most people say ten.",show:["t10@=ten"],sfx:["pop@=ten"]},
  {say:"I can get to one thousand and twenty-three. With the same ten fingers.",show:["t1k@=one thousand"],sfx:["ding@=one thousand"],act:["hop@=one thousand"]}]},
 {title:"What a number is made of",bg:"paper",host:"pixel",items:[digits],beats:[
  {say:"To see how, look at an ordinary number. Three hundred and forty-seven.",show:["dg@=Three"]},
  {say:"The three isn't worth three. It's standing in the hundreds place, so it's worth three hundred. The four is worth forty, and the seven is worth seven.",mark:["v@=three hundred"]},
  {say:"Each place is worth ten times the one on its right. Ones, tens, hundreds, thousands."},
  {say:"Why ten? Probably because we have ten fingers. Nothing in maths says it has to be ten."}]},
 {title:"Every place doubles",bg:"paper",host:"pixel",items:[lamps],beats:[
  {say:"So what if each place was worth only double the one before? One, two, four, eight.",show:["lm@0.05"],mark:["w@=One"],sfx:["tick@=One","tick@=two, four","tick@=four, eight","tick@=eight"]},
  {say:"Then you only need two digits. Zero means leave this one out. One means put it in. A lamp can do that. It's off, or it's on."},
  {say:"Let's make thirteen. An eight, a four, and a one.",mark:["set@=An eight"],sfx:["pop@=An eight","pop@=a four","ding@=a one"],dur:5.5},
  {say:"So thirteen is written one, one, zero, one. This is called binary."},
  {say:"Watch it count from zero to fifteen. Each time a lamp runs out of room, it goes off, and passes one along to the left.",mark:["count@0.02"],dur:13}]},
 {title:"Now use your hands",bg:"paper",host:"pixel",items:[hands,School.K.pip(785,598,.55)],beats:[
  {say:"Now for the fingers. A finger that's down means zero. A finger that's up means one.",show:["hn@0.05"]},
  {say:"The first finger is worth one. The next is worth two. Then four, eight, sixteen, all the way to five hundred and twelve.",mark:["w@=first"],dur:7},
  {say:"First finger up. That's one. Swap to the second. That's two. Both together make three.",mark:["one@=First","two@=Swap","three@=Both"],sfx:["pop@=First","pop@=Swap","pop@=Both"]},
  {say:"Keep going, and keep going, and don't stop for lunch.",mark:["go@0.02"],dur:11},
  {say:"With every finger up, you've reached one thousand and twenty-three!",mark:["all@0.02"],sfx:["ding@0.05"],act:["hop@0.1"]},
  {say:"Be a little careful with number four, though. In some places it's quite a rude finger to hold up on its own.",act:["shake@=rude"]}]},
 {title:"Why machines love it",bg:"paper",host:"pixel",items:[noise],beats:[
  {say:"So why do computers count like this? Because electricity is wobbly.",show:["ns@0.02"],mark:["a@=wobbly"]},
  {say:"Imagine using ten different strengths of electricity for ten digits. With a bit of wobble, is that a six or a seven? You can't be sure.",sfx:["wrong@=You"]},
  {say:"With only two, low and high, even a very wobbly signal is easy to read.",mark:["b@=two"],sfx:["ding@=easy"]},
  {say:"And a computer does this billions of times a second, so it has to be right every time."},
  {say:"That's all there is inside. Letters, songs, photos and games are all stored as long rows of ones and zeros. A capital {A} is number sixty-five."}]},
 {title:"The boss question",bg:"boss",host:"pixel",items:[School.K.boss(),P("q",760,340,"0  1  2",150,"#fff"),T("j",760,250,"There are 10 kinds of people:\nthose who read binary,\nand those who don't.",60,"#fff")],beats:[
  {say:"There's an old joke about this. There are ten kinds of people in the world. Those who can read binary, and those who can't.",show:["j@=There are ten"]},
  {say:"If you're not laughing, look at how I wrote the ten. In binary, that's two!",act:["hop@=two"]},
  {say:"Here's your boss question. How would you count in threes, using only the digits zero, one and two?",hide:["j"],show:["boss@=boss","q@=zero"],sfx:["ding@=boss"]},
  {call:true,x:1130,y:330},
  {say:"What would each place be worth? Try writing the numbers from one to ten."}]}]});
}
