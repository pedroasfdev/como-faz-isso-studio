---
name: como-faz-isso-shorts
description: Produz shorts/Reels cinematográficos únicos em Remotion (1080×1920, 30 fps) para o canal "Como faz isso?" com atuação física real do mascote 2D, ambientação exclusiva por episódio, cortes rápidos a cada 1,8–3s, áudio ElevenLabs arquivado, SFX sincronizados, masterização em −14 LUFS e arquivo .txt pronto com legenda e tags. Use sempre que criar pautas, roteiros, animações ou renderizar episódios do canal Como Faz Isso.
---

# Como Faz Isso · Produção de Shorts Animados Virais (v2.0 Cinematográfica)

Skill evoluída com base na engenharia reversa de vídeos milionários (*Roms Animation*, *We Explain Stuff*, *8bitScience*, *DiffStick*, *@v0ceanimal*) **e nos dados reais de retenção do Instagram Insights do canal**.

> **Aprendizado real dos Insights (por que mudamos para v2.0):**
> Vídeos com layout repetido (mesma barra de bolinhas no topo + pílula + cards retangulares estilo PowerPoint + `BlueprintGrid` + boneco parado no centro) travaram em **10 s de tempo médio de visualização** (~22% em vídeos de 45 s), segurando o alcance em ~117 views — mesmo quando o gancho de compartilhamento gerou 3x mais compartilhamentos do que curtidas!
> **A partir da v2.0, cada vídeo é uma ANIMAÇÃO ÚNICA EM REMOTION, com história visual em movimento contínuo e atuação física real do personagem.**

## 1. Filosofia v2.1: Cada Vídeo é Único (2D, 3D Low-Poly ou HyperFrames)

- **Leia sempre `references/style-sheet.md`, `analytics/reels-log.json` e `src/assets/assets-manifest.json` antes de criar um episódio:**
  - **`analytics/reels-log.json`** traz as métricas reais do canal (views, compartilhamentos, retenção média) para replicar o que funcionou e corrigir quedas.
  - **`references/style-sheet.md`** concentra a folha de estilo permanente do canal (cortes rápidos, tipografia gigante sem caixa amarela borrada, som e ritmo).
- **Três motores disponíveis (0 créditos de vídeo IA):**
  1. **Remotion 2D Cinematográfico:** `src/episodes/<slug>/Story.tsx` registrado em `src/episodes/registry.ts` usando `Mascot.tsx` (13 expressões, 20 poses físicas, `rotation`, `hideShadow`).
  2. **Remotion + Three.js 3D Low-Poly:** `<ThreeCanvas>` (`@remotion/three` + `@react-three/fiber` + `src/assets/character3d/Mascot3D.tsx`) com `flatShading`, iluminação direcional e câmera 3D — estilo *@youhadmeatllm* e *@v0ceanimal*.
  3. **HyperFrames (`npx hyperframes`):** HTML/CSS motion graphics quando o vídeo pedir UI animada ou tipografia cinética pura.
- **PROIBIDO na v2.1:**
  - **NÃO** usar formato "slide de PowerPoint" com cards retangulares cheios de texto (`InfoBadge` / `step-card`) nem `BlueprintGrid` repetido.
  - **NÃO** colocar barra fixa de bolinhas (`StepTracker`) + pílula ocupando o topo em todos os episódios.
  - **NÃO** usar faixa amarela com texto escuro borrado ou emoji amarelo sobre fundo amarelo — use **tipografia gigante em 2 linhas (`88–96 px`, branco + cor destaque com contorno escuro `16 px`, sem caixa atrás)**.
  - **NÃO** deixar o personagem parado estático na mesma coordenada `(x, y)` por 8 segundos seguidos!
- **OBRIGATÓRIO na v2.1:**
  - **Atuação física real do personagem** (`x`, `y`, `rotation`, `scale` em 2D ou posição/rotação 3D no `Mascot3D`).
  - **Cortes cinematográficos rápidos a cada `1,8 s` a `3,0 s` (mínimo 9–14 planos distintos por vídeo)** e **ação imediata no Frame `0`** (capa forte já no primeiro frame!).

## 2. DNA Editorial, Retenção e Viralização

