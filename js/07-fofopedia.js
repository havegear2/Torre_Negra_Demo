/* 07-fofopedia.js — B01 ONLY | Parte 05 — Fofopédia só slimes + Livros de História. */
var FOFOPEDIA_LORE_B01={
  slime_verde:'Comeu folha demais e nunca mais voltou ao normal.',
  slime_azul:'Era só uma poça de chuva que caiu no charco.',
  slime_vermelho:'Ficou vermelho de tanto sol. Ou de raiva.',
  slime_amarelo:'Levou um choque e gostou.',
  slime_roxo:'Bebeu da água mais funda do charco. Não devia.',
  slime_rosa:'Um em cada vinte nasce rosa. Dizem que dá sorte.',
  slime_xama:'Ouve as vozes do charco e responde com veneno.',
  tholl_rei:'O rei do lodo. A coroa não sai nem dormindo.'
};
function fofopediaFragmentosB01(){
  return (LISTA_MOBS_BIOMAS[1]||[]).filter(function(m){ return (statusSkoll.fofopedia[m.nome]||0)>=5; }).length;
}
function invocarGuardiaoB01(){
  var total=(LISTA_MOBS_BIOMAS[1]||[]).length;
  if(fofopediaFragmentosB01()<total){ mostrarNotificacao('🔒 Complete todos os mobs (5x cada) para invocar o Guardião.'); return; }
  mostrarNotificacao('📚 O Guardião do Livro desperta na mini-torre!');
  if(typeof abrirMiniTorreB01NaArvore==='function') abrirMiniTorreB01NaArvore();
}
var fofoTelaB01={nivel:'biomas',mob:null};
function capaBiomaHTML(arquivo,emoji){
  if(!arquivo) return '<div class="portal-emoji">'+emoji+'</div>';
  return '<img src="img/img recursos/'+arquivo+'.png" onerror="this.outerHTML=\'<div class=portal-emoji>'+emoji+'</div>\'">';
}
function abrirBiomaFofoB01(){ fofoTelaB01={nivel:'bioma',mob:null}; renderizarFofopediaB01(); window.scrollTo(0,0); }
function voltarFofoB01(nivel){ fofoTelaB01={nivel:nivel,mob:null}; renderizarFofopediaB01(); window.scrollTo(0,0); }
function abrirFichaMobB01(nome){ fofoTelaB01={nivel:'ficha',mob:nome}; renderizarFofopediaB01(); window.scrollTo(0,0); }
function vizinhoFofoB01(dir){
  var mobs=LISTA_MOBS_BIOMAS[1]||[];
  var i=mobs.findIndex(function(x){return x.nome===fofoTelaB01.mob;});
  var j=(i+dir+mobs.length)%mobs.length;
  abrirFichaMobB01(mobs[j].nome);
}
function pipsFofoB01(q){ var p=''; for(var i=0;i<5;i++) p+=(i<Math.min(q,5)?'🟠':'⚫'); return p; }
function renderizarFofopediaB01(){
  var lista=document.getElementById('fofo-lista'); if(!lista) return;
  var resumo=document.getElementById('fofo-resumo');
  var mobs=LISTA_MOBS_BIOMAS[1]||[];
  var descobertos=mobs.filter(function(m){ return (statusSkoll.fofopedia[m.nome]||0)>0; }).length;
  var completos=fofopediaFragmentosB01();
  var naGrade=fofoTelaB01.nivel==='biomas';
  var btns=document.querySelectorAll('.sub-aba-btn');
  if(btns.length&&btns[0].parentNode) btns[0].parentNode.style.display=naGrade?'flex':'none';
  if(resumo) resumo.style.display=naGrade?'':'none';

  if(fofoTelaB01.nivel==='ficha'){
    var m=mobs.find(function(x){return x.nome===fofoTelaB01.mob;})||mobs[0];
    var q=statusSkoll.fofopedia[m.nome]||0;
    var boss=(m.nome==='tholl_rei'||m.nome==='slime_xama');
    var falta=q>=5?'✅ Ficha completa':('Faltam '+(q<1?1:(q<3?3-q:5-q))+' derrota(s) pra próxima revelação');
    var html='<button class="fofo-voltar" onclick="voltarFofoB01(\'bioma\')">← Voltar ao Pântano</button>'
      +'<div class="fofo-ficha"><h3 style="margin:4px 0;">'+(q>0?m.display:'❓ ❓ ❓')+(boss&&q>0?' 👑':'')+'</h3>'
      +'<div class="icone-slot" style="background:#1c1c1c;border-radius:12px;padding:10px;"><img class="sprite-grande" src="'+(m.sprite||'')+'" style="'+(q>0?'':'filter:brightness(0);')+'" onerror="this.style.display=\'none\'"></div>'
      +'<div style="margin-top:6px;"><span class="pips">'+pipsFofoB01(q)+'</span> '+Math.min(q,5)+'/5<br><small>'+falta+'</small></div>';
    if(q>=1) html+='<div style="margin-top:8px;">📍 Charco da Vida | ⚔️ Lv '+m.lv+(boss?' | 👑 CHEFE':'')+'<br>🧪 '+m.elemento+' | '+m.tipo+'</div>';
    else html+='<div style="margin-top:8px;">🔒 Derrote 1x pra revelar o nome</div>';
    if(q>=3){
      html+='<div style="margin-top:8px;">❤️ HP '+m.hp+' | 🔵 MP '+m.mp+'<br>💪 FOR '+m.for+' 🛡️ VIG '+m.vig+' ⚡ AGI '+m.agi+'<br>🔮 INT '+m.int+' 📜 SAB '+m.sab+' 🍀 SOR '+m.sor+'<br>🪙 Ouro '+m.gold+' | ✨ XP '+m.xp+'</div>';
      var drops=(typeof DROPS_B01!=='undefined'&&DROPS_B01[m.nome])||[];
      if(drops.length) html+='<div class="alq-titulo">🎁 Drops</div>'+drops.map(function(d){
        return '<div class="fofo-drop"><img src="'+(d.icone||'')+'" onerror="this.style.display=\'none\'"><div><b>'+d.nome+'</b><br><small>'+d.raridade+' | '+d.chance+'%</small></div></div>';
      }).join('');
    } else if(q>=1) html+='<div style="margin-top:8px;">🔒 Derrote 3x pra liberar stats e drops</div>';
    if(q>=5) html+='<div style="border:1px solid #d4af37;border-radius:8px;padding:8px;margin:8px 0;text-align:left;">📜 '+(FOFOPEDIA_LORE_B01[m.nome]||'...')+'<br><br>✨ Passiva: '+(m.passiva||'—')+'</div>';
    else if(q>=3) html+='<div style="margin-top:8px;">🔒 Derrote 5x pra liberar lore e passiva</div>';
    html+='<div class="fofo-nav"><button onclick="vizinhoFofoB01(-1)">◀ Anterior</button><button onclick="vizinhoFofoB01(1)">Próximo ▶</button></div></div>';
    lista.innerHTML=html; return;
  }

  if(fofoTelaB01.nivel==='bioma'){
    var html2='<button class="fofo-voltar" onclick="voltarFofoB01(\'biomas\')">← Voltar aos biomas</button>'
      +'<div class="fofo-banner"><img src="img/img recursos/Pantano.png" onerror="this.style.display=\'none\'">'
      +'<div class="legenda">🌲 Pântano — Charco da Vida<br><small>'+descobertos+'/'+mobs.length+' descobertos | '+completos+'/'+mobs.length+' completos ✅</small></div></div>'
      +'<div class="folhas-grid">';
    html2+=mobs.map(function(m){
      var q=statusSkoll.fofopedia[m.nome]||0;
      var classe='folha-card fofo-card'+(q>=5?' completa':(q>0?'':' trancada'));
      var sub=q>=5?'✅ Completo':(q>=3?('Lv '+m.lv+' | '+m.elemento):(q>0?'Mate 3x: stats':'???'));
      return '<div class="'+classe+'" onclick="abrirFichaMobB01(\''+m.nome+'\')">'
        +'<div class="icone-slot"><img src="'+(m.sprite||'')+'" style="width:52px;height:52px;object-fit:contain;'+(q>0?'':'filter:brightness(0);')+'" onerror="this.style.display=\'none\'"></div>'
        +'<b>'+(q>0?m.display:'???')+'</b><br><span class="pips">'+pipsFofoB01(q)+'</span>'
        +'<br><small>'+sub+'</small></div>';
    }).join('')+'</div>';
    lista.innerHTML=html2; return;
  }

  if(resumo) resumo.innerHTML='Toque num bioma pra abrir. Toque num mob pra ver a ficha dele.<br>'
    +'📜 Fragmentos: '+completos+' / '+mobs.length+' — cada mob: 1x = nome, 3x = stats, 5x = lore completa<br>'
    +(completos>=mobs.length
      ? '<button class="btn-acao" onclick="invocarGuardiaoB01()">📚 INVOCAR GUARDIÃO DO LIVRO</button>'
      : '🔒 Complete todos para invocar o Guardião.');
  var biomas=[
    {nome:'Pântano',capa:'Pantano',emoji:'🌲',total:mobs.length,feitos:descobertos,aberto:true},
    {nome:'Goblins',capa:'Goblins',emoji:'👺',total:10,feitos:0,aberto:false},
    {nome:'Cemitério',capa:'Cemiterio',emoji:'💀',total:9,feitos:0,aberto:false},
    {nome:'Oásis',capa:'Oásis',emoji:'🌴',total:7,feitos:0,aberto:false},
    {nome:'Pirâmides',capa:'Piramides',emoji:'🏰',total:10,feitos:0,aberto:false},
    {nome:'Caverna de Gelo',capa:'Caverna de Gelo',emoji:'🧊',total:10,feitos:0,aberto:false},
    {nome:'Forja Antiga',capa:'Forja Antiga',emoji:'🔥',total:0,feitos:0,aberto:false},
    {nome:'Reino Selvagem',capa:'Reino Selvagem',emoji:'🌲',total:0,feitos:0,aberto:false},
    {nome:'Godheim',capa:'Godheim',emoji:'🏰',total:0,feitos:0,aberto:false}
  ];
  lista.innerHTML='<div id="fofo-grid">'+biomas.map(function(b){
    var acao=b.aberto ? 'onclick="abrirBiomaFofoB01()"' : 'onclick="mostrarNotificacao(\'🔒 '+b.nome+' — em breve no B01.\')"';
    return '<div class="portal-reino'+(b.aberto?' aberto':' fechado')+'" '+acao+'>'+capaBiomaHTML(b.capa,b.emoji)+'<div class="portal-legenda">'+b.nome+'<br><small>'+(b.total?b.feitos+'/'+b.total+' 📗':'Em breve')+'</small></div></div>';
  }).join('')+'</div>';
}

