# Manual de Identidade Visual Digital & Direção de Arte — Fase 02 (AGENT 02: BRAND INTELLIGENCE)

**Projeto:** BALLEINHA EXPERIENCE — *Premium Liquid Studio*  
**Fonte de Verdade:** `logo_balleinha_original.jpg`, `CATALOGO_02_compresso.pdf` (6 páginas) e 8 artes oficiais enviadas.  
**Status:** Entregável Técnico Aprovado para Implementação | Pontos Regulatórios Aguardando Revisão Jurídica e do Proprietário.

---

## 1. Análise do Logotipo Original e Divergências Registradas

### 1.1 Características Visuais Identificadas (`logo_balleinha_original.jpg`)
- **Elemento Tipográfico:** Wordmark arqueado `BALLEINHA` em gradiente dourado metálico (`#FFD84D` → `#F4A91F`), preenchimento espesso com contorno escuro profundo e moldura externa dourada.
- **Símbolo Ilustrado:** Baleia estilizada em magenta vibrante (`#EC1D78` → `#FF4FA3`), ventre dourado-creme (`#F8C96D`), quatro estrelas douradas na testa, repousando sobre respingo líquido magenta translúcido com borda dourada.
- **Integridade:** O arquivo original foi preservado intacto em `assets/originals/brand/logo_balleinha_original.jpg` e sua versão web otimizada (sem alterar letras, proporções ou ilustrações) será servida em `public/media/brand/`.

### 1.2 Registro Formal de Divergências
1. **Grafia `BALEINHA` vs. `BALLEINHA`:** O briefing apontava possível divergência entre o logotipo (`BALEINHA`) e o catálogo (`BALLEINHA`). Na auditoria visual direta do arquivo enviado (`logo_balleinha_original.jpg`), **tanto o logotipo recebido quanto as 6 páginas do catálogo e as 8 artes avulsas utilizam `BALLEINHA` (com dois "L")**.
   - **Decisão:** Adotar `BALLEINHA` de forma 100% consistente na interface textual, sem criar uma terceira grafia e sem alterar o arquivo original da logo, mantendo o item registrado para confirmação final da marca registrada.
2. **Tipografia em microtexto na Página 6 (`Maracujá com Vodka`):** O rótulo na página 6 do PDF exibe leve distorção de impressão no arroba (`@RALLENHA_OURINHOS`), enquanto todas as demais embalagens e a capa confirmam `@BALLEINHA_OURINHOS`. A imagem original não foi retocada por IA; os links da interface utilizam exclusivamente `@balleinha_ourinhos`.
3. **Divergência Técnica em `Espanhola de Vinho`:** A página 3 do PDF indica `9% VOL · 500 ml`, enquanto a arte individual `original_espanhola_de_vinho.jpg` indica `6% vol. · 500 ml`. A interface exibirá a sinalização transparente de teor em conferência até validação comercial.

---

## 2. Conceito Criativo: *Premium Liquid Studio* (Público Adulto +18)

Para elevar a percepção da BALLEINHA sem infantilizar a marca (Regra 10 e Seção 03), o website posiciona as embalagens reais sobre uma arquitetura visual noturna de estúdio:

- **Superfícies:** Obsidiana fosca (`#07070B`), carbono acetinado (`#101018`), vidro fumê translúcido (`rgba(255,255,255,0.04)`) e bordas finas metálicas (`rgba(244,193,93,0.18)`).
- **Iluminação Volumétrica:** Luzes de recorte derivadas das cores reais das garrafas — Magenta Rubi (`#E91E78`), Ouro Líquido (`#F2B84B`), Safira Glacial (`#38BDF8`) e Ametista Noturna (`#9333EA`).
- **Tipografia Editorial Adulta:**
  - **Display / Títulos:** `Syne` (expressiva, arquitetural, presença de campanha contemporânea) ou `Playfair Display` + `Plus Jakarta Sans` — decisão final: **`Syne`** para títulos de impacto cinematográfico + **`Plus Jakarta Sans`** para leitura de alta legibilidade UI/técnica + **`JetBrains Mono`** para dados técnicos (`500 ml`, `9% vol.`, códigos de catálogo). Todas carregadas via `next/font/google` (zero layout shift).
- **Uso do Logotipo:**
  - Aplicado com respiro generoso, em tamanho contido no cabeçalho e no selo institucional do rodapé, sempre preservando proporção e legibilidade.
  - **Proibido:** criar animações infantis ou interações lúdicas com a baleia ilustrada. Toda a camada de movimento concentra-se em **luz, vidro, gelo translúcido, condensação, parallax das garrafas reais e ondas líquidas abstratas**.

