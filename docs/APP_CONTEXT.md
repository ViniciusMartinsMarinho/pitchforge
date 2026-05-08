# PitchForge — APP_CONTEXT.md

## Visão Geral

**PitchForge** é um MVP de ferramenta de análise inteligente de sites para freelancers, designers e pequenas agências. O objetivo é ajudar profissionais a fecharem mais clientes através de análises automatizadas que geram diagnósticos comerciais, scores heurísticos e mensagens prontas de abordagem.

**Status:** MVP em desenvolvimento (validação pessoal local)  
**Data de início:** 2026-05-07  
**Última atualização:** 2026-05-07 (Discussão sobre benchmarks de pontuação alta)

---

## Stack Tecnológica

| Tecnologia | Versão | Uso |
|---|---|---|
| Next.js | 16.x (App Router) | Framework principal |
| TypeScript | 5.x | Tipagem |
| TailwindCSS | 4.x | Styling |
| OpenAI SDK | latest | Análise com GPT-4o |
| Playwright | latest | Scraping e screenshot |

---

## Estrutura de Pastas

```
pitchforge/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Página principal (landing + resultados)
│   │   ├── layout.tsx            # Layout raiz com metadados SEO
│   │   ├── globals.css           # Design system completo (dark mode premium)
│   │   └── api/
│   │       └── analyze/
│   │           └── route.ts      # POST /api/analyze — orquestra o fluxo
│   ├── components/
│   │   ├── ScoreCard.tsx         # Cards de score com barra de progresso + anel SVG
│   │   ├── CopyButton.tsx        # Botão copiar com feedback visual
│   │   ├── LoadingState.tsx      # Loading animado com 3 steps progressivos
│   │   ├── ResultsView.tsx       # Tela de resultados completa (relatório estratégico)
│   │   └── HeroPreviewModal.tsx  # Modal com iframe para prévia ao vivo da hero codada
│   ├── services/
│   │   ├── scraper.ts            # Playwright — extrai dados e screenshot
│   │   ├── heuristics.ts         # Sistema de scores rígidos 0–10 sem IA
│   │   └── openai.ts             # Integração OpenAI — análise estratégica + geração de HTML
│   ├── types/
│   │   └── analysis.ts           # Todos os tipos TypeScript centrais
│   └── lib/
│       └── utils.ts              # Funções utilitárias
├── next.config.ts                # Config Next.js (serverExternalPackages para Playwright)
├── .env.local                    # OPENAI_API_KEY (não commitar)
└── docs/
    └── APP_CONTEXT.md            # Este arquivo
```

---

## Fluxo da Aplicação

```
Usuário cola URL
      ↓
POST /api/analyze
      ↓
[Etapa 1] scrapeWebsite() — Playwright
  - Abre URL em browser headless (Chromium)
  - Extrai: title, meta description, headings, hasForm, hasWhatsApp, hasCTA
  - Tira screenshot JPEG 1440×900
  - Mede tempo de carregamento
      ↓
[Etapa 2] calculateHeuristicScores() — Escala de Rigor Senior
  - conversion / trust / ux / mobile / performance / modernity (0-10)
  - Scores baixos por padrão (base 2-3). Sites mediocres ficam em 3-5.
      ↓
[Etapa 3] analyzeWithAI() — OpenAI GPT-4o (Estrategista de Negócios)
  - Inferência de nicho, público e posicionamento (Business Intelligence)
  - Diagnóstico estratégico multidimensional (Conversão / Percepção / Branding)
  - Geração de hero_code: HTML+CSS completo e autocontido com animações
      ↓
AnalysisResult retornado para o frontend
      ↓
ResultsView exibe relatório estratégico completo
      ↓
Botão "Abrir Prévia Interativa" → HeroPreviewModal
  - Renderiza hero_code em iframe sandboxed
  - Animações CSS funcionando ao vivo
  - UI com browser-bar falsa para apresentação ao cliente
```

---

## Configuração e Setup

### Pré-requisitos

- Node.js 18+
- Chave da API OpenAI

### Instalação

```bash
cd pitchforge
npm install
npx playwright install chromium
```

### Variáveis de Ambiente

Crie `.env.local` na raiz do projeto:

```env
OPENAI_API_KEY=sk-your-key-here
```

### Rodar localmente

```bash
npm run dev
# Acesse http://localhost:3000
```

---

## Design System

O visual segue a estética **dark mode premium SaaS**:

- **Background:** `#080c14` (quase preto azulado)
- **Cards:** `#111827` com bordas `rgba(255,255,255,0.08)`
- **Accent:** `#6366f1` (índigo) com gradiente para `#8b5cf6` (violeta)
- **Texto principal:** `#f1f5f9`
- **Texto secundário:** `#94a3b8`
- **Verde (ok):** `#10b981`
- **Vermelho (erro):** `#ef4444`
- **WhatsApp:** `#25d366`

