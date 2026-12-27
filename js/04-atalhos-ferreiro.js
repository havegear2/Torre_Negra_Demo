/* 04-atalhos-ferreiro.js — B01 ONLY | Parte 05 — Ferreiro, só 5 equipamentos B01. */
var EQUIPS_B01=['coroa-slime','reliquia-slime','anel-gosma','amuleto-slime-mae','garra-slime'];
function equiparItemB01(id){
  if(!statusSkoll.equipado) statusSkoll.equipado={arma:null,armadura:null,escudo:null,colar:null,anel:null,capacete:null};
  var item=(typeof itemEquipB01==='function')?itemEquipB01(id):ITENS_B01[id]; if(!item||item.tipo!=='equip') return;
  if(item.lvMin && statusSkoll.lv<item.lvMin){ if(typeof tocarSom==='function') tocarSom('erro'); mostrarNotificacao('🔒 '+item.nome+' precisa Lv '+item.lvMin+' (tu tá Lv '+statusSkoll.lv+').'); return; }
  if(!temItem(id,1)){ mostrarNotificacao('Você não tem esse item.'); return; }
  removerItem(id,1);
  var slot=item.slot; var atual=statusSkoll.equipado[slot];
  if(atual) adicionarItem(itemEquipB01(atual),1);
  statusSkoll.equipado[slot]=id; aplicarHpEquipB01();
  if(typeof tocarSom==='function') tocarSom('equipar'); mostrarNotificacao('⚔️ Equipado: '+item.nome);
  atualizarHUD();
}
function desequiparItemB01(slot){
  var id=statusSkoll.equipado[slot]; if(!id) return;
  statusSkoll.equipado[slot]=null; aplicarHpEquipB01(); adicionarItem(itemEquipB01(id),1);
  mostrarNotificacao('Desequipado: '+itemEquipB01(id).nome);
}
function bonusEquipadoB01(){
  var b={ataque:0,defesa:0,regenHP:0,regenMP:0,hpMaxPct:0,danoPct:0,bonusElemental:{},criticoPct:0,queimarPct:0,atordoarPct:0,bloquearPct:0,resistenciaElemental:{},regenHpPct:0,regenMpPct:0,danoVenenoPct:0};
  Object.keys(statusSkoll.equipado||{}).forEach(function(s){ var id=statusSkoll.equipado[s]; var it=id?itemEquipB01(id):null; if(it){ b.ataque+=(it.ataque||0); b.defesa+=(it.defesa||0); b.regenHP+=(it.regenHP||0); b.regenMP+=(it.regenMP||0); b.hpMaxPct+=(it.hpMaxPct||0); b.danoPct+=(it.danoPct||0); b.criticoPct+=(it.criticoPct||0); b.queimarPct+=(it.queimarPct||0); b.atordoarPct+=(it.atordoarPct||0); b.bloquearPct+=(it.bloquearPct||0); b.regenHpPct+=(it.regenHpPct||0); b.regenMpPct+=(it.regenMpPct||0); b.danoVenenoPct+=(it.danoVenenoPct||0); if(it.elemento&&it.resistenciaElementalPct) b.resistenciaElemental[it.elemento]=(b.resistenciaElemental[it.elemento]||0)+it.resistenciaElementalPct; if(it.elemento&&it.bonusElementalPct) b.bonusElemental[it.elemento]=(b.bonusElemental[it.elemento]||0)+it.bonusElementalPct; } });
  return b;
}

