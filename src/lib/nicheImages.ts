/**
 * PITCHFORGE — Art Direction Engine v4
 * =====================================
 * ...
 */

// ─── TIPOS ────────────────────────────────────────────────────────────────────

export type VisualMood =
  | 'luxury_corporate'
  | 'dark_cinematic'
  | 'editorial_minimal'
  | 'futuristic_tech'
  | 'warm_premium'
  | 'urban_authority'
  | 'soft_wellness'
  | 'deep_luxury';

// ─── POOL DE IMAGENS CURADAS POR MOOD ────────────────────────────────────────
// Cada mood tem 8+ fotos para garantir variedade real
// Todas são fotografias editoriais, não literais/clichês

// Export para uso no LiveEditorModal (client-side)
export const IMAGE_POOL_BY_MOOD: Record<VisualMood, string[]> = {

  luxury_corporate: [
    // Arquitetura de vidro, fachadas geométricas, interiores executivos
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=85&auto=format&fit=crop', // Glass skyscraper looking up
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=85&auto=format&fit=crop', // Modern bright executive office
    'https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=1600&q=85&auto=format&fit=crop', // Lobby premium
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600&q=85&auto=format&fit=crop', // Corporate facade
    'https://images.unsplash.com/photo-1554435517-32344c45b2af?w=1600&q=85&auto=format&fit=crop', // Geometric architecture detail
    'https://images.unsplash.com/photo-1582407947304-fd86f28f598c?w=1600&q=85&auto=format&fit=crop', // Modern conference room
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=85&auto=format&fit=crop', // Premium interior light
    'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1600&q=85&auto=format&fit=crop', // Glass building abstract
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85&auto=format&fit=crop', // Construction steel premium
    'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=1600&q=85&auto=format&fit=crop', // Minimalist executive desk
  ],

  dark_cinematic: [
    // Iluminação dramática, shadows, moody, cinematic depth
    'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1600&q=85&auto=format&fit=crop', // Dark architectural corridor
    'https://images.unsplash.com/photo-1553949345-eb786bb3f7ba?w=1600&q=85&auto=format&fit=crop', // Dramatic light rays
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=85&auto=format&fit=crop', // Dark editorial portrait light
    'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1600&q=85&auto=format&fit=crop', // Dark dramatic interior
    'https://images.unsplash.com/photo-1542401886-65d6c61db217?w=1600&q=85&auto=format&fit=crop', // Moody abstract landscape
    'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1600&q=85&auto=format&fit=crop', // Dark editorial texture
    'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1600&q=85&auto=format&fit=crop', // Dark marble texture
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1600&q=85&auto=format&fit=crop', // Dark abstract editorial
    'https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?w=1600&q=85&auto=format&fit=crop', // Cinematic dark studio
    'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=1600&q=85&auto=format&fit=crop', // Dramatic shadow play
  ],

  editorial_minimal: [
    // Luz natural, espaços brancos, texturas sutis, composição limpa
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85&auto=format&fit=crop', // Minimal white interior
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85&auto=format&fit=crop', // Light architecture facade
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=85&auto=format&fit=crop', // Minimal Scandinavian interior
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=85&auto=format&fit=crop', // Editorial clean living
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=85&auto=format&fit=crop', // Minimal pastel interior
    'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1600&q=85&auto=format&fit=crop', // Clean white studio
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=85&auto=format&fit=crop', // Modern minimal kitchen
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1600&q=85&auto=format&fit=crop', // Light editorial interior
    'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1600&q=85&auto=format&fit=crop', // Minimal living room
    'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1600&q=85&auto=format&fit=crop', // Editorial minimal workspace
  ],

  futuristic_tech: [
    // Abstratos escuros, neon, gradientes vibrantes, tecnológico
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=85&auto=format&fit=crop', // Earth from space
    'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1600&q=85&auto=format&fit=crop', // Purple abstract gradient
    'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1600&q=85&auto=format&fit=crop', // Abstract dark geometry
    'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1600&q=85&auto=format&fit=crop', // Neon purple abstract
    'https://images.unsplash.com/photo-1655635643532-fa9ba2648cbe?w=1600&q=85&auto=format&fit=crop', // AI abstract glowing
    'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1600&q=85&auto=format&fit=crop', // Digital abstract tech
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=85&auto=format&fit=crop', // Circuit board closeup
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1600&q=85&auto=format&fit=crop', // Neon city night
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600&q=85&auto=format&fit=crop', // Modern workspace dark
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&q=85&auto=format&fit=crop', // Matrix digital
  ],

  warm_premium: [
    // Interiores quentes, madeira, luz dourada, confortável mas premium
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=85&auto=format&fit=crop', // Warm luxury living room
    'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1600&q=85&auto=format&fit=crop', // Warm luxury sofa
    'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=85&auto=format&fit=crop', // Warm minimalist interior
    'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1600&q=85&auto=format&fit=crop', // Warm editorial kitchen
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=85&auto=format&fit=crop', // Warm premium bedroom
    'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=1600&q=85&auto=format&fit=crop', // Golden hour window light
    'https://images.unsplash.com/photo-1464082354059-27db6ce50048?w=1600&q=85&auto=format&fit=crop', // Warm candle texture
    'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=1600&q=85&auto=format&fit=crop', // Premium warm cafe
  ],

  urban_authority: [
    // Skylines, perspectivas urbanas, escala, poder
    'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1600&q=85&auto=format&fit=crop', // NYC skyline classic
    'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1600&q=85&auto=format&fit=crop', // City aerial view
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600&q=85&auto=format&fit=crop', // City at dusk
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1600&q=85&auto=format&fit=crop', // Urban canyon perspective
    'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1600&q=85&auto=format&fit=crop', // Urban bridge cinematic
    'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=85&auto=format&fit=crop', // New York street blur
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85&auto=format&fit=crop', // City skyline sunset
    'https://images.unsplash.com/photo-1558618047-f4e80b674df4?w=1600&q=85&auto=format&fit=crop', // Downtown buildings authority
    'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1600&q=85&auto=format&fit=crop', // Modern architecture street
  ],

  soft_wellness: [
    // Luz suave, natureza calma, texturas orgânicas, bem-estar
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&q=85&auto=format&fit=crop', // Spa/wellness neutral
    'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1600&q=85&auto=format&fit=crop', // Soft light linen texture
    'https://images.unsplash.com/photo-1490750967868-88df5691cc0d?w=1600&q=85&auto=format&fit=crop', // Light flower minimal
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&q=85&auto=format&fit=crop', // Soft light product editorial
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1600&q=85&auto=format&fit=crop', // Wellness yoga minimal
    'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1600&q=85&auto=format&fit=crop', // Calm nature light
    'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1600&q=85&auto=format&fit=crop', // Laboratory clean minimal
    'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1600&q=85&auto=format&fit=crop', // Fresh food editorial
    'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1600&q=85&auto=format&fit=crop', // Spa towels editorial
  ],

  deep_luxury: [
    // Mármore, ouro, materiais nobres, profundidade, premium absoluto
    'https://images.unsplash.com/photo-1481026469463-66327c86e544?w=1600&q=85&auto=format&fit=crop', // Geometric marble ceiling
    'https://images.unsplash.com/photo-1606744888344-493238951221?w=1600&q=85&auto=format&fit=crop', // Gold detail editorial
    'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1600&q=85&auto=format&fit=crop', // Luxury interior deep
    'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=1600&q=85&auto=format&fit=crop', // Marble texture rich
    'https://images.unsplash.com/photo-1519974719765-e6559eac2575?w=1600&q=85&auto=format&fit=crop', // Dark luxury hotel
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=85&auto=format&fit=crop', // Luxury hotel lobby
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85&auto=format&fit=crop', // Luxury restaurant plating
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=85&auto=format&fit=crop', // Luxury villa exterior
    'https://images.unsplash.com/photo-1551361415-69c87624334f?w=1600&q=85&auto=format&fit=crop', // Premium watch editorial
    'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=1600&q=85&auto=format&fit=crop', // High-end interior detail
  ],
};

