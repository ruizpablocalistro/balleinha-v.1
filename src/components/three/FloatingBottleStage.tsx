'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ProductImage } from '@/components/ui/ProductImage';
import { cn } from '@/lib/utils';

interface FloatingBottleStageProps {
  src: string;
  alt: string;
  accentColor: string;
  glowColor: string;
  priority?: boolean;
  className?: string;
}

export function FloatingBottleStage({
  src,
  alt,
  accentColor,
  glowColor,
  priority = false,
  className,
}: FloatingBottleStageProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 45, active: false });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number((-(ny - 0.5) * 18).toFixed(2)),
      ry: Number(((nx - 0.5) * 24).toFixed(2)),
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100),
      active: true,
    });
  }

  function handlePointerLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 45, active: false });
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: '1100px' }}
      className={cn(
        'relative flex items-center justify-center py-4 select-none cursor-pointer',
        className
      )}
    >
      {/* Dynamic studio rim glow behind bottle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full blur-[68px] transition-all duration-500"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${glowColor}, transparent 70%)`,
        }}
      />

      {/* Multi-layer 3D preserve-3d stage */}
      <motion.div
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
        }}
        transition={{ type: 'spring', stiffness: 165, damping: 18, mass: 0.7 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative flex items-center justify-center"
      >
        {/* Depth Layer -1: Tilted 3D Holographic Studio Halo Ring */}
        <div
          aria-hidden="true"
          style={{
            transform: 'translateZ(-42px) rotateX(72deg)',
            borderColor: accentColor,
            boxShadow: `0 0 36px ${glowColor}, inset 0 0 24px ${glowColor}`,
          }}
          className="pointer-events-none absolute bottom-2 h-56 w-56 rounded-full border-2 opacity-60 transition-colors duration-500 sm:h-64 sm:w-64"
        />

        {/* Depth Layer 0: Ground Shadow & Obsidian Plinth Ring */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(-14px)' }}
          className="pointer-events-none absolute bottom-0 h-8 w-44 rounded-full bg-black/90 blur-md sm:w-56"
        />

        {/* Depth Layer +1: Real Untouched BALLEINHA Bottle Cutout */}
        <div
          style={{ transform: 'translateZ(26px)' }}
          className="animate-float-gentle relative z-10 h-[320px] w-[165px] sm:h-[400px] sm:w-[205px] lg:h-[450px] lg:w-[230px]"
        >
          <ProductImage
            src={src}
            alt={alt}
            accentColor={accentColor}
            fill
            priority={priority}
            sizes="(max-width: 640px) 180px, (max-width: 1024px) 220px, 260px"
            className="object-contain drop-shadow-[0_32px_42px_rgba(0,0,0,0.85)]"
          />

          {/* Subtle specular glass light reflection tracking pointer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 0.35 : 0.12,
              background: `radial-gradient(120px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.6), transparent 65%)`,
              mixBlendMode: 'overlay',
            }}
          />
        </div>

        {/* Depth Layer +2: Floating Foreground Specular Ice Droplet Gleams */}
        <div
          aria-hidden="true"
          style={{
            transform: 'translateZ(58px)',
            backgroundColor: accentColor,
            boxShadow: `0 0 18px ${accentColor}`,
          }}
          className="pointer-events-none absolute -left-5 top-16 h-2.5 w-2.5 rounded-full opacity-75 blur-[0.5px]"
        />
        <div
          aria-hidden="true"
          style={{
            transform: 'translateZ(64px)',
            backgroundColor: '#fde19c',
            boxShadow: '0 0 18px #f4b942',
          }}
          className="pointer-events-none absolute -right-4 bottom-24 h-2 w-2 rounded-full opacity-80 blur-[0.5px]"
        />
      </motion.div>
    </div>
  );
}
