/**
 * PITCHFORGE — Background Hero Renderer v2
 * Um único template premium. Personalizável. Funcional.
 */
import { BrandValues } from '@/types/analysis';
import { hexToRgb, applyHighlight, buildNav, buildCtaBlock } from './components';

export function renderPremiumHero(v: BrandValues, photoUrl: string, _heroSystemId: string): string {
  const o = v.live_overrides || {};
  const p = v.color_primary;
  const pRgb = hexToRgb(p);
  const contentAlign = o.content_align || 'left';
  const isCenter = contentAlign === 'center';
  const showLogos = o.show_logos ?? false;
  const showWhatsapp = o.show_whatsapp ?? false;

  // ── Imagem ──────────────────────────────────────────────────
  const imgOpacity = o.image_opacity ?? 0.35;
  let imgFilter = '';
  if (o.image_style === 'cinematic') imgFilter = 'contrast(1.2) brightness(0.85) saturate(1.3)';
  else if (o.image_style === 'blur') imgFilter = 'blur(6px) brightness(0.8)';

  // ── Tipografia ──────────────────────────────────────────────
  let headingFont = "var(--hf)";
  let headingWeight = "900";
  let headingSize = "clamp(2.8rem, 5.5vw, 5rem)";
  let headingLineHeight = "1.05";
  let headingTracking = "-0.03em";

  if (o.typography_style === 'bold') {
    headingSize = "clamp(3.5rem, 7vw, 6.5rem)";
    headingLineHeight = "0.95";
    headingTracking = "-0.05em";
  } else if (o.typography_style === 'elegant') {
    headingFont = "'Playfair Display', Georgia, serif";
    headingWeight = "700";
    headingTracking = "-0.01em";
    headingLineHeight = "1.1";
  }

  // ── Montar HTML ─────────────────────────────────────────────
  const highlightedHeadline = applyHighlight(v.headline, v.headline_highlight, p, o.highlight_style);

  const nav = buildNav(v, v.logo_url);
  const cta = buildCtaBlock(v, contentAlign);

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${v.business_name}</title>
  <link href="https://fonts.googleapis.com/css2?family=${v.font_heading.replace(/ /g, '+')}:wght@400;600;700;800;900&family=${v.font_body.replace(/ /g, '+')}:wght@400;500;600&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --p: ${p};
      --p-rgb: ${pRgb};
      --hf: '${v.font_heading}', system-ui, sans-serif;
      --bf: '${v.font_body}', system-ui, sans-serif;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: var(--bf);
      background: #050505;
      color: #fff;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }

    /* ── Animations ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slowZoom {
      from { transform: scale(1.05); }
      to { transform: scale(1); }
    }
    .anim-1 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.2s both; }
    .anim-2 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.35s both; }
    .anim-3 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.5s both; }
    .anim-4 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.65s both; }
    .anim-5 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.8s both; }

    @keyframes scroll-logos {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    /* ── Grain texture ── */
    .grain {
      position: fixed; inset: 0; pointer-events: none; z-index: 9999;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
      mix-blend-mode: overlay; opacity: 0.6;
    }
  </style>
</head>
<body>
  <div class="grain"></div>

  <!-- Hero Section -->
  <section style="position:relative;min-height:100vh;display:flex;flex-direction:column;overflow:hidden">

    <!-- Background Image -->
    <div style="position:absolute;inset:0;z-index:0">
      <img src="${photoUrl}" alt="" style="width:100%;height:100%;object-fit:cover;opacity:${imgOpacity};${imgFilter ? `filter:${imgFilter};` : ''}animation:slowZoom 20s ease-out both">
      <div style="position:absolute;inset:0;background:linear-gradient(to top, #050505 0%, rgba(5,5,5,0.6) 40%, rgba(5,5,5,0.3) 100%)"></div>
      <div style="position:absolute;inset:0;background:linear-gradient(to right, rgba(5,5,5,${isCenter ? '0.2' : '0.85'}) 0%, rgba(5,5,5,${isCenter ? '0.2' : '0.1'}) 60%, transparent 100%)"></div>
    </div>

    <!-- Nav -->
    ${nav}

    <!-- Content -->
    <div style="flex:1;display:flex;align-items:center;position:relative;z-index:10">
      <div style="max-width:1400px;margin:0 auto;padding:60px 5vw;width:100%;display:flex;flex-direction:column;align-items:${isCenter ? 'center' : 'flex-start'};text-align:${contentAlign}">

        <div class="anim-1" style="display:inline-block;font-size:0.75rem;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${p};margin-bottom:24px;padding:8px 20px;border-radius:100px;border:1px solid rgba(${pRgb},0.3);background:rgba(${pRgb},0.08)">
          ${v.eyebrow}
        </div>

        <h1 class="anim-2" style="font-family:${headingFont};font-size:${headingSize};font-weight:${headingWeight};line-height:${headingLineHeight};letter-spacing:${headingTracking};margin-bottom:24px;max-width:${isCenter ? '900px' : '700px'}">
          ${highlightedHeadline}
        </h1>

        <p class="anim-3" style="font-size:1.15rem;color:rgba(255,255,255,0.7);line-height:1.7;max-width:${isCenter ? '650px' : '550px'};margin:${isCenter ? '0 auto' : '0'}">
          ${v.subheadline}
        </p>

        <div class="anim-4">
          ${cta}
        </div>

        ${showLogos ? `
        <!-- Social Proof Logos -->
        <div class="anim-5" style="width:100%;margin-top:72px;border-top:1px solid rgba(255,255,255,0.06);padding-top:40px;text-align:center">
          <p style="font-size:0.75rem;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.3);margin-bottom:24px">
            Empresas que confiam em nosso trabalho
          </p>
          <div style="overflow:hidden;white-space:nowrap;width:100%;position:relative;-webkit-mask-image:linear-gradient(to right, transparent, black 10%, black 90%, transparent);mask-image:linear-gradient(to right, transparent, black 10%, black 90%, transparent)">
            <div style="display:inline-block;animation:scroll-logos 30s linear infinite">
              ${[
                'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
                'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg',
                'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg'
              ].map(url => `<img src="${url}" style="height:28px;margin:0 40px;opacity:0.4;filter:grayscale(100%) brightness(200%);vertical-align:middle;display:inline-block" alt="Logo" />`).join('')}
              ${[ // Duplica para criar o loop infinito perfeito
                'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
                'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg',
                'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
                'https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg'
              ].map(url => `<img src="${url}" style="height:28px;margin:0 40px;opacity:0.4;filter:grayscale(100%) brightness(200%);vertical-align:middle;display:inline-block" alt="Logo" />`).join('')}
            </div>
          </div>
        </div>
        ` : ''}

      </div>
    </div>
  </section>

  ${showWhatsapp ? `
  <!-- WhatsApp FAB -->
  <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" style="position:fixed;bottom:24px;right:24px;width:60px;height:60px;background-color:#25d366;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(37,211,102,0.4);z-index:9999;transition:all 0.3s cubic-bezier(0.16,1,0.3,1);text-decoration:none" onmouseover="this.style.transform='scale(1.1) translateY(-4px)';this.style.boxShadow='0 12px 28px rgba(37,211,102,0.6)'" onmouseout="this.style.transform='scale(1) translateY(0)';this.style.boxShadow='0 8px 24px rgba(37,211,102,0.4)'">
    <svg width="34" height="34" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.052 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
  </a>
  ` : ''}
</body>
</html>`;
}
