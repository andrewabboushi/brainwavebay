/* M7. Pythagoras by moving puzzle pieces. Source for the Babylonian tablet (Plimpton 322): ISAW, New York University */
{
const INK="#1f2a44",A="#4cc9f0",B="#ffc93c",C="#ff8a8a",G="#22a389";
const pt=a=>a.map(p=>p.map(v=>v.toFixed(1)).join(" ")).join("L");
const poly=(a,f,x="")=>`<path d="M${pt(a)}z" fill="${f}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" ${x}/>`;
/* tiles filling a square from corner o along unit vectors u and v */
const tiles=(o,u,v,n,f,cls)=>Array.from({length:n*n},(_,i)=>{const x=i%n,y=Math.floor(i/n),P=(a,b)=>[o[0]+u[0]*a+v[0]*b,o[1]+u[1]*a+v[1]*b];return`<path class="${cls}" d="M${pt([P(x,y),P(x+1,y),P(x+1,y+1),P(x,y+1)])}z" fill="${f}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`}).join("");
/* the proof: a box of side a+b, four triangles, slid from one arrangement to the other */
const a=170,b=310,s=a+b,X=640,Y=86;
const proof={make(g,k){const T=[[[0,0],[a,0],[0,b]],[[s,0],[a,0],[s,a]],[[s,s],[s,a],[b,s]],[[0,s],[b,s],[0,b]]],F=["#7b5cff","#22c3a6","#ff9f1c","#f15bb5"],lab=(x,y,t,c)=>k.tx(X+x,Y+y,t,c?64:48,c?INK:"#fff");
  g.innerHTML=`<rect class="box" x="${X}" y="${Y}" width="${s}" height="${s}" fill="#fff7e0" stroke="${INK}" stroke-width="6"/>
   <g class="gapc">${poly([[a,0],[s,a],[b,s],[0,b]].map(p=>[p[0]+X,p[1]+Y]),C)}${lab(s/2,s/2+22,"c²",1)}</g>
   <g class="gapab">${poly([[0,b],[a,b],[a,s],[0,s]].map(p=>[p[0]+X,p[1]+Y]),A)}${poly([[a,0],[s,0],[s,b],[a,b]].map(p=>[p[0]+X,p[1]+Y]),B)}${lab(a/2,b+a/2+22,"a²",1)}${lab(a+b/2,b/2+22,"b²",1)}</g>
   ${T.map((t,i)=>`<g class="t">${poly(t.map(p=>[p[0]+X,p[1]+Y]),F[i])}</g>`).join("")}
   <g class="lab">${lab(74,46,"a")}${lab(26,150,"b")}${lab(a/2+34,b/2+36,"c")}</g>`;
  const t=[...g.querySelectorAll(".t")],q=c=>g.querySelector("."+c),box=q("box"),gc=q("gapc"),gab=q("gapab"),lb=q("lab");
  return(_,TT,m)=>{const sl=m("slide"),e=(x,d=1.7)=>k.ease(k.clamp((sl-x)/d)),cp=m("copy"),mv=[[0,0],[0,b*e(2)],[-b*e(0),-a*e(0)],[a*e(4),0]];
   t.forEach((el,i)=>{el.setAttribute("transform",`translate(${mv[i][0].toFixed(1)} ${mv[i][1].toFixed(1)})`);el.setAttribute("opacity",i?k.clamp((cp-.2-i*.45)*3):1)});
   box.setAttribute("opacity",k.clamp(cp*3));gc.setAttribute("opacity",k.clamp(m("gap")*3)*(1-k.clamp(sl*2.5)));gab.setAttribute("opacity",k.clamp(m("two")*3));lb.setAttribute("opacity",1-k.clamp((m("copy")-1.5)*2))}}};
School.lesson({id:"maths-pythagoras",who:"numi",pip:"Pip was sitting on top of the clay tablet.",
 goals:["What a² + b² = c² really means","How to prove it by sliding four triangles","How games and builders use it to find distances and corners"],
 words:[["Right angle","A perfectly square corner, 90 degrees."],["Hypotenuse","The longest side of a right triangle. It is always opposite the right angle."],["Squared","A number times itself. It is also the area of a square with that side."],["Proof","An argument that shows something must always be true."]],
 boss:["A box is 3 by 4 by 12. What is the longest straight stick that fits inside?","13. First cross the bottom of the box: 3² + 4² = 25, so that diagonal is 5. Then go from there to the top corner: 5² + 12² = 25 + 144 = 169, and 13 × 13 = 169."],
 next:{place:"math",text:"Put squares and areas to work at Number Peaks."},
 scenes:[
 {title:"The builder's rope",bg:"outside",host:"numi",items:[
   {id:"lg",type:"text",x:760,y:250,size:72,text:"Average legs: 1.99…"},
   {id:"ti",type:"text",x:760,y:250,size:84,text:"A corner made\nof rope",in:"pop"},
   {id:"r",type:"demo",x:0,y:0,make(g,k){const u=84,O=[600,520],tri=[],cir=[];for(let i=0;i<12;i++){const p=i<=4?[O[0]+i*u,O[1]]:i<9?[O[0]+4*u-(i-4)*.8*u,O[1]-(i-4)*.6*u]:[O[0],O[1]-(12-i)*u];tri.push(p);const w=Math.PI*.75-i*Math.PI/6;cir.push([770+165*Math.cos(w),370+165*Math.sin(w)])}
     g.innerHTML=`<path class="l" fill="rgba(255,247,224,.55)" stroke="#8a5a2b" stroke-width="11" stroke-linejoin="round"/>${tri.map(()=>`<circle class="k" r="13" fill="#ffc93c" stroke="${INK}" stroke-width="4"/>`).join("")}<g class="n">${k.tx(768,588,"4",56)}${k.tx(562,416,"3",56)}${k.tx(818,372,"5",56)}</g><path class="sq" d="M600 474h46v46" fill="none" stroke="#e8553f" stroke-width="9" stroke-linejoin="round"/>`;const l=g.querySelector(".l"),kn=[...g.querySelectorAll(".k")],n=g.querySelector(".n"),sq=g.querySelector(".sq");
     return(s,T,m)=>{const q=k.ease(k.clamp(m("pull")/1.6)),P=tri.map((p,i)=>[k.lerp(cir[i][0],p[0],q),k.lerp(cir[i][1],p[1],q)]);l.setAttribute("d","M"+pt(P)+"z");kn.forEach((e,i)=>{e.setAttribute("cx",P[i][0]);e.setAttribute("cy",P[i][1])});n.setAttribute("opacity",k.clamp((m("pull")-1.4)*2));sq.setAttribute("opacity",k.clamp(m("cor")*4)*(m("cor")<2?(Math.sin(T*14)>-.5?1:.2):1))}}},
   {id:"ho",type:"art",x:800,y:450,svg:`<path d="M-140 150V-20L0-130 140-20V150z" fill="#ffe9b0" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-170 4L0-134 170 4" fill="none" stroke="#e8553f" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M-34 150V50h68v100" fill="#8a5a2b" stroke="${INK}" stroke-width="5"/><path d="M-140 112h38v38" fill="none" stroke="#e8553f" stroke-width="8"/>`,in:"pop"},{id:"hq",type:"text",x:545,y:545,size:60,text:"90°?",color:"#c23b28"},
   {id:"t",type:"text",x:730,y:120,size:52,text:"3, 4, 5... and a perfect corner!"}],
  beats:[
   {say:"Yes, nearly everyone can be above average! Most people have two legs, and a few have fewer. So the average is just under two.",show:["lg@=under"]},
   {say:"And today, I've found another pattern. Please don't tell the others. They say I do this too much.",hide:["lg"],show:["ti@0.1"],sfx:["ding@0.1"]},
   {say:"You're building a house, and the corner has to be perfectly square. But you have no tools. All you have is a rope.",hide:["ti"],show:["ho@0.05","hq@0.4"],sfx:["pop@0.05"]},
   {say:"Here's a trick builders still use. Tie knots in the rope to make twelve equal gaps, all the way around.",hide:["ho","hq"],show:["r@0.4"]},
   {say:"Now pull it into a triangle. Three gaps on one side, four on the next, and five on the last.",mark:["pull@0.3"],sfx:["whoosh@0.3"]},
   {say:"And look at that corner! It's a perfect right angle. From a rope!",show:["t@0.3"],mark:["cor@0.2"],sfx:["ding@0.25"],act:["hop@0.3","hop@0.6"]},
   {say:"I love it. But why should three, four and five know anything about corners?"}]},
 {title:"Squares on the sides",bg:"paper",host:"numi",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){const u=46,O=[690,410],P=[690,410-3*u],Q=[690+4*u,410];
     g.innerHTML=`<g>${tiles([O[0]-3*u,O[1]-3*u],[u,0],[0,u],3,A,"ta")}</g><g>${tiles(O,[u,0],[0,u],4,B,"tb")}</g><g>${tiles([P[0]+.6*3*u*5/3,P[1]-.8*3*u*5/3].map((v,i)=>i?P[1]-4*u:P[0]+3*u),[.8*u,.6*u],[-.6*u,.8*u],5,C,"tc")}</g>${poly([O,P,Q],"#fff")}<path d="M690 386h24v24" fill="none" stroke="${INK}" stroke-width="4"/>
      <g class="la">${k.tx(470,358,"9",72)}</g><g class="lb">${k.tx(782,660,"16",72)}</g><g class="lc">${k.tx(1080,240,"25",72)}</g>`;const ta=[...g.querySelectorAll(".ta")],tb=[...g.querySelectorAll(".tb")],tc=[...g.querySelectorAll(".tc")],L=["la","lb","lc"].map(c=>g.querySelector("."+c));
     return(s,T,m)=>{[[ta,"a",.09],[tb,"b",.06],[tc,"c",.05]].forEach(([e,n,d],j)=>{const t=m(n);e.forEach((x,i)=>x.setAttribute("opacity",k.clamp((t-i*d)*6)));L[j].setAttribute("opacity",k.clamp((t-e.length*d)*4))})}}},
   {id:"eq",type:"text",x:470,y:120,size:60,text:"9 + 16 = 25"},{id:"hy",type:"text",x:1010,y:480,size:46,text:"Hypotenuse"},{id:"hl",type:"arrow",x:970,y:450,to:[-112,-84],sw:7}],
  beats:[
   {say:"Let's draw a square on each side of the triangle. The side of three makes nine tiles. The side of four makes sixteen.",show:["d"],mark:["a@0.42","b@0.75"],sfx:["pop@0.42","pop@0.75"]},
   {say:"So how many tiles go in the big square, on the longest side?"},
   {call:true,x:1130,y:170},
   {say:"Twenty-five! And nine plus sixteen is... twenty-five.",mark:["c"],show:["eq@0.6"],sfx:["pop","ding@0.6"]},
   {say:"The two small squares add up to the big one, exactly. That longest side has a splendid name, by the way. It's the hypotenuse.",show:["hl@0.75","hy@0.8"]},
   {say:"But patterns can be cheeky. Does this work for every right triangle? Or did we just get lucky?",act:["shake@0.5"]}]},
 {title:"Open and close the corner",bg:"paper",host:"numi",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){const u=64,O=[600,350];g.innerHTML=`<path class="t" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path class="c" stroke="#e0484f" stroke-width="11" stroke-linecap="round"/><g class="ang"></g>${k.tx(340,500,"3² + 4²",46,INK,"start")}<rect x="530" y="466" width="${25*15}" height="44" rx="8" fill="${G}" stroke="${INK}" stroke-width="4"/>${k.tx(340,586,"Long side²",46,INK,"start")}<rect class="cb" x="590" y="552" height="44" rx="8" fill="${C}" stroke="${INK}" stroke-width="4"/>`;
     g.querySelectorAll("rect")[0].setAttribute("x",590);const t=g.querySelector(".t"),c=g.querySelector(".c"),cb=g.querySelector(".cb"),an=g.querySelector(".ang");an.innerHTML=k.tx(980,180,"",64,INK);const at=an.firstChild;
     return(s,T,m)=>{let d=90;const e=(n,x)=>k.ease(k.clamp(m(n)/x));d+=-38*e("shut",1.6)+76*e("open",2)-38*e("back",1.4);const w=d*Math.PI/180,P=[O[0]+3*u*Math.cos(w),O[1]-3*u*Math.sin(w)],Q=[O[0]+4*u,O[1]];t.setAttribute("d","M"+pt([O,P,Q])+"z");c.setAttribute("d","M"+pt([P,Q]));const L=25-24*Math.cos(w);cb.setAttribute("width",L*15);at.textContent=Math.round(d)+"°";at.setAttribute("fill",Math.abs(d-90)<.5?"#0f8f78":INK)}}}],
  beats:[
   {say:"First, let's see what happens if the corner isn't square. Close it up a little, and the square on the long side is too small.",show:["d"],mark:["shut@0.5"]},
   {say:"Open it too wide, and now it's too big.",mark:["open@0.1"]},
   {say:"The two only match when the corner is exactly ninety degrees. That's why the rope works! Three, four, five leaves the corner no choice.",mark:["back@0.05"],sfx:["ding@0.25"],act:["hop@0.6"]}]},
 {title:"Four sliding triangles",bg:"board",host:"numi",items:[
   {id:"d",type:"demo",x:0,y:0,...proof,in:"fade"},
   {id:"w",type:"text",x:760,y:300,size:92,text:"We need a proof",color:B,in:"pop"},
   {id:"sb",type:"text",x:480,y:200,size:44,text:"Same box"},{id:"st",type:"text",x:480,y:270,size:44,text:"Same triangles"},{id:"sg",type:"text",x:480,y:340,size:44,text:"Same gap!",color:B}],
  beats:[
   {say:"But we can't check every triangle in the universe. I've tried. So we need a proof, which is a reason it can never go wrong.",show:["w@0.6"],sfx:["ding@0.6"]},
   {say:"Take any right triangle you like. Call the short sides {a} and {b}, and the long side {c}.",hide:["w"],show:["d@0.1"]},
   {say:"Make four copies, and put one in each corner of a square box.",mark:["copy@0.2"],sfx:["pop@0.38","pop@0.52","pop@0.65"]},
   {say:"There's a gap in the middle. Every side of it is {c}, and its corners are square. So its area is {c} times {c}, or {c} squared.",mark:["gap@0.05"],hi:["d@0.7"]},
   {say:"How do I know the corners are square? The two pointy corners of the triangle add up to ninety degrees, so ninety is what's left.",},
   {say:"Now watch closely. I'm going to slide the triangles. I won't add anything, and I won't take anything away.",dur:9.5,mark:["slide@0.35"],sfx:["whoosh@0.35","whoosh@0.56","whoosh@0.77"]},
   {say:"The gap has changed shape. What shapes do you see now?"},
   {call:true,x:470,y:200},
   {say:"Two squares! One is {a} by {a}, and the other is {b} by {b}.",mark:["two@0.1"],sfx:["ding@0.1"],act:["hop@0.2","spin@0.5"]},
   {say:"It's the same box, with the same four triangles. So the empty space has to be the same size as before.",show:["sb@0.05","st@0.25","sg@0.65"],sfx:["pop@0.65"]}]},
 {title:"What we just proved",bg:"board",host:"numi",items:[
   {id:"e",type:"text",x:760,y:260,size:128,text:"a² + b² = c²",color:B,in:"pop"},{id:"f",type:"text",x:760,y:420,size:54,text:"Every right triangle. Always."}],
  beats:[
   {say:"So {a} squared plus {b} squared equals {c} squared. It's true for every right triangle there has ever been, and every one there ever will be.",show:["e@0.05","f@0.45"],sfx:["ding@0.05"]},
   {say:"That's what a proof feels like. It doesn't say, it worked when I tried it. It says, it couldn't have been any other way.",act:["hop@0.8"]}]},
 {title:"Older than Pythagoras",bg:"paper",host:"numi",items:[
   {id:"pip",type:"pip",x:950,y:182,scale:.75},
   {id:"tab",type:"art",x:800,y:360,svg:`<path d="M-250-130q10-30 60-28l380 6q50 4 52 50l8 190q-4 50-56 52l-390-4q-52-6-54-58z" fill="#c98a5a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${[0,1,2,3].map(c=>`<path d="M${-130+c*110} -140V130" stroke="#9c6238" stroke-width="4"/>`).join("")}${Array.from({length:40},(_,i)=>{const x=-222+(i%5)*98+(i*37%14),y=-104+Math.floor(i/5)*29;return`<path d="M${x} ${y}l12-6v12zM${x+18} ${y-6}v14m10-14v14" fill="#6f4024" stroke="#6f4024" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`}).join("")}`,in:"fade"},
   {id:"t",type:"text",x:800,y:92,size:54,text:"Babylon, over 3,600 years ago"},{id:"n",type:"text",x:800,y:606,size:50,text:"119² + 120² = 169²"}],
  beats:[
   {say:"We call this Pythagoras' theorem. But look at this clay tablet from ancient Babylon.",show:["tab@0.4","t@0.6"]},
   {say:"It's a list of whole numbers that fit the rule. And it was made more than a thousand years before Pythagoras was born!",show:["n@0.3"],act:["hop@0.6"]},
   {say:"So somebody else couldn't leave a pattern alone either. I feel much better."}]},
 {title:"How far is that dragon?",bg:"paper",host:"numi",items:[
   {id:"d",type:"demo",x:0,y:0,make(g,k){const u=62,O=[420,560];g.innerHTML=`${Array.from({length:13},(_,i)=>`<path d="M${O[0]+i*u} ${O[1]}v${-5*u}" stroke="#c9b98a" stroke-width="3"/>`).join("")}${Array.from({length:6},(_,i)=>`<path d="M${O[0]} ${O[1]-i*u}h${12*u}" stroke="#c9b98a" stroke-width="3"/>`).join("")}
      <path class="p" d="M${O[0]} ${O[1]}h${12*u}v${-5*u}" fill="none" stroke="#1f7fc0" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/><path class="q" d="M${O[0]} ${O[1]}l${12*u} ${-5*u}" stroke="#e0484f" stroke-width="12" stroke-linecap="round" pathLength="1"/><circle cx="${O[0]}" cy="${O[1]}" r="20" fill="#ff6b6b" stroke="${INK}" stroke-width="5"/>
      <g transform="translate(${O[0]+12*u-6} ${O[1]-5*u-34})"><path d="M-46 30q-10-50 30-56l4-20 14 14 20-8-4 20q30 10 24 50z" fill="#5fbb4c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="-4" cy="-6" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="20" cy="-6" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M-6 14q14 10 28 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      ${k.tx(O[0]+6*u,O[1]+62,"12",56,"#1f7fc0")}${k.tx(O[0]+12*u+44,O[1]-2*u,"5",56,"#1f7fc0")}<g class="r">${k.tx(O[0]+5*u,O[1]-3.35*u,"13",64,"#e0484f")}</g>`;const p=g.querySelector(".p"),q=g.querySelector(".q"),r=g.querySelector(".r");const dr=(e,v)=>{e.setAttribute("stroke-dasharray",`${v} 2`);e.style.display=v>0?"":"none"};
     return(s,T,m)=>{dr(p,k.ease(k.clamp(m("walk")/2.4)));dr(q,k.ease(k.clamp(m("fly")/1)));r.setAttribute("opacity",k.clamp(m("ans")*4))}}},
   {id:"w",type:"text",x:760,y:110,size:52,text:"12² + 5² = 144 + 25 = 169"},{id:"w2",type:"text",x:760,y:180,size:52,text:"169 = 13 × 13"}],
  beats:[
   {say:"So what can you do with it? Here's a map from a game. There's a dragon twelve steps along and five steps up.",show:["d@0.3"],mark:["walk@0.55"]},
   {say:"How far away is it, in a straight line?",mark:["fly@0.3"]},
   {call:true,x:560,y:112},
   {say:"Twelve squared is a hundred and forty-four. Five squared is twenty-five. Add them, and you get a hundred and sixty-nine.",show:["w@0.3"]},
   {say:"And that's thirteen times thirteen. So the dragon is thirteen steps away. Run!",show:["w2@0.1"],mark:["ans@0.4"],sfx:["ding@0.4"],act:["shake@0.8"]},
   {say:"Games do this sum over and over, for every monster, ball and coin. So when a dragon notices you, blame Pythagoras."}]},
 {title:"Where it breaks",bg:"space",host:"numi",items:[
   {id:"g",type:"demo",x:760,y:350,make(g,k){const R=230,pr=(la,lo)=>{const c=Math.cos,s=Math.sin,x=c(la)*s(lo),y=s(la),z=c(la)*c(lo),t=.42;return[R*x,-R*(y*c(t)-z*s(t))]},arc=(f,n=24)=>Array.from({length:n+1},(_,i)=>f(i/n)),H=Math.PI/2,l0=-.8;
     const e1=arc(t=>pr(t*H,l0)),e2=arc(t=>pr((1-t)*H,l0+H)),e3=arc(t=>pr(0,l0+H*(1-t)));g.innerHTML=`<circle r="${R}" fill="#3aa0e0" stroke="${INK}" stroke-width="6"/>${[-1.6,-1.2,-.4,0,.4,1.2].map(l=>`<path d="M${pt(arc(t=>pr(t*H,l)))}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".35"/>`).join("")}<path d="M${pt([...e1,...e2,...e3])}z" fill="#ffc93c" opacity=".85" stroke="#e8553f" stroke-width="9" stroke-linejoin="round"/>`;return()=>{}}},
   {id:"n",type:"text",x:760,y:92,size:54,text:"90° + 90° + 90°!",color:B},{id:"f",type:"text",x:760,y:640,size:54,text:"Flat surfaces only"}],
  beats:[
   {say:"One warning. This only works on flat surfaces. On a ball, you can draw a triangle with three right angles!",show:["g@0.1","n@0.7"],sfx:["wrong@0.7"]},
   {say:"All of its sides are the same length, so {a} squared plus {b} squared can't equal {c} squared. Curved space plays by different rules.",show:["f@0.1"]}]},
 {title:"The boss question",bg:"boss",host:"numi",items:[
   {id:"h",type:"text",x:760,y:110,size:70,text:"Boss question",color:B,in:"pop"},
   {id:"bx",type:"art",x:715,y:380,svg:(()=>{const P=(x,y,z)=>[x*42+y*24-300,-z*46-y*20+110];const w=12,d=4,h=3,l=(a,b,s="")=>`<path d="M${pt([P(...a),P(...b)])}" stroke="#fff" stroke-width="5" stroke-linecap="round" ${s}/>`;const ds='stroke-dasharray="10 12" opacity=".6"';return poly([P(0,0,0),P(w,0,0),P(w,0,h),P(0,0,h)],"rgba(255,255,255,.12)")+l([0,0,0],[w,0,0])+l([w,0,0],[w,0,h])+l([w,0,h],[0,0,h])+l([0,0,h],[0,0,0])+l([w,0,0],[w,d,0])+l([w,d,0],[w,d,h])+l([w,d,h],[w,0,h])+l([w,d,h],[0,d,h])+l([0,d,h],[0,0,h])+l([0,0,0],[0,d,0],ds)+l([0,d,0],[w,d,0],ds)+l([0,d,0],[0,d,h],ds)+`<path d="M${pt([P(0,0,0),P(w,d,h)])}" stroke="#ffc93c" stroke-width="13" stroke-linecap="round"/>`})(),in:"fade"},
   {id:"a",type:"text",x:667,y:556,size:54,text:"12"},{id:"b",type:"text",x:1005,y:476,size:54,text:"4"},{id:"c",type:"text",x:375,y:438,size:54,text:"3"},
   {id:"hint",type:"text",x:760,y:666,size:46,text:"Hint: use it twice"}],
  beats:[
   {say:"And now, the boss question!",show:["h@0.4"],sfx:["ding@0.4"],act:["hop@0.4"]},
   {say:"A box is three by four by twelve. What is the longest straight stick that fits inside, from corner to corner?",show:["bx@0.1","c@0.2","b@0.28","a@0.35"]},
   {call:true,x:1155,y:330},
   {say:"Here's a hint. You'll need Pythagoras twice. Once across the bottom of the box, and once more to climb to the top.",show:["hint@0.2"]},
   {say:"The answer is a whole number. I checked. Otherwise I'd never sleep."}]}]});
}
School.voice("maths-pythagoras",{"sig":"1ybv3yn","env":"00233112332322232212223232321221200000002331022022211232333101221122112102222100000133332322312221131122211222110000000000002322333322311332232201211221000001332133112322231221110000133213332232222112222210110000000000000331332322232112221233221211120231121111033210000000002232232332223221111002332212222132200000000000000133222311232221122222211100000000133333211232332012211133212002122201122222322232211100000000000023330133222222222222121000000001331320122232212222103333333210112113322222221111000000000000123332122012322210000212123312111332122222112223320000000000000002333313110002133321013321123311332223223212122112221111000000000000233111332113333222212122221112222122100001313332112322221233221222221100000021333210233221112111222100000000000012323333211332113322223111232210023333211112211110000000000000000000000000000000000000000000000000000000000000000000002332212332220110000000013333332131121112223211000132203322200000000000000332332133211233321232320222320222211320122100001322333221123321221123321233221322232200000013112232021222211110000000000002213212221132222201210000000013133123311323122332112322222200223222211312201221000000000000013331123212223122022222111332231211123221000001332222122212210023210333322233211222211221112222100000000000003312321222233221112232311222023200000000000000031233333322332022221232222121131122222112122211110000000131123322331032101110000013321233320033331222112122222212222111100000000000032313312221231212333222322223213211100000023112332211000001333333201321100012222222321222122231213213321100000000000013313323311133222212221000000000133222321123311332222321222332112211122110000000000002332123213202211121221332222121233222211232032101110000000000002333133102223232100000023132133222112211222122111232212111322110000133133333321221232211322102212210322210000000000000332333332211322121113221000000000212320332211233222121232222323323012222112123211110001333331122113112320001000000000000233323312133211220000023333221123322113222222111000003333213322211221001233233111221222022222211000000000000000000000000000000000000000000000002233122123332022321000001332233111221122222210000000000000000000000000000000000000000000000000000000000000000000000123211333221210000000002333233323222222100222313221022122211211000000000000032112133323320111221232202221232221221100000133333212111332112212222113221233222212102321000000000000012333321233102311022103321210221221122221000003111332132312223211133222222221322122221000000223223233232212121212221000000000000013211321132103221221000000223232123322133112221222212111000023113332121132220222222222223221100000000000013123332210220331321123222100000002232212211331132231121221221032222110000000000002313321212333332221121220212222100001333223332233222103332221233211111302203212111102222110000000000001331333223331122212221211222233222222210000002313332121311221000000000000113232133223222211100002331333301221332211000013323233222213311131123332212103221122012210000000000000013311333233221211121223212222210000000000000000000000000000000000000000000000000000000000000000000001233111333122223322221222102222100000003331103331211121102222200000013311332113223221332231221211222222100000000000013331133222212222133112211001331333222113312221221122222100000000023322100000000000013332232211232232232232021000032313332111220132222112221000001333322331323322112112210233211212222211100000000000012333233322100221333223311211311132111221100000332333221021231333113322222110122132112221111100000000000033323113332122113222321000000002333210332013112210332112221021021122112221100000233111232111332032121212322211100000000000012333333212231113112222100000000000003133012211233133211332221223221000000000232312333321112321113200210221222132221101211332121122221000000000000000000000000000000000000000000000000000000000000000000000013332311321112100000000133333112213223111222111000000002331212321233222123320111122321122221122212222220000000000000013332122222223233222210002313221010000323333131322111221000000000000","b":[[7.385,0.736,5.148],[5.661,0.7113,3.628],[6.06],[5.71],[5.382],[3.516],[3.701],[6.716,0.4274,2.517],[3.271],[0],[4.091,0.2453,1.083],[7.389,0.432,2.913],[5.302],[6.502,0.464,2.874],[2.388],[8.051,0.6593,5.127],[7.05,0.5122,3.607],[4.894],[3.407],[7.07,0.6723,4.246],[7.273],[6.462,0.5,3.247],[3.107],[0],[4.309,0.25,1.033],[6.021,0.4804,2.676],[7.833,0.3407,2.829],[6.257,0.625,3.785],[4.702],[6.0,0.4068,2.167],[4.113],[6.078,0.5,2.827],[2.135],[0],[6.957,0.6083,4.28],[4.83],[6.836,0.5877,3.786],[6.188,0.4434,2.846],[7.481,0.7008,5.075],[1.632],[6.551],[0],[7.079,0.1316,1.085],[3.831]]});
