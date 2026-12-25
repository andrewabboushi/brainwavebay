/* M1. The secret inside multiplication: products as areas, cut into easy tiles */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const cells=(x,y,w,h,u,fill)=>box(x,y,w*u,h*u,fill,0,5)+`<path d="${range(w-1,i=>`M${x+(i+1)*u} ${y}v${h*u}`).join("")}${range(h-1,i=>`M${x} ${y+(i+1)*u}h${w*u}`).join("")}" stroke="${ink}" stroke-opacity=".25" stroke-width="2"/>`+box(x,y,w*u,h*u,"none",0,5);
/* three rows of four, then turned on its side */
const turn=D("tn",g=>{const dots=range(12,i=>dot((i%4-1.5)*78,((i/4|0)-1)*78,26,[C.red,C.blue,C.yellow][i/4|0])).join("");g.innerHTML=G("b",dots)+G("l1",t(760,590,"3 rows of 4 = 12",56))+G("l2",t(760,590,"4 rows of 3 = 12",56));const[b,l1,l2]=q(g,"b","l1","l2");return(s,TT,m)=>{const p=e(m("turn"),1.6);tr(b,760,340,90*p);op(l1,1-p*2);op(l2,p*2-1)}});
/* 17 by 23 cut into four */
const cut=D("ct",g=>{const u=17,X=430,Y=150,p=[[0,0,20,10,"#ffd9d9","200"],[20,0,3,10,"#fff0c2","30"],[0,10,20,7,"#cdeeff","140"],[20,10,3,7,"#cdf3ea","21"]];
 g.innerHTML=G("w",cells(X,Y,23,17,u,"#fff"))+p.map(([x,y,w,h,c,n],i)=>`<g class="p">${cells(X+x*u,Y+y*u,w,h,u,c)}${G("n",t(X+(x+w/2)*u,Y+(y+h/2)*u+18,n,w<5?40:60))}</g>`).join("")+G("a",t(X+195,Y-24,"23",50)+t(X-44,Y+160,"17",50))+G("b",t(X+170,Y-24,"20",50)+t(X+402,Y-24,"3",50)+t(X-44,Y+100,"10",50)+t(X-44,Y+254,"7",50));
 const[w,a,b]=q(g,"w","a","b"),ps=qa(g,"p"),D1=[[0,0],[24,0],[0,24],[24,24]];return(s,TT,m)=>{const k=e(m("cut"),1);op(w,1-k*3);op(a,1-k*3);op(b,k*2-1);ps.forEach((x,i)=>{op(x,k*3);tr(x,D1[i][0]*k,D1[i][1]*k);op(x.querySelector(".n"),m("n"+i)*4)})}});
/* 17 by 23 becomes 20 by 20 with a 3 by 3 bite missing */
const strip=D("st",g=>{const u=17,X=440,Y=210;g.innerHTML=G("ghost",box(X+17*u,Y-3*u,3*u,3*u,"none",0,5,`stroke-dasharray="8 8" style="stroke:${C.brick}"`))+cells(X,Y,20,17,u,"#cdeeff")+G("s",cells(-1.5*u,-8.5*u,3,17,u,"#ffd9d9"))+G("a",t(X+195,Y+17*u+58,"23",50)+t(X-44,Y+160,"17",50))+G("b",t(X+170,Y+17*u+58,"20",50)+t(X-44,Y+130,"20",50))+G("c",t(X+20*u+24,Y-3*u+42,"3 by 3 is missing",44,C.brick,"start"));
 const[gh,st,a,b,c]=q(g,"ghost","s","a","b","c");return(s,TT,m)=>{const p=e(m("mv"),2.2);tr(st,mix(X+21.5*u,X+8.5*u,p),mix(Y+8.5*u,Y-1.5*u,p)-70*Math.sin(Math.PI*p),-90*p);op(a,1-p*3);op(b,p*3-2);op(gh,m("gap")*3);op(c,m("gap")*3)}});
