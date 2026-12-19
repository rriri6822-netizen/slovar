/* Nihao Mickey — тихая фоновая музыка для игр.
   Пентатоника (как гучжэн), генерируется в браузере через Web Audio.
   Включается после первого нажатия, притихает, когда звучит голос.
   Настройка общая для всех игр: localStorage 'nm_music' = 'on' | 'off'. */
(function(){
  if(window.NMMusic)return;
  var KEY='nm_music',on=true;
  try{on=localStorage.getItem(KEY)!=='off'}catch(e){}
  var an=null,ctx=null,master=null,duckG=null,timer=null,nextT=0,step=0,started=false,ducked=false;
  var BASE=0.16;            // общая громкость — негромко
  var BPM=68,SPB=60/BPM/2;   // восьмые
  // ре-мажорная пентатоника: D E F# A B
  var SCALE=[62,64,66,69,71,74,76,78,81,83];
  var mid=function(n){return 440*Math.pow(2,(n-69)/12)};
  // 4 фразы по 16 восьмых: индексы ступеней, -1 = пауза
  var PH=[
    [4,-1,5,-1,6,5,4,-1,3,-1,4,-1,2,-1,-1,-1],
    [3,-1,4,-1,5,-1,7,6,5,-1,4,-1,5,-1,-1,-1],
    [6,-1,5,4,3,-1,4,-1,2,-1,1,-1,2,-1,-1,-1],
    [2,-1,3,-1,4,5,4,-1,3,-1,1,-1,0,-1,-1,-1]];
  var BASS=[38,45,43,38]; // D A G D
  function init(){
    if(ctx)return true;
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    try{ctx=new AC()}catch(e){return false}
    master=ctx.createGain();master.gain.value=0;
    duckG=ctx.createGain();duckG.gain.value=1;
    var lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;
    // лёгкое «эхо»
    var dl=ctx.createDelay();dl.delayTime.value=SPB*3;var fb=ctx.createGain();fb.gain.value=0.28;
    master.connect(lp);lp.connect(duckG);duckG.connect(ctx.destination);
    an=ctx.createAnalyser();an.fftSize=512;duckG.connect(an);
    lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(duckG);
    return true;
  }
  function pluck(t,f,vel){
    var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();
    o.type='triangle';o.frequency.value=f;o2.type='sine';o2.frequency.value=f*2;
    var g2=ctx.createGain();g2.gain.value=0.25;
    o.connect(g);o2.connect(g2);g2.connect(g);g.connect(master);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vel,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+1.6);
    o.start(t);o2.start(t);o.stop(t+1.7);o2.stop(t+1.7);
  }
  function pad(t,f,dur){
    var o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f;
    o.connect(g);g.connect(master);
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(0.35,t+0.8);g.gain.linearRampToValueAtTime(0.0001,t+dur);
    o.start(t);o.stop(t+dur+0.05);
  }
  function sched(){
    while(nextT<ctx.currentTime+0.6){
      var ph=Math.floor(step/16)%PH.length,i=step%16,n=PH[ph][i];
      if(i===0)pad(nextT,mid(BASS[ph]),SPB*16);
      if(n>=0){
        var v=(i%4===0?0.9:0.6)*(0.85+Math.random()*0.3);
        // иногда мелодия уходит на октаву — чтобы не надоедала
        var k=n+((Math.floor(step/64)%2&&n<5)?5:0);
        pluck(nextT+(Math.random()*0.012),mid(SCALE[Math.min(k,SCALE.length-1)]),v);
      }
      nextT+=SPB;step++;
    }
  }
  function fade(to,sec){if(!ctx)return;var g=master.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(to,t+sec)}
  // iOS: звук из браузера глушится беззвучным режимом и стартует только по касанию.
  // Переключаем аудиосессию в «воспроизведение» и держим тихий <audio>, чтобы Web Audio не молчал.
  var keep=null;
  function unlockIOS(){
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
    if(!keep){try{keep=new Audio('data:audio/wav;base64,UklGRsQPAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YaAPAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA');keep.loop=true;keep.setAttribute('playsinline','');keep.__nm=2;var pp=op.call(keep);if(pp&&pp.catch)pp.catch(function(){})}catch(e){}}
  }
  function start(){
    if(!on)return;unlockIOS();
    if(!init())return;
    if(ctx.state!=='running'){try{var r=ctx.resume();if(r&&r.catch)r.catch(function(){})}catch(e){}}
    if(!timer){nextT=ctx.currentTime+0.1;timer=setInterval(sched,200);sched()}
    fade(BASE,2.5);started=true;
  }
  function stop(){if(keep)keep.pause();if(!ctx)return;fade(0,0.8);setTimeout(function(){if(!on&&timer){clearInterval(timer);timer=null}},900)}
  function duck(d){if(!ctx||d===ducked)return;ducked=d;var g=duckG.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(d?0.3:1,t+(d?0.15:0.8))}
  function set(v){on=!!v;try{localStorage.setItem(KEY,on?'on':'off')}catch(e){}if(on)start();else stop();sync()}
  // первый жест пользователя — старт
  // каждое касание проверяет, что звук идёт (iOS засчитывает именно touchend/click)
  var kick=function(){if(!on)return;if(!started||!ctx||ctx.state!=='running')start()};
  ['pointerdown','pointerup','touchend','click','keydown'].forEach(function(e){addEventListener(e,kick,{passive:true,capture:true})});
  // пауза в фоне
  document.addEventListener('visibilitychange',function(){if(!ctx)return;if(document.hidden){ctx.suspend();if(keep)keep.pause()}else if(on){ctx.resume();if(keep){var pp=op.call(keep);if(pp&&pp.catch)pp.catch(function(){})}}});
  // притихать, когда звучит голос (записи или синтез речи)
  var playing=0,P=HTMLMediaElement.prototype,op=P.play;
  P.play=function(){var a=this;if(a.__nm===2)return op.apply(this,arguments);if(!a.__nm){a.__nm=1;var dn=function(){playing=Math.max(0,playing-1)};a.addEventListener('ended',dn);a.addEventListener('pause',dn);a.addEventListener('error',dn)}playing++;return op.apply(this,arguments)};
  setInterval(function(){var s=!!(window.speechSynthesis&&speechSynthesis.speaking)||playing>0||!!document.querySelector('.ch.talk');duck(s)},150);
  // переключатель в панели «Звук»
  var sw=null;
  function sync(){if(sw)sw.setAttribute('aria-checked',on)}
  function addSwitch(){
    var p=document.getElementById('setPanel');if(!p||sw)return;
    var row=document.createElement('div');row.className='row';row.textContent='Музыка ';
    sw=document.createElement('button');sw.className='sw';sw.setAttribute('role','switch');sw.setAttribute('aria-label','Фоновая музыка');
    sw.onclick=function(e){e.stopPropagation();set(!on)};row.appendChild(sw);
    var fx=document.getElementById('fxSw');var ref=fx&&fx.closest('.row');
    if(ref&&ref.parentNode)ref.parentNode.insertBefore(row,ref.nextSibling);else p.appendChild(row);
    sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addSwitch);else addSwitch();
  window.NMMusic={set:set,get:function(){return on},start:start,duck:duck,state:function(){return ctx?ctx.state:'none'},level:function(){if(!an)return 0;var d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);var m=0;for(var i=0;i<d.length;i++)m=Math.max(m,Math.abs(d[i]));return m}};
})();
