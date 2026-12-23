/* S12. Both at once. Two slits with electrons: Jonsson 1961; one electron at a time: Tonomura et al 1989. Molecules of up to 2,000 atoms: Fein et al, Nature Physics 2019.
   Rule: chance = |a1 + a2|^2 (Feynman's arrows). A football at 20 m/s has a wavelength of about 8 x 10^-35 m. Every dot here is drawn at random from the real two-slit formula. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,cast,person}=School.K,PI=Math.PI;
const CY=335,WX=640,SX=1080,d=70,LAM=26,phase=y=>2*PI*(Math.hypot(SX-WX,y-CY+d)-Math.hypot(SX-WX,y-CY-d))/LAM,gs=(y,c,s)=>Math.exp(-((y-c)**2)/(2*s*s));
const law={both:y=>Math.cos(phase(y)/2)**2*gs(y,CY,105),top:y=>gs(y,CY-d,78),watch:y=>.5*gs(y,CY-d*1.1,78)+.5*gs(y,CY+d*1.1,78),balls:y=>gs(y,CY-d*2.2,20)+gs(y,CY+d*2.2,20)};
const pick=(f,n,k)=>{const o=[];for(let i=k*999;o.length<n;i+=2){const y=112+rnd(i)*446;if(rnd(i+1)*1.02<f(y))o.push([SX+16+rnd(i+.5)*132,y])}return o};
const wall=(top,bot)=>line([[WX,90],[WX,CY-d-24]],ink,16)+line([[WX,CY-d+24],[WX,CY+d-24]],ink,16)+line([[WX,CY+d+24],[WX,580]],ink,16)+(top?"":line([[WX,CY-d-24],[WX,CY-d+24]],C.brick,14))+(bot?"":line([[WX,CY+d-24],[WX,CY+d+24]],C.brick,14));
const gun=`<path d="M-70-34h84l26 20v28l-26 20h-84z" fill="${C.purple}" ${S(6)}/><circle cx="-30" r="14" fill="${C.yellow}" ${S(4)}/>`;
const scr=(c="#10162f")=>box(SX,100,164,470,c,10,6);
/* one rig, several experiments: how = which law; n(v) = how many have landed v seconds after its mark */
const rig=(id,how,o={})=>D(id,g=>{const pts=pick(law[how],o.max||1800,o.seed||1),pre=how==="top"?pick(law.both,1800,1):0,big=how==="balls";g.innerHTML=G("w1",wall(1,1))+(pre?G("w0",wall(1,0)):"")+scr(big?"#fff":undefined)+at(430,CY,gun)+(how==="watch"?[-1,1].map(k=>at(WX+44,CY+k*d-(k<0?62:-62),`<path d="M-34 0Q0-32 34 0Q0 32-34 0z" fill="#fff" ${S(5)}/><circle r="13" fill="${ink}"/>`)).join(""):"")+`<path class="dd" fill="none" stroke="${big?C.brick:"#9ff3ff"}" stroke-width="${big?22:7}" stroke-linecap="round"/>`+dot(0,0,big?13:8,big?C.brick:C.blue,3.5,'class="fl"')+t(SX+82,626,"",42);const dd=q(g,"dd")[0],fl=q(g,"fl")[0],tx=g.querySelector(":scope>text");const w0=q(g,"w0")[0];let last=-1,was=0;
 return(s,TT,m)=>{const v=m(o.mark||"go");if(pre){op(w0,v<0?0:1);if(v<0){if(last!==-2){last=-2;dd.setAttribute("d",pre.map(p=>`M${p[0].toFixed(1)} ${p[1].toFixed(1)}h.1`).join(""));tx.textContent="1,800"}op(fl,0);return}}const f=m(o.fast||"fast"),n=v<0?0:Math.min(pts.length,Math.floor(v*(o.rate||1.6))+(f>0?Math.floor((o.quick||90)*f*f):0));if(n!==last){last=n;dd.setAttribute("d",pts.slice(0,n).map(p=>`M${p[0].toFixed(1)} ${p[1].toFixed(1)}h.1`).join(""));tx.textContent=n.toLocaleString("en-GB")}const u=v<0?-1:(v*(o.rate||1.6))%1,p=pts[Math.min(n,pts.length-1)];op(fl,u<0||n>=pts.length?0:1);if(u>=0){const k=rnd(n)<.5&&how!=="top"?1:-1,Y=big?CY+(p[1]>CY?1:-1)*d:CY+(p[1]>CY&&how!=="top"?1:-1)*d;if(big||how==="watch"){fl.setAttribute("cx",u<.35?mix(470,WX,u/.35):mix(WX,p[0],(u-.35)/.65));fl.setAttribute("cy",u<.35?mix(CY,Y,u/.35):mix(Y,p[1],(u-.35)/.65))}else{op(fl,u<.3||u>.96?1:0);fl.setAttribute("cx",u<.3?mix(470,610,u/.3):p[0]);fl.setAttribute("cy",u<.3?CY:p[1])}}}});