/* ---------- BLOCO 2: ARVORE — 9 Reinos, cada imagem e portal pra mini-torre ---------- */
var REINOS_B01 = [
  { nome:'Midgard', bioma:'Charco da Vida', aberto:true, icone:'img/img recursos/MIDGARD.png', emoji:'🌿' },
  { nome:'Asgard', bioma:'Em breve', aberto:false, icone:'img/img recursos/ASGARD.png', emoji:'☀️' },
  { nome:'Vanaheim', bioma:'Em breve', aberto:false, icone:'img/img recursos/VANAHEIM.png', emoji:'🌸' },
  { nome:'Alfheim', bioma:'Em breve', aberto:false, icone:'img/img recursos/ALFHEIM.png', emoji:'🧝' },
  { nome:'Jotunheim', bioma:'Em breve', aberto:false, icone:'img/img recursos/Jotunheim.png', emoji:'🏔️' },
  { nome:'Svartalfheim', bioma:'Em breve', aberto:false, icone:'img/img recursos/SVARTALFHEIM.png', emoji:'⛏️' },
  { nome:'Niflheim', bioma:'Em breve', aberto:false, icone:'img/img recursos/NIFLHEIM.png', emoji:'❄️' },
  { nome:'Muspelheim', bioma:'Em breve', aberto:false, icone:'img/img recursos/Muspelheim.png', emoji:'🔥' },
  { nome:'Helheim', bioma:'Em breve', aberto:false, icone:'img/img recursos/HELHEIM.png', emoji:'💀' }
];
function renderizarArvoreB01(){
  var grid=document.getElementById('arvore-grid'); if(!grid) return;
  var resumo=document.getElementById('arvore-resumo');
  var frag=(statusSkoll.fragmentosHistoria||[]).length;
  if(resumo) resumo.innerText='🌳 Yggdrasil — Fragmentos: '+frag+'/9 | Toque num reino pra entrar na mini-torre';
  grid.innerHTML=REINOS_B01.map(function(r){
    var acao=r.aberto ? 'onclick="abrirMiniTorreB01NaArvore()"' : 'onclick="mostrarNotificacao(\'🔒 '+r.nome+' — caminho selado. Em breve.\')"';
    return '<div class="portal-reino'+(r.aberto?' aberto':' fechado')+'" '+acao+'>'
      +'<img src="'+r.icone+'" onerror="this.outerHTML=\'<div class=portal-emoji>'+r.emoji+'</div>\'">'
      +'<small class="portal-legenda">'+(r.aberto?r.bioma:'🔒 Em breve')+'</small></div>';
  }).join('');
}

