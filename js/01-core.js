/* ============================================================
   TORRE NEGRA — 01-core.js — B01 ONLY | Parte 1
   Núcleo: status do Skoll, inventário, save, utilidades.
   SEM B02/B03/B04-B09. SEM sala secreta. SEM 67 andares.
   ============================================================ */
var VERSAO_B01 = 'B01-ONLY-Parte1-15-12';
var TOTAL_ANDARES_B01 = 13;
var MAX_INVENTARIO = 25;
function maxInventarioAtual(){ return MAX_INVENTARIO + (statusSkoll.bonusInventario||0); }
function garantirBonusInventarioB01(){
  if(statusSkoll.bonusInventarioB01) return;
  if(typeof MISSOES_B01==='undefined' || !MISSOES_B01.length) return;
  var todas=MISSOES_B01.every(function(m){ return (statusSkoll.missoesConcluidas||[]).indexOf(m.id)>=0; });
  if(todas){
    statusSkoll.bonusInventarioB01=true;
    statusSkoll.bonusInventario=(statusSkoll.bonusInventario||0)+3;
    mostrarNotificacao('🎒 Bônus do bioma: +3 espaços no inventário! ('+maxInventarioAtual()+' no total)');
    if(typeof salvarJogo==='function') salvarJogo();
  }
}
var MAX_FRAGMENTOS = 9;

var statusSkollOriginal = {
  nome: 'Skoll', lv: 1, xp: 0, xpProximo: 80,
  hp: 100, hpMax: 100, mp: 30, mpMax: 30,
  for: 10, vig: 10, agi: 10, int: 10, sab: 10, sor: 10,
  linha: 'Base', forma: 'Base',
  ouro: 300, ouroAcumulado: 300, xpAcumulado: 0,
  andar: 1, bioma: 1, andarMaximoAlcancado: 1, buffCabana: null,
  inventario: [
    { id:'pocao_hp_25', nome:'Poção de HP 25%', tipo:'cura_hp', curaPct:25, efeito:'cura_hp_25', preco:80, icone:'img/img lojas/pocao_hp_25.png', qtd:3 },
    { id:'pocao_mp_25', nome:'Poção de MP 25%', tipo:'cura_mp', curaPct:25, efeito:'cura_mp_25', preco:80, icone:'img/img lojas/pocao_mp_25.png', qtd:3 }
  ], equipado: { arma: null, armadura: null, escudo: null, colar: null, anel: null, capacete: null },
  colecaoEquip: [], atalhos: ['pocao_hp_25', 'pocao_mp_25', null, null],
  fofopedia: {}, fragmentos: 0,
  vitoriasTotal: 0, mortesTotal: 0, mortesSeguidas: 0, checkpoint: 1,
  bossesDerrotados: 0, pocoesCompradasTotal: 0,
  deus: { nome: null, fe: 0 },
  missoesConcluidas: [], conquistasGanhas: [],
  paginasHistoria: [], // ex: 'pergaminho_B01'
  fragmentosHistoria: [], // ex: 'fragmento_B01'
  miniTorreB01: { fragmentoPego: false, pergaminhoLido: false },
  linhasUsadas: [], torresZeradas: 0,
  pontos: 0, pontosDeus: 0
};
var statusSkoll = JSON.parse(JSON.stringify(statusSkollOriginal));
var inimigoAtual = null;

/* ---------- SAVE ---------- */
function salvarJogo(){ try{ localStorage.setItem('torreNegraB01', JSON.stringify(statusSkoll)); }catch(e){} }
function salvarJogoManual(){ try{ localStorage.setItem('torreNegraB01', JSON.stringify(statusSkoll)); mostrarNotificacao('💾 Jogo salvo!'); }catch(e){} }
function carregarJogo(){ try{ var s = localStorage.getItem('torreNegraB01'); if(s){ var d = JSON.parse(s); statusSkoll = Object.assign(JSON.parse(JSON.stringify(statusSkollOriginal)), d);
    statusSkoll.inventario=(statusSkoll.inventario||[]).filter(function(i){return i.id!=='fragmento-arvore-B01';});
    statusSkoll.fragmentosHistoria=(statusSkoll.fragmentosHistoria||[]).filter(function(f,i,a){return a.indexOf(f)===i;});
    statusSkoll.fragmentos=Math.min(MAX_FRAGMENTOS,statusSkoll.fragmentosHistoria.length);
    return true; } }catch(e){} return false; }