Elementos decorativos: bg-glows animados (float), score ring SVG, barras de progresso animadas.

---

## Tipos Principais

### `ScrapedData`
Dados brutos extraídos pelo Playwright: URL, título, headings, flags booleanas (hasForm, hasWhatsApp, etc.), screenshot em base64, loadTimeMs.

### `HeuristicScores`
6 scores de 0–10: `conversion`, `trust`, `ux`, `mobile`, `performance`, `modernity` + `overall` (média).

### `AIAnalysis`
Retorno completo da OpenAI:
- `business_intelligence`: Nicho, posicionamento, público e objetivo detectados.
- `strategic_diagnosis`: Diagnóstico de 2-3 parágrafos sobre posicionamento atual vs ideal.
- `conversion_problems[]`: Falhas objetivas de conversão.
- `perception_problems[]`: Problemas de credibilidade e percepção de valor.
- `branding_problems[]`: Inconsistências de marca e identidade visual.
- `business_opportunities[]`: Serviços que o freelancer pode vender.
- `recommended_strategy`: Estratégia mestre para o redesign.
- `redesign_rationale`: Justificativa psicológica e de negócio para as mudanças.
- `hero_redesign`: Estrutura, copy, CTA, trust elements, direção visual e prompt de imagem.
- **`hero_code`**: HTML+CSS completo e autocontido da hero section para prévia ao vivo.
- `sales_summary`, `pitch`, `whatsapp_message`: Arsenal de vendas para o freelancer.

### `AnalysisResult`
Objeto completo retornado pela API: combina `ScrapedData` + `HeuristicScores` + `AIAnalysis`.

---

## Decisões Arquiteturais

1. **Playwright no servidor:** Roda apenas na API Route do Next.js (Node.js runtime). Configurado via `serverExternalPackages` no `next.config.ts`.

2. **Screenshot com visão:** Se o screenshot está disponível, usa `gpt-4o` com `image_url` de baixa qualidade. Se não, usa `gpt-4o-mini` apenas com texto.

3. **Heurística local first:** Os scores são calculados localmente, sem custo de API. A IA interpreta os dados, não os calcula.

4. **Sem banco de dados:** MVP puro — sem persistência. Análises vivem apenas na sessão do cliente.

5. **`response_format: json_object`:** Garante que a OpenAI sempre retorne JSON válido, sem markdown wrapper.

---

## Melhorias Futuras (Roadmap)

- [ ] Histórico de análises (localStorage ou banco)
- [ ] Autenticação (Clerk)
- [ ] Export PDF
### Update 20 & 21: Visual Experience System e Modular Hero Builder
*O PitchForge deixou de ser um mero montador de "blocos" para virar um AI Art Director com interface de ajustes avançada estilo "Framer".*

- **Extinção dos 8 Templates Antigos:** A complexidade desnecessária de hardcoding 8 templates fixos de hero foi substituída por um modelo procedural de **2 Arquétipos de Layout**: `Split` (Ideal para SaaS/App) e `Center` (Ideal para Agências/Produtos de Luxo). Toda a "vibração" (minimalista, dark, colorida) agora é injetada proceduralmente via `live_overrides`.
- **LiveEditorModal Expandido:** O editor visual tornou-se um mega-builder com controle fino da UI gerada. As configurações agora residem em Acordeões:
  - **Estrutura & Layout**: Alternância livre entre `split` e `center` e ativação/desativação de Componentes (Stats, Floating Cards, Botão WhatsApp).
  - **Direção Visual**: Controles super refinados de Design. É possível ajustar shapes de botão (Pill, Rounded, Sharp), estilos de botão (Brutal, Glass, Outline, Gradient), Escala da Fonte (Massive Display ou Editorial Serif) e comportamentos da Navbar.
  - **Image Behavior System**: A imagem de produto/stock foto não é mais só jogada ao lado. Pode receber direção cinematográfica (`cinematic`, `duotone` blend) e ter moldura com/sem sombras ou blend mode.
- **Components dinâmicos:** Funções como `buildNav`, `buildCtaBlock` leem nativamente as opções ativas nos `live_overrides` sem exigir refatoração pesada.

---
- [ ] Dashboard com análises salvas
- [ ] Modo agência (múltiplos clientes)
- [ ] Templates de pitch por nicho (restaurante, clínica, escritório de advocacia)

---

### 2026-05-07 (Update 31 — Refinamento: Social Proof Global)
- **Refinamento**: Substituição do array de logos (anteriormente de ferramentas de desenvolvimento como React, Tailwind, Vercel) por marcas corporativas globalmente reconhecidas (Google, Microsoft, Amazon, Netflix, Spotify, Airbnb, Uber, Tesla) no componente de Social Proof.
- **Impacto**: Gera um apelo visual muito mais impactante e alinhado com clientes B2B/B2C genéricos, utilizando links oficiais e estáveis da Wikipedia (`upload.wikimedia.org`).

