# 🐺 Torre Negra — B01 · Versão Melhorada

Data: 25/12/2026. Pasta base: `Torre_Negra_2` (entregue pelo autor).

## Como jogar
Abra o arquivo **`Index.html`** no navegador (duplo clique, como antes).
Não é preciso instalar nada. O progresso é salvo automaticamente no navegador (`localStorage`).

## ✅ O que foi corrigido e melhorado

### 1. Quebras que faziam o jogo parar em outros computadores/navegadores
- **Nomes de arquivos com diferença de maiúsculas:** o `Index.html` chamava `css/style.css` e `js/00-fluxo.js`, mas os arquivos no disco estavam `Style.css`, `00-Fluxo.js`, etc. No Windows isso passava despercebido; em Linux, servidores e hospedagem online todos os arquivos davam **404 e o jogo não carregava**. Padronizamos os nomes para os mesmos nomes usados no HTML.
- **Vídeos das salas:** o código procurava a pasta `video/` (minúscula) e a pasta real é `Video/`. Corrigido nos dois arquivos de lógica (torre normal e mini-torre).
- **ID duplicado `modal-inventario`** no HTML (aparecia 2 vezes). Removido o bloco duplicado/parado.

### 2. Imagens e ícones quebrados
- Ícone da **Pedra de Água** apontava para um caminho inexistente (`img/pantano/...`); agora usa a imagem que existe em `img/img pantano/pedra_de_agua_cutout.png`.
- **Fragmento da Árvore da Vida** sem imagem; agora usa o pergaminho da mini-torre.
- Golpes da linha **Thunder forma 2** (`Flecha do Raio`, `Flecha Cortante`, `Passo Relâmpago`, `Chuva de Flechas`): os arquivos existem em `.webp`, mas o código pedia `.png`. Extensões corrigidas.
- **Sprites de Combo:** vários apontavam para arquivos que não existiam (`Combo_Fogo_Forma01.webp`, `combo-fogo-02.png`, `combo-terra-01.png`, `combo-agi-01.png`, `Combo_eletrico02.png`, `Combo_Elétrico03.webp` com acento...). Remapeados para os arquivos que existem (`Combo_Fogo01.webp`, `Combo_Fogo02.webp`, `Combo_eletrico01.webp`, `Combo_eletrico02.webp`, `Combo_Eletrico03.webp`); onde não há arte, o sprite fica `null` e o jogo cai no emoji/texto sem quebrar.
- **Arco Chifre da Tempestade:** erro de caixa alta no nome do arquivo (`Tempestade` vs `tempestade`).
- **Ícone de Muspelheim** na Fofopédia (`MUSPELHEIM.png` → `Muspelheim.png`).
- **Sprite do Skoll na Cabana** e na ficha: fallback agora usa `img/img evolução/Skoll.png` (que existe), em vez de um arquivo faltante em `img pantano/`.
- **Fallback global de imagens:** qualquer `<img>` que falhar tenta automaticamente `.png ↔ .webp` antes de desaparecer. Fim de ícones com "X" vermelho.

### 3. Bugs de gameplay
- **Auto-save não existia após vitória/fuga:** ao ganhar uma luta (ou fugir), o jogo não gravava; ao fechar a página, voltava do zero. Agora salva em vitória, fuga e avanço de andar.
- **Risco de avançar dois andares de uma vez:** se o jogador clicasse em AVANÇAR durante os 2,5 s de espera automática, o temporizador avançava de novo. Adicionada trava comparando o andar atual.
- Botões de habilidade na tela inicial com MP errado (`Brisa Mágica` dizia 5 MP, mas custa 0; `Descanso` não dizia o custo). Corrigidos para bater com os dados.
- Adicionado **favicon** (🐺) e `theme-color`, eliminando o erro de `favicon.ico 404` no console.

### 4. UX / polimento leve
- **Atalhos de teclado na batalha:** `1`–`4` golpes, `5` combo, `F` fugir, `A` avançar.
- CSS de toque: botões não dão zoom duplo/tap azul no celular (`touch-action`, `-webkit-tap-highlight-color`).
- Pequenos ajustes responsivos para telas muito estreitas (sprites menores).
- Aviso visual de `:active` nos botões de batalha/atalhos/loja.