School.lesson({id:"maths-area",who:"numi",pip:"Pip was sitting beside the big rectangle.",
 goals:["Why multiplying is the same as finding an area","How to split a hard sum into easy ones","A shortcut that uses a missing corner"],
 words:[["Area","How much flat space a shape covers."],["Product","What you get when you multiply."],["Factor","One of the numbers being multiplied."]],
 boss:["Why is 19 × 21 exactly one less than 20 × 20?","19 is one less than 20 and 21 is one more. Slice a strip one wide off the long side, lay it along the top, and you nearly make a 20 by 20 square. Only a 1 by 1 corner is missing. So 19 × 21 = 400 − 1 = 399."],
 next:{place:"math",level:1,text:"Practise your number sense on the Summit Climb."},
 scenes:[
 {title:"The five second trick",bg:"board",host:"numi",items:[P("ti",760,145,"The secret inside\nmultiplication",70,C.yellow),P("x",760,370,"17 × 23",130,"#fff"),T("no",760,530,"No paper. No calculator.",52,"#fff")],beats:[
  {say:"Hello! I'm Numi. Would you like to look like a genius? Here's a sum: seventeen times twenty-three.",show:["ti@0.05","x@=seventeen"],sfx:["pop@=seventeen"]},
  {say:"You have no paper, and no calculator. By the end of this lesson, you'll be able to do it in your head.",show:["no@0.05"]},
  {say:"Have a try now, if you like. I'll wait."},
  {call:true,x:1125,y:310}]},
 {title:"Multiplication is a shape",bg:"paper",host:"numi",items:[turn,A("rc",760,330,cells(-210,-140,6,4,70,"#cdeeff"),{in:"pop"})],beats:[
  {say:"The secret is that multiplying isn't really about numbers. It's about rectangles.",show:["rc@=rectangles"],sfx:["pop@=rectangles"],act:["hop@=rectangles"]},
  {say:"Here are three rows of four. That's twelve dots.",hide:["rc"],show:["tn@0.05"],sfx:["pop@0.05"]},
  {say:"Now I'll turn it on its side. Four rows of three. I didn't add any dots, so it's still twelve.",mark:["turn@=turn"],sfx:["whoosh@=turn"]},
  {say:"So that's why three times four is the same as four times three. It's the same rectangle, lying down."}]},
 {title:"Cut it up",bg:"paper",host:"numi",items:[cut,B("sum",970,640,"200 + 30 + 140 + 21",470,C.yellow),P("ans",1070,330,"391",120,C.brick)],beats:[
  {say:"So seventeen times twenty-three is just a big rectangle of tiles. Seventeen one way, and twenty-three the other. How many tiles are there?",show:["ct@0.2"]},
  {say:"Counting them all would be miserable. So let's cut it into pieces that are easy.",mark:["cut@=cut"],sfx:["whoosh@=cut"]},
  {say:"Ten times twenty. That's two hundred. We've done most of the work already!",mark:["n0@=two hundred"],sfx:["pop@=two hundred"]},
  {say:"Ten times three is thirty. Seven times twenty is a hundred and forty. And seven times three is twenty-one.",mark:["n1@=thirty","n2@=a hundred","n3@=twenty-one"],sfx:["pop@=thirty","pop@=a hundred","pop@=twenty-one"]},
  {say:"Now add up the pieces. Three hundred and ninety-one!",show:["sum@0.05","ans@=Three"],sfx:["ding@=Three"],act:["hop@=Three"]},
  {say:"This works for any numbers at all, because cutting up a rectangle never changes how much there is. The long multiplication people do on paper is this same trick, written in columns."}]},
 {title:"The show-off version",bg:"paper",host:"numi",items:[strip,B("eq",1040,410,"400 − 9 = 391",350,C.yellow),School.K.pip(880,488,.5)],beats:[
  {say:"Now for the faster way. Look at the numbers again. Seventeen is three less than twenty. Twenty-three is three more than twenty.",show:["st@0.02"]},
  {say:"So let's slice a strip off the end, three tiles wide, and lay it along the top.",mark:["mv@=lay"],sfx:["whoosh@=lay"]},
  {say:"That's almost a perfect square, twenty by twenty. There's just one little corner missing.",mark:["gap@=one little"],sfx:["pop@=one little"]},
  {say:"A full square would be four hundred tiles. The missing corner is three by three, which is nine. Four hundred take away nine is three hundred and ninety-one.",show:["eq@=Four hundred take"],sfx:["ding@=Four hundred take"]},
  {say:"The same answer, and you can do it in about five seconds. You're welcome!",act:["spin@0.5"]}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[T("w",760,280,"When a sum looks hard,\ndraw it and cut it up.",64),School.K.boss(),P("bq",760,330,"19 × 21",120,"#fff"),P("bq2",760,490,"20 × 20",120,C.yellow)],beats:[
  {say:"So when a sum looks hard, draw it as a shape, and cut it into friendly pieces.",show:["w@0.1"]},
  {say:"Now it's time for the boss question.",hide:["w"],show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Nineteen times twenty-one is exactly one less than twenty times twenty. Why?",show:["bq@0.02","bq2@=twenty times"]},
  {call:true,x:1120,y:380},
  {say:"Try drawing the rectangle. I'll tell you the answer at the start of the next lesson."}]}]});
}
School.voice("maths-area",{"sig":"4kmovr","env":"001333332222233222100002222330122301201122222111100000332221332210113232221232211221101321100000000000013233233212210221223331132122221121000000003322333202113112210222322111332122221222110000000000000223223333323112222100012313321110000000000000000000000000000000000000000000000000000000000000000000000312312222213133312023322222211332232222332221100000003132331131012212111100000000000003333201332332211122220002311133203320111000000000000033332321232222112222211000002332332221012221000002323323322213320111221123112322110000000000000133331123201312332202332211213322102211222102221000003112213332320122222123322223221100000000000001331332322212322113211023220000212311223123101222211222211100000133232233223223221221222111212220210000000013332113321213221000000000000123322233223322022322212100000001333211131222101212212223122122100000000000012331232211232122100321122123222110000132133333121223212223122100000000000013331333211332210332122100000013323213322113211212212322222022212210000133123232133221133221211222222211000000000000233333323010221221110000233123222222222122221000000000000032133111233333222122221000000213112222312232012222232212322222112222121222232111000013333333212121222221220222232122112211211322113100000001321222211322111100000000000003333212213311222322100001312033322221322110000123232232221013333211221232122100000013221133222112222322113211211000000000000123331113321112202002332210000013312332123322112333312222222210000000000000133123332121331211123322000132122221222122100000233133111333221211322221122110000000000002213321233321202312221122221110000000023213213332221013213310132111222122222110000013322332212212322332211121122122222122222121211000000000000121333232112222321232332221321122311210121110000000332332122110000000000001233321333321113322100133322222321000212211221023222102112211000000000000133333111233221221311022112221000000000000133331222123221132222322102231231122332231112113211122211232122100000000023322100000000000000000000000000000000000000000000000000000000000000000000012333133332230012212100000001331133222232112211133211222111221121100000000000","b":[[5.987,0.5612,3.18],[5.698],[2.256],[0],[4.922],[2.809],[5.587,0.5319,3.045],[5.731,0.64,3.269],[8.35,0.4783,4.04],[4.309],[4.202],[6.971,0.6604,4.525],[3.041],[10.515,0.547,5.427],[7.519,0.4016,2.855],[4.258],[5.155,0.5618,2.91],[8.678,0.6154,5.219],[4.176],[4.115],[2.035],[5.264],[0],[4.437]]});