/* water: ripples from two doors, and how high the water jumps along the far wall */
const waves=D("wa",g=>{const rg=(y,c)=>range(17,i=>`<circle class="${c}" cx="${WX}" cy="${y}" fill="none" ${S(5,"#fff")}/>`).join("");g.innerHTML=box(330,100,740,470,"#5cb8ee",10,0)+range(9,i=>line([[0,110],[0,560]],"#fff",5,'class="pl"')).join("")+School.K.win(WX+4,100,436,470,rg(CY-d,"a")+rg(CY+d,"b"))+wall(1,1)+line([[SX,100],[SX,570]],ink,6)+`<path class="cv" fill="#bfe6ff" ${S(5)}/>`+t(SX+74,626,"Wave height",38);const a=qa(g,"a"),b=qa(g,"b"),pl=qa(g,"pl"),cv=q(g,"cv")[0];return(s,TT)=>{const L=LAM,o=(TT*26)%L;pl.forEach((p,i)=>{const x=346+i*L*1.27+o*1.27;p.setAttribute("transform",`translate(${x.toFixed(1)} 0)`);op(p,x<WX-10?.8:0)});for(const c of[a,b])c.forEach((r,i)=>{const R=i*L+o;r.setAttribute("r",R.toFixed(1));op(r,.95-R/560)});cv.setAttribute("d",`M${SX} 100`+range(95,i=>{const y=100+i*5;return`L${(SX+12+130*Math.sqrt(law.both(y))*(.93+.07*Math.sin(TT*9))).toFixed(1)} ${y}`}).join("")+`L${SX} 570z`)}});
const meet=D("me",g=>{g.innerHTML=[0,1].map(k=>`<g>${t(k?1010:560,150,k?"Crest meets dip":"Crest meets crest",42)}<path class="w1" fill="none" ${S(8,C.brick)}/><path class="w2" fill="none" ${S(8,"#2a8fd8")}/>${line([[k?840:390,440],[k?1180:730,440]],"#c9bfa0",4)}<path class="w3" fill="none" ${S(13,C.purple)}/>${t(k?1010:560,600,k?"Nothing!":"Twice as big",46,C.purple)}</g>`).join("");const gs=[...g.children].map(x=>q(x,"w1","w2","w3"));return(s,TT)=>gs.forEach(([a,b,c],k)=>{const X=k?840:390,w=(A0,ph,y)=>"M"+School.K.pts(range(60,i=>[X+i*340/59,y+A0*Math.sin(i/59*4*PI-TT*3+ph)]));a.setAttribute("d",w(30,0,220));b.setAttribute("d",w(30,k?PI:0,310));c.setAttribute("d",w(k?0:60,0,440))})});
/* the arrows: one for each door */
const arrows=D("ar",g=>{g.innerHTML=box(1090,100,150,470,"#10162f",10,6)+`<path class="cu" fill="none" ${S(6,"#9ff3ff")}/>`+wall(1,1).replace(/(\d+\.\d) (\d+\.\d)/g,(m,x,y)=>`${(+x-170).toFixed(1)} ${y}`)+`<path class="p1" fill="none" ${S(6,C.brick)} stroke-dasharray="4 14"/><path class="p2" fill="none" ${S(6,"#2a8fd8")} stroke-dasharray="4 14"/>`+dot(1090,0,12,C.yellow,4,'class="sp"')+G("ab",box(620,150,340,360,"#fff",18,5)+t(790,196,"Add the arrows",38))+G("aa","")+G("fm",t(740,620,"Chance = (total arrow length)²",46));const[cu,p1,p2,sp,aa,fm]=q(g,"cu","p1","p2","sp","aa","fm");cu.setAttribute("d","M"+School.K.pts(range(120,i=>{const y=108+i*3.8;return[1100+126*law.both(y),y]})));return(s,TT,m)=>{const v=m("mv"),y=v<0?CY:CY+66*(1-Math.cos(v*.8))/2*2-0,X=470;op(fm,m("sq")*3);op(cu,m("sq")*3);sp.setAttribute("cy",y);p1.setAttribute("d",`M${X} ${CY-d}L1090 ${y}`);p2.setAttribute("d",`M${X} ${CY+d}L1090 ${y}`);const a=TT*1.2,h=phase(y)/2,L=84,o=[790,350],v1=[L*Math.cos(a+h),L*Math.sin(a+h)],v2=[L*Math.cos(a-h),L*Math.sin(a-h)],tot=[v1[0]+v2[0],v1[1]+v2[1]],st=[o[0]-tot[0]/2,o[1]-tot[1]/2],md=[st[0]+v1[0],st[1]+v1[1]],en=[st[0]+tot[0],st[1]+tot[1]],T0=Math.hypot(...tot);aa.innerHTML=(T0>34?arrow(...st,...en,C.purple,17):"")+arrow(...st,...md,C.brick,8)+arrow(...md,...en,"#2a8fd8",8)+t(790,490,T0>150?"Long: lots land":T0<40?"Zero: none land":"",38,C.purple)}});
const mol=D("ml",g=>{const N=46;g.innerHTML=G("e",dot(520,330,20,C.blue)+t(520,440,"An electron",44,"#fff"))+G("b",range(N,i=>{const a=i*2.4,r=18*Math.sqrt(i);return dot(960+r*Math.cos(a),310+r*Math.sin(a),17,["#4a4f5e","#dfe4ee",C.red,C.blue][i%4])}).join("")+t(960,500,"2,000 atoms",50,"#fff"));const[a,b]=q(g,"e","b");return(s,TT,m)=>{op(a,m("el")*3);op(b,m("big")*2);b.setAttribute("transform",`rotate(${(3*Math.sin(TT)).toFixed(2)} 960 310)`)}});
const ball=`<circle r="86" fill="#fff" ${S(7)}/><path d="M0-32l30 22-11 36h-38l-11-36z" fill="${ink}"/><path d="M0-32v-54M30-10l50-18M19 26l32 46M-19 26l-32 46M-30-10l-50-18" ${S(6)}/>`;
School.lesson({id:"science-quantum",who:"fizz",pip:"Pip was floating beside the giant molecule.",
 goals:["What happens when electrons meet two doors","The rule that turns waves into chances","Why checking changes the answer"],
 words:[["Electron","A tiny particle that carries electric charge. There are some in every atom."],["Interference","When waves meet, and add up or cancel out."],["Quantum state","Everything that can be known about a quantum thing. It gives only the chances of what you'll find."],["Measurement","Any contact that leaves a record of what a quantum thing was doing."]],
 boss:["If everything is quantum, why don't you see a football in two places?","Two reasons. A football is so heavy that its wavelength is absurdly tiny, far smaller than an atom's core, so its stripes would be too fine for anything to see. And a football is never alone: air and light bounce off it all the time, and each bounce is like checking which door it used. The two-places effect is gone almost at once."],
 next:{place:"tech",text:"Hide a message in the Tech Tower."},
 scenes:[
 {title:"Two doors",bg:"paper",host:"fizz",items:[A("c1",560,330,`<circle r="90" fill="#fff" ${S(8)}/><path d="M0 0V-58M0 0l36 20" ${S(9)}/>`),A("c2",1010,330,`<circle r="90" fill="#fff" ${S(8)}/><path d="M0 0V-58M0 0l36 20" ${S(9)}/>`),T("l1",560,500,"Mine",50),T("l2",1010,500,"Yours",50),P("ti",860,62,"Both at once",64),rig("in","both",{seed:3})],beats:[
  {say:"If my clock looks slow to you, how does yours look to me? It looks slow too! We're moving past each other, so neither of us is special, and we're both right.",show:["c1@0","c2@0","l1@0","l2@0"]},
  {say:"That was odd. This is odder. It's the strangest experiment in the whole of science, and it's only got two parts: a wall with two doors, and a screen.",hide:["c1@=This is","c2@=This is","l1@=This is","l2@=This is"],show:["in@=wall"],sfx:["whoosh@=wall"]},
  {say:"We're going to fire electrons at it. And we'll ask one simple question. Which door did each one go through?",show:["ti@=question"]}]},
 {title:"First, some paint",bg:"paper",host:"fizz",items:[rig("bl","balls",{rate:3,max:60})],beats:[
  {say:"Let's warm up with paint balls. Each ball goes through one door or the other, and leaves a splat.",mark:["go@=Each"],sfx:["pop@=splat"],dur:7},
  {say:"You get two stripes, one behind each door. No surprises at all. That's how things behave."}]},
 {title:"Next, some water",bg:"paper",host:"fizz",items:[waves],beats:[
  {say:"Now try it with waves in water. A wave can go through both doors at once, and two sets of ripples spread out on the other side."},
  {say:"Look at the far wall. In some places the water jumps high. In between, it hardly moves. It isn't two stripes. It's lots of stripes!",act:["hop@=lots"],sfx:["ding@=lots"]}]},
 {title:"Adding and cancelling",bg:"paper",host:"fizz",items:[meet],beats:[
  {say:"It's because waves add up. Where a crest meets a crest, you get a wave twice as big."},
  {say:"But where a crest meets a dip, they cancel out, and you get nothing. We call it interference. When you see those stripes, you know that you're looking at a wave."}]},
 {title:"One at a time",bg:"paper",host:"fizz",items:[rig("el","both",{seed:1,rate:1.5,quick:70})],beats:[
  {say:"Right. Now for the electrons. They're particles, so we'll fire them one at a time, and wait for each one to land before we send the next."},
  {say:"Two stripes, or lots of stripes? What do you think?"},
  {call:true,x:850,y:300},
  {say:"Off they go. Dot. Dot. Dot. Each one lands in a single spot, just like a tiny paint ball. It looks completely random.",mark:["go@0.02"],sfx:["tick@=Dot","tick@0.4","tick@0.5"],dur:9},
  {say:"Let's speed it up. A hundred. Five hundred. A thousand. Oh, now look at that!",mark:["fast@=speed"],sfx:["whoosh@=speed","ding@=look"],dur:8.5},
  {say:"Lots of stripes! It's the wave pattern, built out of single dots. This is a real result. A team in Japan filmed it, one electron at a time, in the {1980s|nineteen eighties}.",act:["spin@=stripes"]}]},
 {title:"Here's the shocking part",bg:"paper",host:"fizz",items:[rig("on","top",{seed:5,rate:4,quick:120,mark:"g1",fast:"f1"})],beats:[
  {say:"The electrons weren't bumping into each other. There was only ever one in there. So what was it interfering with?"},
  {say:"Close one door, and the stripes disappear. You just get a smudge.",mark:["g1@=Close","f1@=Close"],sfx:["thud@=Close"],dur:7},
  {say:"Think about that. With one door open, electrons land here. Open a second door, and some of those places go dark. We gave them another way in, and they stopped arriving!",act:["shake@=dark"]},
  {say:"There's only one way to make sense of it. Each electron, on its own, was somehow making use of both doors."}]},
 {title:"The rule",bg:"paper",host:"fizz",items:[arrows],beats:[
  {say:"Here's the rule that works. For each door, draw a little arrow. The longer the path, the more the arrow has turned."},
  {say:"Put the arrows end to end. In the middle of the screen, both paths are the same length. The arrows agree, and the total is long."},
  {say:"Now move along the screen. One path gets longer, and its arrow turns further. When they point in opposite directions, the total is zero.",mark:["mv@=move"],dur:8.5},
  {say:"Square the length of the total, and that's the chance of an electron landing there. It matches the stripes perfectly. This one rule describes every atom there is.",mark:["sq@=Square"],sfx:["ding@=chance"]},
  {say:"But notice that it's only a chance. Nobody can tell you where the next dot will land. As far as anybody knows, that isn't decided until it happens."}]},
 {title:"Don't peek",bg:"paper",host:"fizz",items:[rig("wt","watch",{seed:7,rate:3,quick:120,mark:"g2",fast:"f2"})],beats:[
  {say:"I know what you're thinking. Put a detector on each door, and catch it in the act! People have tried."},
  {say:"It works. Every electron is found at just one door. Never at both, and never half at each.",mark:["g2@=works"]},
  {say:"But look at the screen. The stripes have gone!",mark:["f2@=But"],sfx:["wrong@=gone"],dur:7},
  {say:"It isn't because somebody was watching. It's because the detector had to touch the electron to find it."},
  {say:"Any contact that leaves a record of which door it used will wipe out the pattern."}]},
 {title:"How big can it get?",bg:"space",host:"fizz",items:[mol,School.K.pip(1130,200,.6)],beats:[
  {say:"It isn't only electrons. Light does it. Whole atoms do it.",mark:["el@=electrons"]},
  {say:"In 2019, a team in Vienna did it with giant molecules, made of up to two thousand atoms each. Those went through both ways at once as well.",mark:["big@=giant"],show:["pip@=giant"],sfx:["pop@=giant"]},
  {say:"And it isn't only a party trick. Without these rules, there'd be no lasers, no computer chips, and no explanation for why atoms hold together."}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[School.K.boss(),A("f1",560,390,ball,{in:"pop"}),A("f2",860,390,ball,{in:"pop"}),T("q",710,560,"?",90,"#fff")],beats:[
  {say:"So one electron can take two paths, and the paths can cancel each other. If that makes your head spin, you're in very good company. Now, the boss question.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Everything's made of quantum things. You are. So is a football.",show:["f1@=football"]},
  {say:"So why don't you ever see a football in two places at once?",show:["f2@=two","q@=two"]},
  {call:true,x:1120,y:330},
  {say:"Here's a clue. A football is big, and it's never really alone."}]}]});
}
