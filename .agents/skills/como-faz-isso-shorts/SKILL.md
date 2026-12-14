---
name: como-faz-isso-shorts
description: Produz shorts/Reels animados virais de curiosidade e sobrevivência ("Como faz isso?") em Remotion (1080×1920, 30 fps) com mascote 2D modular, cenários atmosféricos dinâmicos, câmera virtual (zoom/pan/shake), áudio ElevenLabs arquivado, SFX procedurais, masterização em −14 LUFS e arquivo .txt pronto com legenda e tags para postagem. Use sempre que criar pautas, roteiros, cenas ou renderizar episódios do canal Como Faz Isso.
---

# Como Faz Isso · Produção de Shorts Animados Virais

Skill construída a partir da engenharia reversa de vídeos virais de curiosidade e animação 2D/2.5D (*Roms Animation*, *We Explain Stuff*, *8bitScience*, *DiffStick*, *Outro Lado do Anime* e *Igor Eckert*) e refinada com os aprendizados reais da produção do canal.

## 1. Regra de Ouro de Economia de Tokens (Reaproveitamento Obrigatório)

**SEMPRE leia `src/assets/assets-manifest.json` antes de escrever código ou desenhar qualquer elemento novo.**
- Nunca redesenhe o mascote, expressões faciais ou poses do zero — reutilize `Mascot.tsx` combinando `expression`, `pose`, `accessories` e `particles`.
- Nunca recrie efeitos de câmera, chuva, raios, barra de etapas ou legendas — reutilize `CameraRig`, `StepTracker`, `Callout`, `Particles` e `ViralCaptions`.
- Só crie um novo cenário em `src/assets/environments/` ou prop em `src/assets/props/` quando nenhum existente no `assets-manifest.json` servir — e **atualize `src/assets/assets-manifest.json` imediatamente** após criar qualquer asset novo.

## 2. DNA Editorial e Retenção ("Como faz isso?")

- **Duração alvo:** `30s` a `50s` (~90 a 150 palavras em português falado, ágil e direto).
- **Regra dos 2 segundos (Gancho):** Abra no meio da ação ou quebrando uma crença errada. Nunca comece com “Oi pessoal” ou “No vídeo de hoje”.
- **Estrutura em 5–6 cenas + `encerramento`:**
  1. `gancho` (0–7s): Situação extrema/curiosa + erro fatal que quase todo mundo cometeria.
  2. `passo1`..`passoN` (3 a 4 cenas): Cada cena acende um ícone na barra gamificada no topo (`StepTracker`) e alterna entre **cenário dramático/imersivo** e **zoom técnico/blueprint** (`blueprint-grid`).
  3. `desfecho`: Resolução visual clara (o avião pousa, o mecanismo trava, a pessoa escapa).
  4. `encerramento` (ID obrigatório `encerramento`): CTA de comentário aberto para estimular algoritmo (*“Você conseguiria? Comenta o próximo 'como faz isso' que você quer ver!”*).
- **Ritmo e qualidade visual (lições aprendidas):**
  - **Profundidade em camadas (backdrop + foreground):** Cenários com painel, mesa, console ou janela interna (como `StormCockpit` + `StormCockpitForeground`) devem separar fundo e primeiro plano no `EpisodeComposition.tsx` para que os personagens fiquem *atrás* do painel e sejam iluminados pelos efeitos atmosféricos (raios), enquanto banners (`warning-banner`) e `callouts` fiquem nítidos na frente.
  - **Partículas proporcionais à escala:** Sempre passe `scale` do personagem para `CharacterParticles` para que `!`, `?`, `✓`, gota de suor e `radio-waves` nunca encostem no cabelo ou no fone.
  - **Banners sem corte de texto:** Mantenha `InfoBadge` com largura generosa (`840px`, subtítulo `23px`) e revise nos quadros se nenhuma frase encosta na borda direita.
  - **Props principais sem atraso vazio:** Painéis protagonistas da cena (ex.: `autopilot-panel`, `runway-approach`) devem aparecer desde o início da cena (sem `cue` tardio), deixando os `cue` sincronizados com palavras-chave para `callouts`, `warning-banner`, `cueExpression` e `cuePose`.
  - **Movimento contínuo:** Sempre defina `camera` (`fromScale` → `toScale`, pan `fromX/Y` → `toX/Y`, `shake` em turbulência/impacto) e no máximo 2 linhas curtas no `headline` para não colidir com `StepTracker` nem `ViralCaptions`.

## 3. Fluxo Obrigatório de Produção

> **Velocidade de renderização (Nuvem vs Local):**
> - **Na VM na nuvem (padrão neste ambiente):** use **velocidade máxima** liberando todos os núcleos disponíveis (`VIDEO_RENDER_CPUS=$(nproc)` ou `VIDEO_RENDER_CPUS=2`), mantendo `imageFormat: 'jpeg'`, `jpegQuality: 94` e `disallowParallelEncoding: false` em `scripts/render-short.mjs` (o Remotion limita `concurrency` ao número de núcleos físicos, mas liberar todas as vCPUs permite Chrome + FFmpeg em paralelo a ~170% CPU, concluindo vídeos de 50s abaixo do limite de 10 min por comando).
> - **No computador local do usuário:** use `VIDEO_RENDER_CPUS=1` apenas quando quiser economizar CPU local.

