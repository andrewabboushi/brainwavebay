/* S1. Everything is jiggling. Sources: a water molecule is about 0.28 nanometres across; mean speed of water molecules at 20 C is about 590 m/s
   (Maxwell-Boltzmann); Brown 1827, Einstein 1905 and Perrin 1908 on Brownian motion (American Physical Society, This Month in Physics History) */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S}=School.K;
const H2O=(k=1)=>`<g transform="scale(${k})"><circle cx="-17" cy="17" r="13" fill="#fff" ${S(4)}/><circle cx="17" cy="17" r="13" fill="#fff" ${S(4)}/><circle r="22" fill="${C.red}" ${S(4)}/></g>`;
const glass=(x,w,h,y,fill)=>`<path d="M${x-w/2} ${y-h+34}h${w}l-10 ${h-34}h${20-w}z" fill="${fill}"/><path d="M${x-w/2-4} ${y-h}l14 ${h}h${w-20}l14-${h}" fill="none" ${S(7)}/>`;
/* a wandering path: smooth, repeatable, and never leaves the box */
const walk=(i,s,w,h)=>[w*(.5*Math.sin(s*(.5+rnd(i)*.5)+rnd(i+50)*6)+.5*Math.sin(s*(.23+rnd(i+9)*.4)+rnd(i+70)*6)),h*(.5*Math.sin(s*(.45+rnd(i+20)*.5)+rnd(i+30)*6)+.5*Math.sin(s*(.2+rnd(i+40)*.4)+rnd(i+80)*6))];
/* two glasses: cold on the left, hot on the right */
const glasses=D("gl",g=>{const X=[540,960];g.innerHTML=X.map((x,j)=>glass(x,240,330,570,"#cfeeff")+G("dye d"+j,range(70,()=>`<circle r="9" fill="#d6336c"/>`).join(""))).join("")+t(540,628,"Cold",50)+t(960,628,"Hot",50)+G("steam",range(3,i=>`<path d="M${910+i*50} 226q-16-20 0-40t0-40" fill="none" ${S(6,"#fff")}/>`).join(""));
 const D0=[qa(g,"d0 circle"),qa(g,"d1 circle")],[st]=q(g,"steam");return(s,TT,m)=>{const w=m("drop");st.setAttribute("transform",`translate(0 ${-5*Math.sin(TT*2)})`);D0.forEach((c,j)=>c.forEach((e1,i)=>{if(w<0){op(e1,0);return}op(e1,.75);const sp=j?.17:.035,k=Math.min(1,w*sp+(j?.02:.02)),fall=Math.min(1,w*1.3),[a,b]=walk(i+j*100,TT*(j?1.7:.7),1,1),W=94*k+6,y0=mix(190,300+rnd(i)*60,fall);e1.setAttribute("cx",X[j]+a*W);e1.setAttribute("cy",Math.min(556,Math.max(j||1?255:0,mix(y0,410,Math.min(1,k*1.2)))+b*145*k*(fall<1?0:1)))}))}});
/* the zoom: rings of scale, then molecules */
const zoom=z0=>D("zm",g=>{g.innerHTML=box(330,70,880,560,"#cfeeff",30,7)+School.K.win(336,76,868,548,G("drop",`<path d="M770 150q120 160 120 240a120 120 0 0 1-240 0q0-80 120-240z" fill="${C.blue}" ${S(6)}/>`)+G("mol",range(42,()=>`<g class="m">${H2O(1.35)}</g>`).join("")))+G("lab",box(350,86,420,66,ink,18,0)+t(560,133,"",42,"#fff"));const[dr,mo,lb]=q(g,"drop","mol","lab"),M=qa(g,"m"),tx=lb.querySelector("text");
 return(s,TT,m)=>{const z=z0||cl(m("zoom")/4),hot=e(m("hot"),1.5),cold=e(m("cool"),1.5);dr.setAttribute("transform",`translate(770 380) scale(${1+z*z*7}) translate(-770 -380)`);op(dr,1-cl((z-.55)*3));op(mo,cl((z-.6)*3));const n=Math.pow(10,z*8);tx.textContent=z===0?"Life size":"Bigger × "+(n<1000?Math.round(n):n<1e6?Math.round(n/1000)+" thousand":Math.round(n/1e6)+" million");
  const am=26+hot*20-cold*16;s=TT;M.forEach((e1,i)=>{const c=i%7,r=Math.floor(i/7),f=4+rnd(i)*3;tr(e1,415+c*118+(r%2)*36+am*Math.sin(s*f+i*2.1)*.8+am*.6*Math.sin(s*f*.61+i),200+r*76+am*Math.cos(s*f*.87+i*1.3)*.75,Math.sin(s*f*.5+i)*60)})}});