### 5. Qualidade verificada
- Todos os 13 arquivos JS passam em checagem de sintaxe.
- Todos os caminhos de asset referenciados no código existem no disco (os 404 restantes seriam apenas sondagens de fallback, eliminadas na tela inicial).
- Testado no navegador: tela inicial, nome, batalha (derrota de Slime Verde, avanço para andar 2/13), Loja, Inventário, Deuses, Crônicas, Alquimia, Mapa, Ferreiro, Missões e Status — **zero erros de console**.

## 🚀 Segunda rodada de melhorias (também implementada nesta versão)

### 6. Log de batalha com 3 linhas
- O histórico agora mantém as últimas 3 mensagens (ações do Skoll, turnos do inimigo, veneno/queima), em vez de apagar a mensagem anterior. Nova função `escreverLogB01()` no `01-core.js`.

### 7. Painel de Opções funcional (⚙️)
- **🎵 Música ambiente sintetizada** em loop suave (gerada por WebAudio, não depende de arquivo): botão ligar/desligar + controle de volume.
- **🔊 Efeitos sonoros:** botão ligar/desligar + controle de volume.
- Preferências (estado e volumes) salvas no `localStorage` e restauradas no próximo jogo.
- Botão de reset renomeado para **"Apagar save e recomeçar"** (continua pedindo confirmação antes de apagar).

### 8. Código das barras de HP/MP unificado
- Os ~6 blocos repetidos que atualizavam as barras (ataque, turno inimigo, divisão, vitória, derrota e fuga) viraram uma única função `atualizarBarrasB01()`. Menos código repetido, mesmo visual e mesmo comportamento.

### 9. Sprites de combo sem arte
- Os combos Berserker forma 3, Guardião forma 1 e forma 2 agora usam artes existentes da mesma família (`Combo_Fogo02.webp`, `Combo_terra03.webp`) em vez de ficarem sem imagem.

### 10. Vida nos sprites da batalha (respiro, ataque, dano, esquiva e morte)
- **Respiro idle:** Skoll e o monstro agora "respiram" em loop (leve flutuação e escala), em vez de ficarem parados.
- **Ataque do monstro:** ao acertar, ele avança em uma investida curta; ao errar, investe e Skoll dá um passo lateral de esquiva.
- **Dano:** monstro e Skoll tremem e brilham em vermelho quando atingidos; número flutuante continua igual.
- **Morte:** ao vencer, o monstro some com fade, afundando e girando antes de desaparecer.
- **Aura elemental:** brilho colorido no monstro conforme o elemento — Fogo (laranja), Eletricidade (ciano), Água (azul), Grama/Vento (verde).
- Tudo em CSS com duração curta; `prefers-reduced-motion` desliga as animações para quem prefere sem movimento.
- Nova função auxiliar `animarClasseB01(id, classe, ms)` em `js/10-batalha.js`; o log de batalha também passou a usar `escreverLogB01()` no branch de buff/cura.

### 11. Idle diferente por família de monstro
- **Slimes:** animação de espremer/squash-stretch (estica e achata em loop) em vez do respiro genérico.
- **Tholl (e Slime-king):** balanço de lado a lado com pequena subida, como um bloco de lodo pesado.
- Outros monstros continuam com o respiro suave. A classe é escolhida pelo `nome` do mob em `atualizarInterfaceBatalhaB01()`.

### 12. Partículas elementais no golpe
- Ao acertar, estouro de partículas coloridas no alvo:
  - **Fogo** laranja, **Eletricidade** ciano, **Água** azul, **Grama/Vento** verde, **Terra** marrom, **Veneno** verde-ácido, **Gelo** branco-azulado.
- Golpe do Skoll usa o elemento da linha/habilidade (Berserker=Fogo, Thunder=Eletricidade, Guardião=Terra); o contra-ataque do monstro usa o elemento dele.
- Função `particulasElementoB01(alvo, elemento, qtd)` + `corPorElementoB01()` em `js/10-batalha.js`; partículas voam para fora e somem em ~0,8 s.
- Também corrigido o caminho dos efeitos sonoros reais (`som/` → `son/`), que estava quebrando todos os `.ogg` no navegador.

### 13. Arco/risco elemental no golpe
- Um traço luminoso atravessa o campo na hora do acerto, na cor do elemento do golpe (Fogo, Eletricidade, Água, Grama, Terra, Veneno, Gelo).
- Golpe do Skoll sai da esquerda em direção ao monstro; contra-ataque do monstro vai na direção do Skoll.
- Função `mostrarArcoGolpeB01(elemento, alvo)` em `js/10-batalha.js`; dura ~0,55 s e é removida da tela.