/* ---------- OPÇÕES / BACKUP ---------- */
function abrirOpcoesB01(){ var m=document.getElementById('modal-opcoes'); if(m) m.style.display='flex'; if(typeof atualizarBotaoSomB01==='function') atualizarBotaoSomB01(); if(typeof sincronizarControlesSomB01==='function') sincronizarControlesSomB01(); if(typeof tocarMusicaAmbienteB01==='function') tocarMusicaAmbienteB01(); if(typeof tocarSom==='function') tocarSom('clique'); }
function fecharOpcoesB01(){ var m=document.getElementById('modal-opcoes'); if(m) m.style.display='none'; }
function exportarSaveB01(){
  salvarJogo();
  var pacote={jogo:'TorreNegraB01',versao:1,data:new Date().toISOString(),nome:localStorage.getItem('torreNome')||'Skoll',status:statusSkoll};
  var blob=new Blob([JSON.stringify(pacote,null,2)],{type:'application/json'});
  var a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download='torre-negra-save-'+(statusSkoll.nome||'Skoll')+'-Lv'+statusSkoll.lv+'.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(a.href); },2000);
  mostrarNotificacao('📤 Save exportado!');
}
function importarSaveB01(input){
  var arq=input.files&&input.files[0]; input.value=''; if(!arq) return;
  var leitor=new FileReader();
  leitor.onload=function(){
    try{
      var dados=JSON.parse(leitor.result);
      var st=(dados&&dados.jogo==='TorreNegraB01'&&dados.status)?dados.status:dados;
      if(!st||typeof st!=='object'||typeof st.lv==='undefined') throw new Error('formato');
      if(!confirm('Importar save de '+(st.nome||'Skoll')+' Lv '+st.lv+'? Isso substitui o save atual.')) return;
      localStorage.setItem('torreNegraB01',JSON.stringify(st));
      localStorage.setItem('torreNome',st.nome||dados.nome||'Skoll');
      localStorage.setItem('torreFluxo','jogo');
      location.reload();
    }catch(e){ mostrarNotificacao('❌ Arquivo de save inválido.'); }
  };
  leitor.readAsText(arq);
}
function confirmarJogoNovo(){ if(confirm('Zerar o jogo B01? Isso apaga o save atual.')){ localStorage.removeItem('torreNegraB01'); statusSkoll = JSON.parse(JSON.stringify(statusSkollOriginal)); location.reload(); } }

/* ---------- INVENTÁRIO ---------- */
function espacoLivreInventario(){ garantirBonusInventarioB01(); return maxInventarioAtual() - (statusSkoll.inventario||[]).length; }
function adicionarItem(item, qtd){
  qtd = qtd || 1;
  var inv = statusSkoll.inventario || [];
  var ex = inv.find(function(i){ return i.id === item.id; });
  if(ex){ ex.qtd = (ex.qtd||1) + qtd; }
  else{
    garantirBonusInventarioB01(); if(inv.length >= maxInventarioAtual()){ mostrarNotificacao('🎒 Inventário cheio ('+maxInventarioAtual()+')!'); return false; }
    var copia = Object.assign({}, item); copia.qtd = qtd; inv.push(copia);
  }
  return true;
}
function removerItem(id, qtd){
  qtd = qtd || 1;
  var inv = statusSkoll.inventario || [];
  var idx = inv.findIndex(function(i){ return i.id === id; });
  if(idx < 0) return false;
  inv[idx].qtd = (inv[idx].qtd||1) - qtd;
  if(inv[idx].qtd <= 0) inv.splice(idx, 1);
  return true;
}
function qtdItem(id){ var it = (statusSkoll.inventario||[]).find(function(i){ return i.id === id; }); return it ? (it.qtd||0) : 0; }
function temItem(id, qtd){ return qtdItem(id) >= (qtd||1); }