---

## 3. Paleta Semântica Derivada das Embalagens Reais

| Token | Hex | Origem Real no Catálogo | Aplicação |
|---|---|---|---|
| `--bg-obsidian` | `#06060A` | Fundo noturno de estúdio | Canvas principal |
| `--bg-surface` | `#0E0E16` | Superfície reflexiva escura | Cartões e seções alternadas |
| `--bg-elevated` | `#161622` | Vidro fumê | Modais, Age Gate, controles |
| `--brand-gold` | `#F4B942` | Tipografia e contornos da logo | Acentos metálicos, bordas, destaques |
| `--brand-magenta` | `#E8257A` | Assinatura cromática BALLEINHA | Acento primário de campanha |
| `--text-primary` | `#F8F7FA` | Contraste WCAG AAA (>15:1) | Títulos e corpo principal |
| `--text-secondary` | `#B8B5C8` | Contraste WCAG AA (>8:1) | Subtítulos, descrições, metadados |
| `--text-muted` | `#838099` | Contraste WCAG AA (>4.7:1) | Microcopy e avisos técnicos |

### Paletas Atmosféricas por Família de Sabor (Ambientação de Estúdio)
- **Frutas Vermelhas & Rosa** (*7 Belo, Morango com Tequila, Morango com Vodka, Espanhola de Vinho*): `#E8257A` / `#FF6B9D` / `#3B0A23`
- **Cítricos & Tropicais Dourados** (*Maracujá com Tequila, Maracujá com Vodka, Tropical, Abacaxi, Piña Colada*): `#F5B731` / `#FFE082` / `#2E1E05`
- **Roxos & Açaí** (*Uva, Açaí com Tequila*): `#9D4EDD` / `#C77DFF` / `#1E0B33`
- **Glacial** (*Blue Ice*): `#38BDF8` / `#BAE6FD` / `#061E33`
- **Cremosos & Especiais** (*Ninho, Coco, Lactobacilos Loucos, Marulinha, Chocotela*): `#E6C28B` / `#C68B59` / `#24170E`

---

## 4. Avaliação de Riscos de Comunicação Visual e Conformidade (CONAR & PI)

| # | Risco Identificado | Severidade | Ação Técnica Adotada no Site | Revisão Externa Necessária |
|---|---|---|---|---|
| R1 | **Mascote baleia estilizada** na logo e rótulos pode ser questionada sob Anexo A/P do CONAR (apelo a menores). | **Alta** | Logo e embalagens reais preservadas sem alteração; **zero novas animações da baleia**; estética do site estritamente adulta, noturna e editorial; Age Gate +18 bloqueante. | Revisão jurídica/CONAR antes de veiculação paga. |
| R2 | **Vídeo original enviado (`WhatsApp_Video...mp4`)** traz a baleia animada pulando no copo + slogan *"Doce Doce como Mel!"*. | **Alta** | Preservado em `assets/originals/videos/`, **não utilizado** como Hero público automático; documentado como pendente de aprovação regulatória. | Aprovação jurídica e do proprietário. |
| R3 | **Nomenclatura de sabores (`7 Belo`, `Ninho`, `Chocotela`, `Lactobacilos Loucos`)** remete a confeitos/laticínios e possíveis marcas registradas de terceiros. | **Alta** | Mantidos estritamente conforme os rótulos reais (Regra 03/04), sem amplificar associações infantis na redação do site. | Assessoria de Propriedade Intelectual (INPI) e CONAR. |
| R4 | **Teor alcoólico divergente em `Espanhola de Vinho`** (`6% vol.` vs `9% VOL`) e rótulo parcialmente ocluso em `Abacaxi`. | **Média** | Sinalização explícita "Em conferência" onde há divergência ou oclusão, evitando informação técnica imprecisa. | Confirmação do fabricante/proprietário. |
| R5 | **Canais comerciais e políticas legais:** apenas WhatsApp `(14) 99689-3302` e Instagram `@balleinha_ourinhos` constam no catálogo. | **Média** | Somente canais verificados foram linkados. Páginas *Sobre*, *Onde Encontrar*, *Privacidade e Termos* estruturadas de forma honesta com blocos preparados para aprovação jurídica/comercial (sem dados fictícios). | Fornecimento de CNPJ, endereço comercial, lista real de PDVs e revisão jurídica LGPD. |
