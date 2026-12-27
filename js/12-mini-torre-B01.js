/* ============================================================
   TORRE NEGRA — 12-mini-torre-B01.js — B01 ONLY | Parte 3
   CARREGAR POR ÚLTIMO. Depende de 01-core, dados-B01 e 10-batalha.
   Salão com 4 Portas: 6 salas, 5 com luta + 1 zona segura.
   S00 Entrada | S01 Salão | S02 Porta 1 | S03 Porta 2 | S04 Porta 3 | S05 Porta 4
   REGRAS: EXPLORAR 1x por sala | PEGAR só com sala limpa + item
   Fica na mesma sala depois da luta | Respawn só saindo e voltando
   ============================================================ */
var VERSAO_MINI_TORRE_B01 = 'B01-ONLY-Parte3-15-12';
var MINI_TORRE_B01 = { ativa:false, aberta:false, salaAtual:'S00', exploradas:{}, limpas:{}, itensPegos:{} };
var VIDEO_SALAS_B01 = { entrada:'Video/floresta-boss.mp4', salao:'Video/floresta-boss.mp4', bau:'Video/floresta-bau.mp4', pocao:'Video/floresta-poção.mp4', pergaminho:'Video/floresta-pergaminho.mp4', boss:'Video/floresta-boss.mp4' };

var SALAS_MTB01 = {
  S00: { nome:'S00 — Entrada', tipo:'luta', mob:'entrada', video:'entrada', texto:'Slime Azul Elite em Fúria guarda a porta. Venceu, ande pra FRENTE.' },
  S01: { nome:'S01 — Salão Grande', tipo:'segura', mob:null, video:'salao', texto:'Zona segura. 4 portas. Porta 4 trancada até limpar as 3 primeiras.' },
  S02: { nome:'S02 — Porta 1', tipo:'luta', mob:'porta1', video:'bau', texto:'Slime Azul Elite guarda o baú com a Garra de Slime.' },
  S03: { nome:'S03 — Porta 2', tipo:'luta', mob:'porta2', video:'pocao', texto:'Slime Verde Elite guarda as poções.' },
  S04: { nome:'S04 — Porta 3', tipo:'luta', mob:'porta3', video:'pergaminho', texto:'Slime Vermelho Elite guarda o Pergaminho de Ratatosk.' },
  S05: { nome:'S05 — Porta 4', tipo:'boss', mob:'porta4', video:'boss', texto:'Tholl guarda o Fragmento da Árvore da Vida.' }
};

var HISTORIA_TORRE_B01 = {
  fragmento: { titulo:'✨ Fragmento da Árvore da Vida', texto:'O fragmento pulsa como um coração. Antes de sumir, a Tholl sussurra:<br><br><i>"Minhas crias guardam a floresta... mas a raiz da Árvore é maior que nós. Leva — e costura o que rachou."</i>' },
  pergaminho: { titulo:'📜 Pergaminho de Ratatosk', texto:'<i>"Da essência da terra, novas formas nasceram.<br><br>Pequenas vidas foram moldadas, repetidas e aperfeiçoadas.<br><br>Mas uma delas recebeu mais do que as outras...<br><br>Aquela que carregaria a essência de todas."</i>' }
};

/* ---------- CHECA RITUAL ---------- */
function miniTorreB01Qtd(nome){
  var it = (statusSkoll.inventario||[]).find(function(i){ return i.nome === nome; });
  return it ? (it.qtd||0) : 0;
}
/* Ritual: missao revela a pista, jogador deposita na porta (selado, parcial) */
var RITUAL_REVELA_B01 = { 'chave-pegajosa':'b01_m2', 'erva-cura':'b01_m5', 'pedra-de-agua':'b01_m7', 'nucleo-dourado':'b01_m8', 'coroa-slime':'b01_m10' };
function ritualReveladoB01(it){ return (statusSkoll.missoesConcluidas||[]).indexOf(RITUAL_REVELA_B01[it.id])>=0; }
function ritualDepositadoB01(it){ if(!statusSkoll.ritualDepositado) statusSkoll.ritualDepositado={}; return statusSkoll.ritualDepositado[it.id]||0; }
function miniTorreB01TemItens(){
  var falta = [];
  RITUAL_THOLL.forEach(function(r){
    if(!ritualReveladoB01(r)) falta.push('?????');
    else if(ritualDepositadoB01(r) < r.qtd) falta.push(r.nome + ' (' + ritualDepositadoB01(r) + '/' + r.qtd + ' depositado)');
  });
  return falta;
}
function depositarRitualB01(){
  if(!statusSkoll.ritualDepositado) statusSkoll.ritualDepositado={};
  var total=0;
  RITUAL_THOLL.forEach(function(it){
    if(!ritualReveladoB01(it)) return;
    var faltaQtd = it.qtd - ritualDepositadoB01(it);
    var vai = Math.min(faltaQtd, miniTorreB01Qtd(it.nome));
    if(vai<=0) return;
    var inv=(statusSkoll.inventario||[]).find(function(i){return i.nome===it.nome;});
    inv.qtd-=vai; if(inv.qtd<=0) statusSkoll.inventario.splice(statusSkoll.inventario.indexOf(inv),1);
    statusSkoll.ritualDepositado[it.id]=ritualDepositadoB01(it)+vai; total+=vai;
  });
  mostrarNotificacao(total?('🌀 Depositado na porta: '+total+' item(ns). Selado.'):'Nada pra depositar.');
  if(typeof salvarJogo==='function') salvarJogo();
  miniTorreB01Render();
}
function miniTorreB01Porta4Aberta(){ return MINI_TORRE_B01.limpas['S02'] && MINI_TORRE_B01.limpas['S03'] && MINI_TORRE_B01.limpas['S04']; }