- **Duração alvo para destravar canal novo:** **`24 s` a `35 s`** (`75` a `120` palavras diretas, ritmo frenético sem enrolação).
- **Regra dos 2 segundos (Gancho):** Abra no meio da ação com uma frase impossível de ignorar (quebra de mito, tensão extrema ou bait de duplo sentido educativo/zoeira de DM).
- **Estrutura ágil em 4–5 capítulos + `encerramento` (com 2–3 planos de câmera dentro de cada capítulo):**
  1. `gancho` (0–5s): Situação extrema já acontecendo em movimento + erro fatal ou duplo sentido.
  2. `erro` (5–11s): Mostra o personagem fazendo o **jeito errado** e sofrendo as consequências cômicas/dramáticas.
  3. `solucao1` / `solucao2` (11–27s): Mostra o personagem executando **na prática** o jeito certo, com cortes de close-up e detalhe visual claro.
  4. `encerramento` (27–35s, ID obrigatório `encerramento`): Virada final cômica com o personagem em cena (sem cartão genérico parado!) + CTA de compartilhamento pro amigo ou comentário.
- **Legenda no Instagram (`post.txt`):**
  - **NUNCA** comece a primeira linha da legenda com *"Manda esse vídeo..."* (o feed mostra a 1ª linha como título do post!).
  - Comece sempre com um **gancho curioso ou cômico curto** que complementa o vídeo, e coloque o CTA de enviar pro amigo na 2ª/3ª linha e no comentário fixado.

## 3. Fluxo Obrigatório de Produção

> **Velocidade de renderização (Nuvem vs Local):**
> - **Na VM na nuvem (padrão neste ambiente):** use **velocidade máxima** (`VIDEO_RENDER_CPUS=$(nproc)`), com `imageFormat: 'jpeg'`, `jpegQuality: 94` e `disallowParallelEncoding: false` em `scripts/render-short.mjs`.
> - **No computador local do usuário:** use `VIDEO_RENDER_CPUS=1` apenas quando quiser economizar CPU local.

1. **Material editorial primeiro:** Se o usuário pedir roteiro ou validação, pare no roteiro (`SCRIPT.md` + storyboard plano a plano) e aguarde aprovação antes de gastar créditos de voz.
2. **Construção da animação única (`Story.tsx` 2D ou 3D):**
   - Crie `src/episodes/<slug>/Story.tsx` (2D ou 3D Three.js) e registre em `src/episodes/registry.ts`.
   - Crie `episodes/<slug>/narration.json`, `episodes/<slug>/scenes.json` (cues de `sfx` e `accent`), `episodes/<slug>/episode.json`, `episodes/<slug>/SCRIPT.md` e `episodes/<slug>/post.txt`.
3. **Prévia visual muda (`visual`) + Revisão de planos:**
   ```bash
   npm run check && VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> visual
   ```
   Inspecione os quadros em `.cache/remotion/episodes/<slug>/visual/quadros/` com `view_file` antes de gerar o áudio.
4. **Narração, SFX e Masterização em −14 LUFS (`audio`):**
   - **Opção gratuita e ilimitada recomendada (`Kokoro-82M` local ONNX + `faster-whisper`):**
     ```bash
     VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> audio references/kokoro-alex-michael-profile.json
     ```
     Suporta vozes PT-BR nativas (`pm_alex`, `pf_dora`) e **blend de vozes** (ex.: `pm_alex` 65% + `am_michael` 35% em `speed: 1.30`), com tomadas arquivadas automaticamente em `voice/kokoro/<slug>/` e alinhamento palavra por palavra.
   - **Alternativa gratuita leve (`Edge TTS`):**
     ```bash
     VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> audio references/edge-profile.json
     ```
   - **Opção premium (`ElevenLabs`, quando houver créditos):**
     ```bash
     VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> audio references/elevenlabs-will-profile.json
     ```
     Chave em `ELEVENLABS_RAW_KEY`; perfis `elevenlabs-will-profile.json` (`Will - Relaxed Optimist`, `bIHbv24MWmeRgasZH58o`) e `elevenlabs-profile.json` (`Liam`, `TX3LPaxmHKxFdv7VOQHJ`); tomadas arquivadas automaticamente em `voice/elevenlabs/<slug>/` (revisões visuais = `0` crédito extra).
   - Masterização em **−14,0 LUFS** com silêncios cortados e SFX sincronizados (`roar`, `pow`, `thunder`, `radio`, `click`, `check`, `whoosh`, `alarm`, `touchdown`).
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
