/* Schoolhouse engine: turns a lesson file into a timeline and draws any moment of it.
   compile() is pure (also runs in Node for tests). Stage draws. Player keeps time, voice and video.
   How to write lessons: docs/Schoolhouse lesson guide.md */
(()=>{"use strict";
const INK="#1f2a44",W=1280,H=720;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,p)=>a+(b-a)*p;
const ease=p=>p<.5?2*p*p:1-2*(1-p)*(1-p),pop=p=>p>=1?1:1+2.4*Math.pow(p-1,3)+1.4*Math.pow(p-1,2);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- the timeline ---------- */
const VOICES={}; // recorded narration, one entry per lesson, made by xkit/school_voice.py
const WPS=2.45; // spoken words per second for the estimated length of a line
const words=s=>(s||"").trim().split(/\s+/).filter(Boolean).length;
const LEAD=.12,FPS=15; // the voice starts this long after its beat; mouth shapes per second
/* v = the recorded line: [seconds of speech, then pairs: part of the text said so far, seconds] */
const beatLen=(b,v)=>v&&v[0]?Math.max(b.dur||0,LEAD+v[0]+(b.gap??.65)):b.dur||Math.max(2,words(shown(b.say))/WPS+.7);
/* Narration marks: {a} is the letter's name, {Nu|new} shows "Nu" and says "new", {Ping|~ping} shows "Ping" and plays a sound that is in the recording. Captions and scripts use shown(). */
const MARK=/\{([^|}]+)(?:\|([^}]*))?\}/g,shown=s=>(s||"").replace(MARK,"$1");
/* capitals said letter by letter; any other capitals are just loud, and are read as ordinary words */
const SPELL=/^(GPS|LED|DNA|RNA|CO|USB|AI|TV|CPU|PIN|IP|PID|GB|MB|UK|USA|AM|PM|RGB|XOR|GPU|MCP|KV|LLM|ISS|UV|DC|AC|MRI|QR|HTTP|URL)$/,NAMES={a:"ay",z:"zee"};
/* what a browser's own voice is given when there is no recording */
const spoken=s=>(s||"").replace(/\{[^|}]+\|~\w+\}[.!]*\s*/g,"").replace(MARK,(_,x,y)=>y&&y[0]!=="/"?y:/^[a-z]$/i.test(x)?NAMES[x.toLowerCase()]||x.toUpperCase():x).replace(/\b[A-Z]{2,}\b/g,w=>SPELL.test(w)?w:w.toLowerCase());
/* a fingerprint of everything that is said, so an out of date recording is never played */
const voiceSig=L=>{let h=2166136261;for(const c of JSON.stringify((L.scenes||[]).map(s=>s.beats.map(b=>[b.by||s.host||L.who,b.say||""])))){h=Math.imul(h^c.charCodeAt(0),16777619)}return(h>>>0).toString(36)};
/* "id@0.5" means half way through this beat, "id@=word" means as that word is said */
const cue=s=>{const m=/^(.*?)(?:@(?:([\d.]+)|=(.+)))?$/.exec(s);return[m[1],m[3]||(m[2]?+m[2]:0)]};
/* long lines are split into caption-sized pieces at sentence or comma breaks */
function captionParts(s){const out=[];
  for(const p of s.match(/[^.!?]+[.!?]+["']?\s*|[^.!?]+$/g)||[s]){
    if(p.length<=95){const l=out[out.length-1];if(l&&(l+p).length<=70)out[out.length-1]=l.trim()+" "+p;else out.push(p);continue}
    let cur="";for(const w of p.trim().split(/\s+/)){if(cur&&((cur+" "+w).length>90||(cur.length>45&&/[,;:]$/.test(cur)))){out.push(cur);cur=w}else cur=cur?cur+" "+w:w}
    out.push(cur)}
  return out.map(t=>t.trim()).filter(Boolean)}
const GUESS={};
function compile(L,V=VOICES[L.id]){
  if(L.video||V&&V.sig!==voiceSig(L))V=null;
  const C={L,V,dur:0,beats:[],scenes:[],chapters:[],caps:[]};
  if(L.video){C.dur=L.video.secs;C.video=L.video;
    C.chapters=(L.video.chapters||[]).map(([t,title])=>({t,title}));
    const c=L.video.captions||[];C.caps=c.map(([t0,text,t1],i)=>({t0,t1:t1??(c[i+1]?c[i+1][0]:C.dur),text}));return C}
  let t=0;
  for(const s of L.scenes){
    const S={def:s,t0:t,items:[],points:[],marks:{},acts:[]};
    const add=(d,base)=>{const it={d,id:d.id,on:[],tracks:[],hi:[],base};S.items.push(it);return it};
    (s.items||[]).forEach((d,i)=>{const id=d.id||"_"+i;
      if(d.type==="list")d.items.forEach((tx,k)=>add({anchor:"start",size:50,...d,type:"text",items:undefined,id:id+"."+k,text:(d.bullet??"• ")+tx,y:d.y+k*(d.gap||78)},id));
      else add({...d,id},id)});
    /* call:true is a "your call" moment: a silent 3-2-1 in which viewers shout their guess */
    s.beats.forEach((b,i)=>{if(b.call)add({type:"count",id:"_call"+i,x:b.x??1130,y:b.y??170,in:"pop",ask:!!GUESS[L.id]},"_call"+i)});
    const find=id=>{const a=S.items.filter(i=>i.id===id||i.base===id);if(!a.length)throw Error(`${L.id}: scene "${s.title||""}" has no item "${id}"`);return a};
    const named=new Set;
    for(const[bi,b]of s.beats.entries()){const v=V&&V.b[C.beats.length],len=b.call?3.8:beatLen(b,v),text=shown(b.say),
        /* when a part (0 to 1) of the line's text has been said */
        said=q=>{if(!(v&&v[0]))return q*(len-.6);let a=0,ta=0;for(let i=1;i<v.length;i+=2){if(q<v[i])return LEAD+lerp(ta,v[i+1],(q-a)/(v[i]-a));a=v[i];ta=v[i+1]}return LEAD+lerp(ta,v[0],(q-a)/(1-a||1))},
        at=f=>{if(typeof f==="number")return t+f*len;const i=text.toLowerCase().indexOf(f.toLowerCase());if(i<0)throw Error(`${L.id}: "${f}" is not in the line "${text}"`);return t+said(i/text.length)},by=b.by||s.host||L.who,B={i:C.beats.length,t0:t,t1:t+len,say:text,audio:b.audio,by,b,S,sfx:(b.sfx||[]).map(q=>{const[n,f]=cue(q);return[at(f),n]}),at};C.beats.push(B);
      if(b.call){const it=find("_call"+bi)[0];named.add(it);it.on.push([t+.1,t+3.6]);[.1,1.1,2.1].forEach(k=>B.sfx.push([t+k,"tick"]));B.sfx.push([t+3.1,"go"]);C.caps.push({t0:t,t1:t+len,text:GUESS[L.id]?"Your call!":"Your call! 3... 2... 1..."})}
      for(const q of b.mark||[]){const[n,f]=cue(q);S.marks[n]=at(f)}
      for(const q of b.act||[]){const[n,f]=cue(q),[a,who]=n.split(":");S.acts.push([at(f),a,who||s.host])}
      for(const q of b.show||[]){const[id,f]=cue(q);find(id).forEach((it,k)=>{named.add(it);it.on.push([at(f)+k*.3,Infinity])})}
      for(const q of b.hide||[]){const[id,f]=cue(q);find(id).forEach(it=>{const a=it.on[it.on.length-1];if(a)a[1]=at(f);else{/* hidden as the scene opens: never drawn at all, or it would flash up while it fades */if(at(f)>S.t0+.4)it.on.push([-1,at(f)]);named.add(it)}})}
      for(const q in b.move||{}){const[id,f]=cue(q);find(id).forEach(it=>{const v=b.move[q];for(const p in v)if(p!=="over"&&p!=="how")it.tracks.push([at(f),p,v[p],v.over||b.over||.9,v.how])})}
      for(const q of b.hi||[]){const[id,f]=cue(q);find(id).forEach(it=>it.hi.push([at(f),t+len]))}
      if(b.point){const[id,f]=cue(b.point);S.points.push([at(f),t+len,find(id)[0]])}
      const nm=b.by&&b.by!==s.host&&s.host?CAST[b.by].n+": ":"",ps=captionParts(B.say).map((x,i)=>i?x:nm+x);let q=0;const n0=C.caps.length;for(const p of ps){const k=ps.indexOf(p)?p:p.slice(nm.length),i=Math.max(q,text.indexOf(k,q));C.caps.push({t0:q?t+said(i/text.length):t,t1:0,text:p});q=i+k.length}for(let i=n0;i<C.caps.length-1;i++)C.caps[i].t1=C.caps[i+1].t0;
      if(ps.length)C.caps[C.caps.length-1].t1=t+len;
      t+=len}
    S.items.forEach(it=>{if(!named.has(it))it.on.push([-1,Infinity])});
    S.t1=t;const pip=S.items.find(i=>i.d.type==="pip");if(pip)C.pip=Math.max(S.t0,pip.on[0][0])+.6;C.scenes.push(S);if(s.title)C.chapters.push({t:S.t0,title:s.title})}
  /* what users can answer (guesses.js): the pick of each call beat, and when the lesson gives it away */
  (GUESS[L.id]||[]).forEach((row,k)=>{const b=C.beats.filter(b=>b.b.call)[k];if(!b)return;row=[...row];const x=row[row.length-1]&&typeof row[row.length-1]==="object"?row.pop():{},tell=typeof row[row.length-1]==="string"?row.pop():null,right=row.pop();
    let q=x.ask;for(let j=b.i-1;!q&&j>=b.i-3&&j>=0;j--)q=(C.beats[j].say.match(/[^.!?]+[.!?]+/g)||[]).map(s=>s.trim()).filter(s=>s.endsWith("?")).pop();q=(q||"What do you think?").replace(/^(So|But|And),? (\w)/,(_,a,c)=>c.toUpperCase());
    b.pick={k,q,o:row,right,boss:tell==null,tell:null};
    if(tell!=null){const h=C.beats.slice(b.i+1).find(h=>h.say.toLowerCase().includes(tell.toLowerCase()));if(!h)throw Error(`${L.id}: "${tell}" is never said after the question`);b.pick.tell=Math.min(h.t1-.1,h.at(tell)+.5)}});
  C.dur=t;return C}
/* where an item is at time T: null when it is not on stage */
function stateOf(it,T){let v=null;
  for(const[a,b]of it.on)if(T>=a&&T<b+.3)v={in:a<0?1:clamp((T-a)/.5),out:T>=b?1-clamp((T-b)/.3):1,since:a<0?T:T-a};
  if(!v)return null;
  const d=it.d;let s={x:d.x??W/2,y:d.y??H/2,rot:d.rot||0,scale:d.scale||1,op:d.op??1};
  for(const[t,p,to,over,how]of it.tracks)if(T>t){const q=clamp((T-t)/over);s[p]=lerp(s[p],to,how==="fall"?q*q:how==="line"?q:ease(q))}
  v.s=s;v.hi=0;for(const[a,b]of it.hi)if(T>=a&&T<b)v.hi=Math.min(clamp((T-a)/.25),clamp((b-T)/.25));
  return v}

/* ---------- the teachers (120 x 140 art; .mc = mouth closed, .mo = mouth open) ---------- */
const eyes=(y,a=47,b=73)=>`<g class="ey"><circle cx="${a}" cy="${y}" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${b}" cy="${y}" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${a+2}" cy="${y+1}" r="3" fill="${INK}"/><circle cx="${b+2}" cy="${y+1}" r="3" fill="${INK}"/></g><g class="bl" style="display:none"><path d="M${a-7} ${y}h14M${b-7} ${y}h14" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;
const mouth=(y,c=INK,w=10)=>`<path class="mc" d="M${60-w} ${y} Q60 ${y+9} ${60+w} ${y}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse class="mo" style="display:none;transform-box:fill-box;transform-origin:center" cx="60" cy="${y+3}" rx="${w*.75}" ry="6" fill="${c}"/>`;
const PIP=`<path d="M-26 4q-16-4-18-18M26 4q16-4 18-18M-22 16l-14 10M22 16l14 10M-14 22l-8 12M14 22l8 12" stroke="#c23a28" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-44-14q-12-4-10-18 10 0 10 8 2-10 12-8 0 16-12 18zM44-14q12-4 10-18-10 0-10 8-2-10-12-8 0 16 12 18z" fill="#ff6b4a" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="0" cy="6" rx="30" ry="21" fill="#ff6b4a" stroke="${INK}" stroke-width="4"/><path d="M-10-12v-12M10-12v-12" stroke="${INK}" stroke-width="4"/><circle cx="-10" cy="-27" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="10" cy="-27" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="-9" cy="-26" r="3" fill="${INK}"/><circle cx="11" cy="-26" r="3" fill="${INK}"/><path d="M-8 9q8 7 16 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
/* each teacher's pitch for the reading voice */
const PITCH={bolt:.75,fizz:1.35,pixel:1,gizmo:.85,numi:1.2,quill:1.1};
const CAST={
 bolt:{n:"Bolt",c:"#4cc9f0",svg:()=>`<line x1="60" y1="8" x2="60" y2="26" stroke="${INK}" stroke-width="4"/><circle cx="60" cy="9" r="7" fill="#ff6b6b" stroke="${INK}" stroke-width="3"/><rect x="12" y="44" width="12" height="22" rx="5" fill="#ff6b6b" stroke="${INK}" stroke-width="3"/><rect x="96" y="44" width="12" height="22" rx="5" fill="#ff6b6b" stroke="${INK}" stroke-width="3"/><rect x="20" y="24" width="80" height="62" rx="20" fill="#4cc9f0" stroke="${INK}" stroke-width="4"/><rect x="31" y="36" width="58" height="38" rx="13" fill="${INK}"/><g class="ey"><circle cx="47" cy="52" r="7" fill="#9ff7ff"/><circle cx="73" cy="52" r="7" fill="#9ff7ff"/></g><g class="bl" style="display:none"><path d="M40 52h14M66 52h14" stroke="#9ff7ff" stroke-width="4" stroke-linecap="round"/></g>${mouth(63,"#9ff7ff",11)}<rect x="32" y="90" width="56" height="42" rx="14" fill="#ffc93c" stroke="${INK}" stroke-width="4"/><path d="M63 96 L51 113 H60 L56 127 L70 108 H61 Z" fill="#ff6b6b" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`},
 fizz:{n:"Fizz",c:"#7b5cff",svg:()=>`<circle cx="44" cy="14" r="6" fill="#d9ccff" stroke="${INK}" stroke-width="2.5"/><circle cx="74" cy="6" r="4" fill="#d9ccff" stroke="${INK}" stroke-width="2.5"/><path d="M46 24h28v26l26 58a14 14 0 0 1-13 20H33a14 14 0 0 1-13-20l26-58z" fill="#fff"/><path d="M33 80h54l13 28a14 14 0 0 1-13 20H33a14 14 0 0 1-13-20z" fill="#7b5cff"/><path d="M46 24h28v26l26 58a14 14 0 0 1-13 20H33a14 14 0 0 1-13-20l26-58z" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="42" y="18" width="36" height="9" rx="4" fill="#ffc93c" stroke="${INK}" stroke-width="3"/>${eyes(62,48,72)}${mouth(98,"#fff")}`},
 pixel:{n:"Pixel",c:"#4cc9f0",svg:()=>`<rect x="52" y="112" width="16" height="16" fill="${INK}"/><rect x="34" y="124" width="52" height="10" rx="5" fill="${INK}"/><rect x="12" y="18" width="96" height="96" rx="18" fill="#4cc9f0" stroke="${INK}" stroke-width="4"/><rect x="24" y="30" width="72" height="62" rx="8" fill="${INK}"/><g class="ey"><rect x="38" y="46" width="12" height="12" fill="#9ff7ff"/><rect x="70" y="46" width="12" height="12" fill="#9ff7ff"/></g><g class="bl" style="display:none"><path d="M38 53h12M70 53h12" stroke="#9ff7ff" stroke-width="4"/></g><path class="mc" d="M44 72h6v6h20v-6h6v6h-6v6H50v-6h-6z" fill="#9ff7ff"/><rect class="mo" style="display:none;transform-box:fill-box;transform-origin:center" x="50" y="70" width="20" height="14" fill="#9ff7ff"/><circle cx="96" cy="103" r="4" fill="#ffc93c"/>`},
 gizmo:{n:"Gizmo",c:"#ff9f1c",svg:()=>`<g fill="#ff9f1c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M60 22l9 2 4 9 9-3 6 7-4 9 6 7 9 1v10l-9 2-2 9 7 6-5 9-9-3-7 6 1 9-10 3-5-8h-10l-5 8-10-3 1-9-7-6-9 3-5-9 7-6-2-9-9-2V67l9-1 6-7-4-9 6-7 9 3 4-9z"/></g><circle cx="60" cy="78" r="30" fill="#fff3dc" stroke="${INK}" stroke-width="4"/><path d="M26 40a34 26 0 0 1 68 0z" fill="#ffc93c" stroke="${INK}" stroke-width="4"/><rect x="20" y="38" width="80" height="9" rx="4" fill="#ffc93c" stroke="${INK}" stroke-width="3.5"/>${eyes(74)}${mouth(88)}`},
 quill:{n:"Quill",c:"#7cc142",svg:()=>{const o="M54 106C40 104 31 95 28 84L36 80 24 74C21 64 21 55 24 46L33 45 26 37C31 14 52-10 88-22 101-26 108-16 101-8 97-14 91-13 90-8 95 2 96 12 94 22L84 24 93 31C94 42 93 52 90 62L80 63 87 71C83 88 71 104 54 106z",b=(w,c)=>`stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"`,B=[[79,-2,-19,5],[72,14,-24,2],[84,2,8,8],[68,28,-24,-2],[36,96,14,-2],[76,86,-10,6]].map(([x,y,u,v])=>`M${x} ${y}q${u*.4} ${v+4} ${u} ${v}`).join("");return`<path d="M56 96C54 108 51 118 48 126" ${b(12,INK)}/><path d="M56 96C54 108 51 118 48 126" ${b(5,"#fff3dc")}/><path d="M41 118l14 4-3 10-9 9-3-12z" fill="#ffc93c" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M46 125l-3 14" ${b(2.5,INK)}/><path d="${o}" fill="#8fd14f"/><path d="M54 106C57 70 66 18 90-8 95 2 96 12 94 22L84 24 93 31C94 42 93 52 90 62L80 63 87 71C83 88 71 104 54 106z" fill="#6ab02f"/><path d="M34 112q-12-2-10-14 6 6 14 2 4 8 16 6-6 10-20 6zM72 110q12-4 8-15-4 6-12 4-4 6-14 7 6 8 18 4z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="${B}" ${b(3,"#4a8a20")}/><path d="M54 106C57 70 66 18 90-8" ${b(4,"#f3fce2")}/><path d="${o}" ${b(4,INK)}/>${eyes(50,43,73)}${mouth(71)}`}},
 numi:{n:"Numi",c:"#ff6b6b",svg:()=>`<path d="M60 14 L106 120 H14 Z" fill="#ff6b6b"/><path d="M60 14 L106 120 H80 Z" fill="#e85454"/><path d="M60 14 L106 120 H14 Z" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${eyes(78,50,70)}${mouth(96,INK,8)}<text x="60" y="58" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#fff">+</text>`}};
/* ---------- the sets ---------- */
const BG={
 board:()=>`<rect width="1280" height="720" fill="#f6d9a8"/><path d="M0 610h1280v110H0z" fill="#c98a4b"/><path d="M0 610h1280" stroke="${INK}" stroke-width="5"/>${[160,420,700,980,1200].map(x=>`<path d="M${x} 612l-30 108" stroke="#a86f36" stroke-width="4"/>`).join("")}<rect x="40" y="28" width="1200" height="600" rx="18" fill="#a0673a" stroke="${INK}" stroke-width="5"/><rect x="62" y="50" width="1156" height="556" rx="8" fill="#23604f" stroke="${INK}" stroke-width="4"/><path d="M90 560q300-40 620-10t480-30" stroke="#fff" stroke-width="30" opacity=".035" fill="none"/><rect x="900" y="596" width="150" height="16" rx="4" fill="#c98a4b" stroke="${INK}" stroke-width="3"/><rect x="920" y="588" width="40" height="9" rx="4" fill="#fff"/><rect x="972" y="588" width="30" height="9" rx="4" fill="#ffc93c"/>`,
 paper:()=>`<rect width="1280" height="720" fill="#fff7e0"/>${Array.from({length:17},(_,i)=>`<path d="M${i*80} 0v720" stroke="#f0e2b8" stroke-width="2"/>`).join("")}${Array.from({length:10},(_,i)=>`<path d="M0 ${i*80}h1280" stroke="#f0e2b8" stroke-width="2"/>`).join("")}`,
 outside:()=>`<rect width="1280" height="720" fill="#a6e3ff"/><circle cx="1206" cy="84" r="54" fill="#ffd95e"/><g fill="#fff"><ellipse cx="250" cy="110" rx="90" ry="26"/><circle cx="220" cy="92" r="34"/><circle cx="270" cy="84" r="42"/></g><path d="M0 560Q320 500 640 548T1280 530V720H0z" fill="#9bdc84"/><path d="M0 600H1280V720H0z" fill="#7fd36b"/><path d="M0 600H1280" stroke="${INK}" stroke-width="5"/>`,
 space:()=>`<rect width="1280" height="720" fill="#141b3c"/>${Array.from({length:70},(_,i)=>`<circle cx="${(i*197+40)%1280}" cy="${(i*131+i*i*7)%720}" r="${1.5+i%3}" fill="#fff" opacity="${.35+(i%5)*.12}"/>`).join("")}`,
 lab:()=>`<rect width="1280" height="720" fill="#e4ddff"/><path d="M0 40h1280" stroke="#cfc4fa" stroke-width="60"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*180} 70v510" stroke="#d6ccfb" stroke-width="4"/>`).join("")}<path d="M0 580h1280v140H0z" fill="#8a77e0"/><path d="M0 580h1280v24H0z" fill="#a897f2"/><path d="M0 580h1280" stroke="${INK}" stroke-width="5"/>`};
BG.moon=()=>BG.space()+`<g transform="translate(1090 120)"><circle r="58" fill="#3aa0e0" stroke="${INK}" stroke-width="5"/><path d="M-36-24q22-22 40-8 4 20-16 26-18 4-24-18zM4 14q24-10 40 4-8 26-30 28-14-12-10-32z" fill="#5fbb4c"/><path d="M-20 40q20 8 40-2M-44 4q10 6 20 2" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/></g><path d="M0 590Q300 556 640 584T1280 568V720H0z" fill="#b9bfd0" stroke="${INK}" stroke-width="5"/>${[[420,650,60],[700,680,40],[1010,640,74],[1190,690,34],[560,626,22]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.24}" fill="#969db3" stroke="#7d859d" stroke-width="4"/>`).join("")}`;
BG.boss=()=>`<rect width="1280" height="720" fill="#43237a"/>${Array.from({length:12},(_,i)=>`<path d="M640 330L${640+1100*Math.cos(i*Math.PI/6)} ${330+1100*Math.sin(i*Math.PI/6)}L${640+1100*Math.cos(i*Math.PI/6+.26)} ${330+1100*Math.sin(i*Math.PI/6+.26)}z" fill="#54309a"/>`).join("")}<path d="M0 622h1280v98H0z" fill="#2c1557"/><path d="M0 622h1280" stroke="${INK}" stroke-width="5"/>`;
const DARK={board:1,space:1,moon:1,boss:1};

/* ---------- drawing ---------- */
const NS="http://www.w3.org/2000/svg";
const el=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const TYPES={
 text(g,d,dark){const L=String(d.text).split("\n"),s=d.size||56,t=el("text",{"text-anchor":d.anchor||"middle","font-family":"Fredoka, Nunito, sans-serif","font-weight":d.weight||600,"font-size":s,fill:d.color||(dark?"#fff":INK)},g);L.forEach((x,i)=>{el("tspan",{x:0,y:(i-(L.length-1)/2)*s*1.15+s*.34},t).textContent=x})},
 card(g,d){const w=d.w||300,h=d.h||120;el("rect",{x:-w/2,y:-h/2,width:w,height:h,rx:22,fill:d.fill||"#fff",stroke:INK,"stroke-width":5},g);TYPES.text(g,{size:46,...d,color:d.color||INK})},
 circle(g,d){el("circle",{r:d.r||60,fill:d.fill||"#ffc93c",stroke:d.stroke||INK,"stroke-width":d.sw??5},g)},
 rect(g,d){el("rect",{x:-d.w/2,y:-d.h/2,width:d.w,height:d.h,rx:d.rx||0,fill:d.fill||"#4cc9f0",stroke:d.stroke||INK,"stroke-width":d.sw??5},g)},
 path(g,d,dark){return[el("path",{d:d.d,fill:d.fill||"none",stroke:d.stroke||(dark?"#fff":INK),"stroke-width":d.sw??6,"stroke-linecap":"round","stroke-linejoin":"round",pathLength:1},g)]},
 line(g,d,dark){return TYPES.path(g,{...d,d:`M0 0L${d.to[0]} ${d.to[1]}`},dark)},
 arrow(g,d,dark){const[x,y]=d.to,c=d.color||(dark?"#ffc93c":"#e8553f"),n=Math.hypot(x,y)||1,s=(d.sw||12)*2.4,ux=x/n,uy=y/n,bx=x-ux*s,by=y-uy*s;
   const p=el("path",{d:`M0 0L${bx} ${by}`,stroke:c,"stroke-width":d.sw||12,"stroke-linecap":"round",pathLength:1},g);el("path",{class:"head",d:`M${x} ${y}L${bx-uy*s*.7} ${by+ux*s*.7}L${bx+uy*s*.7} ${by-ux*s*.7}z`,fill:c,stroke:c,"stroke-width":4,"stroke-linejoin":"round"},g);return[p]},
 art(g,d){g.innerHTML=typeof d.svg==="function"?d.svg():d.svg},
 image(g,d){el("image",{href:d.src,x:-d.w/2,y:-d.h/2,width:d.w,height:d.h,preserveAspectRatio:"xMidYMid meet"},g)},
 bars(g,d,dark){const n=d.data.length,w=d.w||700,h=d.h||340,bw=w/n,max=d.max||Math.max(...d.data.map(r=>r[1])),c=dark?"#fff":INK,R=[];
   d.data.forEach(([lab,val,col],i)=>{const x=-w/2+bw*(i+.5),r=el("rect",{x:x-bw*.32,width:bw*.64,rx:8,fill:col||"#ffc93c",stroke:INK,"stroke-width":4},g);
     el("text",{x,y:h/2+48,"text-anchor":"middle","font-family":"Fredoka","font-weight":600,"font-size":40,fill:c},g).textContent=lab;
     const v=el("text",{x,"text-anchor":"middle","font-family":"Fredoka","font-weight":700,"font-size":44,fill:c},g);v.textContent=val+(d.unit||"");R.push([r,v,val/max*h])});
   el("path",{d:`M${-w/2} ${h/2}H${w/2}`,stroke:c,"stroke-width":5,"stroke-linecap":"round"},g);
   return t=>R.forEach(([r,v,k],i)=>{const q=ease(clamp((t-.3-i*.25)/.8)),y=k*q;r.setAttribute("height",Math.max(y,.01));r.setAttribute("y",h/2-y);v.setAttribute("y",h/2-y-14);v.setAttribute("opacity",q)})},
 pip(g){g.innerHTML=PIP},
 cast(g,d){g.innerHTML=`<g class="who" transform="translate(-60 -140)">${CAST[d.who].svg()}</g>`},
 count(g,d){g.innerHTML=`<circle r="86" fill="#ffc93c" stroke="${INK}" stroke-width="7"/><circle class="ring" r="86" fill="none" stroke="#ff6b6b" stroke-width="15" pathLength="1" transform="rotate(-90)"/><circle r="70" fill="#fff" stroke="${INK}" stroke-width="5"/><text class="n" y="34" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="100" fill="${INK}"></text><g transform="translate(0 128)"><rect x="-118" y="-32" width="236" height="64" rx="20" fill="${INK}"/><text y="16" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="#ffc93c">Your call!</text></g>`;
   const n=g.querySelector(".n"),r=g.querySelector(".ring");return t=>{const k=Math.min(3,Math.floor(t));n.textContent=d.ask?"?":k<3?3-k:"!";r.setAttribute("stroke-dasharray",`${clamp(1-t/(d.ask?3.6:3))} 2`)}},
 /* demo: your own drawing. make(g,kit) builds it once and returns fn(seconds since it appeared, lesson time, m).
    m("name") is the seconds since the beat with mark:["name"]; negative before it. */
 demo(g,d){return d.make(g,{el,INK,ease,clamp,lerp,CAST,PIP,tx:(x,y,t,size=46,fill=INK,anchor="middle",cls="")=>`<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="${size}" fill="${fill}">${esc(t)}</text>`})}};
const ANIM={text:"rise",line:"draw",arrow:"draw",path:"draw",demo:"fade",bars:"fade",image:"fade"};

const faceOf=g=>({mc:g.querySelector(".mc"),mo:g.querySelector(".mo"),ey:g.querySelector(".ey"),bl:g.querySelector(".bl")});
/* lv: how wide the mouth is, 0 (shut) to 3 */
function face(f,T,lv,k=0){const blink=((T+k)%3.7)<.13;f.mc.style.display=lv?"none":"";f.mo.style.display=lv?"":"none";if(lv)f.mo.style.transform=`scaleY(${[0,.5,.85,1.25][lv]})`;f.ey.style.display=blink?"none":"";f.bl.style.display=blink?"":"none"}
/* mouth shape from the recording at time T: silent moments are shut */
const lips=(C,T)=>C.V?+C.V.env[Math.floor(T*FPS)]||0:0,flap=T=>{const w=Math.sin(T*17)+Math.sin(T*11.3);return w>.9?3:w>.1?2:w>-.5?1:0};
/* small stage moves: hop, shake, spin */
function actOf(S,who,T){let y=0,x=0,r=0;for(const[t,a,w]of S.acts){const p=(T-t)/.8;if(w!==who||p<=0||p>=1)continue;if(a==="hop")y-=Math.abs(Math.sin(p*Math.PI*2))*46*(1-p*.5);if(a==="shake")x+=Math.sin(p*Math.PI*8)*12*(1-p);if(a==="spin")r+=360*ease(p)}return{x,y,r}}
class Stage{
  constructor(svg){this.svg=svg;svg.setAttribute("viewBox",`0 0 ${W} ${H}`);this.C=null;this.cur=null}
  load(C){this.C=C;this.cur=null;this.svg.replaceChildren()}
  build(S){const s=S.def,bg=s.bg||"board",dark=s.dark??!!DARK[bg];this.svg.innerHTML=`<g>${BG[bg]?BG[bg]():`<rect width="${W}" height="${H}" fill="${esc(bg)}"/>`}</g>`;
    const mk=c=>el("g",c?{class:c}:{},this.svg),back=mk("items");
    this.host=null;
    if(s.host&&CAST[s.host]){const k=s.hostSize||2.1,right=s.hostAt==="right",g=mk("host");this.hx=right?W-150:150;this.hy=H-18-140*k;this.hk=k;g.innerHTML=CAST[s.host].svg();
      this.host={g,...faceOf(g),right,who:s.host}}
    this.ptr=el("g",{style:"display:none"},this.svg);this.pl=el("path",{stroke:"#8a5a2b","stroke-width":9,"stroke-linecap":"round"},this.ptr);this.pe=el("circle",{r:11,fill:"#ff6b6b",stroke:INK,"stroke-width":4},this.ptr);
    this.parts=S.items.map(it=>{const g=el("g",{"data-id":it.id},back),h=el("g",{},g);const r=TYPES[it.d.type](h,it.d,dark);
      return{it,g,h,fn:typeof r==="function"?r:null,draw:Array.isArray(r)?r:null,an:it.d.in||ANIM[it.d.type]||"pop",f:it.d.type==="cast"?faceOf(h):null}});
    this.cur=S}
  /* talk: true = mouths follow the recording, false or 0 = shut, 1 to 3 = this wide */
  frame(T,talk=true){const C=this.C;if(!C||C.video)return;T=clamp(T,0,C.dur-.0001);
    const S=C.scenes.find(s=>T<s.t1)||C.scenes[C.scenes.length-1];if(this.cur!==S)this.build(S);
    const B=C.beats.find(b=>T<b.t1),lv=talk===true?lips(C,T):+talk||0,by=lv&&B&&B.say?B.by:null,m=n=>S.marks[n]==null?-1:T-S.marks[n];
    for(const p of this.parts){const v=stateOf(p.it,T);if(!v){if(p.vis!==0){p.g.style.display="none";p.vis=0}continue}
      if(p.vis!==1){p.g.style.display="";p.vis=1}
      const s=v.s,q=v.in;if(p.f){const a=actOf(S,p.it.d.who,T);s.x+=a.x;s.y+=a.y+Math.sin(T*2.2+1)*3;s.rot+=a.r;face(p.f,T,by===p.it.d.who?lv:0,1.6)}let y=s.y,k=s.scale,op=s.op*v.out;
      if(p.an==="pop")k*=pop(q),op*=clamp(q*3);else if(p.an==="rise")y+=26*(1-ease(q)),op*=q;else if(p.an==="fade")op*=q;
      if(p.draw&&p.an==="draw"){const e=ease(q);for(const e1 of p.draw){e1.setAttribute("stroke-dasharray",e<1?`${e} 2`:"none")}const hd=p.h.querySelector(".head");if(hd)hd.setAttribute("opacity",clamp((q-.7)/.3));op*=clamp(q*8)}
      k*=1+.05*v.hi*(1+Math.sin(T*7))/2;
      p.g.setAttribute("transform",`translate(${s.x.toFixed(2)} ${y.toFixed(2)}) rotate(${s.rot.toFixed(2)}) scale(${Math.max(k,.001).toFixed(4)})`);
      p.g.setAttribute("opacity",op.toFixed(3));p.g.style.filter=v.hi>.05?`drop-shadow(0 0 ${(14*v.hi).toFixed(1)}px #ffc93c)`:"";
      if(p.fn)p.fn(v.since,T,m)}
    const h=this.host;let pt=null;for(const[a,b,it]of S.points)if(T>=a&&T<b)pt=[Math.min(clamp((T-a)/.35),clamp((b-T)/.25)),it];
    if(h){const bob=Math.sin(T*2.2)*4,a=actOf(S,h.who,T),R=this.react,hp=R&&R.hop!=null?(performance.now()/1000-R.hop)/.8:1;if(hp<1)a.y-=Math.abs(Math.sin(hp*Math.PI*2))*46*(1-hp*.5);
      h.g.setAttribute("transform",`translate(${(this.hx-60*this.hk+a.x).toFixed(2)} ${(this.hy+bob+a.y).toFixed(2)}) rotate(${a.r.toFixed(1)} ${60*this.hk} ${75*this.hk}) scale(${this.hk})`);face(h,T,R&&R.lv?R.lv:by===h.who?lv:0)}
    const st=pt&&h&&stateOf(pt[1],T);
    if(st){const d=pt[1].d,e=ease(pt[0]),x0=this.hx+(h.right?-1:1)*48*this.hk,y0=this.hy+92*this.hk,tx=st.s.x+(d.px||0),ty=st.s.y+(d.py??40),x=lerp(x0,tx,e),y=lerp(y0,ty,e);
      this.ptr.style.display="";this.pl.setAttribute("d",`M${x0} ${y0}L${x} ${y}`);this.pe.setAttribute("cx",x);this.pe.setAttribute("cy",y)}else this.ptr.style.display="none"}}

/* ---------- playing ---------- */
const HOLD=9;/* seconds to answer */
class Player{
  constructor({svg,video,on}){this.stage=new Stage(svg);this.v=video;this.on=on||(()=>{});this.T=0;this.playing=false;this.rate=1;this.voice=true;this.C=null;this.tok=0;this.busy=false;this.dead=false;this.audio=null;this.picks=false;this.held=null;this.got={};this.re=null;
    const up=()=>{if(this.C&&this.C.video)this.on("time")};
    video.addEventListener("timeupdate",()=>{if(this.C&&this.C.video){this.T=video.currentTime;up()}});
    video.addEventListener("ended",()=>{if(this.C&&this.C.video){this.T=this.C.dur;this.playing=false;this.on("time");this.on("state");this.on("end")}});
    video.addEventListener("pause",()=>{if(this.C&&this.C.video&&this.playing&&!video.ended){this.playing=false;this.on("state")}});
    video.addEventListener("error",()=>{if(this.C&&this.C.video&&video.getAttribute("src")){const go=this.playing;this.playing=false;this.on("state");if(video.src.startsWith("blob:"))this.on("error");else this.whole(go,true)}});
    video.addEventListener("loadedmetadata",()=>{if(this.C&&this.C.video&&isFinite(video.duration)){this.C.dur=video.duration;if(this.T)video.currentTime=this.T;this.on("time");this.whole()}});
    this.loop=this.loop.bind(this)}
  /* some web hosts only send a video from the start, so it cannot be moved through: fetch it whole instead */
  whole(go=this.playing,force){const v=this.v,C=this.C,s=v.seekable;if(v.src.startsWith("blob:")||!force&&s.length&&s.end(s.length-1)>v.duration*.9)return;
    fetch(C.video.src).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(this.C!==C)return;go=go||this.playing;this.playing=false;const t=this.T;v.src=this.blob=URL.createObjectURL(b);v.addEventListener("loadedmetadata",()=>{if(this.C===C){this.T=t;if(go)this.play()}},{once:true})}).catch(()=>{if(force&&this.C===C)this.on("error")})}
  load(L,t=0){this.drop();if(this.blob){URL.revokeObjectURL(this.blob);this.blob=null}this.stop();this.C=compile(L);this.got={};this.ready();this.T=t<this.C.dur-3?t:0;const v=this.C.video;
    this.v.hidden=!v;this.stage.svg.style.display=v?"none":"";
    if(v){this.v.src=v.src;if(v.poster)this.v.poster=v.poster;else this.v.removeAttribute("poster");this.v.muted=!this.voice}
    else{this.v.removeAttribute("src");this.v.load();this.stage.load(this.C);this.stage.frame(this.T,false);if(this.C.V)this.track(this.C)}
    this.on("time");this.on("state")}
  /* ----- one recording for the whole lesson: it keeps the time, so there are no joins to stutter ----- */
  track(C){const a=new Audio,tr=this.tr={a,ok:false,since:performance.now(),ct:-1,at:0},src=`voice/${C.L.id}.mp3`,mine=()=>this.tr===tr;a.preload="auto";a.muted=!this.voice;
    a.oncanplay=()=>{if(!mine()||tr.ok)return;tr.ok=true;a.playbackRate=this.rate;a.currentTime=this.T;if(this.playing)this.roll()};
    a.onerror=()=>{if(!mine())return;if(tr.url&&!tr.plain){tr.plain=true;tr.ok=false;a.src=src}else this.lost()};
    /* fetched whole, so that jumping about works on any web host */
    fetch(src).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(mine())a.src=tr.url=URL.createObjectURL(b)}).catch(()=>{if(mine()){tr.plain=true;tr.url="-";a.src=src}})}
  /* ----- "Your call!": the lesson waits up to HOLD seconds for an answer, the teacher says a few words about it, and on it goes ----- */
  ready(){if(this.re||!this.picks||!School.REACT)return;const re=this.re={a:new Audio,end:0,ok:false};fetch("voice/react.mp3").then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{re.a.src=URL.createObjectURL(b);re.ok=true}).catch(()=>{this.re=null})}
  hold(b,now,dt){const h=this.held&&this.held.b===b?this.held:null,tr=this.tr;
    if(!h){this.held={b,i:null};delete this.got[b.i];if(tr)tr.a.pause();this.on("ask")}
    const H=this.held,t0=this.T;
    if(H.i==null){this.T=Math.min(b.t1,t0+dt/this.rate*(b.t1-b.t0)/HOLD);if(this.voice)for(const[at,n]of b.sfx)if(at>=t0&&at<this.T)sound(n);if(this.T>=b.t1-.01)return this.release(b)}
    else{const s=(now-H.at)/1000,c=H.c;if(this.re&&s>c.d)this.re.a.pause();this.T=Math.min(b.t1-.3,t0+dt*.2);
      this.stage.react={hop:H.at/1000,lv:this.voice&&this.re&&!this.re.a.paused?+c.env[Math.floor(this.re.a.currentTime*FPS-c.t*FPS)]||0:0};if(s>Math.max(1.3,c.d)+.55)return this.release(b)}
    this.stage.frame(this.T,0);this.on("time");return true}
  release(b){this.held=null;this.T=b.t1;this.stage.react=null;this.on("asked");if(b.t1>=this.C.dur)return false;this.roll();return false}
  choose(i){const H=this.held;if(!H||H.i!=null)return;const by=H.b.S.def.host||H.b.by,A=((School.REACT||{})[by]||{})[H.b.pick.boss?"boss":"go"]||[{t:0,d:1,say:"Let's find out!",env:""}],n=this.turn=(this.turn??(Math.random()*9|0))+1;
    H.i=i;H.c=A[n%A.length];this.got[H.b.i]=i;if(!this.playing)this.play();H.at=performance.now();
    if(this.voice){sound("pop");if(this.re&&this.re.ok){const a=this.re.a;a.currentTime=H.c.t;const p=a.play();if(p)p.catch(()=>{})}}this.on("picked")}
  roll(){const tr=this.tr;if(!tr||!tr.ok||this.held)return;tr.at=performance.now();tr.ct=-1;const a=tr.a;if(Math.abs(a.currentTime-this.T)>.06)a.currentTime=this.T;const p=a.play();if(p)p.catch(e=>{if(this.tr===tr&&this.playing&&e.name==="NotAllowedError")this.pause()})}
  drop(){const tr=this.tr;this.tr=null;if(!tr)return;tr.a.pause();tr.a.onerror=tr.a.oncanplay=null;tr.a.removeAttribute("src");if(tr.url&&tr.url!=="-")URL.revokeObjectURL(tr.url)}
  /* no recording after all: carry on with the browser's own voice */
  lost(){this.drop();if(this.playing){this.said=null;this.enter()}}
  stop(){this.playing=false;this.hush();if(this.held){this.held=null;this.on("asked")}this.stage.react=null;if(this.tr)this.tr.a.pause();try{this.v.pause()}catch(e){}}
  beat(){const B=this.C.beats;return B.find(b=>this.T<b.t1)||B[B.length-1]}
  play(){const C=this.C;if(!C||this.playing)return;if(this.T>=C.dur-.05)this.T=0;this.playing=true;
    if(C.video){this.v.currentTime=this.T;this.v.playbackRate=this.rate;this.v.muted=!this.voice;const p=this.v.play();if(p)p.catch(e=>{if(e.name!=="AbortError"){this.playing=false;this.on("state")}});this.on("state");this.loop();return}
    this.said=null;this.enter();this.last=performance.now();if(this.tr){this.tr.since=this.last;this.roll()}if(this.voice)sound();this.on("state");this.loop()}
  pause(){if(!this.playing)return;this.playing=false;if(this.C.video)this.v.pause();else{this.hush();if(this.tr)this.tr.a.pause();this.stage.react=null;this.stage.frame(this.T,false)}this.on("state")}
  toggle(){this.playing?this.pause():this.play()}
  seek(t){const C=this.C;if(this.held){this.held=null;this.on("asked")}this.stage.react=null;this.on("seek");this.T=clamp(t,0,C.dur);if(C.video){try{this.v.currentTime=this.T}catch(e){}}else{this.hush();this.said=null;if(this.tr&&this.tr.ok){this.tr.a.currentTime=this.T;if(this.playing)this.roll()}if(this.playing)this.enter();this.stage.frame(this.T,this.mouth())}this.on("time")}
  setRate(r){this.rate=r;this.v.playbackRate=r;if(this.tr){this.tr.a.playbackRate=r;return}if(this.playing&&!this.C.video){this.hush();this.said=null;this.enter()}}
  setVoice(on){this.voice=on;this.v.muted=!on;if(this.re)this.re.a.muted=!on;if(this.tr){this.tr.a.muted=!on;return}if(this.C&&!this.C.video){this.hush();if(on&&this.playing){this.said=null;this.enter()}}}
  hush(){this.tok++;this.busy=false;try{globalThis.speechSynthesis&&speechSynthesis.cancel()}catch(e){}if(this.re)this.re.a.pause();if(this.audio){this.audio.pause();this.audio=null}}
  /* mouths move only while a voice can be heard */
  mouth(){return!this.playing||!this.voice?0:this.tr?(this.tr.ok?true:0):this.busy&&this.heard?flap(this.T):0}
  /* speak the line for the beat we are in (or the rest of it, after a jump) */
  enter(){if(this.tr)return;const b=this.beat();if(this.said===b)return;this.said=b;this.hush();if(!this.voice||!b.say&&!b.audio)return;
    const k=++this.tok,f=clamp((this.T-b.t0)/(b.t1-b.t0-.6)),done=()=>{if(k===this.tok)this.busy=false};this.since=performance.now();this.heard=false;
    if(b.audio){const a=this.audio=new Audio(b.audio);a.playbackRate=this.rate;this.busy=true;this.heard=true;a.onended=done;a.onerror=()=>{if(k===this.tok){this.busy=false;this.audio=null;this.tts(b,f)}};
      a.onloadedmetadata=()=>{if(f>.02&&isFinite(a.duration))a.currentTime=f*a.duration};const p=a.play();if(p)p.catch(done);return}
    this.tts(b,f)}
  tts(b,f){if(this.dead||!globalThis.speechSynthesis||!b.say)return;const w=spoken(b.b.say).split(/\s+/),txt=w.slice(Math.floor(f*w.length)).join(" ");if(!txt)return;
    const k=this.tok,done=()=>{if(k===this.tok)this.busy=false};
    try{const u=new SpeechSynthesisUtterance(txt);u.lang="en-US";const v=pickVoice();if(v)u.voice=v;u.rate=clamp(this.rate*.98,.5,2);u.pitch=PITCH[b.by]||1.08;u.onstart=()=>{if(k===this.tok)this.heard=true};u.onend=u.onerror=done;this.utt=u;this.busy=true;speechSynthesis.speak(u)}catch(e){this.busy=false}}
  loop(){cancelAnimationFrame(this.raf);if(!this.playing)return;this.raf=requestAnimationFrame(this.loop);
    if(this.C.video){this.T=this.v.currentTime;this.on("time");return}
    this.step(performance.now())}
  step(now){const C=this.C,dt=clamp((now-this.last)/1000,0,.25)*this.rate;this.last=now;const b=this.beat(),tr=this.tr;let t=this.T+dt;
    if(tr){if(!tr.ok){if(now-tr.since>9000)this.lost();return}
      const ct=tr.a.currentTime;if(ct!==tr.ct){tr.ct=ct;tr.at=now}
      /* waiting for an answer is not a stalled recording: it used to hand the rest of the lesson to the browser's voice */if(this.held)tr.at=now;
      if(tr.a.ended||ct>=tr.a.duration-.05);else if(now-tr.at>9000){this.lost();return}
      else if(Math.abs(ct-t)>.3)t=ct;else t=Math.max(this.T,Math.min(t+(ct-t)*.12,ct+.15))}
    if(b.pick&&this.picks){if(this.hold(b,now,dt))return;t=this.T}
    /* the voice leads: wait at the end of a line until it has been said, but never for ever */
    if(this.busy){const w=(now-this.since)/1000,lim=(b.t1-b.t0)/this.rate*2+6;if(!this.heard&&w>3){this.busy=false;this.dead=true;this.hush();this.on("novoice")}else if(w>lim){this.hush()}else t=Math.min(t,b.t1-.02)}
    if(this.voice)for(const[at,n]of b.sfx)if(at>=this.T&&at<t)sound(n);
    for(const k in this.got){const q=C.beats[k].pick;if(q.tell!=null&&q.tell>=this.T&&q.tell<t){const won=this.got[k]===q.right;if(this.voice)sound(won?"ding":"pop");this.stage.react={hop:won?now/1000:null,lv:0};this.told={q,i:this.got[k],won};this.on("told")}}
    this.T=t;
    if(t>=this.C.dur){this.T=this.C.dur;this.playing=false;this.hush();this.stage.frame(this.T,false);this.on("time");this.on("state");this.on("end");return}
    this.enter();this.stage.frame(this.T,this.mouth());this.on("time")}}