/* ---------- ABRIR NA ÁRVORE ---------- */
function abrirMiniTorreB01NaArvore(){
  MINI_TORRE_B01.aberta = true;
  miniTorreB01Render();
  var box = document.getElementById('minitorre-conteudo'); if(box) box.scrollIntoView();
}
function miniTorreB01VoltarArvore(){
  MINI_TORRE_B01.aberta = false; MINI_TORRE_B01.ativa = false;
  if(typeof setTravaMiniTorre === 'function') setTravaMiniTorre(false);
  var box = document.getElementById('minitorre-conteudo'); if(box) box.innerHTML = '';
  var g = document.getElementById('arvore-grid'); if(g) g.style.display = '';
  var r = document.getElementById('arvore-resumo'); if(r) r.style.display = '';
}

/* ---------- RENDER: ritual ou dentro ---------- */
function miniTorreB01Render(){
  var box = document.getElementById('minitorre-conteudo'); if(!box) return;
  var g = document.getElementById('arvore-grid'); if(g) g.style.display = MINI_TORRE_B01.aberta ? 'none' : '';
  var r = document.getElementById('arvore-resumo'); if(r) r.style.display = MINI_TORRE_B01.aberta ? 'none' : '';
  if(!MINI_TORRE_B01.ativa){
    var falta = miniTorreB01TemItens();
    var revelados = RITUAL_THOLL.filter(ritualReveladoB01).length;
    var linhas = RITUAL_THOLL.map(function(it){
      if(!ritualReveladoB01(it)) return '<div style="font-size:12px;margin:3px 0;opacity:.55;">❓ ????? <span style="opacity:.7;">(pista numa missão)</span></div>';
      var dep = ritualDepositadoB01(it); var ok = dep >= it.qtd ? '✅' : '❌';
      var obs = it.consome ? '' : ' <span style="color:#d4af37;">(catalisador — volta)</span>';
      return '<div style="font-size:12px;margin:3px 0;">' + ok + ' ' + it.qtd + 'x ' + it.nome + ' <span style="opacity:.7;">(' + dep + '/' + it.qtd + ' depositado · mochila ' + miniTorreB01Qtd(it.nome) + ')</span>' + obs + '</div>';
    }).join('');
    box.innerHTML = '<button class="btn-acao" style="width:100%;margin-bottom:8px;opacity:.7;" onclick="miniTorreB01VoltarArvore()">↩️ VOLTAR PRA ÁRVORE</button>'
      + '<div style="text-align:center;"><div style="font-weight:bold;color:var(--cor-destaque);font-size:14px;">🌀 MINI-TORRE — RITUAL DA THOLL</div>'
      + '<div style="font-size:11px;color:var(--cor-texto-mutado);margin:6px 0;">Porta do Ritual — Charco da Vida · Revelado ' + revelados + '/5</div>'
      + linhas
      + '<video src="' + VIDEO_SALAS_B01.entrada + '" autoplay loop muted playsinline style="width:100%;border-radius:10px;margin:8px 0;"></video>'
      + '<button class="btn-acao" style="width:100%;margin-bottom:8px;" onclick="depositarRitualB01()">🌀 DEPOSITAR TUDO NA PORTA</button>'
      + '<button class="btn-acao" style="width:100%;" onclick="miniTorreB01Entrar()" ' + (falta.length ? 'disabled style="width:100%;opacity:.4;"' : '') + '>🚪 ABRIR A PORTA DO RITUAL</button>'
      + '<button class="btn-acao" style="width:100%;margin-top:8px;background:#6c3483;" onclick="miniTorreB01EntrarTeste()">🧪 TESTE — ENTRAR SEM MATERIAL</button>'
      + (falta.length ? '<div style="font-size:11px;color:#e74c3c;margin-top:6px;">Falta: ' + falta.join(', ') + '</div>' : '')
      + '</div>';
  } else { miniTorreB01Desenhar(); }
}

