/* ============================================================
   TORRE NEGRA — dados-B01.js — B01 ONLY | Parte 1
   ÚNICO arquivo de dados do B01. Nada de B02/B03 aqui.
   ============================================================ */

/* ---------- MOBS NORMAIS — 5 slimes (andares 01-10) ---------- */
var MOBS_B01_NORMAIS = [
  { nome:'slime_verde', display:'Slime Verde', lv:1, hp:60, mp:15, for:8, vig:8, agi:6, int:5, sab:5, sor:5, elemento:'Água', tipo:'Corpo', passiva:'Divisão', gold:8, xp:18, sprite:'img/img pantano/Slime-verde.png', spriteDiv:'img/img pantano/Slime-verde-div.png' },
  { nome:'slime_azul', display:'Slime Azul', lv:2, hp:75, mp:18, for:9, vig:9, agi:6, int:6, sab:5, sor:5, elemento:'Água', tipo:'Corpo', passiva:'Divisão', gold:10, xp:22, sprite:'img/img pantano/Slime-azul.png', spriteDiv:'img/img pantano/Slime-azul-div.png' },
  { nome:'slime_vermelho', display:'Slime Vermelho', lv:3, hp:90, mp:20, for:11, vig:9, agi:7, int:6, sab:6, sor:6, elemento:'Fogo', tipo:'Corpo', passiva:'Divisão', gold:12, xp:26, sprite:'img/img pantano/Slime-vermelho.png', spriteDiv:'img/img pantano/Slime-vermelho-div.png' },
  { nome:'slime_amarelo', display:'Slime Amarelo', lv:4, hp:105, mp:22, for:12, vig:10, agi:8, int:7, sab:6, sor:7, elemento:'Elétrico', tipo:'Corpo', passiva:'Divisão', gold:13, xp:30, sprite:'img/img pantano/Slime-amarelo.png', spriteDiv:'img/img pantano/Slime-amarelo-div.png' },
  { nome:'slime_roxo', display:'Slime Roxo', lv:5, hp:120, mp:25, for:13, vig:11, agi:8, int:8, sab:7, sor:7, elemento:'Veneno', tipo:'Corpo', passiva:'Divisão', gold:15, xp:34, sprite:'img/img pantano/Slime-roxo.png', spriteDiv:'img/img pantano/Slime-roxo-div.png' }
];

/* ---------- SLIME-ROSA — shiny raro, ~5% no lugar de um slime normal ---------- */
var SLIME_ROSA = { nome:'slime_rosa', display:'Slime-Rosa (Shiny)', lv:1, hp:60, mp:20, for:8, vig:8, agi:6, int:5, sab:5, sor:5, elemento:'Água', tipo:'Corpo', passiva:'Divide 50%', gold:18, xp:30, sprite:'img/img pantano/Slime-rosa.png', spriteDiv:'img/img pantano/Slime-rosa-div.png', shiny:true };

/* ---------- MINI-CHEFE — andar 11 ---------- */
var XAMA_B01 = { nome:'slime_xama', display:'Slime Xamã', lv:8, hp:240, mp:48, for:18, vig:16, agi:10, int:16, sab:14, sor:10, elemento:'Veneno', tipo:'Corpo', passiva:'Aura de Veneno (não divide)', gold:60, xp:140, sprite:'img/img pantano/Slime-xama.png', spriteDiv:'img/img pantano/Slime-xama-div.png', isMiniBoss:true, naoDivide:true,
  nomeAtaque:'Cuspe Venenoso', nomeEspecial:'Rugido da Aura',
  spritesAtaque:['img/img pantano/chefes/sapo_1_cuspe_jato.png','img/img pantano/chefes/sapo_2_cuspe_poca.png'],
  spritesEspecial:['img/img pantano/chefes/sapo_3_aura.png','img/img pantano/chefes/sapo_5_rugido.png'] };

/* ---------- CHEFE — andar 12 ---------- */
var THOLL_REI_B01 = { nome:'tholl_rei', display:'Ghor, o Rei do Lodo', lv:12, hp:520, mp:250, for:30, vig:25, agi:12, int:18, sab:15, sor:10, elemento:'Veneno', tipo:'Corpo', passiva:'Esfera de Ácido + Divisão Final', gold:120, xp:300, sprite:'img/img pantano/Slime-king.png', spriteDiv:'img/img pantano/Slime-king-div.png', isBoss:true,
  nomeAtaque:'Clavada do Ogro', nomeEspecial:'Lançamento de Pedra',
  spritesAtaque:['img/img pantano/chefes/troll_0_levanta_clava.png','img/img pantano/chefes/troll_1_golpe_clava.png','img/img pantano/chefes/troll_2_pancada_chao.png'],
  spritesEspecial:['img/img pantano/chefes/troll_3_segura_pedra.png','img/img pantano/chefes/troll_4_arremessa_pedra.png','img/img pantano/chefes/troll_5_impacto_pedra.png'] };
var THOLL_MAE_B01 = { nome:'tholl_mae', display:'Tholl, Slime Mãe', lv:20, hp:1800, mp:400, for:52, vig:38, agi:14, int:30, sab:28, sor:15, elemento:'Veneno', tipo:'Corpo', passiva:'Mãe do Pântano + Esfera de Ácido', gold:270, xp:700, sprite:'img/img pantano/Tholl (Lendária).png', isLendaria:true,
  nomeAtaque:'Lança Arcana do Charco', nomeEspecial:'Conjuração das Crias',
  spritesAtaque:['img/img pantano/chefes/bruxa_0_conjurando_a.png','img/img pantano/chefes/bruxa_2_lancando_esfera.png'],
  spritesEspecial:['img/img pantano/chefes/bruxa_1_conjurando_b.png','img/img pantano/chefes/bruxa_2_lancando_esfera.png'] };
var THOLL_B01 = THOLL_REI_B01; /* compatibilidade: THOLL_B01 = Ghor */

/* ---------- ELITES DA MINI-TORRE B01 ---------- */
var ELITES_MINI_TORRE_B01 = {
  entrada: { nome:'slime_azul_elite', display:'Slime Azul Elite (Fúria)', lv:15, hp:560, mp:40, for:38, vig:18, agi:11, int:10, sab:10, sor:8, elemento:'Água', tipo:'Corpo', passiva:'Fúria', gold:72, xp:110, sprite:'img/img pantano/Slime-azul-elite.png', spriteDiv:'img/img pantano/Slime-azul-elite-div.png', naoDivide:true },
  porta1: { nome:'slime_azul_elite', display:'Slime Azul Elite', lv:14, hp:500, mp:35, for:34, vig:17, agi:10, int:10, sab:10, sor:8, elemento:'Água', tipo:'Corpo', passiva:'Veneno', gold:66, xp:110, sprite:'img/img pantano/Slime-azul-elite.png', spriteDiv:'img/img pantano/Slime-azul-elite-div.png', naoDivide:true },
  porta2: { nome:'slime_verde_elite', display:'Slime Verde Elite', lv:14, hp:500, mp:35, for:34, vig:17, agi:10, int:10, sab:10, sor:8, elemento:'Grama', tipo:'Corpo', passiva:'Veneno', gold:66, xp:110, sprite:'img/img pantano/Slime-verde-elite.png', spriteDiv:'img/img pantano/Slime-verde-elite-div.png', naoDivide:true },
  porta3: { nome:'slime_vermelho_elite', display:'Slime Vermelho Elite', lv:15, hp:540, mp:40, for:36, vig:18, agi:11, int:11, sab:10, sor:8, elemento:'Fogo', tipo:'Corpo', passiva:'Veneno', gold:72, xp:110, sprite:'img/img pantano/Slime-vermelho-elite.png', spriteDiv:'img/img pantano/Slime-vermelho-elite-div.png', naoDivide:true },
  porta4: null // Porta 4 usa THOLL_B01 (chefe da mini-torre = Fragmento)
};

