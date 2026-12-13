import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';

interface SkaleSignatureCardProps {
  motionPaused: boolean;
}

export const SkaleSignatureCard: React.FC<SkaleSignatureCardProps> = ({
  motionPaused,
}) => {
  const prefersReduced = useReducedMotion();
  const disableMotion = Boolean(prefersReduced || motionPaused);

  return (
    <motion.div
      initial={disableMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 mt-6 px-5 sm:px-6"
    >
      <motion.a
        href={SKALE_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing — abrir Instagram"
        whileTap={disableMotion ? undefined : { scale: 0.982 }}
        whileHover={disableMotion ? undefined : { y: -1.5 }}
        className="group liquid-glass-skale chroma-rim relative flex w-full flex-row items-center justify-between overflow-hidden rounded-[22px] px-4.5 py-4 sm:px-5 sm:py-4.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96576C]"
      >
        {/* Top Specular Glass Sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-[40%] rounded-t-[20px] bg-gradient-to-b from-white/18 to-transparent"
        />

        {/* Subtle Luminous Border Sweep */}
        {!disableMotion && (
          <span
            aria-hidden="true"
            className="animate-border-glow pointer-events-none absolute inset-y-0 left-0 w-[36%] bg-gradient-to-r from-transparent via-white/14 to-transparent"
          />
        )}

        {/* Inner Touch Glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] bg-white/0 transition-colors duration-150 group-active:bg-white/10"
        />

        {/* LEFT SIDE: Institutional Attribution Text */}
        <div className="relative z-10 flex w-[48%] items-center pr-3 text-left">
          <p className="font-sans text-[0.76rem] sm:text-[0.82rem] font-normal leading-[1.45] tracking-[0.015em] text-[#FDF9F7]/95">
            Gestão de Tráfego Pago e Marketing por
          </p>
        </div>

        {/* CENTER: Delicate 1px Vertical Divider */}
        <div
          aria-hidden="true"
          className="relative z-10 h-10 sm:h-11 w-px shrink-0 bg-gradient-to-b from-transparent via-white/45 to-transparent"
        />

        {/* RIGHT SIDE: Official Skale Logo (~45% of internal card width) */}
        <div className="relative z-10 flex w-[45%] shrink-0 items-center justify-center pl-3">
          <div className="relative w-full aspect-[3.35/1] overflow-hidden flex items-center justify-center">
            <img
              src="/assets/aistudio/logomarca_skale_ef9afbc7.png"
              alt="Skale Marketing"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="w-full h-auto max-w-none scale-[1.24] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.28]"
            />
          </div>
        </div>
      </motion.a>
    </motion.div>
  );
};
