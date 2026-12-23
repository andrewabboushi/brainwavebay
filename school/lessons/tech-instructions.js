/* T1. Fast, not smart: exact instructions in order. Mars Climate Orbiter was lost on 23 September 1999 because one team's software gave its
   numbers in pound-force seconds and the other team's expected newton seconds (NASA Mishap Investigation Board, November 1999). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win,cast}=School.K;
const slice=(jam)=>`<path d="M-58 44V-20Q-84-34-70-60-50-84 0-84T70-60Q84-34 58-20V44z" fill="#f6dcae" ${S(7,"#b06f35")}/>${jam?`<path d="M-42 30V-22Q-60-36-44-54-20-66 0-62T46-54Q58-34 42-22V30Q20 22 0 30T-42 30z" fill="#c2255c"/>`:""}`;
const jar=(lid=1)=>`<path d="M-44-90h88v14q10 6 10 20V-8q0 8-10 8h-88q-10 0-10-8v-48q0-14 10-20z" fill="#c2255c" ${S(6)}/><rect x="-36" y="-54" width="72" height="34" rx="4" fill="#fff" ${S(3)}/>${t(0,-28,"Jam",28)}${lid?`<rect x="-50" y="-106" width="100" height="22" rx="6" fill="${C.yellow}" ${S(5)}/>`:""}`;
const bag=`<path d="M-110-10q-8-80 14-100h192q22 20 14 100 0 10-10 10H-100q-10 0-10-10z" fill="#ffe9c9" ${S(6)}/><path d="M96-110l44-20-10 34 24 16-52 6z" fill="#ffe9c9" ${S(5)}/><rect x="-80" y="-84" width="150" height="48" rx="8" fill="${C.blue}" ${S(4)}/>${t(-5,-48,"Bread",34,"#fff")}`;
const table=`<path d="M400 520H1010" ${S(30)}/><path d="M400 520H1010" ${S(20,C.wood)}/><path d="M440 534V640M970 534V640" ${S(18)}/>`;
const bad=D("bd",g=>{g.innerHTML=table+G("b",bag)+G("j",jar());const[b,j]=q(g,"b","j");return(s,TT,m)=>{const a=e(m("lift"),.7)-e(m("down"),.5),p=e(m("jam"),.9);tr(b,mix(540,700,e(m("lift"),.7)),504-90*a,-6*a);tr(j,mix(900,700,p),504-114*p-60*Math.sin(p*Math.PI))}});
const good=D("gd",g=>{g.innerHTML=table+G("s1",slice())+G("s1j",slice(1))+G("s2",slice())+G("j",jar(0))+G("lid",`<rect x="-50" y="-11" width="100" height="22" rx="6" fill="${C.yellow}" ${S(5)}/>`)+G("k",`<path d="M0 0L92-14Q100 6 84 12L2 10z" fill="#dfe4ee" ${S(4)}/><path d="M0 5L-56 12" ${S(16)}/><path d="M0 5L-56 12" ${S(8,C.red)}/>`);const[s1,s1j,s2,j,lid,k]=q(g,"s1","s1j","s2","j","lid","k");
 return(s,TT,m)=>{const o=m("open"),sp=m("spread"),tp=e(m("top"),.9);tr(s1,560,456);tr(s1j,560,456);op(s1j,sp*.7);tr(s2,mix(740,598,tp),456-40*Math.sin(tp*Math.PI)-14*tp);op(s2,1);tr(j,900,504);const u=e(o,.7);tr(lid,mix(900,990,u),mix(409,492,u)-50*Math.sin(u*Math.PI),40*Math.sin(u*Math.PI));const w=sp>=0&&sp<3.2;tr(k,w?590+34*Math.sin(TT*7):830,w?430+Math.sin(TT*3)*20:494)}});
const L=["Take one slice out of the bag","Take another slice out of the bag","Open the jar","Put jam on the knife","Repeat: spread it on one side","until that side is covered","Put the other slice on top"];
const list=D("ls",g=>{g.innerHTML=box(400,120,760,490,"#fff",20,5)+L.map((s,i)=>`<g class="r"><rect x="420" y="${140+i*65}" width="720" height="58" rx="10" fill="${C.yellow}" class="h"/>${i===5?"":t(460,181+i*65,i>5?i:i+1,42)}${t(500,181+i*65,s,42,ink,"start")}</g>`).join("");const rs=qa(g,"r");return(s,TT,m)=>{const a=m("run"),b=m("sw"),k=a<0?-1:Math.min(6,Math.floor(a/.9));rs.forEach((r,i)=>{op(r,(m("in")-i*.3)*4);op(r.querySelector(".h"),i===k&&a<7?1:0);let y=0;const u=e(b,1);if(i===2)y=65*u;if(i===3)y=-65*u;tr(r,0,y)})}});
const mars=D("mr",g=>{g.innerHTML=at(1010,420,`<circle r="150" fill="#d9683f" ${S(7)}/><path d="M-90-70q60-30 110 0M-110 30q90 40 190 0M-30 90q50 20 90-6" fill="none" ${S(12,"#b64f2c")}/>`)+G("p1",`<path d="M400 300Q760 180 960 236T1190 330" fill="none" ${S(5,"#fff")} stroke-dasharray="6 14"/>`)+G("sc",`<path d="M-24-20h48v40h-48z" fill="#e6c34a" ${S(5)}/><path d="M24 0h20M44-24h60v48H44z" fill="${C.blue}" ${S(5)}/><path d="M-24 0h-14" ${S(5)}/><circle cx="-50" r="18" fill="#fff" ${S(5)}/>`)+G("bm",`<path d="M0-60l14 34 36-12-18 32 34 22-40 4 2 38-28-26-28 26 2-38-40-4 34-22-18-32 36 12z" fill="${C.yellow}" ${S(5)}/>`);const[p1,sc,bm]=q(g,"p1","sc","bm");return(s,TT,m)=>{const u=cl(m("fly")/5),x=400+490*u,y=300-60*Math.sin(u*2.2)+100*u*u*u;op(p1,.6);tr(sc,x,y,12*u,.8);op(sc,m("fly")<5?1:0);op(bm,m("fly")>5?(8-m("fly"))*2:0);tr(bm,900,330,0,1+cl(m("fly")-5)*.6)}});
School.lesson({id:"tech-instructions",who:"pixel",pip:"Pip was sitting on the jar of jam.",
 goals:["What a computer does with your instructions","Why order and exact words matter","What a bug really is"],
 words:[["Algorithm","A set of exact steps for getting something done."],["Program","An algorithm written so a computer can follow it."],["Bug","A mistake in the instructions."],["Loop","Steps that repeat until something is true."]],
 boss:["Can you write instructions for tying a shoelace that nobody can misread?","It's very hard, and that's the point. Which lace? Which hand? How tight? Good instructions name everything, do one small thing at a time, and say how to tell when each step is finished. The best way to test yours is to have a friend follow them exactly, without helping."],
 next:{place:"tech",level:1,text:"Give exact orders in the Code Maze."},
 scenes:[
 {title:"Just make a sandwich",bg:"paper",host:"pixel",items:[P("ti",740,190,"Fast, not smart",96),cast("bo","bolt",1110,640,2),A("lp",700,560,School.K.laptop("#cdf3ea"),{in:"up"}),T("sp",700,300,"Billions of steps\nevery second",60)],beats:[
  {say:"Hello, I'm Pixel. I work with computers, and I need to tell you something about them."},
  {say:"They're incredibly fast. A phone can do billions of steps every second. But fast isn't the same as smart.",hide:["ti@0"],show:["lp@=phone","sp@=billions"],sfx:["pop@=phone"]},
  {say:"I'll show you. This is my friend Bolt. Bolt is a robot, and robots are run by computers.",hide:["sp","lp"],show:["ti@0.05","bo@=Bolt"]},
  {by:"bolt",say:"Beep! Hello! I follow instructions perfectly!",act:["hop@0.1"]},
  {say:"Wonderful. Then let's make a jam sandwich. What could go wrong?"}]},
 {title:"Attempt number one",bg:"lab",host:"pixel",items:[bad,cast("bo","bolt",1140,640,1.7),B("s1",700,120,"1. Pick up the bread",540),B("s2",700,120,"2. Put the jam on the bread",620),B("s3",700,120,"3. Put the other slice on top",640),{id:"pip",type:"pip",x:900,y:388,scale:.5}],beats:[
  {say:"Step one. Pick up the bread.",show:["bd@0","bo@0","s1@0.05","pip@0"],mark:["lift@0.7"]},
  {by:"bolt",say:"Bread is up!",act:["hop@0.1"]},
  {say:"No, not the whole bag! Never mind. Step two. Put the jam on the bread.",hide:["s1@=Step","pip@=Put"],show:["s2@=Step"],mark:["down@0.1","jam@=Put"],sfx:["thud@0.95"]},
  {by:"bolt",say:"The jam is on the bread!"},
  {say:"That's the jar. On the bag. Step three. Put the other slice on top.",hide:["s2@=Step"],show:["s3@=Step"]},
  {by:"bolt",say:"There is no other slice. There is no first slice. I'm confused.",act:["shake@0.1"],sfx:["wrong@0.05"]}]},
 {title:"Whose fault was that?",bg:"board",host:"pixel",items:[P("a",760,230,"What I said",76,"#fff"),P("b",760,350,"is not",60,C.red),P("c",760,470,"what I meant",76,C.yellow)],beats:[
  {say:"Here's the thing. Bolt did everything I said. The jam was on the bread. I said one thing, and I meant another.",show:["a@=I said one","b@=meant","c@=meant"]},
  {say:"A person would have guessed. You've seen a sandwich before, so your brain fills in all the missing bits without telling you."},
  {say:"A computer doesn't fill in anything. It has no idea what a sandwich is. It can't be annoyed, or lazy, or silly. It can only do exactly what it was told.",act:["hop@=exactly"]},
  {say:"So when a program goes wrong, the computer usually hasn't made a mistake. The instructions have. We call that a bug."}]},
 {title:"Say what you mean",bg:"paper",host:"pixel",items:[list],beats:[
  {say:"So let's try again, and be careful. One small step at a time. No gaps, and nothing to guess.",show:["ls@0.3"],mark:["in@0.35"],dur:5.5},
  {say:"Look at step five. It repeats, until that side is covered. That's called a loop. You tell the computer when to stop, or it'll never stop.",sfx:["ding@=loop"]},
  {say:"A list of exact steps like this has a name. It's an algorithm. A recipe is one, and so are the directions to your house."},
  {say:"And the order matters. If I swap steps three and four, Bolt tries to get jam out of a closed jar.",mark:["sw@=swap"],sfx:["whoosh@=swap","wrong@=closed"]}]},
 {title:"Attempt number two",bg:"lab",host:"pixel",items:[good,cast("bo","bolt",1140,640,1.7),P("yum",620,220,"A sandwich!",90,C.brick)],beats:[
  {say:"Two slices are out. Now open the jar.",show:["gd@0","bo@0"],mark:["open@=open"],sfx:["pop@=open"]},
  {say:"Spread, and repeat, until it's covered.",mark:["spread@0.02"],dur:4},
  {say:"And put the other slice on top.",mark:["top@=other"],sfx:["thud@=top"]},
  {by:"bolt",say:"Sandwich complete! What do I do with it?",show:["yum@0.1"],sfx:["ding@0.1"],act:["hop@0.1"]},
  {say:"You see? I never said that part, either."}]},
 {title:"A very expensive mix-up",bg:"space",host:"pixel",items:[mars,T("y",640,130,"Mars Climate Orbiter, 1999",56,C.yellow),T("u",560,560,"Pounds or newtons?",60,"#fff")],beats:[
  {say:"This isn't only about sandwiches. In 1999, a spacecraft was arriving at Mars after a nine month journey.",show:["mr@0.05","y@=spacecraft"],mark:["fly@=spacecraft"],dur:6.5},
  {say:"One team's program measured the push of its engines in pounds. The other team's program thought those numbers were in newtons.",show:["u@=pounds"]},
  {say:"Both programs did exactly what they were told. But the spacecraft flew too low, and it was lost. One missing word cost a whole mission.",sfx:["thud@=lost"]}]},
 {title:"The boss question",bg:"boss",host:"pixel",items:[School.K.boss(),P("w",760,280,"A computer does what you say,\nnot what you mean.",62,"#fff"),A("sh",760,480,`<path d="M-190 60V-70h100q20 60 90 70l130 22q60 12 60 38z" fill="${C.blue}" ${S(7)}/><path d="M-196 60h392v26h-392z" fill="#fff" ${S(6)}/><path d="M-90-40l46 22M-66 2l46-32M-36 22l44-34M-60-50q-40-50 10-60 30 10-2 58 50-46 66-14 0 34-62 16" fill="none" ${S(6,"#fff")}/>`,{in:"up"})],beats:[
  {say:"So remember, a computer does what you say, not what you mean. Being clear is a real superpower.",show:["w@=does what"]},
  {say:"Now for your boss question. Could you write instructions for tying a shoelace, that nobody could possibly get wrong?",hide:["w@=Now"],show:["boss@=boss","sh@=shoelace"],sfx:["ding@=boss"]},
  {call:true,x:1120,y:330},
  {say:"Try it out on a friend. Ask them to do exactly what you wrote, and to be as awkward as Bolt."},
  {by:"pixel",say:"No offence, Bolt."}]}]});
}
