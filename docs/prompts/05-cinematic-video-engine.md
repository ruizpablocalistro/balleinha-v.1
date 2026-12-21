# Cinematic Video Engine — Roteiros, Prompts Veo & Storyboards (AGENT 05)

**Status Transparente de Ferramentas (Regra 05 / Seção 04 Agent 05):**
- **Gerador de Vídeo IA (Veo):** Não disponível neste ambiente local. **Nenhum vídeo sintético foi falsamente declarado como gerado.**
- **Ativo Audiovisual Real Fornecido:** `assets/originals/videos/WhatsApp_Video_2026-12-17_at_20.04.54.mp4` (9 s, *Morango com Tequila*). **Retido em revisão regulatória** por conter animação do mascote baleia (CONAR / Seção 16 / Regra 11).
- **Keyframes de Referência Produzidos via Nano Banana:** Salvos em `assets/processed/studio/` e `assets/processed/keyframes/` e integrados em `public/media/studio/` para a experiência real no site (combinados com WebGL 3D Ice Crystals + partículas líquidas + animações GSAP ScrollTrigger).

---

## Vídeo 01 — BRAND REVEAL (Hero Desktop 16:9 & Mobile 9:16)

- **Objetivo:** Abertura institucional adulta, sofisticada e sensorial sem ingestão e sem animação do mascote.
- **Duração:** 6 segundos em loop perfeito (24 fps, 4K master → WebM VP9 + MP4 H.264 otimizados ≤ 3 MB desktop / ≤ 1,5 MB mobile).
- **Keyframe de Referência:** `public/media/studio/hero_liquid_studio_desktop.webp` / `hero_liquid_studio_mobile.webp`.
- **Especificação de Câmera:** Lente anamórfica 85 mm f/1.8, dolly-in ultrassuave de 12 cm com arco orbital de 6° ao redor do eixo central; foco raso acompanhando o rótulo real da embalagem.
- **Storyboard:**
  1. `0.0s–1.5s`: Estúdio em obsidiana profunda; luz lateral dourada e magenta acende gradualmente sobre névoa fria.
  2. `1.5s–3.5s`: Ondas líquidas abstratas e microgotículas de condensação atravessam o segundo plano em câmera lenta (120 fps → 24 fps).
  3. `3.5s–5.2s`: A embalagem real (composited em pós-produção sobre placa limpa) emerge da penumbra com brilho especular percorrendo o vidro condensado.
  4. `5.2s–6.0s`: Enquadramento estabiliza com respiro à esquerda para a tipografia da interface e botão de navegação ao catálogo.
- **Prompt Veo (Placa Limpa para Composição em Camadas — Regra 03):**
  > `Ultra-luxury commercial spirits studio cinematography, 16:9, 24fps. Dark obsidian wet marble pedestal centered in frame (empty center space for product compositing). Slow dolly-in camera movement with 85mm anamorphic lens f/1.8. Volumetric magenta-ruby rim light from left and warm champagne-gold light from right sweep across glossy black stone. Slow-motion abstract translucent liquid silk ribbons and crisp micro-condensation droplets drift gracefully through cold studio haze in the background. Refractive crystal ice cubes rest near the edges catching golden caustics. Strictly adult luxury mood, photorealistic, zero text, zero bottles, zero logos, zero characters, zero people.`

---

## Vídeo 02 — ICE STUDIO (Seção Experiência Visual)

- **Objetivo:** Universo tátil de refrigeração, transparência, refração e precisão óptica.
- **Duração:** 8 segundos em loop silencioso (`muted playsInline`).
- **Keyframe de Referência:** `public/media/studio/ice_studio_stage.webp`.
- **Especificação de Câmera:** Macro 100 mm, tracking lateral lento da esquerda para a direita com micro-tilt para revelar cáusticas internas no gelo.
- **Storyboard:**
  1. `0.0s–2.5s`: Blocos arquiteturais de gelo cristalino recebem feixe de luz azul-safira e prata.
  2. `2.5s–5.5s`: Névoa fria desliza sobre a superfície escura molhada enquanto gotículas de condensação brilham sob luz lateral.
  3. `5.5s–8.0s`: Refrações prismáticas giram sutilmente sem cortes bruscos, fechando o loop contínuo.
