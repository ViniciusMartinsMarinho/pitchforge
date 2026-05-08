/**
 * PITCHFORGE — Core Component Library v2
 * Apenas os componentes essenciais: Nav e CTA.
 */
import { BrandValues } from '@/types/analysis';

// ── Helpers ──────────────────────────────────────────────────────

export function hexToRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec((hex || '#6366f1').trim());
  return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : '99,102,241';
}

/** Aplica destaque na palavra-chave do headline */
export function applyHighlight(text: string, word: string, color: string, style?: string): string {
  if (!text) return text;
  
  let targetWord = (word || '').trim();

  // Se a palavra não foi definida ou não existe no texto, usa fallback inteligente
  if (!targetWord || !text.toLowerCase().includes(targetWord.toLowerCase())) {
    const words = text.trim().split(/\s+/);
    if (words.length > 3) {
       // Destaca as duas últimas palavras se a frase for longa
       targetWord = words.slice(-2).join(' ');
    } else if (words.length > 0) {
       // Destaca a última palavra
       targetWord = words[words.length - 1];
    } else {
       return text;
    }
  } else {
    // Se a palavra existe, captura exatamente como está no texto (preserva maiúsculas/minúsculas originais)
    const regex = new RegExp(`(${escapeRegExp(targetWord)})`, 'i');
    const match = text.match(regex);
    if (match) targetWord = match[1];
  }

  // Previne highlight vazio
  if (!targetWord) return text;

  let html = '';
  switch (style) {
    case 'gradient':
      html = `<span style="background:linear-gradient(90deg, ${color}, #fff);-webkit-background-clip:text;-webkit-text-fill-color:transparent">${targetWord}</span>`;
      break;
    case 'outline':
      html = `<span style="color:transparent;-webkit-text-stroke:2px ${color}">${targetWord}</span>`;
      break;
    case 'none':
      return text;
    case 'color':
    default:
      html = `<span style="color:${color}">${targetWord}</span>`;
      break;
  }

  return text.replace(targetWord, html);
}

// Escapa caracteres especiais para a regex
function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ── Navigation ──────────────────────────────────────────────────

export function buildNav(v: BrandValues, logoUrl?: string): string {
  const o = v.live_overrides || {};
  const p = o.button_color || v.color_primary;

  const logoHtml = logoUrl
    ? `<img src="${logoUrl}" alt="Logo" style="height:36px;max-width:200px;object-fit:contain" onerror="this.style.display='none'">`
    : `<div style="font-family:var(--hf);font-weight:900;font-size:1.4rem;letter-spacing:-1px;color:#fff">${v.business_name}<span style="color:${p}">.</span></div>`;

  const links = (v.nav_links || []).slice(0, 5).map(l =>
    `<a href="#" style="font-size:0.9rem;font-weight:500;color:rgba(255,255,255,0.7);text-decoration:none;transition:color 0.2s" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='rgba(255,255,255,0.7)'">${l}</a>`
  ).join('');

  const ctaNav = `<a href="#" style="padding:10px 24px;border-radius:100px;font-weight:600;font-size:0.85rem;color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,0.2);transition:all 0.3s" onmouseover="this.style.borderColor='rgba(255,255,255,0.5)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.2)'">Acessar</a>`;

  return `
    <nav style="position:relative;z-index:100;background:rgba(0,0,0,0.2);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,0.06)">
      <div style="max-width:1400px;margin:0 auto;padding:20px 5vw;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:32px">
        <div style="flex-shrink:0">${logoHtml}</div>
        <div style="display:flex;gap:32px;align-items:center;justify-content:center">${links}</div>
        <div style="flex-shrink:0">${ctaNav}</div>
      </div>
    </nav>
  `;
}

// ── CTA Block ───────────────────────────────────────────────────

export function buildCtaBlock(v: BrandValues, align: 'left' | 'center'): string {
  const o = v.live_overrides || {};
  const btnColor = o.button_color || v.color_primary;
  const btnColorRgb = hexToRgb(btnColor);

  // Tamanho
  let padding = '18px 42px';
  let fontSize = '1.05rem';
  if (o.button_size === 'large') { padding = '22px 52px'; fontSize = '1.15rem'; }
  if (o.button_size === 'xl') { padding = '26px 60px'; fontSize = '1.25rem'; }

  // Formato
  let radius = '100px'; // pill
  if (o.button_shape === 'rounded') radius = '12px';
  if (o.button_shape === 'sharp') radius = '0px';

  // Preenchimento
  let fillStyle = `background:${btnColor};color:#fff;border:none;box-shadow:0 8px 32px rgba(${btnColorRgb},0.35);`;
  if (o.button_fill === 'outline') {
    fillStyle = `background:transparent;color:#fff;border:2px solid ${btnColor};`;
  } else if (o.button_fill === 'gradient') {
    fillStyle = `background:linear-gradient(135deg, ${btnColor}, #8B5CF6);color:#fff;border:none;box-shadow:0 8px 32px rgba(${btnColorRgb},0.35);`;
  }

  return `
    <div style="display:flex;flex-direction:row;align-items:center;gap:24px;margin-top:48px;${align === 'center' ? 'justify-content:center;' : ''}">
      <a href="#" style="display:inline-flex;align-items:center;justify-content:center;padding:${padding};border-radius:${radius};font-weight:700;font-size:${fontSize};text-decoration:none;transition:all 0.3s;${fillStyle};white-space:nowrap">
        ${v.cta_primary}
      </a>
      <a href="#" style="display:inline-flex;align-items:center;padding:12px 24px;font-weight:600;font-size:1rem;color:rgba(255,255,255,0.8);text-decoration:none;white-space:nowrap;transition:color 0.2s" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='rgba(255,255,255,0.8)'">
        ${v.cta_secondary} →
      </a>
    </div>
  `;
}
