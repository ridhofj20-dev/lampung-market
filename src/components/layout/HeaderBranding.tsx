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
    <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
      {/* Container Dua Logo Resmi */}
      <div className="flex items-center gap-1.5 sm:gap-2 bg-white p-1 sm:p-1.5 rounded-lg border border-border-subtle shadow-soft transition-transform group-hover:scale-[1.02] flex-shrink-0">
        <img
          src="/images/logo-pemkot-bandar-lampung.jpg"
          alt="Logo Resmi Pemerintah Kota Bandar Lampung"
          className="h-7 sm:h-8 lg:h-9 w-auto max-w-[34px] object-contain"
          loading="eager"
        />
        <div className="h-5 sm:h-6 w-[1px] bg-border-subtle" />
        <img
          src="/images/logo-universitas-teknokrat-indonesia.png"
          alt="Logo Resmi Universitas Teknokrat Indonesia"
          className="h-7 sm:h-8 lg:h-9 w-auto max-w-[34px] object-contain"
          loading="eager"
        />
      </div>

      {/* Teks Identitas Sistem */}
      {!compact && (
        <div className="flex flex-col text-left items-start leading-tight">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <span
              className={`font-bold tracking-tight text-xs sm:text-sm lg:text-base whitespace-nowrap ${
                isDark ? 'text-white' : 'text-primary'
              }`}
            >
              LAMPUNG MARKET
            </span>
            <span className="text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.5 rounded bg-surface-container text-primary font-bold uppercase tracking-wider border border-border-subtle leading-none whitespace-nowrap">
              Smart City
            </span>
          </div>
          <span
            className={`text-[10px] sm:text-xs text-left mt-0.5 whitespace-nowrap ${
              isDark ? 'text-slate-300' : 'text-text-muted'
            }`}
          >
            Kota Bandar Lampung
          </span>
        </div>
      )}
    </Link>
  );
};
