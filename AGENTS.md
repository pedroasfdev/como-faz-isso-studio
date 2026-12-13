# Como Faz Isso · Studio

- Leia `.agents/skills/como-faz-isso-shorts/SKILL.md` antes de criar pautas, roteiros, cenas ou renderizar episódios.
- **Sempre** consulte `src/assets/assets-manifest.json` antes de desenhar qualquer personagem, expressão, cenário ou prop novo. Atualize o manifesto sempre que adicionar um novo asset reutilizável.
- A última fala de `episodes/<slug>/narration.json` deve ter ID `encerramento`.
- Pare no material editorial/roteiro quando o usuário pedir aprovação antes de gerar áudio ou vídeo.
- Rode `visual`, `audio`, `preview` e `final` em sequência usando `VIDEO_RENDER_CPUS=1`. Arquive tomadas da ElevenLabs em `voice/elevenlabs/<slug>/`.
- Mantenha mídias, caches, dependências e credenciais fora do Git.
