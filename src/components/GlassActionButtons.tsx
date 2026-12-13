import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';

export const WHATSAPP_URL =
  'https://wa.me/5577988821962?text=Ol%C3%A1%2C%20vim%20pelo%20Instagram%20e%20quero%20falar%20com%20o%20atendimento%20da%20Dra.%20Giovanna%20Marinho.';

export const MAPS_URL = 'https://maps.app.goo.gl/x2QD2rdfa7uh3Qxy5';

interface GlassActionButtonsProps {
  motionPaused: boolean;
}

const WhatsAppOfficialIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.004 3.2C8.947 3.2 3.204 8.943 3.204 16c0 2.26.592 4.467 1.716 6.412L3.09 29.1l6.85-1.797a12.74 12.74 0 0 0 6.064 1.537h.005c7.057 0 12.8-5.743 12.8-12.8 0-3.42-1.331-6.634-3.75-9.054A12.717 12.717 0 0 0 16.004 3.2Zm0 23.48h-.004a10.63 10.63 0 0 1-5.419-1.484l-.388-.23-4.065 1.066 1.085-3.963-.253-.403A10.59 10.59 0 0 1 5.364 16c0-5.868 4.773-10.64 10.642-10.64 2.842 0 5.513 1.108 7.523 3.12a10.573 10.573 0 0 1 3.115 7.524c0 5.869-4.774 10.64-10.64 10.676Zm5.836-7.971c-.32-.16-1.893-.934-2.186-1.041-.293-.107-.507-.16-.72.16-.213.32-.826 1.041-1.013 1.254-.187.214-.373.24-.693.08-.32-.16-1.35-.498-2.573-1.588-.951-.849-1.594-1.898-1.78-2.218-.187-.32-.02-.493.14-.652.144-.143.32-.374.48-.561.16-.187.213-.32.32-.534.107-.213.053-.4-.027-.56-.08-.16-.72-1.735-.986-2.376-.26-.624-.524-.539-.72-.549a12.3 12.3 0 0 0-.613-.011c-.213 0-.56.08-.853.4-.293.32-1.12 1.094-1.12 2.669s1.146 3.096 1.306 3.31c.16.213 2.256 3.445 5.466 4.831.763.33 1.36.527 1.825.674.766.244 1.464.21 2.015.127.615-.092 1.893-.774 2.16-1.522.266-.747.266-1.388.186-1.521-.08-.134-.293-.214-.613-.374Z"
      fill="currentColor"
    />
  </svg>
);

const MinimalLocationPinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M12 21s-6.5-5.35-6.5-11a6.5 6.5 0 1 1 13 0c0 5.65-6.5 11-6.5 11Z"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="10"
      r="2.35"
      stroke="currentColor"
      strokeWidth="1.65"
    />
  </svg>
);

export const GlassActionButtons: React.FC<GlassActionButtonsProps> = ({
  motionPaused,
}) => {
  const prefersReduced = useReducedMotion();
  const disableMotion = Boolean(prefersReduced || motionPaused);

  return (
    <nav
      aria-label="Atendimento e localização"
      className="relative z-10 mt-6 flex flex-col gap-3.5 px-5 sm:px-6"
    >
      {/* 07. Primary Button — WhatsApp */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={disableMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
        whileTap={disableMotion ? undefined : { scale: 0.975 }}
        whileHover={disableMotion ? undefined : { y: -2 }}
        className="group liquid-glass-primary chroma-rim relative flex min-h-[76px] w-full items-center justify-between gap-3.5 overflow-hidden rounded-[22px] px-4.5 py-4 text-left text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96576C]"
      >
        {/* Top Specular Glass Reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 h-[44%] rounded-t-[20px] bg-gradient-to-b from-white/24 to-transparent"
        />

        {/* Animated Shimmer Sweep */}
        {!disableMotion && (
          <span
            aria-hidden="true"
            className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-[42%] bg-gradient-to-r from-transparent via-white/32 to-transparent"
          />
        )}

        {/* Inner Luminous Press Glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] bg-white/0 transition-colors duration-150 group-active:bg-white/14"
        />

        {/* Left Icon Medallion */}
        <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/35 bg-white/18 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] transition-transform duration-200 group-hover:scale-105">
          <WhatsAppOfficialIcon className="h-6 w-6 text-white" />
        </span>

        {/* Title & Subtitle */}
        <span className="relative z-10 flex min-w-0 flex-1 flex-col">
          <span className="font-sans text-[1.02rem] sm:text-[1.06rem] font-semibold tracking-[0.01em] text-white leading-tight">
            Agende sua consulta
          </span>
          <span className="mt-0.5 font-sans text-[0.76rem] sm:text-[0.8rem] font-light tracking-[0.01em] text-white/90 leading-snug">
            Converse com nossa equipe pelo WhatsApp.
          </span>
        </span>

        {/* Right Indicator Arrow */}
        <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/14 text-white/95 transition-transform duration-200 group-hover:translate-x-1">
          <ArrowRight className="h-4 w-4 stroke-[2]" />
        </span>
      </motion.a>

      {/* 08. Secondary Button — Clinic Location */}
      <motion.a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={disableMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
        whileTap={disableMotion ? undefined : { scale: 0.978 }}
        whileHover={disableMotion ? undefined : { y: -1.5 }}
        className="group liquid-glass-pearl chroma-rim relative flex min-h-[72px] w-full items-center justify-between gap-3.5 overflow-hidden rounded-[22px] px-4.5 py-3.5 text-left text-[#96576C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96576C]"
      >
        {/* Top Pearlescent Glass Highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 h-[42%] rounded-t-[20px] bg-gradient-to-b from-white/55 to-transparent"
        />

        {/* Delicate Pearlescent Glint */}
        {!disableMotion && (
          <span
            aria-hidden="true"
            className="animate-pearl-glint pointer-events-none absolute inset-y-0 left-0 w-[38%] bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />
        )}

        {/* Inner Press Glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] bg-[#96576C]/0 transition-colors duration-150 group-active:bg-[#96576C]/6"
        />

        {/* Left Location Pin Icon with Micro-Animation */}
        <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-gradient-to-br from-[#F8E9EE]/90 to-[#F0E2D8]/80 text-[#96576C] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 group-active:scale-95">
          <MinimalLocationPinIcon className="h-[22px] w-[22px]" />
        </span>

        {/* Title & Subtitle */}
        <span className="relative z-10 flex min-w-0 flex-1 flex-col">
          <span className="font-sans text-[0.98rem] sm:text-[1.01rem] font-medium tracking-[0.01em] text-[#96576C] leading-tight">
            Localização da clínica
          </span>
          <span className="mt-0.5 font-sans text-[0.76rem] sm:text-[0.8rem] font-normal tracking-[0.01em] text-[#8B5568]/85 leading-snug">
            Veja como chegar.
          </span>
        </span>

        {/* Right Disclosure Chevron */}
        <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/50 text-[#96576C]/85 transition-transform duration-200 group-hover:translate-x-0.5">
          <ChevronRight className="h-4 w-4 stroke-[2]" />
        </span>
      </motion.a>
    </nav>
  );
};
