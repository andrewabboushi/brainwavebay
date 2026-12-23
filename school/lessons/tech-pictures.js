/* T3. A picture is a pile of numbers: pixels, red green and blue from 0 to 255 (256 x 256 x 256 = 16,777,216 colours), and editing as arithmetic */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
/* a small sunset, worked out pixel by pixel */
const W=32,H=20,pic=range(W*H,k=>{const x=k%W,y=k/W|0,d=Math.hypot(x-20,(y-10.5));let c;if(y>12){const s=Math.abs(x-20)<(y-11)*.7&&(y*3+x)%3?1:0;c=s?[250,190,90]:[70-y,50+y,120+y*2]}else if(d<3.4)c=[255,226,120];else{const u=y/12,g2=Math.max(0,1-d/14);c=[120+110*u+30*g2,60+70*u+60*g2,130-40*u]}
  if((x===5||x===6)&&y>5&&y<14)c=[40,28,40];const L=Math.hypot(x-5.5,(y-5)*1.3);if(L<4.2&&(x+y)%4&&y<8)c=[34,60,44];return c.map(v=>Math.round(cl(v+(rnd(k)-.5)*8,0,255)))});
const hexc=c=>`rgb(${c.map(v=>Math.round(cl(v,0,255))).join(",")})`;
const X=420,Y=110,U=24;
const photo=D("ph",g=>{g.innerHTML=box(X-8,Y-8,W*U+16,H*U+16,ink,6,0)+win(X,Y,W*U,H*U,`<g class="z">${pic.map((c,k)=>`<rect x="${(k%W)*U-.3}" y="${(k/W|0)*U-.3}" width="${U+.6}" height="${U+.6}" fill="${hexc(c)}"/>`).join("")}<g class="n">${pic.map((c,k)=>{const x=k%W,y=k/W|0;return x>=15&&x<21&&y>=8&&y<13?range(3,i=>`<text x="${x*U+12}" y="${y*U+6.6+i*6.4}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="6.2" fill="${c[0]+c[1]>330?ink:"#fff"}">${c[i]}</text>`).join(""):""}).join("")}</g></g>`);const z=g.querySelector(".z"),n=g.querySelector(".n");
 return(s,TT,m)=>{const p=e(m("zoom"),4.5),k=Math.exp(p*Math.log(6.4)),cx=18*U,cy=10.5*U,fx=mix(W*U/2,cx,p),fy=mix(H*U/2,cy,p);z.setAttribute("transform",`translate(${(X+W*U/2-fx*k).toFixed(1)} ${(Y+H*U/2-fy*k).toFixed(1)}) scale(${k.toFixed(3)})`);op(n,m("num")*2)}});
/* mixing red, green and blue light */
const mixr=D("mx",g=>{g.innerHTML=["Red","Green","Blue"].map((n,i)=>t(560,232+i*120,n,48,["#d93636","#1d9a55","#2a62d9"][i],"end")+box(590,200+i*120,360,38,"#e6eaf3",19,4)+G("b"+i,`<rect x="592" y="${202+i*120}" width="1" height="34" rx="17" fill="${["#ff4d4d","#2fc46f","#3b7bff"][i]}"/>`)+t(1000,232+i*120,"0",46,ink,"start","v"+i)).join("")+G("sw",box(1112,190,136,290,"#000",14,6))+G("tx",t(800,590,"",50));const bs=q(g,"b0","b1","b2"),vs=q(g,"v0","v1","v2"),sw=g.querySelector(".sw rect"),tx=q(g,"tx")[0];
 const set=[["m0",[0,0,0],"All off: black"],["m1",[255,0,0],"Red only"],["m2",[255,255,0],"Red + green = yellow"],["m3",[255,255,255],"All on: white"],["m4",[255,140,20],"Sunset orange"]];return(s,TT,m)=>{let a=[0,0,0],b=a,u=1,l="";set.forEach(([k,c,n])=>{if(m(k)>=0){a=b;b=c;u=e(m(k),.7);l=n}});const c=a.map((v,i)=>mix(v,b[i],u));bs.forEach((x,i)=>x.firstChild.setAttribute("width",Math.max(34,c[i]/255*356).toFixed(1)));vs.forEach((x,i)=>x.textContent=Math.round(c[i]));sw.setAttribute("fill",hexc(c));tx.firstChild.textContent=l}});
/* the same photo with sums done on every number */
const edit=D("ed",g=>{const u=21;g.innerHTML=box(500-6,150-6,W*u+12,H*u+12,ink,6,0)+pic.map((c,k)=>`<rect class="p" x="${500+(k%W)*u-.3}" y="${150+(k/W|0)*u-.3}" width="${u+.6}" height="${u+.6}"/>`).join("")+G("l",t(836,110,"",50));const ps=qa(g,"p"),l=q(g,"l")[0].firstChild;let last="";const F={"":["The photo",c=>c],b:["Add 60 to every number",c=>c.map(v=>v+60)],d:["Halve every number",c=>c.map(v=>v/2)],g:["Make all three the same",c=>{const a=.3*c[0]+.59*c[1]+.11*c[2];return[a,a,a]}],s:["Swap red and blue",c=>[c[2],c[1],c[0]]]};
 return(s,TT,m)=>{let k="";for(const x of["b","d","g","s"])if(m(x)>=0)k=x;const p=k?Math.round(e(m(k),.8)*12):12;const key=k+p;if(key===last)return;last=key;l.textContent=F[k][0];ps.forEach((r,i)=>{const c=pic[i],n=F[k][1](c);r.setAttribute("fill",hexc(c.map((v,j)=>mix(v,n[j],p/12))))})}});
const little=(f)=>range(W*H/4,k=>{const x=(k%(W/2))*2,y=(k/(W/2)|0)*2;return`<rect x="${x*11-.3}" y="${y*11-.3}" width="22.6" height="22.6" fill="${hexc(f(pic[y*W+x]))}"/>`}).join("");
School.lesson({id:"tech-pictures",who:"pixel",pip:"Pip was standing on the edge of the photo.",
 goals:["What a pixel is","How three numbers can make any colour on a screen","What photo filters are secretly doing"],
 words:[["Pixel","One tiny square of a picture. The word is short for picture element."],["RGB","Red, green and blue, the three colours of light a screen mixes."],["Resolution","How many pixels a picture has."]],
 boss:["What happens to a photo if you replace every number with 255 minus that number?","You get a negative. Black (0, 0, 0) becomes white (255, 255, 255). Bright becomes dark, and each colour turns into its opposite, so blue skies go orange. If you do it twice, you get the original back exactly."],
 next:{place:"tech",level:10,text:"Paint with numbers in Pixel Studio."},
 scenes:[
 {title:"Where is the photo?",bg:"paper",host:"pixel",items:[T("la",760,250,"Counting in threes: 1, 3, 9, 27",56),P("ti",850,64,"A picture is a pile of numbers",54),photo,{id:"pip",type:"pip",x:446,y:92,scale:.5}],beats:[
  {say:"Last time I asked you to count in threes. Each place is worth three times the one before. One, three, nine, twenty-seven. So ten is one, zero, one.",show:["la@=Each"]},
  {say:"Now, here's a photo I took of a sunset. It's in my phone. But where, exactly? If you opened up the phone, you wouldn't find a tiny picture.",hide:["la","pip@0"],show:["ti@=photo","ph@=photo","pip@=photo"]},
  {say:"Let's zoom in. And keep going.",hide:["pip@=zoom"],mark:["zoom@=zoom"],sfx:["whoosh@=zoom"],dur:6},
  {say:"It's made of little squares! Each one is just a single, flat colour. They're called pixels. My family named me after them.",act:["hop@=named"]},
  {say:"And inside each pixel, there's no colour at all. There are only three numbers.",mark:["num@=three"],sfx:["ding@=three"]}]},
 {title:"Three numbers, any colour",bg:"paper",host:"pixel",items:[mixr],beats:[
  {say:"The three numbers say how much red, green and blue light to shine. Each one goes from zero up to two hundred and fifty-five.",show:["mx@0.05"],mark:["m0@0.1"]},
  {say:"All zeros means no light. That's black. Turn up the red, and it's red. Easy.",mark:["m1@=Turn"],sfx:["pop@=Turn"]},
  {say:"Now add green light to the red. You might expect a muddy brown. It's yellow!",mark:["m2@=green"],sfx:["ding@=yellow"]},
  {say:"Light doesn't mix like paint. Every light you add makes it brighter. All three together make white.",mark:["m3@=All"],sfx:["pop@=All"]},
  {say:"Full red, about half green, and a drop of blue gives you sunset orange.",mark:["m4@0.1"]}]},
 {title:"Sixteen million colours",bg:"board",host:"pixel",items:[P("a",760,240,"256 × 256 × 256",96,"#fff"),P("b",760,400,"16,777,216 colours",84,C.yellow)],beats:[
  {say:"Counting zero, each number has two hundred and fifty-six choices. So how many colours can one pixel be?",show:["a@=two hundred"]},
  {say:"More than sixteen million. That's more than your eyes can tell apart.",show:["b@=sixteen"],sfx:["ding@=sixteen"]},
  {say:"If you remember binary, you might know why it stops at two hundred and fifty-five. It's the biggest number you can write with eight ones in a row."}]},
 {title:"Filters are just sums",bg:"paper",host:"pixel",items:[edit],beats:[
  {say:"And once a picture is numbers, you can do sums with it. Want it brighter? Add sixty to every number.",show:["ed@0.1"],mark:["b@=Add"],sfx:["pop@=Add"]},
  {say:"Want it darker? Halve every number.",mark:["d@=Halve"],sfx:["pop@=Halve"]},
  {say:"To make it black and white, give each pixel the same amount of red, green and blue.",mark:["g@=same"],sfx:["pop@=same"]},
  {say:"Or swap the red numbers with the blue numbers, and land on another planet.",mark:["s@=swap"],sfx:["whoosh@=swap"],act:["spin@=planet"]},
  {say:"Every filter on your phone is a little bit of arithmetic, done millions of times, faster than you can blink."}]},
 {title:"That's a lot of numbers",bg:"board",host:"pixel",items:[T("a",760,200,"12 million pixels",70,"#fff"),T("b",760,320,"× 3 numbers",70,"#fff"),P("c",760,470,"36 million numbers",84,C.yellow)],beats:[
  {say:"A typical phone photo has about twelve million pixels, with three numbers in each. That's thirty-six million numbers, for one picture of your lunch.",show:["a@=twelve","b@=three","c@=thirty-six"],sfx:["pop@=twelve","pop@=three","ding@=thirty-six"]},
  {say:"If you read them out loud, one every second, you'd be reading for more than a year.",act:["shake@=year"]}]},
 {title:"The boss question",bg:"boss",host:"pixel",items:[T("ll",760,300,"A photo is a very,\nvery long list of numbers.",64),School.K.boss(),D("lp",g=>{g.innerHTML=box(424,184,364,232,ink,8,0)+at(430,190,little(c=>c))+arrow(810,300,890,300,"#fff",12)+box(906,184,324,232,"#2c1557",8,5,'style="stroke:#fff"')+t(1068,340,"?",130,C.yellow)+t(740,520,"new number = 255 − old number",52,"#fff");return()=>{}})],beats:[
  {say:"So the next time you take a photo, remember. You've just written down a very, very long list of numbers.",show:["ll@=written"]},
  {say:"Here's your boss question. Take every number in the photo, and replace it with two hundred and fifty-five, minus that number.",hide:["ll"],show:["boss@=boss","lp@=Take"],sfx:["ding@=boss"]},
  {say:"What would the picture look like?"},
  {call:true,x:1068,y:300},
  {say:"Start with the easy ones. What happens to a black pixel? And what happens to a white one?"}]}]});
}
