import React from 'react';
import { Link } from '@/lib/router';

interface HeaderBrandingProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const HeaderBranding: React.FC<HeaderBrandingProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const isDark = variant === 'dark';

  return (
    <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
      {/* Container Dua Logo Resmi */}
      <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-border-subtle shadow-soft transition-transform group-hover:scale-[1.02] flex-shrink-0">
        <img
          src="/images/logo-pemkot-bandar-lampung.jpg"
          alt="Logo Resmi Pemerintah Kota Bandar Lampung"
          className="h-7 sm:h-8 w-auto max-w-[32px] object-contain"
          loading="eager"
        />
        <div className="h-5 w-[1px] bg-border-subtle" />
        <img
          src="/images/logo-universitas-teknokrat-indonesia.png"
          alt="Logo Resmi Universitas Teknokrat Indonesia"
          className="h-7 sm:h-8 w-auto max-w-[32px] object-contain"
          loading="eager"
        />
      </div>

      {/* Teks Identitas Sistem */}
      {!compact && (
        <div className="flex flex-col text-left items-start leading-tight min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-black tracking-tight text-xs sm:text-sm lg:text-base leading-none ${
                isDark ? 'text-white' : 'text-primary'
              }`}
            >
              LAMPUNG MARKET
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className={`text-[10px] sm:text-xs leading-none whitespace-nowrap ${
                isDark ? 'text-slate-300' : 'text-text-muted'
              }`}
            >
              Kota Bandar Lampung
            </span>
            <span className="text-[8px] sm:text-[9px] px-1.5 py-0.5 rounded bg-surface-container text-primary font-bold uppercase tracking-wider border border-border-subtle leading-none">
              Smart City
            </span>
          </div>
        </div>
      )}
    </Link>
  );
};
