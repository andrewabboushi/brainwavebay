/* Schoolhouse props: drawings and shorthand that lesson files share. const {ink,T,D,...}=School.K; */
(()=>{"use strict";
const ink="#1f2a44",C={red:"#ff6b6b",blue:"#4cc9f0",sea:"#3aa0e0",yellow:"#ffc93c",green:"#22c3a6",leaf:"#5fbb4c",purple:"#7b5cff",orange:"#ff9f1c",pink:"#f15bb5",cream:"#fff7e0",grey:"#9aa4bf",wood:"#c98a4b",dark:"#8a5a2b",brick:"#e8553f"};
const f=v=>(+v).toFixed(1),pts=a=>a.map(p=>f(p[0])+" "+f(p[1])).join("L"),S=(w=5,c=ink)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const K={ink,C,pts,S,
 /* ----- items ----- */
 T:(id,x,y,text,size=54,color,more)=>({id,type:"text",x,y,size,text,...(color?{color}:{}),...more}),          // words
 P:(id,x,y,text,size=88,color,more)=>({id,type:"text",x,y,size,text,in:"pop",...(color?{color}:{}),...more}), // big words that pop
 B:(id,x,y,text,w=300,fill,more)=>({id,type:"card",x,y,w,h:80,size:44,text,...(fill?{fill}:{}),...more}),     // a label card
 A:(id,x,y,svg,more)=>({id,type:"art",x,y,svg,...more}),                                                      // a still drawing
 D:(id,make,more)=>({id,type:"demo",x:0,y:0,make,...more}),                                                   // a moving drawing
 cast:(id,who,x=1140,y=640,scale=1.2)=>({id,type:"cast",who,x,y,scale}),pip:(x,y,scale=.6)=>({id:"pip",type:"pip",x,y,scale}),
 boss:(x=760,y=110)=>({id:"boss",type:"text",x,y,size:70,text:"Boss question",color:C.yellow,in:"pop"}),
 /* ----- pieces of SVG ----- */
 t:(x,y,s,size=46,fill=ink,anchor="middle",cls="")=>`<text class="${cls}" x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="${size}" fill="${fill}">${esc(s)}</text>`,
 poly:(a,fill,w=5,x="")=>`<path d="M${pts(a)}z" fill="${fill}" ${S(w)} ${x}/>`,
 line:(a,c=ink,w=6,x="")=>`<path d="M${pts(a)}" fill="none" ${S(w,c)} ${x}/>`,
 dot:(x,y,r,fill,w=4,x2="")=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}" ${w?S(w):""} ${x2}/>`,
 box:(x,y,w,h,fill,r=10,sw=5,x2="")=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" ${sw?S(sw):""} ${x2}/>`,
 arrow:(x,y,X,Y,c=C.brick,w=9)=>{const L=Math.hypot(X-x,Y-y)||1,u=(X-x)/L,v=(Y-y)/L,h=w*2.6,bx=X-u*h,by=Y-v*h;return`<path d="M${f(x)} ${f(y)}L${f(bx)} ${f(by)}" ${S(w,c)}/><path d="M${f(X)} ${f(Y)}L${f(bx-v*h*.62)} ${f(by+u*h*.62)}L${f(bx+v*h*.62)} ${f(by-u*h*.62)}z" fill="${c}"/>`},
 at:(x,y,s,k=1,r=0)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${k}) rotate(${r})">${s}</g>`,
 g:(cls,s,x="")=>`<g class="${cls}" ${x}>${s}</g>`,
 win:(x,y,w,h,s,cls="")=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" class="${cls}">${s}</svg>`, // anything outside this window is cut off
 chair:(c=C.wood)=>`<path d="M-62-10V96M62-10V96" ${S(15)}/><path d="M-62-10V96M62-10V96" ${S(8,c)}/><path d="M-62-10V-150M-62-140h0" ${S(18)}/><path d="M-62-10V-150" ${S(10,c)}/><rect x="-74" y="-22" width="148" height="24" rx="8" fill="${c}" ${S(5)}/>`,
 /* a row of word tiles centred on x; pos[i] = middle and width of tile i. fill may be a function of i */
 tiles:(ws,x,y,{size=46,gap=12,fill="#fff",h=size*1.55,pad=size*.42,cls="tl",col=ink}={})=>{const w=ws.map(s=>[...s].reduce((a,c)=>a+(/[iljtf.,'!|: ]/.test(c)?.32:/[mwMW]/.test(c)?.86:/[A-Z0-9]/.test(c)?.64:.56),0)*size+pad*2),W=w.reduce((a,b)=>a+b+gap,-gap);let X=x-W/2;const pos=w.map(v=>{const p={x:X+v/2,y,w:v,h};X+=v+gap;return p});return{pos,W,svg:ws.map((s,i)=>`<g class="${cls}" transform="translate(${f(pos[i].x)} ${f(y)})"><rect x="${f(-w[i]/2)}" y="${f(-h/2)}" width="${f(w[i])}" height="${f(h)}" rx="12" fill="${typeof fill==="function"?fill(i):fill}" ${S(4)}/><text y="${f(size*.34)}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="${size}" fill="${col}">${esc(s)}</text></g>`).join("")}},
 chip:(k=1,c="#2f6b57")=>`<g transform="scale(${k})">${Array.from({length:6},(_,i)=>`<path d="M${-50+i*20}-84v168M-84 ${-50+i*20}h168" ${S(7,"#c9a227")}/>`).join("")}<rect x="-70" y="-70" width="140" height="140" rx="12" fill="${c}" ${S(6)}/><rect x="-40" y="-40" width="80" height="80" rx="6" fill="#26304a" ${S(4)}/><path d="M-26-14h22v-12M26 12H8v14M-26 16h16" fill="none" ${S(4,"#7fe0c0")}/></g>`,
 rack:(k=1)=>`<g transform="scale(${k})"><rect x="-60" y="-200" width="120" height="200" rx="8" fill="#3b4666" ${S(6)}/>${Array.from({length:6},(_,i)=>`<rect x="-46" y="${-186+i*30}" width="92" height="21" rx="4" fill="#26304a" ${S(3)}/><circle class="led" cx="-32" cy="${-175.5+i*30}" r="5" fill="#7fe07f"/><circle class="led" cx="-16" cy="${-175.5+i*30}" r="5" fill="#ffc93c"/><path d="M4 ${-175.5+i*30}h30" ${S(4,"#8a97bd")}/>`).join("")}</g>`,
 /* ----- things ----- */
 person:(shirt=C.purple,skin="#ffd9b0",arms="M0-58l-26 30M0-58l26 30")=>`<path d="M0-28L-15 0M0-28L15 0" ${S(9)}/><path d="M0-66v40" ${S(26)}/><path d="M0-66v40" ${S(17,shirt)}/><path d="${arms}" fill="none" ${S(8)}/><circle cy="-96" r="21" fill="${skin}" ${S(4.5)}/><circle cx="-7" cy="-98" r="2.6" fill="${ink}"/><circle cx="7" cy="-98" r="2.6" fill="${ink}"/><path d="M-6-89q6 5 12 0" fill="none" ${S(3)}/>`, // feet at 0,0, 117 tall
 earth:r=>`<circle r="${r}" fill="#3aa0e0" ${S(6)}/><g fill="#5fbb4c" transform="scale(${r/100})"><path d="M-70-34q26-40 60-34 20 14-4 32-6 30-30 24-20 0-26-22z"/><path d="M10 10q34-20 56 4 4 34-26 50-26 0-30-54z"/><path d="M-50 40q20-8 26 10-4 20-20 16z"/></g>`,
 moon:r=>`<circle r="${r}" fill="#dfe4ee" ${S(5)}/><g fill="#b9bfd0" transform="scale(${r/100})"><circle cx="-34" cy="-26" r="20"/><circle cx="30" cy="16" r="26"/><circle cx="-20" cy="46" r="13"/><circle cx="36" cy="-46" r="11"/></g>`,
 sun:r=>`<g ${S(r*.13,"#ff9f1c")}>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return`<path d="M${f(Math.cos(a)*r*1.25)} ${f(Math.sin(a)*r*1.25)}L${f(Math.cos(a)*r*1.55)} ${f(Math.sin(a)*r*1.55)}"/>`}).join("")}</g><circle r="${r}" fill="#ffd23c" ${S(5)}/>`,
 tree:(h=200)=>`<path d="M-14 0l4-${h*.5}h20l4 ${h*.5}z" fill="${C.dark}" ${S(5)}/><g fill="${C.leaf}" ${S(5)}><circle cx="${-h*.2}" cy="${-h*.58}" r="${h*.2}"/><circle cx="${h*.2}" cy="${-h*.58}" r="${h*.2}"/><circle cx="0" cy="${-h*.8}" r="${h*.23}"/></g><circle cx="0" cy="${-h*.6}" r="${h*.18}" fill="${C.leaf}"/>`, // foot at 0,0
 car:(c=C.red)=>`<path d="M-110-24q0-34 30-36l30-4 26-34h62l32 34 34 6q20 6 16 34z" fill="${c}" ${S(5)}/><path d="M-36-66l18-24h26v24zM18-66v-24h16l22 24z" fill="#dff4ff" ${S(4)}/>${[-64,66].map(x=>`<circle cx="${x}" cy="-20" r="22" fill="${ink}"/><circle cx="${x}" cy="-20" r="9" fill="#fff"/>`).join("")}`, // road at 0
 house:(w=C.cream,r=C.brick)=>`<path d="M-90 0v-100L0-170 90-100V0z" fill="${w}" ${S(5)}/><path d="M-108-88L0-172 108-88" fill="none" ${S(16,r)}/><path d="M-20 0v-56h40V0" fill="${C.dark}" ${S(4)}/><rect x="36" y="-74" width="32" height="30" fill="#dff4ff" ${S(4)}/>`,
 pig:()=>`<path d="M-46 28v26M-20 32v24M22 32v24M46 28v26" ${S(13)}/><path d="M-46 28v24M-20 32v22M22 32v22M46 28v24" ${S(6,"#ff9ec4")}/><path d="M-70-4q-16-2-14-16 4-10 12-4" fill="none" ${S(4)}/><ellipse rx="72" ry="44" fill="#ffb3d1" ${S(5)}/><circle cx="62" cy="-22" r="34" fill="#ffb3d1" ${S(5)}/><path d="M42-50l-4-22 22 10zM74-54l12-18 10 24z" fill="#ff8fbb" ${S(4)}/><ellipse cx="82" cy="-14" rx="15" ry="12" fill="#ff8fbb" ${S(4)}/><circle cx="77" cy="-14" r="2.6" fill="${ink}"/><circle cx="87" cy="-14" r="2.6" fill="${ink}"/><circle cx="58" cy="-32" r="4" fill="${ink}"/><circle cx="76" cy="-34" r="4" fill="${ink}"/>`,
 fish:(c=C.orange)=>`<path d="M-34 0l-26-20v40z" fill="${c}" ${S(4)}/><ellipse rx="40" ry="22" fill="${c}" ${S(4)}/><circle cx="20" cy="-5" r="5" fill="${ink}"/>`,
 gear:(r,n,c=C.orange,hole=.22)=>{const a=[],T=2*Math.PI/n,d=Math.min(16,r*.2);for(let i=0;i<n;i++)for(const[q,R]of[[-.3,r-d*.5],[-.17,r+d*.6],[.17,r+d*.6],[.3,r-d*.5]])a.push([R*Math.cos((i+q)*T),R*Math.sin((i+q)*T)]);return`<path d="M${pts(a)}z" fill="${c}" ${S(5)}/><circle r="${r*hole}" fill="#fff" ${S(5)}/><circle cx="${r*.6}" r="${r*.09}" fill="${ink}"/>`},
 phone:(w=150,h=260,scr="#dff4ff")=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${w*.14}" fill="${ink}"/><rect x="${-w/2+9}" y="${-h/2+20}" width="${w-18}" height="${h-40}" rx="6" fill="${scr}"/>`,
 laptop:(scr="#dff4ff")=>`<path d="M-120-150h240v150h-240z" fill="${scr}" ${S(12)}/><path d="M-150 6h300l16 22h-332z" fill="#9aa4bf" ${S(5)}/>`,
 bulb:(on=1)=>`${on?`<g ${S(7,"#ffb800")}><path d="M-74-44l-20-12M74-44l20-12M0-112v-22M-52-92l-14-16M52-92l14-16"/></g>`:""}<path d="M-22 6q0-22-16-36a52 52 0 1 1 76 0q-16 14-16 36z" fill="${on?"#ffe27a":"#eef1f8"}" ${S(5)}/><path d="M-18 8h36v24h-36z" fill="#9aa4bf" ${S(5)}/><path d="M-14-24l10-16 8 14 10-16" fill="none" ${S(4)}/>`,
 /* ----- small sums ----- */
 q:(g,...c)=>c.map(x=>g.querySelector("."+x)),qa:(g,c)=>[...g.querySelectorAll("."+c)],
 op:(e,v)=>{e.style.display=v>.001?"":"none";e.setAttribute("opacity",Math.max(0,Math.min(1,v)).toFixed(3))},tr:(e,x,y,r=0,k=1)=>e.setAttribute("transform",`translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${(+k).toFixed(4)})`),
 rnd:n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},range:(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),
 e:(m,d=1)=>{const p=Math.max(0,Math.min(1,m/d));return p<.5?2*p*p:1-2*(1-p)*(1-p)},cl:(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix:(a,b,p)=>a+(b-a)*p};
globalThis.School.K=K})();
