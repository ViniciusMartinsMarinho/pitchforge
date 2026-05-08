'use client';

import { useEffect, useRef } from 'react';

interface HeroPreviewModalProps {
  heroCode: string;
  businessType: string;
  onClose: () => void;
}

export function HeroPreviewModal({ heroCode, businessType, onClose }: HeroPreviewModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Fecha ao clicar fora
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  // Fecha com ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Copia o código
  const handleCopyCode = () => {
    navigator.clipboard.writeText(heroCode);
  };

  // Abre em nova aba via Blob URL (permite visualização completa + compartilhar)
  const handleOpenTab = () => {
    const blob = new Blob([heroCode], { type: 'text/html' });
    const url  = URL.createObjectURL(blob);
    const tab  = window.open(url, '_blank');
    // Limpa o blob URL quando a aba fechar (best-effort)
    if (tab) tab.addEventListener('beforeunload', () => URL.revokeObjectURL(url));
  };

  return (
    <div
      ref={overlayRef}
      className="hero-modal-overlay"
      onClick={handleOverlayClick}
    >
      <div className="hero-modal">
        {/* Header do Modal */}
        <div className="hero-modal-header">
          <div className="hero-modal-title-group">
            <span className="hero-modal-badge">PRÉVIA AO VIVO</span>
            <h2 className="hero-modal-title">
              Hero Section Proposta
              <span className="hero-modal-subtitle"> — {businessType}</span>
            </h2>
          </div>
          <div className="hero-modal-actions">
            <button
              onClick={handleOpenTab}
              className="hero-modal-btn-tab"
              title="Abrir em nova aba"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Abrir em nova aba
            </button>
            <button
              onClick={handleCopyCode}
              className="hero-modal-btn-code"
              title="Copiar código HTML"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              Copiar HTML
            </button>
            <button onClick={onClose} className="hero-modal-close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Barra de endereço falsa para parecer browser */}
        <div className="hero-modal-browser-bar">
          <div className="browser-dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <div className="browser-url">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            redesign.pitchforge.local
          </div>
          <div className="browser-label">Prévia Interativa — Código Funcional</div>
        </div>

        {/* Iframe com o código real */}
        <div className="hero-modal-iframe-wrapper">
          <iframe
            srcDoc={heroCode}
            title="Hero Section Preview"
            className="hero-modal-iframe"
            sandbox="allow-same-origin allow-scripts"
          />
        </div>

        {/* Footer */}
        <div className="hero-modal-footer">
          <span className="hero-modal-footer-note">
            ✨ Hero section gerada por IA — HTML/CSS pronto para uso. Apresente ao cliente como proposta.
          </span>
          <button onClick={handleCopyCode} className="hero-modal-btn-primary">
            Exportar Código HTML
          </button>
        </div>
      </div>
    </div>
  );
}