### 2026-05-07 (Update 30 — Bug Fix: Independência de Cores)
- **Bug Fix**: A alteração da "Cor do Botão" na UI estava sobrescrevendo a "Cor Primária" global no renderizador final, afetando a cor do destaque do título principal e das *eyebrows*.
- **Correção**: 
  - Removida a dependência na variável `p` dentro de `renderPremiumHero` para que ela acesse estritamente `v.color_primary`. 
  - O bloco de CTA (`buildCtaBlock`) continua lendo independentemente `o.button_color || v.color_primary`, isolando completamente as responsabilidades visuais de cada controle no *Live Editor*.

### 2026-05-07 (Update 29 — Novo Recurso: Botão WhatsApp)
- **Feature**: Adicionado o toggle "Botão Flutuante (WhatsApp)" no *Live Editor* (aba Estilo > Componentes Extras).
- **Implementação**:
  - Renderiza um FAB (Floating Action Button) fixo no canto inferior direito.
  - Implementado em HTML/CSS puro (sem Javascript) com botão `<a href="https://wa.me/">` e efeitos avançados de sombra e transição nativos (`transform` on hover).
  - Integrado ao sistema de state e exports perfeitamente, mantendo o arquivo final limpo e sem dependências externas.

### 2026-05-07 (Update 28 — Integração: Busca Infinita Unsplash)
- **Feature**: Adicionado um motor de busca na Biblioteca de Fotos do *Live Editor* integrado diretamente à API global do Unsplash.
- **Implementação**:
  - Campo de busca responsivo adicionado ao cabeçalho do `PhotoPickerModal`.
  - Fetch de alta performance que traz até 30 resultados otimizados para *landscape* por pesquisa.
  - Segurança: Requer a configuração de uma chave `NEXT_PUBLIC_UNSPLASH_ACCESS_KEY` no arquivo `.env.local` (configurada com sucesso pelo usuário).
  - O sistema mantém a galeria *premium* estática curada como fallback rápido.

### 2026-05-07 (Update 27 — Novo Recurso: Social Proof Logos)
- **Feature**: Adicionada a opção de ativar um componente de "Marcas / Social Proof" diretamente no Live Editor (aba Estilo > Componentes Extras).
- **Implementação**: 
  - Como o código exportado pelo PitchForge é HTML/CSS puro, o carrossel de logos foi construído utilizando apenas CSS (`@keyframes scroll-logos` e `mask-image`), sem necessidade de bibliotecas React (como Embla ou Shadcn) no código gerado para o cliente.
  - Isso garante que o usuário pode exportar o arquivo único e o efeito de *infinite scroll* de marcas continuará funcionando de forma extremamente leve e performática.

### 2026-05-07 (Update 26 — Fix: Destaque de Título)
- **Bug Fix**: O recurso de "Destaque do Título" (Cor, Gradiente, Outline) no Live Editor falhava se a palavra-chave retornada pela IA tivesse diferenças de maiúsculas/minúsculas ou viesse vazia.
- **Correção**: 
  - A função `applyHighlight` (`premium-hero-library/components.ts`) agora usa busca *case-insensitive* preservando a formatação original do texto.
  - Implementado *fallback inteligente*: caso a palavra não seja definida ou não exista na string, o sistema automaticamente destaca as últimas palavras (1 ou 2, dependendo do tamanho da frase) para garantir que o efeito visual sempre funcione.

### 2026-05-07 (Update 25 — Melhoria UX: Modal de Biblioteca de Fotos)
- **Melhoria**: Substituição da grade compacta de seleção de imagens no painel lateral do `LiveEditorModal` por um modal overlay completo (fullscreen).
- **Detalhes**:
  - Criado o componente interno `PhotoPickerModal`.
  - Grade de fotos ampliada, com abas de categoria bem visíveis.
  - Efeitos de hover adicionados (zoom na imagem e label sobreposta).
  - Preview claro da imagem atual selecionada no painel lateral.
  - **Expansão da Biblioteca**: Adicionadas mais opções de imagens de alta qualidade em todas as categorias (agora totalizando 30 opções premium).

### 2026-05-07 (Update 24 — Fix: Conteúdo Personalizado no Live Editor)
- **Bug Fix**: O Live Editor exibia conteúdo genérico ("Transforme Seu Negócio") em vez do conteúdo real do site analisado.
- **Causa Raiz**: `ResultsView.tsx` passava `ai.brand_values` diretamente, mas em alguns casos esse objeto vinha sem `headline`/`subheadline` preenchidos, ativando os fallbacks genéricos do `sanitize()`.
- **Correção**: Mescla defensiva no `ResultsView.tsx`: prioriza `brand_values` da IA, usa `hero_redesign` como fallback, e como último recurso usa dados do scraper (`scraped.title`, `scraped.navTexts`).
- **Também corrigido**: `nav_links`, `eyebrow`, `cta_secondary` e `business_name` agora sempre recebem valores reais do site.