/* Jogador escolhe: lista de mobs aberta ou recolhida. Fica salvo. */
function alternarFofopediaB01(){
  statusSkoll.fofoAberta = (statusSkoll.fofoAberta === false);
  if(typeof salvarJogo === 'function') salvarJogo();
  renderizarFofopediaB01();
}

/* ---------- ECOS DA TORRE: historia dos biomas + fragmentos da Arvore ---------- */
var ECOS_B01=[
  {id:'eco_origem_slimes', parte:1, titulo:'A Origem dos Slimes', bioma:'🌲 Charco da Vida',
   liberado:function(){ return (statusSkoll.paginasHistoria||[]).indexOf('pergaminho_B01')>=0; },
   texto:'<p>Em Midgard existe um pântano onde a vida nunca deixa de surgir.</p>'
     +'<p>Ali, os Slimes não são criaturas isoladas. Todos compartilham uma mesma origem: Tholl, a Slime Mãe.</p>'
     +'<p>Tholl é o coração daquele lugar. É dela que nasce a vida que se espalha pelas águas, pela lama e pelas raízes do pântano.</p>'
     +'<p>A Torre alterou o equilíbrio daquele mundo, mas não conseguiu apagar sua capacidade de se regenerar. Enquanto Tholl existir, novos Slimes continuarão surgindo e o pântano nunca desaparecerá por completo.</p>'
     +'<p>O Charco da Vida pode ser derrotado, contido ou transformado, mas sua origem permanece.</p>'
     +'<p><b>Enquanto Tholl existir, o Pântano sempre volta.</b></p>'},
  {id:'eco_fim_pantano', parte:2, titulo:'O Fim do Pântano?', bioma:'🌳 Fragmento da Árvore da Vida',
   liberado:function(){ return (statusSkoll.fragmentosHistoria||[]).indexOf('fragmento_B01')>=0; },
   texto:'<p>Tholl, a Slime Mãe, foi derrotada.</p>'
     +'<p>Com sua queda, o escolhido recuperou o primeiro fragmento da Árvore da Vida. Uma pequena parte da energia que havia sido perdida começou a retornar às raízes.</p>'
     +'<p>Por um instante, o Charco da Vida ficou em silêncio.</p>'
     +'<p>Mas aquele silêncio não significava o fim.</p>'
     +'<p>Tholl era a origem dos Slimes, e sua derrota não apagou a existência do pântano. Apenas interrompeu seu ciclo por enquanto.</p>'
     +'<p>Midgard começou a se remontar, mas ainda há muito a recuperar.</p>'
     +'<p>O Pântano acabou mesmo?</p>'
     +'<p><b>Não. O Pântano não acabou. Ele só foi contido. Por enquanto.</b></p>'}
];

