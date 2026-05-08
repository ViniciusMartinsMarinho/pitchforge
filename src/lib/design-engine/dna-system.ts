import { HeroSystemId } from '@/types/analysis';

export type TemplateDNA = {
  spacingSystem: {
    heroPadding: string;
    gapBase: string;
    navPadding: string;
  };
  typographySystem: {
    headlineTracking: string;
    headlineLineHeight: string;
    bodySize: string;
    eyebrowStyle: string;
  };
  lightingSystem: {
    shadowBase: string;
    glowIntensity: string;
    overlayBlend: string;
  };
  componentStyle: {
    radiusPrimary: string;
    radiusSecondary: string;
    borderWidth: string;
    cardBackdrop: string;
  };
  atmosphereProfile: {
    backgroundVibe: string;
    noiseOpacity: string;
  };
  motionLanguage: {
    easing: string;
    revealDistance: string;
    staggerDelay: string;
  };
};

export const DNA_REGISTRY: Record<HeroSystemId, TemplateDNA> = {
  'saas-floating': {
    spacingSystem: { heroPadding: '100px 5vw', gapBase: '40px', navPadding: '20px 5vw' },
    typographySystem: { headlineTracking: '-0.04em', headlineLineHeight: '1.05', bodySize: '1.15rem', eyebrowStyle: 'pill-soft' },
    lightingSystem: { shadowBase: '0 30px 60px rgba(0,0,0,0.15)', glowIntensity: '0.4', overlayBlend: 'overlay' },
    componentStyle: { radiusPrimary: '16px', radiusSecondary: '12px', borderWidth: '1px', cardBackdrop: 'blur(20px)' },
    atmosphereProfile: { backgroundVibe: 'tech-grid', noiseOpacity: '0.02' },
    motionLanguage: { easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', revealDistance: '40px', staggerDelay: '0.1s' }
  },
  'editorial-minimal': {
    spacingSystem: { heroPadding: '120px 8vw', gapBase: '60px', navPadding: '40px 8vw' },
    typographySystem: { headlineTracking: '-0.02em', headlineLineHeight: '0.98', bodySize: '1.1rem', eyebrowStyle: 'line-above' },
    lightingSystem: { shadowBase: '0 20px 40px rgba(0,0,0,0.08)', glowIntensity: '0.05', overlayBlend: 'normal' },
    componentStyle: { radiusPrimary: '0px', radiusSecondary: '0px', borderWidth: '1px', cardBackdrop: 'none' },
    atmosphereProfile: { backgroundVibe: 'clean-paper', noiseOpacity: '0.04' },
    motionLanguage: { easing: 'cubic-bezier(0.4, 0, 0.2, 1)', revealDistance: '20px', staggerDelay: '0.15s' }
  },
  'interactive-tech': {
    spacingSystem: { heroPadding: '140px 5vw', gapBase: '32px', navPadding: '24px 5vw' },
    typographySystem: { headlineTracking: '-0.05em', headlineLineHeight: '1', bodySize: '1.2rem', eyebrowStyle: 'glowing' },
    lightingSystem: { shadowBase: '0 0 40px rgba(var(--p-rgb),0.3)', glowIntensity: '0.8', overlayBlend: 'screen' },
    componentStyle: { radiusPrimary: '24px', radiusSecondary: '16px', borderWidth: '1px', cardBackdrop: 'blur(30px)' },
    atmosphereProfile: { backgroundVibe: 'radial-mesh', noiseOpacity: '0.05' },
    motionLanguage: { easing: 'cubic-bezier(0.3, 1, 0.3, 1)', revealDistance: '60px', staggerDelay: '0.05s' }
  },
  'dark-cinematic': {
    spacingSystem: { heroPadding: '10vh 5vw 80px', gapBase: '40px', navPadding: '30px 5vw' },
    typographySystem: { headlineTracking: '-0.03em', headlineLineHeight: '1', bodySize: '1.25rem', eyebrowStyle: 'minimal-caps' },
    lightingSystem: { shadowBase: '0 50px 100px rgba(0,0,0,0.8)', glowIntensity: '0.2', overlayBlend: 'multiply' },
    componentStyle: { radiusPrimary: '8px', radiusSecondary: '4px', borderWidth: '0', cardBackdrop: 'blur(10px)' },
    atmosphereProfile: { backgroundVibe: 'vignette-heavy', noiseOpacity: '0.08' },
    motionLanguage: { easing: 'cubic-bezier(0.1, 0.9, 0.2, 1)', revealDistance: '50px', staggerDelay: '0.2s' }
  },
  'product-showcase': {
    spacingSystem: { heroPadding: '80px 5vw 0', gapBase: '48px', navPadding: '20px 5vw' },
    typographySystem: { headlineTracking: '-0.04em', headlineLineHeight: '1.02', bodySize: '1.25rem', eyebrowStyle: 'pill-solid' },
    lightingSystem: { shadowBase: '0 -20px 60px rgba(0,0,0,0.1)', glowIntensity: '0.3', overlayBlend: 'normal' },
    componentStyle: { radiusPrimary: '24px', radiusSecondary: '16px', borderWidth: '1px', cardBackdrop: 'none' },
    atmosphereProfile: { backgroundVibe: 'studio-light', noiseOpacity: '0' },
    motionLanguage: { easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', revealDistance: '30px', staggerDelay: '0.1s' }
  },
  'luxury-corporate': {
    spacingSystem: { heroPadding: '100px 10vw', gapBase: '56px', navPadding: '32px 10vw' },
    typographySystem: { headlineTracking: '-0.01em', headlineLineHeight: '1.1', bodySize: '1.1rem', eyebrowStyle: 'hairline' },
    lightingSystem: { shadowBase: '0 10px 30px rgba(0,0,0,0.05)', glowIntensity: '0.1', overlayBlend: 'normal' },
    componentStyle: { radiusPrimary: '4px', radiusSecondary: '4px', borderWidth: '1px', cardBackdrop: 'blur(10px)' },
    atmosphereProfile: { backgroundVibe: 'soft-marble', noiseOpacity: '0.02' },
    motionLanguage: { easing: 'cubic-bezier(0.4, 0, 0.2, 1)', revealDistance: '15px', staggerDelay: '0.1s' }
  },
  'startup-energy': {
    spacingSystem: { heroPadding: '80px 5vw', gapBase: '24px', navPadding: '16px 5vw' },
    typographySystem: { headlineTracking: '-0.05em', headlineLineHeight: '1.05', bodySize: '1.15rem', eyebrowStyle: 'pill-vibrant' },
    lightingSystem: { shadowBase: '0 20px 50px rgba(0,0,0,0.12)', glowIntensity: '0.5', overlayBlend: 'overlay' },
    componentStyle: { radiusPrimary: '100px', radiusSecondary: '24px', borderWidth: '2px', cardBackdrop: 'none' },
    atmosphereProfile: { backgroundVibe: 'vibrant-mesh', noiseOpacity: '0.03' },
    motionLanguage: { easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', revealDistance: '30px', staggerDelay: '0.08s' }
  },
  'layered-glass': {
    spacingSystem: { heroPadding: '120px 5vw', gapBase: '32px', navPadding: '24px 5vw' },
    typographySystem: { headlineTracking: '-0.03em', headlineLineHeight: '1.05', bodySize: '1.15rem', eyebrowStyle: 'glass-pill' },
    lightingSystem: { shadowBase: '0 30px 60px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.2)', glowIntensity: '0.6', overlayBlend: 'screen' },
    componentStyle: { radiusPrimary: '32px', radiusSecondary: '24px', borderWidth: '1px', cardBackdrop: 'blur(40px)' },
    atmosphereProfile: { backgroundVibe: 'fluid-blur', noiseOpacity: '0.06' },
    motionLanguage: { easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', revealDistance: '40px', staggerDelay: '0.1s' }
  }
};

export function generateDnaCssVars(system: HeroSystemId): string {
  const dna = DNA_REGISTRY[system] || DNA_REGISTRY['saas-floating'];
  return `
    --dna-container-width: 1400px;
    --dna-hero-height: 90vh;

    --dna-spacing-hero: ${dna.spacingSystem.heroPadding};
    --dna-spacing-gap: ${dna.spacingSystem.gapBase};
    --dna-spacing-nav: ${dna.spacingSystem.navPadding};
    
    --dna-typo-tracking: ${dna.typographySystem.headlineTracking};
    --dna-typo-line-height: ${dna.typographySystem.headlineLineHeight};
    --dna-typo-body: ${dna.typographySystem.bodySize};
    
    --dna-shadow-base: ${dna.lightingSystem.shadowBase};
    --dna-glow-intensity: ${dna.lightingSystem.glowIntensity};
    --dna-contrast: 1;
    --dna-saturation: 1;
    
    --dna-radius-primary: ${dna.componentStyle.radiusPrimary};
    --dna-radius-secondary: ${dna.componentStyle.radiusSecondary};
    --dna-border-width: ${dna.componentStyle.borderWidth};
    --dna-backdrop: ${dna.componentStyle.cardBackdrop};
    
    --dna-ease: ${dna.motionLanguage.easing};
    --dna-reveal-dist: ${dna.motionLanguage.revealDistance};

    /* Image Control Defaults */
    --dna-img-blur: 0px;
    --dna-img-brightness: 1;
    --dna-img-zoom: 1;
    --dna-img-vignette: 0;
  `;
}
