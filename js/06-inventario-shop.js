/* 06-inventario-shop.js — B01 ONLY | Inventário em grade + Loja completa (CONSUMIVEIS_LOJA_B01). */
function iconeItemB01(it){
  var base=(typeof ITENS_B01!=='undefined'&&ITENS_B01[it.id])||{};
  var ic=it.icone||base.icone;
  if(ic) return '<img src="'+ic+'" onerror="this.outerHTML=\'<span class=inv-emoji>🎒</span>\'">';
  var e=it.tipo==='equip'?'⚔️':(it.tipo&&it.tipo.indexOf('cura')===0)?'🧪':'🎒';
  return '<span class="inv-emoji">'+e+'</span>';
}
function qtdItemB01(id){
  var it=(statusSkoll.inventario||[]).find(function(x){return x.id===id;});
  return it?(it.qtd||1):0;
}
function renderizarSlotsInventario(){
  var grid=document.getElementById('grid-slots-inventario'); if(!grid) return;
  var inv=statusSkoll.inventario||[];
  var max=(typeof maxInventarioAtual==='function')?maxInventarioAtual():MAX_INVENTARIO;
  var html='<div style="margin:4px 0;font-weight:bold;">🎒 Inventário — '+inv.length+'/'+max+' espaços</div><div class="grid-inv">';
  for(var i=0;i<max;i++){
    var it=inv[i];
    if(it){
      var rotulo=it.tipo==='equip'?'EQUIPAR':(it.tipo&&it.tipo.indexOf('cura')===0)?'USAR':'MATERIAL';
      html+='<div class="slot-inv cheio" onclick="usarItemB01(\''+it.id+'\')">'+iconeItemB01(it)
        +'<small><b>'+it.nome+'</b></small><small>x'+(it.qtd||1)+' · '+rotulo+'</small></div>';
    } else {
      html+='<div class="slot-inv vazio"><span class="inv-emoji" style="opacity:.25;">·</span><small>vazio</small></div>';
    }
  }
  grid.innerHTML=html+'</div>';
}
function atualizarInventarioGrid(){ renderizarSlotsInventario(); }
function usarItemB01(id){
  var it=(statusSkoll.inventario||[]).find(function(x){return x.id===id;}); if(!it) return;
  var dados=(typeof ITENS_B01!=='undefined'&&ITENS_B01[id])||it;
  var tipo=dados.tipo||it.tipo, pct=dados.curaPct||it.curaPct||50;
  function erro(msg){ if(typeof tocarSom==='function') tocarSom('erro'); mostrarNotificacao(msg); }
  if(tipo==='cura_hp'||tipo==='cura_hp_50'){
    if(statusSkoll.hp>=statusSkoll.hpMax){ erro('❤️ HP já está cheio!'); return; }
    statusSkoll.hp=Math.min(statusSkoll.hpMax,statusSkoll.hp+Math.round(statusSkoll.hpMax*pct/100));
    removerItem(id,1); if(typeof tocarSom==='function') tocarSom('cura');
    mostrarNotificacao('🧪 +'+pct+'% HP'); if(typeof numeroFlutuanteB01==='function') numeroFlutuanteB01('skoll','+'+Math.round(statusSkoll.hpMax*pct/100),'cura');
  }
  else if(tipo==='cura_mp'||tipo==='cura_mp_50'){
    if(statusSkoll.mp>=statusSkoll.mpMax){ erro('🔵 MP já está cheio!'); return; }
    statusSkoll.mp=Math.min(statusSkoll.mpMax,statusSkoll.mp+Math.round(statusSkoll.mpMax*pct/100));
    removerItem(id,1); if(typeof tocarSom==='function') tocarSom('cura');
    mostrarNotificacao('🔵 +'+pct+'% MP'); if(typeof numeroFlutuanteB01==='function') numeroFlutuanteB01('skoll','+'+Math.round(statusSkoll.mpMax*pct/100)+' MP','cura');
  }
  else if(tipo==='cura_status'){
    if(!statusSkoll.envenenado){ erro('☣️ Você não está envenenado!'); return; }
    statusSkoll.envenenado=null; removerItem(id,1);
    if(typeof tocarSom==='function') tocarSom('cura');
    mostrarNotificacao('✨ Antídoto: veneno curado!'); if(typeof numeroFlutuanteB01==='function') numeroFlutuanteB01('skoll','✨ CURADO','cura');
  }
  else if(tipo==='equip'){ equiparItemB01(id); }
  else { mostrarNotificacao((dados.desc||it.desc||'Material guardado')+' — '+it.nome+' x'+(it.qtd||1)); return; }
  if(typeof salvarJogo==='function') salvarJogo();
  atualizarHUD(); renderizarSlotsInventario();
  if(typeof atualizarInterfaceBatalhaB01==='function') atualizarInterfaceBatalhaB01();
  if(typeof renderizarAtalhos==='function') renderizarAtalhos();
}
function renderizarLojaB01(){
  var box=document.getElementById('loja-conteudo'); if(!box) return;
  var lista=(typeof CONSUMIVEIS_LOJA_B01!=='undefined')?CONSUMIVEIS_LOJA_B01:[];
  var html='<h3>🛒 Loja — Charco da Vida</h3>'
    +'<p style="font-size:12px;opacity:.85;">🪙 Ouro: <b>'+statusSkoll.ouro+'</b> · ⚠️ Compre o antídoto ANTES da mini-torre, a loja trava lá dentro.</p>'
    +'<div class="loja-grid">';
  lista.forEach(function(it){
    var tenho=qtdItemB01(it.id), sem=statusSkoll.ouro<it.preco;
    var efeito=it.tipo==='cura_hp'?('Restaura '+it.curaPct+'% HP'):it.tipo==='cura_mp'?('Restaura '+it.curaPct+'% MP'):'Cura veneno';
    html+='<div class="loja-card'+(sem?' sem-ouro':'')+'"><div class="icone-slot">'+iconeItemB01(it)+'</div>'
      +'<b>'+it.nome+'</b><small>'+efeito+'</small>'
      +(tenho?'<span class="tag-mochila">🎒 tenho x'+tenho+'</span>':'<small>&nbsp;</small>')
      +'<button onclick="comprarItemLojaB01(\''+it.id+'\')">🪙 '+it.preco+'</button></div>';
  });
  box.innerHTML=html+'</div>';
}
function comprarItemLojaB01(id){
  var it=(typeof ITENS_B01!=='undefined'&&ITENS_B01[id])||null; if(!it) return;
  var preco=it.preco||50;
  if(statusSkoll.ouro<preco){
    if(typeof tocarSom==='function') tocarSom('erro');
    mostrarNotificacao('🪙 Sem ouro! Precisa de '+preco+', tu tem '+statusSkoll.ouro+'.'); return;
  }
  if(!adicionarItem(it,1)) return;
  statusSkoll.ouro-=preco;
  if(typeof tocarSom==='function') tocarSom('moeda');
  mostrarNotificacao('🛒 Comprou: '+it.nome+' (-'+preco+' ouro)');
  if(typeof salvarJogo==='function') salvarJogo();
  atualizarHUD(); renderizarLojaB01(); renderizarSlotsInventario();
}
function comprarPocaoB01(id){ comprarItemLojaB01(id); }