### 2026-05-07 (Update 23 — Reescrita Completa: Background Hero v2)
- **Arquitetura**: Sistema inteiro reescrito do zero. 1 template (Background Hero) em vez de 3 layouts + 8 presets.
- **Editor**: Reduzido de 4 abas / ~30 variáveis para 3 abas (Estilo, Imagem, Botão) / ~12 variáveis.
- **Controles que funcionam**: Cada controle do editor tem efeito visual claro e imediato no preview.
- **Removidos**: Social Proof, Client Logos, Floating Cards, Scroll Indicator, DNA Registry, Atmosphere System complexo.
- **Mantidos**: Nav (glass), CTA Block, Grain texture, Background image com overlay.
- **Tipos**: `live_overrides` simplificado de ~30 campos para ~12 campos.

### 2026-05-07 (Update 22 — Estabilização e Correção de Bugs)
- **Bug Fix**: `buildSocialProof`, `buildClientLogos`, `buildScrollIndicator` não estavam sendo importados em `premium-hero-library/index.ts` → corrigido.
- **Bug Fix**: `isFullWidth` era referenciado antes de ser declarado em `buildNav` → variável re-declarada antes do uso.
- **Bug Fix**: `scrollIndicator` era construído mas nunca inserido no HTML final → adicionado ao output de `renderPremiumHero`.
- **Bug Fix**: `.ux-grid-list` estava ausente do CSS do editor → classe adicionada de volta.
- **Bug Fix**: Seletor CSS `.active .ux-toggle-ui` não propagava corretamente para toggles dentro de `.ux-card-system` → seletor reescrito com especificidade correta.
- **Bug Fix**: `nav_align` aceitava apenas `'center' | 'right'` no tipo TypeScript mas `buildNav` usava `'left'` → tipo expandido para `'left' | 'center' | 'right'`.
- **Melhoria**: Controles de alinhamento dos links de navegação (Esquerda/Centro/Direita) adicionados ao painel de Layout do editor.

### 2026-05-07 (Update 21 — Visual Experience System: Live Editor UX Redesign)
- **Update 21**: Finalização da Suíte "Art Director". Simplificação radical da UX do editor para 4 categorias principais (Cor, Layout, Componentes, Imagens). Implementação do sistema de DNA expandido (intensidades, efeitos de imagem) e harmonização de containers (1400px). Sincronização total entre o editor visual e o motor de renderização premium.

### 2026-05-07 (Update 20 — Visual Experience: Template DNA System)
- 🧬 **DNA System Arquitetural**: Refatoração do modelo de renderização de componentes para usar design tokens granulares via variáveis CSS (`--dna-*`). O sistema deixa de tratar os templates como componentes visuais empilhados e passa a tratá-los como "Experiências Visuais", onde cada variação possui regras nativas independentes.
- 🧮 **DNA Registry (`dna-system.ts`)**: Implementado o motor `TemplateDNA` que orquestra comportamentos únicos para cada template:
  - `spacingSystem`: Regula ritmos verticais (`heroPadding`), espaçamento da navegação e alinhamento do grid (`gapBase`).
  - `typographySystem`: Controla o Tracking e Line-Height de forma fina para cada arquétipo, sem depender de tipografia hardcoded, respeitando o "Rhythm Profile" de cada design.
  - `lightingSystem`: Define peso, cor e espalhamento das sombras (`shadowBase`) para que um template SaaS flutue (shadows amplas), mas um Editorial seja sólido e "flat" (shadow base zero).
  - `componentStyle`: O `border-radius`, bordas e efeitos de `backdrop-filter` dos "Floating Cards", "Stats" e botões não são mais unificados. Cada DNA propaga os "tokens de componentes" para que todos os botões no *Editorial* sejam finos (`border-radius: 0`), mas no *Startup* sejam pílulas hiper arredondadas (`100px`).

### 2026-05-07 (Update 19 — AI Art Director: Typographic & Image Direction Engine)
- 📸 **Image Direction System**: As imagens deixam de ser "fotos jogadas no layout" para integrar a atmosfera global através de CSS procedural inteligente injetado via classe dinâmicas. Foram adicionados filtros profissionais:
  - `Cinematic Fade`: Vignettes inferiors simulados e overlays em degrade (`mix-blend-mode: multiply`) para fundir a foto c/ fundo.
  - `Duotone Brand`: Filtro `sepia` com matização via `hue-rotate` para transformar qualquer foto na paleta oficial da marca.
  - `Soft Bottom Mask`: `mask-image: linear-gradient` permitindo fusão ultra leve em designs minimalistas.
