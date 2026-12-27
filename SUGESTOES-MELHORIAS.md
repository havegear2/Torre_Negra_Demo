# Torre Negra — Charco da Vida: lista de melhorias possíveis

> Legenda de esforço: 🟢 rápido (1–2 horas) · 🟡 médio (meio dia–1 dia) · 🔴 maior (várias partes / conteúdo novo)
> Prioridade: ⭐ alta (impacto visível, baixo risco) · média · baixa.

## ✅ Já implementado (para não repetir)
- Correção de caminhos de arquivos (case `js/`, `css/`, `son/`, `Video/`) e fallbacks png↔webp.
- Salvamento automático em vitória/fuga/avanço; guarda contra avanço duplo de andar.
- Atalhos de teclado (1–4 golpes, 5 combo, F fugir, A avançar) e ajustes de toque no CSS.
- Log de batalha com últimas 3 linhas; painel de Opções funcional (música sintetizada, volume de música e efeitos, reset de save).
- Barras HP/MP unificadas numa só função; sprites de combo sem arte reaproveitados de artes existentes.
- Vida nos sprites: respiro, investida do monstro, tremor/vermelho ao tomar dano, esquiva, morte com fade e aura elemental.
- Idle por família: slime espreme (squash & stretch), Tholl balança.
- Partículas elementais no golpe; arco/risco elemental atravessando o campo; correção dos sons `.ogg`.
- Barra de XP no HUD com brilho dourado ao subir de nível.

---

## 1. Visual e batalha
| # | Melhoria | Esforço | Prioridade |
|---|----------|---------|-----------|
| 1.1 | **Traços específicos por elemento:** raio em zigue-zague, jato de gotas d'água, chama curvada, pedregulho de Terra em vez do risco reto | 🟡 | ⭐ |
| 1.2 | **Tremer leve da tela (screen shake) no crítico e no dano pesado** | 🟢 | ⭐ |
| 1.3 | **Ícones de status acima dos sprites:** queimando 🔥, envenenado ☣️, paralisado ⚡, escudo 🛡️, com contador de turnos | 🟡 | ⭐ |
| 1.4 | **Transição entre andares:** fade/varredura e a porta se abrindo antes de gerar o novo monstro | 🟡 | média |
| 1.5 | **Tela de chefe (Andar 11 e 12) com moldura dourada/vermelha e nome em destaque** | 🟢 | média |
| 1.6 | **Tela final de vitória do jogo (após Andar 12)** com resumo (vitórias, ouro, níveis) e créditos | 🟡 | média |
| 1.7 | **Paleta de fundo por bioma** (pântano, caverna de fogo, covel de veneno, topo gelado) combinando com o vídeo de fundo | 🟡 | baixa |
| 1.8 | **Animação da evolução/formas** no Lv 8, 15 e 21 (flash, troca de sprite em câmera lenta, título da forma) | 🟡 | ⭐ |
| 1.9 | **Moeda voando na loja/drop** e número de ouro flutuante ao ganhar dinheiro | 🟢 | média |
| 1.10 | **Cores nos botões de habilidade por tipo** (corpo, distância, mágico, cura, buff) | 🟢 | média |
| 1.11 | Sprites de ataque do inimigo variando por família (hoje alguns usam imagem genérica de dano) | 🔴 | baixa |
| 1.12 | Ícone/seta indicando quem age no turno (Skoll ataca / monstro ataca) | 🟢 | média |

