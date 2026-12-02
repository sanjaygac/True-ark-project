import React from 'react';

/**
 * Unified section subheading banner for all Valuation Form screens.
 */
const ValuationSectionHeader = ({ icon, title, children }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#E2ECFA] border border-[#CDDCF2] px-3.5 py-2 sm:px-4 sm:py-2.5">
    <div className="flex items-center gap-3 min-w-0">
      <span className="w-8 h-8 rounded-md bg-[#CFE0FA] text-primary flex items-center justify-center shrink-0">
        <span className="material-symbols-outlined text-[19px]">{icon}</span>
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
