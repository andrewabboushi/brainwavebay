/* E5. How wings really work. The "equal transit time" story is wrong: NASA Glenn, "Incorrect Theory #1". The streamlines here are a real calculation:
   ideal flow round a Joukowski wing section with the Kutta condition, so the dots over the top truly arrive first. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],ex=w=>[Math.cos(w),Math.sin(w)],sqrt=z=>{const r=Math.hypot(...z),w=Math.atan2(z[1],z[0])/2;return[Math.sqrt(r)*Math.cos(w),Math.sqrt(r)*Math.sin(w)]};
const SC=104,OX=770,OY=350,scr=p=>[OX+p[0]*SC,OY-p[1]*SC];
const memo={};
const foil=(deg,cam)=>memo[deg+","+cam]=memo[deg+","+cam]||(()=>{const a=deg*PI/180,c0=[-.12,cam],z1=sub([1,0],c0),R2=z1[0]**2+z1[1]**2,R=Math.sqrt(R2),em=ex(-a),ep=ex(a),up=(z)=>mul(z,em),J=z=>add(z,div([1,0],z));
 const k=mul(sub(em,div(mul(ep,[R2,0]),mul(z1,z1))),z1),K=[-k[0]*0-k[1]*1*-1*-1,0];/* i*K = -k  =>  K = i*k */const iK=[-k[0],-k[1]];
 const shape=range(80,i=>scr(up(J(add(c0,mul([R,0],ex(i*2*PI/80)))))));
 const lines=range(15,i=>{let z=mul([-4.1,-2.3+i*.33],ep),s=sqrt(sub(mul(z,z),[4,0]));let w=mul(add(z,s),[.5,0]);if(Math.hypot(...sub(w,c0))<R||Math.hypot(...w)<1)w=mul(sub(z,s),[.5,0]);const out=[],dt=.01;for(let n=0;n<1150;n++){if(n%5===0)out.push(scr(up(J(w))));const f=w=>{const x=sub(w,c0),W=add(sub(em,div(mul(ep,[R2,0]),mul(x,x))),div(iK,x)),dz=sub([1,0],div([1,0],mul(w,w))),m2=Math.max(dz[0]**2+dz[1]**2,.02);return[W[0]/m2,-W[1]/m2]};const f1=f(w),f2=f(add(w,mul(f1,[dt/2,0])));w=add(w,mul(f2,[dt,0]))}const mid=out.reduce((b,p)=>Math.abs(p[0]-OX)<Math.abs(b[0]-OX)?p:b);const ci=up(J(c0));return{p:out,top:mid[1]<scr(up([0,cam*.8]))[1]}});return{shape,lines}})();
const wing=(f,c="#e6ebf5")=>`<path d="M${f.shape.map(p=>p.map(v=>v.toFixed(1)).join(" ")).join("L")}z" fill="${c}" ${S(6)}/>`;
/* smoke lines with pulses; mark "race" keeps one pulse and stops it behind the wing */
const flow=(id,deg,cam,o={})=>D(id,g=>{const f=foil(deg,cam),L=f.lines,ti=L.findIndex(l=>l.top),per=26,np=9;const end=o.race?L[ti].p.findIndex(p=>p[0]>OX+2.45*SC):0;
 g.innerHTML=win(330,60,950,600,L.map(l=>`<path d="M${l.p.map(p=>p.map(v=>v.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="${l.top?C.brick:C.blue}" stroke-width="4" opacity=".28"/>`).join("")+range(np,()=>L.map(l=>dot(-99,0,8,l.top?C.brick:C.blue,3)).join("")).map(x=>`<g class="p">${x}</g>`).join("")+wing(f))+(o.arrows?G("dn",arrow(1140,330,1140,480,C.blue,20)+box(930,540,320,70,"#fff7e0",14,5)+t(1090,590,"Air goes down",46))+G("up",arrow(770,250,770,110,C.green,22)+box(420,90,310,70,"#fff7e0",14,5)+t(575,140,"Wing goes up",46)):"");
 const ps=qa(g,"p").map(p=>[...p.children]),[dn,u]=q(g,"dn","up");return(s,TT,m)=>{const r=o.race?m("race"):-1;ps.forEach((cs,j)=>{let k=(TT*24+j*per)%(per*np);if(r>=0)k=j?-1:Math.min(end,r*24);cs.forEach((c,i)=>{const p=k<0?null:L[i].p[Math.floor(k)];c.setAttribute("cx",p?p[0].toFixed(1):-99);c.setAttribute("cy",p?p[1].toFixed(1):0);if(r>=0)c.setAttribute("r",11)})});if(dn){op(dn,m("dn")*3);op(u,m("up")*3)}}});