/* ---------- INVENTARIO RAPIDO: ATALHOS ---------- */
function garantirAtalhos(){ if(!Array.isArray(statusSkoll.atalhos)) statusSkoll.atalhos=[null,null,null,null]; return statusSkoll.atalhos; }
function atalhoItemUsavel(id){
  var cons=(typeof CONSUMIVEIS_LOJA_B01!=='undefined')?CONSUMIVEIS_LOJA_B01.find(function(c){return c.id===id;}):null;
  return !!(cons&&['cura_hp','cura_mp','cura_status'].indexOf(cons.tipo)>=0);
}
function itemInventarioPorId(id){ return (statusSkoll.inventario||[]).find(function(x){return x.id===id;})||null; }
function renderizarAtalhos(){
  var box=document.getElementById('atalhos-rapidos'); if(!box) return;
  var atalhos=garantirAtalhos();
  box.innerHTML=atalhos.map(function(id,i){
    var it=id?itemInventarioPorId(id):null;
    if(id&&!it){ atalhos[i]=null; id=null; }
    if(!it) return '<button class="atalho-slot" onclick="abrirPickerAtalho('+i+')">＋<small>Atalho '+(i+1)+'</small></button>';
    var cons=CONSUMIVEIS_LOJA_B01.find(function(c){return c.id===id;});
    var visual=cons&&cons.icone?'<img src="'+cons.icone+'" onerror="this.outerHTML=\'🧪\'">':'🧪';
    return '<button class="atalho-slot cheio" onclick="usarAtalho('+i+')" title="'+it.nome+'">'+visual+'<small>x'+(it.qtd||1)+'</small></button>';
  }).join('');
}
function abrirPickerAtalho(slot){
  var usaveis=(statusSkoll.inventario||[]).filter(function(it){return atalhoItemUsavel(it.id);});
  if(!usaveis.length){ mostrarNotificacao('🎒 Nenhum item usável no inventário!'); return; }
  var box=document.getElementById('atalhos-picker'); if(!box) return;
  box.style.display='';
  box.innerHTML='<div class="picker-titulo">Escolha o item pro Atalho '+(slot+1)+':</div>'
    +usaveis.map(function(it){
      var cons=CONSUMIVEIS_LOJA_B01.find(function(c){return c.id===it.id;});
      return '<button class="picker-item" onclick="definirAtalho('+slot+',\''+it.id+'\')"><img src="'+(cons?cons.icone:'')+'" onerror="this.outerHTML=\'🧪\'"> '+it.nome+' x'+(it.qtd||1)+'</button>';
    }).join('')
    +'<button class="picker-item" onclick="fecharPickerAtalho()">✖ Cancelar</button>';
}
function definirAtalho(slot,id){ garantirAtalhos()[slot]=id; fecharPickerAtalho(); renderizarAtalhos(); if(typeof salvarJogo==='function') salvarJogo(); }
function fecharPickerAtalho(){ var b=document.getElementById('atalhos-picker'); if(b){b.style.display='none';b.innerHTML='';} }
function usarAtalho(slot){
  var id=garantirAtalhos()[slot]; if(!id){ abrirPickerAtalho(slot); return; }
  usarItemB01(id); renderizarAtalhos();
}
