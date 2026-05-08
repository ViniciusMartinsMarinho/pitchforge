import type { BrandValues } from '@/types/analysis';
import { rgb, fontUrl, hl, GRAIN, BASE_CSS, CX, logoHtml } from './utils';

/**
 * HERO SYSTEM 01 — EDITORIAL PREMIUM
 * Inspirado em Agências de Elite: Typography oversized, Organic curves, Elegant Spacing, Blur Reveals
 */
export function heroEditorial(v: BrandValues, photo: string): string {
  const p   = v.color_primary;
  const pR  = rgb(p);
  const isDark = v.dark_mode;

  const align    = v.art_direction?.composition_align || 'left';
  const density  = v.art_direction?.visual_density    || 'balanced';
  const uiStyle  = v.art_direction?.ui_components_style || 'bordered-elegant';

  const bg = isDark ? '#08080a' : '#faf9f6';
  const tx = isDark ? '#f4f4f5' : '#0f0f11';
  const mu = isDark ? 'rgba(244,244,245,0.6)' : 'rgba(15,15,17,0.6)';
  const bd = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';

  const ctaBg = isDark ? p : tx;
  const ctaTx = '#ffffff';

  const logo = logoHtml(v.business_name, p, v.font_heading, isDark, v.logo_url);
  const padTop = density === 'airy' ? 'clamp(100px,16vh,180px)' : 'clamp(80px,12vh,140px)';

  const navLinks = (v.nav_links || []).slice(0, 4)
    .map(l => `<a href="#" style="font-size:.85rem;font-weight:500;color:${mu};transition:color .2s">${l}</a>`)
    .join('');

  const stat0 = v.stats?.[0];
  const stat1 = v.stats?.[1];

  const floatCard = (uiStyle === 'glassmorphism' && stat0)
    ? `<div class="float" style="position:absolute;bottom:-40px;left:-40px;background:rgba(${pR},0.15);backdrop-filter:blur(32px);-webkit-backdrop-filter:blur(32px);padding:24px 32px;border-radius:24px;border:1px solid rgba(${pR},0.3);box-shadow:0 20px 40px rgba(0,0,0,0.2);color:${isDark ? '#fff' : tx};z-index:10;animation-delay:-1s"><div style="font-family:var(--hf);font-size:2.2rem;font-weight:800;line-height:1;color:${p}">${stat0.value}</div><div style="font-size:.7rem;text-transform:uppercase;letter-spacing:1px;opacity:0.8;margin-top:6px">${stat0.label}</div></div>`
    : '';

  const floatCard1 = (uiStyle === 'glassmorphism' && stat1)
    ? `<div class="float" style="position:absolute;top:40px;right:-30px;background:${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.8)'};backdrop-filter:blur(32px);-webkit-backdrop-filter:blur(32px);padding:20px 28px;border-radius:20px;border:1px solid ${bd};box-shadow:0 20px 40px rgba(0,0,0,0.1);color:${isDark ? '#fff' : tx};z-index:10;animation-delay:-4s"><div style="font-family:var(--hf);font-size:1.8rem;font-weight:800;line-height:1;color:${p}">${stat1.value}</div><div style="font-size:.65rem;text-transform:uppercase;letter-spacing:1px;opacity:0.8;margin-top:6px">${stat1.label}</div></div>`
    : '';

  const ctaBtn = `<a href="#" class="premium-cta"><span style="position:relative;z-index:2">${v.cta_primary}</span><div class="cta-glow"></div></a>`;

  let heroSection = '';

  if (align === 'split' || align === 'asymmetrical') {
    const textFlex = align === 'asymmetrical' ? '0 0 45%' : '0 0 50%';
    const imgFlex  = align === 'asymmetrical' ? '0 0 55%' : '0 0 50%';
    const h1Size   = align === 'asymmetrical' ? 'clamp(3rem,6vw,5.5rem)' : 'clamp(2.8rem,5vw,5rem)';
    const imgBorderRadius = uiStyle === 'glassmorphism' ? '40px' : '8px';

    heroSection = `
      <div style="position:absolute;top:-10%;left:-10%;width:800px;height:800px;background:radial-gradient(ellipse,rgba(${pR},0.12) 0%,transparent 65%);pointer-events:none;filter:blur(60px);z-index:0"></div>
      
      <div style="${CX}position:relative;z-index:2;display:flex;flex-wrap:wrap;align-items:center;padding-top:${padTop};padding-bottom:100px;gap:60px">
        <div style="flex:${textFlex};min-width:320px">
          <div class="reveal" style="display:inline-flex;align-items:center;gap:12px;background:rgba(${pR},0.1);border:1px solid rgba(${pR},0.3);padding:6px 18px;border-radius:100px;margin-bottom:32px;animation-delay:0s">
            <span class="live-dot" style="width:6px;height:6px;border-radius:50%;background:${p};box-shadow:0 0 10px ${p}"></span>
            <span style="font-size:.65rem;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${p}">${v.eyebrow}</span>
          </div>
          
          <h1 class="reveal" style="font-family:var(--hf);font-size:${h1Size};font-weight:900;line-height:1.02;letter-spacing:-0.04em;color:${tx};margin-bottom:24px;animation-delay:.1s">
            ${hl(v.headline, v.headline_highlight, p)}
          </h1>
          
          <div class="reveal" style="width:40px;height:3px;background:${p};margin-bottom:28px;border-radius:2px;animation-delay:.2s"></div>
          
          <p class="reveal" style="font-size:1.15rem;color:${mu};line-height:1.8;max-width:500px;margin-bottom:48px;animation-delay:.3s">${v.subheadline}</p>
          
          <div class="reveal" style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;margin-bottom:48px;animation-delay:.4s">
            ${ctaBtn}
            <a href="#" style="font-size:1rem;font-weight:600;color:${mu};text-decoration:underline;text-underline-offset:6px;transition:color .2s">${v.cta_secondary}</a>
          </div>
          
          <div class="reveal" style="display:flex;align-items:center;gap:16px;padding-top:28px;border-top:1px solid ${bd};animation-delay:.5s">
            <span style="color:#eab308;font-size:1rem;letter-spacing:2px">★★★★★</span>
            <span style="font-size:.85rem;font-weight:500;color:${mu}">${v.trust_line}</span>
          </div>
        </div>
        
        <div class="reveal" style="flex:${imgFlex};min-width:320px;position:relative;animation-delay:.4s;perspective:1000px">
          <div style="position:relative;border-radius:${imgBorderRadius};overflow:hidden;box-shadow:0 40px 80px rgba(${pR},0.15), 0 10px 30px rgba(0,0,0,0.1);transform:rotateY(-5deg) scale(0.98);transition:transform .5s ease">
            <img src="${photo}" style="width:100%;height:clamp(520px,65vh,740px);object-fit:cover;object-position:center;display:block">
            <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(${pR},0.25) 0%,transparent 60%);mix-blend-mode:multiply;pointer-events:none"></div>
            <div style="position:absolute;inset:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.1);border-radius:${imgBorderRadius};pointer-events:none"></div>
          </div>
          ${floatCard}
          ${floatCard1}
        </div>
      </div>
    `;

  } else if (align === 'center') {
    heroSection = `
      <div style="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:1000px;height:700px;background:radial-gradient(ellipse,rgba(${pR},0.15) 0%,transparent 65%);pointer-events:none;filter:blur(60px);z-index:1"></div>
      
      <div style="${CX}position:relative;z-index:2;text-align:center;padding-top:${padTop};padding-bottom:80px">
        <div class="reveal" style="display:inline-flex;align-items:center;gap:12px;background:rgba(${pR},0.1);border:1px solid rgba(${pR},0.3);padding:6px 20px;border-radius:100px;margin-bottom:36px;animation-delay:0s">
          <span class="live-dot" style="width:6px;height:6px;border-radius:50%;background:${p};box-shadow:0 0 10px ${p}"></span>
          <span style="font-size:.65rem;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${p}">${v.eyebrow}</span>
        </div>
        <h1 class="reveal" style="font-family:var(--hf);font-size:clamp(3.5rem,7vw,6.5rem);font-weight:900;line-height:1.02;letter-spacing:-0.04em;color:${tx};max-width:1000px;margin:0 auto 28px;animation-delay:.1s">
          ${hl(v.headline, v.headline_highlight, p)}
        </h1>
        <p class="reveal" style="font-size:1.2rem;color:${mu};line-height:1.7;max-width:640px;margin:0 auto 48px;animation-delay:.2s">${v.subheadline}</p>
        <div class="reveal" style="display:flex;align-items:center;justify-content:center;gap:20px;flex-wrap:wrap;margin-bottom:80px;animation-delay:.3s">
          ${ctaBtn}
        </div>
        <div class="reveal" style="width:100%;max-width:1200px;margin:0 auto;position:relative;border-radius:32px;overflow:hidden;box-shadow:0 40px 100px rgba(${pR},0.2),0 10px 40px rgba(0,0,0,0.2);animation-delay:.4s;transform:translateY(0);transition:transform .5s ease">
          <img src="${photo}" style="width:100%;height:clamp(400px,50vh,600px);object-fit:cover;border-radius:32px;display:block">
          <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(${pR},0.25) 0%,transparent 60%);mix-blend-mode:multiply;pointer-events:none;border-radius:32px"></div>
          <div style="position:absolute;inset:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.1);border-radius:32px;pointer-events:none"></div>
        </div>
      </div>
    `;

  } else {
    // ─── DEFAULT / FULL BLEED BACKGROUND RIGHT ──────────────────────────
    heroSection = `
      <div style="position:absolute;top:0;right:0;width:55%;height:100%;pointer-events:none;overflow:hidden">
        <div style="position:absolute;inset:0;background:linear-gradient(to right,${bg} 0%,transparent 40%);z-index:2"></div>
        <img src="${photo}" style="width:100%;height:100%;object-fit:cover;object-position:center;animation:ken 12s ease-out both">
        <div style="position:absolute;inset:0;background:linear-gradient(160deg,rgba(${pR},0.25) 0%,transparent 60%);mix-blend-mode:multiply;z-index:3"></div>
      </div>
      
      <div style="position:absolute;top:-10%;left:-10%;width:700px;height:700px;background:radial-gradient(ellipse,rgba(${pR},0.15) 0%,transparent 65%);pointer-events:none;filter:blur(60px);z-index:1"></div>
      
      <div style="${CX}padding-top:${padTop};padding-bottom:120px;position:relative;z-index:10;display:flex">
        <div style="max-width:640px">
          <div class="reveal" style="display:inline-flex;align-items:center;gap:12px;background:rgba(${pR},0.1);border:1px solid rgba(${pR},0.3);padding:6px 20px;border-radius:100px;margin-bottom:36px;animation-delay:0s;backdrop-filter:blur(10px)">
            <span class="live-dot" style="width:6px;height:6px;border-radius:50%;background:${p};box-shadow:0 0 10px ${p}"></span>
            <span style="font-size:.65rem;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${p}">${v.eyebrow}</span>
          </div>
          
          <h1 class="reveal" style="font-family:var(--hf);font-size:clamp(3.5rem,7vw,6.5rem);font-weight:900;line-height:1.02;letter-spacing:-0.04em;color:${tx};margin-bottom:24px;text-shadow:0 10px 40px rgba(0,0,0,0.1);animation-delay:.1s">
            ${hl(v.headline, v.headline_highlight, p)}
          </h1>
          
          <div class="reveal" style="width:60px;height:4px;background:${p};margin-bottom:32px;border-radius:2px;animation-delay:.2s"></div>
          
          <p class="reveal" style="font-size:1.2rem;color:${mu};line-height:1.8;max-width:540px;margin-bottom:48px;animation-delay:.3s">${v.subheadline}</p>
          
          <div class="reveal" style="display:flex;align-items:center;gap:24px;margin-bottom:56px;animation-delay:.4s">
            ${ctaBtn}
          </div>
          
          <div class="reveal" style="display:flex;align-items:center;gap:24px;padding-top:32px;border-top:1px solid ${bd};animation-delay:.5s">
            <div>
              <div style="color:#eab308;font-size:1rem;letter-spacing:2px;margin-bottom:6px">★★★★★</div>
              <div style="font-size:.8rem;font-weight:500;color:${mu}">${v.trust_line}</div>
            </div>
            <div style="display:flex;gap:12px">
            ${(v.badges || []).slice(0, 2).map(b =>
              `<span style="font-size:.7rem;font-weight:700;color:${mu};padding:6px 16px;border:1px solid ${bd};border-radius:100px;background:rgba(${pR},0.05)">${b}</span>`
            ).join('')}
            </div>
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
:root{--p:${p};--p-rgb:${pR};--hf:'${v.font_heading}',Georgia,serif;--bf:'${v.font_body}',system-ui,sans-serif}
body{font-family:var(--bf);background:${bg};color:${tx};overflow-x:hidden}
.grain{position:fixed;inset:0;background-image:${GRAIN};background-repeat:repeat;pointer-events:none;z-index:9999;opacity:${isDark ? 0.5 : 0.2};mix-blend-mode:${isDark ? 'screen' : 'multiply'}}
.premium-cta{position:relative;display:inline-flex;align-items:center;background:${ctaBg};color:${ctaTx};padding:20px 48px;border-radius:100px;font-weight:800;font-size:1.05rem;transition:all .3s ease;overflow:hidden;box-shadow:0 10px 40px rgba(${pR},0.3)}
.premium-cta:hover{transform:translateY(-2px);box-shadow:0 15px 50px rgba(${pR},0.5)}
.cta-glow{position:absolute;inset:0;background:radial-gradient(circle at center,rgba(255,255,255,.3) 0%,transparent 100%);opacity:0;transition:opacity .3s ease;z-index:1}
.premium-cta:hover .cta-glow{opacity:1}
</style>
</head><body>
<div class="grain"></div>
<nav style="position:relative;z-index:20;border-bottom:1px solid ${bd};background:rgba(${isDark?'8,8,10':'250,249,246'},.8);backdrop-filter:blur(24px)">
  <div style="${CX}display:flex;align-items:center;justify-content:space-between;height:80px">
    ${logo}
    <div style="display:flex;gap:36px">${navLinks}</div>
    <a href="#" style="background:transparent;border:1px solid rgba(${pR},0.3);color:${tx};padding:12px 28px;border-radius:100px;font-size:.9rem;font-weight:700;transition:all .2s">Sign In</a>
  </div>
</nav>
<section style="position:relative;overflow:hidden;min-height:90vh;display:flex;align-items:center">
  ${heroSection}
</section>
</body></html>`;
}