/* ---------- ENTRAR / SAIR — RESET = respawn só aqui ---------- */
function miniTorreB01Entrar(){
  var falta = miniTorreB01TemItens();
  if(falta.length){ mostrarNotificacao('❌ Falta: ' + falta.join(', ')); return; }
  // Depositado some no ritual — Coroa (catalisador) volta pra mochila
  statusSkoll.ritualDepositado={};
  var coroa=(typeof ITENS_B01!=='undefined'&&ITENS_B01['coroa-slime'])?ITENS_B01['coroa-slime']:{id:'coroa-slime',nome:'Coroa de Slime'};
  if(typeof adicionarItem==='function') adicionarItem(coroa,1);
  miniTorreB01Iniciar();
}
function miniTorreB01EntrarTeste(){ miniTorreB01Iniciar(); }
function miniTorreB01Iniciar(){
  MINI_TORRE_B01.ativa = true; MINI_TORRE_B01.salaAtual = 'S00';
  if(typeof setTravaMiniTorre === 'function') setTravaMiniTorre(true);
  MINI_TORRE_B01.exploradas = {}; MINI_TORRE_B01.limpas = {}; MINI_TORRE_B01.itensPegos = {};
  miniTorreB01Desenhar();
}
function miniTorreB01Sair(){
  MINI_TORRE_B01.ativa = false; MINI_TORRE_B01.salaAtual = 'S00';
  if(typeof setTravaMiniTorre === 'function') setTravaMiniTorre(false);
  MINI_TORRE_B01.exploradas = {}; MINI_TORRE_B01.limpas = {}; MINI_TORRE_B01.itensPegos = {};
  miniTorreB01Render();
  mostrarNotificacao('🚪 Saiu da mini-torre. Mobs nascem de novo na próxima entrada.');
}

/* ---------- DESENHAR SALA ---------- */
function miniTorreB01Desenhar(){
  var box = document.getElementById('minitorre-conteudo'); if(!box) return;
  var id = MINI_TORRE_B01.salaAtual; var sala = SALAS_MTB01[id];
  var limpa = !!MINI_TORRE_B01.limpas[id];
  var explorada = !!MINI_TORRE_B01.exploradas[id];
  var temItem = miniTorreB01TemItemNaSala(id);
  var porta4Trancada = (id === 'S05' && !miniTorreB01Porta4Aberta());
  var html = '<div style="text-align:center;"><div style="font-weight:bold;color:var(--cor-destaque);font-size:14px;">🌀 ' + sala.nome + '</div>'
    + '<div style="font-size:11px;color:var(--cor-texto-mutado);margin:6px 0;">' + sala.texto + '</div>'
    + '<div style="font-size:11px;margin:4px 0;">Portas limpas: ' + (MINI_TORRE_B01.limpas['S02']?'✅':'⬜') + ' P1 ' + (MINI_TORRE_B01.limpas['S03']?'✅':'⬜') + ' P2 ' + (MINI_TORRE_B01.limpas['S04']?'✅':'⬜') + ' P3 | Porta 4: ' + (miniTorreB01Porta4Aberta() ? '🔓 Aberta' : '🔒 Trancada') + '</div>'
    + '<video src="' + VIDEO_SALAS_B01[sala.video] + '" autoplay loop muted playsinline style="width:100%;border-radius:10px;margin:8px 0;"></video>';
  if(porta4Trancada){
    html += '<div style="font-size:12px;color:#e74c3c;">🔒 Porta 4 trancada. Limpe as Portas 1, 2 e 3 primeiro.</div>';
  } else if(sala.tipo === 'segura'){
    html += '<div style="font-size:12px;">🏕️ Zona segura. Escolha uma porta:</div>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">'
      + '<button class="btn-acao" onclick="miniTorreB01Ir(\'S02\')">🚪 Porta 1 — Baú ' + (MINI_TORRE_B01.limpas['S02']?'✅':'') + '</button>'
      + '<button class="btn-acao" onclick="miniTorreB01Ir(\'S03\')">🚪 Porta 2 — Poções ' + (MINI_TORRE_B01.limpas['S03']?'✅':'') + '</button>'
      + '<button class="btn-acao" onclick="miniTorreB01Ir(\'S04\')">🚪 Porta 3 — Pergaminho ' + (MINI_TORRE_B01.limpas['S04']?'✅':'') + '</button>'
      + '<button class="btn-acao" onclick="miniTorreB01Ir(\'S05\')">🚪 Porta 4 — Tholl ' + (MINI_TORRE_B01.limpas['S05']?'✅':'') + '</button>'
      + '</div>';
  } else if(!limpa){
    html += '<button class="btn-acao" style="width:100%;" onclick="miniTorreB01Lutar()">⚔️ LUTAR</button>';
  } else {
    html += '<div style="font-size:12px;color:#a6a6a6;">✅ Sala limpa.</div>';
  }
  // Linha de baixo: EXPLORAR / PEGAR — mesmo tamanho de FUGIR/ITENS, sem aumentar a tela
  html += '<div style="display:flex;gap:8px;margin-top:10px;">'
    + '<button class="btn-acao" style="flex:1;" onclick="miniTorreB01Explorar()" ' + (explorada || !limpa ? 'disabled style="flex:1;opacity:.4;"' : '') + '>🔍 EXPLORAR' + (explorada ? ' ✅' : '') + '</button>'
    + '<button class="btn-acao" style="flex:1;" onclick="miniTorreB01Pegar()" ' + ((!limpa || !temItem) ? 'disabled style="flex:1;opacity:.4;"' : '') + '>🎁 PEGAR</button>'
    + '</div>';
  html += '<div style="display:flex;gap:8px;margin-top:8px;">'
    + '<button class="btn-acao" style="flex:1;" onclick="miniTorreB01Ir(\'S01\')">🏛️ SALÃO</button>'
    + '<button class="btn-acao" style="flex:1;" onclick="miniTorreB01Sair()">🚪 SAIR</button>'
    + '</div></div>';
  box.innerHTML = html;
}

