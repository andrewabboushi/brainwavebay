/* M8. Rice on the chessboard. 2^64 - 1 = 18,446,744,073,709,551,615 grains; at about 0.025 g each that's 460 billion tonnes, more than 800 years of the
   world's rice (about 550 million tonnes a year, USDA). 0.1 mm x 2^42 = 440,000 km, past the Moon (384,400 km). log2(1,000) = 9.97, log2(10^6) = 19.9,
   log2(10^9) = 29.9. One cell doubling: 2^45 = 35 trillion. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
const com=n=>n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");
const short=i=>{const v=2**i;return v<1000?""+v:v<1e6?Math.round(v/1e3)+"k":v<1e9?Math.round(v/1e6)+"M":v<1e12?Math.round(v/1e9)+"B":v<1e15?Math.round(v/1e12)+"T":v<1e18?Math.round(v/1e15)+"Q":""+Math.round(v/1e18)+"Qi"};
const board=D("bd",g=>{const u=62,X=390,Y=112;g.innerHTML=range(64,i=>{const c=i%8,r=i/8|0;return box(X+c*u,Y+r*u,u,u,(c+r)%2?"#c98f56":"#f6e3bd",0,2)}).join("")+range(64,i=>`<g class="n">${(i<4)?range(2**i,j=>`<ellipse cx="${X+(i%8)*u+14+(j%3)*17}" cy="${Y+16+(j/3|0)*16}" rx="8" ry="4" fill="#fff" ${S(2)}/>`).join(""):`<circle cx="${X+(i%8)*u+31}" cy="${Y+(i/8|0)*u+31}" r="${10+i*.28}" fill="#fff" ${S(3)}/>`}</g>`).join("")+G("cur",`<rect width="${u}" height="${u}" fill="none" ${S(7,C.brick)}/>`)+t(1070,220,"",46,ink,"middle","a")+t(1070,320,"",70,C.brick,"middle","b")+t(1070,375,"grains",44);const ns=qa(g,"n"),cu=q(g,"cur")[0],a=g.querySelector(".a"),b=g.querySelector(".b");
 return(s,TT,m)=>{let k=0;if(m("a")>=0)k=Math.min(3,Math.floor(m("a")/1.25));if(m("b")>=0)k=3+Math.min(4,Math.floor(m("b")/.8));if(m("c")>=0)k=7+Math.min(13,Math.floor(m("c")/.35));if(m("d")>=0)k=20+Math.min(43,Math.floor(m("d")/.13));ns.forEach((n,i)=>op(n,i<=k?1:0));tr(cu,X+(k%8)*u,Y+(k/8|0)*u);a.textContent="Square "+(k+1);const v=(2n**BigInt(k)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");b.textContent=k<27?v:short(k).replace(/([A-Z]+i?)$/,"");b.setAttribute("font-size",k<14?70:54);g.lastChild.textContent=k<27?(k?"grains":"grain"):({M:"million",B:"billion",T:"trillion",Q:"quadrillion",Qi:"quintillion"}[short(k).match(/[A-Za-z]+$/)[0]]+" grains");g.lastChild.setAttribute("font-size",k<27?44:38)}});
const total=D("to",g=>{g.innerHTML=t(780,250,"18,446,744,073,709,551,615",60,C.brick)+t(780,320,"grains of rice",52)+G("y",t(780,480,"More than 800 years of rice",56)+t(780,550,"from every field on Earth",48));const y=q(g,"y")[0];return(s,TT,m)=>op(y,m("y")*3)});
/* adding against doubling */
const race=D("rc",g=>{const X=n=>420+n*38,Y=v=>580-Math.min(v,1.2e3)*.42;g.innerHTML=win(400,80,880,510,`<path d="M420 80V580H1240" fill="none" ${S(7)}/><path class="a" fill="none" ${S(12,C.blue)}/><path class="d" fill="none" ${S(12,C.brick)}/>`)+t(1130,520,"",48,C.blue,"middle","la")+t(1060,170,"",48,C.brick,"middle","ld")+t(820,640,"Day",44);const a=g.querySelector(".a"),d=g.querySelector(".d"),la=g.querySelector(".la"),ld=g.querySelector(".ld");return(s,TT,m)=>{const v=m("go"),n=v<0?0:cl(v/7)*20,pa=[],pd=[];for(let i=0;i<=n;i+=.1){pa.push(`${X(i).toFixed(1)} ${Y(i*20+1).toFixed(1)}`);pd.push(`${X(i).toFixed(1)} ${(580-(2**i)*.42).toFixed(1)}`)}a.setAttribute("d","M"+(pa.join("L")||"420 580"));d.setAttribute("d","M"+(pd.join("L")||"420 580"));const k=Math.floor(n+.01);la.textContent=`Add: ${com(1+20*k)}`;ld.textContent=`Double: ${com(2**k)}`}});
const fold=D("fo",g=>{g.innerHTML=G("pp",`<g class="s"></g>`)+at(1130,150,School.K.moon(60))+t(690,250,"",56,"#fff","start","a")+t(690,340,"",62,C.yellow,"start","b");const st=g.querySelector(".s"),a=g.querySelector(".a"),b=g.querySelector(".b"),D1=[[0,"0.1 millimetres"],[7,"a small notebook"],[10,"as wide as a hand"],[14,"as tall as a person"],[23,"taller than any building"],[27,"past Mount Everest"],[42,"past the Moon!"]];let last=-1;
 return(s,TT,m)=>{const v=m("go"),i=v<0?0:Math.min(6,1+Math.floor(v/1.6));if(i!==last){last=i;const n=D1[i][0],h=[8,30,60,110,230,320,480][i],w=[340,260,220,170,120,100,70][i];st.innerHTML=box(560-w/2,600-h,w,h,"#fff",4,6)+range(Math.min(30,Math.floor(h/12)),j=>`<path d="M${560-w/2} ${600-(j+1)*12}h${w}" ${S(2)}/>`).join("");a.textContent=n+(n===1?" fold":" folds");b.textContent=D1[i][1];b.setAttribute("font-size",46)}}});
