/* ============================================================
   TORRE NEGRA — 10-batalha.js — B01 ONLY | Parte 2
   Só: Divisão + Aura de Veneno + Esfera de Ácido.
   SEM Bomba de Fumaça, SEM Horda, SEM Tempestade, SEM Congelamento.
   SEM Engole, SEM Invoca filhote.
   Ligação mini-torre: fimDeLutaMiniTorreB01(true)
   ============================================================ */
var VERSAO_BATALHA_B01 = 'B01-ONLY-Parte2-15-12';
var COMBO_B01 = { passo:0, pronto:false, usado:false };
var batalhaB01 = { origem: 'torre', turno: 1, venenoTurnos: 0, dividiu: false, esferaProximo: 3 };

function clonarMob(m){
  var c = JSON.parse(JSON.stringify(m));
  c.hpMax = c.hp; c.mpMax = c.mp || 0;
  c.dividiu = false; c.turno = 1;
  return c;
}

function iniciarBatalhaB01(mob, origem){
  inimigoAtual = clonarMob(mob);
  batalhaB01 = { origem: origem || 'torre', turno: 1, venenoTurnos: 0, dividiu: false, esferaProximo: 3, queimas:0, buff:null, atordoado:0, paralisado:0, defInimigo:0, defInimigoTurnos:0, recargaDescanso:0, usadosUmaVez:{} };
  COMBO_B01={passo:0,pronto:false,usado:false}; atualizarOrbsCombo();
  if(typeof recalcularBuffDeusMax==='function') recalcularBuffDeusMax();
  var bd=(typeof buffDeusB01==='function')?buffDeusB01():{};
  batalhaB01.deus={escudo:Math.round(statusSkoll.hpMax*(bd.escudoPct||0)/100),turnosExtras:bd.turnosExtras||0,raio:bd.raio||0,reviver:bd.reviver||0,invencivel:bd.invencivel||0};
  atualizarInterfaceBatalhaB01();
  limparLogB01(); escreverLogB01('⚔️ Um ' + inimigoAtual.display + ' apareceu! (Andar ' + statusSkoll.andar + '/13)');
  if(typeof tocarSom === 'function') tocarSom('batalha');
}

function atualizarInterfaceBatalhaB01(){
  atualizarHUD();
  if(typeof atualizarSpriteSkollB01==='function') atualizarSpriteSkollB01();
  renderizarBotoesHabilidadeB01();
  if(typeof renderizarInvocacaoMaeB01==='function') renderizarInvocacaoMaeB01();
  if(typeof renderizarAtalhos==='function') renderizarAtalhos();
  atualizarOrbsCombo();
  var img = document.getElementById('sprite-inimigo');
  if(img){
    img.classList.remove('elem-fogo','elem-agua','elem-eletrico','elem-grama','mob-morre','mob-atingido','mob-ataca','mob-idle-slime','mob-idle-tholl');
    if(inimigoAtual){
      var src = inimigoAtual.sprite || '';
      if(src && !(window._mobGolpeAte && Date.now()<window._mobGolpeAte)){ img.src = src; img.style.display = ''; }
      var el=(inimigoAtual.elemento||'').toLowerCase();
      if(el.indexOf('fogo')>=0||el.indexOf('brasa')>=0) img.classList.add('elem-fogo');
      else if(el.indexOf('eletr')>=0||el.indexOf('raio')>=0) img.classList.add('elem-eletrico');
      else if(el.indexOf('água')>=0||el.indexOf('agua')>=0) img.classList.add('elem-agua');
      else if(el.indexOf('grama')>=0||el.indexOf('vento')>=0) img.classList.add('elem-grama');
      /* Idle diferente por família: slime espreme, Tholl balança */
      var nm=(inimigoAtual.nome||'').toLowerCase();
      if(nm.indexOf('slime')>=0) img.classList.add('mob-idle-slime');
      else if(nm.indexOf('tholl')>=0||nm.indexOf('king')>=0) img.classList.add('mob-idle-tholl');
    }
  }
  atualizarBarrasB01();
}

/* Única fonte da verdade para as barras HP/MP de Skoll e do inimigo */
function atualizarBarrasB01(){
  var pctHP = statusSkoll.hpMax ? Math.max(0, Math.min(100, statusSkoll.hp / statusSkoll.hpMax * 100)) : 0;
  var pctMP = statusSkoll.mpMax ? Math.max(0, Math.min(100, statusSkoll.mp / statusSkoll.mpMax * 100)) : 0;
  var bHpS = document.getElementById('barra-hp-skoll'); if(bHpS) bHpS.style.width = pctHP + '%';
  var bMpS = document.getElementById('barra-mp-skoll'); if(bMpS) bMpS.style.width = pctMP + '%';
  var nHpS = document.getElementById('barra-num-hp-skoll'); if(nHpS) nHpS.innerText = statusSkoll.hp + '/' + statusSkoll.hpMax;
  var nMpS = document.getElementById('barra-num-mp-skoll'); if(nMpS) nMpS.innerText = statusSkoll.mp + '/' + statusSkoll.mpMax;
  var nSkoll = document.getElementById('barra-nome-skoll'); if(nSkoll) nSkoll.innerText = '🐺 ' + (statusSkoll.nome || 'Skoll') + ' (Lv. ' + statusSkoll.lv + ')';
  if(inimigoAtual){
    var pctHpM = inimigoAtual.hpMax ? Math.max(0, Math.min(100, inimigoAtual.hp / inimigoAtual.hpMax * 100)) : 0;
    var pctMpM = inimigoAtual.mpMax ? Math.max(0, Math.min(100, inimigoAtual.mp / inimigoAtual.mpMax * 100)) : 0;
    var bHpM = document.getElementById('barra-hp-mob'); if(bHpM) bHpM.style.width = pctHpM + '%';
    var bMpM = document.getElementById('barra-mp-mob'); if(bMpM) bMpM.style.width = pctMpM + '%';
    var nHpM = document.getElementById('barra-num-hp-mob'); if(nHpM) nHpM.innerText = inimigoAtual.hp + '/' + inimigoAtual.hpMax;
    var nMpM = document.getElementById('barra-num-mp-mob'); if(nMpM) nMpM.innerText = inimigoAtual.mp + '/' + (inimigoAtual.mpMax || 0);
    var nMob = document.getElementById('barra-nome-mob'); if(nMob) nMob.innerText = '👾 ' + (inimigoAtual.display || 'Slime');
    var pMob = document.getElementById('barra-passiva-mob'); if(pMob) pMob.innerText = 'Passiva: ' + (inimigoAtual.passiva || '—');
    var pSkoll = document.getElementById('barra-passiva-skoll'); if(pSkoll) pSkoll.innerText = 'Linha: ' + linhaAtualSkollB01().nome + (formaAtualSkoll()?' Forma 0'+formaAtualSkoll():'');
  }
}