## 2. Jogabilidade e regras
| # | Melhoria | Esforço | Prioridade |
|---|----------|---------|-----------|
| 2.1 | **Toggle de velocidade de batalha / auto-turno** (rápido, normal, automático) | 🟡 | ⭐ |
| 2.2 | **Distribuir os 3 pontos por nível na tela Status** (botões +/− em FOR/VIG/AGI/INT/SAB/SOR) | 🟡 | ⭐ |
| 2.3 | **Alerta de poção automática:** sugerir/usar poção de HP quando a vida cai abaixo de 25% | 🟢 | média |
| 2.4 | **Contador de turnos da Esfera de Ácido do Tholl** e pré-aviso do golpe especial dos chefes | 🟡 | média |
| 2.5 | **Receitas de alquimia visíveis** (tabela com resultado e materiais) e dica do efeito de cada item | 🟡 | ⭐ |
| 2.6 | **Fofopedia com busca/filtro e número de vezes derrotado por espécie** | 🟡 | média |
| 2.7 | **Tabela de balanceamento:** revisar curva de XP, dano, HP dos mobs e drops dos 13 andares | 🟡 | média |
| 2.8 | **Slots de save múltiplos / nome do save** (hoje há um único save local) | 🟡 | baixa |
| 2.9 | **Missões secundárias opcionais** (derrotar N slimes, coletar N fragmentos) com recompensa de ouro/itens | 🔴 | baixa |
| 2.10 | **Conquistas** (primeira vitória, chefes sem perder, level máximo, coleção completa) com painel na aba Crônicas | 🔴 | baixa |
| 2.11 | **Visual do equipamento no sprite do Skoll** (arma no lado, amuleto brilhando) | 🔴 | baixa |
| 2.12 | **Modo difícil / New Game+** após vencer o Andar 12 (mobs mais fortes, recompensas melhores) | 🔴 | baixa |

## 3. Áudio
| # | Melhoria | Esforço | Prioridade |
|---|----------|---------|-----------|
| 3.1 | **Música de batalha diferente da de exploração** (ritmo mais tenso) e jingle próprio para chefe | 🟡 | ⭐ |
| 3.2 | **Aproveitar os sons já existentes sem uso:** `bookOpen` (Crônicas), `metalPot1–3` (Ferreiro), `doorOpen_1/2` (troca de andar) | 🟢 | ⭐ |
| 3.3 | **Atalho M para mutar tudo** (música + efeitos) | 🟢 | média |
| 3.4 | **Som ambiente opcional por bioma** (chuva, bruxuleio de fogo) com baixo volume | 🔴 | baixa |
| 3.5 | Voz/jingle curto de level up e de evolução com os sintetizadores que já existem | 🟢 | média |

## 4. Tela, dispositivo e publicação
| # | Melhoria | Esforço | Prioridade |
|---|----------|---------|-----------|
| 4.1 | **Publicar online** (GitHub Pages ou Netlify) para jogar direto do celular, sem abrir a pasta | 🟢 | ⭐ |
| 4.2 | **Layout mobile melhor:** botões grandes em grade, campo de batalha em coluna única, sem rolagem horizontal | 🟡 | ⭐ |
| 4.3 | **PWA offline:** manifest + service worker para "instalar" o jogo na tela do celular | 🟡 | média |
| 4.4 | **Reduzir o peso do build (~100 MB):** compressão dos vídeos, conversão de imaghes grandes para WebP, carregamento sob demanda | 🟡 | ⭐ |
| 4.5 | Acessibilidade: rótulos nos botões, contraste nos textos, navegação dos modais por teclado (Esc fecha) | 🟡 | média |
| 4.6 | Tela de tutorial inicial reutilizável (botão "Como jogar" no menu) | 🟢 | média |

## 5. Código e manutenção
| # | Melhoria | Esforço | Prioridade |
|---|----------|---------|-----------|
| 5.1 | **Script de checagem de assets** que lista tudo que quebraria (404) antes de publicar | 🟢 | média |
| 5.2 | Remover arquivos mortos: sprites `*-div.png` inexistentes referenciados por elites, duplicatas png/webp não usadas | 🟢 | média |
| 5.3 | Centralizar textos em um arquivo de idioma (base para tradução pt/en depois) | 🟡 | baixa |
| 5.4 | Pequena documentação interna por função nos arquivos JS maiores (`10-batalha.js`, `dados-B01.js`) | 🟢 | baixa |

## 6. Conteúdo novo (maior esforço)
| # | Melhoria | Esforço | Prioridade |
|---|----------|---------|-----------|
| 6.1 | Novas famílias de inimigos por andar (morcegos, cogumelos, esqueletos do pântano) com sprites próprios | 🔴 | baixa |
| 6.2 | Mais equipamentos lendários por nível com bônus visuais | 🔴 | baixa |
| 6.3 | Terceira evolução / forma secreta para cada linha (Berserker, Guardião, Thunder) | 🔴 | baixa |
| 6.4 | Mini-chefes opcionais entre andares com recompensa exclusiva | 🔴 | baixa |

---

## 7. Modo Tutorial do Ratatosk (ideia aprovada — formato híbrido)
**Conceito:** mini-torre de aprendizado guiado pelo Ratatosk 🐿️, usando o Skoll base. **Regra central: essencial curto e obrigatório; resto bom e opcional** (evita tutorial chato/longo no celular).