- 🖋️ **Typographic Composition Engine**: Controladores de escala e estilo editorial para Headlines, fugindo do visual robótico:
  - `Balanceada`: A tipografia adaptativa base (`--hf`).
  - `Massive Display`: Fontes colossais (`clamp 4rem a 7.5rem`), tracking altamente negativo (`-0.05em`), layout massivo tipo B2B Enterprise.
  - `Luxury Serif`: Conversão de Headlines para famílias cursivas editoriais (ex: `Playfair Display, Georgia`) num estilo itálico requintado.
- 🎛️ **Editor 2.0 (Live Controls)**: A aba `PERSONALIZAÇÃO VISUAL` do `LiveEditorModal` agora exibe novos menus de guias interativas para selecionar a escala Tipográfica e os Filtros Fotográficos em tempo real (via hooks `v.live_overrides.image_direction` e `typography_scale`).

### 2026-05-07 (Update 18 — Refinamento de Componentes & Usabilidade do Painel)
- 🗂️ **Live Editor Accordions**: O `LiveEditorModal.tsx` foi refatorado para utilizar abas expansíveis (Accordions). O painel de controle esquerdo agora agrupa inteligentemente "Template", "Personalização Visual", "Branding & Cores" e "Direção Fotográfica", evitando scroll infinito.
- 🧠 **Smart Navbar CTAs**: O Navbar modular não usa mais botões de "Sign In" genéricos. Uma heurística em `components.ts` avalia a indústria para definir CTAs primários de conversão local ("Falar Conosco") vs Software ("Começar Agora").
- 🛡️ **Fallbacks de UI & Engine**: Um núcleo blindado de CSS foi imbutido no `index.ts` da *Premium Hero Library* para garantir que todos os botões e imagens herdem classes inquebráveis mesmo quando personalizações do *Live Editor* forem desativadas (`.premium-cta`, imagens `100%`).
- 🖼️ **Layouts Fallbacks de Nicho Exclusivos**: As engines de layout de "product-showcase", "startup-energy" e "luxury-corporate" receberam comportamentos CSS responsivos absolutos para centralizar gigantes (Apple-like) ou aplicar bordas com aspecto cinemático (4/5), evitando imagens deformadas.

### 2026-05-07 (Update 17 — V4 Design Engine & 21st.dev Inspiration)
- 🚀 **Arquitetura Modular**: Substituímos os 5 arquivos antigos (`hs01.ts` a `hs05.ts`) por um ecossistema modular real dentro de `src/lib/design-engine/`:
  - `motion-design-engine/`: Lida com motion, hover effects e revelação (inspirado em 21st.dev).
  - `atmosphere-background-system/`: Motor de texturas, auroras glow, mesh gradients e cinematic vignettes.
  - `premium-hero-library/`: Motor renderizador dinâmico de blocos UI (`components.ts` com Nav, Stats, Floating Cards).
- 🎨 **8 Novos Hero Systems (Variações Visuais)**:
  1. `saas-floating` (Mockups flutuantes em 3D, glowing panels)
  2. `editorial-minimal` (Tipografia massiva e gigante à esquerda)
  3. `interactive-tech` (Tech/neon, glowing meshes)
  4. `dark-cinematic` (Dramático, vignette overlay denso)
  5. `product-showcase` (Produto enorme hero no centro)
  6. `luxury-corporate` (Espaçamento aéreo institucional, elegante)
  7. `startup-energy` (Vibrante, assimétrico com badges arredondados)
  8. `layered-glass` (Glassmorphism massivo no centro por cima de background borrado fluidamente)
- 🧠 **OpenAI Prompt**: O prompt do arquiteto da IA foi atualizado para selecionar ativamente entre as 8 novas variações baseado num escopo psicológico muito mais profundo de percepção da marca original.

### 2026-05-07 (Update 16 — Migração Final: Minimal & Authority)
- 🎨 **`hs03-minimal`**: Reescreveu o template para o "Premium Component System". Inspirado em Vercel/Stripe, com tipografia ultra limpa, tracking negativo intenso na headline, mesh gradients extremamente sutis, e mockups/cards flutuantes num cenário hiper-minimalista (Glassmorphism avançado).
- 🎨 **`hs04-authority`**: Reescreveu o template inspirando-se no padrão "Dark Enterprise" de interfaces como Linear e Palantir. Apresenta design denso de alto contraste, "glass panels" estritos e quadros translúcidos para exibição das estatísticas da empresa, botões com glow radial e tratamento denso fotográfico via efeitos Ken Burns e overlays.
- 🚀 **Status da Missão**: Todos os 5 *Hero Systems* (hs01 a hs05) agora rodam no "Premium Component System" com UI/UX nível bilionário, e profundidade 3D (glassmorphism e *layered shadows*).

