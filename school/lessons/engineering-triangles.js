/* E1. The shape that won't budge. Rigidity of hinged frames (2 x corners - 3 bars), and a truss solved joint by joint as a car drives over */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,pts}=School.K;
const bar=(a,b,c="#ffc93c",w=20)=>`<path d="M${pts([a,b])}" ${S(w+9)}/><path d="M${pts([a,b])}" ${S(w,c)}/>`,pin=p=>dot(p[0],p[1],13,"#dfe4ee",5)+dot(p[0],p[1],4,ink,0);
const frame=(P,E,c)=>E.map(([i,j])=>bar(P[i],P[j],c)).join("")+P.map(pin).join("");
const sq=(a,x=480,y=560,s=230)=>{const u=s*Math.sin(a),v=s*Math.cos(a);return[[x,y],[x+s,y],[x+s-u,y-v],[x-u,y-v]]},SQ=[[0,1],[1,2],[2,3],[3,0]];
const pigL=k=>at(0,0,`<g transform="scale(-1 1)">${School.K.pig()}</g>`,k);
const pigTest=D("pt",g=>{g.innerHTML=G("f","")+G("tri",frame([[480,560],[740,560],[610,335]],[[0,1],[1,2],[2,0]],C.green))+G("pig",pigL(1.7))+G("sw",range(3,i=>`<path d="M${i*22-22} ${-Math.abs(i-1)*-8}q-7 12 0 18 7-6 0-18z" fill="${C.blue}" ${S(3)}/>`).join(""));const[f,tri,pig,sw]=q(g,"f","tri","pig","sw");let last="";
 return(s,TT,m)=>{const a=m("push"),sw2=m("swap"),b=m("push2");let x=1050,y=467;const lean=a<0?0:1.02*e(a-.9,1.5);if(a>=0)x=mix(1050,836,cl(a/.9))-150*e(a-.9,1.5);if(sw2>=0)x=mix(686,1050,e(sw2,1));if(b>=0){x=b<.8?mix(1050,815,b/.8):815+6*Math.sin(TT*24)*(b<4?1:0)}
  op(f,sw2<0?1:1-sw2*3);op(tri,sw2*2-.6);const h=frame(sq(lean,560),SQ);if(h!==last)f.innerHTML=last=h;tr(pig,x,y);op(sw,b>1&&b<5?1:0);tr(sw,x-60,y-120-8*Math.sin(TT*8))}});
const why=D("wy",g=>{g.innerHTML=G("s","")+G("t",frame([[850,520],[1110,520],[980,295]],[[0,1],[1,2],[2,0]],C.green))+t(570,610,"Same four bars",44)+G("tl",t(980,610,"Only one way to fit",44))+G("d","");const[s1,tt,tl,d]=q(g,"s","t","tl","d");return(s,TT,m)=>{const a=.42*Math.sin(TT*1.3),P=sq(m("fix")>=0?.0:a,460,520,220);s1.innerHTML=frame(P,m("fix")>=0?[...SQ,[0,2]]:SQ);op(tt,m("tri")*3);op(tl,m("tri")*3)}});
/* the truss */
const n=4,L=170,H=147,X0=460,Y0=470,Nd=[...range(n+1,i=>[X0+i*L,Y0]),...range(n,i=>[X0+(i+.5)*L,Y0-H])],Ed=[...range(n,i=>[i,i+1]),...range(n-1,i=>[n+1+i,n+2+i]),...range(n,i=>[i,n+1+i]),...range(n,i=>[n+1+i,i+1])];
const solve=u=>{/* load of 1 at distance u panels along the deck; answer: force in each bar, minus = being squashed */
 const M=Ed.length+3,A1=range(M,()=>Array(M+1).fill(0));Ed.forEach(([i,j],k)=>{const dx=Nd[j][0]-Nd[i][0],dy=Nd[j][1]-Nd[i][1],l=Math.hypot(dx,dy);A1[2*i][k]+=dx/l;A1[2*i+1][k]+=dy/l;A1[2*j][k]-=dx/l;A1[2*j+1][k]-=dy/l});
 A1[0][M-3]=1;A1[1][M-2]=1;A1[2*n+1][M-1]=1;const i0=Math.min(n-1,Math.floor(u)),r=u-i0;A1[2*i0+1][M]-=1-r;A1[2*i0+3][M]-=r;
 for(let c=0;c<M;c++){let p=c;for(let r2=c;r2<M;r2++)if(Math.abs(A1[r2][c])>Math.abs(A1[p][c]))p=r2;[A1[c],A1[p]]=[A1[p],A1[c]];for(let r2=0;r2<M;r2++)if(r2!==c&&A1[r2][c]){const f=A1[r2][c]/A1[c][c];for(let k=c;k<=M;k++)A1[r2][k]-=f*A1[c][k]}}return Ed.map((_,k)=>A1[k][M]/A1[k][k])};
