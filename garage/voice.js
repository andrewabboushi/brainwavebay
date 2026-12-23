/* Rev's recorded voice. Recordings come from xkit/garage_voice.py; each pack holds many lines in one sound file.
   A line with no recording stays silent, and Rev's mouth moves only while sound is really playing. */
const Voice=(()=>{
let idx={},on=()=>true,ctx=()=>null,mouth=()=>{};const raw={},buf={},wait={},missing=new Set();let tok=0,src=null,raf=0;
const load=n=>wait[n]=wait[n]||new Promise((ok,no)=>{const s=document.createElement("script");s.src=`voice/${n}.js`;s.onload=()=>raw[n]?ok():no();s.onerror=()=>{delete wait[n];no()};document.head.append(s)});
async function get(n,a){if(buf[n])return buf[n];await load(n);const b=atob(raw[n]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const keys=Object.keys(buf);if(keys.length>3)delete buf[keys[0]];return buf[n]=await a.decodeAudioData(u.buffer)}
function stop(){tok++;cancelAnimationFrame(raf);if(src){try{src.stop()}catch(e){}src=null}mouth(0)}
async function play(lines){stop();const L=lines.map(t=>{if(!idx[t])missing.add(t);return idx[t]}).filter(Boolean);if(!L.length||!on())return;const a=ctx();if(!a)return;const me=tok,t0=performance.now();
  try{const B=[];for(const l of L)B.push(await get(l[0],a));if(me!==tok||performance.now()-t0>5000)return;if(a.state!=="running"){await a.resume();if(me!==tok)return}
    for(let i=0;i<L.length;i++){const[,at,len,env]=L[i],s=a.createBufferSource(),g=a.createGain();s.buffer=B[i];g.gain.value=1.5;s.connect(g).connect(a.destination);const st=a.currentTime+.02;s.start(st,Math.max(0,at-.03),len+.1);src=s;const lag=a.outputLatency||a.baseLatency||0;
      cancelAnimationFrame(raf);const f=()=>{if(me!==tok)return;const p=a.currentTime-st-.03-lag;mouth(p<0?0:+(env[Math.floor(p*15)]||0));raf=requestAnimationFrame(f)};f();
      await new Promise(ok=>{s.onended=ok});if(me!==tok)return;mouth(0);if(i+1<L.length){await new Promise(ok=>setTimeout(ok,140));if(me!==tok)return}}
    cancelAnimationFrame(raf);mouth(0);src=null}catch(e){if(me===tok)mouth(0)}}
return{index:o=>{idx=o},pack:(n,b)=>{raw[n]=b},setup:o=>{on=o.on;ctx=o.ctx;mouth=o.mouth},play,stop,missing,get idx(){return idx},get talking(){return!!src}}})();