/* BLOCO BONUS: evolucoes — golpes por linha/forma */
function linhaAtualSkollB01(){
  var l=String(statusSkoll.linha||'Base').toLowerCase();
  if(l.indexOf('berserker')>=0||l.indexOf('fogo')>=0) return EVOLUCOES_SKOLL.berserker;
  if(l.indexOf('guard')>=0||l.indexOf('terra')>=0) return EVOLUCOES_SKOLL.guardiao;
  if(l.indexOf('thunder')>=0||l.indexOf('agi')>=0) return EVOLUCOES_SKOLL.thunder;
  return EVOLUCOES_SKOLL.base;
}
function golpesAtuaisSkollB01(){
  var linha=linhaAtualSkollB01();
  if(linha===EVOLUCOES_SKOLL.base) return linha.formas;
  var forma=Math.max(1,formaAtualSkoll());
  return linha.formas[forma-1];
}
function renderizarBotoesHabilidadeB01(){
  var golpes=golpesAtuaisSkollB01();
  var classesHab=['hab-fisico','hab-agil','hab-arcano','hab-cura','hab-defesa','hab-buff'];
  golpes.forEach(function(g,i){
    var b=document.getElementById('btn-hab-'+(i+1)); if(!b) return;
    classesHab.forEach(function(c){ b.classList.remove(c); });
    var cls='hab-buff';
    if(g.cura) cls='hab-cura';
    else if(g.attr==='for') cls='hab-fisico';
    else if(g.attr==='agi') cls='hab-agil';
    else if(g.attr==='int') cls='hab-arcano';
    else if(g.attr==='def') cls='hab-defesa';
    b.classList.add(cls);
    var detalhe=g.cura?('Cura '+g.cura+'% HP'):(g.pct?(g.pct+'% '+(g.attr==='def'?'DEF':g.attr.toUpperCase())+(g.hits?' x'+g.hits:'')):'Buff');
    b.innerHTML='0'+(i+1)+' '+g.nome.toUpperCase()+'<br><small>'+detalhe+' | '+g.mp+' MP</small>';
  });
}
function defesaSkollB01(){
  var bonus=(batalhaB01.buff&&batalhaB01.buff.buffDef)||0;
  return Math.round((5+statusSkoll.vig*0.5)*(1+bonus/100));
}
function mostrarSpriteGolpeB01(src,duracao){
  duracao=duracao||900;
  if(!src) return;
  var img=document.getElementById('sprite-skoll'); if(!img) return;
  window._spriteGolpeAte=Date.now()+duracao;
  img.onerror=function(){ img.onerror=null; img.src=src.replace(/\.png$/i,'.webp').replace(/\.webp$/i,'.png'); };
  img.src=src;
  clearTimeout(window._spriteGolpeTimer);
  window._spriteGolpeTimer=setTimeout(function(){ window._spriteGolpeAte=0; if(typeof atualizarSpriteSkollB01==='function') atualizarSpriteSkollB01(); },duracao);
}

/* Sequencia de quadros de ataque do inimigo (estilo Skoll).
   Troca #sprite-inimigo pela animação, depois volta pro sprite parado original. */
function mostrarGolpeInimigoB01(frames, duracao){
  var img=document.getElementById('sprite-inimigo');
  if(!img || !frames || !frames.length) return;
  duracao=duracao || 620;
  window._mobGolpeAte=Date.now()+duracao;
  clearTimeout(window._mobGolpeTimer);
  var por=Math.max(170, Math.round(duracao/frames.length));
  frames.forEach(function(src,i){
    setTimeout(function(){
      if(!document.body.contains(img)) return;
      img.onerror=function(){ img.onerror=null; img.src=src.replace(/\.png$/i,'.webp').replace(/\.webp$/i,'.png'); };
      img.src=src;
    }, i*por);
  });
  window._mobGolpeTimer=setTimeout(function(){
    window._mobGolpeAte=0;
    if(inimigoAtual && inimigoAtual.hp>0 && inimigoAtual.sprite && document.body.contains(img)) img.src=inimigoAtual.sprite;
  }, duracao);
}

/* ---------- NUMEROS FLUTUANTES ---------- */
function numeroFlutuanteB01(alvo, texto, tipo){
  var campo=document.getElementById('campo-batalha-visual'); if(!campo) return;
  var sprite=document.getElementById(alvo==='skoll'?'sprite-skoll':'sprite-inimigo');
  var el=document.createElement('div');
  el.className='numero-flutuante num-'+(tipo||'normal');
  el.innerHTML=(tipo==='critico'?'<small>CRÍTICO!</small>':'')+texto;
  var x=alvo==='skoll'?22:72, y=32;
  if(sprite){
    var rc=campo.getBoundingClientRect(), rs=sprite.getBoundingClientRect();
    if(rc.width&&rs.width){ x=(rs.left-rc.left+rs.width/2)/rc.width*100; y=Math.max(8,(rs.top-rc.top)/rc.height*100); }
  }
  el.style.left='calc('+x+'% + '+(Math.floor(Math.random()*41)-20)+'px)';
  el.style.top=y+'%';
  campo.appendChild(el);
  setTimeout(function(){ el.remove(); },1150);
}

/* Animação curta de classe em um sprite (ataque, dano, esquiva, morte) */
function animarClasseB01(id,classe,ms){
  var el=document.getElementById(id); if(!el) return;
  el.classList.remove(classe); void el.offsetWidth; el.classList.add(classe);
  clearTimeout(el['_t_'+classe]);
  el['_t_'+classe]=setTimeout(function(){ el.classList.remove(classe); }, ms||450);
}

