'use client';

import { useState } from 'react';
import { ScoreCard, OverallScore } from '@/components/ScoreCard';
import { CopyButton } from '@/components/CopyButton';
import { HeroPreviewModal } from '@/components/HeroPreviewModal';
import { LiveEditorModal } from '@/components/LiveEditorModal';
import type { AnalysisResult } from '@/types/analysis';
import { SCORE_LABELS } from '@/types/analysis';
import { extractDomain, formatDate } from '@/lib/utils';

interface ResultsViewProps {
  result: AnalysisResult;
  onNewAnalysis: () => void;
}

const SCORE_ICONS: Record<string, string> = {
  conversion: '💰',
  trust: '🛡️',
  ux: '🎨',
  mobile: '📱',
  performance: '⚡',
  modernity: '✨',
};

export function ResultsView({ result, onNewAnalysis }: ResultsViewProps) {
  const { scraped, scores, ai } = result;
  const domain = extractDomain(result.url);
  const [showPreview, setShowPreview] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  return (
    <div className="results-container">
      {showPreview && ai.hero_code && (
        <HeroPreviewModal
          heroCode={ai.hero_code}
          businessType={ai.business_intelligence.type}
          onClose={() => setShowPreview(false)}
        />
      )}
      {showEditor && ai.hero_code && (
        <LiveEditorModal
          initialHeroCode={ai.hero_code}
          initialBrandValues={{
            // Base: brand_values completo da IA (cores, fontes, nicho, copy)
            ...(ai.brand_values || {}),
            // Copy: prioriza brand_values (gerado pela IA com instruções específicas)
            // Usa hero_redesign como fallback robusto se brand_values veio incompleto
            headline: (ai.brand_values?.headline?.trim())
              || ai.hero_redesign?.headline
              || scraped.title || '',
            subheadline: (ai.brand_values?.subheadline?.trim())
              || ai.hero_redesign?.subheadline || '',
            cta_primary: (ai.brand_values?.cta_primary?.trim())
              || ai.hero_redesign?.cta || 'Fale Conosco',
            cta_secondary: ai.brand_values?.cta_secondary || 'Saiba Mais',
            eyebrow: ai.brand_values?.eyebrow || ai.business_intelligence?.type || '',
            business_name: ai.brand_values?.business_name || scraped.title || '',
            // Garantir nav_links do site real
            nav_links: ai.brand_values?.nav_links?.length
              ? ai.brand_values.nav_links
              : (scraped.navTexts?.slice(0, 4) || ['Home', 'Sobre', 'Serviços', 'Contato']),
          }}
          initialPhotoUrl={ai.photo_url || ''}
          initialHeroSystem={ai.brand_values?.hero_system || 'saas-floating'}
          businessType={ai.business_intelligence.type}
          logoUrl={scraped.logoUrl ?? undefined}
          onClose={() => setShowEditor(false)}
        />
      )}
      {/* Header Compacto */}
      <div className="results-header">
        <div className="results-header-left">
          <button onClick={onNewAnalysis} className="back-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Voltar
          </button>
          <div className="results-site-info">
            <h1 className="results-site-domain">{domain}</h1>
            <span className="results-date">Relatório Estratégico • {formatDate(result.analyzedAt)}</span>
          </div>
        </div>
        <div className="results-header-right">
          <div className="business-badge">{ai.business_intelligence.type}</div>
          <div className="business-badge secondary">{ai.business_intelligence.positioning}</div>
        </div>
      </div>

      <div className="results-grid">
        {/* Coluna Esquerda: Diagnóstico e Business Intel */}
        <div className="results-left">
          
          {/* Business Intelligence */}
          <div className="card card-accent">
            <div className="card-header">
              <h2 className="card-title">🏢 Perfil do Negócio</h2>
            </div>
            <div className="intel-grid">
              <IntelItem label="Público-Alvo" value={ai.business_intelligence.target_audience} />
              <IntelItem label="Objetivo Principal" value={ai.business_intelligence.goal} />
            </div>
          </div>

          {/* Scores Rígidos */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">📊 Performance Técnica (Escala Rígida)</h2>
            </div>
            <div className="scores-layout">
              <OverallScore score={scores.overall} />
              <div className="scores-grid">
                {(Object.keys(SCORE_LABELS) as Array<keyof typeof SCORE_LABELS>).map((key) => (
                  <ScoreCard
                    key={key}
                    label={SCORE_LABELS[key]}
                    score={scores[key]}
                    icon={SCORE_ICONS[key]}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Screenshot Real */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">📸 Estado Atual</h2>
            </div>
            {scraped.screenshotBase64 ? (
              <img
                src={`data:image/jpeg;base64,${scraped.screenshotBase64}`}
                alt="Screenshot"
                className="screenshot-img"
              />
            ) : (
              <div className="no-screenshot">Screenshot não disponível</div>
            )}
          </div>

          {/* Problemas Detalhados */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">⚠️ Pontos de Falha Críticos</h2>
            </div>
            <div className="problem-sections">
              <ProblemSection title="Conversão" items={ai.conversion_problems} color="red" />
              <ProblemSection title="Percepção & Confiança" items={ai.perception_problems} color="orange" />
              <ProblemSection title="Branding & Identidade" items={ai.branding_problems} color="purple" />
            </div>
          </div>
        </div>

        {/* Coluna Direita: Estratégia e Redesign */}
        <div className="results-right">
          
          {/* Diagnóstico Estratégico */}
          <div className="card card-highlight">
            <div className="card-header">
              <h2 className="card-title">🎯 Diagnóstico Estratégico</h2>
            </div>
            <p className="card-text">{ai.strategic_diagnosis}</p>
            <div className="strategy-box">
              <span className="strategy-label">ESTRATÉGIA RECOMENDADA:</span>
              <p className="strategy-text">{ai.recommended_strategy}</p>
            </div>
          </div>

          {/* REDESIGN CONCEITUAL */}
          <div className="card redesign-card">
            <div className="card-header">
              <h2 className="card-title">✨ Proposta de Evolução: Hero Section</h2>
              <span className="premium-badge">STRATEGIC DESIGN</span>
            </div>

            <div className="redesign-rationale-box">
              <h4 className="rationale-title">Racional do Redesign</h4>
              <p className="rationale-text">{ai.redesign_rationale}</p>
            </div>
            
            <div className="redesign-preview">
              <div className="redesign-copy">
                <span className="redesign-tag">ESTRUTURA: {ai.hero_redesign.structure}</span>
                <h3 className="redesign-headline">{ai.hero_redesign.headline}</h3>
                <p className="redesign-subheadline">{ai.hero_redesign.subheadline}</p>
                
                <div className="redesign-elements">
                  <button className="redesign-cta-btn">{ai.hero_redesign.cta}</button>
                  <div className="trust-pills">
                    {ai.hero_redesign.trust_elements.map((el, i) => (
                      <span key={i} className="trust-pill">{el}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* BOTÕES DE PREVIEW */}
            {ai.hero_code && (
              <div className="preview-actions-row">
                <button
                  onClick={() => setShowPreview(true)}
                  className="preview-live-btn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  Prévia Interativa
                </button>
                <button
                  onClick={() => setShowEditor(true)}
                  className="preview-live-btn preview-editor-btn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20h9"/>
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                  </svg>
                  Editar ao Vivo
                </button>
              </div>
            )}

            <div className="redesign-details">
              <div className="redesign-info-block">
                <h4 className="info-block-title">🎨 Direção Visual e Atmosfera</h4>
                <p className="info-block-text">{ai.hero_redesign.visual_direction}</p>
              </div>
              
              <div className="redesign-info-block prompt-block">
                <div className="prompt-header">
                  <h4 className="info-block-title">🖼️ Prompt do Mockup (IA)</h4>
                  <CopyButton text={ai.hero_redesign.image_prompt} label="Copiar" />
                </div>
                <p className="prompt-text">{ai.hero_redesign.image_prompt}</p>
              </div>
            </div>
          </div>

          {/* Oportunidades e Vendas */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">💼 Oportunidades Comerciais</h2>
            </div>
            <ul className="opportunities-list">
              {ai.business_opportunities.map((opp, i) => (
                <li key={i} className="opportunity-item">
                  <span className="opportunity-dot" />
                  <span>{opp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Abordagem */}
          <div className="card card-whatsapp">
            <div className="card-header">
              <h2 className="card-title">💬 Pitch & Abordagem</h2>
              <CopyButton text={ai.whatsapp_message} label="WhatsApp" />
            </div>
            <p className="sales-summary-text"><strong>Resumo da dor:</strong> {ai.sales_summary}</p>
            <div className="message-box">
              <p><strong>Sugestão de Pitch:</strong> {ai.pitch}</p>
            </div>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(ai.whatsapp_message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              Iniciar Prospecção
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}

// Sub-componentes internos
function IntelItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="intel-item">
      <span className="intel-label">{label}</span>
      <span className="intel-value">{value}</span>
    </div>
  );
}

function ProblemSection({ title, items, color }: { title: string; items: string[]; color: string }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="problem-section">
      <h4 className={`problem-section-title text-${color}`}>{title}</h4>
      <ul className="problem-list-simple">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
