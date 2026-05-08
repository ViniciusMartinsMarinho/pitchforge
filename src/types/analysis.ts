// ====================================================
// TIPOS CENTRAIS DO PITCHFORGE — v3 Hero Systems
// ====================================================

/** Dados brutos extraídos pelo Playwright v2 — contexto profundo de branding */
export interface ScrapedData {
  url: string;
  title: string;
  metaDescription: string;
  headings: string[];
  hasForm: boolean;
  hasWhatsApp: boolean;
  hasCTA: boolean;
  hasPhoneNumber: boolean;
  hasAddress: boolean;
  textLength: number;
  imageCount: number;
  linkCount: number;
  hasResponsiveMeta: boolean;
  screenshotBase64: string | null;
  loadTimeMs: number;
  error?: string;
  /** URL do logo/favicon capturado pelo scraper */
  logoUrl?: string | null;
  /** Cor tema do site (meta theme-color) */
  themeColor?: string | null;

  // ── Contexto profundo de branding (v2) ─────────────────────────
  /** Texto real do hero/fold principal (primeiros 1200 chars) */
  heroText?: string;
  /** Textos reais dos botões de CTA encontrados na página */
  ctaTexts?: string[];
  /** Itens de navegação reais */
  navTexts?: string[];
  /** Serviços/produtos listados na página */
  listItems?: string[];
  /** Depoimentos e provas sociais reais */
  testimonials?: string[];
  /** Cores CSS dominantes dos elementos-chave (hex) */
  uniqueColors?: string[];
  /** Fontes detectadas via getComputedStyle */
  detectedFonts?: string[];
  /** Palavras-chave mais frequentes no texto da página */
  topKeywords?: string[];
}

/** Scores heurísticos calculados localmente (0–10) */
export interface HeuristicScores {
  conversion: number;
  trust: number;
  ux: number;
  mobile: number;
  performance: number;
  modernity: number;
  overall: number;
}

/**
 * v3 — Hero Systems (5 sistemas visuais premium).
 * A IA NÃO inventa layout. Ela ADAPTA um sistema pré-desenhado.
 */
export type HeroSystemId =
  | 'saas-floating'       // Floating SaaS Hero
  | 'editorial-minimal'   // Editorial Hero
  | 'interactive-tech'    // Interactive Tech Hero
  | 'dark-cinematic'      // Dark Cinematic Hero
  | 'product-showcase'    // Product Showcase Hero
  | 'luxury-corporate'    // Luxury Corporate Hero
  | 'startup-energy'      // Startup Energy Hero
  | 'layered-glass';      // Layered Glass Hero

/** @deprecated Use HeroSystemId. Mantido para retrocompatibilidade. */
export type TemplateId = string;

export type NicheKey = string;

/** Direção artística gerada pela IA para o redesign (Controla as variações visuais) */
export interface ArtDirection {
  /** Mood visual para seleção da foto atmosférica (mapeado ao pool de imagens) */
  visual_mood?: 'luxury_corporate' | 'dark_cinematic' | 'editorial_minimal' | 'futuristic_tech' | 'warm_premium' | 'urban_authority' | 'soft_wellness' | 'deep_luxury';
  photo_style: string;        // ex: "geometric glass architecture, dramatic shadows"
  photo_keywords: string[];   // palavras-chave para referência editorial
  color_mood: string;         // ex: "cool, deep, authoritative"
  visual_weight: 'light' | 'dark' | 'mixed';
  layout_intent: string;      // ex: "authority-first, institutional gravitas"
  
  // ── Sistema de Variação Compositiva (Anti-repetição) ──
  /** Alinhamento base do layout para quebrar o padrão "tudo no centro" */
  composition_align: 'left' | 'center' | 'split' | 'asymmetrical';
  /** Densidade visual e espaçamentos */
  visual_density: 'airy' | 'balanced' | 'compact';
  /** Estilo dos elementos UI de apoio (cards, badges) */
  ui_components_style: 'glassmorphism' | 'solid-minimal' | 'bordered-elegant';
  /** Tratamento das imagens na composição */
  image_treatment: 'cinematic-full' | 'floating-organic' | 'editorial-crop';
}

