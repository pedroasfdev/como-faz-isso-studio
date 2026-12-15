# Folha de Estilo — Como Faz Isso? (Regras Permanentes)

Compilada a partir da análise quadro a quadro de Reels virais (*Roms Animation*, *We Explain Stuff*, *8bitScience*, *DiffStick*, *@v0ceanimal*, *@youhadmeatllm*, *@christian.ambrosioo*) e dos Insights reais do canal.

## 1. Transições & Ritmo
- **Cortes rápidos:** mudança de plano ou ângulo de câmera a cada **`1,8 s – 3,0 s`**.
- **Frame 0 com ação imediata:** nunca abrir com tela estática ou mural de texto; o primeiro quadro já é a capa/gancho visual em movimento.
- **Duração enxuta:** **`24 s – 35 s`** (~80–120 palavras) para maximizar retenção média (`> 75%`).

## 2. Animações & Estética
- **Motores disponíveis (0 créditos de vídeo IA):**
  - **2D Cartoon Cinematográfico** (`Remotion` + SVG articulado + `Story.tsx` sob medida)
  - **3D Low-Poly Estilizado** (`Remotion` + `Three.js` / `@remotion/three` + `Mascot3D` com `flatShading`, iluminação direcional e câmera 3D — estilo *@youhadmeatllm* e *@v0ceanimal*)
  - **HTML/CSS Motion Graphics** (`HyperFrames` quando o formato pedir UI/tipografia cinética)
- **Atuação física obrigatória:** o personagem age fisicamente na cena (corre, deita, rola, soca, mergulha, foge) — nunca boneco parado em slide de PowerPoint.
- **Tipografia de impacto:** letras gigantes (`88–96 px`), 2 linhas curtas (branco + cor destaque), contorno escuro grosso (`16 px`), **nunca** caixa amarela com texto preto borrado nem emoji amarelo sobre fundo amarelo.
- **Legendas:** entram sincronizadas na palavra (`ViralCaptions` / `Whisper` / timestamps nativos), posicionadas na zona segura inferior (`top: 1475px`).

## 3. Som & Voz
- **Masterização obrigatória:** **`-14,0 LUFS`**, `Peak -1,2 dBFS`, silêncios > `0,35 s` eliminados.
- **SFX sincronizados na palavra:** `roar`, `pow`, `thunder`, `alarm`, `radio`, `click`, `check`, `touchdown`, `whoosh` com cama ambiente reduzida sob a voz (`ducking`).
- **Provedores de voz:**
  - **Gratuito e ilimitado (`Edge TTS`):** `references/edge-profile.json` (`pt-BR-AntonioNeural`), `edge-andrew-profile.json` (`en-US-AndrewMultilingualNeural`), `edge-brian-profile.json` (`en-US-BrianMultilingualNeural`), `edge-thalita-profile.json` (`pt-BR-ThalitaMultilingualNeural`).
  - **Premium (quando houver créditos):** `references/elevenlabs-profile.json` (`Liam`, tomadas sempre arquivadas em `voice/elevenlabs/<slug>/`).

## 4. Ciclo de Analytics (Inspirado em `@youhadmeatllm`)
- Sempre registrar views, alcance, curtidas, compartilhamentos, salvamentos e **tempo médio de visualização** em `analytics/reels-log.json` antes de planejar novos roteiros.
- Replicar os ganchos com maior taxa de compartilhamento (`sends/reach`) e encurtar/acelerar o ritmo onde houver queda de retenção.