// ─── MOOD ENGINE: Nicho → Mood ────────────────────────────────────────────────
// Cada nicho tem múltiplos moods possíveis para garantir variação

const NICHE_MOODS: Record<string, VisualMood[]> = {
  advocacia:     ['luxury_corporate', 'dark_cinematic', 'urban_authority'],
  contabilidade: ['luxury_corporate', 'editorial_minimal', 'urban_authority'],
  consultoria:   ['luxury_corporate', 'urban_authority', 'dark_cinematic'],
  imobiliaria:   ['urban_authority', 'deep_luxury', 'luxury_corporate'],
  saas:          ['futuristic_tech', 'dark_cinematic', 'editorial_minimal'],
  fintech:       ['futuristic_tech', 'dark_cinematic', 'luxury_corporate'],
  tecnologia:    ['futuristic_tech', 'dark_cinematic', 'editorial_minimal'],
  startup:       ['futuristic_tech', 'editorial_minimal', 'dark_cinematic'],
  automacao:     ['futuristic_tech', 'dark_cinematic', 'luxury_corporate'],
  ecommerce:     ['editorial_minimal', 'futuristic_tech', 'warm_premium'],
  saude:         ['soft_wellness', 'editorial_minimal', 'warm_premium'],
  clinica:       ['soft_wellness', 'editorial_minimal', 'luxury_corporate'],
  estetica:      ['soft_wellness', 'deep_luxury', 'editorial_minimal'],
  psicologia:    ['soft_wellness', 'editorial_minimal', 'warm_premium'],
  odontologia:   ['soft_wellness', 'editorial_minimal', 'luxury_corporate'],
  educacao:      ['editorial_minimal', 'warm_premium', 'luxury_corporate'],
  fitness:       ['dark_cinematic', 'urban_authority', 'futuristic_tech'],
  restaurante:   ['deep_luxury', 'warm_premium', 'dark_cinematic'],
  arquitetura:   ['luxury_corporate', 'deep_luxury', 'editorial_minimal'],
  moda:          ['editorial_minimal', 'deep_luxury', 'dark_cinematic'],
  fotografia:    ['dark_cinematic', 'editorial_minimal', 'luxury_corporate'],
  marketing:     ['futuristic_tech', 'editorial_minimal', 'dark_cinematic'],
  agencia:       ['dark_cinematic', 'futuristic_tech', 'editorial_minimal'],
  default:       ['luxury_corporate', 'editorial_minimal', 'dark_cinematic'],
};

