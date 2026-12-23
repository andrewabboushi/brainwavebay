/* R8. The shortest way home. The two searches really run on this grid: a flood (breadth-first search, the even-cost case of Dijkstra's 1956 method) and A*
   (Hart, Nilsson and Raphael, 1968) with a straight-line guess. Routes across a 20 x 20 grid of blocks going only right and down: C(40, 20) = 137,846,528,820. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,cast}=School.K;
const W=27,H=15,U=32,X0=384,Y0=120,ST=[7,7],GO=[24,5];
const wall=(x,y)=>(x===13&&y>=3&&y<=11)||(y===3&&x>=9&&x<=13)||(x===19&&y<=8&&y>=0)||(y===12&&x>=16&&x<=22)||(x===4&&y>=5&&y<=10);
const search=star=>{const h=(x,y)=>star?Math.abs(x-GO[0])+Math.abs(y-GO[1]):0,k=(x,y)=>y*W+x,dist={},from={},done=[],open=[[h(...ST),0,...ST]];dist[k(...ST)]=0;const seen=new Set();while(open.length){open.sort((a,b)=>a[0]-b[0]||(star?b[1]-a[1]:a[1]-b[1]));const[,d,x,y]=open.shift();if(seen.has(k(x,y)))continue;seen.add(k(x,y));done.push([x,y,d]);if(x===GO[0]&&y===GO[1])break;for(const[a,b]of[[1,0],[0,-1],[0,1],[-1,0]]){const u=x+a,v=y+b;if(u<0||v<0||u>=W||v>=H||wall(u,v)||seen.has(k(u,v)))continue;if(dist[k(u,v)]===undefined||d+1<dist[k(u,v)]){dist[k(u,v)]=d+1;from[k(u,v)]=[x,y];open.push([d+1+h(u,v),d+1,u,v])}}}const path=[GO];while(from[k(...path[0])])path.unshift(from[k(...path[0])]);return{done,path}};
const F1=search(false),F2=search(true),cx=p=>[X0+(p[0]+.5)*U,Y0+(p[1]+.5)*U];
const grid=(id,runs,o={})=>D(id,g=>{g.innerHTML=box(X0-4,Y0-4,W*U+8,H*U+8,"#fff",6,6)+runs.map((r,i)=>`<g class="f${i}">${r.done.map(([x,y,d])=>`<rect class="c" x="${X0+x*U+1}" y="${Y0+y*U+1}" width="${U-2}" height="${U-2}" fill="${i?`hsl(${150-d*2.2} 62% 74%)`:`hsl(${205+d*2.4} 75% ${Math.max(62,88-d*.7)}%)`}"/>`).join("")}</g>`).join("")+range(W*H,i=>wall(i%W,i/W|0)?`<rect x="${X0+(i%W)*U}" y="${Y0+(i/W|0)*U}" width="${U}" height="${U}" fill="${ink}"/>`:"").join("")+runs.map((r,i)=>`<path class="p${i}" fill="none" ${S(11,C.brick)}/>`).join("")+at(...cx(ST),cast("z","bolt",0,0,1)?dot(0,0,20,C.blue,5)+dot(-7,-3,4,"#fff",0)+dot(7,-3,4,"#fff",0):"")+at(...cx(GO),`<path d="M-20 4L0-18 20 4M-14 2v16h28V2" fill="#ffe08a" ${S(5)}/>`)+t(X0+W*U/2,Y0-26,"",46,ink,"middle","n");const n=g.querySelector(".n");const cs=runs.map((r,i)=>[...g.querySelectorAll(`.f${i} .c`)]),ps=runs.map((r,i)=>g.querySelector(".p"+i));
 return(s,TT,m)=>{let lab="";runs.forEach((r,i)=>{const v=m("go"+i),gone=i<runs.length-1&&m("go"+(i+1))>=0;const k=v<0||gone?0:Math.min(r.done.length,Math.floor(v*(o.sp||34)));cs[i].forEach((c,j)=>c.setAttribute("opacity",j<k?1:0));const w=v<0||gone?-1:v-r.done.length/(o.sp||34)-.2,z=w<0?0:Math.min(r.path.length,Math.ceil(w*30));ps[i].setAttribute("d",z>1?"M"+r.path.slice(-z).map(p=>cx(p).join(" ")).join("L"):"M0 0");if(v>=0&&!gone)lab=`${i||o.star?"Leaning home":"Flooding"}: ${k} squares checked`});n.textContent=lab}});
const town=D("tw",g=>{const V=[[430,340],[610,190],[620,500],[800,330],[960,170],[980,520],[1150,340]],E1=[[0,1],[0,2],[1,3],[2,3],[1,4],[3,4],[3,5],[2,5],[4,6],[5,6],[3,6]];g.innerHTML=E1.map(([a,b])=>`<path d="M${V[a]}L${V[b]}" ${S(20,"#c3c7d1")}/>`).join("")+range(4,i=>`<path class="r" fill="none" ${S(11,[C.brick,C.blue,C.green,C.purple][i])}/>`).join("")+V.map((v,i)=>i&&i<6?dot(v[0],v[1],20,"#fff",6):"").join("")+at(430,340,dot(0,0,34,C.blue,7)+dot(-11,-5,6,"#fff",0)+dot(11,-5,6,"#fff",0))+at(1150,350,School.K.house(),.5)+t(790,650,"",54,C.brick,"middle","n");const R1=[[0,1,3,6],[0,2,3,4,6],[0,2,5,6],[0,1,4,6]],rs=qa(g,"r"),n=g.querySelector(".n");return(s,TT,m)=>{const k=Math.floor(TT*1.6)%4;rs.forEach((r,i)=>{r.setAttribute("d","M"+R1[i].map(j=>V[j]).join("L"));op(r,i===k?1:0)});n.textContent=m("n")>=0?"20 blocks by 20: 137,846,528,820 ways":""}});
const guess=D("gu",g=>{g.innerHTML=[["Steps so far",9,C.blue],["Guess of what's left",14,C.yellow]].map(([n,w,c],i)=>`<g class="k">${box(440+(i?9*30:0),300,w*30,90,c,8,6)}${t(440+(i?9*30:0)+w*15,260,n,44)}${t(440+(i?9*30:0)+w*15,362,w,56)}</g>`).join("")+G("s",`<path d="M440 420v24h690v-24" fill="none" ${S(7)}/>`+t(785,510,"Total: 23. Lowest total goes first.",52,C.brick));const ks=qa(g,"k"),sm=q(g,"s")[0];return(s,TT,m)=>{ks.forEach((k,i)=>op(k,m("k"+i)*4));op(sm,m("s")*4)}});
School.lesson({id:"robotics-routes",who:"bolt",pip:"Pip was waiting by the front door.",
 goals:["Why checking every route is hopeless","How a flood always finds the shortest path","How one good guess saves most of the work"],
 words:[["Graph","Places joined by links, such as junctions joined by roads."],["Shortest path","The route with the smallest total cost, in distance or in time."],["Dijkstra's algorithm","Spreading out from the start, always from the closest place not done yet."],["A* (say A star)","The same, but with a guess of the distance left added on."],["Heuristic","A quick guess that helps you search in the right direction."]],
 boss:["What goes wrong if the guess is too high?","You can miss the shortest route. If the guess makes a good road look worse than it is, the search never bothers with it, and it settles for another one. As long as the guess is never higher than the truth, the answer is certain to be the best. A straight line is a safe guess, because no road can be shorter than that."],
 next:{place:"robot-lab",text:"Plan a path at Rover Park."},
 scenes:[
 {title:"Take me home",bg:"outside",host:"bolt",items:[T("ck",770,240,"Empty scale: should say 0",72),P("ti",740,120,"The shortest way home",72),A("hs",900,600,School.K.house(),{in:"pop",scale:1.3})],beats:[
  {say:"To catch a scale that's always wrong in the same way, weigh something you're sure about. Take everything off, and check that it says zero. That's called calibrating.",show:["ck@=zero"]},
  {say:"Now it's late, and I want to go home. I'd like the shortest way, please. How hard can that be?",hide:["ck"],show:["ti@0.02","hs@=home"],sfx:["pop@=home"]}]},
 {title:"Try them all?",bg:"paper",host:"bolt",items:[town],beats:[
  {say:"My first idea is to try every possible route, and pick the best. In a tiny town, that's fine.",show:["tw@0.02"]},
  {say:"But think of a city with streets in a square grid. Say I need to go twenty blocks across, and twenty blocks down."},
  {say:"Even if I never turn back, there are more than a hundred and thirty-seven billion ways to do it.",mark:["n@=hundred"],sfx:["thud@=hundred"],act:["shake@=billion"]},
  {say:"A map app has to deal with millions of roads. And it answers in about a second. So it can't be trying them all."}]},
 {title:"Let the water find it",bg:"paper",host:"bolt",items:[grid("f1",[F1])],beats:[
  {say:"Here's a much better idea. Imagine that I'm standing in a maze, and I pour out water. It spreads at the same speed in every direction.",show:["f1@0.02"]},
  {say:"It reaches the nearest squares first, and then the next nearest, and so on. Black squares are walls. Off it goes!",mark:["go0@=Off"],sfx:["whoosh@=Off"],dur:16},
  {say:"The moment the water touches my door, we know. It got there by the shortest way, because any shorter way would have arrived sooner!",sfx:["ding@0.05"],act:["hop@=sooner"]},
  {say:"To find the route, walk backwards from the door, always to the square that got wet just before. That's the red line."}]},
 {title:"Not all roads are equal",bg:"paper",host:"bolt",items:[T("a",780,230,"Shortest: fewest metres",64),T("b",780,350,"Quickest: fewest minutes",64),T("c",780,470,"Greenest: least energy",64,"#1c8a63")],beats:[
  {say:"On real roads, some links are slower than others. So instead of counting squares, you add up minutes. The water simply takes longer to flow down a slow road.",show:["a@0.05","b@=minutes"]},
  {say:"You can use anything you like for the cost. Metres, minutes, or battery. The method doesn't mind.",show:["c@=battery"],sfx:["pop@=battery"]},
  {say:"A Dutch scientist called Edsger {Dijkstra|/dˈaɪkstɹə/} thought of this in 1956. He said that it took him about twenty minutes, in a café, without a pencil.",act:["hop@=café"]}]},
 {title:"But it's a bit silly",bg:"paper",host:"bolt",items:[grid("f2",[F1,F2],{sp:60}),School.K.pip(1210,280,.5)],beats:[
  {say:"There's one thing that bothers me, though. My house is over on the right. So why is the water checking on the left?",show:["f2@0.02","pip@0.02"],mark:["go0@=water"],dur:11},
  {say:"The flood doesn't know where I'm going. I do! So let's give it a hint. Squares that are closer to home go first.",mark:["go1@=closer"],sfx:["go@=closer"],dur:11},
  {say:"Look at that! It found a route that's exactly as short, and it looked at far fewer squares.",sfx:["ding@=exactly"],act:["spin@=exactly"]}]},
 {title:"Add a good guess",bg:"paper",host:"bolt",items:[guess],beats:[
  {say:"Here's how it works. For each square, take the steps so far. Then add a guess of how many are left, as if there weren't any walls.",show:["gu@0.02"],mark:["k0@=steps","k1@=guess"],sfx:["pop@=steps","pop@=guess"]},
  {say:"Whichever square has the smallest total goes next. That pulls the search towards home, and lets it go round things when it has to.",mark:["s@=smallest"],sfx:["ding@=smallest"]},
  {say:"It's called {A*|A star}. Robots use it, and so do the characters in lots of video games when they come to find you.",act:["hop@=find you"]}]},
 {title:"The boss question",bg:"boss",host:"bolt",items:[School.K.boss(),D("bq",g=>{g.innerHTML=t(760,250,"Real distance left: 10",60,"#fff")+t(760,350,"My guess: 25",72,C.yellow)+box(460,410,24*10,60,"#fff",8,5)+box(460,490,24*25,60,C.yellow,8,5)})],beats:[
  {say:"The guess is what makes it clever. So let's try to break it. Boss question!",show:["boss@=Boss"],sfx:["ding@=Boss"]},
  {say:"My guess was always a bit low. It's a straight line, and real routes are never shorter than that.",},
  {say:"But suppose I guess too high. There are ten steps left on a road, and I guess twenty-five. What could go wrong?",show:["bq@=twenty-five"],sfx:["pop@=twenty-five"]},
  {call:true,x:1140,y:260},
  {say:"Think about the best road of all, and what my search would say about it."}]}]});
}
