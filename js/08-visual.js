/* 08-visual.js — B01 ONLY | Parte 05 — Status JOGAVEL p/ teste. */
/* Sem innerHTML com HTML: tudo via DOM, para o VS Code nao confundir aspas. */
function elB01(tag, texto, estilo){
  var e=document.createElement(tag);
  if(texto!==undefined && texto!==null) e.textContent=texto;
  if(estilo) for(var k in estilo) e.style[k]=estilo[k];
  return e;
}
function btnB01(texto, fn){
  var b=document.createElement("button");
  b.textContent=texto;
  b.style.cssText="padding:8px 10px;border-radius:8px;border:1px solid #8a8a8a;background:#5c5c5c;color:#fff;font-weight:bold;cursor:pointer;";
  b.onclick=fn;
  return b;
}
/* BLOCO 3: ficha + eixo de evolucao (referencia versao completa) */
function formaAtualSkoll(){
  if(statusSkoll.lv>=21) return 3;
  if(statusSkoll.lv>=15) return 2;
  if(statusSkoll.lv>=8) return 1;
  return 0;
}
function spriteFormaSkoll(forma){
  var pasta='img/img evolução/';
  if(forma===0) return pasta+'Skoll.base.webp';
  /* nomes reais da pasta: elemento + Formar/Forma + numero */
  var arquivos={
    'berserker':['Fogo-Formar01','Fogo-Formar02','Fogo-Formar03'],
    'fogo':['Fogo-Formar01','Fogo-Formar02','Fogo-Formar03'],
    'guardiao':['Terra-formar01','Terra-formar02','Terra-formar03'],
    'guardião':['Terra-formar01','Terra-formar02','Terra-formar03'],
    'terra':['Terra-formar01','Terra-formar02','Terra-formar03'],
    'thunder':['Agi-formar01','Agi-formar02','Agi-formar03'],
    'agi':['Agi-formar01','Agi-formar02','Agi-formar03'],
    'vento':['vento-formar01','vento-formar02','vento-formar03'],
    'grama':['grama-formar01','grama-formar02','grama-formar03'],
    'gelo':['Gelo-Forma01','Gelo-Forma02','Gelo-Forma03']
  };
  var linha=(statusSkoll.linha||'Base').toLowerCase();
  var lista=arquivos[linha];
  if(!lista) return pasta+'Skoll.png';
  return pasta+lista[forma-1]+'.png';
}
function escolherLinhaSkollB01(linha){
  if(statusSkoll.lv<8){ mostrarNotificacao('🔒 Evolução libera no Lv8.'); return; }
  if(statusSkoll.linha && statusSkoll.linha!=='Base'){ mostrarNotificacao('🧬 Linha já escolhida: '+statusSkoll.linha); return; }
  if(!confirm('Evoluir pra '+linha+'? Não dá pra trocar depois.')) return;
  statusSkoll.linha=linha; statusSkoll.forma='Forma 0'+formaAtualSkoll();
  mostrarNotificacao('🧬 Skoll evoluiu pra '+linha+' Forma 0'+formaAtualSkoll()+'!');
  if(typeof salvarJogo==='function') salvarJogo();
  if(typeof renderizarStatusB01==='function') renderizarStatusB01();
  atualizarSpriteSkollB01();
  if(typeof atualizarInterfaceBatalhaB01==='function'&&inimigoAtual) atualizarInterfaceBatalhaB01();
}

