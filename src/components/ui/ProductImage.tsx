'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductImageProps extends Omit<ImageProps, 'onError'> {
  fallbackLabel?: string;
  accentColor?: string;
}

export function ProductImage({
  fallbackLabel = 'Embalagem BALLEINHA',
  accentColor = '#f4b942',
  className,
  alt,
  ...props
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#0d0d14] p-4 text-center"
      >
        <div
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10"
          style={{ backgroundColor: `${accentColor}1a`, color: accentColor }}
        >
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold text-[#d8d5e8]">{fallbackLabel}</span>
        <span className="text-[11px] text-[#8a869f]">Imagem indisponível no momento</span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      className={cn(className)}
      onError={() => setHasError(true)}
    />
  );
}
