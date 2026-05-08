import type { BrandValues } from '@/types/analysis';
import { rgb, fontUrl, hl, GRAIN, BASE_CSS, CX, logoHtml } from './utils';

/**
 * HERO SYSTEM 04 — AUTHORITY PREMIUM
 * Inspirado em Linear / Palantir: Dense, high-contrast, strict grids, dark elegance, floating metrics
 */
export function heroAuthority(v: BrandValues, photo: string): string {
  const p   = v.color_primary;
  const pR  = rgb(p);
  const bg  = '#060608';
  const tx  = '#f4f4f5';
  const mu  = 'rgba(244,244,245,0.5)';
  const bd  = 'rgba(255,255,255,0.08)';

  // CTA: sempre branco em fundo dark para máximo contraste
  const ctaBg = '#ffffff';
  const ctaTx = '#060608';

  const align   = v.art_direction?.composition_align || 'center';
  const isSplit = align === 'split' || align === 'left' || align === 'asymmetrical';
  const logo    = logoHtml(v.business_name, p, v.font_heading, true, v.logo_url);

  const navLinks = (v.nav_links || []).slice(0, 4)
    .map(l => `<a href="#" style="font-size:.85rem;font-weight:500;color:${mu};transition:color .2s">${l}</a>`)
    .join('');

  // Stats com UI premium
  const statsHtml = (v.stats || []).slice(0, 3).map((s, i) => {
    return `<div class="reveal" style="background:rgba(20,20,24,0.6);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid ${bd};padding:24px 32px;border-radius:16px;flex:1;min-width:180px;animation-delay:0.${5+i}s">
      <div style="font-family:var(--hf);font-size:2.2rem;font-weight:800;line-height:1;margin-bottom:8px;color:${tx}">${s.value}</div>
      <div style="font-size:.7rem;color:${mu};text-transform:uppercase;letter-spacing:1px">${s.label}</div>
    </div>`;
  }).join('');

  const badgesHtml = (v.badges || []).slice(0, 3)
    .map(b => `<span style="font-size:.7rem;font-weight:700;color:${mu};font-family:monospace;letter-spacing:1px;padding:6px 16px;border:1px solid ${bd};border-radius:100px;background:rgba(255,255,255,0.02)">${b}</span>`)
    .join('');

  const ctaBtn = `<a href="#" class="premium-cta"><span style="position:relative;z-index:2">${v.cta_primary}</span><div class="cta-glow"></div></a>`;

  let heroSection = '';

  if (isSplit) {
    heroSection = `
      <div style="${CX}flex:1;display:flex;align-items:center;position:relative;z-index:2;padding:clamp(80px,12vh,140px) 0;gap:64px;flex-wrap:wrap">
        <div style="flex:1;min-width:320px;max-width:680px">
          <div class="reveal" style="display:flex;align-items:center;gap:12px;margin-bottom:32px;animation-delay:0s">
            <div style="width:32px;height:2px;background:${p}"></div>
            <span style="font-size:.7rem;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${p}">${v.eyebrow}</span>
          </div>
          
          <h1 class="reveal" style="font-family:var(--hf);font-size:clamp(3.2rem,6vw,5.5rem);font-weight:800;line-height:1.02;letter-spacing:-0.03em;color:${tx};margin-bottom:24px;animation-delay:0.1s">
            ${hl(v.headline, v.headline_highlight, p)}
          </h1>
          
          <p class="reveal" style="font-size:1.15rem;color:${mu};line-height:1.7;max-width:540px;margin-bottom:48px;animation-delay:0.2s">${v.subheadline}</p>
          
          <div class="reveal" style="display:flex;align-items:center;gap:20px;margin-bottom:56px;animation-delay:0.3s">
            ${ctaBtn}
            <a href="#" style="font-size:.9rem;font-weight:600;color:${mu};text-decoration:underline;text-underline-offset:4px">${v.cta_secondary} →</a>
          </div>
          
          <div class="reveal" style="display:flex;align-items:center;gap:16px;padding-top:32px;border-top:1px solid ${bd};animation-delay:0.4s">
            <span style="color:#eab308;font-size:1rem;letter-spacing:2px">★★★★★</span>
            <span style="font-size:.85rem;color:${mu};font-weight:500">${v.trust_line}</span>
          </div>
        </div>
        
        <div class="reveal" style="flex:1;min-width:320px;position:relative;animation-delay:0.3s">
          <div style="position:relative;border-radius:24px;overflow:hidden;border:1px solid rgba(${pR},0.2);box-shadow:0 30px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05);aspect-ratio:4/3">
            <img src="${photo}" style="width:100%;height:100%;object-fit:cover;object-position:center;filter:contrast(1.1)">
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(6,6,8,0.8) 0%,transparent 50%);z-index:2"></div>
            <div style="position:absolute;bottom:32px;left:32px;right:32px;z-index:3;display:flex;gap:16px">
              ${statsHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    heroSection = `
      <div style="${CX}flex:1;display:flex;align-items:center;justify-content:center;position:relative;z-index:2;padding:clamp(100px,14vh,160px) 0">
        <div style="max-width:900px;width:100%;text-align:center">
          <div class="reveal" style="display:inline-flex;align-items:center;justify-content:center;gap:16px;margin-bottom:36px;animation-delay:0s;border:1px solid ${bd};padding:8px 24px;border-radius:100px;background:rgba(255,255,255,0.03);backdrop-filter:blur(10px)">
            <span style="width:6px;height:6px;border-radius:50%;background:${p};box-shadow:0 0 10px ${p}"></span>
            <span style="font-size:.7rem;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${p}">${v.eyebrow}</span>
          </div>
          
          <h1 class="reveal" style="font-family:var(--hf);font-size:clamp(3.5rem,7vw,6.2rem);font-weight:800;line-height:1.02;letter-spacing:-0.03em;color:${tx};margin-bottom:24px;animation-delay:0.1s">
            ${hl(v.headline, v.headline_highlight, p)}
          </h1>
          
          <p class="reveal" style="font-size:1.2rem;color:${mu};line-height:1.7;max-width:680px;margin:0 auto 48px;animation-delay:0.2s">${v.subheadline}</p>
          
          <div class="reveal" style="display:flex;align-items:center;justify-content:center;gap:20px;margin-bottom:72px;animation-delay:0.3s">
            ${ctaBtn}
            <a href="#" style="font-size:1rem;font-weight:600;color:${mu}">${v.cta_secondary} →</a>
          </div>
          
          <!-- Stats Cards -->
          <div style="display:flex;align-items:center;justify-content:center;gap:24px;flex-wrap:wrap">
            ${statsHtml}
          </div>
        </div>
      </div>
    `;
  }

  return `<!DOCTYPE html><html lang="pt-BR"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${v.business_name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="${fontUrl(v.font_heading, v.font_body)}" rel="stylesheet">
<style>
${BASE_CSS}
:root{--p:${p};--p-rgb:${pR};--hf:'${v.font_heading}',system-ui,sans-serif;--bf:'${v.font_body}',system-ui,sans-serif}
body{font-family:var(--bf);background:${bg};color:${tx};overflow-x:hidden}
.grain{position:fixed;inset:0;background-image:${GRAIN};background-repeat:repeat;pointer-events:none;z-index:9999;opacity:.35;mix-blend-mode:screen}
.premium-cta{position:relative;display:inline-flex;align-items:center;background:${ctaBg};color:${ctaTx};padding:18px 48px;border-radius:100px;font-weight:800;font-size:1rem;transition:all .3s ease;overflow:hidden;box-shadow:0 10px 40px rgba(255,255,255,.1)}
.premium-cta:hover{transform:translateY(-2px);box-shadow:0 15px 50px rgba(255,255,255,.2)}
.cta-glow{position:absolute;inset:0;background:radial-gradient(circle at center,rgba(${pR},.2) 0%,transparent 100%);opacity:0;transition:opacity .3s ease;z-index:1}
.premium-cta:hover .cta-glow{opacity:1}
</style>
</head><body>
<div class="grain"></div>
<nav style="position:relative;z-index:20;border-bottom:1px solid ${bd};background:rgba(6,6,8,0.8);backdrop-filter:blur(24px)">
  <div style="${CX}display:flex;align-items:center;justify-content:space-between;height:80px">
    ${logo}
    <div style="display:flex;gap:36px">${navLinks}</div>
    <a href="#" style="background:transparent;border:1px solid ${bd};color:#fff;padding:12px 28px;border-radius:100px;font-size:.9rem;font-weight:700;transition:all .2s">Contact Sales</a>
  </div>
</nav>
<section style="position:relative;overflow:hidden;min-height:90vh;display:flex;flex-direction:column">
  <!-- Foto de fundo atmosférica (apenas se for center) -->
  ${!isSplit ? `<img src="${photo}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;opacity:.15;mix-blend-mode:luminosity;animation:ken 12s ease-out both;pointer-events:none">` : ''}
  
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse at top,transparent 10%,${bg} 80%);pointer-events:none;z-index:1"></div>
  
  <div style="position:absolute;top:-10%;left:50%;transform:translateX(-50%);width:1000px;height:800px;background:radial-gradient(ellipse,rgba(${pR},0.15) 0%,transparent 60%);pointer-events:none;filter:blur(40px);z-index:1"></div>
  
  <div style="position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(to right,transparent,rgba(${pR},0.5) 50%,transparent);z-index:2"></div>
  
  ${heroSection}
  
  <div style="position:relative;z-index:2;border-top:1px solid ${bd};padding:24px 0;background:rgba(6,6,8,0.7);backdrop-filter:blur(16px);flex-shrink:0">
    <div style="${CX}display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:24px">
      <div style="display:flex;align-items:center;gap:12px">
        <span style="color:#eab308;font-size:1rem;letter-spacing:2px">★★★★★</span>
        <span style="font-size:.85rem;color:${mu};font-weight:500">${v.trust_line}</span>
      </div>
      <div style="display:flex;gap:16px">
        ${badgesHtml}
      </div>
    </div>
  </div>
</section>
</body></html>`;
}