/* solid, liquid, gas */
const three=D("tg",g=>{g.innerHTML=["Solid","Liquid","Gas"].map((n,j)=>box(330+j*310,150,280,330,"#fff",20,6)+t(470+j*310,545,n,54)+G("b"+j,range(j===2?9:25,()=>dot(0,0,j===2?17:19,[C.blue,C.green,C.orange][j],4)).join(""))).join("");const bs=[0,1,2].map(j=>[qa(g,"b"+j+" circle"),q(g,"b"+j)[0]]);
 return(s,TT,m)=>bs.forEach(([c,gr],j)=>{const on=cl(m("s"+j)*3);op(gr,on);c.forEach((e1,i)=>{let x,y;if(j===0){x=390+(i%5)*40+4*Math.sin(TT*13+i*2);y=300+Math.floor(i/5)*40+4*Math.cos(TT*11+i*3)}else if(j===1){const a=TT*.5+i*2.4,k=i/25;x=780+92*Math.sin(a+Math.sin(TT*.3+i)*.8)*Math.sqrt(k+.1)+5*Math.sin(TT*9+i);y=382+62*Math.cos(a*.8+i)*(.4+k*.6)+5*Math.cos(TT*10+i)}else{const tri=(v,L)=>{const w=((v%(2*L))+2*L)%(2*L);return w<L?w:2*L-w};x=972+tri(TT*(150+rnd(i)*120)+rnd(i+5)*400,236);y=172+tri(TT*(130+rnd(i+3)*130)+rnd(i+8)*400,286)}e1.setAttribute("cx",x);e1.setAttribute("cy",y)})})});
/* Brown's grain under the microscope, with its trail */
const brown=D("br",g=>{const N=90,Pn=[[0,0]];for(let i=1;i<=N;i++){const a=rnd(i*3)*6.283,r=24+rnd(i*7)*24;let x=Pn[i-1][0]+r*Math.cos(a),y=Pn[i-1][1]+r*Math.sin(a);if(Math.hypot(x,y)>150){x*=.75;y*=.75}Pn.push([x,y])}g.innerHTML=`<circle cx="780" cy="350" r="236" fill="#eaf7ff" ${S(16)}/>`+G("w",range(60,()=>dot(0,0,8,"#8fd3f2",0)).join(""))+`<path class="tl" fill="none" ${S(5,"#d6336c")} opacity=".55"/>`+G("gr",dot(0,0,36,C.yellow,6));const[tl,gr,ws]=q(g,"tl","gr","w"),W=qa(g,"w circle");
 return(s,TT,m)=>{const u=Math.min(N-.01,Math.max(0,s*3.2)),i=Math.floor(u),k=u-i,x=780+mix(Pn[i][0],Pn[i+1][0],k),y=350+mix(Pn[i][1],Pn[i+1][1],k);tr(gr,x,y);tl.setAttribute("d","M"+Pn.slice(0,i+1).map(p=>`${(780+p[0]).toFixed(1)} ${(350+p[1]).toFixed(1)}`).concat(`${x.toFixed(1)} ${y.toFixed(1)}`).join("L"));op(ws,m("see")*2);W.forEach((c,j)=>{const a=rnd(j)*6.283,r=60+rnd(j+9)*150;c.setAttribute("cx",780+r*Math.cos(a)+16*Math.sin(TT*8+j*3));c.setAttribute("cy",350+r*Math.sin(a)+16*Math.cos(TT*7+j*5))})}});
