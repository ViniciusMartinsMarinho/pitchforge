'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { generateHeroCode } from '@/lib/heroTemplate';
import type { BrandValues, HeroSystemId } from '@/types/analysis';

const PHOTO_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'corporate', label: 'Corporativo' },
  { id: 'dark', label: 'Cinemático' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'warm', label: 'Premium' },
  { id: 'abstract', label: 'Abstrato' },
] as const;
type PhotoCat = typeof PHOTO_CATEGORIES[number]['id'];

const PHOTO_LIBRARY: { url: string; label: string; cat: PhotoCat }[] = [
  // CORPORATE
  { cat:'corporate', label:'Glass Tower', url:'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&auto=format&fit=crop' },
  { cat:'corporate', label:'Lobby Premium', url:'https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=1200&q=80&auto=format&fit=crop' },
  { cat:'corporate', label:'Office Light', url:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80&auto=format&fit=crop' },
  { cat:'corporate', label:'Conference', url:'https://images.unsplash.com/photo-1582407947304-fd86f28f598c?w=1200&q=80&auto=format&fit=crop' },
  { cat:'corporate', label:'Modern Building', url:'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80&auto=format&fit=crop' },
  { cat:'corporate', label:'Boardroom', url:'https://images.unsplash.com/photo-1505409859467-3a796fd5798a?w=1200&q=80&auto=format&fit=crop' },
  
  // DARK / CINEMATIC
  { cat:'dark', label:'Dark Corridor', url:'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80&auto=format&fit=crop' },
  { cat:'dark', label:'Dramatic', url:'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&q=80&auto=format&fit=crop' },
  { cat:'dark', label:'Fog Forest', url:'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=80&auto=format&fit=crop' },
  { cat:'dark', label:'Smoke Dark', url:'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&q=80&auto=format&fit=crop' },
  { cat:'dark', label:'Night City', url:'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80&auto=format&fit=crop' },
  { cat:'dark', label:'Abstract Dark', url:'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80&auto=format&fit=crop' },

  // MINIMAL
  { cat:'minimal', label:'White Interior', url:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop' },
  { cat:'minimal', label:'Clean Desk', url:'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=1200&q=80&auto=format&fit=crop' },
  { cat:'minimal', label:'Light Studio', url:'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1200&q=80&auto=format&fit=crop' },
  { cat:'minimal', label:'Zen Space', url:'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80&auto=format&fit=crop' },
  { cat:'minimal', label:'Soft Texture', url:'https://images.unsplash.com/photo-1618220179428-22790b46a0eb?w=1200&q=80&auto=format&fit=crop' },
  { cat:'minimal', label:'Minimal Setup', url:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80&auto=format&fit=crop' },

  // WARM / PREMIUM
  { cat:'warm', label:'Warm Living', url:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80&auto=format&fit=crop' },
  { cat:'warm', label:'Wine Ambiance', url:'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80&auto=format&fit=crop' },
  { cat:'warm', label:'Marble Table', url:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80&auto=format&fit=crop' },
  { cat:'warm', label:'Candle Dinner', url:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80&auto=format&fit=crop' },
  { cat:'warm', label:'Coffee Shop', url:'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1200&q=80&auto=format&fit=crop' },
  { cat:'warm', label:'Luxury Hotel', url:'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80&auto=format&fit=crop' },

  // ABSTRACT
  { cat:'abstract', label:'Purple Wave', url:'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1200&q=80&auto=format&fit=crop' },
  { cat:'abstract', label:'Blue Fluid', url:'https://images.unsplash.com/photo-1558591710-4b4a1ae0f7f9?w=1200&q=80&auto=format&fit=crop' },
  { cat:'abstract', label:'Gradient Orb', url:'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80&auto=format&fit=crop' },
  { cat:'abstract', label:'Color Burst', url:'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&q=80&auto=format&fit=crop' },
  { cat:'abstract', label:'Neon Lines', url:'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&q=80&auto=format&fit=crop' },
  { cat:'abstract', label:'3D Shapes', url:'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=1200&q=80&auto=format&fit=crop' },
];

const COLOR_PRESETS = [
  '#7c3aed','#6d28d9','#4f46e5','#2563eb','#0ea5e9','#059669',
  '#d97706','#dc2626','#be185d','#db2777','#0f172a','#18181b',
];

interface Props {
  initialHeroCode: string;
  initialBrandValues: BrandValues;
  initialPhotoUrl: string;
  initialHeroSystem: HeroSystemId;
  businessType: string;
  logoUrl?: string;
  onClose: () => void;
}

export function LiveEditorModal({ initialHeroCode, initialBrandValues, initialPhotoUrl, initialHeroSystem, businessType, logoUrl, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── State ──
  const [activeTab, setActiveTab] = useState<'style'|'image'|'button'>('style');
  const [heroCode, setHeroCode] = useState(initialHeroCode);
  const [isRendering, setIsRendering] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);
  const [pickerCat, setPickerCat] = useState<PhotoCat | 'unsplash'>('all');
  
  // Unsplash State
  const [unsplashQuery, setUnsplashQuery] = useState('');
  const [unsplashResults, setUnsplashResults] = useState<{url: string, label: string}[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Estilo
  const [accentColor, setAccentColor] = useState(initialBrandValues.color_primary || '#6366f1');
  const [typographyStyle, setTypographyStyle] = useState<'clean'|'bold'|'elegant'>('clean');
  const [highlightStyle, setHighlightStyle] = useState<'color'|'gradient'|'outline'|'none'>('color');
  const [contentAlign, setContentAlign] = useState<'left'|'center'>('left');
  const [showLogos, setShowLogos] = useState(initialBrandValues.live_overrides?.show_logos ?? false);
  const [showWhatsapp, setShowWhatsapp] = useState(initialBrandValues.live_overrides?.show_whatsapp ?? false);

  // Imagem
  const [currentPhoto, setCurrentPhoto] = useState(initialPhotoUrl);
  const [currentLogo, setCurrentLogo] = useState(logoUrl || '');
  const [imageOpacity, setImageOpacity] = useState(0.35);
  const [imageStyle, setImageStyle] = useState<'natural'|'cinematic'|'blur'>('natural');


  // Botão
  const [buttonColor, setButtonColor] = useState('');
  const [buttonShape, setButtonShape] = useState<'pill'|'rounded'|'sharp'>('pill');
  const [buttonFill, setButtonFill] = useState<'solid'|'outline'|'gradient'>('solid');
  const [buttonSize, setButtonSize] = useState<'normal'|'large'|'xl'>('normal');

  // ── Regenerate ──
  const regenerate = useCallback(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setIsRendering(true);
    debounceRef.current = setTimeout(() => {
      try {
        const brand: BrandValues = {
          ...initialBrandValues,
          color_primary: accentColor,
          live_overrides: {
            button_color: buttonColor || accentColor,
            typography_style: typographyStyle,
            headline_highlight_style: highlightStyle,
            content_align: contentAlign,
            image_opacity: imageOpacity,
            image_style: imageStyle,
            button_shape: buttonShape,
            button_fill: buttonFill,
            button_size: buttonSize,
            show_logos: showLogos,
            show_whatsapp: showWhatsapp,
          }
        };
        setHeroCode(generateHeroCode(brand, currentLogo, currentPhoto, initialHeroSystem));
      } catch (e) { console.error('LiveEditor: erro', e); }
      finally { setIsRendering(false); }
    }, 150);
  }, [initialBrandValues, accentColor, buttonColor, typographyStyle, highlightStyle, contentAlign, imageOpacity, imageStyle, buttonShape, buttonFill, buttonSize, currentPhoto, currentLogo, initialHeroSystem]);

  useEffect(() => { regenerate(); }, [regenerate]);
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [onClose]);

  const handleCopy = () => { navigator.clipboard.writeText(heroCode); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const handleOpen = () => { const b = new Blob([heroCode], { type: 'text/html' }); window.open(URL.createObjectURL(b), '_blank'); };
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'logo'|'photo') => {
    const f = e.target.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => { const d = ev.target?.result as string; target === 'logo' ? setCurrentLogo(d) : setCurrentPhoto(d); };
    r.readAsDataURL(f);
  };

  // ── Render Helpers ──
  const Btn = ({ active, onClick, children, style }: { active: boolean; onClick: () => void; children: React.ReactNode; style?: React.CSSProperties }) => (
    <button onClick={onClick} style={{ height: 36, borderRadius: 8, fontSize: 12, fontWeight: 600, border: active ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.06)', background: active ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.03)', color: active ? '#fff' : 'rgba(255,255,255,0.4)', cursor: 'pointer', transition: 'all 0.2s', flex: 1, ...style }}>{children}</button>
  );

  const Label = ({ children }: { children: React.ReactNode }) => (
    <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase' as const, color: 'rgba(255,255,255,0.3)', marginBottom: 12 }}>{children}</div>
  );

  const Slider = ({ label, value, min, max, step, onChange, display }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; display?: string }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', width: 70 }}>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(parseFloat(e.target.value))} style={{ flex: 1, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.1)', WebkitAppearance: 'none', cursor: 'pointer' }} />
      {display && <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', minWidth: 30, textAlign: 'right' as const }}>{display}</span>}
    </div>
  );

  const searchUnsplash = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!unsplashQuery.trim()) return;
    setIsSearching(true);
    setPickerCat('unsplash');
    try {
      const key = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;
      if (!key) {
        alert("Para usar a busca, adicione a chave NEXT_PUBLIC_UNSPLASH_ACCESS_KEY no arquivo .env.local (Crie uma conta gratuita em Unsplash Developers).");
        setIsSearching(false);
        return;
      }
      const res = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(unsplashQuery)}&per_page=30&orientation=landscape`, {
        headers: { Authorization: `Client-ID ${key}` }
      });
      const data = await res.json();
      if (data.results) {
        setUnsplashResults(data.results.map((r: any) => ({
          url: r.urls.regular,
          label: r.user.name
        })));
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao buscar no Unsplash.");
    } finally {
      setIsSearching(false);
    }
  };

  // ── Photo Picker Modal ──
  const PhotoPickerModal = () => (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(16px)', zIndex: 2000, display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.2s ease' }}>
      {/* Header com Busca */}
      <div style={{ padding: '20px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexShrink: 0 }}>
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', margin: 0 }}>Biblioteca de Fotos</h3>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', margin: '4px 0 0' }}>Curadoria Premium ou Busca Global</p>
        </div>
        
        <form onSubmit={searchUnsplash} style={{ flex: 1, maxWidth: 400, position: 'relative' }}>
          <input 
            type="text" 
            placeholder="Buscar no Unsplash (ex: office, neon, fitness)..." 
            value={unsplashQuery}
            onChange={e => setUnsplashQuery(e.target.value)}
            style={{ width: '100%', height: 40, borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.5)', padding: '0 40px 0 16px', color: '#fff', fontSize: 13, outline: 'none' }}
          />
          <button type="submit" disabled={isSearching} style={{ position: 'absolute', right: 4, top: 4, bottom: 4, width: 32, borderRadius: 6, background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {isSearching ? <span style={{ fontSize: 10 }}>...</span> : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>}
          </button>
        </form>

        <button onClick={() => setShowPhotoPicker(false)} style={{ width: 36, height: 36, borderRadius: 8, border: 'none', background: 'rgba(255,255,255,0.06)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      {/* Category Tabs */}
      <div style={{ padding: '16px 32px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: 8, flexShrink: 0, flexWrap: 'wrap' }}>
        {PHOTO_CATEGORIES.map(cat => (
          <button key={cat.id} onClick={() => setPickerCat(cat.id)} style={{ padding: '10px 22px', borderRadius: 100, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: pickerCat === cat.id ? '#fff' : 'rgba(255,255,255,0.06)', color: pickerCat === cat.id ? '#000' : 'rgba(255,255,255,0.5)' }}>
            {cat.label}
          </button>
        ))}
        {unsplashResults.length > 0 && (
          <button onClick={() => setPickerCat('unsplash')} style={{ padding: '10px 22px', borderRadius: 100, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: pickerCat === 'unsplash' ? '#10b981' : 'rgba(16, 185, 129, 0.1)', color: pickerCat === 'unsplash' ? '#fff' : '#10b981', marginLeft: 'auto' }}>
            Resultados da Busca
          </button>
        )}
      </div>

      {/* Photo Grid */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 32 }}>
        {pickerCat === 'unsplash' && unsplashResults.length === 0 && !isSearching && (
          <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', marginTop: 40 }}>Use a barra de busca acima para procurar milhões de imagens gratuitas.</div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {(pickerCat === 'unsplash' ? unsplashResults : PHOTO_LIBRARY.filter(p => pickerCat === 'all' || p.cat === pickerCat)).map(p => (
            <button
              key={p.url}
              onClick={() => { setCurrentPhoto(p.url); setShowPhotoPicker(false); }}
              style={{ padding: 0, border: currentPhoto === p.url ? '3px solid #fff' : '3px solid transparent', borderRadius: 12, overflow: 'hidden', cursor: 'pointer', aspectRatio: '16/10', background: '#111', position: 'relative', transition: 'all 0.2s', boxShadow: currentPhoto === p.url ? '0 0 0 2px rgba(255,255,255,0.3)' : 'none' }}
            >
              <img src={p.url} alt={p.label} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; }}
              />
              {/* Label overlay */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 12px 10px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>{p.label}</span>
                {currentPhoto === p.url && <span style={{ fontSize: 10, fontWeight: 700, color: '#fff', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: 100 }}>✓ Ativa</span>}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: '16px 32px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
          {pickerCat === 'unsplash' ? `${unsplashResults.length} resultados encontrados` : `${PHOTO_LIBRARY.filter(p => pickerCat === 'all' || p.cat === pickerCat).length} fotos disponíveis`}
        </span>
        <button onClick={() => setShowPhotoPicker(false)} style={{ height: 40, padding: '0 24px', borderRadius: 8, background: '#fff', color: '#000', border: 'none', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Confirmar Seleção</button>
      </div>
    </div>
  );

  return (
    <div ref={overlayRef} onClick={e => { if (e.target === overlayRef.current) onClose(); }} className="live-editor-overlay">
      {showPhotoPicker && <PhotoPickerModal />}
      <div className="live-editor-shell">

        {/* Header */}
        <div className="live-editor-header">
          <div className="live-editor-header-left">
            <span className="live-badge">⚡ EDITOR AO VIVO</span>
            <div><h2 className="live-editor-title">Live Design Editor</h2><p className="live-editor-sub">{businessType}</p></div>
          </div>
          <div className="live-editor-header-actions">
            <button onClick={handleOpen} className="live-btn-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              Nova aba
            </button>
            <button onClick={handleCopy} className="live-btn-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              {copied ? '✓ Copiado!' : 'Copiar HTML'}
            </button>
            <button onClick={onClose} className="live-btn-close" title="Fechar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="live-editor-body">

          {/* Panel */}
          <div className="live-controls-panel" style={{ padding: 0, display: 'flex', flexDirection: 'column', background: '#09090b', borderRight: '1px solid rgba(255,255,255,0.05)', fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>

            {/* Tabs */}
            <div style={{ display: 'flex', padding: 8, gap: 4, background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              {([['style','🎨 Estilo'],['image','🖼️ Imagem'],['button','🔘 Botão']] as const).map(([id, label]) => (
                <button key={id} onClick={() => setActiveTab(id as any)} style={{ flex: 1, height: 36, borderRadius: 6, fontSize: 11, fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: activeTab === id ? 'rgba(255,255,255,0.1)' : 'transparent', color: activeTab === id ? '#fff' : 'rgba(255,255,255,0.4)' }}>{label}</button>
              ))}
            </div>

            {/* Tab Content */}
            <div style={{ padding: 24, overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 28 }}>

              {/* ── ESTILO ── */}
              {activeTab === 'style' && <>
                <div>
                  <Label>Cor Primária</Label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: accentColor, position: 'relative', overflow: 'hidden', border: '2px solid rgba(255,255,255,0.1)', cursor: 'pointer', flexShrink: 0 }}>
                      <input type="color" value={accentColor} onChange={e => setAccentColor(e.target.value)} style={{ position: 'absolute', inset: -5, width: '150%', height: '150%', cursor: 'pointer', opacity: 0 }} />
                    </div>
                    <span style={{ fontSize: 13, fontFamily: 'monospace', color: 'rgba(255,255,255,0.5)' }}>{accentColor.toUpperCase()}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 6 }}>
                    {COLOR_PRESETS.map(c => (
                      <button key={c} onClick={() => setAccentColor(c)} style={{ width: '100%', aspectRatio: '1', borderRadius: 8, background: c, border: accentColor === c ? '2px solid #fff' : '2px solid transparent', cursor: 'pointer', transition: 'all 0.2s' }} />
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Tipografia</Label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
                    <Btn active={typographyStyle==='clean'} onClick={() => setTypographyStyle('clean')}>Clean</Btn>
                    <Btn active={typographyStyle==='bold'} onClick={() => setTypographyStyle('bold')}>Bold</Btn>
                    <Btn active={typographyStyle==='elegant'} onClick={() => setTypographyStyle('elegant')}>Elegante</Btn>
                  </div>
                </div>

                <div>
                  <Label>Destaque do Título</Label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                    <Btn active={highlightStyle==='color'} onClick={() => setHighlightStyle('color')}>Cor</Btn>
                    <Btn active={highlightStyle==='gradient'} onClick={() => setHighlightStyle('gradient')}>Gradiente</Btn>
                    <Btn active={highlightStyle==='outline'} onClick={() => setHighlightStyle('outline')}>Outline</Btn>
                    <Btn active={highlightStyle==='none'} onClick={() => setHighlightStyle('none')}>Nenhum</Btn>
                  </div>
                </div>

                <div>
                  <Label>Alinhamento</Label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                    <Btn active={contentAlign==='left'} onClick={() => setContentAlign('left')}>← Esquerda</Btn>
                    <Btn active={contentAlign==='center'} onClick={() => setContentAlign('center')}>Centro</Btn>
                  </div>
                </div>

                <div>
                  <Label>Componentes Extras</Label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s' }}>
                      <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>Marcas / Social Proof</span>
                      <div style={{ position: 'relative', width: 40, height: 22, background: showLogos ? accentColor : 'rgba(255,255,255,0.1)', borderRadius: 20, transition: 'all 0.3s ease' }}>
                        <div style={{ position: 'absolute', top: 3, left: showLogos ? 21 : 3, width: 16, height: 16, background: '#fff', borderRadius: '50%', transition: 'all 0.3s ease', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} />
                      </div>
                      <input type="checkbox" checked={showLogos} onChange={e => setShowLogos(e.target.checked)} style={{ display: 'none' }} />
                    </label>

                    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.052 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                        <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>Botão Flutuante (WhatsApp)</span>
                      </div>
                      <div style={{ position: 'relative', width: 40, height: 22, background: showWhatsapp ? '#25D366' : 'rgba(255,255,255,0.1)', borderRadius: 20, transition: 'all 0.3s ease' }}>
                        <div style={{ position: 'absolute', top: 3, left: showWhatsapp ? 21 : 3, width: 16, height: 16, background: '#fff', borderRadius: '50%', transition: 'all 0.3s ease', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} />
                      </div>
                      <input type="checkbox" checked={showWhatsapp} onChange={e => setShowWhatsapp(e.target.checked)} style={{ display: 'none' }} />
                    </label>
                  </div>
                </div>
              </>}

              {/* ── IMAGEM ── */}
              {activeTab === 'image' && <>
                <div>
                  <Label>Estilo da Imagem</Label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
                    <Btn active={imageStyle==='natural'} onClick={() => setImageStyle('natural')}>Natural</Btn>
                    <Btn active={imageStyle==='cinematic'} onClick={() => setImageStyle('cinematic')}>Cinema</Btn>
                    <Btn active={imageStyle==='blur'} onClick={() => setImageStyle('blur')}>Desfocado</Btn>
                  </div>
                </div>

                <div>
                  <Label>Opacidade</Label>
                  <Slider label="Intensidade" value={imageOpacity} min={0.1} max={0.8} step={0.05} onChange={setImageOpacity} display={`${Math.round(imageOpacity * 100)}%`} />
                </div>

                <div>
                  <Label>Upload</Label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 56, borderRadius: 8, border: '1px dashed rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.02)', color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: 500, cursor: 'pointer' }}>
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => handleUpload(e, 'photo')} />📷 Foto de Fundo
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 56, borderRadius: 8, border: '1px dashed rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.02)', color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: 500, cursor: 'pointer' }}>
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => handleUpload(e, 'logo')} />🏷️ Logo
                    </label>
                  </div>
                </div>

                <div>
                  <Label>Foto de Fundo</Label>
                  {/* Preview da foto atual + botão abrir galeria */}
                  <div style={{ position: 'relative', borderRadius: 10, overflow: 'hidden', aspectRatio: '16/9', background: '#111', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.08)' }} onClick={() => setShowPhotoPicker(true)}>
                    {currentPhoto && <img src={currentPhoto} alt="Foto atual" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: 0, transition: 'opacity 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                      onMouseLeave={e => (e.currentTarget.style.opacity = '0')}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>Trocar foto</span>
                    </div>
                  </div>
                  <button onClick={() => setShowPhotoPicker(true)} style={{ marginTop: 10, width: '100%', height: 40, borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.2s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.08)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)'; }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    Abrir Biblioteca de Fotos
                  </button>
                </div>
              </>}

              {/* ── BOTÃO ── */}
              {activeTab === 'button' && <>
                <div>
                  <Label>Cor do Botão</Label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: buttonColor || accentColor, position: 'relative', overflow: 'hidden', border: '2px solid rgba(255,255,255,0.1)', cursor: 'pointer', flexShrink: 0 }}>
                      <input type="color" value={buttonColor || accentColor} onChange={e => setButtonColor(e.target.value)} style={{ position: 'absolute', inset: -5, width: '150%', height: '150%', cursor: 'pointer', opacity: 0 }} />
                    </div>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Independente da cor primária</span>
                  </div>
                  <button onClick={() => setButtonColor('')} style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Resetar para cor primária</button>
                </div>

                <div>
                  <Label>Formato</Label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
                    <Btn active={buttonShape==='pill'} onClick={() => setButtonShape('pill')}>Pílula</Btn>
                    <Btn active={buttonShape==='rounded'} onClick={() => setButtonShape('rounded')}>Arredondado</Btn>
                    <Btn active={buttonShape==='sharp'} onClick={() => setButtonShape('sharp')}>Reto</Btn>
                  </div>
                </div>

                <div>
                  <Label>Preenchimento</Label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
                    <Btn active={buttonFill==='solid'} onClick={() => setButtonFill('solid')}>Sólido</Btn>
                    <Btn active={buttonFill==='outline'} onClick={() => setButtonFill('outline')}>Outline</Btn>
                    <Btn active={buttonFill==='gradient'} onClick={() => setButtonFill('gradient')}>Gradiente</Btn>
                  </div>
                </div>

                <div>
                  <Label>Tamanho</Label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
                    <Btn active={buttonSize==='normal'} onClick={() => setButtonSize('normal')}>Normal</Btn>
                    <Btn active={buttonSize==='large'} onClick={() => setButtonSize('large')}>Grande</Btn>
                    <Btn active={buttonSize==='xl'} onClick={() => setButtonSize('xl')}>Gigante</Btn>
                  </div>
                </div>
              </>}
            </div>
          </div>

          {/* Preview */}
          <div className="live-preview-area">
            <div className="live-browser-bar">
              <div className="browser-dots"><span className="dot red"/><span className="dot yellow"/><span className="dot green"/></div>
              <div className="browser-url">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                redesign.pitchforge.live
              </div>
              {isRendering && <span className="live-rendering-badge">Atualizando...</span>}
            </div>
            <div className="live-iframe-wrapper" style={{ opacity: isRendering ? 0.7 : 1, transition: 'opacity .15s' }}>
              <iframe key={heroCode.substring(0, 80)} srcDoc={heroCode} title="Live Preview" className="live-iframe" sandbox="allow-same-origin allow-scripts" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="live-editor-footer">
          <span className="live-footer-note">🎨 Edições aplicadas ao vivo — HTML/CSS gerado e pronto para entrega</span>
          <button onClick={handleCopy} className="live-btn-primary">{copied ? '✓ Código Copiado!' : 'Exportar HTML Final'}</button>
        </div>
      </div>
    </div>
  );
}

// ── Styles ──
const styles = `
  .live-editor-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(8px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeIn 0.3s ease; }
  .live-editor-shell { background: #09090b; width: 100%; height: 100%; max-width: 1600px; max-height: 900px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 40px 100px rgba(0,0,0,0.5); }
  
  .live-editor-header { padding: 16px 24px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.02); }
  .live-editor-header-left { display: flex; align-items: center; gap: 16px; }
  .live-badge { font-size: 9px; font-weight: 800; padding: 4px 8px; background: #6366f1; color: #fff; border-radius: 4px; letter-spacing: 0.5px; }
  .live-editor-title { font-size: 16px; font-weight: 700; color: #fff; margin: 0; }
  .live-editor-sub { font-size: 11px; color: rgba(255,255,255,0.4); margin: 0; }
  
  .live-editor-header-actions { display: flex; gap: 8px; }
  .live-btn-secondary { height: 36px; padding: 0 16px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05); color: #fff; font-size: 12px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.2s; }
  .live-btn-secondary:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.2); }
  .live-btn-close { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border-radius: 8px; border: none; background: transparent; color: rgba(255,255,255,0.3); cursor: pointer; transition: all 0.2s; }
  .live-btn-close:hover { background: rgba(255,0,0,0.1); color: #ff4444; }

  .live-editor-body { flex: 1; display: grid; grid-template-columns: 360px 1fr; overflow: hidden; }
  .live-controls-panel { height: 100%; overflow: hidden; }
  
  .live-preview-area { background: #111; display: flex; flex-direction: column; padding: 24px; position: relative; }
  .live-browser-bar { height: 40px; background: #18181b; border-radius: 10px 10px 0 0; border: 1px solid rgba(255,255,255,0.05); border-bottom: none; display: flex; align-items: center; padding: 0 16px; gap: 16px; }
  .browser-dots { display: flex; gap: 6px; }
  .dot { width: 9px; height: 9px; border-radius: 50%; }
  .dot.red { background: #ff5f56; }
  .dot.yellow { background: #ffbd2e; }
  .dot.green { background: #27c93f; }
  .browser-url { flex: 1; height: 24px; background: #09090b; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 11px; color: rgba(255,255,255,0.3); gap: 8px; }
  .live-rendering-badge { font-size: 10px; color: #6366f1; font-weight: 600; animation: pulse 2s infinite; }

  .live-iframe-wrapper { flex: 1; background: #fff; border: 1px solid rgba(255,255,255,0.05); border-radius: 0 0 10px 10px; overflow: hidden; position: relative; box-shadow: 0 20px 50px rgba(0,0,0,0.3); }
  .live-iframe { width: 100%; height: 100%; border: none; }

  .live-editor-footer { padding: 16px 24px; border-top: 1px solid rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.01); }
  .live-footer-note { font-size: 11px; color: rgba(255,255,255,0.3); }
  .live-btn-primary { height: 42px; padding: 0 24px; border-radius: 10px; background: #6366f1; color: #fff; border: none; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s; box-shadow: 0 8px 20px rgba(99,102,241,0.3); }
  .live-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 25px rgba(99,102,241,0.4); background: #4f46e5; }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }

  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none; width: 12px; height: 12px; border-radius: 50%; background: #6366f1; cursor: pointer; border: 2px solid #fff;
  }
`;

// Injetar estilos
if (typeof document !== 'undefined') {
  const id = 'live-editor-styles';
  if (!document.getElementById(id)) {
    const s = document.createElement('style');
    s.id = id;
    s.innerHTML = styles;
    document.head.appendChild(s);
  }
}

