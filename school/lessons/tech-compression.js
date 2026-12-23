/* T8. Shrinking a movie. Two hours of 1920 x 1080 film at 24 frames a second and 3 bytes a dot is 1.07 terabytes; a 4 GB download is about 1/250 of that.
   The pictures are really compressed: an 8 x 8 cosine transform keeps only the largest half, tenth and hundredth of the numbers (the idea behind JPEG). */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
const W=120,H=80;
const scene=()=>{const a=new Float64Array(W*H*3),put=(x,y,c)=>{const k=(y*W+x)*3;a[k]=c[0];a[k+1]=c[1];a[k+2]=c[2]};for(let y=0;y<H;y++)for(let x=0;x<W;x++){let c=[120+y*1.6,180+y*.7,250-y*.4];if(Math.hypot(x-94,y-16)<9)c=[255,220,80];const hill=52+7*Math.sin(x/15)+3*Math.sin(x/6);if(y>hill)c=[70+((x*7+y*13)%11),165+((x*5+y*3)%17)-(y-hill)*.8,80];
  /* a striped lighthouse and a face like Pixel's */if(x>28&&x<44-(68-y)*.05&&y>18&&y<68){c=(y-18)%14<7?[235,75,65]:[250,248,240];if(x<31)c=c.map(v=>v*.72)}if(x>30&&x<42&&y>=11&&y<=18)c=[255,235,140];if(y<11&&y>5&&Math.abs(x-36)<(y-4))c=[45,50,80];
  if(x>62&&x<88&&y>40&&y<66){c=[60,70,110];if(x>65&&x<85&&y>43&&y<60)c=[170,240,225];if((Math.hypot(x-71,y-49)<2.3||Math.hypot(x-80,y-49)<2.3))c=[25,30,50];if(y>54&&y<57&&x>71&&x<80)c=[25,30,50]}
  put(x,y,c)}return a};
const cosT=range(8,u=>range(8,x=>(u?.5:Math.SQRT1_2/2*1)*Math.cos((2*x+1)*u*PI/16)));
const squash=(src,frac)=>{const F=new Float64Array(src.length);const blk=(a,b,inv)=>{for(let c=0;c<3;c++)for(let by=0;by<H;by+=8)for(let bx=0;bx<W;bx+=8){const tmp=range(64,()=>0);for(let v=0;v<8;v++)for(let x=0;x<8;x++){let s=0;for(let y=0;y<8;y++)s+=a[((by+y)*W+bx+x)*3+c]*(inv?cosT[y][v]:cosT[v][y]);tmp[v*8+x]=s}for(let v=0;v<8;v++)for(let u=0;u<8;u++){let s=0;for(let x=0;x<8;x++)s+=tmp[v*8+x]*(inv?cosT[x][u]:cosT[u][x]);b[((by+v)*W+bx+u)*3+c]=s}}};
 if(frac>=1)return src;blk(src,F,0);const m=[...F].map(Math.abs).sort((x,y)=>y-x)[Math.floor(F.length*frac)];for(let i=0;i<F.length;i++)if(Math.abs(F[i])<m)F[i]=0;const o=new Float64Array(src.length);blk(F,o,1);return o};
