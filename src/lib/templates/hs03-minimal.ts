import type { BrandValues } from '@/types/analysis';
import { rgb, fontUrl, hl, GRAIN, BASE_CSS, CX, logoHtml } from './utils';

/**
 * HERO SYSTEM 03 — MINIMAL PREMIUM
 * Inspirado em Vercel / Stripe: Ultra-clean, subtle mesh gradients, tight typography, floating components
 */
export function heroMinimal(v: BrandValues, photo: string): string {
  const p      = v.color_primary;
  const pR     = rgb(p);
  const isDark = v.dark_mode;

  const bg  = isDark ? '#000000' : '#ffffff';
  const tx  = isDark ? '#ffffff' : '#000000';
  const mu  = isDark ? '#888888' : '#666666';
  const bd  = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
  const panelBg = isDark ? 'rgba(20,20,20,0.8)' : 'rgba(255,255,255,0.8)';

  const ctaBg  = isDark ? '#ffffff' : '#000000';
  const ctaTx  = isDark ? '#000000' : '#ffffff';

  const align    = v.art_direction?.composition_align || 'center';
  const isCenter = align === 'center';
  const logo     = logoHtml(v.business_name, isDark?'#fff':'#000', v.font_heading, isDark, v.logo_url);

  const navLinks = (v.nav_links || []).slice(0, 4)
    .map(l => `<a href="#" style="font-size:.85rem;font-weight:500;color:${mu};transition:color .2s">${l}</a>`)
    .join('');

  const badgesHtml = (v.badges || []).slice(0, 2)
    .map(b => `<div style="display:flex;align-items:center;gap:6px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${p}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span style="font-size:.8rem;color:${mu}">${b}</span></div>`)
    .join('');

  const floatUI = `
    <div class="float" style="position:absolute;top:20%;right:-80px;background:${panelBg};backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid ${bd};border-radius:16px;padding:20px;box-shadow:0 20px 40px rgba(0,0,0,0.1);z-index:10;width:240px;animation-delay:-1s">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
        <div style="width:40px;height:40px;border-radius:10px;background:rgba(${pR},0.1);display:flex;align-items:center;justify-content:center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${p}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
        </div>
        <div>
          <div style="font-size:.75rem;font-weight:600;color:${tx}">Performance</div>
          <div style="font-size:.65rem;color:${mu}">+124% boost</div>
        </div>
      </div>
      <div style="width:100%;height:4px;background:${bd};border-radius:4px;overflow:hidden"><div style="width:80%;height:100%;background:${p};border-radius:4px"></div></div>
    </div>
  `;

  let heroSection = '';

  if (isCenter) {
    heroSection = `
      <!-- Subtle Mesh Gradient Background -->
      <div style="position:absolute;top:-20%;left:50%;transform:translateX(-50%);width:100vw;height:800px;background:radial-gradient(ellipse 60% 50% at 50% 0%,rgba(${pR},0.12) 0%,transparent 100%);pointer-events:none;z-index:0"></div>
      
      <div style="${CX}position:relative;z-index:2;padding-top:clamp(80px,12vh,120px);padding-bottom:100px;display:flex;flex-direction:column;align-items:center;text-align:center">
        <div class="reveal" style="display:inline-flex;align-items:center;gap:8px;background:transparent;border:1px solid ${bd};padding:6px 16px;border-radius:100px;margin-bottom:32px">
          <span style="font-size:.7rem;font-weight:600;color:${mu}">Introducing</span>
          <span style="width:1px;height:12px;background:${bd}"></span>
          <span style="font-size:.7rem;font-weight:600;color:${p}">${v.eyebrow} →</span>
        </div>
        
        <h1 class="reveal" style="font-family:var(--hf);font-size:clamp(3.5rem,8vw,6.5rem);font-weight:800;line-height:0.95;letter-spacing:-0.05em;color:${tx};max-width:900px;margin-bottom:24px;animation-delay:0.1s">
          ${hl(v.headline, v.headline_highlight, isDark ? '#fff' : '#000')}
        </h1>
        
        <p class="reveal" style="font-size:1.2rem;color:${mu};line-height:1.6;max-width:600px;margin-bottom:48px;animation-delay:0.2s">${v.subheadline}</p>
        
        <div class="reveal" style="display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:60px;animation-delay:0.3s">
          <a href="#" style="display:inline-flex;align-items:center;justify-content:center;background:${ctaBg};color:${ctaTx};padding:0 32px;height:48px;border-radius:8px;font-weight:600;font-size:.95rem;transition:all .2s;box-shadow:0 4px 14px 0 rgba(0,0,0,0.1)">${v.cta_primary}</a>
          <a href="#" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;color:${tx};border:1px solid ${bd};padding:0 32px;height:48px;border-radius:8px;font-weight:600;font-size:.95rem;transition:all .2s">${v.cta_secondary}</a>
        </div>
        
        <div class="reveal" style="width:100%;max-width:1000px;position:relative;perspective:1000px;animation-delay:0.4s">
          <div style="position:relative;border-radius:24px;overflow:hidden;border:1px solid ${bd};box-shadow:0 30px 60px rgba(0,0,0,0.1);background:${bg};transform:rotateX(5deg) scale(0.95);transform-origin:top center">
            <div style="position:absolute;top:0;left:0;right:0;height:40px;border-bottom:1px solid ${bd};background:rgba(${isDark?'20,20,20':'250,250,250'},0.8);backdrop-filter:blur(10px);display:flex;align-items:center;padding:0 16px;gap:8px;z-index:10">
              <div style="width:12px;height:12px;border-radius:50%;background:#ff5f56"></div>
              <div style="width:12px;height:12px;border-radius:50%;background:#ffbd2e"></div>
              <div style="width:12px;height:12px;border-radius:50%;background:#27c93f"></div>
            </div>
            <img src="${photo}" style="width:100%;height:clamp(300px,45vh,500px);object-fit:cover;opacity:0.9;margin-top:40px">
          </div>
          ${floatUI}
        </div>
      </div>
    `;
  } else {
    heroSection = `
      <div style="position:absolute;top:-20%;right:-10%;width:800px;height:800px;background:radial-gradient(ellipse,rgba(${pR},0.08) 0%,transparent 60%);pointer-events:none;z-index:0"></div>
      
      <div style="${CX}position:relative;z-index:2;display:flex;flex-wrap:wrap;align-items:center;padding-top:clamp(80px,12vh,120px);padding-bottom:100px;gap:60px">
        <div style="flex:1;min-width:320px;max-width:580px">
          <div class="reveal" style="display:inline-flex;align-items:center;gap:8px;background:transparent;border:1px solid ${bd};padding:6px 16px;border-radius:100px;margin-bottom:32px">
            <span style="font-size:.7rem;font-weight:600;color:${mu}">New Feature</span>
            <span style="width:1px;height:12px;background:${bd}"></span>
            <span style="font-size:.7rem;font-weight:600;color:${p}">${v.eyebrow} →</span>
          </div>
          
          <h1 class="reveal" style="font-family:var(--hf);font-size:clamp(3rem,6vw,5rem);font-weight:800;line-height:0.95;letter-spacing:-0.05em;color:${tx};margin-bottom:24px;animation-delay:0.1s">
            ${hl(v.headline, v.headline_highlight, isDark ? '#fff' : '#000')}
          </h1>
          
          <p class="reveal" style="font-size:1.15rem;color:${mu};line-height:1.6;margin-bottom:40px;animation-delay:0.2s">${v.subheadline}</p>
          
          <div class="reveal" style="display:flex;align-items:center;gap:16px;margin-bottom:48px;animation-delay:0.3s">
            <a href="#" style="display:inline-flex;align-items:center;justify-content:center;background:${ctaBg};color:${ctaTx};padding:0 32px;height:48px;border-radius:8px;font-weight:600;font-size:.95rem;transition:all .2s;box-shadow:0 4px 14px 0 rgba(0,0,0,0.1)">${v.cta_primary}</a>
            <a href="#" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;color:${tx};border:1px solid ${bd};padding:0 32px;height:48px;border-radius:8px;font-weight:600;font-size:.95rem;transition:all .2s">${v.cta_secondary}</a>
          </div>
          
          <div class="reveal" style="display:flex;align-items:center;gap:24px;padding-top:32px;border-top:1px solid ${bd};animation-delay:0.4s">
            ${badgesHtml}
          </div>
        </div>
        
        <div class="reveal" style="flex:1;min-width:320px;position:relative;animation-delay:0.2s">
          <div style="position:relative;border-radius:24px;overflow:hidden;border:1px solid ${bd};box-shadow:0 30px 60px rgba(0,0,0,0.1)">
            <img src="${photo}" style="width:100%;height:clamp(400px,60vh,600px);object-fit:cover;filter:contrast(1.05) saturate(1.1)">
            <div style="position:absolute;inset:0;background:linear-gradient(to top,${bg} 0%,transparent 30%);opacity:0.5"></div>
          </div>
          ${floatUI}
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
.grain{position:fixed;inset:0;background-image:${GRAIN};background-repeat:repeat;pointer-events:none;z-index:9999;opacity:${isDark ? 0.3 : 0.15};mix-blend-mode:${isDark ? 'screen' : 'multiply'}}
</style>
</head><body>
<div class="grain"></div>
<nav style="position:relative;z-index:20;border-bottom:1px solid ${bd};background:rgba(${isDark?'0,0,0':'255,255,255'},0.8);backdrop-filter:blur(20px)">
  <div style="${CX}display:flex;align-items:center;justify-content:space-between;height:72px">
    ${logo}
    <div style="display:flex;gap:32px;align-items:center">
      <div style="display:flex;gap:24px;margin-right:16px">${navLinks}</div>
      <a href="#" style="background:${tx};color:${bg};padding:8px 20px;border-radius:6px;font-size:.85rem;font-weight:600">Sign Up</a>
    </div>
  </div>
</nav>
<section style="position:relative;overflow:hidden;min-height:90vh;display:flex;align-items:center">
  ${heroSection}
</section>
</body></html>`;
}
