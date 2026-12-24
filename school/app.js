/* Schoolhouse pages: the classroom, Browse all, the player's buttons, and what has been watched. */
{
const $=id=>document.getElementById(id),{SUBJECTS,CLASSES,CAST,Player}=School;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="schoolhouse1",RATES=[.75,1,1.25,1.5],KIND={lecture:"Lecture",demo:"Demo",video:"Video"};
const ALL=CLASSES.flatMap(c=>c.lessons.map(l=>({...l,cls:c}))),byId=id=>ALL.find(l=>l.id===id),sub=id=>SUBJECTS.find(s=>s.id===id);
const mmss=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};

/* save: {seen:{lesson:{t:seconds,d:1 when watched}},mute,cc,rate,last,trail:subject being followed,bye:1 once the send-off has played}. Anything odd in storage is ignored. */
function load(){let o=null;try{o=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}if(!o||typeof o!=="object"||Array.isArray(o))o={};
  const S={seen:{},mute:o.mute===true,cc:o.cc!==false,rate:RATES.includes(o.rate)?o.rate:1,last:byId(o.last)?o.last:null,trail:typeof o.trail==="string"&&Trail.ORDER.includes(o.trail)?o.trail:null,bye:o.bye?1:0};
  if(o.seen&&typeof o.seen==="object")for(const l of ALL){const v=o.seen[l.id];if(v&&typeof v==="object")S.seen[l.id]={t:Number.isFinite(v.t)&&v.t>0?v.t:0,d:v.d?1:0}}
  return S}
let S=load();/* a second window: take over what it has watched */addEventListener("storage",e=>{if(e.key!==KEY)return;S.seen=load().seen;if(!$("shelf").hidden)shelf()});const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- the classroom: what the chalkboard offers ---------- */
const TR=Trail.make(ALL),tn=s=>s.id==="crew"?"the whole crew":CAST[s.who].n,many=(n,w)=>n+" "+w+(n===1?"":"s");
let via=false,from="class",face=null; /* via: this lesson was the one the board offered. from: the page to go back to */
const go2=id=>{via=true;auto=true;from="class";go(id)};
function follow(s){S.trail=s;S.last=null;save();if(!TR.left(S,s).length){S.trail=null;save();face=s;location.hash="all";return}room()}
function board(){
  const h=TR.half(S),p=h||TR.plan(S),l=p.id&&byId(p.id),v=l&&S.seen[l.id]||{},on=v.t>5&&!v.d,who=l&&sub(l.subject);
  const dots=(a,b)=>Array.from({length:b-a},(_,i)=>i+a);
  if(p.k==="day"&&!p.n&&!on)return{p,h:`<div class="one"><h2>First day of school</h2><p>Meet your six teachers in ${["","one","two","three","four","five","six","seven"][p.of]} short lessons. ${Math.round(TR.day.reduce((a,id)=>a+byId(id).secs,0)/60)} minutes in all.</p><div class="dots">${TR.day.map((id,i)=>`<i class="${i?"":"n"}" style="--c:${Room.COL[byId(id).subject]}"></i>`).join("")}</div><button class="chalk" type="button" data-go="${l.id}">Start</button></div>`};
  if(p.k==="ask")return{p,h:`<div class="ask"><h2>${p.cards.length>1?"Which one is bugging you?":"One trail to go"}</h2><div class="g n${p.cards.length}">${p.cards.map(c=>`<button type="button" data-sub="${c.sub}" style="--c:${Room.COL[c.sub]}"><img alt="${tn(sub(c.sub))}:" src="${Room.face(sub(c.sub).who)}"><span>${esc(c.q)}</span></button>`).join("")}</div></div>`};
  if(p.k==="end")return{p,h:`<div class="one"><h2>You've watched them all!</h2><p>All ${ALL.length} lessons, and six very proud teachers. Come back and watch any of them again.</p><button class="chalk" type="button" data-all="1">Browse all</button></div>`};
  const top=p.k==="half"?"Carry on watching":p.k==="day"?`First day, lesson ${p.n+1} of ${p.of}`:p.k==="crew"?"You finished a trail! Now a crew lesson":`${tn(who)}'s trail, lesson ${p.n+1} of ${p.of}`;
  const need=TR.lean(S,l.id),row=p.k==="day"?`<div class="map"><div><div class="dots">${TR.day.map((id,i)=>`<i class="${TR.done(S,id)?"d":id===l.id?"n":""}" style="--c:${Room.COL[byId(id).subject]}"></i>`).join("")}</div></div></div>`
    :p.k==="trail"?`<div class="map three${p.of>12?" many":""}" role="img" aria-label="${many(TR.count(S,p.sub),"lesson")} of ${p.of} watched">${["Shallows","Open Water","The Deep"].map(n=>`<div><div class="dots">${TR.trail(p.sub).filter(x=>x.level===n).map(x=>`<i class="${TR.done(S,x.id)?"d":x.id===l.id?"n":""}" style="--c:${Room.COL[p.sub]}"></i>`).join("")}</div><span>${n==="Shallows"?"The Shallows":n}</span></div>`).join("")}</div>`:"";
  const side=p.k==="half"?`<button class="quiet" type="button" data-drop="1">Not now</button>`:p.k==="trail"&&TR.dayLeft(S).length?`<button class="quiet" type="button" data-day="1">Back to your first day</button>`:need?`<button class="quiet" type="button" data-see="${need}">It helps to see “${esc(byId(need).n)}” first</button>`:p.k==="trail"&&TR.subs.filter(s=>TR.left(S,s).length).length>1?`<button class="quiet" type="button" data-ask="1">Pick another question</button>`:"";
  return{p,on:p.k==="trail"?who.who:p.k==="day"&&who.id!=="crew"?who.who:null,h:`<div class="tr"><div class="t"><img class="cv" alt="" src="covers/${l.id}.jpg"><div><small>${top}</small><h2>${esc(l.n)}</h2><p>${esc(l.q||"")}</p><div class="acts"><button class="chalk" type="button" data-go="${l.id}">${on?"Keep watching":"Play"}</button>${side}</div></div></div>${row}</div>`}}