/* Cor por elemento para as partículas de golpe */
function corPorElementoB01(e){
  e=(e||'').toLowerCase();
  if(e.indexOf('fogo')>=0||e.indexOf('brasa')>=0) return '#ff8a3c';
  if(e.indexOf('eletr')>=0||e.indexOf('raio')>=0||e.indexOf('elétr')>=0) return '#7fe3ff';
  if(e.indexOf('água')>=0||e.indexOf('agua')>=0) return '#5ec8ff';
  if(e.indexOf('grama')>=0||e.indexOf('vento')>=0) return '#7ddf6a';
  if(e.indexOf('terra')>=0||e.indexOf('rocha')>=0) return '#c9a06a';
  if(e.indexOf('veneno')>=0||e.indexOf('ácido')>=0||e.indexOf('acido')>=0) return '#9be15d';
  if(e.indexOf('gelo')>=0||e.indexOf('frio')>=0) return '#bfe9ff';
  return '#ffd76a';
}

/* Estouro de partículas elementais ao redor de um sprite no campo de batalha */
function particulasElementoB01(alvo, elemento, qtd){
  var campo=document.getElementById('campo-batalha-visual'); if(!campo) return;
  var sprite=document.getElementById(alvo==='skoll'?'sprite-skoll':'sprite-inimigo'); if(!sprite) return;
  var cor=corPorElementoB01(elemento);
  var rc=campo.getBoundingClientRect(), rs=sprite.getBoundingClientRect();
  var cx=(rs.left-rc.left+rs.width/2), cy=(rs.top-rc.top+rs.height*0.4);
  qtd=qtd||7;
  for(var i=0;i<qtd;i++){
    (function(){
      var p=document.createElement('div');
      p.className='particula-elem';
      p.style.background=cor; p.style.boxShadow='0 0 8px '+cor;
      p.style.left=cx+'px'; p.style.top=cy+'px';
      var ang=Math.random()*Math.PI*2, vel=16+Math.random()*34;
      p.style.setProperty('--px', Math.cos(ang)*vel+'px');
      p.style.setProperty('--py', (Math.sin(ang)*vel - 20)+'px');
      campo.appendChild(p);
      setTimeout(function(){ p.remove(); }, 800);
    })();
  }
}

/* Risco/arco elemental que atravessa o campo no golpe (cor = elemento) */
function mostrarArcoGolpeB01(elemento, alvo){
  var campo=document.getElementById('campo-batalha-visual'); if(!campo) return;
  var cor=corPorElementoB01(elemento);
  var arco=document.createElement('div');
  arco.className='golpe-arco'+(alvo==='skoll'?' alvo-skoll':'');
  arco.style.color=cor;
  arco.style.background='linear-gradient(90deg, rgba(255,255,255,0), '+cor+' 35%, #ffffff 50%, '+cor+' 65%, rgba(255,255,255,0))';
  campo.appendChild(arco);
  setTimeout(function(){ arco.remove(); }, 600);
}

