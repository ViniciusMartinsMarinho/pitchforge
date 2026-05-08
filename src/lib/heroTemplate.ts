import type { BrandValues, HeroSystemId } from '@/types/analysis';
import { renderPremiumHero } from './design-engine/premium-hero-library';

/** Sanitiza valores da marca para nunca gerar HTML quebrado */
function sanitize(raw: BrandValues | undefined): BrandValues {
  const v = raw || {} as BrandValues;
  return {
    business_name:       v.business_name       || 'Empresa',
    eyebrow:             v.eyebrow             || 'Bem-vindo',
    headline:            v.headline            || 'Transforme Seu Negócio',
    headline_highlight:  v.headline_highlight  || '',
    subheadline:         v.subheadline         || 'Soluções profissionais para o seu crescimento.',
    cta_primary:         v.cta_primary         || 'Comece Agora',
    cta_secondary:       v.cta_secondary       || 'Saiba Mais',
    color_primary:       v.color_primary       || '#6366f1',
    color_secondary:     v.color_secondary     || '#8b5cf6',
    color_bg:            v.color_bg            || '#ffffff',
    color_text:          v.color_text          || '#141418',
    font_heading:        v.font_heading        || 'Inter',
    font_body:           v.font_body           || 'Inter',
    dark_mode:           v.dark_mode           ?? true,
    nav_links:           v.nav_links           || ['Home', 'Sobre', 'Serviços', 'Contato'],
    trust_line:          v.trust_line          || 'Mais de 500 clientes satisfeitos',
    stats:               v.stats               || [
      { value: '10+', label: 'Anos de Experiência' },
      { value: '98%', label: 'Satisfação' },
      { value: '500+', label: 'Clientes' },
    ],
    badges:              v.badges              || ['Certificado', 'Premiado'],
    features:            v.features            || [],
    niche_key:           v.niche_key           || 'default',
    template_id:         v.template_id         || 'saas-floating',
    hero_system:         v.hero_system         || 'saas-floating',
    logo_url:            v.logo_url,
    art_direction:       v.art_direction,
    live_overrides:      v.live_overrides,
  };
}

/** Gera o HTML premium do Background Hero */
export function generateHeroCode(
  rawBrand: BrandValues | undefined,
  scraperLogoUrl: string | undefined,
  photoUrl: string,
  heroSystem: HeroSystemId | string,
): string {
  const v = sanitize(rawBrand);

  if (scraperLogoUrl && !v.logo_url) {
    v.logo_url = scraperLogoUrl;
  }

  return renderPremiumHero(v, photoUrl, heroSystem || 'saas-floating');
}