const truss=D("tr",g=>{g.innerHTML=box(X0-60,Y0+12,90,200,"#9aa4bf",6)+box(X0+n*L-30,Y0+12,90,200,"#9aa4bf",6)+G("b",Ed.map(([i,j])=>`<path d="M${pts([Nd[i],Nd[j]])}" ${S(24)}/><path class="c" d="M${pts([Nd[i],Nd[j]])}" ${S(15,"#dfe4ee")}/>`).join(""))+Nd.map(pin).join("")+G("car",at(0,0,School.K.car(C.purple),.62))+G("key",box(470,150,300,70,C.red,14)+t(620,199,"Being squashed",38,"#fff")+box(830,150,300,70,"#2f8fd0",14)+t(980,199,"Being stretched",38,"#fff"));const cs=qa(g,"c"),[car,key]=q(g,"car","key");
 return(s,TT,m)=>{const d=m("go"),u=d<0?0:cl(.05+(d%14)/12.5,0,1)*n,on=d>=0;tr(car,on?X0+u*L:X0-30,Y0-12);op(car,1);op(key,m("key")*3);const F=on?solve(u):null;cs.forEach((c,i)=>{const v=F?F[i]:0,k=cl(Math.abs(v)*1.5+.05);c.setAttribute("stroke",F&&Math.abs(v)>.02?(v<0?`rgb(${Math.round(mix(235,255,k))},${Math.round(mix(220,80,k))},${Math.round(mix(220,80,k))})`:`rgb(${Math.round(mix(215,30,k))},${Math.round(mix(228,130,k))},${Math.round(mix(240,215,k))})`):"#dfe4ee")})}});