function room(){
  const b=board(),any=ALL.some(l=>(S.seen[l.id]||{}).d);
  Room.show({html:b.h,on:b.on,end:b.p.k==="end",lit:(()=>{try{return Path.look().grad}catch(e){return false}})(),
    names:SUBJECTS.filter(s=>s.id!=="crew").map(s=>({who:s.who,sub:s.id,n:CAST[s.who].n,c:any?`${TR.count(S,s.id)} of ${TR.trail(s.id).length}`:""})),
    frames:Trail.CREW.filter(c=>byId(c.id)).map(c=>({id:c.id,n:byId(c.id).n,when:c.when,done:TR.done(S,c.id),due:b.p.id===c.id}))});
  if(b.p.k==="end"&&!S.bye){S.bye=1;save();Room.cheer()}}
$("class").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.go)go2(d.go);else if(d.sub){Room.hop(sub(d.sub).who);follow(d.sub)}else if(d.all)location.hash="all";
  else if(d.drop){S.last=null;save();room()}else if(d.day){S.trail=null;S.last=null;save();room()}else if(d.see){via=false;auto=true;from="class";go(d.see)}
  else if(d.ask){S.trail=null;S.last=null;save();room()}
  else if(d.crew){via=TR.plan(S).id===d.crew;auto=true;from="class";go(d.crew)}
  if(d.go||d.see||d.crew)return;const f=$("class").querySelector(".chalk,.g button");if(f&&!d.all)f.focus({preventScroll:true})});