function usarHabilidade(num){
  if(!inimigoAtual){ iniciarLutaAndar(); return; }
  var g=golpesAtuaisSkollB01()[num-1]; if(!g) return;
  if(g.recarga && batalhaB01.recargaDescanso>0){ mostrarNotificacao('💤 Descanso em recarga ('+batalhaB01.recargaDescanso+' turno).'); return; }
  if(g.umaVez && batalhaB01.usadosUmaVez[g.nome]){ mostrarNotificacao('⚡ '+g.nome+' só 1x por luta.'); return; }
  var custoMP=Math.max(0,g.mp-((typeof buffDeusB01==='function')?buffDeusB01().mpDesconto:0));
  if(statusSkoll.mp<custoMP){ mostrarNotificacao('🔵 Sem MP! Precisa '+custoMP+'.'); return; }
  statusSkoll.mp-=custoMP;
  mostrarSpriteGolpeB01(g.sprite);
  registrarPassoComboB01(num);
  if(g.umaVez) batalhaB01.usadosUmaVez[g.nome]=true;
  if(g.recarga) batalhaB01.recargaDescanso=g.recarga+1;
  var partes=[];
  if(g.cura){ var cura=Math.round(statusSkoll.hpMax*g.cura/100); statusSkoll.hp=Math.min(statusSkoll.hpMax,statusSkoll.hp+cura); partes.push('curou '+cura+' HP'); numeroFlutuanteB01('skoll','+'+cura,'cura'); }
  if(g.buffTurnos){ batalhaB01.buff=Object.assign({},g); partes.push('buff '+g.buffTurnos+' turnos'); }
  if(g.defInimigo){ batalhaB01.defInimigo=g.defInimigo; batalhaB01.defInimigoTurnos=g.defInimigoTurnos||2; }
  if(!g.pct){
    escreverLogB01('🐺 Skoll usou '+g.nome+' — '+partes.join(', ')+'.');
    atualizarInterfaceBatalhaB01(); if(!consumirTurnoExtraDeus()) turnoInimigoB01(); return;
  }
  var attr=g.attr==='def'?defesaSkollB01()*2:statusSkoll[g.attr];
  if(g.attr==='agi'&&batalhaB01.buff&&batalhaB01.buff.buffAgi) attr=Math.round(attr*(1+batalhaB01.buff.buffAgi/100));
  var mult=1+(((batalhaB01.buff&&batalhaB01.buff.buffDano)||0)/100);
  if(g.bonusQueima) mult+=batalhaB01.queimas*g.bonusQueima/100;
  if(g.detonaQueima) mult+=batalhaB01.queimas*g.detonaQueima/100;
  var hits=(g.hits||1)+((batalhaB01.buff&&batalhaB01.buff.extraHits)||0);
  var bd2=(typeof buffDeusB01==='function')?buffDeusB01():{attrPct:{}};
  if(g.attr&&bd2.attrPct[g.attr]) attr=Math.round(attr*(1+bd2.attrPct[g.attr]/100));
  var bcab=(typeof buffCabanaAtual==='function')?buffCabanaAtual():null;
  if(bcab&&bcab.attr&&g.attr===bcab.attr) attr=Math.round(attr*(1+bcab.pct/100));
  mult*=1+(bd2.danoPct||0)/100;
  var elemGolpe=g.elemento||(linhaAtualSkollB01()===EVOLUCOES_SKOLL.berserker?'Fogo':linhaAtualSkollB01()===EVOLUCOES_SKOLL.thunder?'Eletricidade':linhaAtualSkollB01()===EVOLUCOES_SKOLL.guardiao?'Terra':null);
  if(bd2.elemento&&elemGolpe&&(g.elemento===bd2.elemento||(bd2.elemento==='Eletricidade'&&g.elemento==='Elétrico'))) mult*=1+(bd2.elementoPct||0)/100;
  var bonusEq=(typeof bonusEquipadoB01==='function')?bonusEquipadoB01():{ataque:0};
  mult*=1+(bonusEq.danoPct||0)/100;
  if(elemGolpe&&bonusEq.bonusElemental){ var be=bonusEq.bonusElemental[elemGolpe]||0; if(be) mult*=1+be/100; } if(bonusEq.danoVenenoPct&&(elemGolpe==='Veneno'||g.attr==='for')) mult*=1+bonusEq.danoVenenoPct/100;
  var dano=Math.round((attr+(g.attr==='for'?bonusEq.ataque:0))*2*g.pct/100*mult)*hits+Math.floor(Math.random()*5);
  var chanceCrit=(g.critBonus||0)+((batalhaB01.buff&&batalhaB01.buff.buffCrit)||0)+(bd2.critico||0)+(bonusEq.criticoPct||0)+Math.max(0,(statusSkoll.sor||10)-10)*0.3;
  var foiCritico=false; if(chanceCrit&&Math.random()*100<chanceCrit){ dano=Math.round(dano*1.5); partes.push('💥 CRÍTICO'); foiCritico=true; }
  if(batalhaB01.deus&&batalhaB01.deus.raio){ dano+=batalhaB01.deus.raio; partes.push('⚡ Raio de Thor +'+batalhaB01.deus.raio); batalhaB01.deus.raio=0; }
  if((bd2.queimar+(bonusEq.queimarPct||0))&&Math.random()*100<(bd2.queimar+(bonusEq.queimarPct||0))){ batalhaB01.queimas+=1; partes.push('🔥 Queimou'); }
  var ehChefe=inimigoAtual&&(inimigoAtual.isBoss||inimigoAtual.isMiniBoss||inimigoAtual.isLendaria);
  if(bd2.congelarChefe&&ehChefe&&!batalhaB01._congelouChefe){ batalhaB01._congelouChefe=1; batalhaB01.paralisado=1; partes.push('❄️ SKAÐI congelou o chefe!'); }
  else if(bd2.congelar&&Math.random()*100<bd2.congelar){ batalhaB01.paralisado=1; partes.push('❄️ Congelou'); }
  if(bd2.queimarChefe&&ehChefe&&!batalhaB01._queimouChefe){ batalhaB01._queimouChefe=1; batalhaB01.queimas+=3; partes.push('🔥 SURTR queimou o chefe por 3 turnos!'); }
  if(batalhaB01.defInimigo) dano=Math.round(dano*(1-batalhaB01.defInimigo/100));
  if(g.queima) batalhaB01.queimas+=g.queima*hits;
  if(g.detonaQueima) batalhaB01.queimas=0;
  var chanceAtordoar=(g.atordoar||0)+(bonusEq.atordoarPct||0);
  if(chanceAtordoar&&Math.random()*100<chanceAtordoar) batalhaB01.atordoado=1;
  var chanceParalisia=(g.paralisia||0)+((batalhaB01.buff&&batalhaB01.buff.buffParalisia)||0);
  if(chanceParalisia&&Math.random()*100<chanceParalisia) batalhaB01.paralisado=g.paralisiaTurnos||1;
  if(typeof tocarSom==='function') tocarSom(foiCritico?'critico':'ataque'); aplicarDanoNoInimigoB01(dano,g.nome+(batalhaB01.queimas?' 🔥x'+batalhaB01.queimas:'')+(partes.length?' ('+partes.join(', ')+')':''),foiCritico,elemGolpe);
}