function aplicarHpEquipB01(){
  var old=statusSkoll._hpEquip||0; var base=statusSkoll.hpMax-old;
  var pct=bonusEquipadoB01().hpMaxPct||0; var novo=Math.round(base*pct/100);
  statusSkoll.hpMax=base+novo; statusSkoll._hpEquip=novo;
  statusSkoll.hp=Math.min(statusSkoll.hpMax,Math.max(1,statusSkoll.hp+(novo-old)));
}
/* BLOCO 7: Ferreiro le os 50 equipamentos do banco, emoji sem img */
var filtroFerreiroB01='arma';
function filtrarFerreiroB01(slot){ filtroFerreiroB01=slot; renderizarFerreiroB01(); }
function comprarEquipB01(id){
  var item=EQUIPAMENTOS_FERREIRO_B01.find(function(e){return e.id===id;}); if(!item) return;
  if(statusSkoll.ouro<item.preco){ if(typeof tocarSom==='function') tocarSom('erro'); mostrarNotificacao('🪙 Sem ouro! Precisa de '+item.preco+'.'); return; }
  if(!adicionarItem(item,1)) return;
  statusSkoll.ouro-=item.preco;
  if(typeof tocarSom==='function'){ tocarSom('moeda'); tocarSom('ferreiro'); } mostrarNotificacao('🔨 Comprou: '+item.emoji+' '+item.nome+' (-'+item.preco+' ouro). Equipa pelo Inventário.');
  if(typeof salvarJogo==='function') salvarJogo();
  atualizarHUD(); renderizarFerreiroB01();
}
function venderEquipB01(id){
  var item=EQUIPAMENTOS_FERREIRO_B01.find(function(e){return e.id===id;}); if(!item) return;
  if(!temItem(id,1)){ mostrarNotificacao('Não tem esse item na mochila.'); return; }
  var valor=Math.floor(item.preco/2);
  removerItem(id,1); statusSkoll.ouro+=valor;
  if(typeof tocarSom==='function') tocarSom('moeda'); mostrarNotificacao('💰 Vendeu: '+item.nome+' (+'+valor+' ouro)');
  if(typeof salvarJogo==='function') salvarJogo();
  atualizarHUD(); renderizarFerreiroB01();
}
function renderizarFerreiroB01(){
  var box=document.getElementById('ferreiro-conteudo'); if(!box) return;
  var cats=[['arma','⚔️ Arma'],['armadura','🛡️ Armadura'],['escudo','🛡️ Escudo'],['colar','📿 Colar'],['anel','💍 Anel']];
  var abas=cats.map(function(c){ return '<button class="btn-acao'+(filtroFerreiroB01===c[0]?' aba-ativa':'')+'" onclick="filtrarFerreiroB01(\''+c[0]+'\')">'+c[1]+'</button>'; }).join('');
  var coresLinha={'Neutro':'#555','Elemental':'#6a5acd','Neutra':'#555','Thunder':'#6a5acd','Berserker':'#b03a2e','Guardião':'#7d6608','Escudo':'#555','Colar':'#555','Anel':'#555'};
  var emojiLinha={'Neutro':'🐾','Elemental':'✨','Neutra':'🐾','Thunder':'⚡','Berserker':'🔥','Guardião':'🪨'};
  var corTier={'T00':'#b08d57','T01':'#cfd8dc','T02':'#ffd54f'};
  var linhaAtual='';
  var cards=EQUIPAMENTOS_FERREIRO_B01.filter(function(e){return e.slot===filtroFerreiroB01;}).map(function(item){
    var tenho=temItem(item.id,1);
    var equipado=statusSkoll.equipado[item.slot]===item.id;
    var partes=(item.desc||'').split(' '); var tier=((item.desc||'').match(/T0\d/)||[''])[0]||(item.elemento?'ELEM':''); var linha=item.elemento?((item.slot==='arma'||item.slot==='armadura')?partes[0]:'Elemental'):(item.slot==='escudo'?'Escudo':'Neutro');
    var cab='';
    if(linha!==linhaAtual){ linhaAtual=linha; cab='<div class="ferreiro-linha" style="grid-column:1/-1;background:'+(coresLinha[linha]||'#555')+'44;border-left:4px solid '+(coresLinha[linha]||'#888')+';">'+(emojiLinha[linha]||'⚔️')+' '+linha+'</div>'; }
    var bonus=(item.ataque?'+'+item.ataque+' ATK ':'')+(item.defesa?'+'+item.defesa+' DEF ':'')+(item.danoPct?'+'+item.danoPct+'% Dano ':'')+(item.bonusElementalPct?'+'+item.bonusElementalPct+'% '+item.elemento+' ':'')+(item.criticoPct?'+'+item.criticoPct+'% Crít ':'')+(item.queimarPct?'+'+item.queimarPct+'% Queimar ':'')+(item.atordoarPct?'+'+item.atordoarPct+'% Atordoar ':'')+(item.resistenciaElementalPct?'+'+item.resistenciaElementalPct+'% Resist. '+item.elemento+' ':'')+(item.bloquearPct?'+'+item.bloquearPct+'% Bloquear ':'')+(item.regenHpPct?'Regen '+item.regenHpPct+'% HP/turno ':'')+(item.regenMpPct?'Regen '+item.regenMpPct+'% MP/turno ':'')+(item.danoVenenoPct?'+'+item.danoVenenoPct+'% Veneno ':'')+(item.regenHP?'+'+item.regenHP+' HP/turno ':'')+(item.regenMP?'+'+item.regenMP+' MP/turno ':'')+(item.hpMaxPct?'+'+item.hpMaxPct+'% HP máx':'');
    var acao=equipado?'<button disabled style="background:#7cb342;">✅ Equipado</button>'
      :(tenho?'<button onclick="equiparItemB01(\''+item.id+'\');renderizarFerreiroB01();">⚔️ Equipar</button>':'')
       +'<button onclick="comprarEquipB01(\''+item.id+'\')">🪙 '+item.preco+'</button>'
       +(tenho?'<button onclick="venderEquipB01(\''+item.id+'\')" style="background:#666;color:#fff;">Vender '+Math.floor(item.preco/2)+'</button>':'');
    return cab+'<div class="loja-card'+(equipado?' equipado':'')+(statusSkoll.ouro<item.preco&&!tenho?' sem-ouro':'')+'" style="border:1px solid '+(corTier[tier]||'#8a8a8a')+';width:auto;box-sizing:border-box;">'
      +(tier?'<span class="tier" style="background:'+(corTier[tier]||'#888')+';">'+tier+'</span>':'')
      +'<div class="icone-slot">'+(item.icone?'<img src="'+item.icone+'" onerror="this.outerHTML=\'<span style=font-size:40px>'+item.emoji+'</span>\'">':'<span style="font-size:40px;">'+item.emoji+'</span>')+'</div>'
      +'<b>'+item.nome+'</b><span class="bonus">'+bonus+'</span>'
      +(item.lvMin&&item.lvMin>1?'<small class="'+(statusSkoll.lv<item.lvMin?'lv-chip':'')+'">🔒 Lv '+item.lvMin+'</small>':'')
      +(tenho&&!equipado?'<span class="tag-mochila">🎒 Na mochila</span>':'')
      +acao+'</div>';
  }).join('');
  box.innerHTML='<h3 style="text-align:center;color:#f39c12;">🔨 FERREIRO — Comprar/Vender</h3>'
    +'<div class="stats-linha">🪙 Ouro: <b>'+statusSkoll.ouro+'</b> &nbsp; 🎒 Inventário: '+(statusSkoll.inventario||[]).length+'/'+maxInventarioAtual()+'</div>'
    +'<div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;margin:6px 0;">'+abas+'</div>'
    +'<div class="loja-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;align-items:stretch;">'+cards+'</div>'
    +'<p style="font-size:12px;opacity:.8;text-align:center;">Comprou, equipa aqui ou pelo Inventário. Venda vale metade do preço.</p>';
}