### 2026-05-07 (Update 15 — Aumento de Tamanho do Logo)
- 🖼️ **`utils.ts`**: Atualizada a função `logoHtml` para gerar o logo (tanto a imagem renderizada quanto o texto de fallback) significativamente maior:
  - **Imagem**: O `height` subiu de `28px` para `42px` (com `max-width` restritivo de `240px`).
  - **Texto (Fallback)**: O `font-size` foi de `1.05rem` para `1.5rem` com `font-weight: 900` para transmitir mais personalidade.

### 2026-05-07 (Update 14 — Expansão de Fotos e Cores no Live Editor)
- 🖼️ **Fotos**: de 16 → **48 fotos** organizadas em 6 categorias com abas de filtro: Corporativo, Cinemático, Minimal, Premium, Urbano, Abstrato
- 🎨 **Cores**: de 15 → **36 cores** organizadas em 6 grupos com rótulo: Roxo & Índigo, Azul, Verde, Quente, Rosa & Pink, Escuro
- 🔖 **Abas de filtro** de foto com estado `photoCat` para filtrar a galeria por categoria
- 📦 `loading="lazy"` adicionado às imagens da galeria para performance

### 2026-05-07 (Update 13 — Correções de Templates)
- 🐛 **`hs04-authority`**: opacidade da imagem de fundo aumentada de `0.12` → `0.28` (era virtualmente invisível)
- 🐛 **`hs02-dashboard` (split)**: float cards com `position:absolute` não apareciam pois o container pai não tinha `position:relative`. Adicionado `position:relative` + `padding-bottom:60px` ao container
- 🐛 **`hs02-dashboard` (center)**: gradiente do fade inferior da imagem estava referenciando `position:absolute` mas estava dentro de um container sem contexto relativo — corrigido

### 2026-05-07 (Update 12 — Live Editor Modal)
- ⚡ **`LiveEditorModal.tsx`** — Editor ao vivo com 3 painéis de controle:
  - **Template**: 5 hero systems clicáveis com nome + descrição
  - **Cor de Destaque**: color picker nativo + 15 presets + exibição do HEX
  - **Imagem de Fundo**: galeria de 16 fotos curatoradas por mood + campo de URL personalizada
- 🔄 Regeneração instantânea via `generateHeroCode()` no cliente com debounce de 200ms
- 🎨 `ResultsView.tsx`: botão "Editar ao Vivo" (roxo) adicionado ao lado da "Prévia Interativa"
- 📐 `analysis.ts`: campo `photo_url?` adicionado ao `AIAnalysis` para inicializar o editor com a foto usada
- 🎨 `globals.css`: ~500 linhas de estilos do Live Editor (overlay, painel, grid de fotos, color picker, template cards, browser bar)

### 2026-05-07 (Update 11 — Art Direction Engine v4 e Sistema de Imagens)
- 🎨 **`nicheImages.ts` — Art Direction Engine v4** (reescrita completa):
  - **Pool de 70+ fotos editoriais/cinematográficas** organizadas em 8 moods distintos:
    `luxury_corporate`, `dark_cinematic`, `editorial_minimal`, `futuristic_tech`, `warm_premium`, `urban_authority`, `soft_wellness`, `deep_luxury`
  - **Randomização controlada por timestamp**: o mesmo nicho agora gera fotos diferentes a cada análise, eliminando a repetição do sistema anterior (que era 100% determinístico por hash do nicho).
  - **Filosofia anti-literal**: fotos escolhidas por atmosfera e valores visuais, nunca por literalidade ao nicho (advocacia ≠ martelo; clínica ≠ médico sorrindo; fintech ≠ app bancário).
  - Cada nicho agora tem **3 moods possíveis** para variar com posicionamento.
- 🧠 **`openai.ts` — ART_DIRECTION_GUIDE**:
  - Novo guia explícito adicionado ao system prompt com exemplos diretos de como mapear posicionamento → mood visual.
  - A IA agora escolhe o campo `visual_mood` com um dos 8 moods do pool, que é usado como prioridade máxima na seleção da foto.
  - Regra de variação obrigatória: o mesmo nicho DEVE receber moods diferentes baseado no posicionamento real detectado.
- 📐 **`analysis.ts`**: Campo `visual_mood` adicionado ao `ArtDirection` com tipagem completa dos 8 moods.
- 🔗 **`route.ts`**: `getAtmosphericPhoto` agora recebe `art_direction` completo para usar `visual_mood` como prioridade.
- 🔄 **Prioridade de seleção**:
  1. `visual_mood` explícito da IA → seleção direta no pool certo
  2. `visual_weight` da IA (dark/light) → filtra moods por temperatura
  3. Fallback: randomização por timestamp no pool do nicho

