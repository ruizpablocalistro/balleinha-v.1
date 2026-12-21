'use client';

import dynamic from 'next/dynamic';
import type { Interactive3DProductStageProps } from '@/components/three/Interactive3DProductStage';

const Interactive3DProductStageDynamic = dynamic(
  () =>
    import('@/components/three/Interactive3DProductStage').then(
      (mod) => mod.Interactive3DProductStage
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-3xl bg-[#07070d]">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#f4b942]/30 border-t-[#f4b942]" />
          <span className="font-mono text-xs text-[#fde19c]">
            Carregando Estúdio 3D WebGL...
          </span>
        </div>
      </div>
    ),
  }
);

export function Interactive3DStageWrapper(props: Interactive3DProductStageProps) {
  return <Interactive3DProductStageDynamic {...props} />;
}
