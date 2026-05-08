'use client';

interface LoadingStateProps {
  step?: number;
}

const STEPS = [
  { icon: '🌐', label: 'Abrindo o site com Playwright...', detail: 'Capturando screenshot e dados' },
  { icon: '🧠', label: 'Calculando scores heurísticos...', detail: 'Analisando conversão, UX e mobile' },
  { icon: '✨', label: 'Consultando inteligência artificial...', detail: 'Gerando diagnóstico e pitch comercial' },
];

export function LoadingState({ step = 0 }: LoadingStateProps) {
  return (
    <div className="loading-container">
      <div className="loading-logo">
        <div className="loading-spinner" />
        <span className="loading-logo-text">PitchForge</span>
      </div>

      <h2 className="loading-title">Analisando o site...</h2>
      <p className="loading-subtitle">Isso pode levar até 30 segundos</p>

      <div className="loading-steps">
        {STEPS.map((s, i) => (
          <div
            key={i}
            className={`loading-step ${i < step ? 'done' : i === step ? 'active' : 'pending'}`}
          >
            <div className="loading-step-icon">
              {i < step ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : i === step ? (
                <div className="step-dot-spinner" />
              ) : (
                <span>{s.icon}</span>
              )}
            </div>
            <div className="loading-step-content">
              <span className="loading-step-label">{s.label}</span>
              <span className="loading-step-detail">{s.detail}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="loading-bar-container">
        <div
          className="loading-bar-fill"
          style={{ width: `${Math.min(((step + 0.5) / STEPS.length) * 100, 95)}%` }}
        />
      </div>
    </div>
  );
}