const hex=D("hx",g=>{g.innerHTML=G("h","");const h=q(g,"h")[0];return(s,TT)=>{const w=.34*Math.sin(TT*1.1),R=140,O=[760,370];/* two hinged halves that share their ends: lengths stay equal */const a=Math.PI/3+w*.8,x=R*Math.cos(a),y=R*Math.sin(a),P=[[-R/2-x,0],[-R/2,-y],[R/2,-y],[R/2+x,0],[R/2,y],[-R/2,y]].map(p=>[p[0]+O[0],p[1]+O[1]]);h.innerHTML=frame(P,range(6,i=>[i,(i+1)%6]),C.pink)}});
const gate=`<path d="M-150-120H150M-150 0H150M-150 120H150M-150-140V140M150-140V140" ${S(26)}/><path d="M-150-120H150M-150 0H150M-150 120H150M-150-140V140M150-140V140" ${S(17,C.wood)}/><path d="M-150 120L150-120" ${S(26)}/><path d="M-150 120L150-120" ${S(17,C.orange)}/>`;
const bike=`<g fill="none"><circle cx="-120" cy="60" r="72" ${S(8)}/><circle cx="130" cy="60" r="72" ${S(8)}/><path d="M-120 60L-10 60 90-70-50-70zM-50-70L-10 60M130 60L84-96M60-100h40M-56-92v-14M-80-106h50" ${S(13)}/><path d="M-120 60L-10 60 90-70-50-70zM-50-70L-10 60" ${S(6,C.orange)}/></g>`;
School.lesson({id:"engineering-triangles",who:"gizmo",pip:"Pip was sitting on top of the gate.",
 goals:["Why a square frame wobbles and a triangle can't","How to fix any wobbly frame","How a bridge shares out a load"],
 words:[["Rigid","It keeps its shape when you push it."],["Hinge","A joint that lets two parts turn."],["Truss","A frame made of bars joined into triangles."],["Compression and tension","Being squashed, and being stretched."]],
 boss:["You make a six-sided frame out of six bars, with a hinge at every corner. How many extra bars do you need to stop it wobbling?","Three. Each extra bar goes across from corner to corner, and three of them cut a hexagon into four triangles. There's a rule for flat frames: with C corners you need 2 × C − 3 bars. Six corners need 9 bars, and you had 6."],
 next:{place:"engineering",level:1,text:"Build with triangles in Bridge Builder."},
 scenes:[
 {title:"Triangles everywhere",bg:"outside",host:"gizmo",items:[P("ti",760,130,"The shape that\nwon't budge",84),A("cr",760,606,`<g fill="none"><path d="M-30 0V-260M30 0V-260M-200-260H250M-200-260L0-330 250-260M0-330V-260" ${S(7,"#e07f00")}/><path d="M-30 0L30-52-30-104 30-156-30-208 30-260M-170-260l30-24 30 24 30-36 30 36M30-260l34-48 34 48 30-34 30 34 26-20 30 20" ${S(5,"#e07f00")}/><path d="M200-260v110" ${S(4)}/></g><rect x="170" y="-150" width="60" height="44" fill="${C.brick}" ${S(5)}/>`,{in:"up"})],beats:[
  {say:"Hello, I'm Gizmo! I build things. And I'd like you to meet my favourite shape in the whole world.",show:["ti@=favourite"],sfx:["pop@=favourite"]},
  {say:"Look at a crane. Look at a bridge, or a bicycle, or the inside of a roof. They're all full of triangles.",show:["cr@=crane"],act:["hop@=triangles"]},
  {say:"Why not squares? Squares are neat, and squares stack nicely. What do triangles have that squares don't?"}]},
 {title:"The pig test",bg:"outside",host:"gizmo",items:[pigTest],beats:[
  {say:"Let's find out scientifically. Here's a square, made of four steel bars with a hinge at each corner. And here's a large pig.",show:["pt@0.02"]},
  {say:"Pig, if you'd be so kind.",mark:["push@0.3"],sfx:["go@0.3","thud@0.95"],dur:4},
  {say:"It fell flat! And here's the strange thing. Nothing broke, and nothing bent. All four bars are fine."},
  {say:"Now for a triangle. It's the same steel, the same hinges, and the same pig.",mark:["swap@0.1","push2@=same pig"],sfx:["whoosh@0.1","go@=same pig"],dur:7},
  {say:"The pig can push all day. The triangle isn't going anywhere.",act:["hop@0.6"]}]},
 {title:"Why does it work?",bg:"paper",host:"gizmo",items:[why],beats:[
  {say:"Watch the square lean. Every bar stays exactly the same length. Only the corners turn, and hinges are made for turning. So leaning is easy.",show:["wy@0.02"]},
  {say:"A triangle is different. If you have three bars, there's only one triangle you can make with them. There's just one way they fit.",mark:["tri@=three"],sfx:["pop@=three"]},
  {say:"To change its shape, you'd have to stretch a steel bar, or squash one. And that's really, really hard."},
  {say:"So the pig isn't fighting the hinges any more. It's fighting the steel."},
  {say:"That means you can rescue a wobbly square. Just add one bar from corner to corner. Now it's two triangles, and it's solid.",mark:["fix@=corner"],sfx:["thud@=corner"]}]},
 {title:"Hiding in plain sight",bg:"outside",host:"gizmo",items:[A("ga",560,400,gate,{in:"up"}),A("bi",1000,400,bike,{in:"up"}),{id:"pip",type:"pip",x:560,y:256,scale:.55}],beats:[
  {say:"Once you know that, you'll see it everywhere. A farm gate has one slanted bar, and without it the gate would slowly droop.",show:["ga@=farm","pip@=farm"]},
  {say:"And a bicycle frame is two triangles sharing one side. It's light enough to lift with one hand, and it can still carry a grown-up over a pothole.",show:["bi@=bicycle"]}]},
 {title:"Where the push goes",bg:"paper",host:"gizmo",items:[truss],beats:[
  {say:"Now for the clever bit. When I drive a car over a bridge made of triangles, where does all that weight go?",show:["tr@0.05"]},
  {say:"Every bar can only do two jobs. It can be squashed, or it can be stretched. I'll colour them in as the car drives over.",mark:["key@=squashed","go@=drives"],sfx:["go@=drives"]},
  {say:"The top bars get squashed. The bottom bars get stretched. And the slanted ones swap jobs as the car goes past!",dur:10},
  {say:"No single bar has to be a hero. The triangles pass the load along until it reaches the ground. A frame like this is called a truss."},
  {say:"It's mostly empty space, so it's cheap and light. And it's strong enough to carry a train."}]},
 {title:"The boss question",bg:"boss",host:"gizmo",items:[School.K.boss(),hex],beats:[
  {say:"So triangles win because they have no easy way to move. Ready for the boss question?",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Here's a frame with six sides, and a hinge at every corner. It wobbles like jelly.",show:["hx@0.05"]},
  {say:"What's the smallest number of extra bars that would make it solid? And where would you put them?"},
  {call:true,x:1110,y:330},
  {say:"Grab a pencil and try it. I'll tell you next time. Bye!"}]}]});
}