/* Modal Lv8: escolha da linha elemental */
function abrirModalEvolucaoB01(){
  if(statusSkoll.lv<8 || (statusSkoll.linha && statusSkoll.linha!=='Base')) return;
  if(document.getElementById('modal-evolucao')) return;
  var opcoes=[
    {linha:'Berserker',rotulo:'🔥 FOGO',cor:'#e74c3c',sub:'Berserker • FORÇA',img:'img/img evolução/Fogo-Formar01.png'},
    {linha:'Guardião',rotulo:'🌍 TERRA',cor:'#27ae60',sub:'Guardião • VIGOR',img:'img/img evolução/Terra-formar01.png'},
    {linha:'Thunder',rotulo:'⚡ ELETRICIDADE',cor:'#f1c40f',sub:'Thunder • AGILIDADE',img:'img/img evolução/Agi-formar01.png'}
  ];
  var botoes=opcoes.map(function(o){
    return '<button class="evo-opcao" style="border-color:'+o.cor+'" onclick="escolherLinhaModalB01(\''+o.linha+'\')">'
      +'<img src="'+o.img+'" onerror="this.style.display=\'none\'">'
      +o.rotulo+'<small>'+o.sub+'</small></button>';
  }).join('');
  var div=document.createElement('div'); div.id='modal-evolucao'; div.className='modal-evo-fundo';
  div.innerHTML='<div class="modal-evo"><h2>⚡ ESCOLHA SUA LINHA ELEMENTAL</h2>'
    +'<p>Skoll atingiu o Nível 8! Escolha sua classe. Cada carta é uma linha elemental diferente.</p>'
    +'<div class="evo-grade">'+botoes+'</div>'
    +'<small style="opacity:.7">Escolha definitiva, não dá pra trocar depois.</small></div>';
  document.body.appendChild(div);
}
function escolherLinhaModalB01(linha){
  escolherLinhaSkollB01(linha);
  if(statusSkoll.linha===linha){ var m=document.getElementById('modal-evolucao'); if(m) m.remove(); }
}