/** Valores de marca extraídos pela IA para gerar o Hero System */
export interface BrandValues {
  business_name: string;
  // Categorização
  niche_key: NicheKey;
  /** @deprecated Use hero_system */
  template_id?: TemplateId;
  hero_system: HeroSystemId;
  // Paleta
  color_primary: string;
  color_secondary?: string;
  color_bg?: string;
  color_text?: string;
  dark_mode: boolean;
  // Tipografia
  font_heading: string;
  font_body: string;
  // Copy
  eyebrow: string;
  headline: string;
  headline_highlight: string;
  subheadline: string;
  cta_primary: string;
  cta_secondary: string;
  trust_line: string;
  nav_links: string[];
  // Métricas e prova social
  stats: Array<{ value: string; label: string }>;
  badges: string[];
  // Features/benefícios
  features: Array<{ icon: string; title: string; desc: string }>;
  // Art direction
  art_direction?: ArtDirection;
  /** URL do logo original capturado */
  logo_url?: string;
  
  // ── Overrides do Live Editor v2 (Simplificado) ─────────────────
  live_overrides?: {
    // Estilo
    button_color?: string;
    typography_style?: 'clean' | 'bold' | 'elegant';
    highlight_style?: 'color' | 'gradient' | 'outline' | 'none';
    content_align?: 'left' | 'center';

    // Imagem
    image_opacity?: number;
    image_style?: 'natural' | 'cinematic' | 'blur';

    // Botão
    button_shape?: 'pill' | 'rounded' | 'sharp';
    button_fill?: 'solid' | 'outline' | 'gradient';
    button_size?: 'normal' | 'large' | 'xl';

    // Componentes Extras
    show_logos?: boolean;
    show_whatsapp?: boolean;
  };
}

/** Resultado da análise pela IA (OpenAI) */
export interface AIAnalysis {
  business_intelligence: {
    type: string;
    positioning: string;
    target_audience: string;
    goal: string;
  };
  strategic_diagnosis: string;
  conversion_problems: string[];
  perception_problems: string[];
  branding_problems: string[];
  business_opportunities: string[];
  recommended_strategy: string;
  redesign_rationale: string;
  hero_redesign: {
    structure: string;
    headline: string;
    subheadline: string;
    cta: string;
    trust_elements: string[];
    visual_direction: string;
    image_prompt: string;
  };
  brand_values: BrandValues;
  /** HTML+CSS gerado pelo template premium (preenchido no servidor) */
  hero_code: string;
  /** URL da foto atmosférica usada na geração (para o Live Editor) */
  photo_url?: string;
  sales_summary: string;
  pitch: string;
  whatsapp_message: string;
}

/** Resultado completo da análise */
export interface AnalysisResult {
  url: string;
  analyzedAt: string;
  scraped: ScrapedData;
  scores: HeuristicScores;
  ai: AIAnalysis;
}

/** Payload da request da API */
export interface AnalyzeRequest {
  url: string;
}

/** Response da API */
export interface AnalyzeResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
}

/** Labels legíveis dos scores */
export const SCORE_LABELS: Record<keyof Omit<HeuristicScores, 'overall'>, string> = {
  conversion: 'Conversão',
  trust: 'Confiança',
  ux: 'UX / Usabilidade',
  mobile: 'Mobile',
  performance: 'Performance',
  modernity: 'Modernidade Visual',
};

/** Cores dos scores por faixa */
export function getScoreColor(score: number): string {
  if (score >= 8) return '#10b981'; // verde
  if (score >= 6) return '#f59e0b'; // amarelo
  if (score >= 4) return '#f97316'; // laranja
  return '#ef4444'; // vermelho
}

export function getScoreLabel(score: number): string {
  if (score >= 8) return 'Excelente';
  if (score >= 6) return 'Bom';
  if (score >= 4) return 'Regular';
  return 'Crítico';
}
