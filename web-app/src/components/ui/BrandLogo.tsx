import { Cpu } from 'lucide-react';

interface BrandLogoProps {
  collapsed?: boolean;
  size?: 'sm' | 'md';
}

export function BrandLogo({ collapsed = false, size = 'md' }: BrandLogoProps) {
  const iconBox = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl';
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} flex shrink-0 items-center justify-center bg-[#FF5500] text-white shadow-sm`}
      >
        <Cpu className={iconSize} />
      </div>
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
            SYNAPSE <span className="text-[#FF5500]">AI</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
            Study &amp; Placement
          </span>
        </div>
      )}
    </div>
  );
}
