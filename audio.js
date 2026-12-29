// Dźwięk: wyłącznie nagrania z folderu sounds/ (CC0, źródła w sounds/ZRODLA.md).
const ONE=['gala0','gala1','gala2','blacha0','blacha1','blacha2','stuk','ladowanie','skok','salto','paliwo','start','syrena','wybuch','bas','gol-trybuny','strzal','swist0','swist1','gwizdek','gwizdek3',...['krok-p','krok-s','krok-k'].flatMap(n=>[0,1,2,3].map(i=>n+i)),...['dotyk','kop','cios','hak','odbicie'].flatMap(n=>[0,1,2].map(i=>n+i))];
const SETN={'krok-p':4,'krok-s':4,'krok-k':4,dotyk:3,kop:3,cios:3,hak:3,odbicie:3,swist:2},prev={};
const LOOP={trybuny:4.2275};
const raw={};for(const n of[...ONE,...Object.keys(LOOP)])raw[n]=fetch(new URL(`./sounds/${n}.mp3`,import.meta.url)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>null);
export function sound(cfg){let A,out;const kv=()=>[0,.45,1][cfg.cr??1];const B={},L={},last={};const lv=()=>cfg.mute?0:.8;
 async function init(){if(A){A.resume();return}try{A=new(window.AudioContext||window.webkitAudioContext)()}catch{return}A.resume();out=A.createGain();out.gain.value=lv();const c=A.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=4;out.connect(c).connect(A.destination);
  await Promise.all(Object.keys(raw).map(async n=>{const b=await raw[n];if(!b)return;try{B[n]=await A.decodeAudioData(b.slice(0))}catch{return}
   if(LOOP[n]){const s=A.createBufferSource(),g=A.createGain(),f=A.createBiquadFilter();s.buffer=B[n];s.loop=true;s.loopStart=.12;s.loopEnd=.12+LOOP[n];f.type='lowpass';f.frequency.value=18000;g.gain.value=0;s.connect(f).connect(g).connect(out);s.start(0,.12+Math.random()*2);L[n]={s,g,f}}}))}
 const play=(n,v=1,r=1,gap=.04)=>{if(SETN[n]){let i;do i=Math.random()*SETN[n]|0;while(i===prev[n]);prev[n]=i;const g=last['~'+n]||-1;if(A&&A.currentTime-g<gap)return;if(A)last['~'+n]=A.currentTime;n+=i;gap=0}if(n==='gol-trybuny')v*=.42*kv();if(!A||cfg.mute||!B[n]||v<.015)return;const t=A.currentTime;if(t-(last[n]||-1)<gap)return;last[n]=t;const s=A.createBufferSource(),g=A.createGain();s.buffer=B[n];s.playbackRate.value=r*(.96+Math.random()*.08);g.gain.value=Math.min(1.2,v);s.connect(g).connect(out);s.start()};
 const any=a=>a+(Math.random()*3|0),set=(n,v,r,k=.07)=>{const l=L[n];if(!l)return;const t=A.currentTime;l.g.gain.setTargetAtTime(v,t,k);if(r)l.s.playbackRate.setTargetAtTime(r,t,.06)};
 return{init,hen(n,v){play('kura-'+n,{lot:.75,ko:.5,bum:1}[n]*v,1,.1);if(n==='bum')play('gol-trybuny',.35*kv(),1.1)},vol(){if(out)out.gain.value=lv()},
  hit(k,v){if(k<1.5)return;const a=Math.min(1,k/30);play(any('gala'),(.18+a*.85)*v,1.05-a*.3);if(k>20)play('stuk',a*.7*v,.8)},
  crash(k,v){play(any('blacha'),Math.min(1,k/26)*v*.8,.9)},land(v=1){play('ladowanie',.35*v,.95,.15)},jump(){play('skok',.5,1)},flip(){play('salto',.55,1)},pad(){play('paliwo',.32,1)},
  beep(go){play('start',.8,go?1.5:1)},goal(){play('wybuch',.6,.85);play('bas',.8,1);play('gol-trybuny',1.25,1)},horn(){play('gwizdek3',.7,1);play('syrena',.22,1);play('gol-trybuny',.8,1)},
  play,crowd(ex,live){if(A)set('trybuny',live?(.016+ex*.10)*kv():0,1,.3)}}}
