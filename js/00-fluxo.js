/* 00-fluxo.js — B01 ONLY | Parte 05 — Capa → Nome → Torre. Carregar ANTES de 01-core. */
var _memLS={};
function LSget(c){ try{ return localStorage.getItem(c); }catch(e){ return (c in _memLS)?_memLS[c]:null; } }
function LSset(c,v){ try{ localStorage.setItem(c,v); }catch(e){ _memLS[c]=v; } }
function fluxoGet(){ return LSget('torreFluxo')||''; }
function fluxoSet(e){ LSset('torreFluxo',e); }
function fluxoNome(){ return LSget('torreNome')||'Skoll'; }
function fluxoEsconderTelas(){ document.querySelectorAll('.tela-fluxo').forEach(function(el){ el.style.display='none'; }); }
function fluxoMostrar(etapa,salvar){
  if(salvar!==false) fluxoSet(etapa);
  fluxoEsconderTelas();
  var jogo=document.getElementById('jogo-principal'); if(jogo) jogo.style.display='none';
  var tela=document.getElementById('tela-'+etapa); if(tela) tela.style.display='flex';
  if(etapa==='capa') fluxoBotoesCapa();
  if(etapa==='nome'){ fluxoFundoNome(); var i=document.getElementById('fluxo-input-nome'); if(i) i.value=fluxoNome(); }
}
function fluxoBotoesCapa(){
  if(!document.getElementById('css-capa-viva')){ var st=document.createElement('style'); st.id='css-capa-viva'; st.textContent=
  '#tela-capa h1,#tela-capa h2{font-family:Georgia,serif !important;letter-spacing:4px;background:linear-gradient(180deg,#fff6d8,#f5c542 55%,#b97a1a);-webkit-background-clip:text;background-clip:text;color:transparent !important;filter:drop-shadow(0 3px 2px rgba(0,0,0,.9)) drop-shadow(0 0 14px rgba(245,197,66,.35));}'
  +'#btn-capa-comecar,#btn-capa-continuar{background:linear-gradient(180deg,#3fae4a,#1e6b2a) !important;color:#fff !important;border:2px solid #f5c542 !important;border-radius:12px !important;font-weight:900;letter-spacing:2px;box-shadow:0 4px 0 #0f3d18,0 0 18px rgba(63,174,74,.55);text-shadow:0 2px 2px rgba(0,0,0,.6);}'
  +'#btn-capa-novo,#btn-capa-opcoes{background:rgba(20,14,8,.78) !important;color:#f5d98b !important;border:2px solid rgba(245,197,66,.75) !important;border-radius:12px !important;font-weight:800;letter-spacing:2px;box-shadow:0 4px 0 rgba(0,0,0,.55);text-shadow:0 2px 2px rgba(0,0,0,.8);}';
  document.head.appendChild(st); }
  var temSave=fluxoGet()!=='' && fluxoGet()!=='capa';
  var b1=document.getElementById('btn-capa-comecar'), b2=document.getElementById('btn-capa-continuar'), b3=document.getElementById('btn-capa-novo');
  if(b1){ b1.style.display=temSave?'none':''; b1.textContent='▶ COMEÇAR'; }
  if(b2){ b2.style.display=temSave?'':'none'; b2.textContent='▶ CONTINUAR'; }
  if(b3){ b3.style.display=temSave?'':'none'; b3.textContent='✦ COMEÇAR'; }
  if(!document.getElementById('btn-capa-opcoes')){
    var ref=b2||b1;
    if(ref&&ref.parentNode){ var bo=document.createElement('button'); bo.id='btn-capa-opcoes'; bo.className=ref.className; bo.textContent='⚙️ OPÇÕES'; bo.onclick=function(){ if(typeof abrirOpcoesB01==='function') abrirOpcoesB01(); }; ref.parentNode.appendChild(bo); }
  }
}
function fluxoFundoNome(){
  var tela=document.getElementById('tela-nome'); if(!tela||tela._fundoNome) return; tela._fundoNome=1;
  var tentativas=['img/img recursos/contra-capa.jpeg','img/img recursos/capa.jpg'];
  (function tentar(i){ if(i>=tentativas.length) return; var im=new Image(); im.onload=function(){ tela.style.backgroundImage='url("'+tentativas[i]+'")'; tela.style.backgroundSize='cover'; tela.style.backgroundPosition='center'; }; im.onerror=function(){ tentar(i+1); }; im.src=tentativas[i]; })(0);
  if(!document.getElementById('css-nome-vivo')){ var st=document.createElement('style'); st.id='css-nome-vivo'; st.textContent=
  '#tela-nome h1,#tela-nome h2,#tela-nome p{display:none !important;}'
  +'#tela-nome{justify-content:flex-end !important;padding-bottom:9vh;}'
  +'#fluxo-input-nome{background:rgba(20,14,8,.82) !important;color:#ffe9a8 !important;border:2px solid #f5c542 !important;border-radius:12px !important;font-size:22px !important;font-weight:800;text-align:center;padding:12px !important;box-shadow:0 0 18px rgba(245,197,66,.45);}'
  +'#tela-nome button{background:linear-gradient(180deg,#3fae4a,#1e6b2a) !important;color:#fff !important;border:2px solid #f5c542 !important;border-radius:12px !important;font-weight:900;letter-spacing:2px;box-shadow:0 4px 0 #0f3d18,0 0 18px rgba(63,174,74,.55);text-shadow:0 2px 2px rgba(0,0,0,.6);}';
  document.head.appendChild(st); }
}
function fluxoComecar(){ fluxoMostrar('nome'); }
function fluxoContinuar(){
  if(typeof carregarJogo==='function') carregarJogo();
  fluxoMostrar('jogo',false);
  var jogo=document.getElementById('jogo-principal'); if(jogo) jogo.style.display='block';
  if(typeof atualizarHUD==='function') atualizarHUD();
  if(typeof tocarMusicaAmbienteB01==='function') tocarMusicaAmbienteB01();
}
function fluxoNovoJogo(){ LSset('torreNome','Skoll'); fluxoMostrar('nome'); }
function fluxoSalvarNome(){
  var i=document.getElementById('fluxo-input-nome'); var nome=(i&&i.value.trim())||'Skoll';
  LSset('torreNome',nome); if(typeof statusSkoll!=='undefined') statusSkoll.nome=nome;
  fluxoMostrar('jogo'); var jogo=document.getElementById('jogo-principal'); if(jogo) jogo.style.display='block';
  if(typeof atualizarHUD==='function') atualizarHUD();
  if(typeof tocarMusicaAmbienteB01==='function') tocarMusicaAmbienteB01();
  if(typeof iniciarLutaAndar==='function') iniciarLutaAndar();
}
document.addEventListener('DOMContentLoaded',function(){ if(fluxoGet()==='jogo'){ fluxoContinuar(); } else { fluxoMostrar('capa',false); } });
/* Fallback global de imagens: troca .png<.->.webp automaticamente e esconde se faltar, evitando ícones quebrados */
document.addEventListener('error',function(e){
  var t=e.target; if(!t||t.tagName!=='IMG') return;
  var s=t.getAttribute('src')||''; if(!s||s.indexOf('data:')===0||s.indexOf('blob:')===0) return;
  if(!t.dataset.fb){
    t.dataset.fb='1';
    if(/\.png(\?|#|$)/i.test(s)){ t.src=s.replace(/\.png(\?|#|$)/i,'.webp$1'); return; }
    if(/\.webp(\?|#|$)/i.test(s)){ t.src=s.replace(/\.webp(\?|#|$)/i,'.png$1'); return; }
    t.style.visibility='hidden'; return;
  }
  t.style.visibility='hidden';
},true);
/* Atalhos de teclado na batalha: 1-4 golpes, 5 combo, F fugir, A avançar */
document.addEventListener('keydown',function(e){
  if(e.repeat) return;
  var alvo=e.target; if(alvo && (alvo.tagName==='INPUT'||alvo.tagName==='TEXTAREA')) return;
  if(typeof inimigoAtual==='undefined' || !inimigoAtual) return;
  var k=e.key.toLowerCase();
  if(k>='1'&&k<='4' && typeof usarHabilidade==='function'){ usarHabilidade(parseInt(k,10)); }
  else if(k==='5' && typeof usarGolpeComboB01==='function'){ usarGolpeComboB01(); }
  else if(k==='f' && typeof fugirBatalha==='function'){ fugirBatalha(); }
  else if(k==='a' && typeof avancarAndar==='function' && !inimigoAtual){ avancarAndar(); }
});