### Formato aprovado
- **Protocolo curto obrigatório (2–3 salas, ~8–12 min):** atacar, custo de MP, curar/usar poção. Botão **Pular tutorial** sempre visível.
- **Guia opcional com checklist e recompensa:** distribuição de pontos, alquimia, evoluções; aberto pelo menu quando o jogador quiser.
- **Dicas contextuais na Torre real:** HP baixo lembra a Poção; ao subir de nível, lembra os pontos a distribuir. Ensina sem tirar o jogador da aventura.
- **XP e ouro próprios do tutorial** (sugestão XP ×2.5, Ouro ×2) só dentro das salas de treino; curva da Torre principal inalterada.
- **Recompensa final única:** kit de poções + 1 arma básica + 1 peça de armadura leve; replay serve só como treino (sem recompensa repetida).

### Roteiro de 8 salas (compressível para 6 enxuto)
| Sala | Tipo | Ensino |
|---|---|---|
| 1 | Luta fraca | Só MORDIDA liberada; barras HP/MP; vence → level up |
| 2 | Lição sem luta | **FOR → Berserker/Fogo · VIG → Guardião/Terra (tanque) · AGI → Thunder/Eletricidade · INT nos golpes mágicos**; testar distribuição dos 3 pontos |
| 3 | Luta leve | Libera FAÍSCA; MP e AGI |
| 4 | Luta média | Libera BRISA MÁGICA; INT e dano mágico |
| 5 | Luta de pressão | Libera DESCANSO; poções de HP/MP nos atalhos e quando curar |
| 6 | Oficina de alquimia | Receita simples + uso de fragmentos; produz uma poção |
| 7 | Prova geral | Combina ataque + cura + poção; entrega de XP/Ouro alto |
| 8 | Chefezinho final | Kit de recompensa; resumo das 3 linhas evolutivas; encaminha para a Torre Negra |

### Arte pronta (não precisa desenhar nada novo)
- `img/img recursos/ratatosk_npc_cutout.png` (512×512): esquilo pixelado com bolsa e cajado rúnico, já usado na Fofopedia pela função `cabecalhoRatatoskB01(fala)` (foto + fala em itálico, 72px).
- No tutorial: reusar essa arte no painel de dicas em tamanho maior; reaproveitar `cabecalhoRatatoskB01` como base do balão de fala.
- Melhoria visual opcional depois: idle de balançar/rabinho e uma pose de "parabéns" segurando o kit de recompensa na sala 8.
- Observação: não há outros sprites de rato/roedor soltos; os mobs de combate continuam slimes/Tholl.

### Implementação segura (não quebra a Torre)
- Arquivo novo `js/13-tutorial.js` + flag própria (`tutorialB01`, `localStorage torreTutorialCompleto`); lógica da torre principal intacta.
- Travas dos botões de golpe **só ativas durante o tutorial**; funções de batalha, save, loja e alquimia reaproveitadas.
- Painel de dicas do Ratatosk com uma linha por vez; botão "Sair do tutorial" a qualquer momento; remover o script desliga o modo.
- Antes de codar: mapear as funções existentes de distribuição de pontos, receitas de alquimia e entrega de itens ao inventário.

### Pendências de decisão
1. 8 salas completas ou versão enxuta de 6?
2. Recompensa única por save (recomendado) ou repetível?
3. Multiplicador exato de XP/Ouro e nível-alvo de saída (sugestão Lv 3–4, com poções e 1–2 equipamentos básicos).

## Sugestão de ordem prática
1. 🟢 **Rápido e com bom retorno:** 1.2 shake no crítico · 1.3 ícones de status · 3.2 sons do ferreiro/livro/porta · 4.1 publicar online · 1.10 cores nos botões.
2. 🟡 **Meio prazo:** 2.1 auto-turno · 2.2 distribuir pontos · 2.5 receitas de alquimia · 4.2 mobile · 1.1 traços por elemento · 3.1 música de batalha.
3. 🟡–🔴 **Modo Tutorial do Ratatosk (seção 7):** esqueleto + sala 1 primeiro, depois o restante.
4. 🔴 **Projeto longo:** 4.4 otimização de peso · conteúdo novo (6.x) · New Game+.
