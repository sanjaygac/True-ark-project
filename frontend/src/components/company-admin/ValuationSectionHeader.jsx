import React from 'react';

/**
 * Unified numbered section subheading for all Valuation Form screens.
 */
const ValuationSectionHeader = ({ number, title, children }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/80 pb-2.5">
    <div className="flex items-center gap-2.5 min-w-0">
      <span className="w-7 h-7 rounded-full bg-primary-container text-primary font-label text-[12px] font-bold tabular-nums flex items-center justify-center shrink-0">
        {number}
      </span>
      <h2 className="font-headline text-headline-sm text-primary truncate">{title}</h2>
    </div>

    {children && (
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
        {children}
      </div>
    )}
  </div>
);

export default ValuationSectionHeader;