const bmp=a=>{const n=W*H*3,b=new Uint8Array(54+n),d=new DataView(b.buffer);b[0]=66;b[1]=77;d.setUint32(2,54+n,true);d.setUint32(10,54,true);d.setUint32(14,40,true);d.setInt32(18,W,true);d.setInt32(22,H,true);d.setUint16(26,1,true);d.setUint16(28,24,true);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const s=(y*W+x)*3,k=54+((H-1-y)*W+x)*3;for(let c=0;c<3;c++)b[k+c]=Math.max(0,Math.min(255,Math.round(a[s+2-c])))}let s="";for(let i=0;i<b.length;i+=3000)s+=String.fromCharCode(...b.subarray(i,i+3000));return"data:image/bmp;base64,"+btoa(s)};
let pics=null;const getPics=()=>pics||(pics=(()=>{const s=scene();return[1,.5,.1,.01].map(f=>bmp(squash(s,f)))})());
const img=(u,x,y,w)=>`<image href="${u}" x="${x}" y="${y}" width="${w}" height="${w*H/W}" preserveAspectRatio="none"/><rect x="${x}" y="${y}" width="${w}" height="${w*H/W}" fill="none" ${S(6)}/>`;
const four=D("fr",g=>{const p=getPics(),L=["All of it","A half","A tenth","A hundredth"];g.innerHTML=p.map((u,i)=>{const x=420+(i%2)*400,y=96+(i/2|0)*300;return`<g class="k">${img(u,x,y,345)}${t(x+172,y+276,L[i],46)}</g>`}).join("");const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
const runs=D("rn",g=>{const c=[..."WWWWWWWWWRRRRRWWWWWW"].map(x=>x==="W"?"#fff":C.brick);g.innerHTML=c.map((f,i)=>box(420+i*39,220,37,74,f,3,4)).join("")+G("w",range(3,i=>`<g>${t([595,868,1083][i],180,[9,5,6][i],54,C.purple)}</g>`).join(""))+G("o",t(800,430,"9 white, 5 red, 6 white",64)+t(800,520,"20 squares, but only 3 facts",50,C.purple));const[w,o]=q(g,"w","o");return(s,TT,m)=>{op(w,m("w")*3);op(o,m("o")*3)}});
const words=D("wd",g=>{const L=[["If you must cross a",0,"coarse cross cow",0],["across a",1,"crowded cow crossing",0]];g.innerHTML=G("a",t(800,170,"the rain in Spain stays",56)+t(800,240,"mainly in the plain",56))+G("b",t(800,390,"★ = ain",60,C.purple)+t(800,490,"the r★ in Sp★ stays",56)+t(800,560,"m★ly in the pl★",56));const b=q(g,"b")[0];return(s,TT,m)=>op(b,m("b")*3)});
const ear=D("er",g=>{const X=i=>430+i*62;g.innerHTML=`<path d="M410 540H1200" ${S(7)}/>`+range(12,i=>{const h=[60,90,360,110,70,50,130,300,90,60,40,30][i];return`<g class="b ${h>200?"big":"sm"}">${box(X(i),540-h,46,h,h>200?C.brick:"#9fb4e6",5,5)}</g>`}).join("")+t(620,140,"Loud",48,C.brick)+t(1000,300,"",44)+t(800,610,"Deep notes to high notes",44);const sm=qa(g,"sm");return(s,TT,m)=>sm.forEach((x,i)=>op(x,[0,2,4,5].includes(i)&&m("cut")>=0?Math.max(.12,1-m("cut")*2):1))});
const film=D("fm",g=>{const fr=(x,b,ghost)=>`<g>${box(x,220,220,160,"#bfe8ff",6,6)}${ghost?"":`<path d="M${x+3} 330h214v47h-214z" fill="#8fd86e"/>${dot(x+180,255,16,C.yellow,0)}`}${dot(x+b,300,22,C.red,5)}</g>`;g.innerHTML=[0,1,2].map(i=>`<g class="a">${fr(420+i*270,50+i*56,0)}</g><g class="b">${box(420+i*270,220,220,160,"#fff",6,6)}${i?dot(420+i*270+50+i*56,300,22,C.red,5):""}${i?`<circle cx="${420+i*270+50+(i-1)*56}" cy="300" r="22" fill="none" ${S(4,"#aab4cc")} stroke-dasharray="8 7"/>`:""}</g>`).join("")+t(790,470,"",46,C.purple,"middle","n");const a=qa(g,"a"),b=qa(g,"b"),n=g.querySelector(".n");return(s,TT,m)=>{const u=e(m("d"),1);a.forEach((x,i)=>op(x,i?1-u:1));b.forEach((x,i)=>op(x,i?u:0));n.textContent=m("d")>=0?"Send the first one, then only the changes":"Three frames, almost the same"}});
const size=D("sz",g=>{g.innerHTML=box(420,240,760,110,C.brick,12,6)+t(800,312,"Raw film: 1,000 gigabytes",54,"#fff")+G("b",box(420,430,6,110,C.green,2,4)+t(460,500,"What you download: 4 gigabytes",50,ink,"start"));const b=q(g,"b")[0];return(s,TT,m)=>op(b,m("b")*3)});
const press=D("ps",g=>{g.innerHTML=G("f",box(-110,-130,220,260,"#fff",10,7)+range(6,i=>`<path d="M-76 ${-84+i*36}h152" ${S(9,"#aab4cc")}/>`).join(""))+G("top",box(560,90,400,50,"#7d8797",8,7)+`<path d="M760 60v30" ${S(26)}/>`)+box(560,570,400,40,"#7d8797",8,7);const[f,tp]=q(g,"f","top");return(s,TT,m)=>{const v=m("go"),k=v<0?0:cl(v/6),n=Math.min(1,k),sc=1-.72*n+.0*Math.sin(TT*4);f.setAttribute("transform",`translate(760 ${(570-130*sc*1.55).toFixed(1)}) scale(1.4 ${(sc*1.55).toFixed(3)})`);tr(tp,0,(570-130*sc*3.1)-140)}});
School.lesson({id:"tech-compression",who:"pixel",pip:"Pip was hiding behind the star.",
 goals:["How to make a file smaller without losing anything","How to throw away only what nobody will notice","Why there's a limit to all of it"],
 words:[["Compression","Storing the same thing in less space."],["Lossless","Every detail comes back exactly as it was."],["Lossy","Some detail is thrown away for good."],["Frame","One still picture from a film."]],
 boss:["Why can't you compress a file again and again until nothing is left?","Because different files have to stay different. If every file could shrink to one letter, there'd only be a few dozen possible results for all the films in the world, so you couldn't tell which one to turn it back into. Compression works by removing repetition. Once that's gone, what's left looks random, and there's nothing more to squeeze."],
 next:{place:"tech",text:"Make some pictures at Tech Tower."},
 scenes:[
 {title:"It shouldn't fit",bg:"lab",host:"pixel",items:[T("ck",780,250,"1, 2, 3, 4, 5, 6",96),P("ti",780,150,"Shrinking a movie",96),size],beats:[
  {say:"Every packet has a number on it. The phone lays them out in order, and any gap means that a piece is missing. Simple!",show:["ck@=number"]},
  {say:"Now, a big problem. A film is just lots of pictures, and a picture is just lots of numbers. So let's add up a two hour film.",hide:["ck"],show:["ti@0.02"]},
  {say:"It comes to about a thousand gigabytes. That would fill several laptops.",show:["sz@0.05"],sfx:["thud@=thousand"]},
  {say:"But what you download is about four. So where did all the rest go?",mark:["b@=four"],sfx:["pop@=four"]}]},
 {title:"Say it shorter",bg:"paper",host:"pixel",items:[runs],beats:[
  {say:"Let's start with something easy. Here's one row of dots from a cartoon. White, white, white, white...",show:["rn@0.05"]},
  {say:"That's a silly way to say it. There are nine white ones, then five red, then six white.",mark:["w@=nine","o@=nine"],sfx:["pop@=nine","pop@=five","pop@=six white"]},
  {say:"Twenty squares turned into three facts. And nothing got lost. You can put it back exactly as it was. We call that lossless.",sfx:["ding@=lossless"]}]},
 {title:"Give it a nickname",bg:"paper",host:"pixel",items:[words,School.K.pip(1070,370,.5)],beats:[
  {say:"It works on words as well. Look for bits that keep coming back.",show:["wd@0.02"]},
  {say:"Ain, ain, ain. So let's give it a nickname. Every time you see a star, read it as ain.",mark:["b@=nickname"],show:["pip@=nickname"],sfx:["ding@=nickname"]},
  {say:"The more something repeats, the smaller it gets. A zip file does this with everything it finds."}]},
 {title:"Throw some away",bg:"paper",host:"pixel",items:[four],beats:[
  {say:"But that won't shrink a film enough. So now we cheat. We're going to throw some of the picture away, for good.",show:["fr@0.02"],mark:["k0@=picture"],act:["hop@=cheat"]},
  {say:"This one has lost half of its numbers. Can you see the difference? I can't.",mark:["k1@0.05"],sfx:["pop@0.05"]},
  {say:"This one has kept just a tenth. It's still pretty good! Look very closely around the edges.",mark:["k2@0.05"],sfx:["pop@0.05"]},
  {say:"And this has one number in every hundred. Now you can see it's gone wrong, but you still know what it is.",mark:["k3@0.05"],sfx:["pop@0.05"]},
  {say:"Those are real, by the way. I squashed them just now, with the same idea that's inside most of the photos on the web."}]},
 {title:"What won't you miss?",bg:"board",host:"pixel",items:[P("a",780,190,"Keep: big shapes and brightness",52,C.yellow),P("b",780,320,"Trim: tiny specks and textures",52,"#fff"),P("c",780,450,"Trim: small changes in colour",52,"#fff")],beats:[
  {say:"The secret is knowing what to throw away. Your eyes are good at big shapes, and at light and dark.",show:["a@=big"],sfx:["tick@=big"]},
  {say:"They're not so good at tiny specks, or at small changes in colour. So that's what goes first.",show:["b@=tiny","c@=colour"],sfx:["tick@=tiny","tick@=colour"]},
  {say:"It isn't really a trick on the computer. It's a trick on you.",act:["hop@=on you"]}]},
 {title:"It works on ears, too",bg:"paper",host:"pixel",items:[ear],beats:[
  {say:"Music does it as well. When there's a loud note, you can't hear the quiet notes right next to it.",show:["er@0.02"]},
  {say:"So the quiet ones get dropped. You've been listening to songs with holes in them, and you never noticed.",mark:["cut@=dropped"],sfx:["whoosh@=dropped"]}]},
 {title:"Only send the changes",bg:"paper",host:"pixel",items:[film],beats:[
  {say:"Films have one more trick, and it's the biggest. One picture is almost exactly the same as the next one.",show:["fm@0.05"]},
  {say:"So send the first one, and after that, only send what's changed. The sky didn't move. The grass didn't move. Only the ball did.",mark:["d@=only send"],sfx:["ding@=only send"],dur:9},
  {say:"That's why confetti looks blocky in a video, and so does rain. Everything changes at once, and there's nothing left to copy.",act:["shake@=confetti"]}]},
 {title:"The boss question",bg:"boss",host:"pixel",items:[School.K.boss(),press],beats:[
  {say:"Remove what repeats. Remove what nobody notices. And only send the changes. That's how a film gets two hundred and fifty times smaller. Boss time!",show:["boss@=Boss"],sfx:["ding@=Boss"]},
  {say:"Say I've squashed a file down to half its size. So why don't I squash it again, and again, until it's nothing at all?",show:["ps@0.02"],mark:["go@=squash it again"],dur:9},
  {say:"I'd be able to fit every film in the world on a postage stamp. What stops me?"},
  {call:true,x:1120,y:330},
  {say:"Think about turning it back. If every file shrank to the same tiny dot, how would you know which one it was?"}]}]});
}
