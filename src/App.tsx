import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AmbientAurora } from './components/AmbientAurora';
import { HeroPortrait } from './components/HeroPortrait';
import { ProfessionalIdentity } from './components/ProfessionalIdentity';
import { GlassActionButtons } from './components/GlassActionButtons';
import { SkaleSignatureCard } from './components/SkaleSignatureCard';

export default function App() {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden selection:bg-[#E4BEC9]/50 selection:text-[#5E2E3F]">
        {/* Animated Rose, Pearl & Champagne Aurora Canvas */}
        <AmbientAurora paused={motionPaused} />

        {/* Centered Mobile-First Editorial Column (max 500px on desktop) */}
        <main className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[500px] flex-col pb-[max(2rem,env(safe-area-inset-bottom))]">
          {/* 03. Seamless Full-Width Hero Portrait */}
          <HeroPortrait motionPaused={motionPaused} />

          {/* 04. Professional Identification & Institutional Phrase */}
          <ProfessionalIdentity motionPaused={motionPaused} />

          {/* 07 & 08. Rose Liquid Glass Action Buttons */}
          <GlassActionButtons motionPaused={motionPaused} />

          {/* 11. Mandatory Horizontal Institutional Signature Card — Skale Marketing */}
          <footer aria-label="Assinatura institucional" className="mt-auto pt-3">
            <SkaleSignatureCard motionPaused={motionPaused} />

            {/* Subtle Accessibility Motion Preference Toggle */}
            <div className="mt-4 flex items-center justify-center px-6">
              <button
                type="button"
                onClick={() => setMotionPaused((prev) => !prev)}
                className="min-h-[40px] px-3 py-1.5 font-sans text-[0.7rem] font-normal tracking-[0.04em] text-[#96576C]/65 transition-colors hover:text-[#96576C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96576C] rounded-lg"
              >
                {motionPaused ? 'Ativar animações suaves' : 'Pausar animações contínuas'}
              </button>
            </div>
          </footer>
        </main>
      </div>
    </MotionConfig>
  );
}