School.lesson({id:"science-jiggling",who:"fizz",pip:"Pip was warming up beside the hot glass.",
 goals:["Why food colouring spreads without being stirred","What temperature really measures","What makes a solid, a liquid and a gas different"],
 words:[["Molecule","A tiny group of atoms joined together. Water molecules have two hydrogen atoms and one oxygen atom."],["Temperature","A measure of how energetically the particles in something are moving, on average."],["Diffusion","Particles spreading out by random jiggling, with nobody stirring."],["Brownian motion","The jittery dance of a small grain as molecules knock it about."]],
 boss:["If the particles in your chair never stop jiggling, why doesn't it fall apart?","The particles pull on each other. In a solid, that pull is much stronger than the jiggling, so each particle wobbles around its own spot instead of wandering off. Heat it enough and the jiggling wins: it melts, or burns."],
 next:{place:"science",level:16,text:"Warm the air and make weather in the Weather Station."},
 scenes:[
 {title:"Nobody is stirring",bg:"lab",host:"fizz",items:[glasses,P("ti",760,120,"Everything is jiggling"),{id:"pip",type:"pip",x:1140,y:556,scale:.55}],beats:[
  {say:"I'm going to show you something that never stops moving. It looks like a glass of water.",show:["ti@0.1","gl@=glass"],sfx:["ding@0.1"]},
  {say:"Well, two glasses. This one is cold, and this one is hot. I'll put one drop of red food colouring in each.",hide:["ti"]},
  {say:"I promise not to stir. I'm not even going to breathe near them. In which glass will the colour spread faster?"},
  {call:true,x:750,y:330},
  {say:"And in they both go. Watch closely.",dur:5,mark:["drop@=in they"],sfx:["pop@=in they"]},
  {say:"The hot one, and it isn't even close! But hang on. Nobody is stirring either of them. So who is moving the colour?",act:["hop@0.05"]},
  {say:"Something in that water is already on the move."}]},
 {title:"Zoom in 100 million times",bg:"paper",host:"fizz",items:[zoom(0),B("gr",1040,120,"Large grape!",300,"#ffe08a"),T("sp",780,680,"About 600 metres every second",50)],beats:[
  {say:"Let's take one drop of water and zoom in. Ten times. A thousand times. A million times. Keep going!",mark:["zoom@0.25"],sfx:["whoosh@0.25"],dur:8},
  {say:"At a hundred million times bigger, there they are. Water molecules! At this scale, each one is about as big as a large grape.",show:["gr@=large grape"],sfx:["pop@=large grape"]},
  {say:"And look at them go. At room temperature, a water molecule moves at about six hundred metres every second. That's faster than a jet plane.",hide:["gr"],show:["sp@=six hundred"]},
  {say:"But it never gets far. It hits a neighbour almost at once, bounces off, and hits another. It's the busiest dance floor in the world.",act:["shake@0.6"]},
  {say:"Those bumps push the food colouring around too. A bit left, a bit up, a bit back again. Slowly, it wanders everywhere."},
  {say:"Spreading out like that has a name. It's called diffusion."}]},
 {title:"What hot really means",bg:"paper",host:"fizz",items:[zoom(1),P("hw",780,674,"Hotter = more jiggling",56)],beats:[
  {say:"So why was the hot glass faster? Watch what happens when I warm these molecules up.",mark:["hot@=warm"]},
  {say:"They jiggle harder! And that's not something heat does on the side. That is what being hot means.",show:["hw@=what being"],sfx:["ding@=what being"]},
  {say:"Temperature measures how energetically the particles are moving, on average. A thermometer is really a jiggle meter.",act:["hop@=jiggle"]},
  {say:"Cool them down, and they slow down. The coldest anything can ever be is about minus two hundred and seventy-three degrees Celsius. There, the jiggling is as small as nature allows.",mark:["cool@0.05"]},
  {say:"One honest note. Hot water also makes little currents that help the colour along. But even perfectly still water does this on its own."}]},
 {title:"Solid, liquid, gas",bg:"paper",host:"fizz",items:[three,T("h",780,100,"Same particles, held differently",52)],beats:[
  {say:"Here's my favourite part. The same particles can make ice, water or steam. All that changes is how they're held.",show:["tg","h@0.6"]},
  {say:"In a solid, particles hold on tight. They still jiggle, but each one keeps its own place.",mark:["s0@0.02"],sfx:["pop@0.02"]},
  {say:"In a liquid, they stay close together, but they can slide past each other. That's why you can pour it.",mark:["s1@0.02"],sfx:["pop@0.02"]},
  {say:"And in a gas, they've let go completely. They fly about in straight lines until they hit something. Like me in a room full of balloons.",mark:["s2@0.02"],sfx:["pop@0.02"],act:["shake@0.8"]}]},
 {title:"How do we know?",bg:"board",host:"fizz",items:[brown,T("y1",780,70,"Robert Brown, 1827",50,C.yellow),T("y2",780,70,"Einstein, 1905. Perrin, 1908",50,C.yellow)],beats:[
  {say:"Now, nobody could see molecules in 1827. But a scientist called Robert Brown was looking at tiny grains in water, through a microscope.",show:["br@0.3","y1@=Robert"]},
  {say:"The grains wouldn't sit still. They twitched and wandered, all day long. He checked if they were alive. They weren't."},
  {say:"Almost eighty years later, Einstein worked it out. The grain is being knocked about by water molecules that are far too small to see.",hide:["y1"],show:["y2@=Einstein"],mark:["see@=knocked"],sfx:["ding@=knocked"]},
  {say:"His sums predicted how far a grain should wander. Then Jean Perrin measured it, and the sums were right. That's how we became sure that atoms are real.",act:["hop@=right"]}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[T("a",770,260,"Nothing around you\nis ever still",72),School.K.boss(),A("ch",740,420,School.K.chair(),{scale:1.4})],beats:[
  {say:"So the table is jiggling. The air is jiggling. You are jiggling. Nothing around you is ever really still.",show:["a@=Nothing"]},
  {say:"Which brings us to the boss question.",hide:["a"],show:["boss@0.3"],sfx:["ding@0.3"],act:["hop@0.3"]},
  {say:"If the particles in your chair never stop moving, why doesn't your chair fall apart?",show:["ch@0.3"]},
  {call:true,x:1060,y:330},
  {say:"Have a think, then look below for the answer. And please, stay seated. I'm fairly sure it's safe."}]}]});
}
