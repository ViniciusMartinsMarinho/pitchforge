import OpenAI from 'openai';
import type { ScrapedData, HeuristicScores, AIAnalysis } from '@/types/analysis';
import { extractDomain } from '@/lib/utils';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ── Guias de referência ──────────────────────────────────────────────────────

const FONT_GUIDE = `
GUIA TIPOGRÁFICO — escolha baseado no nicho E no nível de sofisticação detectado:
• SaaS / Tech / Fintech moderno:  heading="Inter" ou "Space Grotesk", body="Inter"
• Advocacia / Jurídico clássico:  heading="Playfair Display", body="Inter"
• Advocacia / Jurídico moderno:   heading="Inter", body="Inter"
• Saúde / Clínica premium:        heading="Inter", body="Inter"
• Contabilidade / Finanças:       heading="Inter", body="Inter"
• Restaurante / Gastronomia:      heading="Playfair Display", body="Lato"
• Academia / Fitness:             heading="Barlow", body="Inter"
• Estética / Beleza premium:      heading="Cormorant Garamond", body="Inter"
• Imobiliária premium:            heading="Raleway", body="Inter"
• Arquitetura / Design:           heading="Cormorant Garamond", body="Inter"
• Educação / Cursos:              heading="Nunito", body="Inter"
• Startup / IA / Automação:       heading="Space Grotesk", body="Inter"
• Consultoria estratégica:        heading="Playfair Display", body="Inter"
• Padrão seguro:                  heading="Inter", body="Inter"`;

const HERO_SYSTEM_GUIDE = `
GUIA DE HERO SYSTEMS (21st.dev Premium Standards) — escolha baseado no nicho, posicionamento E nível de sofisticação:

• "saas-floating"       → Mockups flutuantes em 3D, glowing panels, depth. (SaaS, tech, startups)
• "editorial-minimal"   → Tipografia massiva à esquerda, espaço branco extremo, bordas fluidas. (Agências de design, marcas de luxo)
• "interactive-tech"    → Atmosfera tech/neon, glowing meshes, dark mode. (Dev tools, IA, cyber)
• "dark-cinematic"      → Dark institucional, foto atmosférica de fundo com overlay denso. (Advocacia premium, consultoria)
• "product-showcase"    → Foco gigante no produto (imagem enorme no centro) invadindo a dobra. (Hardwares, apps premium)
• "luxury-corporate"    → Espaçamento muito amplo (airy), tipografia refinada, split screen suave. (Imóveis de luxo, finanças)
• "startup-energy"      → Composições assimétricas com gradientes vibrantes e pill badges. (Startups ágeis, fintechs jovens)
• "layered-glass"       → Glassmorphism denso (backdrop-blur) contendo os textos por cima de texturas fluidas. (Web3, produtos high-end)

REGRA ABSOLUTA: Analise o posicionamento real da empresa (pelo conteúdo scraped) antes de escolher.`;