function miniTorreB01Ir(salaId){
  if(salaId === 'S05' && !miniTorreB01Porta4Aberta()){ mostrarNotificacao('🔒 Porta 4 trancada! Limpe as 3 primeiras portas.'); return; }
  if(inimigoAtual){ mostrarNotificacao('⚔️ Termine a luta primeiro!'); return; }
  MINI_TORRE_B01.salaAtual = salaId;
  miniTorreB01Desenhar();
}

/* ---------- LUTA DENTRO DA MINI-TORRE ---------- */
function miniTorreB01Lutar(){
  var id = MINI_TORRE_B01.salaAtual; var sala = SALAS_MTB01[id];
  if(!sala || !sala.mob) return;
  var mob = null;
  if(id === 'S05'){ mob = JSON.parse(JSON.stringify(THOLL_MAE_B01)); }
  else { mob = JSON.parse(JSON.stringify(ELITES_MINI_TORRE_B01[sala.mob])); }
  // Luta usa o 10-batalha.js, mas com origem mini-torre
  if(typeof mudarAba === 'function') mudarAba('Batalha', document.querySelectorAll('.aba-btn')[0]);
  iniciarBatalhaB01(mob, 'mini-torre-B01');
}

/* ---------- FIM DA LUTA — chamado pelo 10-batalha.js ---------- */
function fimDeLutaMiniTorreB01(venceu){
  var id = MINI_TORRE_B01.salaAtual;
  if(venceu){
    MINI_TORRE_B01.limpas[id] = true;
    if(id === 'S05' && !statusSkoll.miniTorreB01.fragmentoPego){
      // Fragmento só aparece no EXPLORAR depois da luta — não entrega direto
    }
    mostrarNotificacao('✅ Sala limpa! Ficou na mesma sala. Use EXPLORAR.');
  } else {
    mostrarNotificacao('💀 Derrota na mini-torre. Voltou pra entrada.');
    MINI_TORRE_B01.salaAtual = 'S00';
  }
  // Volta pra aba Crônicas / Árvore e redesenha a mesma sala
  if(typeof mudarAba === 'function') mudarAba('Cronicas', document.querySelectorAll('.aba-btn')[6]);
  if(typeof mudarSubAbaCronicas === 'function') mudarSubAbaCronicas('arvore');
  MINI_TORRE_B01.aberta = true;
  miniTorreB01Desenhar();
  if(typeof mostrarPainelMovimentoB01 === 'function') mostrarPainelMovimentoB01();
}
function mostrarPainelMovimentoB01(){ /* painel de ataque vira painel de movimento — já está no Desenhar */ }

