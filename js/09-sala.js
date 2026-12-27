/* ============================================================
   TORRE NEGRA — 09-sala.js — B01 ONLY | Parte 2
   REFEITO: 13 andares. SEM sala secreta. SEM 67 andares.
   01-10 normal | 11 Xamã | 12 Tholl | 13 Cabana
   ============================================================ */
var VERSAO_SALA_B01 = 'B01-ONLY-Parte2-15-12';

// Retorna o mob do andar atual (B01)
function mobDoAndarB01(andar){
  andar = andar || statusSkoll.andar;
  if(andar <= 10){
    // 90% slime normal aleatório, 5% Slime-Rosa no lugar
    if(Math.random() < 0.05) return JSON.parse(JSON.stringify(SLIME_ROSA));
    var pool = MOBS_B01_NORMAIS.slice(0, andar<=2?2 : andar<=5?3 : andar<=8?4 : 5); // pool por andar
    var base = pool[Math.floor(Math.random() * pool.length)];
    var m = JSON.parse(JSON.stringify(base));
    // Escala por andar: +6% HP / +4% dano por andar acima de 1
    // Andares 1 a 3 com dano -15%: comeco mais gentil antes da evolucao
    var esc = 1 + (andar - 1) * 0.06;
    m.hp = Math.round(m.hp * esc); m.hpMax = m.hp;
    m.for = Math.round(m.for * (1 + (andar - 1) * 0.04) * (andar<=3 ? 0.85 : 1));
    return m;
  }
  if(andar === 11) return JSON.parse(JSON.stringify(XAMA_B01));
  if(andar === 12) return JSON.parse(JSON.stringify(THOLL_B01));
  return null; // 13 = Cabana, sem luta
}

function iniciarLutaAndar(){
  var andar = statusSkoll.andar;
  if(andar >= 13){ mostrarNotificacao('🏕️ Cabana — descanse aqui.'); return; }
  var mob = mobDoAndarB01(andar);
  if(!mob) return;
  iniciarBatalhaB01(mob, 'torre');
}

function avancarAndar(){
  // Só avança se não estiver em luta e o andar atual estiver limpo
  if(inimigoAtual){ mostrarNotificacao('⚔️ Termine a luta primeiro!'); return; }
  if(statusSkoll.andar >= 13){ mostrarNotificacao('🏕️ Você já está na Cabana (13/13).'); return; }
  statusSkoll.andar++;
  statusSkoll.andarMaximoAlcancado=Math.max(statusSkoll.andarMaximoAlcancado||1,statusSkoll.andar);
  atualizarHUD();
  if(typeof salvarJogo==='function') salvarJogo();
  if(statusSkoll.andar === 13){
    if(typeof entrarCabanaB01 === 'function') entrarCabanaB01();
  } else {
    mostrarNotificacao('➡️ Andar ' + statusSkoll.andar + '/13 — ' + nomeAndarB01(statusSkoll.andar));
    iniciarLutaAndar();
  }
}

function voltarAndar(){
  if(inimigoAtual) return;
  if(statusSkoll.andar <= 1){ mostrarNotificacao('Você já está no andar 1.'); return; }
  statusSkoll.andar--;
  atualizarHUD();
  iniciarLutaAndar();
}

// Compatibilidade: código antigo chamava gerarMob / proximoAndar
function gerarMob(){ return mobDoAndarB01(statusSkoll.andar); }
function proximoAndar(){ avancarAndar(); }