/* ---------- ITENS B01 ---------- */
var ITENS_B01 = {
  'nucleo-dourado': { id:'nucleo-dourado', nome:'Núcleo Dourado', tipo:'material', desc:'Material do Ritual da Tholl (consome).', icone:'img/img pantano/nucleo_dourado_cutout.png' },
  'pedra-agua': { id:'pedra-de-agua', nome:'Pedra de Água', tipo:'material', desc:'Material do Ritual da Tholl (consome).', icone:'img/img pantano/pedra_de_agua_cutout.png' },
  'erva-cura': { id:'erva-cura', nome:'Erva Cura', tipo:'material', desc:'Material do Ritual da Tholl (consome).', icone:'img/img pantano/erva_cura_cutout.png' },
  'chave-pegajosa': { id:'chave-pegajosa', nome:'Chave Pegajosa', tipo:'chave', desc:'Chave do B01 (consome no Ritual). Só funciona no próprio bioma.', icone:'img/img pantano/chave_pegajosa_cutout.png' },
  'fragmento-arvore-B01': { id:'fragmento-arvore-B01', nome:'Fragmento da Árvore da Vida', tipo:'fragmento', desc:'Drop da Tholl na mini-torre B01. 1ª vez por bioma.', icone:'img/img pantano/mini-torre-pantano-pergaminho.jpeg' },
  'pocao-hp-50': { id:'pocao_hp_50', nome:'Poção HP 50%', tipo:'cura_hp_50', desc:'Restaura 50% do HP.', precoVenda:50 },
  'pocao-mp-50': { id:'pocao_mp_50', nome:'Poção MP 50%', tipo:'cura_mp_50', desc:'Restaura 50% do MP.', precoVenda:50 }
};

/* ---------- RITUAL DA THOLL — entrada da mini-torre B01 ---------- */
var RITUAL_THOLL = [
  { id:'nucleo-dourado', nome:'Núcleo Dourado', qtd:1, consome:true },
  { id:'pedra-de-agua', nome:'Pedra de Água', qtd:2, consome:true },
  { id:'erva-cura', nome:'Erva Cura', qtd:3, consome:true },
  { id:'coroa-slime', nome:'Coroa de Slime', qtd:1, consome:false, ataque:3, defesa:4, hpMaxPct:8 }, // catalisador — NÃO é consumida
  { id:'chave-pegajosa', nome:'Chave Pegajosa', qtd:1, consome:true }
];

/* ---------- MISSÕES B01 — Charco da Vida (nome de tela) ---------- */
var MISSOES_B01 = [
  {
    "id": "b01_m1",
    "codigo": "B1-01",
    "titulo": "PRIMEIRA LIMPEZA",
    "dificuldade": "Fácil",
    "tipo": "Matar",
    "objetivo": "Derrote 5 Slimes Azuis",
    "historia": "O pântano acordou infestado. Ratatosk aponta as poças azuis se mexendo: \"Começa pelos azuis, filhote. Se não limpar a entrada, a torre nem abre caminho.\"",
    "recompensaOuro": 50
  },
  {
    "id": "b01_m2",
    "codigo": "B1-02",
    "titulo": "GEL PARA PESQUISA",
    "dificuldade": "Fácil",
    "tipo": "Buscar",
    "objetivo": "Colete 4 Essências de Slime (Slime Azul)",
    "historia": "O gel azul guarda a água do pântano sem apodrecer. Ratatosk quer estudar por que ele não seca nunca: \"Traz o gel inteiro, sem morder no caminho.\"",
    "recompensaOuro": 50
  },
  {
    "id": "b01_m3",
    "codigo": "B1-03",
    "titulo": "CHAMAS COLORIDAS",
    "dificuldade": "Fácil",
    "tipo": "Matar",
    "objetivo": "Derrote 3 Slimes Vermelhos",
    "historia": "Pontos de fogo andando sobre a lama. Os vermelhos queimam as raízes e espalham o veneno do pântano. Apagar eles é proteger o caminho.",
    "recompensaOuro": 50
  },
  {
    "id": "b01_m4",
    "codigo": "B1-04",
    "titulo": "OLHOS ELÉTRICOS",
    "dificuldade": "Fácil",
    "tipo": "Caçar",
    "objetivo": "Derrote 3 Slimes Amarelos",
    "historia": "Faíscas pulando entre as árvores mortas. Os amarelos enxergam no escuro e avisam os outros slimes. Derruba os olhos do pântano primeiro.",
    "recompensaOuro": 50
  },
  {
    "id": "b01_m5",
    "codigo": "B1-05",
    "titulo": "ERVAS NO CAMINHO",
    "dificuldade": "Médio",
    "tipo": "Buscar",
    "objetivo": "Colete 5 Ervas Cura (Slime Verde)",
    "historia": "Os verdes carregam a erva que cura o veneno do próprio pântano. Ironia da torre: o remédio anda dentro do bicho que envenena.",
    "recompensaOuro": 100
  },
  {
    "id": "b01_m6",
    "codigo": "B1-06",
    "titulo": "CONTROLE DA DIVISÃO",
    "dificuldade": "Médio",
    "tipo": "Caçar",
    "objetivo": "Derrote 8 Slimes de qualquer tipo",
    "historia": "Eles se dividem quando estão morrendo, e cada metade volta com o veneno dobrado. Se deixar multiplicar, o andar vira um mar de gel. Controle a divisão.",
    "recompensaOuro": 100
  },
  {
    "id": "b01_m7",
    "codigo": "B1-07",
    "titulo": "PEDRAS ELEMENTAIS",
    "dificuldade": "Médio",
    "tipo": "Buscar",
    "objetivo": "Colete 2 Pedras de Água + 2 Pedras de Fogo",
    "historia": "Dentro de alguns slimes endurece uma pedra do elemento dele. Água e fogo lado a lado, sem se apagar. Ratatosk: \"Isso não é natural. A torre tá vazando.\"",
    "recompensaOuro": 100
  },
  {
    "id": "b01_m8",
    "codigo": "B1-08",
    "titulo": "NÚCLEO DOURADO",
    "dificuldade": "Médio",
    "tipo": "Buscar",
    "objetivo": "Obtenha 2 Núcleos Dourados (Slime Amarelo)",
    "historia": "Raro, o amarelo guarda um núcleo que brilha como ouro e cheira a tempestade. É peça de ritual e de alquimia. Quem tem núcleo, tem chave.",
    "recompensaOuro": 100
  },
  {
    "id": "b01_m9",
    "codigo": "B1-09",
    "titulo": "AMEAÇA VERDE",
    "dificuldade": "Difícil",
    "tipo": "Caçar",
    "objetivo": "Derrote 8 Slimes Verdes + 5 Slimes Amarelos",
    "historia": "Verdes envenenando, amarelos avisando. Juntos eles montaram uma guarda no meio do pântano. Quebra a guarda antes de subir pro Xamã.",
    "recompensaOuro": 200
  },
  {
    "id": "b01_m10",
    "codigo": "B1-10",
    "titulo": "COROA DO PÂNTANO GELATINOSO",
    "dificuldade": "Difícil",
    "tipo": "Matar",
    "objetivo": "Derrote Tholl, o Rei Slime (boss, andar 12)",
    "historia": "No topo do pântano senta Tholl, coroado com o próprio gel. Ele não chama ninguém: cospe ácido, envenena forte e, morrendo, se divide em dois. A coroa dele é a prova de que o B01 caiu.",
    "recompensaOuro": 200
  }
];