/* ---------- Browse all: one teacher at a time ---------- */
const card=(l,i)=>{const s=sub(l.subject),v=S.seen[l.id]||{};return`<button class="les" type="button" data-l="${l.id}"><span class="pic" style="background:${s.c}"><img src="covers/${l.id}.jpg" alt="" loading="lazy">${v.t&&!v.d?`<i class="prog" style="width:${Math.min(100,v.t/l.secs*100)}%"></i>`:""}${v.d?'<span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11"/></svg></span>':""}<span class="len">${mmss(l.secs)}</span></span><b>${esc(l.n)}</b>${v.d?'<small>Watched</small>':""}</button>`};
function shelf(){
  const L=[...Trail.ORDER,"crew"].filter(id=>ALL.some(l=>l.subject===id)).map(sub);if(!L.some(s=>s.id===face))face=S.trail||(byId(S.last)||{}).subject||L[0].id;const s=sub(face),T=ALL.filter(l=>l.subject===face);
  $("faces").innerHTML=L.map(s=>`<button type="button" data-f="${s.id}" aria-pressed="${s.id===face}" style="--c:${Room.COL[s.id]}">${s.id==="crew"?`<img alt="" src="${Room.face("bolt")}"><img alt="" src="${Room.face("numi")}">`:`<img alt="" src="${Room.face(s.who)}">`}<span>${s.id==="crew"?"Crew":CAST[s.who].n}<small>${s.id==="crew"?"Together":s.n}</small></span></button>`).join("");
  $("faces").querySelectorAll("button").forEach(b=>b.onclick=()=>{face=b.dataset.f;shelf();$("faces").querySelector(`[data-f=${face}]`).focus({preventScroll:true})});
  const n=TR.count(S,face),head=`<div class="whose"><div><h2>${s.id==="crew"?"The whole crew":CAST[s.who].n}</h2><p>${esc(s.d)}</p></div>${s.id!=="crew"&&n<T.length?`<button class="btn go" id="fw" type="button">${n>0?"Carry on this trail":"Follow this trail"}</button>`:""}</div>`;
  const lv=[...new Set(T.map(l=>l.level))];
  $("classes").innerHTML=head+(s.id==="crew"?[T]:lv.map(v=>T.filter(l=>l.level===v))).map(G=>`<section class="class">${s.id==="crew"||!G[0].level?"":`<h3>${G[0].level==="Shallows"?"The Shallows":G[0].level}</h3>`}<div class="grid">${G.map(card).join("")}</div></section>`).join("");
  $("classes").querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{via=TR.plan(S).id===b.dataset.l;from="all";go(b.dataset.l)});if($("fw"))$("fw").onclick=()=>{S.trail=face;S.last=null;save();location.hash=""};
  $("classes").querySelectorAll("img").forEach(i=>i.onerror=()=>i.remove())}

/* ---------- player ---------- */
const P=new Player({svg:$("stage"),video:$("vid"),on:ev});P.picks=true;let cur=null,L=null,lastSave=0,capT=null,chI=-1;
const ICON={play:'<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg>',on:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>',off:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/></svg>'};
function ev(k){if(!P.C||!cur)return;
  if(k==="time"){const C=P.C,p=P.T/C.dur;$("fill").style.width=p*100+"%";if(!drag)$("bar").value=p*1000;const tx=mmss(P.T)+" / "+mmss(C.dur);if($("time").textContent!==tx){$("time").textContent=tx;$("bar").setAttribute("aria-valuetext",mmss(P.T)+" of "+mmss(C.dur))}
    const c=C.caps.find(c=>P.T>=c.t0&&P.T<c.t1),t=c?c.text:"";if(t!==capT){capT=t;$("cap").firstChild.textContent=t}
    let i=-1;C.chapters.forEach((c,k)=>{if(P.T>=c.t-.05)i=k});if(i!==chI){chI=i;$("chaps").querySelectorAll("button").forEach((b,k)=>b.setAttribute("aria-current",k===i))}
    if(P.playing){$("endCard").hidden=true;const v=S.seen[cur.id]||(S.seen[cur.id]={t:0,d:0});v.t=P.T;if(P.T>C.dur*.92)v.d=1;if(Math.abs(P.T-lastSave)>3){lastSave=P.T;save()}}}
  if(k==="state"){$("play").innerHTML=P.playing?ICON.pause:ICON.play;$("play").setAttribute("aria-label",P.playing?"Pause":"Play");$("bigPlay").hidden=P.playing||!$("endCard").hidden;if(!P.playing)save()}
  if(k==="end"){const v=S.seen[cur.id]||(S.seen[cur.id]={});v.d=1;v.t=0;save();endCard()}
  if(k==="ask")askIt();if(k==="asked")asked();if(k==="picked")picked();if(k==="told")told();if(k==="seek")hush();
  if(k==="novoice")$("note").textContent="The voice could not be played here, so follow the captions.";
  if(k==="error")$("note").textContent="This video could not be loaded. Check your connection and try again."}