const undo=D("un",g=>{const R=[["1,000","about 10"],["1,000,000","about 20"],["1,000,000,000","about 30"]];g.innerHTML=t(620,170,"To reach…",50)+t(1060,170,"Doublings",50)+R.map(([a,b],i)=>`<g class="k">${t(620,280+i*110,a,64)}${arrow(850,260+i*110,930,260+i*110,ink,9)}${t(1060,280+i*110,b,64,C.brick)}</g>`).join("");const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
const logs=D("lg",g=>{const N=[["Hair",0],["Ant",1.5],["Person",4.2],["Mountain",7.8],["Earth",11.1]],X=v=>430+v*63;g.innerHTML=`<path d="M410 400H1240" ${S(8)}/>`+range(13,i=>`<path d="M${X(i)} 384v32" ${S(6)}/>`).join("")+N.map(([n,v],i)=>`<g class="k">${dot(X(v),400,16,C.brick,5)}${i%2?t(X(v),490,n,48):t(X(v),340,n,48)}</g>`).join("")+t(810,200,"Each step is 10 times bigger",56)+G("st",`<path d="M${X(10)} 440q31 40 63 0" fill="none" ${S(8,C.purple)}/>`+t(X(10.5),520,"× 10",50,C.purple));const ks=qa(g,"k"),st=q(g,"st")[0];return(s,TT,m)=>{ks.forEach((k,i)=>op(k,(m("k")-i*.7)*4));op(st,m("st")*3)}});
const germs=D("ge",g=>{const X=i=>430+i*7.6;g.innerHTML=`<path d="M420 150V580H1220" fill="none" ${S(7)}/><path class="d" fill="none" ${S(12,C.green)}/>`+G("w",`<path d="M420 210H1210" ${S(5,C.brick)} stroke-dasharray="14 12"/>`+t(830,180,"The food runs out",48,C.brick))+t(820,640,"Time",44);const d=g.querySelector(".d"),w=q(g,"w")[0];return(s,TT,m)=>{const n=Math.floor(cl(m("go")/6)*100);d.setAttribute("d","M"+range(n+1,i=>`${X(i)} ${(580-362/(1+Math.exp(-(i-52)/7))).toFixed(1)}`).join("L"));op(w,m("w")*3)}});
const pond=D("po",g=>{g.innerHTML=`<ellipse cx="700" cy="430" rx="330" ry="170" fill="#6cc3ee" ${S(8)}/>`+range(9,r=>range(12,c=>[700-300+c*54+(r%2)*27,430-150+r*37]).filter(([x,y])=>((x-700)/305)**2+((y-430)/152)**2<1).map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="29" ry="19" fill="#3fae5a" ${S(4)}/><path d="M${x} ${y}l27-9v14z" fill="#6cc3ee"/>${(x*7+y)%5<1?dot(x-6,y-4,8,"#ffd1e8",3):""}`).join("")).join("")});
School.lesson({id:"maths-rice",who:"numi",pip:"Pip was climbing up the folded paper.",
 goals:["Why doubling beats everything we expect","What a logarithm is really asking","Why nothing in nature doubles for ever"],
 words:[["Exponential growth","Growing by multiplying by the same number at every step."],["Power","A number multiplied by itself. Two to the power of ten is ten twos multiplied together."],["Logarithm","The question that undoes a power: how many times do I have to multiply?"],["Doubling time","How long something takes to become twice as big."]],
 boss:["A pond doubles its lilies every day, and it's completely full on day 30. On which day was it half full?","Day 29! It doubles every day, so the day before it was full, it was half full. On day 25, only about 3 percent of the pond was covered, and nobody would have been worried yet. That's what makes doubling so easy to miss."],
 next:{place:"math",level:13,text:"Hunt for growing patterns on the Pattern Bridge."},
 scenes:[
 {title:"A very small reward",bg:"board",host:"numi",items:[T("ck",770,240,"5² + 12² = 13²",84,"#fff"),P("ti",760,200,"Rice on\nthe chessboard",86,C.yellow),T("n",760,470,"1, 2, 4, 8, 16…",80,"#fff")],beats:[
  {say:"The longest stick that fits in that box is thirteen. You use Pythagoras once across the floor, and then again, up to the far corner.",show:["ck@=thirteen"]},
  {say:"Now, an old story. A clever inventor made the game of chess, and showed it to the king. The king loved it. He said, name your reward!",hide:["ck"],show:["ti@0.05"]},
  {say:"The inventor asked for rice. One grain on the first square, two on the next, then four, and so on, doubling all the way. The king laughed. Was that all?",show:["n@=One grain"],act:["hop@=laughed"]}]},
 {title:"Square by square",bg:"paper",host:"numi",items:[board],beats:[
  {say:"One grain. Two. Four. Eight. You could hold that between two fingers.",show:["bd@0"],mark:["a@0.02"],dur:6},
  {say:"By the end of the first row, there are a hundred and twenty-eight grains on the square. That's about a spoonful.",mark:["b@0.02"],sfx:["pop@=hundred"]},
  {say:"After that, it's a cup, and then a bucket. At square twenty-one, there are more than a million grains.",mark:["c@0.02"],sfx:["ding@=million"],dur:7},
  {say:"And we're only a third of the way! Hold on to your hat.",mark:["d@=Hold"],sfx:["whoosh@=Hold"],dur:9.5},
  {say:"The last square alone has nine quintillion grains. That's a nine with eighteen zeros after it.",sfx:["thud@0.05"],act:["shake@0.05"]}]},
 {title:"The bill",bg:"paper",host:"numi",items:[total],beats:[
  {say:"Here's the whole board, added up.",show:["to@0.1"],sfx:["thud@0.1"],gap:1},
  {say:"Farmers all over the world, working together, would need more than eight hundred years to grow it.",mark:["y@=eight"],sfx:["ding@=eight"]},
  {say:"Here's a pretty thing. Each square holds one more grain than all the squares before it put together. One, two, and four make seven. The next square is eight.",act:["hop@=eight"]}]},
 {title:"Adding against doubling",bg:"paper",host:"numi",items:[race],beats:[
  {say:"Let's have a race. Blue adds twenty every day. Red starts with one, and doubles. Who do you fancy?",show:["rc@0.05"],gap:1.5},
  {say:"Blue goes straight into the lead. Red hardly seems to move. Then red catches up, and goes straight through the roof!",mark:["go@0.02"],sfx:["whoosh@=roof"],dur:9},
  {say:"That's why doubling fools us. For ages it looks like nothing. Then it looks like everything."},
  {say:"This is called exponential growth. Anything that grows by multiplying does it."}]},
 {title:"Fold your way to the Moon",bg:"space",host:"numi",items:[Object.assign(fold,{}),School.K.pip(660,590,.5)],beats:[
  {say:"Here's a sheet of paper. It's a tenth of a millimetre thick. Fold it in half, and it's twice as thick. Fold it again, and it's four times."},
  {say:"Suppose you could just keep folding. How many folds would it take to reach the Moon?",gap:1.5},
  {say:"Watch.",mark:["go@0.02"],sfx:["go@0.02"],dur:10.6},
  {say:"Forty-two folds!",sfx:["ding@0.1"],act:["spin@0.1"]},
  {say:"With real paper, you'll get stuck at about seven. Each fold also halves the space you've got left. But do try it."}]},
 {title:"Run it backwards",bg:"paper",host:"numi",items:[undo,T("lo",800,620,"This question is called a logarithm",52,C.purple)],beats:[
  {say:"Now turn the question round. Start at one, and keep doubling. How many doublings do you need to pass a thousand?",show:["un@0.05"]},
  {say:"About ten. A million takes about twenty. And a billion only takes thirty!",mark:["k0@=ten","k1@=twenty","k2@=thirty"],sfx:["pop@=ten","pop@=twenty","pop@=thirty"]},
  {say:"The number gets a thousand times bigger, and the answer just goes up by ten. That question, how many doublings, is called a logarithm.",show:["lo@=logarithm"],sfx:["ding@=logarithm"]},
  {say:"It sounds scary, but that's all it is. A power says, multiply this many times. A logarithm asks, how many times was it?"},
  {say:"You've met one before. Pixel found any name among a billion in thirty guesses. Halving is just doubling in reverse.",act:["hop@=thirty"]}]},
 {title:"A ruler for everything",bg:"paper",host:"numi",items:[logs],beats:[
  {say:"Logarithms squash huge things down to a friendly size. On this ruler, every step is ten times bigger than the last one.",show:["lg@0.05"],mark:["st@=every"]},
  {say:"So a hair and a whole planet fit on the same line!",mark:["k@0.05"],sfx:["pop@0.1","ding@0.9"],dur:5},
  {say:"Earthquakes are measured like this. Go up one number on the scale, and the ground shakes ten times as far. So a seven is not a bit worse than a six."}]},
 {title:"Nothing doubles for ever",bg:"paper",host:"numi",items:[germs],beats:[
  {say:"Some bacteria can double every twenty minutes. If one of them kept that up for two days, the pile would weigh more than the Earth.",show:["ge@0.05"]},
  {say:"So why aren't we buried? They start off doubling. But then the food runs out, and the curve bends over.",mark:["go@0.15","w@=food"],dur:8.5,sfx:["wrong@=food"]},
  {say:"Real things only double for a while. Whenever you see a doubling, ask what's going to stop it, and when."}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[School.K.boss(),pond],beats:[
  {say:"The inventor never got all that rice, of course. In some versions of the story, the king wasn't very pleased. Anyway! Boss question.",show:["boss@=Boss"],sfx:["ding@=Boss"]},
  {say:"There are water lilies on this pond. Every day, they double. On day thirty, the pond is completely full.",show:["po@0.05"]},
  {say:"On which day was it half full?"},
  {call:true,x:1140,y:240},
  {say:"If the number fifteen just jumped into your head, throw it back in the pond."}]}]});
}