/* ---------- COMPATIBILIDADE: Fofopédia espera LISTA_MOBS_BIOMAS ---------- */
var LISTA_MOBS_BIOMAS = { 1: MOBS_B01_NORMAIS.concat([SLIME_ROSA, XAMA_B01, THOLL_REI_B01]) };

/* ---------- VÍDEOS DAS SALAS DA MINI-TORRE B01 ---------- */
var VIDEO_SALAS = {
  entrada: 'Video/floresta-boss.mp4',
  bau: 'Video/floresta-bau.mp4',
  pocao: 'Video/floresta-poção.mp4',
  pergaminho: 'Video/floresta-pergaminho.mp4',
  espada: 'Video/floresta-boss.mp4'
};

/* ---------- SPRITES B01 (para 08-visual.js) ---------- */
var SPRITES_B01 = {};
MOBS_B01_NORMAIS.forEach(function(m){ SPRITES_B01[m.nome] = m.sprite; });
SPRITES_B01['slime_rosa'] = SLIME_ROSA.sprite;
SPRITES_B01['slime_xama'] = XAMA_B01.sprite;
SPRITES_B01['tholl_rei'] = THOLL_REI_B01.sprite;
SPRITES_B01['tholl_mae'] = THOLL_MAE_B01.sprite;
SPRITES_B01['slime_azul_elite'] = 'img/img pantano/Slime-azul-elite.png';
SPRITES_B01['slime_verde_elite'] = 'img/img pantano/Slime-verde-elite.png';
SPRITES_B01['slime_vermelho_elite'] = 'img/img pantano/Slime-vermelho-elite.png';

/* ============================================================
   BANCO DE DADOS B01 — atualizado: loja, drops, ferreiro, únicos
   Pastas: consumível img/recursos/ | equipamento img/equipamentos/ | drop img/pantano/
   ============================================================ */