const ART_DIRECTION_GUIDE = `
GUIA DE DIREÇÃO ARTÍSTICA DE IMAGEM — REGRA FUNDAMENTAL:

A imagem NÃO é um fundo. É ATMOSFERA, BRANDING e NARRATIVA VISUAL.

NUNCA escolha foto literal ao nicho:
  ✗ advocacia → "lawyer office"
  ✗ clínica → "doctor smiling"
  ✗ fintech → "banking app"
  ✗ restaurante → "food plate"

SEMPRE escolha atmosfera premium:
  ✓ advocacia → "luxury_corporate" (arquitetura de vidro, interiores executivos)
  ✓ advocacia premium → "dark_cinematic" (dramático, sombra, autoridade)
  ✓ clínica → "soft_wellness" (luz suave, texturas orgânicas, neutros)
  ✓ clínica premium → "editorial_minimal" (branco limpo, luz natural)
  ✓ fintech → "futuristic_tech" (abstrato escuro, neon, gradiente vibrante)
  ✓ restaurante fino → "deep_luxury" (mármore, materiais ricos, luz quente)
  ✓ imobiliária → "urban_authority" (skylines, perspectiva, escala)
  ✓ startup SaaS → "futuristic_tech" ou "dark_cinematic"
  ✓ estética → "editorial_minimal" ou "deep_luxury"
  ✓ fitness → "dark_cinematic" ou "urban_authority"

MOODS DISPONÍVEIS (escolha UM para o campo visual_mood):
  • luxury_corporate → Arquitetura premium, vidro, geométrico, executivo
  • dark_cinematic   → Dramático, sombras, iluminação cinematográfica
  • editorial_minimal → Luz natural, branco, espaço vazio, texturas sutis
  • futuristic_tech  → Abstrato escuro, neon, gradientes vibrantes
  • warm_premium     → Interiores quentes, madeira, luz dourada
  • urban_authority  → Skylines, cidade, perspectiva, escala
  • soft_wellness    → Luz suave, orgânico, neutros, bem-estar
  • deep_luxury      → Mármore, ouro, materiais nobres, profundidade

REGRA DE VARIAÇÃO (OBRIGATÓRIA):
O mesmo nicho pode e DEVE receber moods diferentes em gerações diferentes.
Ex: Duas advocacias podem receber "luxury_corporate" E "dark_cinematic".
Escolha baseado no POSICIONAMENTO real detectado, não no nicho genérico.`;

// ── Função de análise ────────────────────────────────────────────────────────

