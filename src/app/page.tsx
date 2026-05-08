'use client';

import { useState } from 'react';
import { LoadingState } from '@/components/LoadingState';
import { ResultsView } from '@/components/ResultsView';
import type { AnalysisResult, AnalyzeResponse } from '@/types/analysis';

type AppState = 'idle' | 'loading' | 'results' | 'error';

export default function Home() {
  const [url, setUrl] = useState('');
  const [state, setState] = useState<AppState>('idle');
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string>('');

  const handleAnalyze = async () => {
    if (!url.trim()) return;

    setState('loading');
    setLoadingStep(0);
    setError('');

    // Simula progresso visual dos steps
    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < 2 ? prev + 1 : prev));
    }, 8000);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      clearInterval(stepInterval);

      const data: AnalyzeResponse = await response.json();

      if (!data.success || !data.data) {
        throw new Error(data.error || 'Erro ao analisar o site');
      }

      setResult(data.data);
      setState('results');
    } catch (err) {
      clearInterval(stepInterval);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setResult(null);
    setError('');
    setUrl('');
    setLoadingStep(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAnalyze();
  };

  if (state === 'loading') {
    return (
      <main className="app-main">
        <LoadingState step={loadingStep} />
      </main>
    );
  }

  if (state === 'results' && result) {
    return (
      <main className="app-main">
        <ResultsView result={result} onNewAnalysis={handleReset} />
      </main>
    );
  }

  // Landing / idle state
  return (
    <main className="app-main landing">
      {/* Background decorativo */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />
      <div className="bg-glow bg-glow-3" />

      <div className="landing-content">
        {/* Logo */}
        <div className="logo-container">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
              <path
                d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="rgba(255,255,255,0.2)"
              />
            </svg>
          </div>
          <span className="logo-text">PitchForge</span>
          <span className="logo-badge">MVP</span>
        </div>

        {/* Headline */}
        <h1 className="headline">
          Feche mais clientes com{' '}
          <span className="headline-gradient">análise inteligente</span>{' '}
          de sites
        </h1>

        <p className="subheadline">
          Cole a URL do site do seu prospect. Em segundos, você recebe um diagnóstico completo,
          oportunidades de melhoria e uma mensagem pronta para WhatsApp.
        </p>

        {/* Input principal */}
        <div className="url-input-container">
          <div className="url-input-wrapper">
            <div className="url-input-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </div>
            <input
              id="url-input"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="https://sitedocliente.com.br"
              className="url-input"
              autoFocus
              autoComplete="off"
            />
            {url && (
              <button className="url-clear" onClick={() => setUrl('')} aria-label="Limpar URL">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <button
            id="analyze-btn"
            onClick={handleAnalyze}
            disabled={!url.trim()}
            className="analyze-btn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            Analisar site
          </button>
        </div>

        {/* Erro */}
        {state === 'error' && error && (
          <div className="error-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Features */}
        <div className="features-row">
          {[
            { icon: '📸', label: 'Screenshot automático' },
            { icon: '📊', label: '6 scores heurísticos' },
            { icon: '🤖', label: 'Análise com GPT-4o' },
            { icon: '💬', label: 'Mensagem WhatsApp pronta' },
          ].map((f) => (
            <div key={f.label} className="feature-chip">
              <span>{f.icon}</span>
              <span>{f.label}</span>
            </div>
          ))}
        </div>

        {/* Exemplos de sites */}
        <div className="examples-section">
          <p className="examples-label">Experimente com:</p>
          <div className="examples-row">
            {['apple.com', 'bradesco.com.br', 'nubank.com.br'].map((site) => (
              <button
                key={site}
                className="example-btn"
                onClick={() => setUrl(`https://${site}`)}
              >
                {site}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
