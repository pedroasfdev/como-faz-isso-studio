---
name: como-faz-isso-shorts
description: Produz shorts/Reels animados virais de curiosidade e sobrevivência ("Como faz isso?") em Remotion (1080×1920, 30 fps) com mascote 2D modular, cenários atmosféricos dinâmicos, câmera virtual (zoom/pan/shake), áudio ElevenLabs arquivado, SFX procedurais e masterização em −14 LUFS. Use sempre que criar pautas, roteiros, cenas ou renderizar episódios do canal Como Faz Isso.
---

# Como Faz Isso · Produção de Shorts Animados Virais

Skill construída a partir da engenharia reversa de vídeos virais de curiosidade e animação 2D/2.5D (*Roms Animation*, *We Explain Stuff*, *8bitScience*, *DiffStick*, *Outro Lado do Anime* e *Igor Eckert*).

## 1. Regra de Ouro de Economia de Tokens (Reaproveitamento Obrigatório)

**SEMPRE leia `src/assets/assets-manifest.json` antes de escrever código ou desenhar qualquer elemento novo.**
- Nunca redesenhe o mascote, expressões faciais ou poses do zero — reutilize `Mascot.tsx` combinando `expression`, `pose`, `accessories` e `particles`.
- Nunca recrie efeitos de câmera, chuva, raios, barra de etapas ou legendas — reutilize `CameraRig`, `StepTracker`, `Callout`, `Particles` e `ViralCaptions`.
- Só crie um novo cenário em `src/assets/environments/` ou prop em `src/assets/props/` quando nenhum existente no `assets-manifest.json` servir — e **atualize `src/assets/assets-manifest.json` imediatamente** após criar qualquer asset novo.

## 2. DNA Editorial e Retenção ("Como faz isso?")

- **Duração alvo:** `30s` a `48s` (~90 a 135 palavras em português falado, ágil e direto).
- **Regra dos 2 segundos (Gancho):** Abra no meio da ação ou quebrando uma crença errada. Nunca comece com “Oi pessoal” ou “No vídeo de hoje”.
- **Estrutura em 5–6 cenas + `encerramento`:**
  1. `gancho` (0–6s): Situação extrema/curiosa + erro fatal que quase todo mundo cometeria.
  2. `passo1`..`passoN` (3 a 4 cenas): Cada cena acende um ícone na barra gamificada no topo (`StepTracker`) e alterna entre **cenário dramático/imersivo** e **zoom técnico/blueprint** (`blueprint-grid`).
  3. `desfecho`: Resolução visual clara (o avião pousa, o mecanismo trava, a pessoa escapa).
  4. `encerramento` (ID obrigatório `encerramento`): CTA de comentário aberto para estimular algoritmo (*“Você conseguiria? Comenta o próximo 'como faz isso' que você quer ver!”*).
- **Ritmo visual:**
  - Sempre defina movimento contínuo via `camera` (`fromScale` → `toScale`, pan `fromX/Y` → `toX/Y`, `shake` em turbulência/impacto).
  - Use `cueExpression` / `cuePose` para o mascote reagir sincronizado com a palavra-chave falada.
  - Use no máximo 2 linhas curtas no `headline` para não colidir com `StepTracker` nem `ViralCaptions`.

## 3. Fluxo Obrigatório de Produção

1. **Material editorial primeiro:** Se o usuário pedir roteiro ou validação, pare no roteiro (`SCRIPT.md`, `narration.json`, `scenes.json`, `episode.json`) e aguarde aprovação antes de gastar créditos de voz.
2. **Prévia visual muda (`visual`):**
   ```bash
   VIDEO_RENDER_CPUS=1 npm run episode -- <slug> visual
   ```
   Inspecione os quadros em `.cache/remotion/episodes/<slug>/visual/quadros/` para verificar enquadramento, contraste, raios/efeitos e ausência de sobreposição.
3. **Narração, SFX e Masterização em −14 LUFS (`audio`):**
   ```bash
   VIDEO_RENDER_CPUS=1 npm run episode -- <slug> audio references/elevenlabs-profile.json
   ```
   - Tomadas brutas da ElevenLabs são arquivadas automaticamente em `voice/elevenlabs/<slug>/` e reaproveitadas em revisões (0 crédito extra).
   - Fallback sem créditos: `references/edge-profile.json` (`pt-BR-AntonioNeural`).
   - Áudio final é masterizado em **−14,0 LUFS** com silêncios cortados e SFX sincronizados (`thunder`, `radio`, `click`, `check`, `whoosh`, `alarm`, `touchdown`).
4. **Prévia com voz e legendas (`preview`):**
   ```bash
   VIDEO_RENDER_CPUS=1 npm run episode -- <slug> preview
   ```
5. **Render final 1080×1920 @ 30 fps + QA quadro a quadro (`final`):**
   ```bash
   VIDEO_RENDER_CPUS=1 npm run episode -- <slug> final
   ```
   Confira `out/<slug>/como-faz-isso-<slug>.mp4` e `.cache/remotion/episodes/<slug>/final/report.md` (zero quadros pretos, zero pops inesperados, −14 LUFS).

## 4. Higiene do Repositório

Mantenha mídias (`out/`, `public/`, `voice/`), caches (`.cache/`), dependências (`node_modules/`, `.venv/`) e segredos (`.env`) fora do Git.
