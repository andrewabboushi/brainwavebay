/* ============ SOUND ON A SILENCED IPHONE ============
   An iPhone treats game sound as background noise, and the silent switch mutes it. Video and music are not muted.
   There are two ways to be counted as music, and loud(true) uses the first that takes:
   1. navigator.audioSession.type='playback' (iOS 17 and later). Inside a frame that may not use the microphone, as on
      claude.ai, WebKit ignores this without an error, and the type still reads 'auto'. So read it back.
   2. A silent <audio> element, looping for as long as the game has sound. It must be started by a tap.
   Game sound that is already running when the silent track starts stays muted until it is stopped and started again
   (turning the sound off and on by hand does that). So once the track is really playing, loud() does it itself.
   Call loud(true,audioContext) from every tap while sound is on, after creating and resuming the context in that tap,
   and loud(false) when sound is turned off or the page is hidden, so that the lock screen shows no player and the
   listener's own music can come back. While loud.busy is true, leave the context alone: loud() will resume it. */
const loud=(()=>{
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
  let el,url,turn=0;const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const session=t=>{const a=navigator.audioSession;if(!a)return false;try{a.type=t;return a.type===t}catch(e){return false}};
  /* one second of nothing, as a WAV file */
  const silence=()=>{const n=44100,b=new ArrayBuffer(44+n*2),v=new DataView(b),s=(o,x)=>[...x].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
    s(0,'RIFF');v.setUint32(4,36+n*2,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,n,true);v.setUint32(28,n*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,n*2,true);
    return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
  /* stop both, then start both together: the phone now counts the game as music */
  const restart=async ac=>{const my=++turn;f.busy=true;
    /* one that is stopped before it has properly started can stay stopped */
    try{await Promise.race([ac.resume(),wait(400)])}catch(e){}
    if(my!==turn)return;
    try{await Promise.race([ac.suspend(),wait(300)])}catch(e){}
    if(my!==turn)return;el.pause();await wait(200);if(my!==turn)return;
    try{await Promise.race([el.play(),wait(500)])}catch(e){}
    if(my!==turn)return;f.busy=false;ac.resume().catch(()=>{})};
  const f=(on,ac)=>{
    if(!on){turn++;f.busy=false;session('auto');if(el){el.pause();el.removeAttribute('src');el.load()}return}
    if(session('playback')||!ios||!ac||f.busy)return;
    /* keep the one element: once a tap has started it, it may be started again without one */
    if(!el){el=document.createElement('audio');el.loop=true;el.preload='auto';el.disableRemotePlayback=true;el.setAttribute('playsinline','')}
    if(!el.hasAttribute('src'))el.src=url||(url=silence());
    if(el.paused){const my=turn;el.play().then(()=>{if(my===turn&&!f.busy)restart(ac)}).catch(()=>{})}
  };
  f.busy=false;return f})();

/* ============ THE SAME FOR EVERY PAGE OF THE BAY ============
   LoudPage(context, on, back): context() gives the page's AudioContext (made on the first call), on() says whether its sound is on.
   Sound starts when the page has loaded. Where the browser holds it back, it starts on the first tap anywhere, or the first key.
   It rests while the sound is off or the page is hidden. back() is called when sound comes back after such a gap on a page in view.
   A page that resumes its own context must leave it alone while loud.busy is true. Nothing here reads or writes a save. */
const LoudPage=(()=>{
  let now=null;const TAPS=["pointerup","touchend","click","keydown"];
  const page=(context,on,back)=>{
    if(now)now.stop();
    let ac=null,ran=false,cut=false,up=false;
    const rest=()=>{if(up){up=false;loud(false)}};
    const state=()=>{if(ac.state==="running"){if(cut&&back)back();ran=true;cut=false}else if(ran&&!document.hidden)cut=true};
    const wake=()=>{
      if(document.hidden||!on()){rest();return}
      let c=null;try{c=context()}catch(e){}
      if(!c||c.state==="closed")return;
      if(c!==ac){ac=c;ran=c.state==="running";c.addEventListener("statechange",state)}
      if(!loud.busy&&c.state!=="running")c.resume().catch(()=>{});
      up=true;loud(true,c)};
    const seen=()=>{if(!document.hidden){wake();return}rest();if(ac&&ac.state==="running")ac.suspend().catch(()=>{})};
    /* on the way down and again on the way up, so that a tap on the sound button counts with its new setting */
    for(const t of TAPS)for(const c of[true,false])addEventListener(t,wake,c);
    document.addEventListener("visibilitychange",seen);addEventListener("pagehide",rest);addEventListener("pageshow",wake);
    if(document.readyState==="complete")wake();else addEventListener("load",wake,{once:true});
    const me={stop(){if(now!==me)return;now=null;rest();removeEventListener("load",wake);removeEventListener("pagehide",rest);removeEventListener("pageshow",wake);
      document.removeEventListener("visibilitychange",seen);for(const t of TAPS)for(const c of[true,false])removeEventListener(t,wake,c)}};
    return now=me};
  /* waits until a context really runs, without getting in loud()'s way */
  page.ready=async c=>{while(loud.busy)await new Promise(r=>setTimeout(r,50));if(c.state!=="running")await c.resume()};
  return page})();