var CONSUMIVEIS_LOJA_B01 = [
  { id:'pocao_hp_25', nome:'Poção de HP 25%', tipo:'cura_hp', curaPct:25, efeito:'cura_hp_25', preco:80, icone:'img/img lojas/pocao_hp_25.png' },
  { id:'pocao_hp_50', nome:'Poção de HP 50%', tipo:'cura_hp', curaPct:50, efeito:'cura_hp_50', preco:150, icone:'img/img lojas/pocao_hp_50.png' },
  { id:'pocao_hp_75', nome:'Poção de HP 75%', tipo:'cura_hp', curaPct:75, efeito:'cura_hp_75', preco:220, icone:'img/img lojas/pocao_hp_75.png' },
  { id:'pocao_hp_100', nome:'Poção de HP 100%', tipo:'cura_hp', curaPct:100, efeito:'cura_hp_100', preco:300, icone:'img/img lojas/pocao_hp_100.png' },
  { id:'pocao_mp_25', nome:'Poção de MP 25%', tipo:'cura_mp', curaPct:25, efeito:'cura_mp_25', preco:80, icone:'img/img lojas/pocao_mp_25.png' },
  { id:'pocao_mp_50', nome:'Poção de MP 50%', tipo:'cura_mp', curaPct:50, efeito:'cura_mp_50', preco:150, icone:'img/img lojas/pocao_mp_50.png' },
  { id:'pocao_mp_75', nome:'Poção de MP 75%', tipo:'cura_mp', curaPct:75, efeito:'cura_mp_75', preco:220, icone:'img/img lojas/pocao_mp_75.png' },
  { id:'pocao_mp_100', nome:'Poção de MP 100%', tipo:'cura_mp', curaPct:100, efeito:'cura_mp_100', preco:300, icone:'img/img lojas/pocao_mp_100.png' },
  { id:'antidoto', nome:'Antídoto', tipo:'cura_status', curaStatus:'veneno', efeito:'status_veneno', preco:60, icone:'img/img lojas/antidoto_cutout.png' },
  { id:'bandagem', nome:'Bandagem', tipo:'cura_status', curaStatus:'sangramento', efeito:'status_sangramento', preco:60, icone:'img/img lojas/bandagem_cutout.png' },
  { id:'agua_pura', nome:'Água Benta', tipo:'cura_status', curaStatus:'maldicao', efeito:'status_maldicao', preco:90, icone:'img/img lojas/agua_benta_cutout.png' },
  { id:'panaceia', nome:'Panaceia', tipo:'cura_status', curaStatus:'paralisia', efeito:'status_paralisia', preco:120, icone:'img/img lojas/panaceia_cutout.png' },
];
/* BLOCO 8: COMUM 100% | INCOMUM 25% | RARO 5% — cada drop rola separado */
var DROPS_B01 = {
  slime_azul: [{ id:'essencia-de-slime', nome:'Essência de Slime', chance:100, raridade:'comum', icone:'img/img pantano/essencia_de_slime_v2_cutout.png' }, { id:'pedra-de-agua', nome:'Pedra de Água', chance:25, raridade:'incomum', icone:'img/img pantano/pedra_de_agua_cutout.png' }, { id:'nucleo-de-slime', nome:'Núcleo de Slime', chance:5, raridade:'raro', icone:'img/img pantano/nucleo_de_slime_cutout.png' }],
  slime_vermelho: [{ id:'gel-vermelho', nome:'Gel Vermelho', chance:100, raridade:'comum', icone:'img/img pantano/gel_do_slime_cutout.png' }, { id:'pedra-de-fogo', nome:'Pedra de Fogo', chance:25, raridade:'incomum', icone:'img/img pantano/pedra_de_fogo_cutout.png' }, { id:'essencia-de-fogo', nome:'Essência de Fogo', chance:5, raridade:'raro', icone:'img/img pantano/essencia_de_fogo_cutout.png' }],
  slime_amarelo: [{ id:'pocao_mp_50', nome:'Poção de MP 50%', chance:100, raridade:'comum', icone:'img/img lojas/pocao_mp_50.png' }, { id:'pedra-de-raio', nome:'Pedra de Raio', chance:25, raridade:'incomum', icone:'img/img pantano/pedra_de_raio_cutout.png' }, { id:'nucleo-dourado', nome:'Núcleo Dourado', chance:25, raridade:'raro', icone:'img/img pantano/nucleo_dourado_cutout.png' }],
  slime_verde: [{ id:'erva-cura', nome:'Erva Cura', chance:100, raridade:'comum', icone:'img/img pantano/erva_cura_cutout.png' }, { id:'pedra-de-grama', nome:'Pedra de Grama', chance:25, raridade:'incomum', icone:'img/img pantano/pedra_de_grama_cutout.png' }, { id:'folha-do-slime', nome:'Folha do Slime', chance:5, raridade:'raro', icone:'img/img pantano/folha_do_slime_cutout.png' }],
  slime_rosa: [{ id:'gel-rosa', nome:'Gel Rosa', chance:100, raridade:'comum', icone:'img/img pantano/gosma_rosa_cutout.png', emoji:'🩷' }, { id:'pedra-de-rosa', nome:'Pedra de Rosa', chance:25, raridade:'incomum', icone:'img/img pantano/pedra_rosa_cutout.png', emoji:'🌸' }, { id:'nucleo-rosa', nome:'Núcleo Rosa', chance:5, raridade:'raro', icone:'img/img pantano/nucleo_rosa_cutout.png', emoji:'💗' }],
  slime_xama: [{ id:'chave-pegajosa', nome:'Chave Pegajosa', chance:100, raridade:'mini-boss', icone:'img/img pantano/chave_pegajosa_cutout.png' }, { id:'reliquia-slime', nome:'Relíquia de Slime', chance:50, raridade:'mini-boss', icone:'img/img equipamentos/Relíquia de Slime.png' }],
  tholl_rei: [{ id:'coroa-slime', nome:'Coroa de Slime', chance:100, raridade:'boss', icone:'img/img equipamentos/Coroa de Slime.png', ataque:3, defesa:4, hpMaxPct:8 }, { id:'reliquia-slime', nome:'Relíquia de Slime', chance:25, raridade:'boss', icone:'img/img equipamentos/Relíquia de Slime.png' }],
  tholl_mae: [{ id:'coracao-de-slime', nome:'Coração de Slime', chance:100, raridade:'lendaria', icone:'img/img pantano/coracao_de_slime_cutout.png' }, { id:'reliquia-slime', nome:'Relíquia de Slime', chance:25, raridade:'lendaria', icone:'img/img equipamentos/Relíquia de Slime.png' }, { id:'anel-gosma', nome:'Anel de Gosma', chance:75, raridade:'lendaria', icone:'img/img equipamentos/Anel de Gosma.png' }, { id:'amuleto-slime-mae', nome:'Amuleto da Slime Mãe', chance:75, raridade:'lendaria', icone:'img/img equipamentos/Amuleto da Slime Mãe.png' }],
};
/* Notas de drop: Rosa ~5% shiny + mais gold | Xamã Relíquia 50% + 10% separado de vir +1 a +3 | Anel de Gosma 75% | Amuleto 75% | Coroa Tholl 100% */
var EQUIPAMENTOS_FERREIRO_B01 = [
  { id:'garra-aprendizado', nome:'Garra de Aprendizado', tipo:'equip', slot:'arma', ataque:4, defesa:0, preco:60, lvMin:1, elemento:null, bonusElementalPct:0, emoji:'🐾', icone:'img/img equipamentos/Garra de Aprendizado.png', desc:'Neutra T00' },
  { id:'garras-ferro', nome:'Garras de Ferro', tipo:'equip', slot:'arma', ataque:9, defesa:0, preco:150, lvMin:1, elemento:null, bonusElementalPct:0, emoji:'🐾', icone:'img/img equipamentos/Garras de Ferro.png', desc:'Neutra T01' },
  { id:'garras-aco', nome:'Garras de Aço', tipo:'equip', slot:'arma', ataque:14, defesa:0, preco:270, lvMin:8, elemento:null, bonusElementalPct:0, emoji:'🐾', icone:'img/img equipamentos/Garras de Aço.png', desc:'Neutra T02' },
  { id:'arco-ferro', nome:'Arco de Ferro', tipo:'equip', slot:'arma', ataque:5, defesa:0, preco:120, lvMin:1, elemento:'Eletricidade', bonusElementalPct:5, emoji:'⚡', icone:'img/img equipamentos/Arco Ferro.png', desc:'Thunder T00' },
  { id:'arco-prata-lua', nome:'Arco Prata da Lua', tipo:'equip', slot:'arma', ataque:10, defesa:0, preco:330, lvMin:8, elemento:'Eletricidade', bonusElementalPct:10, emoji:'⚡', icone:'img/img equipamentos/Arco Prata da Lua.png', desc:'Thunder T01 +10% Dano Eletricidade' },
  { id:'arco-chifre-tempestade', nome:'Arco Chifre da Tempestade', tipo:'equip', slot:'arma', ataque:15, defesa:0, preco:570, lvMin:15, elemento:'Eletricidade', bonusElementalPct:15, emoji:'⚡', icone:'img/img equipamentos/Arco Chifre da tempestade.png', desc:'Thunder T02 +15% Dano Eletricidade' },
  { id:'machadinha-brasa', nome:'Machadinha de Brasa', tipo:'equip', slot:'arma', ataque:5, defesa:0, preco:120, lvMin:1, elemento:'Fogo', bonusElementalPct:5, emoji:'🔥', icone:'img/img equipamentos/Machadinha de Brasa.png', desc:'Berserker T00' },
  { id:'machado-duplo-fogo', nome:'Machado Duplo de Fogo', tipo:'equip', slot:'arma', ataque:10, defesa:0, preco:330, lvMin:8, elemento:'Fogo', bonusElementalPct:10, emoji:'🔥', icone:'img/img equipamentos/Machado Dublo de fogo.png', desc:'Berserker T01 +10% Dano Fogo' },
  { id:'machado-batalha-magma', nome:'Machado de Batalha de Magma', tipo:'equip', slot:'arma', ataque:15, defesa:0, preco:570, lvMin:15, elemento:'Fogo', bonusElementalPct:15, emoji:'🔥', icone:'img/img equipamentos/Macho de Batalha de Magma.png', desc:'Berserker T02 +15% Dano Fogo' },
  { id:'garras-pedra', nome:'Garras de Pedra', tipo:'equip', slot:'arma', ataque:5, defesa:0, preco:120, lvMin:1, elemento:'Terra', bonusElementalPct:5, emoji:'🪨', icone:'img/img equipamentos/Garras de pedra.png', desc:'Guardião T00' },
  { id:'martelo-ferro', nome:'Martelo de Ferro', tipo:'equip', slot:'arma', ataque:10, defesa:0, preco:330, lvMin:8, elemento:'Terra', bonusElementalPct:10, emoji:'🪨', icone:'img/img equipamentos/Martelo de Ferro.png', desc:'Guardião T01 +10% Dano Terra' },
  { id:'martelo-obsidiana', nome:'Martelo de Obsidiana', tipo:'equip', slot:'arma', ataque:15, defesa:0, preco:570, lvMin:15, elemento:'Terra', bonusElementalPct:15, emoji:'🪨', icone:'img/img equipamentos/Martelo de Obsidiana.png', desc:'Guardião T02 +15% Dano Terra' },
  { id:'armadura-aprendizado', nome:'Armadura de Couro', tipo:'equip', slot:'armadura', ataque:0, defesa:2, preco:60, lvMin:1, elemento:null, resistenciaElementalPct:0, emoji:'🥋', icone:'img/img equipamentos/Armadura de Couro.png', desc:'Neutra T00' },
  { id:'armadura-ferro', nome:'Armadura de Ferro', tipo:'equip', slot:'armadura', ataque:0, defesa:4, preco:150, lvMin:1, elemento:null, resistenciaElementalPct:0, emoji:'🛡️', icone:'img/img equipamentos/Armadura de Ferro.png', desc:'Neutra T01' },
  { id:'armadura-aco', nome:'Armadura de Aço', tipo:'equip', slot:'armadura', ataque:0, defesa:7, preco:270, lvMin:8, elemento:null, resistenciaElementalPct:0, emoji:'🛡️', icone:'img/img equipamentos/Armadura de Aço.png', desc:'Neutra T02' },
  { id:'manto-couro-eletrico', nome:'Manto de Couro Elétrico', tipo:'equip', slot:'armadura', ataque:0, defesa:2, preco:120, lvMin:1, elemento:'Eletricidade', resistenciaElementalPct:5, emoji:'⚡', icone:'img/img equipamentos/Manto de Couro Elétrico.png', desc:'Thunder T00' },
  { id:'armadura-prata-lua', nome:'Armadura Prata da Lua', tipo:'equip', slot:'armadura', ataque:0, defesa:4, preco:330, lvMin:8, elemento:'Eletricidade', resistenciaElementalPct:10, emoji:'⚡', icone:'img/img equipamentos/Armadura Prata da Lua.png', desc:'Thunder T01 +10% Resist. Eletricidade' },
  { id:'manto-tempestade', nome:'Manto da Tempestade', tipo:'equip', slot:'armadura', ataque:0, defesa:6, preco:570, lvMin:15, elemento:'Eletricidade', resistenciaElementalPct:15, emoji:'⚡', icone:'img/img equipamentos/Manto da Tempestade.png', desc:'Thunder T02 +15% Resist. Eletricidade' },
  { id:'armadura-couro-queimado', nome:'Armadura de Couro Queimado', tipo:'equip', slot:'armadura', ataque:0, defesa:2, preco:120, lvMin:1, elemento:'Fogo', resistenciaElementalPct:5, emoji:'🔥', icone:'img/img equipamentos/Armadura de Couro Queimado.png', desc:'Berserker T00' },
  { id:'armadura-chamas', nome:'Armadura de Chamas', tipo:'equip', slot:'armadura', ataque:0, defesa:4, preco:330, lvMin:8, elemento:'Fogo', resistenciaElementalPct:10, emoji:'🔥', icone:'img/img equipamentos/Armadura de Chamas.png', desc:'Berserker T01 +10% Resist. Fogo' },
  { id:'armadura-magma', nome:'Armadura de Magma', tipo:'equip', slot:'armadura', ataque:0, defesa:6, preco:570, lvMin:15, elemento:'Fogo', resistenciaElementalPct:15, emoji:'🔥', icone:'img/img equipamentos/Armadura de Magma.png', desc:'Berserker T02 +15% Resist. Fogo' },
  { id:'armadura-pedra', nome:'Armadura de Pedra', tipo:'equip', slot:'armadura', ataque:0, defesa:2, preco:120, lvMin:1, elemento:'Terra', resistenciaElementalPct:5, emoji:'🪨', icone:'img/img equipamentos/Armadura de Pedra.png', desc:'Guardião T00' },
  { id:'armadura-ferro-reforcado', nome:'Armadura de Ferro Reforçado', tipo:'equip', slot:'armadura', ataque:0, defesa:4, preco:330, lvMin:8, elemento:'Terra', resistenciaElementalPct:10, emoji:'🪨', icone:'img/img equipamentos/Armadura de Ferro Reforçado.png', desc:'Guardião T01 +10% Resist. Terra' },
  { id:'armadura-obsidiana', nome:'Armadura de Obsidiana', tipo:'equip', slot:'armadura', ataque:0, defesa:6, preco:570, lvMin:15, elemento:'Terra', resistenciaElementalPct:15, emoji:'🪨', icone:'img/img equipamentos/Armadura de Obsidiana.png', desc:'Guardião T02 +15% Resist. Terra' },
  { id:'esc-madeira', nome:'Escudo de Madeira', tipo:'equip', slot:'escudo', ataque:0, defesa:1, preco:60, lvMin:1, emoji:'🪵', icone:'img/img equipamentos/Escudo de Madeira.png', bloquearPct:2, desc:'Escudo T00 +2% bloquear' },
  { id:'esc-ferro-negro', nome:'Escudo de Ferro Negro', tipo:'equip', slot:'escudo', ataque:0, defesa:2, preco:180, lvMin:1, emoji:'🛡️', icone:'img/img equipamentos/Escudo de Ferro negro.png', bloquearPct:3, desc:'Escudo T01 +3% bloquear' },
  { id:'esc-cristal', nome:'Escudo de Cristal', tipo:'equip', slot:'escudo', ataque:0, defesa:4, preco:360, lvMin:8, emoji:'💎', icone:'img/img equipamentos/Escudo de cristal.png', bloquearPct:5, desc:'Escudo T02 +5% bloquear' },
  { id:'esc-obsidiana', nome:'Escudo de Obsidiana', tipo:'equip', slot:'escudo', ataque:0, defesa:6, preco:570, lvMin:15, emoji:'🖤', icone:'img/img equipamentos/Escudo de Obsidiana.png', bloquearPct:7, desc:'Escudo T03 +7% bloquear' },
  { id:'colar-osso', nome:'Colar de Osso', tipo:'equip', slot:'colar', ataque:0, defesa:0, preco:60, lvMin:1, hpMaxPct:3, elemento:null, resistenciaElementalPct:0, emoji:'🦴', icone:'img/img equipamentos/Colar de Osso.png', desc:'T00 +3% HP máx' },
  { id:'colar-ferro-negro', nome:'Colar de Ferro Negro', tipo:'equip', slot:'colar', ataque:0, defesa:0, preco:180, lvMin:1, hpMaxPct:5, elemento:null, resistenciaElementalPct:0, emoji:'📿', icone:'img/img equipamentos/Colar de Ferro Negro.png', desc:'T01 +5% HP máx' },
  { id:'colar-cristal-charco', nome:'Colar de Cristal do Charco', tipo:'equip', slot:'colar', ataque:0, defesa:0, preco:360, lvMin:8, hpMaxPct:8, elemento:null, resistenciaElementalPct:0, emoji:'💎', icone:'img/img equipamentos/Colar de Cristal do Charco.png', desc:'T02 +8% HP máx' },
  { id:'colar-obsidiana', nome:'Colar de Obsidiana', tipo:'equip', slot:'colar', ataque:0, defesa:0, preco:570, lvMin:15, hpMaxPct:12, elemento:null, resistenciaElementalPct:0, emoji:'🖤', icone:'img/img equipamentos/Colar de Obsidiana.png', desc:'T03 +12% HP máx' },
  { id:'presa-tempestade', nome:'Presa da Tempestade', tipo:'equip', slot:'colar', ataque:0, defesa:0, preco:480, lvMin:8, hpMaxPct:5, elemento:'Eletricidade', resistenciaElementalPct:10, emoji:'⚡', icone:'img/img equipamentos/Presa da Tempestade.png', desc:'+5% HP máx, +15% Resist. Eletricidade' },
  { id:'coracao-brasa', nome:'Coração de Brasa', tipo:'equip', slot:'colar', ataque:0, defesa:0, preco:480, lvMin:8, hpMaxPct:5, elemento:'Fogo', resistenciaElementalPct:10, emoji:'🔥', icone:'img/img equipamentos/Coração de Brasa.png', desc:'+5% HP máx, +15% Resist. Fogo' },
  { id:'raiz-pedra', nome:'Raiz de Pedra', tipo:'equip', slot:'colar', ataque:0, defesa:0, preco:480, lvMin:8, hpMaxPct:5, elemento:'Terra', resistenciaElementalPct:10, emoji:'🪨', icone:'img/img equipamentos/Raiz de Pedra.png', desc:'+5% HP máx, +15% Resist. Terra' },
  { id:'anel-aprendiz', nome:'Anel do Aprendiz', tipo:'equip', slot:'anel', ataque:0, defesa:0, preco:60, lvMin:1, danoPct:3, elemento:null, bonusElementalPct:0, emoji:'💍', icone:'img/img equipamentos/Aneld do Aprendiz.png', desc:'T00 +3% Dano' },
  { id:'anel-ferro-negro', nome:'Anel de Ferro Negro', tipo:'equip', slot:'anel', ataque:0, defesa:0, preco:180, lvMin:1, danoPct:5, elemento:null, bonusElementalPct:0, emoji:'💍', icone:'img/img equipamentos/Anel de Ferro Negro.png', desc:'T01 +5% Dano' },
  { id:'anel-cristal-charco', nome:'Anel de Cristal do Charco', tipo:'equip', slot:'anel', ataque:0, defesa:0, preco:360, lvMin:8, danoPct:8, elemento:null, bonusElementalPct:0, emoji:'💎', icone:'img/img equipamentos/Anel do Cristal do Charco.png', desc:'T02 +8% Dano' },
  { id:'anel-obsidiana', nome:'Anel de Obsidiana', tipo:'equip', slot:'anel', ataque:0, defesa:0, preco:570, lvMin:15, danoPct:12, elemento:null, bonusElementalPct:0, emoji:'🖤', icone:'img/img equipamentos/Anel da Pedra de Obsidiana.png', desc:'T03 +12% Dano' },
  { id:'olho-tempestade', nome:'Olho da Tempestade', tipo:'equip', slot:'anel', ataque:0, defesa:0, preco:480, lvMin:8, danoPct:0, elemento:'Eletricidade', bonusElementalPct:13, emoji:'⚡', icone:'img/img equipamentos/Anel do Olho da Tempestade.png', criticoPct:5, desc:'+13% Dano Eletricidade, +5% Crítico' },
  { id:'brasa-viva', nome:'Brasa Viva', tipo:'equip', slot:'anel', ataque:0, defesa:0, preco:480, lvMin:8, danoPct:0, elemento:'Fogo', bonusElementalPct:13, emoji:'🔥', icone:'img/img equipamentos/Anel da Brasa Viva.png', queimarPct:5, desc:'+13% Dano Fogo, +5% Burn' },
  { id:'anel-montanha', nome:'Pedra da Montanha', tipo:'equip', slot:'anel', ataque:0, defesa:0, preco:480, lvMin:8, danoPct:0, elemento:'Terra', bonusElementalPct:13, emoji:'🪨', icone:'img/img equipamentos/Anel da Montanha.png', atordoarPct:5, desc:'+13% Dano Terra, +5% Stun' },
];
var UNICOS_DROP_B01 = [
  { id:'reliquia-slime', nome:'Relíquia de Slime', slot:'colar', ataque:3, defesa:3, hpMaxPct:8, regenHpPct:1, fonte:'Xamã 50% / Ghor 25% / Tholl 25%', icone:'img/img equipamentos/Relíquia de Slime.png', desc:'Único do Charco. +3 ATK, +3 DEF, +8% HP máx, regenera 1% do HP máx/turno.' },
  { id:'coroa-slime', nome:'Coroa de Slime', slot:'capacete', ataque:3, defesa:4, hpMaxPct:8, fonte:'Ghor, o Slime Rei — 100%', chance:100, icone:'img/img equipamentos/Coroa de Slime.png', desc:'Único do Charco. +4 ATK, +6 DEF, +5% HP máx. Catalisador do Ritual da Tholl (não é consumida).' },
  { id:'garra-slime', nome:'Garra de Slime', slot:'arma', ataque:11, defesa:0, danoVenenoPct:8, fonte:'Baú da mini-torre B01 — 1x', icone:'img/img equipamentos/Garra de Slime.png', desc:'Único do Charco. +11 ATK, +8% dano de Veneno.' },
  { id:'anel-gosma', nome:'Anel de Gosma', slot:'anel', ataque:2, defesa:2, regenHpPct:2, fonte:'Tholl, a Slime Mãe — 75%', chance:75, fixo:true, icone:'img/img equipamentos/Anel de Gosma.png', desc:'Único do Charco. +2 ATK, +2 DEF, regenera 2% do HP máx/turno.' },
  { id:'amuleto-slime-mae', nome:'Amuleto da Slime Mãe', slot:'colar', ataque:2, defesa:2, hpMaxPct:5, regenMpPct:3, fonte:'Tholl, a Slime Mãe — 75%', chance:75, fixo:true, icone:'img/img equipamentos/Amuleto da Slime Mãe.png', desc:'Único do Charco. +2 ATK, +2 DEF, +5% HP máx, regenera 3% do MP máx/turno.' }
];
/* Registra consumíveis, equipamentos e únicos no ITENS_B01 (inventário/loja/ferreiro leem daqui) */
CONSUMIVEIS_LOJA_B01.forEach(function(it){ ITENS_B01[it.id] = it; });
EQUIPAMENTOS_FERREIRO_B01.forEach(function(it){ it.tipo='equip'; ITENS_B01[it.id] = it; });
UNICOS_DROP_B01.forEach(function(it){ it.tipo='equip'; it.unico=true; ITENS_B01[it.id] = it; });
Object.keys(DROPS_B01).forEach(function(mob){ DROPS_B01[mob].forEach(function(it){ if(!ITENS_B01[it.id]) ITENS_B01[it.id] = { id:it.id, nome:it.nome, tipo:'material', icone:it.icone, emoji:it.emoji }; }); });
/* BLOCO 12: 8 deuses, buff Nv1 a Nv5 */
var DEUSES_B01 = [
  { id:'frigg', nome:'FRIGG', titulo:'Deusa do Destino', elemento:'Destino', bencao:'Véu de Frigg', img:'img/img recursos/Frigg.png', desc:'Rainha dos deuses. Tece o destino e protege quem ela ama.', niveis:['+5% HP Máx | +2% Esquiva', '+10% HP Máx | +4% Esquiva', '+15% HP Máx | +6% Esquiva | Escudo 10% no início da batalha', '+20% HP Máx | +8% Esquiva | Escudo 20%', '+30% HP Máx | +12% Esquiva | Escudo 30% + 1x Reviver com 25% HP'] },
  { id:'odin', nome:'ODIN', titulo:'Deus da Sabedoria', elemento:'Mana/MP', bencao:'Sabedoria Arcana', img:'img/img recursos/Odin.png', desc:'O Pai de Todos. Trocou um olho por sabedoria.', niveis:['+6% XP | +4% Sabedoria', '+12% XP | +8% Sabedoria | +5% MP Máx', '+18% XP | +12% Sabedoria | +10% MP Máx', '+24% XP | +16% Sabedoria | +15% MP Máx | Golpes custam -1 MP', '+35% XP | +25% Sabedoria | +25% MP Máx | Golpes custam -2 MP'] },
  { id:'freyr', nome:'FREYR', titulo:'Deus da Vida', elemento:'Grama', bencao:'Essência da Vida', img:'img/img recursos/Freyr.png', desc:'Deus da colheita e da vida. Tudo que ele toca floresce.', niveis:['Cura +4 HP/turno | +3% Vigor', 'Cura +8 HP/turno | +6% Vigor', 'Cura +12 HP/turno | +9% Vigor | +5% HP Máx', 'Cura +16 HP/turno | +12% Vigor | +10% HP Máx', 'Cura +25 HP/turno | +18% Vigor | +20% HP Máx | Revive planta 1x'] },
  { id:'thor', nome:'THOR', titulo:'Deus do Trovão', elemento:'Eletricidade', bencao:'Fúria do Trovão', img:'img/img recursos/Thor.png', desc:'O martelo dele nunca erra. Força pura.', niveis:['+5% Dano | +2% Crítico', '+10% Dano | +4% Crítico', '+15% Dano | +6% Crítico | Golpes de Eletricidade +10%', '+20% Dano | +8% Crítico | Eletricidade +20%', '+30% Dano | +15% Crítico | Eletricidade +30% | 1x Raio 100 dano'] },
  { id:'njordr', nome:'NJÖRÐR', titulo:'Deus dos Ventos', elemento:'Vento', bencao:'Sopro dos Ventos', img:'img/img recursos/Njoror.png', desc:'Deus do mar e do vento. Ninguém pega quem ele protege.', niveis:['+5% Agilidade | +2% Esquiva', '+10% Agilidade | +4% Esquiva', '+15% Agilidade | +6% Esquiva | Ataca primeiro', '+20% Agilidade | +8% Esquiva | Ataca primeiro + 1 turno extra 1x', '+30% Agilidade | +12% Esquiva | 2 turnos extras por batalha'] },
  { id:'skadi', nome:'SKAÐI', titulo:'Deusa do Inverno', elemento:'Gelo', bencao:'Toque do Inverno', img:'img/img recursos/Skaoi.png', desc:'Caçadora do gelo. O inverno obedece a ela.', niveis:['+5% Inteligência | +2% Congelar', '+10% Inteligência | +4% Congelar', '+15% Inteligência | +6% Congelar | Golpes de Gelo +10%', '+20% Inteligência | +8% Congelar | Gelo +20%', '+30% Inteligência | +15% Congelar | Gelo +30% | Congela chefe 1 turno'] },
  { id:'jord', nome:'JÖRÐ', titulo:'Deusa da Terra', elemento:'Terra', bencao:'Coração da Terra', img:'img/img recursos/Joro.png', desc:'A própria Terra. Mãe de Thor. Firme como pedra.', niveis:['+5% Vigor | +5% HP Máx', '+10% Vigor | +10% HP Máx', '+15% Vigor | +15% HP Máx | -5% dano recebido', '+20% Vigor | +20% HP Máx | -10% dano recebido', '+30% Vigor | +30% HP Máx | -20% dano recebido | 1x Pedra 1 turno invencível'] },
  { id:'surtr', nome:'SURTR', titulo:'Deus do Fogo', elemento:'Fogo', bencao:'Chama Eterna', img:'img/img recursos/Surtr.png', desc:'Gigante de fogo. A chama dele nunca apaga.', niveis:['+5% Força | +2% Queimar', '+10% Força | +4% Queimar', '+15% Força | +6% Queimar | Golpes de Fogo +10%', '+20% Força | +8% Queimar | Fogo +20%', '+30% Força | +15% Queimar | Fogo +30% | Queima chefe por 3 turnos'] },
];
/* BLOCO BONUS: evolucoes Skoll Fogo/Terra/Eletricidade */
var EVOLUCOES_SKOLL = {"base": {"nome": "Base", "formas": [{"nome": "Mordida", "mp": 0, "attr": "for", "pct": 100, "sprite": "img/img move/Mordida.webp"}, {"nome": "Faísca", "mp": 0, "attr": "agi", "pct": 100, "sprite": "img/img move/Faisca.webp"}, {"nome": "Brisa Mágica", "mp": 0, "attr": "int", "pct": 100, "sprite": "img/img move/Brisa magica.webp"}, {"nome": "Descanso", "mp": 5, "cura": 20, "recarga": 1, "sprite": "img/img move/Decanso.webp"}]}, "berserker": {"nome": "Berserker", "elemento": "Fogo", "formas": [[{"nome": "Machado de Brasa", "sprite": "img/img move/Machado de Brasa.webp", "mp": 0, "attr": "for", "pct": 110, "queima": 1}, {"nome": "Arremessar Machado", "sprite": "img/img move/Arremessar Machado.webp", "mp": 8, "attr": "agi", "pct": 135, "queima": 1}, {"nome": "Brasas Vivas", "sprite": "img/img move/Brasas Vivas.webp", "mp": 0, "buffTurnos": 2, "buffDano": 10, "buffQueimaChance": 15}, {"nome": "Corte de Fogo", "sprite": "img/img move/Corte de Fogo.webp", "mp": 12, "attr": "for", "pct": 150, "bonusQueima": 30}], [{"nome": "Machado Infernal", "mp": 0, "attr": "for", "pct": 140, "queima": 2}, {"nome": "Corte Duplo", "mp": 10, "attr": "for", "pct": 110, "hits": 2, "queima": 1}, {"nome": "Fornalha", "mp": 10, "buffTurnos": 3, "buffDano": 20, "queimaExtraTurnos": 2}, {"nome": "Explosão de Brasas", "mp": 14, "attr": "for", "pct": 170, "bonusQueima": 40}], [{"nome": "Machado do Fim", "mp": 0, "attr": "for", "pct": 180, "queima": 2}, {"nome": "Ragnarok de Fogo", "mp": 22, "attr": "for", "pct": 280, "queima": 3}, {"nome": "Berserk Total", "mp": 15, "buffTurnos": 3, "buffDano": 70, "buffDef": -20}, {"nome": "Julgamento de Brasa", "mp": 28, "attr": "for", "pct": 320, "detonaQueima": 50, "ultimate": true}]]}, "guardiao": {"nome": "Guardião", "elemento": "Terra", "formas": [[{"nome": "Mordida de Pedra", "sprite": "img/img move/Mordida de Pedra.webp", "mp": 0, "attr": "def", "pct": 140}, {"nome": "Pancada de Pedra", "sprite": "img/img move/Pancada de Pedra.webp", "mp": 5, "attr": "def", "pct": 120, "atordoar": 50}, {"nome": "Pele de Pedra", "sprite": "img/img move/Pele de Pedra.webp", "mp": 8, "buffTurnos": 3, "buffDef": 30}, {"nome": "Raiz Firme", "sprite": "img/img move/Raiz Firme.webp", "mp": 6, "cura": 15, "buffTurnos": 2, "buffDef": 15}], [{"nome": "Martelo de Pedra", "sprite": "img/img move/Martelo de Pedra.webp", "mp": 0, "attr": "def", "pct": 140, "atordoar": 30}, {"nome": "Martelo da Terra", "sprite": "img/img move/Martelo da Terra.webp", "mp": 12, "attr": "def", "pct": 210, "atordoar": 30}, {"nome": "Muralha Viva", "sprite": "img/img move/Muralha Viva.webp", "mp": 10, "buffTurnos": 3, "buffDef": 40, "reflete": 30}, {"nome": "Raiz da Vida", "sprite": "img/img move/Raiz da Vida.webp", "mp": 12, "cura": 35}], [{"nome": "Martelo do Mundo", "mp": 0, "attr": "def", "pct": 260, "atordoar": 30}, {"nome": "Avalanche", "sprite": "img/img move/Avalanche.webp", "mp": 18, "attr": "def", "pct": 320, "defInimigo": -20, "defInimigoTurnos": 2}, {"nome": "Julgamento Montanha", "sprite": "img/img move/Julgamento Montanha.webp", "mp": 20, "attr": "def", "pct": 360, "atordoar": 30}, {"nome": "Fortaleza Eterna", "sprite": "img/img move/Fortaleza Eterna.webp", "mp": 28, "attr": "def", "pct": 450, "cura": 20, "ultimate": true}]]}, "thunder": {"nome": "Thunder", "elemento": "Eletricidade", "formas": [[{"nome": "Mordida Elétrica", "mp": 0, "attr": "agi", "pct": 110, "paralisia": 20, "paralisiaTurnos": 2}, {"nome": "Choque Rápido", "mp": 6, "attr": "agi", "pct": 120}, {"nome": "Faísca Dupla", "mp": 8, "attr": "agi", "pct": 80, "hits": 2}, {"nome": "Sobrecarga", "mp": 5, "buffTurnos": 2, "buffAgi": 20, "buffParalisia": 10}], [{"nome": "Flecha do Raio", "mp": 0, "attr": "agi", "pct": 140, "paralisia": 20, "paralisiaTurnos": 2, "sprite": "img/img move/Flecha do Raio.webp"}, {"nome": "Flecha Cortante", "mp": 12, "attr": "agi", "pct": 175, "critBonus": 20, "sprite": "img/img move/Flecha Cortante.webp"}, {"nome": "Passo Relâmpago", "mp": 10, "buffTurnos": 2, "buffEsquiva": 25, "buffCrit": 20, "sprite": "img/img move/Passo Relâmpago.webp"}, {"nome": "Chuva de Flechas", "mp": 14, "attr": "agi", "pct": 60, "hits": 3, "paralisia": 15, "paralisiaTurnos": 1, "sprite": "img/img move/Chuva de Flechas.webp"}], [{"nome": "Flecha do Trovão", "mp": 0, "attr": "agi", "pct": 180, "paralisia": 25, "paralisiaTurnos": 2, "sprite": "img/img move/Flecha do Trovão.webp"}, {"nome": "Fúria do Trovão", "mp": 22, "attr": "agi", "pct": 260, "critBonus": 25, "sprite": "img/img move/Fúria do Trovão.webp"}, {"nome": "Tempestade de Flechas", "mp": 18, "attr": "agi", "pct": 70, "hits": 4, "paralisia": 20, "paralisiaTurnos": 1, "sprite": "img/img move/Tempestade de Flechas.webp"}, {"nome": "Julgamento Thor", "mp": 28, "attr": "agi", "pct": 320, "paralisia": 100, "paralisiaTurnos": 1, "ultimate": true, "sprite": "img/img move/Julgamento Thor.webp"}]]}};
/* Combo por forma: sequencia varia, sprite reservada img/img move */
var COMBOS_SKOLL = {"base": {"nome": "Golpe Combo", "sequencia": [1, 2, 3], "sprite": "img/img move/combo-Skoll.webp", "dano": 250, "atributo": "for"}, "berserker1": {"nome": "Combo de Brasa", "sequencia": [1, 2, 4], "sprite": "img/img move/Combo_Fogo01.webp", "dano": 250, "atributo": "for"}, "berserker2": {"nome": "Combo Fornalha", "sequencia": [1, 2, 4], "sprite": "img/img move/Combo_Fogo02.webp", "dano": 250, "atributo": "for"}, "berserker3": {"nome": "Combo Ragnarok", "sequencia": [1, 2, 4], "sprite": "img/img move/Combo_Fogo02.webp", "dano": 250, "atributo": "for"}, "guardiao1": {"nome": "Combo Raiz", "sequencia": [1, 2, 4], "sprite": "img/img move/Combo_terra03.webp", "dano": 250, "atributo": "def"}, "guardiao2": {"nome": "Combo Muralha", "sequencia": [1, 2, 3], "sprite": "img/img move/Combo_terra03.webp", "dano": 250, "atributo": "def"}, "guardiao3": {"nome": "Combo Montanha", "sequencia": [1, 2, 3], "sprite": "img/img move/Combo_terra03.webp", "dano": 250, "atributo": "def"}, "thunder1": {"nome": "Combo Faísca", "sequencia": [1, 2, 3], "sprite": "img/img move/Combo_eletrico01.webp", "dano": 250, "atributo": "agi"}, "thunder2": {"nome": "Combo Elétrico", "sequencia": [1, 4, 2], "sprite": "img/img move/Combo_eletrico02.webp", "dano": 280, "atributo": "agi"}, "thunder3": {"nome": "Combo Elétrico", "sequencia": [1, 3, 2], "sprite": "img/img move/Combo_Eletrico03.webp", "dano": 320, "atributo": "agi"}};
