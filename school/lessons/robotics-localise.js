/* R9. Where am I? Bayes' rule on ten tiles (doors at 2, 4 and 8; the eye says "door" 9 times in 10 at a door and 1 time in 10 at a wall), then a real particle filter with 1,000 guesses, both computed here.
   After one look: each door 0.09/0.34 = 26%. After two steps and another look: tile 4 at 72%. Particle filters for robots: Dellaert, Fox, Burgard and Thrun, 1999.
   Minerva gave tours at the National Museum of American History, Washington, in 1998 (Thrun et al., 2000). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,pts}=School.K,PI=Math.PI,GR="#2f8f3c",BL="#2a7fb8";
const me=(f="#7fb2ff")=>box(-26,-52,52,44,f,10,5)+box(-20,-88,40,32,f,10,5)+dot(-8,-72,5,ink,0)+dot(8,-72,5,ink,0)+dot(-15,-2,9,ink,0)+dot(15,-2,9,ink,0);
const door=(x,y,h=130)=>box(x-32,y-h,64,h,"#b9793f",6,6)+dot(x+18,y-h/2,5,C.yellow,3);
const corr=(X,L,ds,y,h)=>box(X(0),y-200,X(L)-X(0),200,"#f3dfb6",0,6)+ds.map(d=>door(X(d),y,h)).join("")+line([[X(0),y],[X(L),y]],ink,10);
const wake=D("wk",g=>{const X=v=>350+v*8.6;g.innerHTML=corr(X,100,[14,34,46,78],470)+at(X(34),470,me(),1.15)+t(780,580,"Which door is this?",60,C.brick,"middle","n");const n=q(g,"n")[0];return(s,TT,m)=>op(n,m("n")*3)});
/* counting wheel turns: where it thinks it is, and where it is */
const drift=D("dr",g=>{const X=v=>370+v*8.2,Y=260;g.innerHTML=line([[X(0),Y+40],[X(100),Y+40]],ink,8)+range(11,i=>line([[X(i*10),Y+40],[X(i*10),Y+60]],ink,5)).join("")+G("f",`<ellipse class="el" cx="0" cy="${Y+6}" rx="10" ry="46" fill="#ffd98a" ${S(5,C.orange)}/>`)+G("r",me())+t(780,430,"",54,ink,"middle","a")+t(780,510,"",54,C.brick,"middle","b");const[el,r,a,b]=q(g,"el","r","a","b");return(s,TT,m)=>{const v=m("go"),d=v<0?0:Math.min(90,v*13);el.setAttribute("cx",X(d));el.setAttribute("rx",10+d*.95);tr(r,X(d*1.045),Y+40);a.textContent=`Wheels say: ${Math.round(d)} steps`;b.textContent=d>2?`Could be out by ${Math.max(1,Math.round(d*.11))} either way`:""}});
/* ten tiles */
const N=10,DO=[1,3,7],LK=(i,z)=>{const p=DO.includes(i)?.9:.1;return z?p:1-p},nz=a=>{const s=a.reduce((x,y)=>x+y);return a.map(v=>v/s)};
const b0=range(N,()=>.1),b1=nz(b0.map((v,i)=>v*LK(i,1))),b2=range(N,i=>i>1?b1[i-2]:0),b3=nz(b2.map((v,i)=>v*LK(i,1)));
const tiles=(id,St,ms)=>D(id,g=>{const X=i=>370+i*86,Y=500;g.innerHTML=range(N,i=>box(X(i),Y,80,84,DO.includes(i)?"#b9793f":"#f3dfb6",6,5)+(DO.includes(i)?dot(X(i)+62,Y+44,5,C.yellow,3):"")+t(X(i)+40,Y+128,String(i+1),42)+`<rect class="b" x="${X(i)+8}" width="64" fill="${BL}" ${S(4)}/><text class="v" x="${X(i)+40}" text-anchor="middle" font-size="42" font-weight="700" fill="${ink}"></text>`).join("")+t(790,110,"",56,C.brick,"middle","n");const b=qa(g,"b"),v=qa(g,"v"),n=q(g,"n")[0];return(s,TT,m)=>{let a=St[0][0],l=St[0][1],k=0;ms.forEach((id,i)=>{const u=m(id);if(u>=0){k=i+1;a=St[i][0].map((x,j)=>mix(x,St[i+1][0][j],e(u,.9)));l=St[i+1][1]}});a.forEach((p,i)=>{const h=Math.max(2,p*420);b[i].setAttribute("y",Y-6-h);b[i].setAttribute("height",h);v[i].textContent=p>.05?Math.round(p*100)+(Math.abs(p-.1)<.001?"":"%"):"";v[i].setAttribute("y",Y-20-h)});n.textContent=l}});
const bayes=D("by",g=>{g.innerHTML=[["At a door","10% × 0.9","= 9","9 out of 34 = 26%",GR],["At a wall","10% × 0.1","= 1","1 out of 34 = 3%",C.brick]].map(([a,b,c,d,k],i)=>`<g class="r">${box(380,150+i*200,820,170,"#fff",16,6)}${t(420,214+i*200,a,50,ink,"start")}${t(420,284+i*200,b+" "+c,50,BL,"start")}${t(1165,252+i*200,d,46,k,"end")}</g>`).join("")+G("s",t(790,110,"3 doors × 9  +  7 walls × 1  =  34",50));const r=qa(g,"r"),x=q(g,"s")[0];return(s,TT,m)=>{r.forEach((y,i)=>op(y,Math.max(i?0:.25,m("r"+i)*3)));op(x,m("s")*3)}});
/* ----- the real particle filter ----- */
const DX=[14,34,46,78],M=1000,near=x=>DX.some(d=>Math.abs(x-d)<4);
const PF=(()=>{let sd=7;const R=()=>rnd(sd++),g=()=>Math.sqrt(-2*Math.log(1-R()*.9999))*Math.cos(2*PI*R());let x=range(M,()=>R()*100),j=range(M,()=>R());const F=[{x,j}];let tx=34;
 const look=()=>{const w=x.map(v=>v<0||v>100?0:near(v)===near(tx)?.9:.08),s=w.reduce((a,b)=>a+b);let u=R()*s/M,c=w[0],i=0;const o=[],f=[];for(let k=0;k<M;k++){while(c<u&&i<M-1)c+=w[++i];o.push(x[i]);f.push(i);u+=s/M}x=o.map(v=>v+g()*.35);F.push({x,j,f,w:w.map(v=>v>.5)})},move=d=>{tx+=d;x=x.map(v=>v+d*(1+g()*.045)+g()*.4);F.push({x,j})};
 look();move(12);look();move(32);look();return F})();
