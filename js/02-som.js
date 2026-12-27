/* 02-som.js — B01 ONLY | Sons reais Kenney (CC0) na pasta son/ + fanfarras sintetizadas. */
var SOM_B01_LIGADO=true;
try{ SOM_B01_LIGADO=localStorage.getItem('torreSom')!=='off'; }catch(e){}
var ARQUIVOS_SOM_B01={
  clique:['click_001','click_002','click_003','click_004','click_005'],
  confirmar:['confirmation_001','confirmation_002','confirmation_003','confirmation_004'],
  erro:['error_001','error_002','error_003','error_004','error_005','error_006','error_007','error_008'],
  ataque:['impactPunch_medium_000','impactPunch_medium_001','impactPunch_medium_002','impactPunch_medium_003','impactPunch_medium_004'],
  corte:['knifeSlice','knifeSlice2'],
  critico:['impactSoft_heavy_000','impactSoft_heavy_001','impactSoft_heavy_002','impactSoft_heavy_003','impactSoft_heavy_004'],
  metal:['impactMetal_medium_000','impactMetal_medium_001','impactMetal_medium_002','impactMetal_medium_003','impactMetal_medium_004'],
  dano:['impactSoft_medium_000','impactSoft_medium_001','impactSoft_medium_002','impactSoft_medium_003','impactSoft_medium_004'],
  moeda:['handleCoins','handleCoins2'],
  equipar:['beltHandle1','beltHandle2'],
  ferreiro:['metalPot1','metalPot2','metalPot3'],
  livro:['bookOpen'],
  porta:['doorOpen_1','doorOpen_2']
};
var _cacheSomB01={};
function tocarArquivoSomB01(tipo,vol,atraso){
  var lista=ARQUIVOS_SOM_B01[tipo]; if(!lista) return false;
  var nome=lista[Math.floor(Math.random()*lista.length)];
  setTimeout(function(){
    try{
      if(!_cacheSomB01[nome]){ _cacheSomB01[nome]=new Audio('son/'+nome+'.ogg'); _cacheSomB01[nome].preload='auto'; }
      var a=_cacheSomB01[nome].cloneNode(); a.volume=(vol||0.8)*(typeof MUSICA_B01!=='undefined'?MUSICA_B01.efeitos:1);
      var p=a.play(); if(p&&p.catch) p.catch(function(){ tocarSintetizadoSomB01(tipo); });
    }catch(e){ tocarSintetizadoSomB01(tipo); }
  },atraso||0);
  return true;
}
var _ctxSomB01=null;
function ctxSomB01(){
  if(!_ctxSomB01) _ctxSomB01=new (window.AudioContext||window.webkitAudioContext)();
  if(_ctxSomB01.state==='suspended') _ctxSomB01.resume();
  return _ctxSomB01;
}
function notaSomB01(freq,dur,atraso,vol){
  var ctx=ctxSomB01(), t=ctx.currentTime+(atraso||0);
  var o=ctx.createOscillator(), g=ctx.createGain(), eco=ctx.createDelay(), ecoG=ctx.createGain();
  o.type='sine'; o.frequency.setValueAtTime(freq,t);
  g.gain.setValueAtTime(0.0001,t);
  g.gain.exponentialRampToValueAtTime((vol||0.09)*(typeof MUSICA_B01!=='undefined'?MUSICA_B01.efeitos:1),t+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  eco.delayTime.value=0.16; ecoG.gain.value=0.25;
  o.connect(g); g.connect(ctx.destination); g.connect(eco); eco.connect(ecoG); ecoG.connect(ctx.destination);
  o.start(t); o.stop(t+dur+0.4);
}
function tocarSintetizadoSomB01(tipo){
  try{
    if(tipo==='cura'){ [523,659,784].forEach(function(f,i){ notaSomB01(f,0.3,i*0.1,0.08); }); }
    else if(tipo==='vitoria'){ [523,659,784,1047].forEach(function(f,i){ notaSomB01(f,0.4,i*0.11,0.08); }); }
    else if(tipo==='derrota'){ notaSomB01(330,0.4,0,0.08); notaSomB01(220,0.6,0.24,0.08); }
    else if(tipo==='levelup'){ [440,554,659,880].forEach(function(f,i){ notaSomB01(f,0.35,i*0.09,0.08); }); }
    else if(tipo==='evolucao'){ [392,523,659,784,1047].forEach(function(f,i){ notaSomB01(f,0.5,i*0.13,0.08); }); }
    else if(tipo==='batalha'){ notaSomB01(196,0.3,0,0.07); notaSomB01(294,0.35,0.12,0.07); }
    else { notaSomB01(440,0.15,0,0.06); }
  }catch(e){}
}
function tocarSom(tipo){
  if(!SOM_B01_LIGADO) return;
  if(tipo==='ataque'){ tocarArquivoSomB01('corte',0.5,0); tocarArquivoSomB01('ataque',0.9,70); }
  else if(tipo==='critico'){ tocarArquivoSomB01('corte',0.6,0); tocarArquivoSomB01('critico',1,60); tocarArquivoSomB01('metal',0.5,60); }
  else if(tipo==='drop'||tipo==='moeda'){ tocarArquivoSomB01('moeda',0.9,0); }
  else if(ARQUIVOS_SOM_B01[tipo]){ tocarArquivoSomB01(tipo,tipo==='clique'?0.5:0.85,0); }
  else tocarSintetizadoSomB01(tipo);
}
function atualizarBotaoSomB01(){
  var b=document.getElementById('btn-opcao-som');
  if(b) b.innerHTML=SOM_B01_LIGADO?'🔊 Efeitos: LIGADO':'🔇 Efeitos: DESLIGADO';
}
function alternarSom(){
  SOM_B01_LIGADO=!SOM_B01_LIGADO;
  try{ localStorage.setItem('torreSom',SOM_B01_LIGADO?'on':'off'); }catch(e){}
  atualizarBotaoSomB01();
  if(SOM_B01_LIGADO) tocarSom('confirmar');
  if(typeof mostrarNotificacao==='function') mostrarNotificacao(SOM_B01_LIGADO?'🔊 Som ligado':'🔇 Som desligado');
}

/* ===== Música de ambiente sintetizada + volumes persistentes ===== */
var MUSICA_B01={ligado:true,vol:0.5,efeitos:0.8,timer:null,passo:0};
try{
  MUSICA_B01.ligado=localStorage.getItem('torreMusica')!=='off';
  MUSICA_B01.vol=parseFloat(localStorage.getItem('torreMusicaVol')||'0.5');
  MUSICA_B01.efeitos=parseFloat(localStorage.getItem('torreEfeitosVol')||'0.8');
}catch(e){}
function tocarMusicaAmbienteB01(){
  try{
    if(MUSICA_B01.timer){ clearInterval(MUSICA_B01.timer); MUSICA_B01.timer=null; }
    if(!MUSICA_B01.ligado) return;
    var escala=[220,261.63,293.66,329.63,392]; /* Lá menor pentatônica, suave */
    MUSICA_B01.timer=setInterval(function(){
      if(!MUSICA_B01.ligado) return;
      var f=escala[MUSICA_B01.passo%escala.length]; MUSICA_B01.passo++;
      notaSomB01(f,1.8,0,0.045*MUSICA_B01.vol);
      notaSomB01(f/2,2.4,0.2,0.03*MUSICA_B01.vol);
    },2600);
  }catch(e){}
}
function alternarMusicaB01(){
  MUSICA_B01.ligado=!MUSICA_B01.ligado;
  try{ localStorage.setItem('torreMusica',MUSICA_B01.ligado?'on':'off'); }catch(e){}
  tocarMusicaAmbienteB01(); atualizarBotaoSomB01();
  if(typeof mostrarNotificacao==='function') mostrarNotificacao(MUSICA_B01.ligado?'🎵 Música ligada':'🔇 Música desligada');
}
function definirVolumeMusicaB01(v){
  MUSICA_B01.vol=Math.max(0,Math.min(1,parseFloat(v)||0));
  try{ localStorage.setItem('torreMusicaVol',MUSICA_B01.vol); }catch(e){}
}
function definirVolumeEfeitosB01(v){
  MUSICA_B01.efeitos=Math.max(0,Math.min(1,parseFloat(v)||0));
  try{ localStorage.setItem('torreEfeitosVol',MUSICA_B01.efeitos); }catch(e){}
}
function sincronizarControlesSomB01(){
  var bM=document.getElementById('btn-opcao-musica');
  if(bM) bM.textContent=MUSICA_B01.ligado?'🎵 Música: LIGADA':'🎵 Música: DESLIGADA';
  var sM=document.getElementById('slider-musica'); if(sM) sM.value=Math.round(MUSICA_B01.vol*100);
  var sE=document.getElementById('slider-efeitos'); if(sE) sE.value=Math.round(MUSICA_B01.efeitos*100);
}
