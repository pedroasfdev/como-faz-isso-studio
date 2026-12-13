# Como Faz Isso · Studio

Motor Remotion + biblioteca modular de personagens, expressões, cenários atmosféricos, câmera virtual e skill para produzir **shorts animados virais (1080×1920, 30 fps)** de curiosidade, engenharia e sobrevivência.

## Arquitetura de Reaproveitamento (Zero Retrabalho)

Antes de criar qualquer elemento visual novo, consulte o catálogo mestre em [`src/assets/assets-manifest.json`](src/assets/assets-manifest.json):

- **Personagem modular (`src/assets/character/`):** Mascote 2D vetorial com **13 expressões**, **12 poses articuladas** e **5 acessórios plugáveis** (`headset`, `pilot_cap`, `helmet`, `glasses`, `lifejacket`).
- **Cenários reutilizáveis (`src/assets/environments/`):**
  - `storm-cockpit` — Cabine de avião em tempestade com chuva pesada, nuvens, instrumentos ativos e raios que iluminam o ambiente.
  - `blueprint-grid` — Grade 2.5D em perspectiva para zooms técnicos (“por dentro”).
  - `sky-runway` — Aproximação de pista na chuva com luzes PAPI e pista iluminada.
- **Motor cinematográfico (`src/engine/`):** `CameraRig` (zoom/pan/shake), `StepTracker` (barra gamificada com checks verdes), `Callout` (setas/alvos), `Particles` e `ViralCaptions`.
- **Áudio viral (`prepare_voice.py`):** ElevenLabs `/with-timestamps` com arquivamento em `voice/elevenlabs/` (reaproveitamento sem gastar novos créditos), fallback Edge TTS, SFX procedurais (trovão, rádio, click, alarme, check, whoosh, pouso) e masterização em **−14 LUFS**.

## Como rodar

```bash
bash scripts/setup-ambiente.sh
VIDEO_RENDER_CPUS=1 npm run episode -- pousar-aviao-sem-piloto visual
VIDEO_RENDER_CPUS=1 npm run episode -- pousar-aviao-sem-piloto audio references/elevenlabs-profile.json
VIDEO_RENDER_CPUS=1 npm run episode -- pousar-aviao-sem-piloto preview
VIDEO_RENDER_CPUS=1 npm run episode -- pousar-aviao-sem-piloto final
```
