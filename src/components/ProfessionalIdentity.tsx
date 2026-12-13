import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ProfessionalIdentityProps {
  motionPaused: boolean;
}

export const ProfessionalIdentity: React.FC<ProfessionalIdentityProps> = ({
  motionPaused,
}) => {
  const prefersReduced = useReducedMotion();
  const disableMotion = Boolean(prefersReduced || motionPaused);

  return (
    <section
      aria-label="Identificação profissional"
      className="relative z-10 -mt-12 sm:-mt-14 px-6 text-center"
    >
      {/* Dra. Giovanna Marinho */}
      <motion.h1
        initial={disableMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif text-[1.95rem] sm:text-[2.2rem] font-semibold uppercase tracking-[0.11em] leading-[1.12] text-[#96576C] drop-shadow-[0_1px_12px_rgba(255,255,255,0.85)]"
        style={{ textWrap: 'balance' }}
      >
        Dra. Giovanna Marinho
      </motion.h1>

      {/* Saúde da Mulher */}
      <motion.p
        initial={disableMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="mt-2 font-sans text-[0.75rem] sm:text-[0.8125rem] font-medium uppercase tracking-[0.26em] text-[#B97C90]"
      >
        Saúde da Mulher
      </motion.p>

      {/* City */}
      <motion.p
        initial={disableMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="mt-1.5 font-sans text-[0.8125rem] font-normal tracking-[0.04em] text-[#7E495B]/90"
      >
        Luís Eduardo Magalhães – BA
      </motion.p>

      {/* Delicate Hairline Accent */}
      <motion.div
        aria-hidden="true"
        initial={disableMotion ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.4 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto my-3.5 h-px w-16 bg-gradient-to-r from-transparent via-[#CB98A8]/70 to-transparent"
      />

      {/* Institutional Phrase */}
      <motion.p
        initial={disableMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[340px] font-serif italic text-[1.15rem] sm:text-[1.22rem] font-normal leading-[1.42] text-[#6E3C4E]"
        style={{ textWrap: 'balance' }}
      >
        Cuidado, autoestima e bem-estar em todas as fases da sua vida.
      </motion.p>
    </section>
  );
};