const myth=D("my",g=>{const f=foil(4,.14);g.innerHTML=wing(f,"#fff")+`<path d="M500 372Q610 220 760 250T1020 392" fill="none" ${S(10,C.brick)} stroke-dasharray="24 14"/><path d="M500 392H1020" ${S(10,C.blue)} stroke-dasharray="24 14"/>`+dot(1020,392,14,C.yellow,5)+t(760,200,"Longer way round",50,C.brick)+t(760,470,"Short cut",50,C.blue)+t(1100,515,"Meet here?",46)+G("x",`<path d="M950 322L1090 462M1090 322L950 462" fill="none" ${S(26,"#e0484f")}/>`);const x=q(g,"x")[0];return(s,TT,m)=>op(x,m("no")*4)});
const press=D("pr",g=>{const f=foil(8,.12);g.innerHTML=wing(f)+range(5,i=>arrow(600+i*84,190-[6,0,4,16,30][i],600+i*84,248+[6,-6,2,24,52][i],C.brick,8)).join("")+range(5,i=>arrow(600+i*84,560,600+i*84,408+i*8,C.blue,18)).join("")+t(770,130,"Low pressure: a weak push down",48,C.brick)+t(770,630,"High pressure: a strong push up",48,C.blue)});
const hand=D("hd",g=>{g.innerHTML=`<path d="M430 600V330q0-60 60-60h60q60 0 90 60l60 110v160z" fill="${C.red}" ${S(8)}/><path d="M480 430V350q0-30 30-30h40q30 0 48 34l36 76z" fill="#dff4ff" ${S(6)}/>`+G("a",`<path d="M-150 0H0" ${S(46)}/><path d="M-150 0H0" ${S(34,C.green)}/><path d="M0-14h70q22 0 22 14t-22 14H0z" fill="#ffd3a8" ${S(6)}/>`)+range(5,i=>`<path class="w" d="M0 0h-90" ${S(7,C.blue)}/>`).join("")+G("u",arrow(860,330,860,190,C.green,18));const[a,u]=q(g,"a","u"),ws=qa(g,"w");return(s,TT,m)=>{const k=e(m("tilt"),.8);tr(a,mix(690,690,k),mix(400,384-50*k,k),-16*k);ws.forEach((w,i)=>{const x=1230-((TT*330+i*97)%420),y=300+i*44;tr(w,x,y+(x<900?k*(900-x)*.35:0),x<900?-16*k:0);op(w,1)});op(u,k*2-1)}});
const plane=D("pn",g=>{g.innerHTML=G("p",`<path d="M-230 0q0-44 90-44h250l90-76h40l-30 90 20 30-20 34h-350q-90 0-90-34z" fill="#fff" ${S(7)}/><path d="M-20 6h130l-60 74h-34z" fill="${C.orange}" ${S(6)}/>${range(6,i=>dot(-120+i*42,-14,9,C.blue,4)).join("")}`);const p=q(g,"p")[0];return(s,TT,m)=>{const k=e(m("flip"),1.4);p.setAttribute("transform",`translate(760 ${(330+10*Math.sin(TT*1.6)).toFixed(1)}) scale(1 ${(1-2*k).toFixed(3)}) rotate(${(k*-9+(1-k)*4).toFixed(1)})`)}});
const tilt=D("tt",g=>{const f=foil(8,.1);g.innerHTML=G("w",wing(f))+t(1080,300,"",72,C.yellow,"middle","n")+[0,1,2].map(i=>`<path class="a" d="M380 ${260+i*80}h110" ${S(9,"#8fd0ee")}/>`).join("");const w=q(g,"w")[0],n=g.querySelector(".n"),as=qa(g,"a");return(s,TT,m)=>{const k=e(m("up"),4);w.setAttribute("transform",`rotate(${(k*22+(k>=1?1.5*Math.sin(TT*22):0)).toFixed(2)} 770 350)`);n.textContent=Math.round(5+22*k)+"°";as.forEach((a,i)=>tr(a,(TT*90+i*30)%60,0))}});
const sink=D("sk",g=>{const w=win(430,220,660,370,`<path class="v" d="M430 300H1090V640H430z" fill="#6cc3ee"/>`);g.innerHTML=w+`<path d="M430 220V590H1090V220" fill="none" ${S(9)}/>`+G("b",`<path d="M-130-50h260l-40 84h-180z" fill="${C.orange}" ${S(7)}/>`)+at(960,556,`<path d="M0-44V40M-34 14q4 34 34 34t34-34M-22-22h44" fill="none" ${S(13)}/>`)+G("a",arrow(1140,290,1140,370,C.brick,12));const v=g.querySelector(".v"),b=q(g,"b")[0];return(s,TT,m)=>{const k=e(m("dn"),1.5);tr(v,0,44*k);tr(b,700,300+44*k+4*Math.sin(TT*2))}});
School.lesson({id:"engineering-wings",who:"gizmo",pip:"Pip was riding on the nose of the plane.",
 goals:["Why the story in many books is wrong","What a wing really does to the air","How planes can fly upside down"],
 words:[["Lift","The upward push on a wing."],["Angle of attack","How much the wing is tilted into the oncoming air."],["Pressure","How hard the air pushes on each bit of a surface."],["Streamline","The path that a bit of air follows."],["Newton's third law","If you push something, it pushes back just as hard."]],
 boss:["What goes wrong if you tilt the wing too far?","The wing stalls. Up to about 15 degrees, more tilt means more lift. Past that, the air can't follow the top of the wing any more. It breaks away and tumbles in swirls, the wing stops turning the air smoothly downward, and a lot of the lift disappears. The pilot's cure is to push the nose down, so the air can grip the wing again."],
 next:{place:"engineering",level:4,text:"Test your wings with Paper Planes."},
 scenes:[
 {title:"A story that isn't true",bg:"outside",host:"gizmo",items:[sink,P("ti",760,110,"How wings really work",76),plane,School.K.pip(526,300,.5)],beats:[
  {say:"When the anchor goes overboard, the pool level goes down! In the boat, it pushed aside its own weight in water. On the bottom, only its own size.",show:["sk@0.02"],mark:["dn@=goes down"]},
  {say:"Now, how does a plane stay up? You may have been told a story about this. It's in lots of books. And it's wrong.",hide:["sk"],show:["ti@0.02","pn@0.02","pip@0.02"],act:["shake@=wrong"]}]},
 {title:"The famous mistake",bg:"paper",host:"gizmo",items:[myth],beats:[
  {say:"The story goes like this. The top of a wing is curved, so the air going over the top has further to travel.",show:["my@0.3"]},
  {say:"It has to hurry, so that it can meet up with the air from underneath. And fast air has low pressure, so the wing gets sucked up."},
  {say:"But hang on. Why would it have to meet up? Air doesn't make appointments!",mark:["no@=appointments"],sfx:["wrong@=appointments"],act:["hop@=appointments"]}]},
 {title:"Let's race",bg:"paper",host:"gizmo",items:[flow("fl",8,.12,{race:1})],beats:[
  {say:"So let's check. Here's a wing in a wind tunnel, with lines of smoke. Red smoke goes over the top, and blue goes underneath.",show:["fl@0.05"]},
  {say:"I'll let go of one puff, all at the same moment. If the story is right, red and blue will arrive together.",mark:["race@=arrive"],dur:15.5},
  {say:"They don't! Red gets there well ahead. The two halves never meet up again. So the air on top is even faster than the story says, and for a different reason.",sfx:["ding@0.05"],act:["hop@0.05"]}]},
 {title:"And it can't explain this",bg:"outside",host:"gizmo",items:[plane],beats:[
  {say:"There's another problem. If the curved top were the secret, what would happen when a stunt plane does this?",mark:["flip@=does this"],sfx:["whoosh@=does this"],dur:8},
  {say:"The curve is on the bottom now. It ought to get sucked down. But stunt pilots do this all the time. And paper planes have completely flat wings."}]},
 {title:"What wings really do",bg:"paper",host:"gizmo",items:[flow("fd",10,.12,{arrows:1})],beats:[
  {say:"So what's really going on? Look at the smoke again. Look at where it goes after the wing.",show:["fd@0.05"]},
  {say:"It's heading down! The wing has bent the air. It came in level, and it leaves pointing at the ground.",mark:["dn@=down"],sfx:["ding@=down"]},
  {say:"And if you push something, it pushes back just as hard. The wing pushes the air down, so the air pushes the wing up.",mark:["up@0.75"],sfx:["whoosh@0.75"]},
  {say:"That's it. That's how a plane flies. It throws air at the ground, tonnes of it, every second.",act:["hop@=tonnes"]}]},
 {title:"Try it with your hand",bg:"outside",host:"gizmo",items:[hand],beats:[
  {say:"You can feel this. Next time you're a passenger, when it's safe, hold your hand flat in the breeze by the window.",show:["hd@0.02"]},
  {say:"Now tilt the front edge up a little. Whoosh! Your whole arm lifts.",mark:["tilt@=tilt"],sfx:["whoosh@=Whoosh"],dur:5.5},
  {say:"Your hand isn't a special shape. It's just tilted, so it knocks the air downward. That tilt is called the angle of attack."}]},
 {title:"But what about pressure?",bg:"paper",host:"gizmo",items:[press],beats:[
  {say:"Were the books wrong about pressure, then? No! The air on top really is faster, and its pressure really is lower. And underneath, the pressure is higher.",show:["pr@=No"]},
  {say:"Add up all of those little pushes, and you get the lift. It's exactly the same lift that you get from counting the air going down."},
  {say:"They're two ways of describing one thing. You can ask what the air does to the wing, or what the wing does to the air. Both answers agree.",sfx:["ding@=agree"]},
  {say:"So why do we bother with a curved wing? Because it bends the air smoothly, with less drag. A flat wing works. A curved one works better."}]},
 {title:"Upside down",bg:"paper",host:"gizmo",items:[flow("fu",13,-.08,{arrows:1})],beats:[
  {say:"So here's how a plane flies upside down. The curve is on the wrong side, but the pilot tilts the nose up a bit more.",show:["fu@0.05"]},
  {say:"The air still gets bent downward, and the plane stays up. It's not as good, but it works.",mark:["dn@=downward","up@=stays"],sfx:["ding@=works"]}]},
 {title:"The boss question",bg:"boss",host:"gizmo",items:[School.K.boss(),tilt],beats:[
  {say:"More tilt, more air thrown down, and more lift. So here's your boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Why not tilt the wing a lot? Ten degrees. Fifteen. Twenty. Even more!",show:["tt@0.02"],mark:["up@0.15"],dur:7},
  {say:"Every pilot in the world is trained never to do that by accident. What goes wrong?",act:["shake@=never"]},
  {call:true,x:1120,y:470},
  {say:"Imagine you're a bit of air, trying to follow the top of that wing. Could you make the turn?"}]}]});
}
