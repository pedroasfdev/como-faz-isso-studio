---
name: como-faz-isso-shorts
description: Produz shorts/Reels cinematográficos únicos em Remotion (1080×1920, 30 fps) para o canal "Como faz isso?" com atuação física real do mascote 2D, ambientação exclusiva por episódio, cortes rápidos a cada 1,8–3s, áudio ElevenLabs arquivado, SFX sincronizados, masterização em −14 LUFS e arquivo .txt pronto com legenda e tags. Use sempre que criar pautas, roteiros, animações ou renderizar episódios do canal Como Faz Isso.
---

# Como Faz Isso · Produção de Shorts Animados Virais (v2.0 Cinematográfica)

Skill evoluída com base na engenharia reversa de vídeos milionários (*Roms Animation*, *We Explain Stuff*, *8bitScience*, *DiffStick*, *@v0ceanimal*) **e nos dados reais de retenção do Instagram Insights do canal**.

> **Aprendizado real dos Insights (por que mudamos para v2.0):**
> Vídeos com layout repetido (mesma barra de bolinhas no topo + pílula + cards retangulares estilo PowerPoint + `BlueprintGrid` + boneco parado no centro) travaram em **10 s de tempo médio de visualização** (~22% em vídeos de 45 s), segurando o alcance em ~117 views — mesmo quando o gancho de compartilhamento gerou 3x mais compartilhamentos do que curtidas!
> **A partir da v2.0, cada vídeo é uma ANIMAÇÃO ÚNICA EM REMOTION, com história visual em movimento contínuo e atuação física real do personagem.**

## 1. Filosofia v2.0: Cada Vídeo é Único (Remotion Sob Medida)

- **Reaproveite a base técnica, NUNCA engesse a criatividade:**
  - Consulte `src/assets/assets-manifest.json` para reutilizar o rig do `Mascot.tsx` (13 expressões, 20 poses físicas, `rotation`, `hideShadow`, `accessories`), `ViralCaptions` e o pipeline de áudio/render.
  - **Crie um componente exclusivo em `src/episodes/<slug>/Story.tsx` registrado em `src/episodes/registry.ts` para cada novo episódio!**
- **PROIBIDO na v2.0:**
  - **NÃO** usar formato "slide de PowerPoint" com cards retangulares cheios de texto (`InfoBadge` / `step-card`) substituindo animação.
  - **NÃO** usar `BlueprintGrid` repetido como muleta em metade do vídeo.
  - **NÃO** colocar a barra de bolinhas fixa (`StepTracker`) + pílula + título fixo gigante ocupando 35% do topo em todos os episódios (isso entrega cara de template repetido).
  - **NÃO** deixar o personagem parado estático na mesma coordenada `(x, y)` por 8 segundos seguidos!
- **OBRIGATÓRIO na v2.0 (Animação de Desenho Real em Remotion):**
  - **Atuação física real do personagem:** anime `x(t)`, `y(t)`, `rotation(t)`, `scale(t)` com `interpolate` / `spring` do Remotion! O personagem **anda, corre, tropeça, cai, afunda, nada, deita horizontalmente (`rotation=90`), rola (`rotation 0→360`), soca, esquiva, interage com objetos/animais/elementos do cenário**!
  - **Ambientação 100% exclusiva e em tela cheia (`1080 × 1920`):** cada episódio tem sua própria paleta de cores, iluminação, profundidade (parallax de fundo, plano médio e primeiro plano), clima, partículas e elementos vivos (animais, veículos, água com splash, fogo/fumaça, sombras dinâmicas).
  - **Cortes cinematográficos rápidos a cada `1,8 s` a `3,0 s` (mínimo 10–14 planos distintos por vídeo):**
    - Alterne **Plano Aberto** → **Close-up extremo no rosto (`scale 2.4x–3.0x`)** → **Plano Detalhe** (pés pisando, mão puxando, garras/dentes, rachadura abrindo) → **Visão Lateral / Subaquática / Raio-X** → **Ação Dinâmica**.
  - **Ação imediata no Frame `0` (0,0s–2,0s):** o primeiro quadro já começa **no meio do movimento** (zoom explosivo, queda, perseguição, rachadura abrindo, impacto) — sem tela estática e sem muro de texto tampando o desenho!
  - **Texto em tela minimalista e pontual:** use apenas **1 a 3 palavras de impacto em pop-up animado** quando reforçar a piada ou virada visual (ex.: `NUNCA CORRA!`, `200 KM/H`, `✕ ERRO`), deixando o desenho contar a história.

## 2. DNA Editorial, Retenção e Viralização

- **Duração alvo para destravar canal novo:** **`24 s` a `35 s`** (`75` a `105` palavras diretas, ritmo frenético sem enrolação). Vídeos mais curtos e densos multiplicam a retenção média (`> 75%`–`100%`), sinal número 1 do algoritmo do Instagram Reels!
- **Regra dos 2 segundos (Gancho):** Abra no meio da ação com uma frase impossível de ignorar (quebra de mito, tensão extrema ou bait de duplo sentido educativo/zoeira de DM).
- **Estrutura ágil em 4–5 capítulos + `encerramento` (com 2–3 planos de câmera dentro de cada capítulo):**
  1. `gancho` (0–5s): Situação extrema já acontecendo em movimento + erro fatal ou duplo sentido.
  2. `erro` (5–11s): Mostra o personagem fazendo o **jeito errado** e sofrendo as consequências cômicas/dramáticas (ex.: tenta correr do urso e leva susto, pula no elevador e bate a cabeça, tenta ficar em pé no gelo e cai na água com splash!).
  3. `solucao1` / `solucao2` (11–27s): Mostra o personagem executando **na prática** o jeito certo, com cortes de close-up e detalhe visual claro.
  4. `encerramento` (27–33s, ID obrigatório `encerramento`): Virada final rápida com o personagem em cena (sem cartão genérico parado!) + CTA de compartilhamento pro amigo ou comentário.
