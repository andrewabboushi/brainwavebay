/* S4. Who switched off the Moon? Sources: NASA Science, "Moon phases" and "What is a lunar eclipse?": 29.5 days from new moon to new moon,
   half the Moon always lit, orbit tilted about 5 degrees */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K,PI=Math.PI;
/* the lit part of a disc of radius R; ph 0 = new, PI = full, growing from the right as seen from the north */
const lit=(R,ph)=>{ph=((ph%(2*PI))+2*PI)%(2*PI);const wax=ph<=PI,c=Math.cos(ph),rx=Math.abs(R*c).toFixed(2);return`M0 ${-R}A${R} ${R} 0 0 ${wax?1:0} 0 ${R}A${rx} ${R} 0 0 ${(c>0)===wax?0:1} 0 ${-R}z`};
const spots=k=>`<g fill="#b9bfd0" opacity=".55" transform="scale(${k})"><circle cx="-34" cy="-26" r="20"/><circle cx="30" cy="16" r="26"/><circle cx="-20" cy="46" r="13"/><circle cx="36" cy="-46" r="11"/></g>`;
const face=(cls,R)=>`<g class="${cls}"><circle r="${R}" fill="#2c3350" ${S(4,"#5b6488")}/><path class="lt" fill="#f4f1e2"/>${spots(R/100)}</g>`;
/* seen from above the north pole: sunlight comes from the left */
const rays=`<g ${S(6,"#ffc93c")} opacity=".8">${range(6,i=>`<path d="M300 ${130+i*92}h44m-12-10l12 10-12 10"/>`).join("")}</g>`;
const half=(r,dark="#2c3350")=>`<circle r="${r}" fill="${dark}" ${S(3,"#5b6488")}/><path d="M0 ${-r}A${r} ${r} 0 0 0 0 ${r}z" fill="#f4f1e2"/>`;
const orbit=D("ob",g=>{g.innerHTML=rays+`<circle cx="640" cy="360" r="220" fill="none" ${S(3,"#6b75a0")} stroke-dasharray="4 12"/>`+at(640,360,School.K.earth(52)+`<path d="M0-55A55 55 0 0 1 0 55z" fill="#0b1030" opacity=".45"/>`)+`<path class="ln" ${S(4,"#ffc93c")} stroke-dasharray="8 10" opacity=".7"/>`+G("mn",half(30))+box(940,196,290,346,"#0b1030",22,5,'style="stroke:#6b75a0"')+at(1085,350,face("fc",100))+t(1085,250-16,"From Earth",40,"#fff")+G("nm",t(1085,512,"",44,C.yellow));
 const[ln,mn,fc,nm]=q(g,"ln","mn","fc","nm"),lt=fc.querySelector(".lt"),N=["New moon","Crescent","First quarter","Gibbous","Full moon","Gibbous","Last quarter","Crescent"];
 return(s,TT,m)=>{const st=[["p1",.25],["p2",.5],["p3",1],["p4",2]];let ph=0;let last=0;for(const[n,v]of st){ph+=(v-last)*2*PI*e(m(n),n==="p4"?8:n==="p3"?3.4:2.6);last=v}
  const a=PI+ph,x=640+220*Math.cos(a),y=360-220*Math.sin(a);tr(mn,x,y);ln.setAttribute("d",`M640 360L${x.toFixed(1)} ${y.toFixed(1)}`);lt.setAttribute("d",lit(100,ph));const f=((ph/(2*PI))%1+1)%1;nm.firstChild.textContent=N[Math.round(f*8)%8]}});
/* fly round the Moon in a rocket and watch the dark part turn into the lit part */
const fly=D("fl",g=>{g.innerHTML=rays+at(600,360,half(92))+`<circle cx="600" cy="360" r="210" fill="none" ${S(3,"#6b75a0")} stroke-dasharray="4 12"/>`+G("rk",`<path d="M34 0q-16-20-40-20h-22v40h22q24 0 40-20z" fill="#fff" ${S(4)}/><path d="M-28-20l-16-10v60l16-10z" fill="${C.red}" ${S(4)}/><circle cx="2" r="8" fill="${C.blue}" ${S(3)}/>`)+box(940,196,290,346,"#0b1030",22,5,'style="stroke:#6b75a0"')+at(1085,366,face("fc",100))+t(1085,240,"Out the window",38,"#fff");const[rk,fc]=q(g,"rk","fc"),lt=fc.querySelector(".lt");
 return(s,TT,m)=>{const ph=.42+(2*PI)*e(m("go"),8.5),a=ph;/* rocket opposite the sun when ph=0 */tr(rk,600+210*Math.cos(a),360-210*Math.sin(a),-a*180/PI-90);lt.setAttribute("d",lit(100,ph))}});