- **Prompt Veo:**
  > `High-speed luxury commercial macro video, 16:9, 24fps. Sculpted crystal-clear glacial ice blocks stacked architecturally on wet black slate studio surface. Slow cinematic lateral tracking shot on 100mm macro lens. Sapphire blue and crisp silver-white volumetric rim lights refract through pure ice creating shimmering optical caustics and gliding cold mist along the surface. Photorealistic luxury spirits studio aesthetic, calm hypnotic slow motion, no drinking scenes, no people, no text, no logos.`

---

## Vídeo 03 — LIQUID MOTION (Textura Editorial & Transição)

- **Objetivo:** Movimento líquido abstrato escultural que complementa as embalagens sem sugerir ingredientes não confirmados.
- **Duração:** 6 segundos em loop.
- **Keyframe de Referência:** `public/media/studio/liquid_motion_keyframe.webp`.
- **Especificação de Câmera:** Phantom Flex4K estética (1000 fps simulados), plano fechado com rotação suave de eixo Z de 4°.
- **Prompt Veo:**
  > `Ultra slow-motion luxury studio cinematography of abstract glossy translucent amber-gold and deep ruby liquid ribbons flowing weightlessly in mid-air against matte velvet obsidian black background. Crisp side rim lighting illuminates fine suspended droplets and fluid surface tension. Sculptural, perfume-and-spirits commercial aesthetic, photorealistic optical reflections, no fruits, no bottles, no text, no characters.`

---

## Vídeo 04 — PRODUCT SHOWCASE (Apresentação Individual por Sabor)

- **Objetivo:** Valorizar individualmente cada embalagem preservando 100% do rótulo original (via composição em camadas sobre placa de estúdio específica de cor).
- **Duração:** 5 segundos por variação cromática (Berry/Magenta, Golden/Tropical, Violet/Grape, Glacial/Blue Ice, Creamy/Amber).
- **Keyframes de Referência:** `editorial_golden_studio.webp`, `editorial_berry_studio.webp`, `ice_studio_stage.webp`.
- **Especificação de Câmera:** Movimento orbital restrito (±5° apenas para manter rótulo 100% frontal e legível), elevação vertical suave de 3 cm.
- **Prompt Veo (Template Parametrizável `{COLOR_PALETTE}`):**
  > `Luxury dark studio turntable backdrop with clean center pedestal for product compositing. Subtle vertical crane rise with 85mm prime lens. Volumetric {COLOR_PALETTE} backlight and soft condensation mist shimmering behind translucent ice cubes along the perimeter. Wet obsidian mirror reflection below. Strictly adult editorial mood, zero text, zero bottles, zero logos, zero people.`

---

## Vídeo 05 — PRODUCT COLLECTION (Montagem Institucional)

- **Objetivo:** Apresentação sequencial da linha completa confirmada (17 sabores) com transições ópticas limpas por corte de luz (*light-sweep wipe*).
- **Regras Obrigatórias:**
  - Todas as embalagens inseridas como camadas PNG/WebP recortadas das fotografias reais (zero regeneração de rótulos por IA).
  - Transições por luz especular e profundidade de campo, sem cenas de consumo, ingestão ou excesso.
  - Exibição simultânea da legenda técnica confirmada (`500 ml`) e aviso legal adulto (`+18 · Beba com moderação`).
- **Especificações de Entrega Web (quando renderizado em produção):**
  - Desktop: `1920×1080` WebM VP9 (CRF 30) + MP4 H.264 fallback (`preload="none"`, `poster` WebP).
  - Mobile: `720×1280` vertical otimizado (≤ 1,4 MB), substituído automaticamente por composição estática WebP quando `prefers-reduced-motion: reduce` ou `Save-Data` estiver ativo.
