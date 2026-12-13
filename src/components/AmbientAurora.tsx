import React from 'react';

interface AmbientAuroraProps {
  paused: boolean;
}

export const AmbientAurora: React.FC<AmbientAuroraProps> = ({ paused }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden z-0 ${
        paused ? 'motion-paused' : ''
      }`}
    >
      {/* Base Luminous Pearl & Off-White Canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(168deg, #FDF9F7 0%, #F8E9EE 36%, #F0E2D8 68%, #F8E9EE 100%)',
        }}
      />

      {/* Organic Rose Soft Glow (Top Left) */}
      <div
        className="animate-aurora-a absolute -top-[14%] -left-[18%] h-[62vh] w-[82vw] max-w-[680px] rounded-full opacity-75 blur-[72px]"
        style={{
          background:
            'radial-gradient(circle at 42% 42%, rgba(228, 190, 201, 0.65) 0%, rgba(240, 214, 222, 0.35) 52%, transparent 76%)',
        }}
      />

      {/* Nude Champagne & Pearl Illumination (Center Right) */}
      <div
        className="animate-aurora-b absolute top-[26%] -right-[20%] h-[58vh] w-[80vw] max-w-[640px] rounded-full opacity-80 blur-[80px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(240, 226, 216, 0.85) 0%, rgba(248, 233, 238, 0.45) 48%, transparent 75%)',
        }}
      />

      {/* Rosé Sofisticado Depth Wash (Lower Center) */}
      <div
        className="animate-aurora-c absolute -bottom-[12%] left-[8%] h-[54vh] w-[88vw] max-w-[740px] rounded-full opacity-65 blur-[84px]"
        style={{
          background:
            'radial-gradient(circle at 50% 55%, rgba(203, 152, 168, 0.44) 0%, rgba(228, 190, 201, 0.28) 48%, transparent 76%)',
        }}
      />

      {/* Subtle Floating Pearlescent Specular Highlight */}
      <div
        className="animate-aurora-a absolute top-[48%] left-[18%] h-[28vh] w-[52vw] max-w-[420px] rounded-full opacity-55 blur-[56px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.82) 0%, rgba(248, 233, 238, 0.25) 55%, transparent 78%)',
        }}
      />
    </div>
  );
};