/* ---------- "Your call!": big answers in place of the captions, and a word from the teacher ---------- */
let tellT=0;
const hush=()=>{clearTimeout(tellT);$("tell").hidden=true},speak=(t,how,ms)=>{clearTimeout(tellT);const e=$("tell"),r=P.stage.host&&P.stage.host.right;e.textContent=t;e.className=how+(r?" r":"");e.hidden=false;if(ms)tellT=setTimeout(hush,ms)};
function askIt(){const q=P.held.b.pick;hush();$("pickQ").textContent=q.q;$("pickA").innerHTML=q.o.map(o=>`<button type="button">${esc(o)}</button>`).join("");$("pickA").style.setProperty("--n",q.o.length);$("pickA").querySelectorAll("button").forEach((b,i)=>b.onclick=()=>P.choose(i));$("cap").hidden=true;$("pick").hidden=false;/* a phone on its side: bring the answers into view */if($("pick").getBoundingClientRect().bottom>innerHeight)$("pick").scrollIntoView({block:"end"})}
function picked(){const H=P.held;$("pickA").querySelectorAll("button").forEach((b,i)=>{b.classList.add(i===H.i?"on":"off");b.setAttribute("aria-pressed",i===H.i)});speak(H.c.say,"")}
function asked(){if($("pick").contains(document.activeElement))$("play").focus({preventScroll:true});$("pick").hidden=true;$("cap").hidden=!S.cc;hush()}
const YES=["You called it!","Spot on!","You got it!"],NO=["Surprise!","Sneaky, isn't it?","Not this time!"],turn=a=>a[Math.random()*a.length|0];
function told(){const{q,won}=P.told;speak(won?turn(YES):`${turn(NO)}\n✓ ${q.o[q.right]}`,won?"yes":"no",4200)}
function endCard(){/* the board's next lesson if this was the board's choice, otherwise the next one in the same subject; TR.after decides */
  const A=TR.after(S,cur.id,via),n=A.id&&byId(A.id),was=sub(cur.subject),fin=was.id!=="crew"&&!TR.left(S,was.id).length;
  $("endT").textContent=n?(A.k==="crew"?"Next, a crew lesson: ":"Next: ")+n.n:A.k==="end"?"You have watched them all!":fin?`That's all of ${tn(was)}'s trail!`:A.k==="ask"&&cur.id===TR.day.at(-1)?"Your first day is done!":"Well done!";
  const bb=P.C.beats.filter(b=>b.pick&&b.pick.boss&&P.got[b.i]!=null).pop(),G=$("endG");G.hidden=!bb;if(bb){const q=bb.pick,i=P.got[bb.i];G.innerHTML=q.right==null?`You said: ${esc(q.o[i])}. There's more than one good answer.`:`You said: ${esc(q.o[i])}. <button type="button">See the answer</button>`;if(q.right!=null)G.querySelector("button").onclick=()=>{G.textContent=i===q.right?`${q.o[i]}. You called it!`:`It's this one: ${q.o[q.right]}.`;const d=$("boss").querySelector("details");if(d)d.open=true;$("eN").focus({preventScroll:true})}}
  const pip=P.C.pip;$("endPip").hidden=pip==null;if(pip!=null){$("endPip").querySelector("span").textContent="Did you spot Pip the crab? "+(L.pip||"")+" ";$("ePip").onclick=()=>jump(pip)}
  $("endB").innerHTML=`<button class="btn go" type="button" id="eN">${n?"Next lesson":A.k==="ask"?"Pick a question":"Back to class"}</button><button class="btn" type="button" id="eA">Watch again</button>`;
  $("eN").onclick=()=>{if(!n){from="class";home();return}auto=true;if(A.k==="on")via=TR.plan(S).id===n.id;go(n.id)};$("eA").onclick=()=>{$("endCard").hidden=true;P.seek(0);P.play()};$("endCard").hidden=false;$("bigPlay").hidden=true}
