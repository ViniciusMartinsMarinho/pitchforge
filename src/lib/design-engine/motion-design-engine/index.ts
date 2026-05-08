/**
 * PITCHFORGE — Motion Design Engine
 * Inspiração: 21st.dev / Framer / Award-winning Awwwards sites
 * Define keyframes, durações, easings luxuosos e utilities CSS
 */

export const EASING_PREMIUM = 'cubic-bezier(0.22, 1, 0.36, 1)'; // Smooth ease-out
export const EASING_SPRING = 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'; // Soft spring

export const MOTION_CSS = `
/* ── Premium Easing & Durations ── */
:root {
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out-quint: cubic-bezier(0.83, 0, 0.17, 1);
  --ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

/* ── Keyframes Cinematográficos ── */
@keyframes textRevealUp {
  0% { transform: translateY(120%); opacity: 0; filter: blur(10px); }
  100% { transform: translateY(0); opacity: 1; filter: blur(0); }
}

@keyframes blurReveal {
  from { opacity: 0; filter: blur(24px); transform: translateY(30px) scale(0.95); }
  to { opacity: 1; filter: blur(0); transform: translateY(0) scale(1); }
}

@keyframes floatSmooth {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-16px) rotate(1deg); }
}

@keyframes floatReverse {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(12px) rotate(-1deg); }
}

@keyframes glowPulse {
  0%, 100% { opacity: 0.4; transform: scale(1) translateZ(0); filter: blur(60px); }
  50% { opacity: 0.8; transform: scale(1.1) translateZ(0); filter: blur(80px); }
}

@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes borderRotate {
  100% { transform: rotate(1turn); }
}

/* ── Classes Utilitárias ── */
.motion-reveal {
  animation: blurReveal 1.6s var(--ease-out-expo) both;
}

.motion-text-up {
  display: inline-block;
  overflow: hidden;
}
.motion-text-up > span {
  display: inline-block;
  animation: textRevealUp 1.2s var(--ease-out-expo) both;
}

.motion-float { animation: floatSmooth 8s ease-in-out infinite; }
.motion-float-alt { animation: floatReverse 10s ease-in-out infinite; }
.motion-glow { animation: glowPulse 6s ease-in-out infinite; }

/* ── Magnetic / Hover FX ── */
.hover-lift {
  transition: transform 0.4s var(--ease-out-expo), box-shadow 0.4s var(--ease-out-expo);
}
.hover-lift:hover {
  transform: translateY(-4px) scale(1.02);
}

/* Premium Border Glow Button */
.btn-premium-glow {
  position: relative;
  border-radius: 100px;
  background: rgba(255,255,255,0.03);
  overflow: hidden;
  transition: all 0.3s ease;
  isolation: isolate;
}
.btn-premium-glow::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: conic-gradient(from 90deg at 50% 50%, transparent 0%, var(--p) 50%, transparent 100%);
  animation: borderRotate 4s linear infinite;
  z-index: -1;
  opacity: 0.5;
  transition: opacity 0.3s ease;
}
.btn-premium-glow::after {
  content: '';
  position: absolute;
  inset: 1px;
  background: var(--bg-surface, #000);
  border-radius: inherit;
  z-index: -1;
}
.btn-premium-glow:hover::before {
  opacity: 1;
}
`;