var RATATOSK_SPRITE_B01='img/img recursos/ratatosk_npc_cutout.png';
function cabecalhoRatatoskB01(fala){
  return '<div style="display:flex;gap:10px;align-items:center;text-align:left;margin-bottom:8px;">'
    +'<img src="'+RATATOSK_SPRITE_B01+'" style="width:72px;height:72px;object-fit:contain;" onerror="this.style.display=\'none\'">'
    +'<div><b>🐿️ Ratatosk</b><br><small><i>"'+fala+'"</i></small></div></div>';
}
var ECOS_LOCAIS_B01=[
  {nome:'Charco da Vida', capa:'Pantano', emoji:'🌲', aberto:true},
  {nome:'Goblins', capa:'Goblins', emoji:'👺', aberto:false},
  {nome:'Cemitério', capa:'Cemiterio', emoji:'💀', aberto:false},
  {nome:'Oásis', capa:'Oásis', emoji:'🌴', aberto:false},
  {nome:'Pirâmides', capa:'Piramides', emoji:'🏰', aberto:false},
  {nome:'Caverna de Gelo', capa:'Caverna de Gelo', emoji:'🧊', aberto:false},
  {nome:'Forja Antiga', capa:'Forja Antiga', emoji:'🔥', aberto:false},
  {nome:'Reino Selvagem', capa:'Reino Selvagem', emoji:'🌲', aberto:false},
  {nome:'Godheim', capa:'Godheim', emoji:'🏰', aberto:false}
];
function alternarEcoLocalB01(nome){
  statusSkoll.ecosAbertos=statusSkoll.ecosAbertos||{};
  statusSkoll.ecosAbertos[nome]=(statusSkoll.ecosAbertos[nome]===false);
  if(typeof salvarJogo==='function') salvarJogo();
  renderizarEcosB01();
}
function folhaMobLiberadaB01(m){ return (statusSkoll.fofopedia[m.nome]||0)>=5; }
function renderizarEcosB01(){
  var box=document.getElementById('ecos-conteudo'); if(!box) return;
  var mobs=LISTA_MOBS_BIOMAS[1]||[];
  var folhas=mobs.filter(folhaMobLiberadaB01).length;
  var ecosFeitos=ECOS_B01.filter(function(e){return e.liberado();}).length;
  var pctEcos=Math.round(ecosFeitos/2*100), pctFolhas=mobs.length?Math.round(folhas/mobs.length*100):0;
  var html=cabecalhoRatatoskB01('Eu corro pela Árvore inteira, lobinho. Cada fragmento que tu achar, eu te conto a história.')
    +'<div class="ecos-resumo">🔮 <b>Ecos da Torre</b> — toque num local pra abrir'
    +'<br>📜 Ecos '+ecosFeitos+'/2<div class="ecos-barra"><div style="width:'+pctEcos+'%"></div></div>'
    +'🍃 Folhas de mob '+folhas+'/'+mobs.length+' <small>(Fofopédia 5x gera a folha)</small><div class="ecos-barra"><div style="width:'+pctFolhas+'%"></div></div></div>';
  var fechados=[];
  ECOS_LOCAIS_B01.forEach(function(local){
    if(!local.aberto){ fechados.push(local); return; }
    var aberto=!statusSkoll.ecosAbertos || statusSkoll.ecosAbertos[local.nome]!==false;
    var totalLocal=ECOS_B01.length+mobs.length;
    var feitosLocal=ecosFeitos+folhas;
    html+='<div class="ecos-local" style="background-image:linear-gradient(rgba(20,60,25,.55),rgba(20,60,25,.75)),url(\'img/img recursos/'+local.capa+'.png\');" onclick="alternarEcoLocalB01(\''+local.nome+'\')">'
      +local.emoji+' '+local.nome+' &nbsp; '+feitosLocal+'/'+totalLocal+' '+(aberto?'▼':'▶')+'</div>';
    if(!aberto) return;
    html+=ECOS_B01.map(function(e){
      var ok=e.liberado();
      return '<div class="eco-card '+(ok?'liberado':'trancado')+'" onclick="abrirEcoB01(\''+e.id+'\')">'
        +'<b>'+(e.parte===1?'📜':'🌳')+' '+(ok?e.titulo:'???')+'</b> '+(ok?'✅':'🔒')
        +'<br><small>'+e.bioma+(ok?' — toque pra ler':' — ainda não encontrado')+'</small></div>';
    }).join('');
    html+='<div class="alq-titulo">🍃 Folhas dos Mobs '+folhas+'/'+mobs.length+'</div><div class="folhas-grid">';
    html+=mobs.map(function(m){
      var q=statusSkoll.fofopedia[m.nome]||0;
      var ok=folhaMobLiberadaB01(m);
      var pips=''; for(var i=0;i<5;i++) pips+=(i<Math.min(q,5)?'🟢':'⚫');
      return '<div class="folha-card'+(ok?'':' trancada')+'" onclick="abrirFolhaMobB01(\''+m.nome+'\')">'
        +'<div class="icone-slot"><img src="'+(m.sprite||'')+'" style="width:52px;height:52px;object-fit:contain;'+(q>0?'':'filter:brightness(0);')+'" onerror="this.style.display=\'none\'"></div>'
        +'<b>🍃 '+(q>0?m.display:'???')+'</b><br><span class="pips">'+pips+'</span>'
        +'<br><small>'+(ok?'✅ Toque pra ler':Math.min(q,5)+'/5 na Fofopédia')+'</small></div>';
    }).join('')+'</div>';
  });
  if(fechados.length) html+='<div class="alq-titulo">🔒 Locais não descobertos</div><div class="ecos-fechados">'
    +fechados.map(function(l){return '<div class="eco-fechado"><img src="img/img recursos/'+l.capa+'.png" onerror="this.style.display=\'none\'"><div class="legenda"><b>'+l.nome+'</b> 🔒<br><small>Não descoberto</small></div></div>';}).join('')+'</div>';
  box.innerHTML=html;
}
function abrirFolhaMobB01(nome){
  var m=(LISTA_MOBS_BIOMAS[1]||[]).find(function(x){return x.nome===nome;}); if(!m) return;
  var q=statusSkoll.fofopedia[m.nome]||0;
  if(!folhaMobLiberadaB01(m)){ mostrarNotificacao('🔒 Folha trancada: derrote '+(q>0?m.display:'esse mob')+' 5x na Fofopédia ('+Math.min(q,5)+'/5).'); return; }
  var box=document.getElementById('fofo-modal-conteudo'); if(!box) return;
  box.innerHTML=cabecalhoRatatoskB01('Tu já apanhou tanto desse aí que merece a folha dele. Toma.')+'<small>🍃 Folha de História — Charco da Vida</small><h3>'+m.display+'</h3>'
    +'<img src="'+(m.sprite||'')+'" style="width:110px;" onerror="this.style.display=\'none\'">'
    +'<div style="text-align:left;"><p>'+(FOFOPEDIA_LORE_B01[m.nome]||'...')+'</p>'
    +'<p>📍 Charco da Vida | ⚔️ Lv '+m.lv+'<br>🧪 '+m.elemento+' | '+m.tipo+'<br>✨ Passiva: '+(m.passiva||'—')+'</p></div>';
  var modal=document.getElementById('fofo-modal'); if(modal) modal.classList.add('aberto');
}
function abrirEcoB01(id){
  var e=ECOS_B01.find(function(x){return x.id===id;}); if(!e) return;
  if(!e.liberado()){ mostrarNotificacao('🔒 Eco ainda não encontrado. Explore a mini-torre.'); return; }
  var box=document.getElementById('fofo-modal-conteudo'); if(!box) return;
  box.innerHTML=cabecalhoRatatoskB01(e.parte===1?'Senta aí, lobinho. Esse fragmento eu vi com meus próprios olhos...':'Esse aqui eu guardei pra quando tu vencesse ela. Escuta...')+'<small>'+e.bioma+'</small><h3>'+e.titulo+'</h3><div style="text-align:left;">'+e.texto+'</div>';
  var modal=document.getElementById('fofo-modal'); if(modal) modal.classList.add('aberto');
}