1. **Material editorial primeiro:** Se o usuário pedir roteiro ou validação, pare no roteiro (`SCRIPT.md`, `narration.json`, `scenes.json`, `episode.json`) e aguarde aprovação antes de gastar créditos de voz.
2. **Prévia visual muda (`visual`):**
   ```bash
   VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> visual
   ```
   Inspecione os quadros em `.cache/remotion/episodes/<slug>/visual/quadros/` com `view_file` para validar camadas, posicionamento de personagens/partículas, contraste, raios/efeitos e ausência de cortes em texto antes de gastar créditos de voz.
3. **Narração, SFX e Masterização em −14 LUFS (`audio`):**
   ```bash
   VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> audio references/elevenlabs-profile.json
   ```
   - **Credencial e plano ElevenLabs:** A chave deve estar em `ELEVENLABS_RAW_KEY` (raw secret). No plano Free da ElevenLabs, vozes da Voice Library retornam HTTP 402 via API — use vozes pré-prontas (padrão configurado: `Liam`, `TX3LPaxmHKxFdv7VOQHJ`, modelo `eleven_multilingual_v2`, velocidade `1.14`).
   - Tomadas brutas da ElevenLabs são arquivadas automaticamente em `voice/elevenlabs/<slug>/` e reaproveitadas em revisões visuais com **0 crédito extra**.
   - Fallback sem créditos: `references/edge-profile.json` (`pt-BR-AntonioNeural`).
   - Áudio final é masterizado em **−14,0 LUFS** com silêncios cortados e SFX procedurais sincronizados (`thunder` automático nos `lightningFrames`, `radio`, `click`, `check`, `whoosh`, `alarm`, `touchdown`).
4. **Prévia com voz e legendas (`preview`):**
   ```bash
   VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> preview
   ```
   Inspecione 2–3 quadros legendados em `.cache/remotion/episodes/<slug>/preview/quadros/` para garantir que `ViralCaptions` não colide com personagens, painéis nem o cartão final.
5. **Render final 1080×1920 @ 30 fps + QA quadro a quadro (`final`):**
   ```bash
   VIDEO_RENDER_CPUS=$(nproc) npm run episode -- <slug> final
   ```
   Confira `out/<slug>/como-faz-isso-<slug>.mp4` e `.cache/remotion/episodes/<slug>/final/report.md` (zero quadros pretos ou congelados, −14,0 LUFS; *pops* nos quadros de `lightningFrames` são esperados pelo flash de raio).
6. **Arquivo `.txt` obrigatório de legenda e tags para postagem:**
   Para **todo vídeo produzido**, crie automaticamente:
   - `episodes/<slug>/post.txt` (versionado no Git junto com o episódio);
   - Uma cópia em `out/<slug>/como-faz-isso-<slug>-legenda.txt` enviada junto com o MP4 final para a pasta `Dados/` do Google Drive.
   
   Formato padrão do `.txt` (pronto para copiar e colar):
   ```text
   TÍTULO (YouTube Shorts / Capa):
   <título curto de curiosidade até 60 caracteres>

   LEGENDA (Instagram Reels / TikTok):
   <2 a 3 linhas curtas com gancho + promessa sem entregar tudo>

   <CTA de comentário perguntando o próximo "Como faz isso?">

   COMENTÁRIO FIXADO:
   <pergunta provocativa para gerar comentários nos primeiros minutos>

   HASHTAGS / TAGS:
   #comofazisso #curiosidades #sobrevivencia #animacao #fatoscuriosos <+ 3 a 5 tags específicas do tema>

   TAGS YOUTUBE (separadas por vírgula):
   como faz isso, curiosidades, sobrevivencia, animacao, <+ termos específicos do tema>
   ```
7. **Entrega e sincronização:**
   - Faça upload do MP4 final e do `.txt` de legenda/tags para a pasta conectada do Google Drive (`Dados/`) via `gdrive mutate upload`, criando cards clicáveis `.url.json` (`UserFacing: true`).
   - Consulte e informe o saldo restante de caracteres da ElevenLabs (`GET https://api.elevenlabs.io/v1/user/subscription` sem nunca imprimir a chave).
   - Faça commit e push do código/roteiro/`timing.json`/`post.txt` no repositório `como-faz-isso-studio` (branch `main`).
   - Nunca publique em Instagram/TikTok/YouTube sem pedido explícito do usuário.

## 4. Higiene do Repositório

Mantenha mídias (`out/`, `public/`, `voice/`), caches (`.cache/`), dependências (`node_modules/`, `.venv` — sem barra final no `.gitignore` para cobrir symlinks) e segredos (`.env`) fora do Git.