### 2026-05-07 (Update 10 — Engines Compositivos e Variação Artística)
- ⚙️ **Refatoração dos Hero Systems**: Os 5 templates foram convertidos em **Engines Adaptativos**.
  - Eles não têm mais uma estrutura HTML fixa. Agora eles mudam o grid inteiro baseado na decisão da IA (ex: layout `center` focado em tipografia versus `split` com imagem flutuante lateral).
  - Implementado sistema de densidade dinâmica (`airy` vs `compact`).
  - Renderização dinâmica de UI baseada em diretrizes artísticas (ex: Cards normais vs Glassmorphism Cards).
- 🧠 **Art Direction na IA**:
  - `analysis.ts` expandido para incluir opções de variação compositiva em `ArtDirection` (`composition_align`, `visual_density`, `ui_components_style`).
  - O prompt em `openai.ts` foi atualizado para FORÇAR a IA a selecionar essas variações intencionalmente para evitar designs repetitivos (ex: SaaS técnico = split + glassmorphism; premium legal = asymmetrical).
- 🎯 **Contraste de CTA Absoluto**:
  - Implementada regra estrita nativa nos Hero Systems para contraste máximo. Se o fundo é dark e a marca é dark, o CTA passa a ser branco absoluto com texto escuro, quebrando o padrão para gerar máxima tensão visual.

### 2026-05-07 (Update 9 — Análise Real de Branding — Zero Genérico)
- 🔬 **Scraper v2** (`scraper.ts`): captura contexto profundo real:
  - `heroText`: texto real do fold principal (1200 chars)
  - `ctaTexts`: textos reais dos botões de CTA da página
  - `navTexts`: estrutura de navegação real
  - `listItems`: serviços/produtos listados
  - `testimonials`: depoimentos e provas sociais
  - `uniqueColors`: paleta de cores CSS dos elementos-chave
  - `detectedFonts`: fontes via getComputedStyle
  - `topKeywords`: palavras mais frequentes no texto
- 🧠 **OpenAI Service v3** (`openai.ts`): prompt com análise obrigatória dos dados reais:
  - Seções separadas: identidade, texto do hero, CTAs reais, prova social, identidade visual
  - Regras explícitas anti-genérico com exemplos BOM/RUIM
  - Análise de posicionamento real antes de escolher hero_system
  - Copy DEVE mencionar serviços reais capturados (não genérico)
  - Paleta baseada em cores detectadas (refinamento, não substituição)
  - `detail: 'high'` na vision (screenshot mais preciso para cores)
  - `temperature: 0.55` (mais determinístico para dados factuais)
- 📋 **Types v2** (`ScrapedData`): 8 novos campos de contexto profundo
- 📐 Regra: dois negócios diferentes NUNCA devem ter hero_system, headline ou copy iguais


### 2026-05-07 (Update 8 — Hero Systems v2 — Hierarquia Visual Premium)
- 🎨 **HS01 Editorial v2**: mask-image radial orgânico, glow periférico, CTA invertido (contraste máximo), linha de marca vertical, pirâmide visual em 5 layers
- 🎨 **HS02 Dashboard v2**: badge pulsante CSS, dot grid com mask ellipse, floating cards glassmorphism com barra de acento colorido, mockup com glow radial + border brilhante
- 🎨 **HS03 Minimal v2**: headline até 7rem (bloco 1), foto como faixa full-width cinematográfica (bloco 2), sub+CTA lado a lado editorial (bloco 3), stats base
- 🎨 **HS04 Authority v2**: foto 100% background a 10% opacity, eyebrow com separadores bidirecionais, linha de marca 2px, stats centralizados, badges monospaced
- 🎨 **HS05 Cinematic v2**: 4-layer overlays (horizontal + vertical + vignette + glow marca), nav glassmorphism real, conteúdo ancrado terço inferior esquerdo, trust bar glass
- 📐 **Regra CTA**: primário NUNCA usa a mesma cor do fundo — sempre contraste dominante
- 📐 **Regra foto**: integrada na composição (mask, opacity, blend-mode, background) — nunca retangular isolada
- 📐 **Regra espaço**: 72-128px seção topo, 40-52px antes de CTA, 24-36px entre sub e headline

### 2026-05-07 (Update 7 — Hero Systems v3 — Reescrita Total)
- 🔥 **Templates antigos deletados** (t01-t10) — substituídos por 5 Hero Systems
- ✅ **5 Hero Systems premium** em `src/lib/templates/hs01-hs05`:
  - `hs01-editorial`: headline massiva + imagem via `mask-image` + grain texture
  - `hs02-dashboard`: dark premium + mockup centralizado + dot grid + floating cards
  - `hs03-minimal`: whitespace extremo + headline 6rem+ + imagem como faixa cinematográfica
  - `hs04-authority`: dark institucional + foto atmosférica a 10% opacity + coluna estreita
  - `hs05-cinematic`: full-bleed photo + multi-layer overlays (vignette + noise)
