/**
 * PITCHFORGE — Design System v3
 * Tokens de design, texturas e helpers compartilhados entre Hero Systems.
 */

// ── Color helpers ──────────────────────────────────────────────
export function rgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec((hex || '').trim());
  return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : '99,102,241';
}

// ── Google Fonts URL builder ───────────────────────────────────
export function fontUrl(h: string, b: string): string {
  const enc = (s: string) => s.replace(/ /g, '+');
  return h === b
    ? `https://fonts.googleapis.com/css2?family=${enc(h)}:wght@300;400;500;600;700;800;900&display=swap`
    : `https://fonts.googleapis.com/css2?family=${enc(h)}:wght@400;600;700;800;900&family=${enc(b)}:wght@300;400;500;600&display=swap`;
}

// ── Highlight word in headline ─────────────────────────────────
export function hl(text: string, word: string, color: string): string {
  if (!word || !text || !text.includes(word)) return text;
  return text.replace(word, `<em style="font-style:normal;color:${color}">${word}</em>`);
}

// ── Grain / Noise texture (organic feel) ───────────────────────
export const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.03'/%3E%3C/svg%3E")`;

// ── Premium Motion & Atmosphere Engine ───────────────────────────
export const BASE_CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:hidden;margin:0}
a{text-decoration:none;color:inherit}
img{display:block;max-width:100%}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes blurReveal{from{opacity:0;filter:blur(12px);transform:translateY(16px)}to{opacity:1;filter:blur(0);transform:translateY(0)}}
@keyframes ken{from{transform:scale(1.06)}to{transform:scale(1)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes pulseGlow{0%,100%{opacity:.4;transform:scale(1)}50%{opacity:.7;transform:scale(1.1)}}
.reveal{animation:blurReveal 1.2s cubic-bezier(0.16,1,0.3,1) both}
.float{animation:float 6s ease-in-out infinite}
`;

// ── Container (1200px max, responsive padding) ─────────────────
export const CX = `max-width:1200px;margin:0 auto;padding-left:clamp(24px,5vw,56px);padding-right:clamp(24px,5vw,56px);`;

// ── Logo HTML builder ──────────────────────────────────────────
export function logoHtml(name: string, primary: string, fontH: string, isDark: boolean, logoUrl?: string): string {
  if (logoUrl) {
    return `<img src="${logoUrl}" alt="${name}" style="height:42px;max-width:240px;width:auto;object-fit:contain" onerror="this.style.display='none'">`;
  }
  const c = isDark ? '#fafafa' : '#1a1a2e';
  return `<span style="font-family:'${fontH}',system-ui,sans-serif;font-weight:900;font-size:1.5rem;line-height:1;color:${c};letter-spacing:-1px">${name}<span style="color:${primary}">.</span></span>`;
}

// ── Overrides CSS do Live Editor ─────────────────────────────
export function getOverridesCSS(v: any, bgBase: string, isDark: boolean): string {
  const o = v.live_overrides;
  if (!o) return '';
  let css = '';
  
  // 1. Injeção de Variáveis de DNA (Tokens)
  let tokens = '';
  if (o.glow_intensity !== undefined) tokens += `--dna-glow-intensity: ${o.glow_intensity};\n`;
  if (o.contrast !== undefined) tokens += `--dna-contrast: ${o.contrast};\n`;
  if (o.saturation !== undefined) tokens += `--dna-saturation: ${o.saturation};\n`;
  if (o.blur_intensity !== undefined) tokens += `--dna-blur-intensity: ${o.blur_intensity};\n`;
  
  if (o.img_blur !== undefined) tokens += `--dna-img-blur: ${o.img_blur}px;\n`;
  if (o.img_brightness !== undefined) tokens += `--dna-img-brightness: ${o.img_brightness};\n`;
  if (o.img_zoom !== undefined) tokens += `--dna-img-zoom: ${o.img_zoom};\n`;
  if (o.img_vignette !== undefined) tokens += `--dna-img-vignette: ${o.img_vignette};\n`;

  if (o.content_width) tokens += `--dna-container-width: ${o.content_width}px;\n`;
  if (o.hero_height) tokens += `--dna-hero-height: ${o.hero_height}vh;\n`;

  if (tokens) {
    css += `:root {\n${tokens}}\n`;
  }

  // 2. Comportamento Visual & Efeitos
  if (o.effects === 'none') {
    css += `
      .grain { display: none !important; }
      .float { animation: none !important; transform: none !important; }
      .reveal { animation: none !important; opacity: 1 !important; filter: none !important; transform: none !important; }
    `;
  } else if (o.effects === 'subtle') {
    css += `.grain { opacity: 0.1 !important; }`;
  }
  
  // 3. Header & Navigation Styles
  if (o.nav_style === 'solid') {
    css += `nav { background: ${bgBase} !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; border-bottom: 1px solid rgba(128,128,128,0.2) !important; }`;
  } else if (o.nav_style === 'transparent') {
    css += `nav { background: transparent !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; border-bottom: none !important; }`;
  } else if (o.nav_style === 'glass') {
    css += `nav { background: rgba(${isDark ? '10,10,10' : '255,255,255'}, 0.6) !important; backdrop-filter: blur(24px) !important; -webkit-backdrop-filter: blur(24px) !important; border-bottom: 1px solid rgba(128,128,128,0.1) !important; }`;
  } else if (o.nav_style === 'none') {
    css += `nav { display: none !important; }`;
  }
  
  // 4. Buttons (CTA Studio)
  if (o.button_shape) {
    let rad = '100px';
    if (o.button_shape === 'rounded') rad = '12px';
    if (o.button_shape === 'sharp') rad = '0px';
    css += `
      .premium-cta, .nav-cta { border-radius: ${rad} !important; }
      .live-btn-sec { border-radius: ${rad} !important; }
    `;
  }
  
  if (o.button_color) {
    const isWhite = o.button_color.toLowerCase() === '#ffffff';
    const txCol = isWhite ? '#000000' : '#ffffff';
    css += `.premium-cta { background: ${o.button_color} !important; color: ${txCol} !important; box-shadow: 0 8px 30px ${o.button_color}40 !important; border-color: transparent !important; }`;
    css += `.cta-glow { background: radial-gradient(circle at center, ${o.button_color}40 0%, transparent 100%) !important; }`;
  }

  // 5. Hide/Show Logic per Component (Modular System)
  if (o.show_scroll_indicator === false) css += `.scroll-indicator { display: none !important; }\n`;
  if (o.show_social_proof === false) css += `.social-proof-pill { display: none !important; }\n`;
  if (o.show_stats === false) css += `.stats-block { display: none !important; }\n`;
  if (o.show_whatsapp === false) css += `.wa-fab { display: none !important; }\n`;
  
  return css ? `\n/* Live Editor Overrides */\n${css}\n` : '';
}
