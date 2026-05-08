import type { BrandValues } from '@/types/analysis';
import { rgb, fontUrl, hl, GRAIN, BASE_CSS, CX, logoHtml } from './utils';

/**
 * HERO SYSTEM 02 — DASHBOARD PREMIUM
 * Inspirado em Vercel/Linear: Dark tech + 3D floating mockups + Blur Reveals
 */
export function heroDashboard(v: BrandValues, photo: string): string {
  const p   = v.color_primary;
  const s   = v.color_secondary || '#8b5cf6';
  const pR  = rgb(p);
  const sR  = rgb(s);

  const bg  = '#050508'; // Super escuro, quase OLED
  const tx  = '#f8fafc';
  const mu  = '#94a3b8';
  const bd  = 'rgba(255,255,255,0.06)';
  const ctaBg = '#ffffff';
  const ctaTx = '#000000';

  const align   = v.art_direction?.composition_align || 'center';
  const isSplit = align === 'split' || align === 'asymmetrical';
  const logo    = logoHtml(v.business_name, p, v.font_heading, true, v.logo_url);

  const navLinks = (v.nav_links || []).slice(0, 4)
    .map(l => `<a href="#" style="font-size:.85rem;font-weight:500;color:${mu};transition:color .2s">${l}</a>`)
    .join('');

  const stat0 = v.stats?.[0];
  const stat1 = v.stats?.[1];

  const floatCard0 = stat0
    ? `<div class="glass-card float" style="position:absolute;bottom:60px;left:-50px;padding:20px 28px;z-index:10;animation-delay:0s"><div style="font-family:var(--hf);font-size:1.8rem;font-weight:900;letter-spacing:-.04em;line-height:1;background:linear-gradient(135deg,#fff,${mu});-webkit-background-clip:text;-webkit-text-fill-color:transparent">${stat0.value}</div><div style="font-size:.65rem;color:${mu};margin-top:6px;text-transform:uppercase;letter-spacing:1px">${stat0.label}</div></div>`
    : '';
  const floatCard1 = stat1
    ? `<div class="glass-card float" style="position:absolute;top:100px;right:-40px;padding:20px 28px;z-index:10;animation-delay:-3s"><div style="font-family:var(--hf);font-size:1.8rem;font-weight:900;letter-spacing:-.04em;line-height:1;background:linear-gradient(135deg,#fff,${mu});-webkit-background-clip:text;-webkit-text-fill-color:transparent">${stat1.value}</div><div style="font-size:.65rem;color:${mu};margin-top:6px;text-transform:uppercase;letter-spacing:1px">${stat1.label}</div></div>`
    : '';

  const ctaBtn = `<a href="#" class="premium-cta"><span style="position:relative;z-index:2">${v.cta_primary}</span><div class="cta-glow"></div></a>`;
  const secBtn = `<a href="#" style="font-size:.9rem;font-weight:600;color:${mu};transition:color .2s">${v.cta_secondary}</a>`;

  let heroSection = '';

  if (isSplit) {
    heroSection = `<div style="${CX}display:flex;flex-wrap:wrap;align-items:center;padding-top:clamp(80px,12vh,140px);gap:60px">
      <div style="flex:1;min-width:320px;position:relative;z-index:2">
        <div class="reveal" style="display:inline-flex;align-items:center;gap:8px;background:rgba(${pR},.1);border:1px solid rgba(${pR},.2);padding:6px 14px 6px 12px;border-radius:100px;font-size:.65rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${p};margin-bottom:32px;animation-delay:0s">
          <span class="live-dot" style="width:6px;height:6px;background:${p};border-radius:50%;box-shadow:0 0 10px ${p}"></span>
          ${v.eyebrow}
        </div>
        <h1 class="reveal" style="font-family:var(--hf);font-size:clamp(3rem,6vw,4.5rem);font-weight:900;line-height:1.02;letter-spacing:-0.05em;margin-bottom:24px;animation-delay:.1s">${hl(v.headline, v.headline_highlight, p)}</h1>
        <p class="reveal" style="font-size:1.1rem;color:${mu};line-height:1.7;max-width:480px;margin-bottom:40px;animation-delay:.2s">${v.subheadline}</p>
        <div class="reveal" style="display:flex;align-items:center;gap:20px;animation-delay:.3s">
          ${ctaBtn}
          ${secBtn}
        </div>
      </div>
      <div class="reveal" style="flex:1.2;min-width:400px;position:relative;z-index:2;padding:40px 30px 60px 0;perspective:1200px;animation-delay:.4s">
        <div class="float" style="border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,.08);border-top:1px solid rgba(255,255,255,.2);box-shadow:0 30px 60px rgba(0,0,0,.6), 0 0 0 1px rgba(${pR},.15);background:#000;transform:rotateY(-12deg) rotateX(8deg) scale(1);transform-style:preserve-3d;transition:transform .5s ease">
          <div style="display:flex;align-items:center;gap:8px;padding:14px 20px;background:rgba(255,255,255,.02);border-bottom:1px solid ${bd}">
            <span style="width:10px;height:10px;border-radius:50%;background:#ff5f57"></span>
            <span style="width:10px;height:10px;border-radius:50%;background:#febc2e"></span>
            <span style="width:10px;height:10px;border-radius:50%;background:#28c840"></span>
          </div>
          <img src="${photo}" style="width:100%;height:420px;object-fit:cover;object-position:center;opacity:.95">
          <div style="position:absolute;inset:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05);pointer-events:none;border-radius:20px"></div>
        </div>
        ${floatCard0}
        ${floatCard1}
      </div>
    </div>`;
  } else {
    heroSection = `<div style="${CX}position:relative;z-index:2;text-align:center;padding-top:clamp(70px,10vh,110px)">
      <div class="reveal" style="display:inline-flex;align-items:center;gap:8px;background:rgba(${pR},.1);border:1px solid rgba(${pR},.2);padding:6px 14px 6px 12px;border-radius:100px;font-size:.65rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${p};margin-bottom:32px;animation-delay:0s">
        <span class="live-dot" style="width:6px;height:6px;background:${p};border-radius:50%;box-shadow:0 0 10px ${p}"></span>
        ${v.eyebrow}
      </div>
      <h1 class="reveal" style="font-family:var(--hf);font-size:clamp(3.5rem,7vw,6rem);font-weight:900;line-height:1.02;letter-spacing:-0.05em;max-width:960px;margin:0 auto 24px;animation-delay:.1s">${hl(v.headline, v.headline_highlight, p)}</h1>
      <p class="reveal" style="font-size:1.15rem;color:${mu};line-height:1.7;max-width:600px;margin:0 auto 40px;animation-delay:.2s">${v.subheadline}</p>
      <div class="reveal" style="display:flex;align-items:center;justify-content:center;gap:20px;margin-bottom:70px;animation-delay:.3s">
        ${ctaBtn}
      </div>
      <div class="reveal" style="position:relative;max-width:1040px;margin:0 auto;perspective:1400px;animation-delay:.4s">
        <div class="float" style="border-radius:20px 20px 0 0;overflow:hidden;border:1px solid rgba(255,255,255,.08);border-top:1px solid rgba(255,255,255,.2);border-bottom:none;box-shadow:0 -10px 40px rgba(${pR},.15), 0 30px 80px rgba(0,0,0,.8);transform:rotateX(6deg) scale(.98);transform-origin:bottom;background:#000">
          <div style="display:flex;align-items:center;gap:8px;padding:14px 20px;background:rgba(255,255,255,.02);border-bottom:1px solid ${bd}">
            <span style="width:10px;height:10px;border-radius:50%;background:#ff5f57"></span>
            <span style="width:10px;height:10px;border-radius:50%;background:#febc2e"></span>
            <span style="width:10px;height:10px;border-radius:50%;background:#28c840"></span>
          </div>
          <img src="${photo}" style="width:100%;height:460px;object-fit:cover;object-position:center top;opacity:.95">
          <div style="position:absolute;bottom:0;left:0;right:0;height:50%;background:linear-gradient(to top,${bg} 0%,transparent 100%);pointer-events:none"></div>
          <div style="position:absolute;inset:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05);pointer-events:none;border-radius:20px 20px 0 0"></div>
        </div>
        ${floatCard0}
        ${floatCard1}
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
:root{--p:${p};--p-rgb:${pR};--s:${s};--s-rgb:${sR};--hf:'${v.font_heading}',system-ui,sans-serif;--bf:'${v.font_body}',system-ui,sans-serif}
body{font-family:var(--bf);background:${bg};color:${tx};overflow-x:hidden}
.grain{position:fixed;inset:0;background-image:${GRAIN};background-repeat:repeat;pointer-events:none;z-index:9999;opacity:.5;mix-blend-mode:screen}
.dot-grid{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:32px 32px;pointer-events:none;mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,black 40%,transparent 80%);-webkit-mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,black 40%,transparent 80%)}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}
.live-dot{animation:pulse 2s infinite}
.glass-card{background:rgba(20,20,25,.6);backdrop-filter:blur(32px);-webkit-backdrop-filter:blur(32px);border:1px solid rgba(255,255,255,.08);border-top:1px solid rgba(255,255,255,.15);border-radius:20px;box-shadow:0 20px 40px rgba(0,0,0,.5), 0 0 0 1px rgba(${pR},.1)}
.premium-cta{position:relative;display:inline-flex;align-items:center;background:${ctaBg};color:${ctaTx};padding:18px 44px;border-radius:12px;font-weight:800;font-size:1rem;transition:all .3s ease;overflow:hidden}
.premium-cta:hover{transform:translateY(-2px)}
.cta-glow{position:absolute;inset:0;background:radial-gradient(circle at center,rgba(${pR},.6) 0%,transparent 100%);opacity:0;transition:opacity .3s ease;z-index:1}
.premium-cta:hover .cta-glow{opacity:1}
</style>
</head><body>
<div class="grain"></div>
<nav style="position:relative;z-index:20;border-bottom:1px solid ${bd};background:rgba(5,5,8,.5);backdrop-filter:blur(24px)">
  <div style="${CX}display:flex;align-items:center;justify-content:space-between;height:72px">
    ${logo}
    <div style="display:flex;align-items:center;gap:36px">${navLinks}</div>
    <a href="#" style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#fff;padding:10px 24px;border-radius:8px;font-size:.85rem;font-weight:700;transition:all .2s">Login</a>
  </div>
</nav>
<section style="position:relative;overflow:hidden;min-height:90vh">
  <div style="position:absolute;inset:0;pointer-events:none">
    <div style="position:absolute;top:-10%;left:50%;transform:translateX(-50%);width:1000px;height:700px;background:radial-gradient(ellipse,rgba(${pR},.18) 0%,transparent 65%);filter:blur(40px)"></div>
    <div style="position:absolute;top:20%;right:-10%;width:600px;height:500px;background:radial-gradient(ellipse,rgba(${sR},.1) 0%,transparent 60%);filter:blur(40px)"></div>
  </div>
  <div class="dot-grid"></div>
  ${heroSection}
</section>
</body></html>`;
}
