/* 05-cabana-deuses.js — B01 ONLY | Parte 05 — Cabana andar 13 + Deuses. */
/* BLOCO 10: Cabana e lugar pos-Boss (andar 13): cura + save automatico + checkpoint */

/* ---------- BUFF DA CABANA: aleatorio, 3 batalhas, 1 por vez, libera apos lutar 5x ---------- */
var BUFFS_CABANA_B01=[
  {id:'forca', nome:'💪 Força da Fogueira', desc:'+20% FOR', attr:'for', pct:20},
  {id:'agilidade', nome:'⚡ Patas Leves', desc:'+20% AGI', attr:'agi', pct:20},
  {id:'vigor', nome:'🛡️ Couro Descansado', desc:'+20% VIG', attr:'vig', pct:20},
  {id:'intelecto', nome:'🧠 Mente Clara', desc:'+20% INT', attr:'int', pct:20},
  {id:'sabedoria', nome:'📖 Sonho de Ratatosk', desc:'+20% SAB', attr:'sab', pct:20},
  {id:'sorte', nome:'🍀 Trevo do Charco', desc:'+20% SOR', attr:'sor', pct:20},
  {id:'regen_hp', nome:'❤️ Caldo Quente', desc:'Regenera 8 HP por turno', regenHP:8},
  {id:'regen_mp', nome:'🔵 Chá de Ervas', desc:'Regenera 5 MP por turno', regenMP:5},
  {id:'imune_veneno', nome:'☣️ Antídoto Natural', desc:'Imune a veneno'}
];
function buffCabanaAtual(){
  var b=statusSkoll.buffCabana;
  return (b && b.batalhasRestantes>0) ? b : null;
}
function tentarBuffCabanaB01(){
  if(buffCabanaAtual()) return;
  if((statusSkoll.batalhasDesdeBuffCabana||0) < 5) return;
  var b=BUFFS_CABANA_B01[Math.floor(Math.random()*BUFFS_CABANA_B01.length)];
  statusSkoll.buffCabana=Object.assign({},b,{batalhasRestantes:3});
  statusSkoll.batalhasDesdeBuffCabana=0;
  mostrarNotificacao('🏕️ Buff da Cabana: '+b.nome+' ('+b.desc+') por 3 batalhas!');
}
function registrarBatalhaBuffCabanaB01(){
  statusSkoll.batalhasDesdeBuffCabana=(statusSkoll.batalhasDesdeBuffCabana||0)+1;
  var b=buffCabanaAtual();
  if(b){
    b.batalhasRestantes--;
    if(b.batalhasRestantes<=0){
      mostrarNotificacao('🏕️ Buff da Cabana acabou: '+b.nome);
      statusSkoll.buffCabana=null;
    }
  }
}
function textoBuffCabanaB01(){
  var b=buffCabanaAtual();
  if(b) return '🏕️ Buff ativo: <b>'+b.nome+'</b> ('+b.desc+') — faltam '+b.batalhasRestantes+' batalha(s)';
  var n=statusSkoll.batalhasDesdeBuffCabana||0;
  if(n>=5) return '🏕️ Buff da Cabana pronto! Descanse aqui pra receber um aleatório.';
  return '🏕️ Buff da Cabana: lute mais '+(5-n)+'x pra liberar ('+n+'/5)';
}
function entrarCabanaB01(){
  statusSkoll.hp=statusSkoll.hpMax; statusSkoll.mp=statusSkoll.mpMax;
  statusSkoll.checkpoint=13;
  statusSkoll.mortesSeguidas=0;
  if(typeof salvarJogo==='function') salvarJogo();
  mostrarNotificacao('🏕️ Cabana: HP/MP restaurados e jogo salvo.');
  tentarBuffCabanaB01();
  renderizarCabanaB01(); atualizarHUD();
  if(typeof mudarAba==='function') mudarAba('Cabana',null);
}
function renderizarCabanaB01(){
  var box=document.getElementById('cabana-conteudo'); if(!box) return;
  if(statusSkoll.andar!==13){
    box.innerHTML='<h3 style="text-align:center;color:#f39c12;">🏕️ CABANA</h3>'
      +'<p style="text-align:center;">A cabana fica depois do Ghor, no andar 13.<br>Você está no andar '+statusSkoll.andar+'/13.</p>';
    return;
  }
  box.innerHTML='<h3 style="text-align:center;color:#f39c12;">🏕️ CABANA — Descanso</h3>'
    +'<div style="position:relative;margin:6px 0;">'
    +'<img src="img/img recursos/Cabana-buff.jpg" style="width:100%;border-radius:10px;display:block;" onerror="this.style.display=\'none\'">'
    +'<img src="'+((typeof spriteFormaSkoll==='function')?spriteFormaSkoll((statusSkoll.linha&&statusSkoll.linha!=='Base')?Math.max(1,formaAtualSkoll()):formaAtualSkoll()):'img/img evolução/Skoll.png')+'" style="position:absolute;left:50%;bottom:4%;transform:translateX(-50%);width:38%;pointer-events:none;" onerror="if(!this.dataset.f){this.dataset.f=\'1\';this.src=\'img/img evolução/Skoll.png\';}else{this.style.display=\'none\';}">'
    +'</div>'
    +'<div class="stats-linha">❤️ HP '+statusSkoll.hp+'/'+statusSkoll.hpMax+' &nbsp; 🔵 MP '+statusSkoll.mp+'/'+statusSkoll.mpMax+'</div>'
    +'<p style="text-align:center;">✅ Curado &nbsp; 💾 Jogo salvo automaticamente<br>📍 Checkpoint: Cabana do Charco da Vida</p>'
    +'<div class="stats-linha">'+textoBuffCabanaB01()+'</div>'
    +'<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">'
    +'<button class="btn-acao" onclick="voltarFarmB01()">⬇️ Voltar pro andar 1 (farm)</button>'
    +'<button class="btn-acao" onclick="mudarAba(\'Cronicas\',null)">🌳 Crônicas / Mini-torre</button>'
    +'<button class="btn-acao" onclick="mudarAba(\'Loja\',null)">🛒 Loja</button></div>';
}
function voltarFarmB01(){
  statusSkoll.andar=1;
  if(typeof salvarJogo==='function') salvarJogo();
  mudarAba('Batalha',null); atualizarHUD();
  if(typeof iniciarLutaAndar==='function') iniciarLutaAndar();
}
function deusAtualB01(){
  if(!statusSkoll.deus) statusSkoll.deus={ nome:null, fe:0 };
  return DEUSES_B01.find(function(d){ return d.nome===statusSkoll.deus.nome || d.id===statusSkoll.deus.nome; }) || null;
}
function investirDeusB01(id){
  var deus=DEUSES_B01.find(function(d){return d.id===id;}); if(!deus) return;
  var atual=deusAtualB01();
  if(atual && atual.id!==id && statusSkoll.deus.fe>0){
    if(!confirm('Trocar de '+atual.nome+' Nv'+statusSkoll.deus.fe+' pra '+deus.nome+'? Perde os níveis investidos.')) return;
    statusSkoll.deus={ nome:null, fe:0 }; atual=null; recalcularBuffDeusMax();
  }
  if(statusSkoll.deus.fe>=5){ mostrarNotificacao('🙏 '+deus.nome+' já tá no Nv5 máximo.'); return; }
  if((statusSkoll.pontosDeus||0)<1){ mostrarNotificacao('🙏 Sem ponto de Deus. Ganha 1 a cada 3 leveis (Lv3, 6, 9...).'); return; }
  statusSkoll.pontosDeus--;
  statusSkoll.deus.nome=deus.nome;
  statusSkoll.deus.fe=(statusSkoll.deus.fe||0)+1;
  recalcularBuffDeusMax();
  mostrarNotificacao('🙏 '+deus.bencao+' Nv'+statusSkoll.deus.fe+': '+deus.niveis[statusSkoll.deus.fe-1]);
  if(typeof salvarJogo==='function') salvarJogo();
  atualizarHUD(); renderizarDeusesB01();
}
function escolherDeusB01(nome){ investirDeusB01(nome); }
function renderizarDeusesB01(){
  var box=document.getElementById('deuses-conteudo'); if(!box) return;
  var atual=deusAtualB01();
  var cards=DEUSES_B01.map(function(deus){
    var meu=atual && atual.id===deus.id;
    var nv=meu?statusSkoll.deus.fe:0;
    var prox=nv<5?deus.niveis[nv]:'Nv5 máximo';
    return '<div class="deus-card'+(meu?' meu-deus':'')+'">'
      +'<img src="'+deus.img+'" onerror="this.style.display=\'none\'">'
      +'<b>'+deus.nome+'</b><small>'+deus.titulo+' ['+deus.elemento+']</small>'
      +'<small><i>"'+deus.desc+'"</i></small>'
      +'<small>✨ '+deus.bencao+(nv?' — Nv'+nv+'/5':'')+'</small>'
      +(nv?'<small>Atual: '+deus.niveis[nv-1]+'</small>':'')
      +'<small>Próximo: '+prox+'</small>'
      +'<button onclick="investirDeusB01(\''+deus.id+'\')">'+(nv>=5?'✅ Nv5':(meu?'⬆️ Subir pra Nv'+(nv+1):'🙏 Seguir (1 ponto)'))+'</button></div>';
  }).join('');
  box.innerHTML='<h3 style="text-align:center;color:#f39c12;">🏛️ DEUSES</h3>'
    +'<div class="stats-linha">🙏 Pontos de Deus: <b>'+(statusSkoll.pontosDeus||0)+'</b> &nbsp; Deus atual: <b>'+(atual?atual.nome+' Nv'+statusSkoll.deus.fe:'Nenhum')+'</b></div>'
    +'<div class="deuses-grid">'+cards+'</div>'
    +'<p style="font-size:12px;opacity:.8;text-align:center;">1 ponto a cada 3 leveis. Trocar de deus perde os níveis investidos.</p>';
}