/* ---------- XP / LEVEL ---------- */
function xpParaProximo(lv){ return 80 + (lv - 1) * 105; }
/* BLOCO 4: 3 pontos por level, 1 ponto de Deus a cada 3 leveis (Lv 3, 6, 9...) */
function garantirPontosB01(){
  if(!(statusSkoll.xpProximo>0)) statusSkoll.xpProximo = xpParaProximo(statusSkoll.lv||1);
  if(typeof statusSkoll.pontos !== 'number') statusSkoll.pontos = (statusSkoll.lv - 1) * 3;
  if(typeof statusSkoll.pontosDeus !== 'number') statusSkoll.pontosDeus = Math.floor(statusSkoll.lv / 3);
}
function ganharXP(qtd){
  garantirPontosB01();
  if(typeof buffDeusB01==='function') qtd=Math.round(qtd*(1+buffDeusB01().xpPct/100));
  statusSkoll.xp += qtd; statusSkoll.xpAcumulado += qtd;
  var _guardLv=0;
  while(statusSkoll.xpProximo>0 && statusSkoll.xp >= statusSkoll.xpProximo && _guardLv++<50){
    statusSkoll.xp -= statusSkoll.xpProximo; statusSkoll.lv++;
    statusSkoll.xpProximo = xpParaProximo(statusSkoll.lv);
    statusSkoll.hpMax += 12; statusSkoll.mpMax += 4;
    statusSkoll.hp = statusSkoll.hpMax; statusSkoll.mp = statusSkoll.mpMax; statusSkoll.envenenado=null; // subir de nível restaura tudo
    statusSkoll.pontos += 3;
    var ganhouDeus = (statusSkoll.lv % 3 === 0);
    if(ganhouDeus) statusSkoll.pontosDeus += 1;
    var btnSt=document.querySelector('.aba-btn[data-aba="Status"]'); if(btnSt) btnSt.classList.add('level-up');
    var xpBar=document.getElementById('barra-xp');
    if(xpBar){ xpBar.classList.remove('xp-levelup'); void xpBar.offsetWidth; xpBar.classList.add('xp-levelup'); setTimeout(function(){ xpBar.classList.remove('xp-levelup'); },1500); }
    if(typeof tocarSom==='function') tocarSom('levelup'); mostrarNotificacao('⭐ Subiu para Lv ' + statusSkoll.lv + '! +3 pontos' + (ganhouDeus ? ' +1 ponto de Deus 🙏' : '') + '. HP/MP restaurados.');
    verificarEvolucaoPendenteB01();
    if(statusSkoll.lv === 15 || statusSkoll.lv === 21){ mostrarNotificacao('🐺 Evolução! Forma nova no Lv ' + statusSkoll.lv); }
  }
}
function verificarEvolucaoPendenteB01(){
  if(statusSkoll.lv>=8 && (!statusSkoll.linha || statusSkoll.linha==='Base') && typeof abrirModalEvolucaoB01==='function') setTimeout(abrirModalEvolucaoB01,600);
}
function ganharOuro(qtd){ statusSkoll.ouro += qtd; statusSkoll.ouroAcumulado += qtd; }

/* ---------- UI BÁSICA ---------- */
function mostrarNotificacao(msg){
  var el = document.getElementById('banner-notificacao');
  if(!el){ console.log(msg); return; }
  el.innerText = msg; el.classList.add('mostrando');
  setTimeout(function(){ el.classList.remove('mostrando'); }, 2500);
}