let drag=false,auto=false;
const opts=()=>{$("voice").innerHTML=S.mute?ICON.off:ICON.on;$("voice").setAttribute("aria-pressed",!S.mute);$("voice").setAttribute("aria-label",S.mute?"Voice is off":"Voice is on");$("cc").setAttribute("aria-pressed",S.cc);$("cap").hidden=!S.cc||!!P.held;$("rate").textContent=S.rate+"×";$("rate").setAttribute("aria-label",`Speed ${S.rate} times`)};
$("play").onclick=$("bigPlay").onclick=()=>P.toggle();$("stage").onclick=$("vid").onclick=()=>P.toggle();
const jump=t=>{if(!P.C)return;$("endCard").hidden=true;P.seek(t);$("bigPlay").hidden=P.playing};
$("rew").onclick=()=>jump(P.T-10);$("fwd").onclick=()=>P.C&&jump(Math.min(P.T+10,P.C.dur-.1));
$("bar").oninput=()=>{if(!P.C)return;drag=true;jump(Math.min($("bar").value/1000*P.C.dur,P.C.dur-.1))};$("bar").onchange=()=>drag=false;
$("voice").onclick=()=>{S.mute=!S.mute;P.setVoice(!S.mute);opts();save()};
$("cc").onclick=()=>{S.cc=!S.cc;opts();save()};
$("rate").onclick=()=>{S.rate=RATES[(RATES.indexOf(S.rate)+1)%RATES.length];P.setRate(S.rate);opts();save()};
const pl=$("player"),fill=on=>{pl.classList.toggle("fill",on);document.body.style.overflow=on?"hidden":""};
$("full").onclick=()=>{if(document.fullscreenElement){document.exitFullscreen();return}if(pl.classList.contains("fill")){fill(false);return}
  if(pl.requestFullscreen&&document.fullscreenEnabled)pl.requestFullscreen().catch(()=>fill(true));else fill(true)};
addEventListener("keydown",e=>{if($("room").hidden||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),t=e.target,btn=t.closest&&t.closest("button,summary");
  if(k===" "&&btn)return;if(t.id==="bar"&&k.startsWith("arrow")){e.preventDefault()}
  if(k===" "||k==="k"){e.preventDefault();P.toggle()}else if(k==="arrowleft")$("rew").click();else if(k==="arrowright")$("fwd").click();else if(k==="c")$("cc").click();else if(k==="m")$("voice").click();else if(k==="f")$("full").click();else if(/^[123]$/.test(k)&&P.held&&k<=P.held.b.pick.o.length)P.choose(k-1);else if(k==="escape")fill(false)});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&P.C&&!P.C.video)P.pause()});
addEventListener("pagehide",()=>{P.stop();save()});