function atualizarSpriteSkollB01(){
  if(window._spriteGolpeAte && Date.now()<window._spriteGolpeAte) return; /* pose do golpe em exibicao */
  var img=document.getElementById('sprite-skoll'); if(!img) return;
  var forma=(statusSkoll.linha&&statusSkoll.linha!=='Base')?Math.max(1,formaAtualSkoll()):formaAtualSkoll();
  var src=spriteFormaSkoll(forma);
  img.onerror=function(){ if(!this.dataset.f){ this.dataset.f='1'; this.src='img/img evolução/Skoll.png'; } else { this.style.display='none'; } };
  if(img.getAttribute('src')!==src) img.src=src;
  img.style.display='';
}
function fichaEixoSkollHTML(){
  var forma=formaAtualSkoll();
  var linha=statusSkoll.linha||'Base';
  var nomeForma=forma===0?'Base':(linha+'-0'+forma);
  var deus=(statusSkoll.deus&&statusSkoll.deus.nome)?statusSkoll.deus.nome:'—';
  var etapas=[
    {titulo:'BASE',sub:'Lv 1',forma:0},
    {titulo:linha+' FORMA 01',sub:'Lv 8',forma:1},
    {titulo:linha+' FORMA 02',sub:'Lv 15',forma:2},
    {titulo:linha+' FORMA 03',sub:'Lv 21',forma:3}
  ];
  var cards=etapas.map(function(e,i){
    var atual=e.forma===forma;
    var liberada=statusSkoll.lv>=[1,8,15,21][i];
    var estado=atual?'⭐ VOCÊ ESTÁ AQUI':(liberada?'✅ Liberada':'🔒 Lv '+[1,8,15,21][i]);
    return (i>0?'<div class="eixo-seta">→</div>':'')
      +'<div class="eixo-card'+(atual?' atual':'')+(liberada?'':' travada')+'">'
      +'<img src="'+spriteFormaSkoll(e.forma)+'" onerror="if(!this.dataset.f){this.dataset.f=1;this.src=\'img/img evolução/Skoll.png\';}else{this.outerHTML=\'🐺\';}">'
      +'<b>'+e.titulo+'</b><small>'+e.sub+'</small><small>'+estado+'</small></div>';
  }).join('');
  return '<div class="ficha-skoll"><img class="ficha-img" src="'+spriteFormaSkoll(forma)+'" onerror="if(!this.dataset.f){this.dataset.f=1;this.src=\'img/img evolução/Skoll.png\';}else{this.outerHTML=\'🐺\';}">'
    +'<div class="ficha-txt"><b>FICHA DO SKOLL ('+nomeForma+')</b><br><small>Linha: '+linha+' | Deus: '+deus+'<br>XP: '+statusSkoll.xp+' / '+statusSkoll.xpProximo+'</small></div>'
    +'<div class="ficha-lv">Lv. '+statusSkoll.lv+'</div></div>'
    +'<div class="eixo-box"><div class="eixo-titulo">🧬 EIXO DE EVOLUÇÃO DO SKOLL</div>'
    +'<small>Base → escolhe a classe no Lv 8 → fica mais forte no Lv 15 → forma final no Lv 21</small>'
    +'<div class="eixo-linha">'+cards+'</div>'
    +((statusSkoll.linha==='Base'||!statusSkoll.linha)?'<div class="eixo-explica"><b>'+(statusSkoll.lv>=8?'🧬 ESCOLHE TUA LINHA':'🧬 LINHAS DO LV8')+'</b><br>'
      +['Berserker','Guardião','Thunder'].map(function(l){return '<button class="btn-acao" style="margin:3px;" onclick="escolherLinhaSkollB01(\''+l+'\')">'+l+'</button>';}).join('')
      +'<br><small>Berserker FORÇA/Fogo • Guardião VIGOR/Terra • Thunder AGILIDADE/Eletricidade</small></div>':'')
    +'<div class="eixo-explica"><b>'+(forma===0?'BASE':('FORMA 0'+forma+' — '+linha))+'</b><br>'
    +(forma===0?'No Lv 8 escolhe a classe: Berserker, Guardião ou Thunder.':forma===3?'Forma final da sua linha. Golpes finais desbloqueados.':'Próxima forma no Lv '+(forma===1?15:21)+'. O sprite muda a cada forma.')
    +'<br><br><b>Como funciona:</b> Lv 1 Base → Lv 8 escolhe classe e vira Forma 01 → Lv 15 vira Forma 02 → Lv 21 vira Forma 03, a forma final.</div></div>';
}
/* BLOCO 5: zona de equipamento, 6 slots igual referencia do Ferreiro */
function itemEquipB01(id){
  if(!id) return null;
  if(ITENS_B01[id]) return ITENS_B01[id];
  var lista=(typeof EQUIPAMENTOS_FERREIRO_B01!=='undefined')?EQUIPAMENTOS_FERREIRO_B01:[];
  return lista.find(function(e){return e.id===id;})||null;
}
function clicarSlotEquipB01(slot){
  if(statusSkoll.equipado[slot]){
    if(typeof desequiparItemB01==='function') desequiparItemB01(slot);
    if(typeof salvarJogo==='function') salvarJogo();
    renderizarStatus();
  } else {
    mudarAba('Inventario',null);
    if(typeof renderizarSlotsInventario==='function') renderizarSlotsInventario();
    mostrarNotificacao('🎒 Slot vazio: escolhe o equipamento na tua bag.');
  }
}
function zonaEquipHTML(){
  var slots=[
    ['arma','ARMA','🗡️','Espadas, garras, machados, livros'],
    ['armadura','ARMADURA','🛡️','Peitorais e armaduras'],
    ['escudo','ESCUDO','🛡️','Só Terra'],
    ['colar','CORDÃO','📿','Cordões e colares'],
    ['anel','ANEL','💍','Anéis'],
    ['capacete','CAPACETE','⛑️','Elmos e chapéus']
  ];
  var cheios=slots.filter(function(s){return statusSkoll.equipado[s[0]];}).length;
  var cards=slots.map(function(s){
    var item=itemEquipB01(statusSkoll.equipado[s[0]]);
    var badge=item?'<span class="slot-badge cheio">EQUIPADO</span>':'<span class="slot-badge">VAZIO</span>';
    var icone=item&&item.icone?'<img src="'+item.icone+'" onerror="this.outerHTML=\''+s[2]+'\'">':'<div class="slot-emoji">'+s[2]+'</div>';
    var nome=item?item.nome:s[1].charAt(0)+s[1].slice(1).toLowerCase();
    var partes=item?[item.ataque?'+'+item.ataque+' ATK':'',item.defesa?'+'+item.defesa+' DEF':'',item.danoPct?'+'+item.danoPct+'% Dano':'',item.bonusElementalPct?'+'+item.bonusElementalPct+'% '+item.elemento:'',item.criticoPct?'+'+item.criticoPct+'% Crítico':'',item.queimarPct?'+'+item.queimarPct+'% Queimar':'',item.atordoarPct?'+'+item.atordoarPct+'% Atordoar':'',item.hpMaxPct?'+'+item.hpMaxPct+'% HP máx':'',item.regenHP?'+'+item.regenHP+' Regen HP':'',item.regenMP?'+'+item.regenMP+' Regen MP':''].filter(Boolean).join(' / '):'';
    var detalhe=item?(partes+'<br>Toque para desequipar'):s[3]+'<br>Toque para abrir a bag';
    return '<div class="slot-card'+(item?' cheio':'')+'" onclick="clicarSlotEquipB01(\''+s[0]+'\')">'
      +'<div class="slot-topo"><small>'+s[1]+'</small>'+badge+'</div>'+icone
      +'<b>'+nome+'</b><small>'+detalhe+'</small></div>';
  }).join('');
  return '<div class="secao-titulo">🎒 Equipamento <small style="float:right;color:#fff;">'+cheios+' / 6 slots</small></div>'
    +'<div class="slot-grid">'+cards+'</div>';
}
function renderizarFerreiroEquip(){
  var box=document.getElementById('ferreiro-equip'); if(!box) return;
  box.innerHTML=zonaEquipHTML();
}
var STATUS_SUB_B01='personagem';
function mudarSubStatusB01(sub){ STATUS_SUB_B01=sub; renderizarStatus(); }

