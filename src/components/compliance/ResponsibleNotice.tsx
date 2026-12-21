import { ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResponsibleNoticeProps {
  variant?: 'compact' | 'banner';
  className?: string;
}

export function ResponsibleNotice({
  variant = 'compact',
  className,
}: ResponsibleNoticeProps) {
  if (variant === 'banner') {
    return (
      <div
        role="note"
        aria-label="Advertência de consumo responsável"
        className={cn(
          'rounded-2xl border border-[#f4b942]/25 bg-[#12101a]/90 px-5 py-4 text-center sm:px-6',
          className
        )}
      >
        <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4b942]/35 bg-[#f4b942]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#fde19c]">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            +18
          </span>
          <p className="text-xs font-medium leading-relaxed text-[#d7d4e6] sm:text-sm">
            Venda e consumo proibidos para menores de 18 anos.{' '}
            <strong className="text-white">Se beber, não dirija. Beba com moderação.</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <p
      role="note"
      className={cn(
        'inline-flex flex-wrap items-center gap-2 text-xs text-[#b8b5c8]',
        className
      )}
    >
      <span className="inline-flex items-center rounded border border-[#f4b942]/35 bg-[#f4b942]/10 px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#fde19c]">
        +18
      </span>
      <span>Venda proibida para menores de 18 anos · Se beber, não dirija · Beba com moderação.</span>
    </p>
  );
}