import type { HeroSystemId, ArtDirection } from '@/types/analysis';

// ─── SELEÇÃO DE FOTO ──────────────────────────────────────────────────────────

/**
 * Retorna URL de foto atmosférica.
 *
 * PRIORIDADE DE SELEÇÃO DE MOOD:
 *   1. visual_mood definido pela IA (mais preciso, específico ao posicionamento)
 *   2. visual_weight da IA (dark → moods escuros, light → moods claros)
 *   3. Pool do nicho com randomização por timestamp (fallback)
 */
export function getAtmosphericPhoto(
  nicheKey: string,
  artDirection?: ArtDirection | undefined,
): string {
  let mood: VisualMood;

  // PRIORIDADE 1: mood explícito definido pela IA
  if (artDirection?.visual_mood && IMAGE_POOL_BY_MOOD[artDirection.visual_mood]) {
    mood = artDirection.visual_mood;
  } else {
    // PRIORIDADE 2: mood por visual_weight + nicho
    const moods = NICHE_MOODS[nicheKey] || NICHE_MOODS.default;
    let moodIndex = 0;

    if (artDirection?.visual_weight === 'dark') {
      const darkMoods: VisualMood[] = ['dark_cinematic', 'futuristic_tech', 'deep_luxury'];
      const match = moods.find(m => darkMoods.includes(m));
      moodIndex = match ? moods.indexOf(match) : 0;
    } else if (artDirection?.visual_weight === 'light') {
      const lightMoods: VisualMood[] = ['editorial_minimal', 'soft_wellness', 'warm_premium'];
      const match = moods.find(m => lightMoods.includes(m));
      moodIndex = match ? moods.indexOf(match) : 0;
    } else {
      // PRIORIDADE 3: Randomização controlada por timestamp
      moodIndex = Math.floor(Date.now() / 1000) % moods.length;
    }

    mood = moods[moodIndex];
  }

  const pool = IMAGE_POOL_BY_MOOD[mood];
  // Randomização dentro do pool para garantir variação entre análises
  const photoIndex = Math.floor(Date.now() / 8000) % pool.length;

  return pool[photoIndex];
}