function poderHTML(){
  var b=bonusEquipadoB01(); var bd=(typeof buffDeusB01==='function')?buffDeusB01():{attrPct:{},danoPct:0};
  var ap=function(k){return (bd.attrPct&&bd.attrPct[k])||0;};
  var forEf=Math.round(statusSkoll.for*(1+ap('for')/100));
  var vigEf=Math.round(statusSkoll.vig*(1+ap('vig')/100));
  var atk=forEf+b.ataque;
  var multDano=(1+(bd.danoPct||0)/100)*(1+(b.danoPct||0)/100);
  var dano100=Math.round(atk*2*multDano);
  var crit=((bd.critico||0)+(b.criticoPct||0)+Math.max(0,(statusSkoll.sor||10)-10)*0.3);
  var linhas=[];
  linhas.push('⚔️ <b>ATK '+atk+'</b> = FOR '+statusSkoll.for+(ap('for')?' +'+ap('for')+'% deus → '+forEf:'')+' + equip '+b.ataque);
  linhas.push('💥 <b>Dano golpe 100% ~'+dano100+'</b>'+(bd.danoPct?' · +'+bd.danoPct+'% deus':'')+(b.danoPct?' · +'+b.danoPct+'% equip':'')+(Object.keys(b.bonusElemental||{}).map(function(e){return ' · +'+b.bonusElemental[e]+'% '+e+' (equip)';}).join(''))+(bd.elementoPct?' · +'+bd.elementoPct+'% '+bd.elemento+' (deus)':''));
  linhas.push('🛡️ <b>DEF -'+(Math.round(vigEf*0.5)+b.defesa)+' dano</b> = VIG '+statusSkoll.vig+(ap('vig')?' +'+ap('vig')+'% deus → '+vigEf:'')+' (-'+Math.round(vigEf*0.5)+') + equip '+b.defesa+(bd.menosDano?' · -'+bd.menosDano+'% dano recebido (deus)':''));
  if(crit>0) linhas.push('🎯 <b>Crítico '+crit.toFixed(1)+'%</b>'+(bd.critico?' · deus +'+bd.critico+'%':'')+(b.criticoPct?' · equip +'+b.criticoPct+'%':'')+((statusSkoll.sor||10)>10?' · SOR +'+(Math.max(0,statusSkoll.sor-10)*0.3).toFixed(1)+'%':''));
  if(bd.esquiva) linhas.push('🌬️ <b>Esquiva '+bd.esquiva+'%</b> (deus)');
  var regenHP=b.regenHP+(bd.curaTurno||0), regenMP=b.regenMP;
  if(regenHP||regenMP) linhas.push('💚 <b>Regen +'+regenHP+' HP / +'+regenMP+' MP</b> por turno'+(bd.curaTurno?' (deus +'+bd.curaTurno+' HP)':''));
  if(b.hpMaxPct||bd.hpMaxPct) linhas.push('❤️ <b>HP máx +'+((b.hpMaxPct||0)+(bd.hpMaxPct||0))+'%</b>'+(b.hpMaxPct?' · equip +'+b.hpMaxPct+'%':'')+(bd.hpMaxPct?' · deus +'+bd.hpMaxPct+'%':''));
  if(bd.mpMaxPct) linhas.push('🔵 <b>MP máx +'+bd.mpMaxPct+'%</b> (deus)');
  if(bd.xpPct) linhas.push('⭐ <b>XP +'+bd.xpPct+'%</b> (deus)');
  var extras=[]; if(b.queimarPct||bd.queimar)extras.push('🔥 Queimar '+((b.queimarPct||0)+(bd.queimar||0))+'%');
  if(b.atordoarPct)extras.push('🪨 Atordoar '+b.atordoarPct+'%'); if(bd.congelar)extras.push('❄️ Congelar '+bd.congelar+'%');
  if(extras.length) linhas.push(extras.join(' · '));
  var deus=(statusSkoll.deus&&statusSkoll.deus.nome)?('🙏 <b>'+statusSkoll.deus.nome+' Nv'+statusSkoll.deus.fe+'</b>'):'🙏 Sem deus — escolhe na aba DEUSES';
  var bc=(typeof buffCabanaAtual==='function')?buffCabanaAtual():null;
  if(bc) linhas.push('🏕️ <b>Buff da cabana:</b> '+(bc.nome||bc.id)+' ('+bc.batalhasRestantes+' batalhas)');
  if(statusSkoll.envenenado) linhas.push('☣️ <b>ENVENENADO</b> -'+statusSkoll.envenenado.dano+' HP/turno ('+statusSkoll.envenenado.turnos+' turnos)');
  return '<div class="secao-titulo">📊 Poder — de onde vem cada número</div><div style="background:#0006;border-radius:8px;padding:8px 10px;font-size:12px;line-height:1.7;text-align:left;">'
    +deus+'<br>'+linhas.join('<br>')+'</div>';
}
function renderizarStatus(){
  if(typeof garantirPontosB01==='function') garantirPontosB01();
  var box=document.getElementById("status-conteudo"); if(!box) return;
  var b=(typeof bonusEquipadoB01==="function")?bonusEquipadoB01():{ataque:0,defesa:0,regenHP:0,regenMP:0};
  var attrs=[["for","💪 FOR","dano FOR"],["vig","🛡️ VIG","defesa"],["agi","⚡ AGI","dano AGI"],["int","🧠 INT","dano INT"],["sab","📖 SAB","dano SAB"],["sor","🍀 SOR","crítico"]];
  var attrCells=attrs.map(function(a){
    return '<div class="attr-linha"><span>'+a[1]+' <b id="attr-valor-'+a[0]+'">'+statusSkoll[a[0]]+'</b> <small style="opacity:.65">'+a[2]+'</small></span>'
      +'<button onclick="aumentarAtributoB01(\''+a[0]+'\',-1)">−</button>'
      +'<button onclick="aumentarAtributoB01(\''+a[0]+'\',1)">+1</button></div>';
  });
  var attrsHTML=attrCells.join('');
  var subBotoes='<div style="display:flex;gap:6px;margin-bottom:8px;">'
    +'<button class="btn-acao" style="flex:1;'+(STATUS_SUB_B01==='personagem'?'':'opacity:.55;')+'" onclick="mudarSubStatusB01(\'personagem\')">🐺 PERSONAGEM</button>'
    +'<button class="btn-acao" style="flex:1;'+(STATUS_SUB_B01==='equipamentos'?'':'opacity:.55;')+'" onclick="mudarSubStatusB01(\'equipamentos\')">⚔️ EQUIPAMENTOS</button></div>';
  var conteudo='';
  if(STATUS_SUB_B01==='personagem'){
    conteudo='<div style="background:#2b2b2b;border:1px solid #666;border-radius:10px;padding:8px;margin:6px 0;">'
      +'<div style="text-align:center;padding:4px 0 8px;"><b>⚔️ Atributos</b><br>🎯 Pontos pra distribuir: <b id="pontos-distribuir">'+statusSkoll.pontos+'</b> &nbsp; 🙏 Pontos de Deus: <b>'+statusSkoll.pontosDeus+'</b> <small>(gasta na aba DEUSES)</small></div>'
      +'<div class="stats-grid">'
      +'<div>❤️ HP <b>'+statusSkoll.hp+'/'+statusSkoll.hpMax+'</b></div><div>🔵 MP <b>'+statusSkoll.mp+'/'+statusSkoll.mpMax+'</b></div>'
      +'<div>⭐ XP <b>'+statusSkoll.xp+'/'+statusSkoll.xpProximo+'</b></div><div>🪙 Ouro <b>'+statusSkoll.ouro+'</b></div>'
      +attrCells[0]+attrCells[1]+attrCells[2]+attrCells[3]+attrCells[4]+attrCells[5]
      +'</div>'
      +'<div style="text-align:center;padding-top:6px;">🏕️ Andar '+statusSkoll.andar+'/13 &nbsp; 🏆 '+statusSkoll.vitoriasTotal+' &nbsp; 💀 '+statusSkoll.mortesTotal+' &nbsp; 🌳 '+statusSkoll.fragmentos+'/'+MAX_FRAGMENTOS+'</div>'
      +'</div>'
      +'<div id="poder-status">'+poderHTML()+'</div>'
      +fichaEixoSkollHTML();
  } else {
    var bd=(typeof buffDeusB01==='function')?buffDeusB01():{attrPct:{},danoPct:0};
    var forEfetiva=Math.round(statusSkoll.for*(1+((bd.attrPct&&bd.attrPct.for)||0)/100));
    var vigEfetiva=Math.round(statusSkoll.vig*(1+((bd.attrPct&&bd.attrPct.vig)||0)/100));
    var atkFinal=forEfetiva+b.ataque;
    var danoBase=Math.round(atkFinal*2*(1+(bd.danoPct||0)/100));
    var deusTxt=(statusSkoll.deus&&statusSkoll.deus.nome)?('🙏 '+statusSkoll.deus.nome+' Nv'+statusSkoll.deus.fe):'🙏 Sem deus';
    conteudo=poderHTML()
      +zonaEquipHTML()
      +'<p style="font-size:12px;opacity:.8;text-align:center;">Toca num slot equipado pra desequipar. Slot vazio abre a bag do Inventário.</p>';
  }
  box.innerHTML=subBotoes+conteudo
    +'<div class="secao-titulo">🧪 Teste rápido</div><div class="teste-linha">'
    +'<button onclick="statusSkoll.hp=statusSkoll.hpMax;statusSkoll.mp=statusSkoll.mpMax;atualizarHUD();renderizarStatus()">💚 Curar</button>'
    +'<button onclick="ganharXP(100);renderizarStatus()">⭐ +100 XP</button>'
    +'<button onclick="ganharOuro(500);renderizarStatus()">🪙 +500</button>'
    +'<button onclick="mudarAba(\'Batalha\',null)">⚔️ Batalha</button></div>';
}
function atualizarSpriteInimigo(){ if(typeof atualizarInterfaceBatalhaB01==="function") atualizarInterfaceBatalhaB01(); }

function aumentarAtributoB01(chave,delta){
  if(typeof garantirPontosB01==='function') garantirPontosB01();
  if(delta>0){
    if(statusSkoll.pontos<=0){ mostrarNotificacao('🎯 Sem pontos. Sobe de level pra ganhar +3.'); return; }
    statusSkoll.pontos--; statusSkoll[chave]=(statusSkoll[chave]||10)+1;
  } else {
    if((statusSkoll[chave]||10)<=10){ mostrarNotificacao('Atributo já tá no base (10).'); return; }
    statusSkoll[chave]--; statusSkoll.pontos++;
  }
  if(typeof salvarJogo==='function') salvarJogo();
  if(typeof atualizarHUD==='function') atualizarHUD();
  /* Atualiza so os numeros, sem reconstruir a tela inteira (ficha/imagens) a cada clique */
  var elAttr=document.getElementById('attr-valor-'+chave); if(elAttr) elAttr.textContent=statusSkoll[chave];
  var elPontos=document.getElementById('pontos-distribuir'); if(elPontos) elPontos.textContent=statusSkoll.pontos;
  var elPoder=document.getElementById('poder-status'); if(elPoder) elPoder.innerHTML=poderHTML();
  if(!elAttr) renderizarStatus();
}
