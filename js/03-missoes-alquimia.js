/* 03-missoes-alquimia.js — B01 ONLY | Parte 05 — 10 missões + Ritual da Tholl. */
var MISSOES_B01_ABERTA = true;
function alternarMissoesB01(){ MISSOES_B01_ABERTA=!MISSOES_B01_ABERTA; renderizarMissoesB01(); }

function progressoMissaoB01(m){
  var f=statusSkoll.fofopedia||{};
  var kills=function(n){return f[n]||0;};
  var item=function(id){return (typeof qtdItem==='function')?qtdItem(id):0;};
  var totalKills=Object.keys(f).reduce(function(a,k){return a+(f[k]||0);},0);
  var partes=[];
  if(m.id==='b01_m1') partes=[['Slime Azul',kills('slime_azul'),5]];
  else if(m.id==='b01_m2') partes=[['Essência de Slime',item('essencia-de-slime'),4]];
  else if(m.id==='b01_m3') partes=[['Slime Vermelho',kills('slime_vermelho'),3]];
  else if(m.id==='b01_m4') partes=[['Slime Amarelo',kills('slime_amarelo'),3]];
  else if(m.id==='b01_m5') partes=[['Erva Cura',item('erva-cura'),5]];
  else if(m.id==='b01_m6') partes=[['Slimes',totalKills,8]];
  else if(m.id==='b01_m7') partes=[['Pedra de Água',item('pedra-de-agua'),2],['Pedra de Fogo',item('pedra-de-fogo'),2]];
  else if(m.id==='b01_m8') partes=[['Núcleo Dourado',item('nucleo-dourado'),2]];
  else if(m.id==='b01_m9') partes=[['Slime Verde',kills('slime_verde'),8],['Slime Amarelo',kills('slime_amarelo'),5]];
  else if(m.id==='b01_m10') partes=[['Ghor, Rei do Lodo',kills('tholl_rei'),1]];
  var pronta=partes.length>0&&partes.every(function(x){return x[1]>=x[2];});
  var texto=partes.map(function(x){return x[0]+' '+Math.min(x[1],x[2])+'/'+x[2];}).join(' · ');
  return {pronta:pronta,texto:texto};
}
function renderizarMissoesB01(){
  if(!document.getElementById('css-missao-pronta')){ var st=document.createElement('style'); st.id='css-missao-pronta'; st.textContent='@keyframes missaoProntaPulso{0%,100%{box-shadow:0 0 0 2px #e74c3c,0 0 6px rgba(231,76,60,.45);}50%{box-shadow:0 0 0 3px #ff2d1e,0 0 18px rgba(255,45,30,.95);}} .missao-card.pronta{border:2px solid #e74c3c !important;background:rgba(231,76,60,.14) !important;animation:missaoProntaPulso 1s ease-in-out infinite;}'; document.head.appendChild(st); }
  var box=document.getElementById('container-sub-missoes'); if(!box) return;
  var feitas=MISSOES_B01.filter(function(m){return (statusSkoll.missoesConcluidas||[]).indexOf(m.id)>=0;}).length;
  var html='<div class="missao-bioma-cabeca" onclick="alternarMissoesB01()">'
    +'<span>'+(MISSOES_B01_ABERTA?'▼':'▶')+' 🌿 Charco da Vida</span>'
    +'<span class="missao-bioma-conta">'+feitas+'/'+MISSOES_B01.length+' missões</span></div>';
  if(MISSOES_B01_ABERTA){
    MISSOES_B01.forEach(function(m){
      var feita=(statusSkoll.missoesConcluidas||[]).indexOf(m.id)>=0;
      var prog=progressoMissaoB01(m);
      html+='<div class="missao-card'+(feita?' feita':(prog.pronta?' pronta':''))+'">'
        +'<div class="missao-topo"><b>'+m.codigo+' '+m.titulo+'</b><span>'+(feita?'✅':'⏳')+'</span></div>'
        +'<div class="missao-tags"><span>'+m.dificuldade+'</span><span>'+m.tipo+'</span><span>🪙 '+m.recompensaOuro+' ouro</span></div>'
        +'<div class="missao-objetivo">🎯 '+m.objetivo+'</div>'
        +'<p class="missao-historia">'+m.historia+'</p>'
        +'<div style="font-size:12px;margin:4px 0;">📊 '+prog.texto+'</div>'
        +(feita?'<small>✅ Concluída</small>':(prog.pronta?'<button class="btn-acao" onclick="reivindicarMissaoB01(\''+m.id+'\')">🎁 REIVINDICAR</button>':'<button class="btn-acao" disabled style="opacity:.45;">🔒 REIVINDICAR</button>'))
        +'</div>';
    });
    html+='<div class="missao-card missao-bonus">'
      +'<div class="missao-topo"><b>B1-BÔNUS RITUAL DA THOLL</b><span>🌀</span></div>'
      +'<div class="missao-tags"><span>Bônus</span><span>Ritual</span><span>Mini-torre</span></div>'
      +'<div class="missao-objetivo">🎯 Reúna os itens do ritual e abra a mini-torre</div>'
      +'<p class="missao-historia">A coroa não é troféu, é chave. Com o núcleo, as pedras e as ervas, Ratatosk desenha o círculo na lama e a porta da Mãe aparece onde antes só tinha charco.</p>'
      +'<div style="font-size:12px;margin:6px 0;">As peças do ritual são reveladas pelas missões do Charco. Deposite na porta.</div>'
      +'<button class="btn-acao" style="width:100%;" onclick="abrirMiniTorreB01NaArvore()">🌀 ABRIR MINI-TORRE</button>'
      +'</div>';
  }
  box.innerHTML=html;
}
function reivindicarMissaoB01(id){
  var m=MISSOES_B01.find(function(x){return x.id===id;}); if(!m) return;
  if((statusSkoll.missoesConcluidas||[]).indexOf(id)>=0){ mostrarNotificacao('Já reivindicada.'); return; }
  if(!progressoMissaoB01(m).pronta){ mostrarNotificacao('🔒 Objetivo ainda não cumprido: '+progressoMissaoB01(m).texto); return; }
  statusSkoll.missoesConcluidas.push(id); ganharOuro(m.recompensaOuro);
  mostrarNotificacao('📜 Missão concluída! +'+m.recompensaOuro+' Ouro.');
  if(typeof garantirBonusInventarioB01==='function') garantirBonusInventarioB01();
  renderizarMissoesB01();
}