/* ---------- opening a lesson ---------- */
const wait={};
const fetchLesson=id=>School.LESSONS[id]?Promise.resolve(School.LESSONS[id]):wait[id]||(wait[id]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=`lessons/${id}.js`;s.onload=()=>{if(!School.LESSONS[id])return no(Error("empty"));const L=School.LESSONS[id];if(L.video)return ok(L);const v=document.createElement("script");v.src=`voice/${id}.js`;v.onload=v.onerror=()=>ok(L);document.head.append(v)};s.onerror=()=>{delete wait[id];s.remove();no(Error("missing"))};document.head.append(s)}));
const playPlace=n=>{const h=n.place+(n.level?"-level-"+n.level:"");if(parent!==window){try{parent.location.hash=h;return}catch(e){}}location.href="../index.html#"+h};
async function open(l){const play=auto;auto=false;P.stop();P.C=null;cur=l;L=null;capT=null;chI=-1;$("shelf").hidden=$("class").hidden=true;$("room").hidden=false;bar();$("endCard").hidden=true;$("note").textContent="";scrollTo(0,0);
  $("lT").textContent=l.n;document.title=l.n+" · Schoolhouse";$("kind").textContent=`${KIND[l.kind]} with ${tn(sub(l.subject))}${l.level?", "+(l.level==="Shallows"?"The Shallows":l.level):""}`;
  let d;try{d=await fetchLesson(l.id)}catch(e){if(cur===l){$("note").textContent="This lesson could not be loaded. Check your connection, then open it again.";$("bigPlay").hidden=true}return}
  if(cur!==l)return;L=d;try{await document.fonts.ready}catch(e){}if(cur!==l)return;
  S.last=l.id;P.rate=S.rate;P.voice=!S.mute;opts();const v=S.seen[l.id];lastSave=0;P.load(d,v&&v.t||0);save();
  const C=P.C;$("ticks").innerHTML=C.chapters.slice(1).map(c=>`<b style="left:${c.t/C.dur*100}%"></b>`).join("");
  $("chaps").innerHTML=C.chapters.map(c=>`<li><button type="button"><span>${esc(c.title)}</span><span>${mmss(c.t)}</span></button></li>`).join("");$("chaps").querySelectorAll("button").forEach((b,i)=>b.onclick=()=>{jump(C.chapters[i].t+.01);P.play()});chI=-2;ev("time");
  $("goals").innerHTML=d.goals?`<summary>What you will find out</summary><ul>${d.goals.map(g=>`<li>${esc(g)}</li>`).join("")}</ul>`:"";
  $("words").innerHTML=d.words?`<summary>Words to know</summary><dl>${d.words.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>`:"";
  $("goals").hidden=!d.goals;$("words").hidden=!d.words;[...document.querySelectorAll(".folds details")].forEach(x=>x.open=false);$("boss").innerHTML=d.boss?`<h3>Boss question</h3><p>${esc(d.boss[0])}</p><details><summary>Show the answer</summary><p>${esc(d.boss[1])}</p></details>`:"";
  const pc=d.next&&(d.next.place==="launch-pad"?{place:"the Launch Pad"}:SUBJECTS.find(s=>s.play===d.next.place)),fog=pc&&pc.place!=="Brainwave Bay"&&!Path.open(d.next.place);$("next").innerHTML=pc?fog?`<h3>Play it later</h3><p>${esc(d.next.text)}</p><p>${pc.place[0].toUpperCase()+pc.place.slice(1)} is still in the fog. ${Path.why(d.next.place)}</p><button class="btn go" type="button">See it on the map</button>`:`<h3>Now play it</h3><p>${esc(d.next.text)}</p><button class="btn go" type="button">Go to ${pc.place}</button>`:"";if(pc)$("next").querySelector("button").onclick=()=>{P.stop();save();playPlace(d.next)};
  $("script").innerHTML=C.video?C.caps.map(c=>`<p>${esc(c.text)}</p>`).join(""):C.scenes.map(s=>`${s.def.title?`<h4>${esc(s.def.title)}</h4>`:""}${s.def.beats.some(b=>b.by)?s.def.beats.filter(b=>b.say).map(b=>`<p><b>${CAST[b.by||s.def.host||d.who].n}:</b> ${esc(School.shown(b.say))}</p>`).join(""):`<p>${s.def.beats.map(b=>esc(School.shown(b.say))).join(" ")}</p>`}`).join("");
  if(play)P.play()}
function go(id){if(location.hash!=="#"+id)location.hash=id;else route()}
const inBay=parent!==window,tell=w=>{try{parent.postMessage({bay:w,from:"schoolhouse"},"*")}catch(e){}};if(inBay)tell("here");
/* the bar: one way back, where you are, and Browse all */
function bar(){const at=cur?"room":$("shelf").hidden?"class":"all";document.body.dataset.at=at;$("home").textContent=at==="class"?(innerWidth<620?"‹ The Bay":"‹ Back to the Bay"):at==="room"&&from==="all"?"‹ All lessons":"‹ Classroom";$("where").textContent=at==="all"?"All lessons":"Schoolhouse";$("all").hidden=at==="all"}
function route(){const k=location.hash.slice(1),l=byId(k);if(l){open(l);return}
  if(cur){P.stop();save()}cur=null;via=false;fill(false);if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});$("room").hidden=true;document.title="Schoolhouse";
  const all=k==="all";$("shelf").hidden=!all;$("class").hidden=all;bar();scrollTo(0,0);if(all)shelf();else room()}
const home=()=>{if(location.hash)location.hash="";else route()};
$("home").onclick=()=>{const at=document.body.dataset.at;if(at==="class"){if(inBay)tell("home");else location.href="../index.html"}else if(at==="room"&&from==="all"){face=cur.subject;location.hash="all"}else home()};
$("all").onclick=()=>{face=cur?cur.subject:null;location.hash="all"};
addEventListener("hashchange",route);opts();route();
addEventListener("resize",()=>{if(!cur)bar()});
window.__SH={P,TR,room,get S(){return S},get cur(){return cur}};
}
