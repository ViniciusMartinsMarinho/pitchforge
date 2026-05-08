/**
 * PITCHFORGE — Atmosphere & Background System
 * Fundos vivos, texturas e grid backgrounds.
 */

export const ATMOSPHERE_CSS = `
/* ── Textura de Ruído Orgânico ── */
.atm-grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
  opacity: 0.8;
}

/* ── Grid Premium Linear ── */
.atm-grid {
  position: absolute;
  inset: 0;
  background-size: 60px 60px;
  background-image: 
    linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
  mask-image: radial-gradient(ellipse at center, black 20%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at center, black 20%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}
.atm-grid-dark {
  background-image: 
    linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px);
}

/* ── Mesh / Aurora Glow ── */
.atm-aurora {
  position: absolute;
  top: -20%;
  left: 10%;
  width: 80vw;
  height: 80vh;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 50%, var(--p), transparent 60%);
  filter: blur(calc(120px * var(--dna-blur-intensity, 1)));
  opacity: calc(0.15 * var(--dna-glow-intensity, 1));
  pointer-events: none;
  z-index: 0;
  animation: floatSmooth 12s ease-in-out infinite alternate;
}
.atm-aurora.secondary {
  top: 30%;
  left: auto;
  right: -10%;
  background: radial-gradient(circle at 50% 50%, var(--s, var(--p)), transparent 60%);
  animation-delay: -6s;
}

/* ── Vignette / Dark Edges ── */
.atm-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, transparent 30%, rgba(0,0,0,var(--dna-img-vignette)) 100%);
  pointer-events: none;
  z-index: 1;
}

/* ── Procedural Gradient ── */
.atm-grad {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(var(--p-rgb), 0.1) 0%, transparent 50%, rgba(var(--p-rgb), 0.05) 100%);
  z-index: 0;
}
`;

/** Retorna os componentes HTML base de atmosfera de acordo com a variação */
export function getAtmosphereHtml(type: 'clean' | 'aurora' | 'noise' | 'mesh' | 'grid' | 'gradient' | 'cinematic', isDark: boolean): string {
  let html = '<div class="atm-grain"></div>';
  
  switch (type) {
    case 'grid':
      html += `<div class="atm-grid ${!isDark ? 'atm-grid-dark' : ''}"></div>`;
      html += `<div class="atm-aurora" style="opacity: 0.08"></div>`;
      break;
    case 'aurora':
      html += `<div class="atm-aurora"></div>`;
      break;
    case 'mesh':
      html += `<div class="atm-aurora"></div><div class="atm-aurora secondary"></div>`;
      break;
    case 'gradient':
      html += `<div class="atm-grad"></div>`;
      break;
    case 'glow':
      html += `<div class="atm-aurora" style="opacity:calc(0.35 * var(--dna-glow-intensity,1));width:60vw;height:60vh;top:10%;left:20%"></div>`;
      break;
    case 'cinematic':
      html += `<div class="atm-vignette"></div>`;
      break;
    case 'noise':
      html = '<div class="atm-grain" style="opacity: 0.2"></div>'; // Mais pesado
      break;
  }
  
  return html;
}