/* ---------- THOLL MAE: INVOCACAO ---------- */
var TABELA_INVOCACAO_B01=[
  {nome:'slime_verde', chance:30, custoMP:20},
  {nome:'slime_azul', chance:25, custoMP:25},
  {nome:'slime_vermelho', chance:20, custoMP:30},
  {nome:'slime_amarelo', chance:15, custoMP:35},
  {nome:'slime_rosa', chance:5, custoMP:50},
  {nome:'slime_xama', chance:4, custoMP:80},
  {nome:'tholl_rei', chance:1, custoMP:150}
];
function invocarSlimeMaeB01(){
  var mae=inimigoAtual;
  if(!mae || mae.nome!=='tholl_mae' || batalhaB01.invocacao || mae.hp<=0) return false;
  var opcoes=TABELA_INVOCACAO_B01.filter(function(o){return mae.mp>=o.custoMP;});
  if(!opcoes.length) return false;
  var total=opcoes.reduce(function(s,o){return s+o.chance;},0);
  var r=Math.random()*total, esc=opcoes[0];
  for(var i=0;i<opcoes.length;i++){ r-=opcoes[i].chance; if(r<=0){ esc=opcoes[i]; break; } }
  var base=(LISTA_MOBS_BIOMAS[1]||[]).find(function(m){return m.nome===esc.nome;});
  if(!base) return false;
  mae.mp-=esc.custoMP;
  batalhaB01.invocacao=clonarMob(base);
  escreverLogB01('🟢 Tholl Mãe invocou '+batalhaB01.invocacao.display+'! (HP '+batalhaB01.invocacao.hpMax+', -'+esc.custoMP+' MP dela)');
  atualizarInterfaceBatalhaB01();
  return true;
}
function checarGatilhoInvocacaoMaeB01(){
  var mae=inimigoAtual;
  if(!mae || mae.nome!=='tholl_mae' || mae.hp<=0 || batalhaB01.invocacao) return;
  batalhaB01.marcasInvocacao=batalhaB01.marcasInvocacao||{};
  var pct=mae.hp/mae.hpMax*100;
  [75,50,25].forEach(function(marca){
    if(pct<=marca && !batalhaB01.marcasInvocacao[marca]){
      batalhaB01.marcasInvocacao[marca]=true;
      invocarSlimeMaeB01();
    }
  });
}
function renderizarInvocacaoMaeB01(){
  var imgMob=document.getElementById('sprite-inimigo');
  if(!imgMob || !imgMob.parentNode) return;
  var img=document.getElementById('sprite-invocacao');
  if(!img){
    img=document.createElement('img'); img.id='sprite-invocacao';
    img.style.cssText='position:absolute;right:6%;bottom:8%;width:74px;height:74px;object-fit:contain;pointer-events:none;';
    if(getComputedStyle(imgMob.parentNode).position==='static') imgMob.parentNode.style.position='relative';
    imgMob.parentNode.appendChild(img);
  }
  var inv=batalhaB01 && batalhaB01.invocacao;
  if(inv){ img.src=inv.sprite||''; img.style.display=''; img.title=inv.display+' HP '+inv.hp+'/'+inv.hpMax; }
  else img.style.display='none';
  var nMob=document.getElementById('barra-nome-mob');
  if(nMob && inimigoAtual && inv) nMob.innerText=inimigoAtual.display+' + 🟢 '+inv.display+' ('+inv.hp+'/'+inv.hpMax+')';
}
function aplicarDanoNoInimigoB01(dano, nome, critico, elementoGolpe){
  var inv=batalhaB01 && batalhaB01.invocacao;
  if(inimigoAtual.nome==='tholl_mae' && inv){
    var excedente=Math.max(0, dano-inv.hp);
    inv.hp=Math.max(0, inv.hp-dano);
    if(inv.hp<=0){
      var cura=inv.hpMax;
      batalhaB01.invocacao=null;
      inimigoAtual.hp=Math.min(inimigoAtual.hpMax, inimigoAtual.hp+cura);
      escreverLogB01('💚 Invocação morreu! Tholl Mãe regenerou '+cura+' HP'+(excedente>0?' e levou '+excedente+' de dano excedente.':'.')+'.');
    }
    dano=excedente;
  }
  inimigoAtual.hp = Math.max(0, inimigoAtual.hp - dano);
  if(dano>0){
    numeroFlutuanteB01('inimigo','-'+dano,critico?'critico':'normal');
    animarClasseB01('sprite-inimigo','mob-atingido',420);
    particulasElementoB01('inimigo', elementoGolpe||inimigoAtual.elemento, critico?11:7);
    mostrarArcoGolpeB01(elementoGolpe||inimigoAtual.elemento, 'inimigo');
  }
  checarGatilhoInvocacaoMaeB01();
  atualizarBarrasB01();
  escreverLogB01('🐺 Skoll usou ' + nome + ' — ' + dano + ' de dano.');
  // DIVISÃO: gatilho 25% HP ou 0 HP, só 1x por luta
  if(!inimigoAtual.dividiu && podeDividirB01(inimigoAtual) && inimigoAtual.hp <= Math.round(inimigoAtual.hpMax * 0.25)){
    fazerDivisaoB01(); return;
  }
  if(inimigoAtual.hp <= 0){ vencerLutaB01(); return; }
  if(!consumirTurnoExtraDeus()) turnoInimigoB01();
}

function podeDividirB01(mob){
  if(mob.naoDivide) return false;
  if(mob.nome === 'slime_xama') return false; // Xamã não divide
  if(mob.nome === 'tholl_mae') return false; // Tholl Lendaria NAO divide
  return true; // slimes normais + Tholl dividem
}

function fazerDivisaoB01(){
  inimigoAtual.dividiu = true; batalhaB01.dividiu = true;
  // Sprite DIVIDIDO: troca pro arquivo -div.png (mesma pasta img pantano)
  // Ex: Slime-verde.png -> Slime-verde-div.png | Slime-king.png -> Slime-king-div.png
  if(inimigoAtual.spriteDiv){ inimigoAtual.sprite = inimigoAtual.spriteDiv; }
  else if(inimigoAtual.sprite && inimigoAtual.sprite.indexOf('-div.png') < 0){ inimigoAtual.sprite = inimigoAtual.sprite.replace('.png', '-div.png'); }
  atualizarBarrasB01();
  if(inimigoAtual.nome === 'tholl' || inimigoAtual.nome === 'tholl_rei'){
    // THOLL: divisão é o trunfo final — vira 2 slimes menores, HP cheio, SEM Esfera
    inimigoAtual.display = 'Tholl (Dividida)';
    inimigoAtual.hp = inimigoAtual.hpMax; // HP cheio após divisão
    inimigoAtual.for = Math.round(inimigoAtual.for * 0.7);
    inimigoAtual.semEsfera = true;
    escreverLogB01('⚠️ Tholl se DIVIDIU! HP cheio, mas perdeu a Esfera de Ácido!');
  } else {
    // NORMAIS: voltam com 50% HP, atributos pela metade, Veneno 2x
    inimigoAtual.display = inimigoAtual.display + ' (Dividido)';
    inimigoAtual.hp = Math.round(inimigoAtual.hpMax * 0.50);
    inimigoAtual.for = Math.max(1, Math.round(inimigoAtual.for * 0.5));
    inimigoAtual.veneno2x = true;
    escreverLogB01('⚠️ ' + inimigoAtual.display + ' se dividiu! Voltou com 50% HP, Veneno 2x!');
  }
  atualizarInterfaceBatalhaB01();
  // Depois da divisão, o inimigo ainda ataca neste turno
  turnoInimigoB01();
}

