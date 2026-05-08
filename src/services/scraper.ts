import { chromium } from 'playwright';
import type { ScrapedData } from '@/types/analysis';

/**
 * Serviço de scraping v2 — contexto profundo para análise de branding.
 *
 * Além de metadados técnicos, captura:
 *   - Texto real do hero (primeiros elementos visíveis)
 *   - CTAs reais (texto dos botões)
 *   - Serviços/produtos listados
 *   - Depoimentos/provas sociais reais
 *   - Estrutura de navegação
 *   - Paleta de cores CSS dominante
 *   - Fontes detectadas
 *   - Tom de voz do conteúdo
 */
export async function scrapeWebsite(url: string): Promise<ScrapedData> {
  const startTime = Date.now();
  let browser;

  try {
    browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    });

    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    });

    const page = await context.newPage();

    await page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });

    await page.waitForTimeout(2500);

    const loadTimeMs = Date.now() - startTime;

    // ── Extração profunda de conteúdo ──────────────────────────────
    const data = await page.evaluate(() => {
      const title = document.title || '';
      const origin = window.location.origin;
      const allText = document.body?.innerText?.toLowerCase() || '';
      const allLinks = Array.from(document.querySelectorAll('a')).map(a => a.href?.toLowerCase() || '');

      // ── Meta ──
      const metaDesc =
        document.querySelector('meta[name="description"]')?.getAttribute('content') ||
        document.querySelector('meta[property="og:description"]')?.getAttribute('content') ||
        '';

      // ── Headings com contexto ──
      const headings = Array.from(document.querySelectorAll('h1, h2, h3'))
        .slice(0, 12)
        .map(h => h.textContent?.trim() || '')
        .filter(Boolean);

      // ── Texto do hero (fold principal — primeiros 1200 chars visíveis) ──
      const heroEl = document.querySelector('main, [class*="hero"], [class*="banner"], [id*="hero"], section, .container');
      const heroText = (heroEl?.textContent || document.body.textContent || '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 1200);

      // ── CTAs reais (texto dos botões e links de ação) ──
      const ctaEls = Array.from(document.querySelectorAll('button, a[class*="btn"], a[class*="cta"], a[class*="button"], [class*="cta"]'));
      const ctaTexts = [...new Set(
        ctaEls
          .map(el => el.textContent?.trim())
          .filter(t => t && t.length > 1 && t.length < 60)
      )].slice(0, 6) as string[];

      // ── Navegação real ──
      const navTexts = Array.from(document.querySelectorAll('nav a, header a'))
        .map(a => a.textContent?.trim())
        .filter((t): t is string => !!t && t.length > 0 && t.length < 30)
        .slice(0, 8);

      // ── Serviços / produtos (listas e seções relevantes) ──
      const listItems = Array.from(document.querySelectorAll('ul li, ol li, [class*="service"] *, [class*="card"] *'))
        .map(el => el.textContent?.trim())
        .filter((t): t is string => !!t && t.length > 4 && t.length < 80)
        .slice(0, 12);

      // ── Depoimentos / provas sociais ──
      const testimonialEls = Array.from(document.querySelectorAll(
        '[class*="testimonial"], [class*="review"], [class*="depoimento"], blockquote, [class*="quote"]'
      ));
      const testimonials = testimonialEls
        .map(el => el.textContent?.trim().slice(0, 120))
        .filter((t): t is string => !!t && t.length > 10)
        .slice(0, 3);

      // ── Flags básicas ──
      const hasForm =
        document.querySelectorAll('form').length > 0 ||
        document.querySelectorAll('input[type="email"], input[type="tel"]').length > 0;

      const hasWhatsApp =
        allLinks.some(href => href.includes('wa.me') || href.includes('whatsapp')) ||
        allText.includes('whatsapp') ||
        allText.includes('fale pelo whats');

      const ctaKeywords = ['fale conosco','entre em contato','solicite','agende','orçamento','começar','contratar','comprar','saiba mais','contato','clique aqui'];
      const hasCTA = ctaKeywords.some(kw =>
        allText.includes(kw) ||
        Array.from(document.querySelectorAll('button, a')).some(el => el.textContent?.toLowerCase().includes(kw))
      );

      const hasPhoneNumber =
        /(\(?\d{2}\)?\s?\d{4,5}-?\d{4})/.test(allText) ||
        allLinks.some(href => href.startsWith('tel:'));

      const hasAddress =
        allText.includes('rua') || allText.includes('av.') ||
        allText.includes('avenida') || allText.includes('endereço') ||
        allText.includes('localização');

      const textLength = allText.length;
      const imageCount = document.querySelectorAll('img').length;
      const linkCount = document.querySelectorAll('a').length;

      const hasResponsiveMeta =
        !!document.querySelector('meta[name="viewport"]') &&
        document.querySelector('meta[name="viewport"]')?.getAttribute('content')?.includes('width=device-width') === true;

      // ── Logo / favicon ──
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content') || null;
      const appleTouchIcon = document.querySelector('link[rel="apple-touch-icon"]')?.getAttribute('href') || null;
      const favicon = document.querySelector('link[rel="icon"], link[rel="shortcut icon"]')?.getAttribute('href') || null;
      const rawLogoUrl = ogImage || appleTouchIcon || favicon || null;
      let logoUrl: string | null = null;
      if (rawLogoUrl) {
        try { logoUrl = new URL(rawLogoUrl, origin).href; } catch { logoUrl = rawLogoUrl; }
      }

      // ── Cores CSS dominantes (amostragem de elementos chave) ──
      const colorSamples: string[] = [];
      try {
        const keyEls = document.querySelectorAll('button, a, header, nav, h1, [class*="btn"], [class*="cta"]');
        keyEls.forEach(el => {
          const s = window.getComputedStyle(el);
          if (s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)') colorSamples.push(s.backgroundColor);
          if (s.color) colorSamples.push(s.color);
        });
      } catch {}
      // Converte rgb() para hex simples
      const toHex = (rgb: string) => {
        const m = rgb.match(/\d+/g);
        if (!m || m.length < 3) return null;
        return '#' + m.slice(0,3).map(n => parseInt(n).toString(16).padStart(2,'0')).join('');
      };
      const uniqueColors = [...new Set(colorSamples.map(toHex).filter(Boolean))].slice(0, 8) as string[];

      // ── Fontes detectadas ──
      let detectedFonts: string[] = [];
      try {
        const bodyFont = window.getComputedStyle(document.body).fontFamily;
        const h1Font = document.querySelector('h1') ? window.getComputedStyle(document.querySelector('h1')!).fontFamily : '';
        detectedFonts = [bodyFont, h1Font].filter(Boolean).map(f => f.split(',')[0].replace(/['"]/g,'').trim());
      } catch {}

      // ── Theme color ──
      const themeColor = document.querySelector('meta[name="theme-color"]')?.getAttribute('content') || null;

      // ── Palavras-chave do negócio (frequência no texto) ──
      const businessKeywords = allText
        .replace(/[^a-záàâãéêíóôõúç\s]/gi, ' ')
        .split(/\s+/)
        .filter(w => w.length > 5)
        .reduce((acc: Record<string, number>, w) => { acc[w] = (acc[w]||0)+1; return acc; }, {});
      const topKeywords = Object.entries(businessKeywords)
        .sort(([,a],[,b]) => b-a)
        .slice(0, 15)
        .map(([word]) => word);

      return {
        title, metaDesc, headings,
        heroText, ctaTexts, navTexts, listItems, testimonials,
        hasForm, hasWhatsApp, hasCTA, hasPhoneNumber, hasAddress,
        textLength, imageCount, linkCount, hasResponsiveMeta,
        logoUrl, themeColor, uniqueColors, detectedFonts, topKeywords,
      };
    });

    // ── Screenshot (viewport apenas — mais rápido) ──
    let screenshotBase64: string | null = null;
    try {
      const buf = await page.screenshot({ fullPage: false, type: 'jpeg', quality: 75 });
      screenshotBase64 = buf.toString('base64');
    } catch (e) {
      console.warn('[Playwright] Falha no screenshot:', e);
    }

    await browser.close();

    return {
      url,
      title: data.title,
      metaDescription: data.metaDesc,
      headings: data.headings,
      hasForm: data.hasForm,
      hasWhatsApp: data.hasWhatsApp,
      hasCTA: data.hasCTA,
      hasPhoneNumber: data.hasPhoneNumber,
      hasAddress: data.hasAddress,
      textLength: data.textLength,
      imageCount: data.imageCount,
      linkCount: data.linkCount,
      hasResponsiveMeta: data.hasResponsiveMeta,
      screenshotBase64,
      loadTimeMs,
      logoUrl: data.logoUrl,
      themeColor: data.themeColor,
      // Contexto rico (novos campos)
      heroText: data.heroText,
      ctaTexts: data.ctaTexts,
      navTexts: data.navTexts,
      listItems: data.listItems,
      testimonials: data.testimonials,
      uniqueColors: data.uniqueColors,
      detectedFonts: data.detectedFonts,
      topKeywords: data.topKeywords,
    };
  } catch (error) {
    if (browser) { try { await browser.close(); } catch {} }
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
    return {
      url,
      title: '', metaDescription: '', headings: [],
      hasForm: false, hasWhatsApp: false, hasCTA: false,
      hasPhoneNumber: false, hasAddress: false,
      textLength: 0, imageCount: 0, linkCount: 0,
      hasResponsiveMeta: false, screenshotBase64: null,
      loadTimeMs: Date.now() - startTime,
      error: errorMessage,
    };
  }
}