/* ---------- ALQUIMIA B01: base ativa + receitas pra descobrir testando ---------- */
/* Sem item novo: so drop e consumivel que ja tem sprite. */
var RECEITAS_BASE_ALQUIMIA_B01=[
  {id:'base_hp25', ingredientes:[{id:'erva-cura',qtd:2}], produto:'pocao_hp_25'},
  {id:'base_mp25', ingredientes:[{id:'essencia-de-slime',qtd:2}], produto:'pocao_mp_25'},
  {id:'base_antidoto', ingredientes:[{id:'erva-cura',qtd:1},{id:'gel-vermelho',qtd:1}], produto:'antidoto'}
];
var RECEITAS_SECRETAS_ALQUIMIA_B01=[
  {id:'sec_hp50', ingredientes:['pedra-de-agua','essencia-de-slime'], produto:'pocao_hp_50'},
  {id:'sec_mp50', ingredientes:['pedra-de-fogo','gel-vermelho'], produto:'pocao_mp_50'},
  {id:'sec_bandagem', ingredientes:['folha-do-slime','erva-cura'], produto:'bandagem'},
  {id:'sec_hp75', ingredientes:['gel-rosa','erva-cura'], produto:'pocao_hp_75'},
  {id:'sec_mp75', ingredientes:['pedra-de-raio','essencia-de-slime'], produto:'pocao_mp_75'},
  {id:'sec_panaceia', ingredientes:['nucleo-de-slime','essencia-de-fogo'], produto:'panaceia'},
  {id:'sec_hp100', ingredientes:['nucleo-rosa','pedra-de-rosa'], produto:'pocao_hp_100'},
  {id:'sec_mp100', ingredientes:['nucleo-dourado','pedra-de-raio'], produto:'pocao_mp_100'}
];
var alquimiaSelecionadosB01=[];
function produtoAlquimiaB01(id){ return (typeof CONSUMIVEIS_LOJA_B01!=='undefined'?CONSUMIVEIS_LOJA_B01:[]).find(function(i){return i.id===id;}); }
function nomeItemAlquimiaB01(id){
  var it=(statusSkoll.inventario||[]).find(function(i){return i.id===id;});
  if(it) return it.nome;
  var p=produtoAlquimiaB01(id); if(p) return p.nome;
  if(typeof ITENS_B01!=='undefined'&&ITENS_B01[id]) return ITENS_B01[id].nome;
  return id;
}
function receitasDescobertasB01(){ statusSkoll.receitasDescobertas=statusSkoll.receitasDescobertas||[]; return statusSkoll.receitasDescobertas; }
function podeFazerReceitaB01(r){
  return r.ingredientes.every(function(ing){
    var id=typeof ing==='string'?ing:ing.id, q=typeof ing==='string'?1:ing.qtd;
    return qtdItem(id)>=q;
  });
}
function fazerReceitaAlquimiaB01(lista, idx){
  var r=(lista==='base'?RECEITAS_BASE_ALQUIMIA_B01:RECEITAS_SECRETAS_ALQUIMIA_B01)[idx];
  if(!r || !podeFazerReceitaB01(r)){ mostrarNotificacao('⚗️ Faltam ingredientes.'); return; }
  var prod=produtoAlquimiaB01(r.produto); if(!prod) return;
  r.ingredientes.forEach(function(ing){ removerItem(typeof ing==='string'?ing:ing.id, typeof ing==='string'?1:ing.qtd); });
  adicionarItem(prod,1);
  mostrarNotificacao('⚗️ Fez '+prod.nome+'!');
  if(typeof salvarJogo==='function') salvarJogo();
  renderizarAlquimiaB01();
}
function alternarIngredienteAlquimiaB01(id){
  var i=alquimiaSelecionadosB01.indexOf(id);
  if(i>=0) alquimiaSelecionadosB01.splice(i,1);
  else{
    if(alquimiaSelecionadosB01.length>=2){ mostrarNotificacao('⚗️ Só 2 ingredientes por teste.'); return; }
    alquimiaSelecionadosB01.push(id);
  }
  renderizarAlquimiaB01();
}
function testarCombinacaoAlquimiaB01(){
  if(alquimiaSelecionadosB01.length!==2){ mostrarNotificacao('⚗️ Escolhe 2 ingredientes pra testar.'); return; }
  var sel=alquimiaSelecionadosB01.slice().sort().join('+');
  var r=RECEITAS_SECRETAS_ALQUIMIA_B01.find(function(x){return x.ingredientes.slice().sort().join('+')===sel;});
  alquimiaSelecionadosB01.forEach(function(id){ removerItem(id,1); });
  alquimiaSelecionadosB01=[];
  if(r){
    var prod=produtoAlquimiaB01(r.produto);
    if(receitasDescobertasB01().indexOf(r.id)<0) receitasDescobertasB01().push(r.id);
    if(prod) adicionarItem(prod,1);
    mostrarNotificacao('🎉 Receita descoberta: '+(prod?prod.nome:r.produto)+'!');
  }else{
    mostrarNotificacao('💨 Falhou... os ingredientes se perderam.');
  }
  if(typeof salvarJogo==='function') salvarJogo();
  renderizarAlquimiaB01();
}
function linhaReceitaAlquimiaB01(r, lista, idx){
  var prod=produtoAlquimiaB01(r.produto);
  var chips=r.ingredientes.map(function(ing){
    var id=typeof ing==='string'?ing:ing.id, q=typeof ing==='string'?1:ing.qtd;
    var tenho=qtdItem(id); var ok=tenho>=q;
    var it=(typeof ITENS_B01!=='undefined')?ITENS_B01[id]:null;
    return '<span class="alq-chip" style="color:'+(ok?'#8ee06a':'#ff8a80')+';">'+(it&&it.icone?'<img src="'+it.icone+'" style="width:16px;height:16px;object-fit:contain;" onerror="this.style.display=\'none\'">':'')
      +nomeItemAlquimiaB01(id)+' '+Math.min(tenho,q)+'/'+q+'</span>';
  }).join('');
  var pode=podeFazerReceitaB01(r);
  return '<div class="alq-receita" style="border:1px solid '+(pode?'#7cb342':'#444')+';">'
    +'<div class="icone-slot">'+(prod&&prod.icone?'<img src="'+prod.icone+'" style="width:44px;height:44px;object-fit:contain;" onerror="this.style.display=\'none\'">':'🧪')+'</div>'
    +'<div style="flex:1;"><b>'+(prod?prod.nome:r.produto)+'</b><br>'+chips+'</div>'
    +'<button class="btn-acao" '+(pode?'style="background:#7cb342;color:#111;font-weight:bold;"':'disabled style="opacity:.4;"')+' onclick="fazerReceitaAlquimiaB01(\''+lista+'\','+idx+')">⚗️ Fazer</button></div>';
}
function renderizarAlquimiaB01(){
  var box=document.getElementById('alquimia-conteudo'); if(!box) return;
  var descobertas=receitasDescobertasB01();
  var materiais=(statusSkoll.inventario||[]).filter(function(it){return it.tipo==='material' || (!produtoAlquimiaB01(it.id) && it.tipo!=='equip');});
  var html='<h3 style="text-align:center;color:#f39c12;">⚗️ ALQUIMIA</h3>'
    +'<p style="text-align:center;"><small>Receitas base já ativas. O resto tu descobre testando 2 ingredientes.<br>⚠️ Teste que falha perde os 2 ingredientes.</small></p>'
    +'<div class="alq-titulo">🧪 Receitas Base</div>'
    +RECEITAS_BASE_ALQUIMIA_B01.map(function(r,i){return linhaReceitaAlquimiaB01(r,'base',i);}).join('')
    +'<div class="alq-titulo">🔮 Descobertas '+descobertas.length+'/'+RECEITAS_SECRETAS_ALQUIMIA_B01.length+'</div>';
  var achadas=RECEITAS_SECRETAS_ALQUIMIA_B01.map(function(r,i){return {r:r,i:i};}).filter(function(x){return descobertas.indexOf(x.r.id)>=0;});
  html+=achadas.length?achadas.map(function(x){return linhaReceitaAlquimiaB01(x.r,'sec',x.i);}).join(''):'<p><small>Nenhuma ainda. Testa combinações abaixo 👇</small></p>';
  html+=''+'<div class="alq-titulo">🧫 Testar combinação ('+alquimiaSelecionadosB01.length+'/2)</div>'
    +'<div style="display:flex;gap:8px;align-items:center;margin:6px 0;">'+[0,1].map(function(i){ var id=alquimiaSelecionadosB01[i]; var it=id&&typeof ITENS_B01!=='undefined'?ITENS_B01[id]:null; return '<div class="alq-slot'+(id?' cheio':'')+'">'+(id?((it&&it.icone?'<img src="'+it.icone+'" style="width:34px;height:34px;object-fit:contain;" onerror="this.style.display=\'none\'">':'')+'<b>'+nomeItemAlquimiaB01(id)+'</b>'):'Ingrediente '+(i+1))+'</div>'+(i===0?'<b style="font-size:18px;">+</b>':''); }).join('')+'</div>';
  if(!materiais.length) html+='<p><small>Sem material no inventário. Farmar slime primeiro.</small></p>';
  html+='<div style="display:flex;flex-wrap:wrap;gap:6px;">'+materiais.map(function(it){
    var sel=alquimiaSelecionadosB01.indexOf(it.id)>=0;
    return '<button class="btn-acao" style="'+(sel?'outline:2px solid #f39c12;':'')+'" onclick="alternarIngredienteAlquimiaB01(\''+it.id+'\')">'
      +(it.icone?'<img src="'+it.icone+'" style="width:22px;height:22px;object-fit:contain;vertical-align:middle;" onerror="this.style.display=\'none\'"> ':'')
      +it.nome+' x'+(it.qtd||1)+'</button>';
  }).join('')+'</div>'
    +'<div style="text-align:center;margin-top:10px;"><button class="btn-acao" onclick="testarCombinacaoAlquimiaB01()">⚗️ Testar combinação</button></div>';
  box.innerHTML=html;
}
document.addEventListener('click',function(e){
  if(e.target && e.target.getAttribute && e.target.getAttribute('data-aba')==='Alquimia') setTimeout(renderizarAlquimiaB01,50);
});