function consumirTurnoExtraDeus(){
  if(batalhaB01.deus&&batalhaB01.deus.turnosExtras>0){ batalhaB01.deus.turnosExtras--; mostrarNotificacao('🌬️ NJÖRÐR: turno extra!'); atualizarInterfaceBatalhaB01(); return true; }
  return false;
}
function turnoInimigoB01(){
  if(!inimigoAtual) return;
  var bd3=(typeof buffDeusB01==='function')?buffDeusB01():{};
  if(bd3.curaTurno) statusSkoll.hp=Math.min(statusSkoll.hpMax,statusSkoll.hp+bd3.curaTurno);
  var bonusEq2=(typeof bonusEquipadoB01==='function')?bonusEquipadoB01():{defesa:0,regenHP:0,regenMP:0};
  var bcab2=(typeof buffCabanaAtual==='function')?buffCabanaAtual():null;
  if(bonusEq2.regenHP||bonusEq2.regenHpPct||(bcab2&&bcab2.regenHP)) statusSkoll.hp=Math.min(statusSkoll.hpMax,statusSkoll.hp+(bonusEq2.regenHP||0)+Math.round(statusSkoll.hpMax*(bonusEq2.regenHpPct||0)/100)+((bcab2&&bcab2.regenHP)||0));
  if(bonusEq2.regenMP||bonusEq2.regenMpPct||(bcab2&&bcab2.regenMP)) statusSkoll.mp=Math.min(statusSkoll.mpMax,statusSkoll.mp+(bonusEq2.regenMP||0)+Math.round(statusSkoll.mpMax*(bonusEq2.regenMpPct||0)/100)+((bcab2&&bcab2.regenMP)||0));
  var mob = inimigoAtual;
  if(batalhaB01.recargaDescanso>0) batalhaB01.recargaDescanso--;
  if(batalhaB01.queimas>0){ var danoQueima=batalhaB01.queimas*4; mob.hp=Math.max(0,mob.hp-danoQueima); numeroFlutuanteB01('inimigo','🔥-'+danoQueima,'queima'); if(mob.hp<=0){ vencerLutaB01(); return; } }
  var textoVeneno='';
  if(statusSkoll.envenenado && statusSkoll.envenenado.turnos>0){
    statusSkoll.hp=Math.max(0,statusSkoll.hp-statusSkoll.envenenado.dano);
    statusSkoll.envenenado.turnos--;
    numeroFlutuanteB01('skoll','☣️-'+statusSkoll.envenenado.dano,'veneno');
    textoVeneno='☣️ Veneno: -'+statusSkoll.envenenado.dano+' HP ('+statusSkoll.envenenado.turnos+' turnos restantes). ';
    if(statusSkoll.envenenado.turnos<=0){ statusSkoll.envenenado=null; textoVeneno+='O veneno passou. '; }
    if(statusSkoll.hp<=0){ escreverLogB01(textoVeneno); perderLutaB01(); return; }
  }
  if(batalhaB01.atordoado>0||batalhaB01.paralisado>0){
    if(batalhaB01.atordoado>0) batalhaB01.atordoado--; else batalhaB01.paralisado--;
    batalhaB01.turno++;
    escreverLogB01('💫 '+mob.display+' perdeu o turno!');
    if(batalhaB01.buff){ batalhaB01.buff.buffTurnos--; if(batalhaB01.buff.buffTurnos<=0) batalhaB01.buff=null; }
    atualizarInterfaceBatalhaB01(); return;
  }
  var framesGolpe = null;
  if(mob.nome==='tholl_mae' && batalhaB01.turno%3===0 && invocarSlimeMaeB01()) framesGolpe = mob.spritesEspecial || mob.spritesAtaque || framesGolpe;
  var dano = mob.for + Math.floor(Math.random() * 5);
  var furia=(mob.passiva==='Fúria' && mob.hp<mob.hpMax/2); if(furia) dano+=10;
  var texto = '';

  // ESFERA DE ÁCIDO — só Tholl, a cada 3 turnos, x4 veneno, custa metade do MP máx
  var bcab4=(typeof buffCabanaAtual==='function')?buffCabanaAtual():null;
  if((mob.nome === 'tholl' || mob.nome === 'tholl_rei' || mob.nome === 'tholl_mae') && !(bcab4&&bcab4.id==='imune_veneno') && !mob.semEsfera && batalhaB01.turno % 3 === 0 && mob.mp >= Math.round(mob.mpMax / 2)){
    mob.mp -= Math.round(mob.mpMax / 2);
    dano = dano * 4;
    statusSkoll.envenenado={dano:12,turnos:3};
    framesGolpe = mob.spritesEspecial || mob.spritesAtaque || framesGolpe;
    texto = '☣️ ' + mob.display + (mob.nomeEspecial ? (' usou '+mob.nomeEspecial+'!') : (' usou ESFERA DE ÁCIDO!')) + ' ' + dano + ' de dano e ENVENENOU por 3 turnos!';
  } else {
    // VENENO PADRAO: chance de aplicar status, dano por turno (antidoto cura)
    var chanceVeneno=0, danoVeneno=0;
    if(mob.nome === 'slime_xama'){ chanceVeneno=50; danoVeneno=7; }
    else if(mob.nome && mob.nome.indexOf('elite') >= 0){ chanceVeneno=50; danoVeneno=9; }
    else if(mob.nome === 'tholl_mae'){ chanceVeneno=60; danoVeneno=10; }
    else if(mob.nome === 'tholl_rei'){ chanceVeneno=30; danoVeneno=8; }
    else if(mob.veneno2x){ chanceVeneno=40; danoVeneno=6; }
    else if(mob.elemento === 'Veneno'){ chanceVeneno=30; danoVeneno=4; }
    var bcab3=(typeof buffCabanaAtual==='function')?buffCabanaAtual():null;
    if(chanceVeneno>0 && bcab3 && bcab3.id==='imune_veneno'){ texto='☣️ Imune a veneno (buff da cabana)! '; }
    else if(chanceVeneno>0 && Math.random()*100<chanceVeneno){
      if(!statusSkoll.envenenado || danoVeneno>=statusSkoll.envenenado.dano) statusSkoll.envenenado={dano:danoVeneno,turnos:3};
      else statusSkoll.envenenado.turnos=3;
      framesGolpe = mob.spritesEspecial || framesGolpe;
      texto='☣️ ENVENENADO! -'+statusSkoll.envenenado.dano+' HP por turno (3 turnos). ';
    }
    framesGolpe = framesGolpe || mob.spritesAtaque;
    texto += '💀 ' + mob.display + (mob.nomeAtaque ? (' usou '+mob.nomeAtaque+' — ') : (' atacou — ')) + dano + ' de dano.' + (furia?' 🔥 FÚRIA!':'');
    if(batalhaB01.invocacao){ dano+=batalhaB01.invocacao.for; texto+=' 🟢 '+batalhaB01.invocacao.display+' atacou junto +'+batalhaB01.invocacao.for+'.'; }
  }

  if(batalhaB01.buff&&batalhaB01.buff.buffDef) dano=Math.max(1,Math.round(dano*(1-batalhaB01.buff.buffDef/100)));
  var vigEf=Math.round(statusSkoll.vig*(1+(((bd3.attrPct&&bd3.attrPct.vig)||0)/100)));
  dano=Math.max(1,dano-Math.round(vigEf*0.5)-(bonusEq2.defesa||0));
  var resistEq=(mob.elemento&&bonusEq2.resistenciaElemental)?(bonusEq2.resistenciaElemental[mob.elemento]||bonusEq2.resistenciaElemental[mob.elemento==='Elétrico'?'Eletricidade':mob.elemento]||0):0;
  if(resistEq) dano=Math.max(1,Math.round(dano*(1-resistEq/100)));
  if(bonusEq2.bloquearPct&&Math.random()*100<bonusEq2.bloquearPct){ dano=Math.max(1,Math.round(dano/2)); texto+=' 🛡️ Bloqueou!'; }
  if(bd3.menosDano) dano=Math.max(1,Math.round(dano*(1-bd3.menosDano/100)));
  var _esq=(bd3.esquiva||0)+((batalhaB01.buff&&batalhaB01.buff.buffEsquiva)||0); if(_esq&&Math.random()*100<_esq){ dano=0; texto='🌬️ Skoll ESQUIVOU!'; }
  if(dano>0&&batalhaB01.deus&&batalhaB01.deus.invencivel){ batalhaB01.deus.invencivel=0; dano=0; texto='🪨 JÖRÐ: invencível neste turno!'; }
  if(dano>0&&batalhaB01.deus&&batalhaB01.deus.escudo>0){ var abs=Math.min(batalhaB01.deus.escudo,dano); batalhaB01.deus.escudo-=abs; dano-=abs; texto+=' 🛡️ Escudo de Frigg absorveu '+abs+'.'; }
  if(batalhaB01.buff&&batalhaB01.buff.reflete){ mob.hp=Math.max(0,mob.hp-Math.round(dano*batalhaB01.buff.reflete/100)); }
  statusSkoll.hp = Math.max(0, statusSkoll.hp - dano);
  if(dano>0){
    mostrarSpriteGolpeB01('img/img move/Skoll-damager.webp',450);
    numeroFlutuanteB01('skoll','-'+dano,'skoll');
    animarClasseB01('sprite-inimigo','mob-ataca',450);
    if(framesGolpe) mostrarGolpeInimigoB01(framesGolpe, framesGolpe.length>=3 ? 780 : (framesGolpe.length===2 ? 640 : 450));
    animarClasseB01('sprite-skoll','skoll-atingido',450);
    particulasElementoB01('skoll', mob.elemento, 6);
    mostrarArcoGolpeB01(mob.elemento, 'skoll');
    if(typeof tocarSom==='function') tocarSom('dano');
  } else {
    numeroFlutuanteB01('skoll','ERROU','esquiva');
    if(texto.indexOf('ESQUIVOU')>=0) animarClasseB01('sprite-skoll','skoll-esquiva',450);
    else animarClasseB01('sprite-inimigo','mob-ataca',350);
  }
  if(batalhaB01.buff){ batalhaB01.buff.buffTurnos--; if(batalhaB01.buff.buffTurnos<=0) batalhaB01.buff=null; }
  if(batalhaB01.defInimigoTurnos>0){ batalhaB01.defInimigoTurnos--; if(!batalhaB01.defInimigoTurnos) batalhaB01.defInimigo=0; }
  batalhaB01.turno++;
  atualizarBarrasB01();
  escreverLogB01(textoVeneno + texto);

  if(statusSkoll.hp <= 0){
    if(batalhaB01.deus&&batalhaB01.deus.reviver){ statusSkoll.hp=Math.round(statusSkoll.hpMax*batalhaB01.deus.reviver/100); batalhaB01.deus.reviver=0; mostrarNotificacao('✨ Reviveu com '+statusSkoll.hp+' HP!'); atualizarInterfaceBatalhaB01(); return; }
    perderLutaB01(); return;
  }
  atualizarInterfaceBatalhaB01();
}

