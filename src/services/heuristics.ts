import type { ScrapedData, HeuristicScores } from '@/types/analysis';

/**
 * Sistema de análise heurística RÍGIDO.
 * Gera scores de 0–10 com base em regras objetivas extraídas
 * dos dados do scraper, SEM depender de IA.
 */
export function calculateHeuristicScores(data: ScrapedData): HeuristicScores {
  const conversion = calcConversion(data);
  const trust = calcTrust(data);
  const ux = calcUX(data);
  const mobile = calcMobile(data);
  const performance = calcPerformance(data);
  const modernity = calcModernity(data);

  // Média ponderada ou simples (aqui usamos simples com arredondamento conservador)
  const overall = parseFloat(
    ((conversion + trust + ux + mobile + performance + modernity) / 6).toFixed(1)
  );

  return { conversion, trust, ux, mobile, performance, modernity, overall };
}

// -----------------------------------------------
// Conversão: MUITO RÍGIDO. Sem CTA = Fracasso.
// -----------------------------------------------
function calcConversion(data: ScrapedData): number {
  let score = 2; // base muito baixa

  if (data.hasCTA) score += 2;
  if (data.hasForm) score += 1;
  if (data.hasWhatsApp) score += 1;
  if (data.hasPhoneNumber) score += 0.5;
  if (data.textLength > 1000) score += 0.5;

  // Penalidades pesadas
  if (!data.hasCTA) score -= 3;
  if (!data.hasWhatsApp && !data.hasForm) score -= 2;

  return clamp(score);
}

// -----------------------------------------------
// Confiança: Sem endereço ou conteúdo = Amadorismo.
// -----------------------------------------------
function calcTrust(data: ScrapedData): number {
  let score = 2;

  if (data.metaDescription && data.metaDescription.length > 80) score += 1;
  if (data.hasAddress) score += 2.5;
  if (data.headings.length >= 4) score += 1;
  if (data.textLength > 1500) score += 1;
  if (data.imageCount >= 5) score += 1;

  // Penalidades
  if (!data.metaDescription) score -= 2;
  if (data.textLength < 300) score -= 2.5;
  if (!data.hasAddress) score -= 1;

  return clamp(score);
}

// -----------------------------------------------
// UX: Hierarquia e clareza.
// -----------------------------------------------
function calcUX(data: ScrapedData): number {
  let score = 3;

  if (data.headings.length >= 3) score += 1;
  if (data.title && data.title.length > 20) score += 1;
  if (data.imageCount >= 6) score += 1;
  if (data.linkCount > 10) score += 0.5;

  // Penalidades
  if (data.headings.length === 0) score -= 3;
  if (data.textLength < 200) score -= 3;
  if (data.imageCount === 0) score -= 2;

  return clamp(score);
}

// -----------------------------------------------
// Mobile: Não é responsivo? Nota zero.
// -----------------------------------------------
function calcMobile(data: ScrapedData): number {
  if (!data.hasResponsiveMeta) return 1;
  
  let score = 5; // Se é responsivo, começa em 5
  if (data.hasWhatsApp) score += 1.5;
  if (data.hasPhoneNumber) score += 0.5;
  if (data.textLength > 500 && data.textLength < 5000) score += 1; // Equilíbrio de conteúdo

  return clamp(score);
}

// -----------------------------------------------
// Performance: Mais rigoroso com o tempo.
// -----------------------------------------------
function calcPerformance(data: ScrapedData): number {
  const ms = data.loadTimeMs;

  if (ms < 800) return 10;
  if (ms < 1500) return 8;
  if (ms < 2500) return 6;
  if (ms < 4000) return 4;
  if (ms < 6000) return 2;
  return 0.5;
}

// -----------------------------------------------
// Modernidade: Difícil pontuar alto.
// -----------------------------------------------
function calcModernity(data: ScrapedData): number {
  let score = 2;

  // Indicadores de modernidade técnica
  if (data.hasResponsiveMeta) score += 1;
  if (data.imageCount >= 8) score += 1.5;
  if (data.headings.length >= 5) score += 1;
  if (data.metaDescription) score += 0.5;
  
  // Penalidades por visual possivelmente datado (pouco conteúdo ou imagens)
  if (data.imageCount < 3) score -= 2;
  if (data.textLength < 400) score -= 1.5;

  return clamp(score);
}

// -----------------------------------------------
// Helper: limita o score entre 0 e 10
// -----------------------------------------------
function clamp(value: number): number {
  return parseFloat(Math.min(10, Math.max(0, value)).toFixed(1));
}

/**
 * Gera uma lista de problemas encontrados com base nos scores e dados.
 */
export function generateProblems(data: ScrapedData, scores: HeuristicScores): string[] {
  const problems: string[] = [];

  if (!data.hasCTA) problems.push('Nenhum call-to-action (CTA) identificado no site');
  if (!data.hasForm) problems.push('Ausência de formulário de contato ou captura de leads');
  if (!data.hasWhatsApp) problems.push('Sem botão ou link de WhatsApp para facilitar contato');
  if (!data.hasPhoneNumber) problems.push('Nenhum número de telefone visível');
  if (!data.metaDescription) problems.push('Sem meta description — prejudica o SEO e aparência no Google');
  if (!data.hasAddress) problems.push('Endereço físico não encontrado — reduz confiança');
  if (!data.hasResponsiveMeta) problems.push('Site pode não ser responsivo para dispositivos móveis');
  if (data.textLength < 200) problems.push('Muito pouco conteúdo textual — dificulta SEO e credibilidade');
  if (data.imageCount === 0) problems.push('Nenhuma imagem detectada — site parece vazio ou quebrado');
  if (scores.performance < 5) problems.push(`Site lento (carregou em ${(data.loadTimeMs / 1000).toFixed(1)}s) — prejudica conversão`);
  if (data.headings.length === 0) problems.push('Sem headings (H1/H2/H3) — estrutura de conteúdo fraca');

  return problems;
}