- **Legenda no Instagram (`post.txt`):**
  - **NUNCA** comece a primeira linha da legenda com *"Manda esse vídeo..."* (o feed mostra a 1ª linha como título do post!).
  - Comece sempre com um **gancho curioso ou cômico curto** que complementa o vídeo, e coloque o CTA de enviar pro amigo na 2ª/3ª linha e no comentário fixado.

## 3. Fluxo Obrigatório de Produção

> **Velocidade de renderização (Nuvem vs Local):**
> - **Na VM na nuvem (padrão neste ambiente):** use **velocidade máxima** liberando todos os núcleos disponíveis (`VIDEO_RENDER_CPUS=$(nproc)`), com `imageFormat: 'jpeg'`, `jpegQuality: 94` e `disallowParallelEncoding: false` em `scripts/render-short.mjs`.
> - **No computador local do usuário:** use `VIDEO_RENDER_CPUS=1` apenas quando quiser economizar CPU local.

1. **Material editorial primeiro:** Se o usuário pedir roteiro ou validação, pare no roteiro (`SCRIPT.md` + storyboard plano a plano) e aguarde aprovação antes de gastar créditos de voz.
2. **Construção da animação única (`Story.tsx`):**
   - Crie `src/episodes/<slug>/Story.tsx` com os planos de câmera, ambientação exclusiva e atuação física do `Mascot`, e registre em `src/episodes/registry.ts`.
   - Crie `episodes/<slug>/narration.json`, `episodes/<slug>/scenes.json` (usado para cues de `sfx` e `accent` por capítulo), `episodes/<slug>/episode.json`, `episodes/<slug>/SCRIPT.md` e `episodes/<slug>/post.txt`.
3. **Prévia visual muda (`visual`) + Revisão de planos:**
   ```bash
   npm run check && VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> visual
   ```
   Inspecione os quadros em `.cache/remotion/episodes/<slug>/visual/quadros/` com `view_file` para validar enquadramento, variedade de planos, contraste, atuação do personagem e legibilidade antes de gastar créditos de voz.
4. **Narração, SFX e Masterização em −14 LUFS (`audio`):**
   ```bash
   VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> audio references/elevenlabs-profile.json
   ```
   - Chave em `ELEVENLABS_RAW_KEY`; voz pré-pronta compatível com plano Free (`Liam`, `TX3LPaxmHKxFdv7VOQHJ`, `eleven_multilingual_v2`, tempo `1.14`).
   - Tomadas arquivadas automaticamente em `voice/elevenlabs/<slug>/` (revisões visuais = `0` crédito extra).
   - Fallback sem créditos: `references/edge-profile.json` (`pt-BR-AntonioNeural`).
   - Masterização em **−14,0 LUFS** com silêncios cortados e SFX sincronizados com cada ação/corte.
5. **Prévia com voz e legendas (`preview`):**
   ```bash
   VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> preview
   ```
   Inspecione quadros legendados em `.cache/remotion/episodes/<slug>/preview/quadros/` para garantir que `ViralCaptions` fica limpa e sem colisão.
6. **Render final 1080×1920 @ 30 fps + QA quadro a quadro (`final`):**
   ```bash
   VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> final
   ```
   Confira `out/<slug>/como-faz-isso-<slug>.mp4` e `.cache/remotion/episodes/<slug>/final/report.md` (zero quadros pretos ou congelados, −14,0 LUFS).
7. **Arquivo `.txt` obrigatório de legenda e tags (`post.txt`):**
   - Salve em `episodes/<slug>/post.txt` e copie para `out/<slug>/como-faz-isso-<slug>-legenda.txt` enviando junto com o MP4 para a pasta `Dados/` do Google Drive.
   - Formato: `TÍTULO`, `LEGENDA` (começando pelo gancho, nunca por "Manda esse vídeo"), `COMENTÁRIO FIXADO`, `HASHTAGS / TAGS` e `TAGS YOUTUBE`.
8. **Entrega e sincronização:**
   - Upload do MP4 e do `.txt` na pasta `Dados/` do Google Drive (`gdrive mutate upload`) com cards clicáveis `.url.json` (`UserFacing: true`).
   - Informar saldo restante da ElevenLabs (`GET https://api.elevenlabs.io/v1/user/subscription`, nunca imprimir a chave).
   - Commit e push em `como-faz-isso-studio` (`main`). Nunca publicar em redes sociais sem pedido explícito.

## 4. Higiene do Repositório

Mantenha mídias (`out/`, `public/`, `voice/`), caches (`.cache/`), dependências (`node_modules/`, `.venv` — sem barra final no `.gitignore`) e segredos (`.env`) fora do Git.