/* Buffs dos deuses funcionando (valores por nivel 1-5) */
function buffDeusB01(){
  var b={hpMaxPct:0,mpMaxPct:0,esquiva:0,escudoPct:0,reviver:0,xpPct:0,curaTurno:0,danoPct:0,critico:0,elemento:null,elementoPct:0,queimar:0,congelar:0,menosDano:0,mpDesconto:0,turnosExtras:0,raio:0,invencivel:0,attrPct:{}};
  var d=deusAtualB01(); var nv=statusSkoll.deus?statusSkoll.deus.fe:0;
  if(!d||nv<1) return b;
  var i=nv-1;
  if(d.id==='frigg'){ b.hpMaxPct=[5,10,15,20,30][i]; b.esquiva=[2,4,6,8,12][i]; b.escudoPct=[0,0,10,20,30][i]; b.reviver=nv>=5?25:0; }
  if(d.id==='odin'){ b.xpPct=[6,12,18,24,35][i]; b.attrPct.sab=[4,8,12,16,25][i]; b.mpMaxPct=[0,5,10,15,25][i]; b.mpDesconto=nv>=5?2:nv>=4?1:0; }
  if(d.id==='freyr'){ b.curaTurno=[4,8,12,16,25][i]; b.attrPct.vig=[3,6,9,12,18][i]; b.hpMaxPct=[0,0,5,10,20][i]; b.reviver=nv>=5?25:0; }
  if(d.id==='thor'){ b.danoPct=[5,10,15,20,30][i]; b.critico=[2,4,6,8,15][i]; b.elemento='Eletricidade'; b.elementoPct=[0,0,10,20,30][i]; b.raio=nv>=5?100:0; }
  if(d.id==='njordr'){ b.attrPct.agi=[5,10,15,20,30][i]; b.esquiva=[2,4,6,8,12][i]; b.turnosExtras=nv>=5?2:nv>=3?1:0; }
  if(d.id==='skadi'){ b.congelarChefe=nv>=5?1:0; b.attrPct.int=[5,10,15,20,30][i]; b.congelar=[2,4,6,8,15][i]; b.elemento='Gelo'; b.elementoPct=[0,0,10,20,30][i]; }
  if(d.id==='jord'){ b.attrPct.vig=[5,10,15,20,30][i]; b.hpMaxPct=[5,10,15,20,30][i]; b.menosDano=[0,0,5,10,20][i]; b.invencivel=nv>=5?1:0; }
  if(d.id==='surtr'){ b.queimarChefe=nv>=5?1:0; b.attrPct.for=[5,10,15,20,30][i]; b.queimar=[2,4,6,8,15][i]; b.elemento='Fogo'; b.elementoPct=[0,0,10,20,30][i]; }
  return b;
}
function recalcularBuffDeusMax(){
  var b=buffDeusB01();
  var old=statusSkoll.deusBonusAplicado||{hp:0,mp:0};
  statusSkoll.hpMax-=old.hp; statusSkoll.mpMax-=old.mp;
  var novo={hp:Math.round(statusSkoll.hpMax*b.hpMaxPct/100),mp:Math.round(statusSkoll.mpMax*b.mpMaxPct/100)};
  statusSkoll.hpMax+=novo.hp; statusSkoll.mpMax+=novo.mp;
  statusSkoll.hp=Math.min(statusSkoll.hpMax,Math.max(1,statusSkoll.hp+(novo.hp-old.hp)));
  statusSkoll.mp=Math.min(statusSkoll.mpMax,Math.max(0,statusSkoll.mp+(novo.mp-old.mp)));
  statusSkoll.deusBonusAplicado=novo;
}
