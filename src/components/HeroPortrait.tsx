import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface HeroPortraitProps {
  motionPaused: boolean;
}

export const HeroPortrait: React.FC<HeroPortraitProps> = ({ motionPaused }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const disableMotion = Boolean(prefersReduced || motionPaused);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 420], [0, disableMotion ? 0 : 38]);
  const parallaxScale = useTransform(scrollY, [0, 420], [1, disableMotion ? 1 : 1.035]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
    >
      {/* Subtle Rose & Pearl Edge Radiance Behind Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
        style={{
          background:
            'radial-gradient(ellipse 85% 60% at 50% 25%, rgba(248, 233, 238, 0.42) 0%, transparent 72%)',
        }}
      />

      {/* Portrait Container: 45% to 50% of initial viewport height */}
      <motion.div
        initial={disableMotion ? { opacity: 1 } : { opacity: 0, scale: 1.045 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.95,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ y: parallaxY, scale: parallaxScale }}
        className="relative w-full h-[47svh] min-h-[340px] max-h-[460px] sm:h-[460px] will-change-transform"
      >
        {/* Alpha-masked official portrait: fades smoothly to 0% opacity before bottom edge */}
        <div className="portrait-seamless-mask relative h-full w-full">
          <img
            src="/assets/aistudio/fotos_dra_giovanna_6d4fe945.png"
            alt="Dra. Giovanna Marinho — Médica com atuação em Saúde da Mulher"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_14%]"
          />

          {/* Soft Rose & Pearl Atmospheric Wash inside the lower transition zone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(248, 233, 238, 0.04) 0%, rgba(248, 233, 238, 0.0) 44%, rgba(240, 214, 222, 0.24) 68%, rgba(240, 226, 216, 0.48) 84%, rgba(248, 233, 238, 0.72) 100%)',
            }}
          />
        </div>

        {/* Discreet Pearlescent & Rose Rim Illumination at Side Edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 0% 42%, rgba(248, 233, 238, 0.32) 0%, transparent 38%), radial-gradient(circle at 100% 42%, rgba(240, 226, 216, 0.32) 0%, transparent 38%)',
          }}
        />
      </motion.div>
    </div>
  );
};