const share=(k,c)=>Math.round(PF[k].x.filter(v=>Math.abs(v-c)<5).length/10);
const ghosts=(id,ms,o={})=>D(id,g=>{const X=v=>350+v*8.6,Y=560;g.innerHTML=corr(X,100,DX,Y,120)+`<path class="p" stroke="#6a4bd8" stroke-width="8" stroke-linecap="round" fill="none" opacity=".5"/>`+G("r",me())+t(780,110,"",54,C.brick,"middle","n");const[p,r,n]=q(g,"p","r","n"),TX=[34,34,46,46,78,78];return(s,TT,m)=>{let k=o.k||0,u=1;ms.forEach((id,i)=>{const v=m(id);if(v>=0){k=(o.k||0)+i+1;u=e(v,k%2?.9:2)}});const F=PF[k],Q=PF[Math.max(0,k-1)];let d="";for(let i=0;i<M;i++){const a=F.f?Q.x[F.f[i]]:Q.x[i],x=k?mix(a,F.x[i],u):F.x[i];if(x<0||x>100)continue;d+=`M${X(x).toFixed(1)} ${(160+F.j[i]*180).toFixed(1)}h.1`}p.setAttribute("d",d);tr(r,X(k?mix(TX[k-1],TX[k],u):TX[0]),Y,0,1.05);op(r,m("me")>=0||o.me?1:.0);n.textContent=["1,000 guesses, everywhere","“I see a door”","Everybody moves 12 steps","“I see another door”","Everybody moves 32 steps","“And another door!”"][k]}});
const museum=D("mu",g=>{g.innerHTML=box(350,120,860,420,"#efe3cf",8,6)+box(420,170,150,130,"#cfe4ff",4,8)+box(990,170,150,130,"#ffd9d2",4,8)+`<path d="M440 290l40-60 30 34 20-20 26 46z" fill="${GR}" ${S(4)}/>`+dot(1065,232,34,C.yellow,5)+line([[350,540],[1210,540]],ink,8)+at(780,540,me("#ffd98a"),2)+[470,560,650,910,1000,1100].map((x,i)=>`<g class="v">${School.K.person?dot(x,440,26,["#f2b98a","#8a5a3a","#ffd9b8"][i%3],5)+box(x-30,468,60,72,[C.blue,C.leaf,C.purple][i%3],14,5):""}</g>`).join("")+t(780,610,"Minerva, museum guide, 1998",50,C.brick);const v=qa(g,"v");return(s,TT)=>v.forEach((x,i)=>x.setAttribute("transform",`translate(${Math.sin(TT*.7+i*2)*16} ${-Math.abs(Math.sin(TT*2+i))*5})`))});
const lift=D("li",g=>{const X=v=>330+v*8.6;g.innerHTML=corr(X,100,DX,540,120)+range(60,i=>dot(X(78)+(rnd(i)-.5)*70,360+rnd(i+90)*60,5,"#6a4bd8",0)).join("")+G("r",me());const r=q(g,"r")[0];return(s,TT,m)=>{const v=m("up"),u=v<0?0:e(v,1.6);tr(r,X(mix(78,14,u)),540-Math.sin(u*PI)*230,Math.sin(u*PI)*14,1.15)}});
School.lesson({id:"robotics-localise",who:"bolt",pip:"Pip was peeking out from behind a visitor at the museum.",
 goals:["Why counting steps isn't enough to know where you are","How evidence changes the odds, using Bayes' rule","How a thousand guesses can find one robot"],
 words:[["Localisation","Working out where you are on a map."],["Drift","Small errors that pile up, so your guess gets worse and worse."],["Bayes' rule","How to update the odds when new evidence comes in. Multiply each chance by how well it fits what you saw, then share it out again."],["Particle filter","Keeping lots of guesses at once, and letting the ones that fit the evidence survive."]],
 boss:["What if somebody picks the robot up and puts it down somewhere else?","All its guesses are now in the wrong place, and it's very sure of itself. Robot builders call this the kidnapped robot problem. One fix is to always scatter a few extra guesses at random. Most of them die out, but if the robot has been moved, one of them will be close, and it'll fit the evidence so well that it takes over."],
 next:{place:"robot-lab",text:"Drive by your sensors at Sensor Station."},
 scenes:[
 {title:"Lost",bg:"paper",host:"bolt",items:[T("a1",780,240,"Guess too high: a good road gets skipped",46),T("a2",780,340,"Straight line: always safe",56,GR),P("ti",780,96,"Where am I?",84),wake],beats:[
  {say:"What if my guess is too high? Then a good road looks bad, and I never try it. A straight-line guess is safe, because no road is shorter than that.",hide:["wk@0"],show:["a1@0.03","a2@=straight"]},
  {say:"But I skipped something. To plan any route, you have to know where you're starting from. And this morning, I woke up here.",hide:["a1@=And","a2@=And"],show:["ti@=But","wk@=And"],sfx:["pop@=here"]},
  {say:"I've got a map of this corridor. It's got four doors on it. There's a door right in front of me. But which one? They all look the same!",mark:["n@=which"],act:["shake@=which"]}]},
 {title:"Counting my wheels",bg:"paper",host:"bolt",items:[drift],beats:[
  {say:"Can't I just remember how far I've gone? I count how many times my wheels turn. Let's try it.",mark:["go@=Let's"],dur:8},
  {say:"Wheels slip. Floors are bumpy. Every little error gets added to the last one, and nothing ever takes it away. So the longer I drive, the less I know. That's called drift."},
  {say:"I need to look around me as well. But my eyes make mistakes too. So neither one is right. Can two wobbly things make one steady answer?"}]},
 {title:"Ten tiles",bg:"paper",host:"bolt",items:[tiles("t1",[[b0,"No idea yet: 10% each"],[b1,"“I see a door”"]],["z1"])],beats:[
  {say:"Try a smaller corridor. Ten tiles, with three doors. I've got no idea where I am, so each tile gets the same chance. Ten percent."},
  {say:"Now I look, and I see a door. My eyes are right nine times out of ten. Watch what that does to the odds.",mark:["z1@=Watch"],sfx:["whoosh@=Watch"]},
  {say:"The doors shoot up, and the walls shrink. But they don't go to nothing, because I might have been fooled. Never say never!"}]},
 {title:"How the odds change",bg:"paper",host:"bolt",items:[bayes],beats:[
  {say:"Here's the sum. For each tile, take the chance it had, and multiply by how well it fits what I saw. A door fits well. A wall doesn't.",mark:["r0@=door fits","r1@=wall"],sfx:["tick@=door fits","tick@=wall"]},
  {say:"Then add everything up, and share it out, so that it comes to a hundred percent again. Each door gets twenty-six. Each wall gets three.",mark:["s@=add"],sfx:["ding@=twenty"]},
  {say:"That's called Bayes' rule. It's how you change your mind by exactly the right amount. Doctors use it, and so do detectives, even if they don't always call it that."}]},
 {title:"Move, and look again",bg:"paper",host:"bolt",items:[tiles("t2",[[b1,"After one look"],[b2,"Roll two tiles right"],[b3,"“Another door!”"]],["mv","z2"])],beats:[
  {say:"One look wasn't enough. So I roll two tiles to the right, and all of my odds slide along with me.",mark:["mv@=roll"],sfx:["whoosh@=roll"]},
  {say:"Then I look again. What if I see another door? Where am I now?"},
  {call:true,x:965,y:220},
  {say:"Tile four! It's the only door that's two tiles after another door. One look told me hardly anything. Two looks, and a move in between, told me nearly everything.",mark:["z2@=Tile"],sfx:["ding@=Tile"],act:["hop@=Tile"]}]},
 {title:"A thousand ghosts",bg:"paper",host:"bolt",items:[ghosts("g1",["s1"])],beats:[
  {say:"Real buildings don't come in tiles. So I scatter a thousand guesses all over the map. Each dot is a ghost of me, and it says: maybe you're here."},
  {say:"I see a door. Any ghost that isn't near a door probably vanishes, and the ones that fit get copied. Now there are four crowds.",mark:["s1@=door"],sfx:["whoosh@=door"]}]},
 {title:"And then there was one",bg:"paper",host:"bolt",items:[ghosts("g2",["s2","s3","s4","s5"],{k:1})],beats:[
  {say:"I drive twelve steps, and all the ghosts drive too. They spread out a little as they go, because my wheels might have slipped.",mark:["s2@=drive"],sfx:["whoosh@=drive"]},
  {say:"Another door! Three of the crowds are looking at bare wall now. That doesn't fit, so nearly all of them go.",mark:["s3@=door"],sfx:["pop@=door"]},
  {say:"Once more, to be sure. Thirty-two steps. And there's a door! Now almost all the ghosts agree. And here's where I really am.",mark:["s4@=Thirty","s5@=there's a door","me@=here's"],sfx:["whoosh@=Thirty","ding@=here's"],act:["spin@=here's"],dur:9}]},
 {title:"Out in the world",bg:"paper",host:"bolt",items:[museum,School.K.pip(604,528,.6)],beats:[
  {say:"In 1998, a robot called Minerva gave tours of a museum in Washington. Crowds of people got in its way, and blocked its view of the walls."},
  {say:"It kept track of itself with odds, just like these. Today, robots in homes, in warehouses and on roads use the same idea. Guess, move, look, and update.",act:["hop@=Guess"]}]},
 {title:"The boss question",bg:"boss",host:"bolt",items:[School.K.boss(),lift],beats:[
  {say:"I'm not certain of anything. But I know exactly how uncertain I am, and that's enough to get about. Boss time!",hide:["li@0"],show:["boss@=Boss"],sfx:["ding@=Boss"]},
  {say:"All of my ghosts have agreed. I'm here, by the last door. I'm completely sure. And then somebody picks me up, and puts me down somewhere else.",show:["li@0.02"],mark:["up@=picks"],sfx:["whoosh@=picks","thud@=down"]},
  {say:"What goes wrong? And how could I find myself again?"},
  {call:true,x:790,y:235},
  {say:"Remember, every one of my ghosts is standing in the old place."}]}]});
}