/* the Earth's shadow */
const shade=D("sh",g=>{g.innerHTML=rays+`<path d="M560 268L1230 316V404L560 452z" fill="#05071a" opacity=".75"/>`+at(560,360,School.K.earth(92)+`<path d="M0-95A95 95 0 0 1 0 95z" fill="#0b1030" opacity=".5"/>`)+G("mn",`<circle r="34" fill="#f4f1e2" ${S(4,"#5b6488")}/><circle class="rd" r="34" fill="#c2472e" ${S(4,"#5b6488")}/>`)+t(1000,214,"Earth's shadow",46,"#fff");const[mn,rd]=q(g,"mn","rd");return(s,TT,m)=>{const p=e(m("pass"),7),y=mix(590,360,p);tr(mn,980,y);op(rd,cl((p-.72)*6))}});
const four=D("fr",g=>{g.innerHTML=[[.12,"Crescent"],[.25,"Quarter"],[.38,"Gibbous"],[.5,"Full"]].map(([p,n],i)=>at(430+i*220,275,face("f",82))+t(430+i*220,425,n,46,"#fff")).join("");qa(g,"f").forEach((f,i)=>f.querySelector(".lt").setAttribute("d",lit(82,[.12,.25,.38,.5][i]*2*PI)));return()=>{}});
School.lesson({id:"science-moon-phases",who:"fizz",pip:"Pip was sitting on top of the rocket window.",
 goals:["Why the Moon seems to change shape","Why it isn't the Earth's shadow","What a lunar eclipse really is"],
 words:[["Phase","How much of the Moon's sunny side we can see from Earth."],["Orbit","The path of one thing travelling around another."],["Waxing and waning","Waxing means growing night by night. Waning means shrinking."],["Lunar eclipse","When the full Moon passes through the Earth's shadow."]],
 boss:["Every month there's a full Moon, on the far side of the Earth from the Sun. So why isn't there an eclipse every month?","The Moon's orbit is tilted by about 5 degrees. Most months, the full Moon passes a little above or below the Earth's shadow and misses it. Only a few times a year does everything line up."],
 next:{place:"science",level:10,text:"Jump around on the Moon in Space Hop."},
 scenes:[
 {title:"Who switched it off?",bg:"space",host:"fizz",items:[P("ti",760,120,"Who switched off the Moon?",70,C.yellow),four,T("bk",760,220,"Log + oxygen",60),T("bk2",760,330,"Carbon dioxide + water vapour + ash",50,C.yellow)],beats:[
  {say:"Last time I asked where a burning tree goes. It goes back into the air! The carbon turns into carbon dioxide again, and the ash is what came from the soil.",show:["bk@=burning","bk2@=back into"]},
  {say:"Now look up. Some nights the Moon is a bright circle. Some nights it's a thin little smile. And some nights it's gone.",hide:["bk","bk2"],show:["ti@0.05","fr@=bright"],sfx:["ding@0.05"]},
  {say:"So who's switching it off? Is something covering it? Is a cloud in the way? Is it the shadow of the Earth?"},
  {say:"What do you think?"},
  {call:true,x:760,y:560}]},
 {title:"Fly around it",bg:"space",host:"fizz",items:[fly,School.K.pip(1160,176,.5),T("h",620,660,"Half is always lit",52)],beats:[
  {say:"Let's go and look. Sunlight is coming from the left. And just like a ball next to a lamp, one half of the Moon is lit, and the other half is dark.",show:["fl@0.05"]},
  {say:"From where our rocket starts, we mostly see the dark half. Just a thin bright edge. But watch the window as we fly around.",mark:["go@=watch"],sfx:["whoosh@=watch"],dur:14},
  {say:"The missing part was there all along! Nothing on the Moon changed. We changed where we were looking from.",show:["h@=Nothing"],sfx:["ding@0.05"],act:["hop@0.05"]},
  {say:"Half of the Moon is always in sunlight. Always. Keep hold of that, because it explains everything."}]},
 {title:"One trip around the Earth",bg:"space",host:"fizz",items:[orbit,T("d",640,664,"29 and a half days",52)],beats:[
  {say:"We don't need a rocket every month, though. The Moon does the moving for us. Here's the view from high above the North Pole.",show:["ob@0.3"]},
  {say:"When the Moon is on the same side as the Sun, its bright half faces away from us. That's a new moon, and we can't see it."},
  {say:"A week or so later, it has gone a quarter of the way round. Now we see half of the bright side.",mark:["p1@0.05"]},
  {say:"Another week, and it's on the far side of us from the Sun. We see the whole bright half. Full moon!",mark:["p2@0.05"],sfx:["ding@=Full moon"]},
  {say:"Then it shrinks again, all the way back to new. The whole trip takes about twenty-nine and a half days.",mark:["p3@0.05"],show:["d@=twenty"]},
  {say:"That's close to a month. And that's no accident. The word month comes from the word moon."},
  {say:"Let's watch two whole months go by.",mark:["p4@0.1"],dur:9.5}]},
 {title:"So what is the shadow for?",bg:"space",host:"fizz",items:[shade,T("n",760,660,"A lunar eclipse",56,C.yellow)],beats:[
  {say:"Lots of people think the Earth's shadow makes the phases. But look where our shadow points. It points away from the Sun.",show:["sh@0.4"]},
  {say:"So it can only ever touch the Moon when the Moon is full. A thin crescent moon is nowhere near it."},
  {say:"But when a full moon does drift into that shadow, something special happens.",mark:["pass@0.2"],dur:8},
  {say:"It turns a dark, coppery red. That's a lunar eclipse. The red light is from every sunrise and sunset on Earth, bent around the edge by our air.",show:["n@=lunar"],sfx:["ding@=lunar"],act:["hop@=every"]}]},
 {title:"One more surprise",bg:"space",host:"fizz",items:[A("m",760,340,`<g>${face("",150)}<path d="${lit(150,PI)}" fill="#f4f1e2"/>${spots(1.5)}</g>`,{in:"fade"}),A("n",560,330,face("",120)+`<path d="${lit(120,.9)}" fill="#f4f1e2"/>`+t(0,190,"From the north",46,"#fff"),{in:"fade"}),A("s",980,330,`<g transform="rotate(180)">${face("",120)}<path d="${lit(120,.9)}" fill="#f4f1e2"/></g>`+t(0,190,"From the south",46,"#fff"),{in:"fade"})],beats:[
  {say:"One more thing. The dark part isn't the same as the far side. The Moon always keeps the same face towards us, but the far side gets just as much sunshine.",show:["m"]},
  {say:"And if you live in Australia or South Africa, everything I've shown you is flipped. The Moon grows from the left instead of the right.",hide:["m"],show:["n","s@=flipped"],sfx:["pop@=flipped"]}]},
 {title:"The boss question",bg:"boss",host:"fizz",items:[T("hl",760,300,"Always half lit",70),School.K.boss(),D("ln",g=>{g.innerHTML=at(470,470,School.K.sun(70))+at(770,470,School.K.earth(54))+at(1010,470,School.K.moon(26))+`<path d="M566 470H706M834 470H974" ${S(5,"#fff")} stroke-dasharray="6 14"/>`+t(470,610,"Sun",46,"#fff")+t(770,610,"Earth",46,"#fff")+t(1010,610,"Moon",46,"#fff");return()=>{}})],beats:[
  {say:"Nobody switches off the Moon. It's always half lit. We just can't always see the lit half.",show:["hl@=always half"],act:["hop@0.1"]},
  {say:"Here's your boss question.",hide:["hl"],show:["boss@0.1"],sfx:["ding@0.1"]},
  {say:"Every single month there's a full moon, on the opposite side of the Earth from the Sun. So why don't we get an eclipse every single month?",show:["ln@0.2"]},
  {call:true,x:1140,y:230},
  {say:"I'll give you a hint. I've drawn everything on a flat screen. Space isn't flat like that."}]}]});
}