/* ===== MAPA DA TORRE (6 biomas x 13 + 79) ===== */
var BIOMAS_MAPA=[
 {id:1,cor:'#7cb342',emoji:'🌱',nome:'Charco da Vida',inicio:1,fim:13,info:'Mobs: Azul, Vermelho, Amarelo, Verde | Chefe: Tholl, Rei Slime'},
 {id:2,cor:'#43a047',emoji:'🌿',nome:'Goblin',inicio:14,fim:26,info:'Mobs: Normal, Arqueiro, Ladino, Mago | Chefe: Goblin Chefe'},
 {id:3,cor:'#8e7cc3',emoji:'💀',nome:'Cemitério',inicio:27,fim:39,info:'Mobs: Zumbi, Gigante, Esqueleto | Chefe: Esqueleto Rei'},
 {id:4,cor:'#ffb300',emoji:'🏜️',nome:'Oásis',inicio:40,fim:52,info:'Em breve'},
 {id:5,cor:'#5c6bc0',emoji:'⚡',nome:'Cripta',inicio:53,fim:65,info:'Em breve'},
 {id:6,cor:'#4fc3f7',emoji:'❄️',nome:'Caverna de Gelo',inicio:66,fim:78,info:'Em breve | Andar 79: Pirâmide'}
];
var MAPA_BIOMA_ABERTO={1:true};
function posicaoNoBioma(andar){ return ((andar-1)%13)+1; }
function biomaAtual(){ return Math.min(6,Math.ceil((statusSkoll.andar||1)/13)); }
function alternarExpansaoBioma(id){ MAPA_BIOMA_ABERTO[id]=!MAPA_BIOMA_ABERTO[id]; construirBotoesMapa(); }
function construirBotoesMapa(){
  var box=document.getElementById('mapa-conteudo'); if(!box) return;
  if(!statusSkoll.andarMaximoAlcancado) statusSkoll.andarMaximoAlcancado=statusSkoll.andar||1;
  var maximo=statusSkoll.andarMaximoAlcancado, atual=statusSkoll.andar||1;
  var chaves=(statusSkoll.inventario||[]).filter(function(i){return i.id&&i.id.indexOf('chave')>=0;})
    .reduce(function(a,i){return a+(i.qtd||1);},0);
  var html='<div class="mapa-titulo">🗺️ MAPA DA TORRE</div>'
    +'<div class="mapa-resumo">'
    +'<span>📍 Andar <b>'+atual+'</b></span>'
    +'<span>🏁 Recorde <b>'+maximo+'</b></span>'
    +'<span>🗝️ Chaves <b>'+chaves+'</b></span>'
    +'<span>🏕️ Checkpoint <b>'+(statusSkoll.checkpoint>1?statusSkoll.checkpoint:'—')+'</b></span></div>'
    +'<div class="mapa-acoes">'
    +'<button class="mapa-acao cabana" onclick="abrirCabanaManual()">🏕️ CABANA<small>'+(statusSkoll.checkpoint>1?'checkpoint andar '+statusSkoll.checkpoint:'sem checkpoint')+'</small></button>'
    +'<button class="mapa-acao" onclick="voltarParaAndar01()">⬅️ INÍCIO<small>andar 01, sem buff</small></button></div>'
    +'<div class="mapa-legenda">⚔️ mini-boss &nbsp;·&nbsp; 👑 chefe &nbsp;·&nbsp; 🏕️ cabana &nbsp;·&nbsp; 🔒 bloqueado</div>';
  BIOMAS_MAPA.forEach(function(b){
    var aberto=!!MAPA_BIOMA_ABERTO[b.id];
    var ehAtual=atual>=b.inicio&&atual<=b.fim;
    var liberados=Math.max(0,Math.min(b.fim,maximo)-b.inicio+1);
    var pct=Math.round(liberados/(b.fim-b.inicio+1)*100);
    var estado=ehAtual?'<span class="mapa-tag atual">VOCÊ ESTÁ AQUI</span>'
      :b.id>1?'<span class="mapa-tag breve">EM BREVE</span>'
      :'<span class="mapa-tag">LIBERADO</span>';
    html+='<div class="mapa-card'+(b.id>1?' futuro':'')+'" style="border-left:5px solid '+b.cor+'">'
      +'<div class="mapa-bioma-cabeca" onclick="alternarExpansaoBioma('+b.id+')">'
      +'<span class="mapa-bioma-nome">'+b.emoji+' '+b.nome.toUpperCase()+'</span>'+estado
      +'<span class="mapa-seta">'+(aberto?'▼':'▶')+'</span></div>'
      +'<div class="mapa-bioma-info">Bioma '+b.id+' · andares '+b.inicio+'–'+b.fim+' · '+b.info+'</div>'
      +'<div class="mapa-progresso"><div style="width:'+pct+'%;background:'+b.cor+'"></div></div>'
      +'<div class="mapa-progresso-txt">'+liberados+'/'+(b.fim-b.inicio+1)+' andares liberados</div>';
    if(aberto){
      html+='<div class="mapa-grade-andares">';
      for(var a=b.inicio;a<=b.fim;a++){
        var pos=posicaoNoBioma(a);
        var icone=pos===11?'⚔️':pos===12?'👑':pos===13?'🏕️':'';
        var liberado=a<=maximo&&b.id===1;
        var classe='btn-andar-viagem'+(liberado?' liberado':' bloqueado')+(a===atual?' atual':'')+(pos>=11?' especial':'');
        html+='<button class="'+classe+'" onclick="viajarParaAndar('+a+')">'
          +(icone?'<small>'+icone+'</small>':'')+(liberado?a:'🔒 '+a)+'</button>';
      }
      html+='</div>';
    }
    html+='</div>';
  });
  box.innerHTML=html;
}
function viajarParaAndar(andar){
  if(andar>(statusSkoll.andarMaximoAlcancado||1)){ mostrarNotificacao('🔒 Bloqueado!'); return; }
  if(andar>13){ mostrarNotificacao('🔒 Bioma em breve.'); return; }
  statusSkoll.andar=andar;
  if(typeof salvarJogo==='function') salvarJogo();
  mudarAba('Batalha',null); atualizarHUD();
  if(andar===13){ if(typeof entrarCabanaB01==='function') entrarCabanaB01(); }
  else if(typeof iniciarLutaAndar==='function') iniciarLutaAndar();
}
function abrirCabanaManual(){
  var cabana=biomaAtual()*13;
  if(statusSkoll.andar!==cabana){
    mostrarNotificacao('🏕️ A próxima é o andar '+cabana+'. Continue subindo!'); return;
  }
  if(typeof entrarCabanaB01==='function') entrarCabanaB01();
}
function voltarParaAndar01(){
  statusSkoll.andar=1;
  statusSkoll.buffCabana=null;
  if(typeof salvarJogo==='function') salvarJogo();
  mudarAba('Batalha',null); atualizarHUD();
  mostrarNotificacao('⬅️ Andar 01 — buff da cabana removido.');
  if(typeof iniciarLutaAndar==='function') iniciarLutaAndar();
}