function vencerLutaB01(){
  if(typeof tocarSom==='function') tocarSom('vitoria');
  var mob = inimigoAtual;
  var origem = batalhaB01.origem;
  // Recompensas
  ganharXP(mob.xp || 20); ganharOuro(mob.gold || 20);
  statusSkoll.vitoriasTotal++;
  if(typeof registrarBatalhaBuffCabanaB01==='function') registrarBatalhaBuffCabanaB01();
  // Fofopédia: todo monstro morto conta
  statusSkoll.fofopedia[mob.nome] = (statusSkoll.fofopedia[mob.nome] || 0) + 1;
  // Drops B01
  var drop = rolarDropB01(mob); if(drop&&typeof tocarSom==='function') setTimeout(function(){ tocarSom('drop'); },450);
  var imgM=document.getElementById('sprite-inimigo');
  if(imgM){ imgM.classList.remove('mob-atingido','mob-ataca'); imgM.classList.add('mob-morre'); }
  atualizarBarrasB01();
  escreverLogB01('✅ Venceu! +' + (mob.xp||20) + ' XP, +' + (mob.gold||20) + ' Ouro.' + (drop ? ' Drop: ' + drop : ''));
  inimigoAtual = null;
  atualizarHUD();
  if(typeof salvarJogo==='function') salvarJogo();
  // LIGAÇÃO MINI-TORRE — é aqui que a sala conta como limpa
  if(origem === 'mini-torre-B01' && typeof fimDeLutaMiniTorreB01 === 'function'){
    setTimeout(function(){ fimDeLutaMiniTorreB01(true); }, 2000);
    return;
  }
  // Torre normal: pausa pra ver o drop, depois avanca sozinho pro proximo andar
  var andarNoFim = statusSkoll.andar;
  if(statusSkoll.andar < 13){
    setTimeout(function(){
      if(!inimigoAtual && statusSkoll.andar === andarNoFim && typeof avancarAndar === 'function') avancarAndar();
    }, 2500);
  } else if(typeof entrarCabanaB01 === 'function'){
    setTimeout(function(){ if(statusSkoll.andar === andarNoFim) entrarCabanaB01(); }, 2500);
  }
}

