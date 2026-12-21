'use client';

import React, { Component, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';

const IceStudioCanvasInner = dynamic(
  () => import('@/components/three/IceStudioCanvasInner'),
  { ssr: false }
);

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface IceStudioCanvasProps {
  accentColor?: string;
  secondaryColor?: string;
  density?: 'hero' | 'studio';
  className?: string;
}

export function IceStudioCanvas({
  accentColor = '#38bdf8',
  secondaryColor = '#f4b942',
  density = 'studio',
  className,
}: IceStudioCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [motionScale, setMotionScale] = useState(1);
  // Start active immediately so first mount renders live frames without waiting on observer
  const [inView, setInView] = useState(true);

  useEffect(() => {
    setMounted(true);

    const updateViewport = () => {
      setIsCompact(window.innerWidth < 768);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });

    // Even when OS has reduced-motion enabled, keep 3D visible with calm minimal motion instead of hiding 3D completely
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMotionScale(reduced ? 0.2 : 1);

    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '180px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallbackGlow = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(circle at 24% 35%, ${accentColor}26, transparent 50%), radial-gradient(circle at 78% 65%, ${secondaryColor}20, transparent 48%)`,
      }}
    />
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      {mounted ? (
        <WebGLErrorBoundary fallback={fallbackGlow}>
          <IceStudioCanvasInner
            accentColor={accentColor}
            secondaryColor={secondaryColor}
            active={inView}
            isCompact={isCompact}
            motionScale={motionScale}
            density={density}
          />
        </WebGLErrorBoundary>
      ) : (
        fallbackGlow
      )}
    </div>
  );
}
