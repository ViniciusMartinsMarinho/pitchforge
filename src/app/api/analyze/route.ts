import { NextRequest, NextResponse } from 'next/server';
import { scrapeWebsite } from '@/services/scraper';
import { calculateHeuristicScores, generateProblems } from '@/services/heuristics';
import { analyzeWithAI } from '@/services/openai';
import { normalizeUrl } from '@/lib/utils';
import { generateHeroCode } from '@/lib/heroTemplate';
import { getAtmosphericPhoto, suggestHeroSystem } from '@/lib/nicheImages';
import type { AnalyzeRequest, AnalyzeResponse, AnalysisResult } from '@/types/analysis';

export const maxDuration = 60; // 60s timeout para Vercel (plano Pro)
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AnalyzeRequest;

    if (!body.url || typeof body.url !== 'string') {
      return NextResponse.json<AnalyzeResponse>(
        { success: false, error: 'URL inválida ou não fornecida' },
        { status: 400 }
      );
    }

    const url = normalizeUrl(body.url);

    // Valida URL
    try {
      new URL(url);
    } catch {
      return NextResponse.json<AnalyzeResponse>(
        { success: false, error: 'Formato de URL inválido' },
        { status: 400 }
      );
    }

    console.log(`[PitchForge] Iniciando análise de: ${url}`);

    // Etapa 1: Scraping com Playwright
    console.log('[PitchForge] Etapa 1/3 — Scraping...');
    const scraped = await scrapeWebsite(url);

    // Etapa 2: Análise heurística
    console.log('[PitchForge] Etapa 2/3 — Análise heurística...');
    const scores = calculateHeuristicScores(scraped);
    const problems = generateProblems(scraped, scores);

    // Etapa 3: Análise com IA
    console.log('[PitchForge] Etapa 3/3 — Análise com IA...');
    const aiPartial = await analyzeWithAI(scraped, scores, problems);

    // Etapa 4: Seleciona foto atmosférica com mood inteligente + monta Hero System
    const bv = aiPartial.brand_values;
    const nicheKey    = bv?.niche_key    || 'default';
    const heroSystem  = bv?.hero_system  || suggestHeroSystem(nicheKey);
    const artDir      = bv?.art_direction;
    const photoUrl    = getAtmosphericPhoto(nicheKey, artDir);

    console.log(`[PitchForge] Nicho: ${nicheKey} | Hero System: ${heroSystem} | Foto: OK`);
    const hero_code = generateHeroCode(bv, scraped.logoUrl ?? undefined, photoUrl, heroSystem);

    const ai = { ...aiPartial, hero_code, photo_url: photoUrl };

    const result: AnalysisResult = {
      url,
      analyzedAt: new Date().toISOString(),
      scraped,
      scores,
      ai,
    };

    console.log('[PitchForge] Análise concluída com sucesso!');

    return NextResponse.json<AnalyzeResponse>({ success: true, data: result });
  } catch (error) {
    console.error('[PitchForge] Erro na análise:', error);

    const message = error instanceof Error ? error.message : 'Erro interno do servidor';

    return NextResponse.json<AnalyzeResponse>(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