var _logLinhas=[], _logAplicando=false, _logIniciado=false;
function iniciarLog3Linhas(){
  if(_logIniciado) return; var el=document.getElementById('txt-log-batalha'); if(!el) return; _logIniciado=true;
  _logLinhas=[el.innerText];
  /* Observador removido: ele reescrevia o log a cada mudanca e podia prender a pagina.
     O corte pra 3 linhas agora e feito so na abertura. */
  _logLinhas=el.innerText.split('\n').slice(-3); el.innerText=_logLinhas.join('\n');
}
/* Escreve no log mantendo as últimas 3 linhas (histórico da batalha) */
function escreverLogB01(texto){
  var el=document.getElementById('txt-log-batalha'); if(!el) return;
  _logLinhas.push(String(texto)); if(_logLinhas.length>3) _logLinhas.shift();
  el.innerText=_logLinhas.join('\n');
}
function limparLogB01(){ _logLinhas=[]; var el=document.getElementById('txt-log-batalha'); if(el) el.innerText=''; }
function atualizarHUD(){ iniciarLog3Linhas();
  if(typeof atualizarSpriteSkollB01==='function') atualizarSpriteSkollB01();
  var o = document.getElementById('txt-ouro'); if(o) o.innerText = '🪙 Ouro: ' + statusSkoll.ouro;
  var t = document.getElementById('topo-andar-titulo'); if(t) t.innerText = 'ANDAR ' + statusSkoll.andar + '/13 — ' + nomeAndarB01(statusSkoll.andar);
  var n = document.getElementById('txt-nivel'); if(n) n.innerText = 'Lv ' + statusSkoll.lv;
  var h = document.getElementById('txt-hp'); if(h) h.innerText = statusSkoll.hp + '/' + statusSkoll.hpMax + (statusSkoll.envenenado?' ☣️':'');
  var m = document.getElementById('txt-mp'); if(m) m.innerText = statusSkoll.mp + '/' + statusSkoll.mpMax;
  var x = document.getElementById('txt-xp'); if(x) x.innerText = statusSkoll.xp + '/' + statusSkoll.xpProximo;
  var xpBar = document.getElementById('barra-xp-preench');
  if(xpBar){ var pctXP = statusSkoll.xpProximo > 0 ? Math.max(0, Math.min(100, Math.round(statusSkoll.xp / statusSkoll.xpProximo * 100))) : 0; xpBar.style.width = pctXP + '%'; }
  var f = document.getElementById('txt-fragmentos'); if(f) f.innerText = '🌳 ' + (statusSkoll.fragmentos || 0) + '/' + MAX_FRAGMENTOS;
  var ca = document.getElementById('cabana-andar'); if(ca) ca.innerText = statusSkoll.andar;
  var ma = document.getElementById('mapa-andar'); if(ma) ma.innerText = statusSkoll.andar;
  var mi = document.getElementById('txt-missao');
  if(mi){ var pend = (typeof MISSOES_B01 !== 'undefined') ? MISSOES_B01.find(function(m){ return (statusSkoll.missoesConcluidas||[]).indexOf(m.id) < 0; }) : null; mi.innerText = '📜 Missão: ' + (pend ? pend.titulo : 'B01 completo! ✅'); mi.title = 'Missão: ' + (pend ? pend.titulo : 'B01 completo!'); }
}
function nomeAndarB01(a){
  if(a <= 10) return 'Charco da Vida';
  if(a === 11) return 'Slime Xamã — Mini-chefe';
  if(a === 12) return 'Ghor, o Rei do Lodo — Chefe';
  return 'Cabana';
}
/* ---------- TRAVA DA MINI-TORRE: só 4 liberadas ---------- */
var EM_MINI_TORRE = false;
var ABAS_TRAVADAS_MINI_TORRE = ['Loja','Mapa','Alquimia','Ferreiro']; // Bloco 1: Fofopedia/Arvore dentro de Cronicas, Cabana e lugar
function setTravaMiniTorre(ativa){
  EM_MINI_TORRE = !!ativa;
  document.querySelectorAll('.aba-btn[data-aba]').forEach(function(b){
    var travada = EM_MINI_TORRE && ABAS_TRAVADAS_MINI_TORRE.indexOf(b.getAttribute('data-aba')) >= 0;
    b.classList.toggle('aba-travada', travada);
    if(travada && b.textContent.indexOf('🔒') < 0) b.textContent = '🔒 ' + b.textContent;
    if(!travada) b.textContent = b.textContent.replace('🔒 ', '');
  });
}
function mudarAba(nome, btn){
  if(EM_MINI_TORRE && ABAS_TRAVADAS_MINI_TORRE.indexOf(nome) >= 0){ mostrarNotificacao('🔒 Travada dentro da mini-torre! Liberadas: Status, Inventário, Missão, Deuses.'); return; }
  document.querySelectorAll('.aba-conteudo').forEach(function(el){ el.style.display = 'none'; });
  var alvo = document.getElementById('aba-' + nome); if(alvo) alvo.style.display = 'block';
  document.querySelectorAll('.aba-btn').forEach(function(b){ b.classList.remove('ativo'); });
  if(btn) btn.classList.add('ativo');
  if(nome === 'Status'){ var bSt=document.querySelector('.aba-btn[data-aba="Status"]'); if(bSt) bSt.classList.remove('level-up'); if(typeof renderizarStatus === 'function') renderizarStatus(); }
  if(nome === 'Loja' && typeof renderizarLojaB01 === 'function') renderizarLojaB01();
  if(nome === 'Ferreiro' && typeof renderizarFerreiroB01 === 'function') renderizarFerreiroB01();
  if(nome === 'Cabana' && typeof renderizarCabanaB01 === 'function') renderizarCabanaB01();
  if(nome === 'Inventario' && typeof renderizarSlotsInventario === 'function') renderizarSlotsInventario();
  if(nome === 'Missao' && typeof renderizarMissoesB01 === 'function') renderizarMissoesB01();
  if(nome === 'Cronicas'){ if(typeof renderizarFofopediaB01 === 'function') renderizarFofopediaB01(); if(typeof renderizarArvoreB01 === 'function') renderizarArvoreB01(); }
  if(nome === 'Mapa' && typeof construirBotoesMapa === 'function') construirBotoesMapa();
  if(nome === 'Deuses' && typeof renderizarDeusesB01 === 'function') renderizarDeusesB01();
  if(nome === 'Ferreiro'){ var fa = document.getElementById('ferreiro-arma'); if(fa) fa.innerText = statusSkoll.equipado.arma ? ((typeof itemEquipB01==='function'&&itemEquipB01(statusSkoll.equipado.arma))?itemEquipB01(statusSkoll.equipado.arma).nome:statusSkoll.equipado.arma) : '—'; }
}
function abrirFofopediaB01(btn){ mudarAba('Cronicas', btn); if(typeof mudarSubAbaCronicas === 'function') mudarSubAbaCronicas('fofo'); }
function abrirArvoreB01(btn){ mudarAba('Cronicas', btn); if(typeof mudarSubAbaCronicas === 'function') mudarSubAbaCronicas('arvore'); }
function testarAlquimiaB01(){ var log = document.getElementById('alquimia-log'); var ok = Math.random() < 0.3; if(log) log.innerHTML = '<p>' + (ok ? '✅ Receita descoberta! (teste — nada consumido)' : '❌ Falhou. No jogo real, falha perde os itens.') + '</p>'; }
function forjarTesteB01(){ var el = document.getElementById('ferreiro-nivel'); var atual = parseInt((el ? el.innerText : '+0').replace('+','')) || 0; atual = Math.min(9, atual + 1); if(el) el.innerText = '+' + atual; mostrarNotificacao('🔨 Forja teste: +' + atual + ' (máx +9, pedras até +3)'); }
function mudarSubAbaCronicas(sub){
  document.getElementById('cronicas-fofo').style.display = (sub === 'fofo') ? 'block' : 'none';
  document.getElementById('cronicas-arvore').style.display = (sub === 'arvore') ? 'block' : 'none';
  var ecos=document.getElementById('cronicas-ecos'); if(ecos) ecos.style.display = (sub === 'ecos') ? 'block' : 'none';
  document.getElementById('btn-cronicas-fofo').classList.toggle('ativo', sub === 'fofo');
  document.getElementById('btn-cronicas-arvore').classList.toggle('ativo', sub === 'arvore');
  var btnEcos=document.getElementById('btn-cronicas-ecos'); if(btnEcos) btnEcos.classList.toggle('ativo', sub === 'ecos');
  if(sub === 'arvore' && typeof renderizarArvoreB01 === 'function') renderizarArvoreB01();
  if(sub === 'fofo' && typeof renderizarFofopediaB01 === 'function') renderizarFofopediaB01();
  if(sub === 'ecos' && typeof renderizarEcosB01 === 'function') renderizarEcosB01();
}
function fecharInventario(){ var m = document.getElementById('modal-inventario'); if(m) m.style.display = 'none'; }
function fecharFofopediaMob(){ var m = document.getElementById('fofo-modal'); if(m) m.classList.remove('aberto'); }
function fecharMenuOpcoes(){}

/* ---------- ABAS EXTRAS DA TABELA 5x2 (B01: redirecionam p/ aba existente) ---------- */
function abrirAbaExtra(qual, btn){
  document.querySelectorAll('.aba-btn').forEach(function(b){ b.classList.remove('ativo'); });
  if(btn) btn.classList.add('ativo');
  if(qual === 'SHOP'){ mudarAba('Inventario', null); mostrarNotificacao('🛒 Shop: dentro de Inventário no B01.'); }
  else if(qual === 'MAPA'){ mudarAba('Cronicas', null); mostrarNotificacao('🗺️ Mapa: Árvore em Crônicas.'); }
  else if(qual === 'FERREIRO'){ mudarAba('Inventario', null); mostrarNotificacao('🔨 Ferreiro: equipa / melhora em Inventário.'); }
  else if(qual === 'ALQUIMIA'){ mudarAba('Missao', null); mostrarNotificacao('⚗️ Alquimia: em Missão no B01.'); }
}