/* small sounds made on the spot, so there are no files to load */
let AC;function sound(n){try{const X=globalThis.AudioContext||globalThis.webkitAudioContext;if(!X)return;AC=AC||new X;if(AC.state==="suspended"&&!loud.busy)AC.resume();if(!n)return AC;const t=AC.currentTime,
  tone=(f0,f1,d,ty="sine",v=.13,at=0)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t+at);o.frequency.exponentialRampToValueAtTime(f1,t+at+d);g.gain.setValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.001,t+at+d);o.connect(g).connect(AC.destination);o.start(t+at);o.stop(t+at+d+.02)};
  ({tick:()=>tone(880,870,.09,"triangle"),go:()=>{tone(660,660,.12,"triangle");tone(990,990,.3,"triangle",.13,.1)},thud:()=>tone(150,45,.25,"sine",.4),pop:()=>tone(420,900,.1),whoosh:()=>tone(900,160,.45,"triangle",.07),ding:()=>[784,988,1319].forEach((f,i)=>tone(f,f,.4,"triangle",.09,i*.09)),echo:()=>tone(1046,1046,1,"sine",.07),wrong:()=>{tone(220,200,.18,"sawtooth",.06);tone(165,140,.32,"sawtooth",.06,.18)}})[n]?.()}catch(e){}}
let VO;function pickVoice(){try{const a=speechSynthesis.getVoices();if(!a.length)return null;if(VO&&a.includes(VO))return VO;
  const en=a.filter(v=>/^en([-_]|$)/i.test(v.lang)),r=[/natural|neural|premium|enhanced/i,/google us english|samantha|ava|allison|jenny|aria/i];
  for(const x of r){const v=en.find(v=>x.test(v.name));if(v)return VO=v}return VO=en.find(v=>v.default)||en[0]||null}catch(e){return null}}
globalThis.School={SFX:["tick","go","thud","pop","whoosh","ding","echo","wrong"],compile,stateOf,beatLen,captionParts,CAST,BG,TYPES,Stage,Player,W,H,FPS,shown,spoken,SPELL,sound,voiceSig,LESSONS:{},VOICES,GUESS,guesses(g){Object.assign(GUESS,g)},lesson(L){School.LESSONS[L.id]=L},voice(id,V){VOICES[id]=V}};
})();