### 14. Barra de XP no HUD com brilho ao level up
- Nova barra fina de XP ao lado de `XP: x/y` no topo; o preenchimento sobe suavemente a cada vitória (`atualizarHUD()`).
- Ao subir de nível, a barra pulsa com brilho dourado por ~1,5 s (além do som de level up e da notificação que já existiam).

### 15. Quadros de ataque dos chefes (pack de sprites verde processado)
- Processamento de 15 quadros verdes com chroma key (verde vivo removido, verde musgo/orbes preservados): PNG + WebP transparente 380×380 em `img/img pantano/chefes/`.
- **A arte parada dos monstros não foi trocada**; os novos quadros são usados apenas como **sequência de ataque**, no mesmo estilo do Skoll (`mostrarSpriteGolpeB01`).
- Nova função `mostrarGolpeInimigoB01(frames, duracao)` em `js/10-batalha.js`: troca `#sprite-inimigo` pela sequência e restaura o sprite original no fim; `atualizarInterfaceBatalhaB01()` não sobrescreve a imagem durante a animação.
- Campos novos nos dados (não alteram `sprite`): `nomeAtaque`, `nomeEspecial`, `spritesAtaque[]`, `spritesEspecial[]`.
  - **Slime Xamã (mini-chefe, andar 11):** `sapo_1_cuspe_jato` → `sapo_2_cuspe_poca` no ataque; `sapo_3_aura` → `sapo_5_rugido` no especial.
  - **Ghor, o Rei do Lodo (chefe, andar 12):** clava `levanta_clava` → `golpe_clava` → `pancada_chao`; especial de pedra `segura_pedra` → `arremessa_pedra` → `impacto_pedra` (usado na Esfera de Ácido).
  - **Tholl, Slime Mãe (Porta 4 da mini-torre):** `bruxa_0_conjurando_a` → `bruxa_2_lancando_esfera` no ataque; `bruxa_1_conjurando_b` → `bruxa_2_lancando_esfera` na invocação/Esfera.
- O log também passou a nomear o golpe (`usou Clavada do Ogro —`, `usou Cuspe Venenoso —`, etc.) quando o mob tem nome de ataque.

### 17. Tema visual Pântano Dourado (mockup aplicado)
- Fundo verde-pântano escuro com vinheta radial; painéis em verde-escuro com borda dourada; HUD e abas repaginadas; aba ativa dourada com brilho suave.
- Arena de batalha com borda dourada e vinheta; cards HP/MP em verde-escuro; log de batalha com barra lateral dourada.
- Botões de habilidade coloridos por função: **Físico** vermelho-marrom, **Ágil** dourado, **Arcano** azul, **Cura** verde, **Defesa** terroso, **Buff** ciano; **FUGIR** em vermelho-escuro e **AVANÇAR** como CTA dourado.
- A marcação de classe (`hab-fisico`, `hab-agil`, `hab-arcano`, `hab-cura`, `hab-defesa`, `hab-buff`) é feita em `renderizarBotoesHabilidadeB01()`; os estilos ficam no final de `css/style.css`, em sobreposição aditiva (nenhuma regra antiga removida).
- Sem mudança de lógica de jogo; `prefers-reduced-motion` continua respeitado.

## 📋 Próximas sugestões (opcionais, para depois)
1. **Inventário em modal:** a grade do modal existe, mas os itens hoje aparecem na aba; conectar o JS do modal.
2. **Artes originais** para os 3 combos reaproveitados (desenho próprio no estilo dos demais sprites).
3. **Velocidade/auto-turno** na batalha (toggle para agilizar jogadas repetidas).
4. **Publicar online** (GitHub Pages / Netlify) para jogar no celular: a pasta inteira com `Index.html` na raiz funciona em qualquer hospedagem estática.

## Estrutura (inalterada em relação ao original)
```
Torre_Negra_Melhorado/
├── Index.html
├── css/style.css
├── js/        (13 arquivos, nomes em lowercase)
├── img/       (pantano, pantano/chefes, evolução, move, equipamentos, recursos, lojas)
├── son/       (efeitos sonoros .ogg; a música é sintetizada)
└── Video/     (fundos de sala)
```