/* ---------- EXPLORAR 1x / PEGAR só com sala limpa ---------- */
function miniTorreB01TemItemNaSala(id){
  if(MINI_TORRE_B01.itensPegos[id]) return false;
  return ['S02','S03','S04','S05'].indexOf(id) >= 0;
}
function miniTorreB01Explorar(){
  var id = MINI_TORRE_B01.salaAtual;
  if(!MINI_TORRE_B01.limpas[id]){ mostrarNotificacao('⚔️ Limpe a sala primeiro!'); return; }
  if(MINI_TORRE_B01.exploradas[id]){ mostrarNotificacao('Já explorou esta sala.'); return; }
  MINI_TORRE_B01.exploradas[id] = true;
  var msg = '🔍 Explorou a sala. ';
  if(id === 'S02') msg += 'Achou o baú com a Garra de Slime! Use PEGAR.';
  else if(id === 'S03') msg += 'Achou as poções! Use PEGAR.';
  else if(id === 'S04') msg += 'Achou o Pergaminho de Ratatosk! Use PEGAR.';
  else if(id === 'S05') msg += 'Achou o Fragmento da Árvore da Vida! Use PEGAR.';
  else msg += 'Nada aqui.';
  mostrarNotificacao(msg);
  miniTorreB01Desenhar();
}
function miniTorreB01Pegar(){
  var id = MINI_TORRE_B01.salaAtual;
  if(!MINI_TORRE_B01.limpas[id]){ mostrarNotificacao('⚔️ Limpe a sala primeiro!'); return; }
  if(!MINI_TORRE_B01.exploradas[id]){ mostrarNotificacao('🔍 Explore primeiro!'); return; }
  if(MINI_TORRE_B01.itensPegos[id]){ mostrarNotificacao('Já pegou o item desta sala.'); return; }
  MINI_TORRE_B01.itensPegos[id] = true;
  if(id === 'S02'){
    adicionarItem(ITENS_B01['garra-slime'], 1);
    mostrarNotificacao('🗡️ Pegou: Garra de Slime! +15 ATK, +5% Dano.');
  } else if(id === 'S03'){
    adicionarItem(ITENS_B01['pocao-hp-50'], 3); adicionarItem(ITENS_B01['pocao-mp-50'], 2);
    mostrarNotificacao('🧪 Pack! +3x Poção HP 50% + 2x Poção MP 50%!');
    if(typeof atualizarInventarioGrid === 'function') atualizarInventarioGrid();
  } else if(id === 'S04'){
    statusSkoll.miniTorreB01.pergaminhoLido = true;
    statusSkoll.paginasHistoria.push('pergaminho_B01');
    miniTorreB01MostrarHistoria('pergaminho');
  } else if(id === 'S05'){
    statusSkoll.miniTorreB01.fragmentoPego = true;
    statusSkoll.fragmentos = Math.min(MAX_FRAGMENTOS, (statusSkoll.fragmentos||0) + 1);
    if(statusSkoll.fragmentosHistoria.indexOf('fragmento_B01')<0) statusSkoll.fragmentosHistoria.push('fragmento_B01');
    miniTorreB01MostrarHistoria('fragmento');
  }
  miniTorreB01Desenhar();
  if(typeof atualizarHUD === 'function') atualizarHUD();
}

/* ---------- HISTÓRIA — Fragmento / Pergaminho ---------- */
function miniTorreB01MostrarHistoria(tipo){
  var box = document.getElementById('minitorre-conteudo'); if(!box) return;
  var h = HISTORIA_TORRE_B01[tipo];
  box.innerHTML = '<div style="text-align:center;">'
    + '<div style="font-weight:bold;color:var(--cor-destaque);font-size:14px;">' + h.titulo + '</div>'
    + '<div style="font-size:12px;line-height:1.5;margin:10px 0;text-align:left;">' + h.texto + '</div>'
    + '<div style="font-size:11px;opacity:.7;">' + (tipo === 'fragmento' ? 'Se pegou o Fragmento sem ler o Pergaminho: a torre NÃO fecha, só lembra de voltar na Porta 3 pra ler.' : 'Parte da história: o pergaminho.') + '</div>'
    + '<button class="btn-acao" style="width:100%;margin-top:10px;" onclick="miniTorreB01Desenhar()">↩️ VOLTAR PRA SALA</button>'
    + '</div>';
}

// Compatibilidade com nomes antigos
function miniTorreRender(){ miniTorreB01Render(); }
function miniTorreEntrar(){ miniTorreB01Entrar(); }
function miniTorreEntrarTeste(){ miniTorreB01EntrarTeste(); }