- ✅ **Design System v3** (`utils.ts`): grain texture SVG, `BASE_CSS`, `CX`, `fontUrl`, `logoHtml`
- ✅ **Imagens atmosféricas** (`nicheImages.ts`): 5 moods visuais (corporate/tech/clean/luxury/urban) em vez de fotos literais
- ✅ **Composition Engine v3** (`heroTemplate.ts`): sanitiza marca → seleciona Hero System → renderiza
- ✅ **Prompt IA v3** (`openai.ts`): gera `hero_system` em vez de `template_id`, paleta simplificada
- ✅ **Types v3** (`analysis.ts`): `HeroSystemId` substitui `TemplateId`, `BrandValues` simplificado
- 📐 Filosofia: IA NÃO cria layout — ela ADAPTA sistemas visuais pré-desenhados
- 📐 Imagens: transmitem VALORES (confiança, inovação) via ATMOSFERA, nunca literais

### 2026-05-07 (Update 6 — Layout Fix & Iframe Robustness)
- ✅ **Iframe com altura explícita** (660px) em vez de `height:100%` — elimina colapso de layouts
- ✅ **Modal expandido** para `96vh` com `height` definida
- ✅ **t04-corporate-authority reescrito v3**: seções empilhadas, stats bar única (sem duplicação), foto com overlay mínimo, sem grids complexos
- ✅ **t02-hotmart-conversion**: grid → flexbox, coluna foto `flex:0 0 45%` 
- ✅ **t05-local-conversion**: wrapper flex-column com foto de fundo absoluta
- ✅ **t06-editorial-luxury**: removido `position:sticky`, grid simples `1fr 360px`
- ✅ **t08-modern-healthcare**: flex puro com `min-height:560px`
- ✅ **t09-startup-tech**: removido `min-height:100vh`, substituído por padding
- 📐 Regra de design: **seções empilhadas verticalmente** > splits com alturas dinâmicas

### 2026-05-07 (Update 5 — Premium Template System v2)
- ✅ **10 templates premium** implementados em `src/lib/templates/`:
  - `t01-stripe-minimal`: tipografia forte, espaço negativo intencional, visual institucional
  - `t02-hotmart-conversion`: split 55/45, barra de urgência, checklist, card de resultado flutuante
  - `t03-fintech-modern`: dark premium, grid decorativo, glassmorphism, card de produto
  - `t04-corporate-authority`: split vertical 42/58, overlay de cor da marca, tipografia serif
  - `t05-local-conversion`: WhatsApp CTA principal, overlay diagonal, botão flutuante verde
  - `t06-editorial-luxury`: sidebar editorial sticky, tipografia massiva, visual de revista
  - `t07-saas-dashboard`: browser frame, cards flutuantes com animação, grid de pontos
  - `t08-modern-healthcare`: split clean, card de agendamento flutuante, credenciais
  - `t09-startup-tech`: grid futurista, snippet de código decorativo, gradiente duplo
  - `t10-product-showcase`: fullscreen ken burns 8s, grain texture, storytelling visual
- ✅ `src/lib/templates/utils.ts`: helpers compartilhados (rgb, fonts, animCSS, navHtml, statsHtml, badgesHtml)
- ✅ **Tipos expandidos**: `TemplateId` (10 templates), `NicheKey` (16 nichos), `ArtDirection`, `BrandValues` (com features, color_accent, color_bg_2)
- ✅ **Prompt OpenAI reescrito**: guia dos 10 templates, art direction, features específicas, direção artística
- ✅ **nicheImages.ts expandido**: 16 nichos, 4 fotos por nicho em 1600px, mapeamento de template por nicho
- ✅ `heroTemplate.ts` refatorado: motor de seleção com `sanitizeBrandValues()` e aliases de retrocompatibilidade

### 2026-05-07 (Update 4 — Templates Premium com Fotografia Real)
- ✅ 3 templates reais pré-desenhados: Split Editorial, Photo Hero, Modern Clean.
- ✅ `nicheImages.ts`: biblioteca de 40+ fotos curadas do Unsplash (12 nichos).
- ✅ IA retorna `niche_key` e `template_id` — seleção de foto e layout automática.

### 2026-05-07 (Update 2 — Análise Estratégica)
- ✅ Persona "Estrategista de Negócios" na OpenAI (substitui "The Critic").
- ✅ Business Intelligence: detecção de nicho, posicionamento e público.
- ✅ Diagnóstico multidimensional: Conversão / Percepção / Branding.

### 2026-05-07 (Inicial)
- ✅ Setup inicial com Next.js 16 + TypeScript + TailwindCSS
- ✅ Scraping com Playwright (screenshot + dados)
- ✅ Heurística local (6 scores sem IA)
- ✅ Integração GPT-4o com visão
- ✅ UI dark mode premium completa