function perderLutaB01(){
  if(typeof tocarSom==='function') tocarSom('derrota');
  inimigoAtual = null;
  statusSkoll.mortesTotal++;
  if(typeof registrarBatalhaBuffCabanaB01==='function') registrarBatalhaBuffCabanaB01(); statusSkoll.mortesSeguidas++;
  atualizarBarrasB01();
  /* BLOCO 11: morte volta pra ultima Cabana; sem cabana, volta pra fase 01 */
  var destino = statusSkoll.checkpoint || 1;
  statusSkoll.andar = destino;
  statusSkoll.hp = statusSkoll.hpMax; statusSkoll.mp = statusSkoll.mpMax;
  escreverLogB01(destino===13 ? '💀 Derrota. Acordou na Cabana (checkpoint).' : '💀 Derrota. Voltou pra fase 01.');
  mostrarNotificacao(destino===13 ? '💀 Acordou na Cabana 🏕️' : '💀 Voltou pra fase 01');
  if(typeof salvarJogo==='function') salvarJogo();
  atualizarHUD();
  if(batalhaB01.origem === 'mini-torre-B01' && typeof fimDeLutaMiniTorreB01 === 'function'){
    setTimeout(function(){ fimDeLutaMiniTorreB01(false); }, 2000);
  } else if(destino===13){
    setTimeout(function(){ mudarAba('Cabana',null); }, 2000);
  } else {
    setTimeout(function(){ if(!inimigoAtual && typeof iniciarLutaAndar==='function') iniciarLutaAndar(); }, 2000);
  }
}

function fugirBatalha(){
  if(!inimigoAtual) return;
  inimigoAtual = null;
  statusSkoll.ouro = Math.floor(statusSkoll.ouro * 0.90); // -10% ouro
  atualizarBarrasB01();
  escreverLogB01('🏃 Fugiu! -10% Ouro.');
  atualizarHUD();
  if(typeof salvarJogo==='function') salvarJogo();
}

function rolarDropB01(mob){
  var chave = mob.nome;
  var lista = (typeof DROPS_B01!=='undefined' && DROPS_B01[chave]) || [];
  var ganhos=[];
  lista.forEach(function(drop){
    if(Math.random()*100 >= drop.chance) return;
    var unico = ['coroa-slime','fragmento-arvore-B01'].indexOf(drop.id)>=0;
    var equipado = Object.keys(statusSkoll.equipado||{}).some(function(s){return statusSkoll.equipado[s]===drop.id;});
    if(unico && (temItem(drop.id,1) || equipado)) return;
    var item = ITENS_B01[drop.id] || drop;
    if(adicionarItem(item,1)) ganhos.push(drop.nome);
  });
  return ganhos.length ? ganhos.join(', ') : null;
}

// Compatibilidade com nomes antigos
function derrotarInimigo(){ vencerLutaB01(); }
function mostrarFraseEntrada(){}

/* Combo dos 3 orbs: sequencia varia por forma, sprite reservada */
function comboAtualB01(){
  var linha=linhaAtualSkollB01();
  if(linha===EVOLUCOES_SKOLL.base) return COMBOS_SKOLL.base;
  var chave=(linha===EVOLUCOES_SKOLL.berserker?'berserker':linha===EVOLUCOES_SKOLL.guardiao?'guardiao':'thunder')+Math.max(1,formaAtualSkoll());
  return COMBOS_SKOLL[chave]||COMBOS_SKOLL.base;
}
function sequenciaComboAtual(){ return comboAtualB01().sequencia; }
function atualizarOrbsCombo(){
  for(var i=1;i<=3;i++){ var o=document.getElementById('orb-combo-'+i); if(o) o.className='orb-combo'+(COMBO_B01.passo>=i?' aceso':''); }
  var btn=document.getElementById('btn-hab-5');
  if(btn){
    btn.style.display=COMBO_B01.pronto?'':'none';
    if(COMBO_B01.pronto){
      var c=comboAtualB01();
      btn.innerHTML='05 ⚡ '+c.nome.toUpperCase()+'<br><small>'+c.dano+'% dano | 1x por batalha</small>';
    }
  }
}
function registrarPassoComboB01(num){
  if(COMBO_B01.usado||COMBO_B01.pronto) return;
  var seq=sequenciaComboAtual();
  if(num===seq[COMBO_B01.passo]) COMBO_B01.passo++;
  else COMBO_B01.passo=(num===seq[0])?1:0;
  if(COMBO_B01.passo>=3){
    COMBO_B01.pronto=true;
    escreverLogB01('✨ COMBO COMPLETO! Golpe Combo liberado!');
    mostrarNotificacao('✨ COMBO COMPLETO!');
  }
  atualizarOrbsCombo();
}
function usarGolpeComboB01(){
  if(!inimigoAtual||!COMBO_B01.pronto||COMBO_B01.usado) return;
  var c=comboAtualB01();
  mostrarSpriteGolpeB01(c.sprite,2200);
  COMBO_B01.usado=true; COMBO_B01.pronto=false; COMBO_B01.passo=0;
  atualizarOrbsCombo();
  var attr=c.atributo==='def'?defesaSkollB01()*2:statusSkoll[c.atributo];
  var dano=Math.round(attr*2*c.dano/100)+Math.floor(Math.random()*5);
  var comboElem = linhaAtualSkollB01()===EVOLUCOES_SKOLL.berserker?'Fogo':linhaAtualSkollB01()===EVOLUCOES_SKOLL.thunder?'Eletricidade':linhaAtualSkollB01()===EVOLUCOES_SKOLL.guardiao?'Terra':null;
  aplicarDanoNoInimigoB01(dano,'⚡ '+c.nome,true,comboElem);
}