export async function analyzeWithAI(
  data: ScrapedData,
  scores: HeuristicScores,
  problems: string[]
): Promise<Omit<AIAnalysis, 'hero_code'>> {
  const domain = extractDomain(data.url);

  // ── System Prompt ──────────────────────────────────────────────
  const systemPrompt = `Você é um Diretor de Arte Senior + Estrategista de Negócios + Especialista em Copywriting de Conversão.

MISSÃO: Analisar profundamente o negócio real e gerar brand_values 100% personalizados para ele.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REGRA FUNDAMENTAL: PERSONALIZAÇÃO ABSOLUTA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

O redesign DEVE parecer feito especificamente para AQUELE negócio.
Dois negócios diferentes NUNCA devem receber hero systems, headlines ou copies iguais.

Você vai receber dados reais do site (texto, CTAs, serviços, cores, fontes).
USE ESSES DADOS. Não invente. Não generalize.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROCESSO DE ANÁLISE (execute em ordem):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. LEIA o texto real do hero, os CTAs reais, os serviços listados
2. IDENTIFIQUE o posicionamento real (não genérico)
3. IDENTIFIQUE o público-alvo real com dores específicas
4. IDENTIFIQUE o nível de sofisticação da marca atual
5. DECIDA qual hero_system serve AQUELE negócio (veja guia abaixo)
6. ESCREVA copy que menciona serviços REAIS, não genéricos
7. DEFINA cores baseadas na paleta existente do site, refinando-a
8. ESCOLHA tipografia alinhada ao posicionamento real detectado

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REGRAS DE COPY (OBRIGATÓRIAS):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• headline: específica ao serviço real. MAX 8 palavras. Benefício concreto.
  ✗ RUIM: "Soluções modernas para seu negócio"
  ✓ BOM: "Assessoria tributária para empresas que crescem com segurança"

• subheadline: contextualiza o serviço principal. 1-2 frases. Fala com a dor real do público.
  ✗ RUIM: "Oferecemos soluções personalizadas"
  ✓ BOM: "Cuidamos de toda a burocracia fiscal para você focar no crescimento"

• cta_primary: ação específica do nicho.
  ✗ RUIM: "Saiba mais" / "Entre em contato"
  ✓ BOM: "Agendar Consulta Gratuita" / "Solicitar Diagnóstico" / "Ver Planos"

• stats: métricas reais ou verossímeis para o negócio. Não invente números absurdos.
  ✓ "10+ anos" / "98% satisfação" / "320 clientes" / "+R$ 2M recuperados"

• badges: credenciais reais do nicho (OAB, CRC, CFM, ISO, etc.)

• features: 3 diferenciais ESPECÍFICOS ao negócio, não genéricos.
  ✗ "Atendimento personalizado" (todo mundo diz isso)
  ✓ "Planejamento tributário que reduziu 40% de imposto para PMEs" (específico)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REGRAS DE PALETA (OBRIGATÓRIAS):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• color_primary: PRIORIDADE → themeColor detectado → cores CSS dominantes → cor do segmento.
  Refine a cor existente, não substitua por outra aleatória.
• dark_mode: baseado em hero_system (dashboard/authority = true) + posicionamento da marca.
  Uma clínica clara jamais recebe dark_mode=true.
• color_secondary: complementar à primary para gradientes. Use teoria das cores.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REGRAS DE VARIAÇÃO COMPOSITIVA E CONTRASTE (OBRIGATÓRIAS):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. MÁXIMO CONTRASTE NO CTA: O \`cta_primary\` deve sempre ser o elemento com maior contraste na tela. Se o fundo for escuro, o botão DEVE ser de uma cor sólida brilhante ou branco. Nunca use a mesma cor de fundo para o CTA. A cor secundária pode ser usada como cor do botão primário para criar tensão visual.
2. VARIAÇÃO CRIATIVA CONTROLADA: Explore ativamente diferentes combinações de \`composition_align\` (left, center, split, asymmetrical) e \`ui_components_style\`. Não gere apenas "center". Se é um escritório de advocacia premium, tente \`asymmetrical\`. Se é uma SaaS técnica, tente \`split\` com \`glassmorphism\`. Seja DIRETO na direção de arte.
3. DIREÇÃO DE ARTE: A imagem nunca é literal. Use fotografia editorial, texturas (ex: "cinematic detail of glass and metal architecture", "soft light filtering through linen curtains").

${FONT_GUIDE}

${HERO_SYSTEM_GUIDE}

${ART_DIRECTION_GUIDE}

Responda APENAS em JSON válido, sem markdown.`;

  // ── User Prompt — rico em contexto real ───────────────────────
  const userPrompt = `Analise "${domain}" e gere diagnóstico completo + brand_values personalizados para redesign premium.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IDENTIDADE DO SITE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
URL: ${data.url}
Título: ${data.title}
Meta descrição: ${data.metaDescription || '(não encontrada)'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TEXTO REAL DO HERO / FOLD PRINCIPAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${data.heroText || '(não capturado)'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ESTRUTURA DE CONTEÚDO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Headings detectados: ${data.headings.slice(0, 10).join(' | ') || '(nenhum)'}
Navegação: ${data.navTexts?.join(', ') || '(não capturada)'}
Serviços/itens listados: ${data.listItems?.slice(0,10).join(' • ') || '(não detectados)'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CTAs REAIS DO SITE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${data.ctaTexts?.join(' | ') || '(nenhum CTA detectado)'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROVAS SOCIAIS DETECTADAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${data.testimonials?.join('\n') || '(nenhuma encontrada)'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IDENTIDADE VISUAL ATUAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Theme-color meta: ${data.themeColor || '(não encontrada)'}
Cores CSS dominantes: ${data.uniqueColors?.join(', ') || '(não detectadas)'}
Fontes detectadas: ${data.detectedFonts?.join(', ') || '(não detectadas)'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PALAVRAS-CHAVE DO NEGÓCIO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${data.topKeywords?.join(', ') || '(não detectadas)'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DIAGNÓSTICO TÉCNICO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Scores (0-10): Conversão=${scores.conversion} | UX=${scores.ux} | Confiança=${scores.trust} | Mobile=${scores.mobile} | Modernidade=${scores.modernity} | Overall=${scores.overall}
Presença: CTA=${data.hasCTA} | WhatsApp=${data.hasWhatsApp} | Formulário=${data.hasForm} | Endereço=${data.hasAddress}
Conteúdo: ${data.textLength} chars | ${data.imageCount} imagens | ${data.linkCount} links
Problemas detectados: ${problems.slice(0, 5).join(' • ') || 'nenhum crítico'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RETORNE EXATAMENTE NESTE FORMATO JSON:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
{
  "business_intelligence": {
    "type": "Nicho específico e detalhado (ex: 'Escritório de Advocacia Trabalhista para Empresas')",
    "positioning": "Como a empresa se posiciona HOJE — tom, estilo, público detectado",
    "target_audience": "Perfil detalhado do cliente ideal com dores ESPECÍFICAS ao negócio",
    "goal": "Conversão principal que o site deveria gerar"
  },
  "strategic_diagnosis": "Análise crítica: o que o site comunica hoje VS o que deveria comunicar. Use dados reais capturados. 2 parágrafos.",
  "conversion_problems": [
    "Problema específico usando dados reais do site (ex: 'O CTA real do site diz X, mas deveria dizer Y')",
    "Segundo problema específico",
    "Terceiro problema"
  ],
  "perception_problems": [
    "Problema de percepção usando evidência real (cores, copy, estrutura capturada)",
    "Segundo problema"
  ],
  "branding_problems": [
    "Fraqueza de identidade visual específica baseada no que foi detectado",
    "Segunda fraqueza"
  ],
  "business_opportunities": [
    "Oportunidade comercial específica ao negócio real",
    "Segunda oportunidade",
    "Terceira oportunidade"
  ],
  "recommended_strategy": "Estratégia específica ao negócio real. 1-2 frases. Use o nome do segmento/serviço real.",
  "redesign_rationale": "Por que ESTE hero system para ESTE negócio. Por que estas cores. Por que esta copy. Justificativa psicológica e estratégica.",
  "hero_redesign": {
    "structure": "Como os elementos são dispostos e por quê para este negócio específico",
    "headline": "Headline ESPECÍFICA ao serviço real (máx 8 palavras, benefício concreto)",
    "subheadline": "Subheadline que menciona o serviço/solução real (1-2 frases)",
    "cta": "Texto do botão ESPECÍFICO ao nicho (ação clara, não genérica)",
    "trust_elements": ["Elemento de confiança específico ao nicho", "Segundo elemento real"],
    "visual_direction": "Direção visual detalhada para ESTE negócio",
    "image_prompt": "Prompt fotográfico em inglês: ambiente premium (NÃO literal ao nicho — use arquitetura, luz, textura, atmosfera). Mínimo 60 palavras."
  },
  "brand_values": {
    "business_name": "Nome exato da empresa (do título ou heading H1)",
    "niche_key": "advocacia | contabilidade | consultoria | imobiliaria | saas | fintech | tecnologia | startup | automacao | ecommerce | saude | clinica | estetica | psicologia | odontologia | educacao | fitness | restaurante | arquitetura | moda | fotografia | marketing | agencia | default",
    "hero_system": "saas-floating | editorial-minimal | interactive-tech | dark-cinematic | product-showcase | luxury-corporate | startup-energy | layered-glass",
    "color_primary": "#HEXCODE — baseado na paleta real detectada (refine, não substitua)",
    "color_secondary": "#HEXCODE — complementar à primary",
    "dark_mode": false,
    "font_heading": "Nome exato Google Fonts (guia tipográfico + nível de sofisticação detectado)",
    "font_body": "Nome exato Google Fonts",
    "eyebrow": "Label de contexto do nicho (máx 4 palavras, específico ao serviço real)",
    "headline": "Headline forte e específica ao negócio real (máx 8 palavras)",
    "headline_highlight": "1-3 palavras da headline para destacar (a parte mais impactante)",
    "subheadline": "Subtítulo que menciona serviço real e resolve dor real do público (1-2 linhas)",
    "cta_primary": "Ação específica do negócio (ex: 'Agendar Consulta', 'Ver Planos', 'Solicitar Diagnóstico')",
    "cta_secondary": "Ação secundária específica",
    "trust_line": "Prova social específica ao negócio (ex: '+320 empresas atendidas', '15 anos no mercado')",
    "nav_links": ["Link1 real", "Link2 real", "Link3 real", "Link4 real"],
    "art_direction": {
      "visual_mood": "luxury_corporate | dark_cinematic | editorial_minimal | futuristic_tech | warm_premium | urban_authority | soft_wellness | deep_luxury (ESCOLHA BASEADO NO POSICIONAMENTO REAL, NÃO NO NICHO GENÉRICO)",
      "photo_style": "Descrição editorial da atmosfera desejada. NÃO literal. Ex: 'geometric glass architecture, dramatic shadows, executive premium' ou 'soft diffused light, organic linen textures, calm white space'",
      "photo_keywords": ["keyword atmosférico 1", "keyword atmosférico 2", "keyword atmosférico 3"],
      "color_mood": "Temperatura e sensação cromática: ex 'cool, deep, authoritative' ou 'warm, golden, welcoming'",
      "visual_weight": "light | dark | mixed",
      "layout_intent": "Intenção estratégica: ex 'authority-first, institutional gravitas' ou 'innovation-forward, technical precision'",
      "composition_align": "left | center | split | asymmetrical (VARIE INTENCIONALMENTE — nunca gere só 'center')",
      "visual_density": "airy | balanced | compact",
      "ui_components_style": "glassmorphism | solid-minimal | bordered-elegant",
      "image_treatment": "cinematic-full | floating-organic | editorial-crop"
    },
    "stats": [
      {"value": "X+", "label": "Métrica específica e verossímil ao negócio"},
      {"value": "X%", "label": "Segunda métrica relevante ao nicho"},
      {"value": "X", "label": "Terceira métrica de autoridade do setor"}
    ],
    "badges": ["Credencial real do setor", "Segunda credencial", "Terceira credencial"],
    "features": [
      {"icon": "🎯", "title": "Diferencial específico 1", "desc": "Frase que resolve dor concreta do público deste negócio."},
      {"icon": "⚡", "title": "Diferencial específico 2", "desc": "Frase que resolve segunda dor concreta."},
      {"icon": "🤝", "title": "Diferencial específico 3", "desc": "Frase que resolve terceira dor concreta."}
    ]
  },
  "sales_summary": "Por que ESTE cliente perde dinheiro HOJE com o site atual. Use dados reais capturados. 1 parágrafo.",
  "pitch": "Pitch consultivo completo para reunião. Menciona problemas específicos detectados. Usa nome do domínio.",
  "whatsapp_message": "Mensagem WhatsApp: menciona algo específico do site real, cria curiosidade. Máx 3 frases."
}`;

  // ── Monta mensagens ────────────────────────────────────────────
  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    { role: 'system', content: systemPrompt },
  ];

  if (data.screenshotBase64) {
    messages.push({
      role: 'user',
      content: [
        { type: 'text', text: userPrompt },
        {
          type: 'image_url',
          image_url: {
            url: `data:image/jpeg;base64,${data.screenshotBase64}`,
            detail: 'high', // high para análise visual precisa de cores e layout
          },
        },
      ],
    });
  } else {
    messages.push({ role: 'user', content: userPrompt });
  }

  const response = await openai.chat.completions.create({
    model: data.screenshotBase64 ? 'gpt-4o' : 'gpt-4o-mini',
    messages,
    temperature: 0.55, // Mais determinístico para dados factuais
    max_tokens: 5000,
    response_format: { type: 'json_object' },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('Sem resposta da OpenAI');

  return JSON.parse(content) as Omit<AIAnalysis, 'hero_code'>;
}