/**
 * Retorna 3 fotos alternativas para o mesmo nicho (para regeneração)
 */
export function getAlternativePhotos(
  nicheKey: string,
  count = 3,
): string[] {
  const moods = NICHE_MOODS[nicheKey] || NICHE_MOODS.default;
  const results: string[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const mood = moods[(i) % moods.length];
    const pool = IMAGE_POOL_BY_MOOD[mood];
    // Offset diferente para cada alternativa
    const photoIndex = Math.floor((now / 10000) + i * 3) % pool.length;
    results.push(pool[photoIndex]);
  }

  return results;
}

// ─── HERO SYSTEM SUGGESTER ────────────────────────────────────────────────────

/** Sugere hero system ideal para o nicho */
export function suggestHeroSystem(nicheKey: string): HeroSystemId {
  const map: Record<string, HeroSystemId> = {
    advocacia:     'dark-cinematic',
    contabilidade: 'luxury-corporate',
    consultoria:   'luxury-corporate',
    imobiliaria:   'luxury-corporate',
    saas:          'saas-floating',
    fintech:       'startup-energy',
    tecnologia:    'interactive-tech',
    startup:       'startup-energy',
    automacao:     'saas-floating',
    ecommerce:     'product-showcase',
    saude:         'editorial-minimal',
    clinica:       'editorial-minimal',
    estetica:      'editorial-minimal',
    psicologia:    'editorial-minimal',
    odontologia:   'editorial-minimal',
    educacao:      'luxury-corporate',
    fitness:       'dark-cinematic',
    restaurante:   'dark-cinematic',
    arquitetura:   'editorial-minimal',
    moda:          'editorial-minimal',
    fotografia:    'dark-cinematic',
    marketing:     'startup-energy',
    agencia:       'startup-energy',
  };
  return map[nicheKey] || 'saas-floating';
}

// ─── MOOD METADATA (para uso nos overlays dos templates) ──────────────────────

export interface MoodConfig {
  overlayColor: string;      // Cor do overlay temático (rgba)
  grainOpacity: number;      // Intensidade do grain (0-1)
  vignetteStrength: string;  // 'light' | 'medium' | 'strong'
  colorTemp: 'cool' | 'warm' | 'neutral';
}

export const MOOD_CONFIG: Record<VisualMood, MoodConfig> = {
  luxury_corporate: {
    overlayColor: 'rgba(10, 10, 20, 0.35)',
    grainOpacity: 0.3,
    vignetteStrength: 'medium',
    colorTemp: 'cool',
  },
  dark_cinematic: {
    overlayColor: 'rgba(0, 0, 0, 0.5)',
    grainOpacity: 0.5,
    vignetteStrength: 'strong',
    colorTemp: 'cool',
  },
  editorial_minimal: {
    overlayColor: 'rgba(255, 255, 255, 0.05)',
    grainOpacity: 0.15,
    vignetteStrength: 'light',
    colorTemp: 'neutral',
  },
  futuristic_tech: {
    overlayColor: 'rgba(88, 28, 135, 0.2)',
    grainOpacity: 0.4,
    vignetteStrength: 'strong',
    colorTemp: 'cool',
  },
  warm_premium: {
    overlayColor: 'rgba(120, 60, 20, 0.15)',
    grainOpacity: 0.2,
    vignetteStrength: 'light',
    colorTemp: 'warm',
  },
  urban_authority: {
    overlayColor: 'rgba(10, 15, 30, 0.4)',
    grainOpacity: 0.35,
    vignetteStrength: 'strong',
    colorTemp: 'cool',
  },
  soft_wellness: {
    overlayColor: 'rgba(255, 240, 230, 0.1)',
    grainOpacity: 0.1,
    vignetteStrength: 'light',
    colorTemp: 'warm',
  },
  deep_luxury: {
    overlayColor: 'rgba(20, 10, 5, 0.35)',
    grainOpacity: 0.4,
    vignetteStrength: 'medium',
    colorTemp: 'warm',
  },
};
