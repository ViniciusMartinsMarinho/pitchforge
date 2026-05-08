import type { BrandValues } from '@/types/analysis';
import { rgb, fontUrl, hl, GRAIN, BASE_CSS, CX, logoHtml } from './utils';

/**
 * HERO SYSTEM 05 — CINEMATIC PREMIUM
 * Inspirado em Apple / Framer: Full bleed photo + Massive Glass Panels + Reveal animations
 */
export function heroCinematic(v: BrandValues, photo: string): string {
  const p   = v.color_primary;
  const pR  = rgb(p);
  const mu  = 'rgba(255,255,255,.7)';
  const bd  = 'rgba(255,255,255,.12)';
  const ctaBg = p;
  const ctaTx = '#ffffff';

  const align    = v.art_direction?.composition_align || 'left';
  const isCenter = align === 'center';
  const logo     = logoHtml(v.business_name, p, v.font_heading, true, v.logo_url);

  const navLinks = (v.nav_links || []).slice(0, 4)
    .map(l => `<a href="#" style="font-size:.85rem;font-weight:600;color:${mu};transition:color .2s">${l}</a>`)
    .join('');

  const badgesHtml = (v.badges || []).slice(0, 3)
    .map(b => `<span style="font-size:.75rem;font-weight:700;color:${mu};text-transform:uppercase;letter-spacing:1px">${b}</span>`)
    .join(`<span style="color:${bd}">|</span>`);

  const ctaBtn = `<a href="#" class="premium-cta"><span style="position:relative;z-index:2">${v.cta_primary}</span><div class="cta-glow"></div></a>`;

  let heroSection = '';

  if (isCenter) {
    heroSection = `<div style="flex:1;display:flex;align-items:center;justify-content:center;position:relative;z-index:2;padding:clamp(60px,10vh,100px) 20px;text-align:center">
      <div class="reveal glass-panel" style="max-width:900px;width:100%;padding:60px 40px;border-radius:24px;position:relative;overflow:hidden">
        <div style="position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle at center,rgba(${pR},.15) 0%,transparent 60%);pointer-events:none"></div>
        <div style="position:relative;z-index:2">
          <div style="display:inline-flex;align-items:center;gap:12px;margin-bottom:24px;background:rgba(0,0,0,.4);padding:6px 16px;border-radius:100px;border:1px solid rgba(255,255,255,.1)">
            <span class="live-dot" style="width:6px;height:6px;background:${p};border-radius:50%;box-shadow:0 0 10px ${p}"></span>
            <span style="font-size:.7rem;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:#fff">${v.eyebrow}</span>
          </div>
          <h1 style="font-family:var(--hf);font-size:clamp(3.5rem,7vw,6.5rem);font-weight:900;line-height:1.02;letter-spacing:-0.04em;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.5);margin-bottom:24px">
            ${hl(v.headline, v.headline_highlight, p)}
          </h1>
          <p style="font-size:1.15rem;color:${mu};line-height:1.7;max-width:640px;margin:0 auto 40px">${v.subheadline}</p>
          <div style="display:flex;align-items:center;justify-content:center;gap:16px">
            ${ctaBtn}
          </div>
        </div>
      </div>
    </div>`;
  } else {
    heroSection = `<div style="flex:1;display:flex;align-items:center;position:relative;z-index:2">
      <div style="${CX}width:100%;padding:clamp(60px,10vh,100px) 0">
        <div class="reveal" style="max-width:700px">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px;background:rgba(0,0,0,.4);padding:8px 20px;border-radius:100px;border:1px solid rgba(255,255,255,.1);width:fit-content;backdrop-filter:blur(10px)">
            <span class="live-dot" style="width:6px;height:6px;background:${p};border-radius:50%;box-shadow:0 0 10px ${p}"></span>
            <span style="font-size:.7rem;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:#fff">${v.eyebrow}</span>
          </div>
          <h1 style="font-family:var(--hf);font-size:clamp(3.5rem,7vw,6rem);font-weight:900;line-height:1.03;letter-spacing:-0.04em;color:#fff;text-shadow:0 10px 60px rgba(0,0,0,.8);margin-bottom:24px">
            ${hl(v.headline, v.headline_highlight, p)}
          </h1>
          <p style="font-size:1.2rem;color:${mu};line-height:1.7;max-width:540px;margin-bottom:40px;text-shadow:0 2px 10px rgba(0,0,0,.8)">${v.subheadline}</p>
          <div style="display:flex;align-items:center;gap:20px">
            ${ctaBtn}
            <a href="#" style="font-size:1rem;font-weight:600;color:#fff;text-decoration:underline;text-underline-offset:6px;text-shadow:0 2px 10px rgba(0,0,0,.8)">${v.cta_secondary}</a>
          </div>
        </div>
      </div>
    </div>`;
  }

  return `<!DOCTYPE html><html lang="pt-BR"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${v.business_name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="${fontUrl(v.font_heading, v.font_body)}" rel="stylesheet">
<style>
${BASE_CSS}
:root{--p:${p};--p-rgb:${pR};--hf:'${v.font_heading}',system-ui,sans-serif;--bf:'${v.font_body}',system-ui,sans-serif}
body{font-family:var(--bf);background:#000;color:#fff;overflow-x:hidden}
.grain{position:fixed;inset:0;background-image:${GRAIN};background-repeat:repeat;pointer-events:none;z-index:9999;opacity:.6;mix-blend-mode:overlay}
.vignette{position:absolute;inset:0;background:radial-gradient(ellipse 100% 100% at 50% 50%,transparent 20%,rgba(0,0,0,.8) 100%);pointer-events:none}
.glass-panel{background:rgba(10,10,15,.4);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border:1px solid rgba(255,255,255,.1);border-top:1px solid rgba(255,255,255,.2);box-shadow:0 30px 80px rgba(0,0,0,.8), 0 0 0 1px rgba(${pR},.2)}
.premium-cta{position:relative;display:inline-flex;align-items:center;background:${ctaBg};color:${ctaTx};padding:18px 48px;border-radius:100px;font-weight:800;font-size:1rem;transition:all .3s ease;overflow:hidden;box-shadow:0 10px 40px rgba(${pR},.4)}
.premium-cta:hover{transform:translateY(-2px);box-shadow:0 15px 50px rgba(${pR},.6)}
.cta-glow{position:absolute;inset:0;background:radial-gradient(circle at center,rgba(255,255,255,.3) 0%,transparent 100%);opacity:0;transition:opacity .3s ease;z-index:1}
.premium-cta:hover .cta-glow{opacity:1}
</style>
</head><body>
<div class="grain"></div>
<section style="position:relative;min-height:100vh;display:flex;flex-direction:column;overflow:hidden">
  <img src="${photo}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;animation:ken 10s ease both;pointer-events:none;filter:brightness(0.9) contrast(1.1)">
  <div style="position:absolute;inset:0;background:linear-gradient(105deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.4) 50%,rgba(0,0,0,.2) 100%);pointer-events:none;z-index:1"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.9) 0%,rgba(0,0,0,.2) 40%,transparent 100%);pointer-events:none;z-index:1"></div>
  <div class="vignette" style="z-index:1"></div>
  <div style="position:absolute;bottom:0;left:0;width:800px;height:800px;background:radial-gradient(ellipse,rgba(${pR},.15) 0%,transparent 65%);pointer-events:none;filter:blur(20px);z-index:1"></div>
  <nav style="position:relative;z-index:20;background:rgba(0,0,0,.2);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border-bottom:1px solid ${bd};flex-shrink:0">
    <div style="${CX}display:flex;align-items:center;justify-content:space-between;height:72px">
      ${logo}
      <div style="display:flex;gap:36px">${navLinks}</div>
    </div>
  </nav>
  ${heroSection}
  <div class="reveal" style="position:relative;z-index:2;flex-shrink:0;background:rgba(0,0,0,.4);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border-top:1px solid ${bd};animation-delay:.5s">
    <div style="${CX}padding:20px 0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
      <div style="display:flex;align-items:center;gap:8px">
        <span style="color:#eab308;font-size:1rem;letter-spacing:2px">★★★★★</span>
        <span style="font-size:.85rem;font-weight:600;color:${mu}">${v.trust_line}</span>
      </div>
      <div style="display:flex;gap:24px;flex-wrap:wrap">${badgesHtml}</div>
    </div>
  </div>
</section>
</body></html>`;
}
