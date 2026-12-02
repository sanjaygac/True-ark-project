import React from 'react';
import { Link } from 'react-router-dom';

const VALUATION_STEPS = [
  { id: 1, label: 'Part A: General', path: '/company-admin/valuation/new' },
  { id: 2, label: 'Land & GLR', path: '/company-admin/valuation/new/part-b' },
  { id: 3, label: 'Building', path: '/company-admin/valuation/new/part-c' },
  { id: 4, label: 'Part D & E', path: '/company-admin/valuation/new/part-d-e' },
  { id: 5, label: 'Summary', path: '/company-admin/valuation/new/part-f' },
  { id: 6, label: 'Declaration', path: '/company-admin/valuation/new/form-a' },
];

/**
 * Horizontal timeline-style 6-step progress bar for the Valuation Form workflow.
 */
const ValuationFormStepper = ({ activeStep, bankName = 'Canara Bank', propertyId = '' }) => {
  const buildStepTo = (step) => {
    const params = new URLSearchParams();
    if (bankName) params.set('bank', bankName);
    if (step.id === 2 && activeStep === 1 && propertyId) {
      params.set('propertyId', propertyId);
    }
    return `${step.path}?${params.toString()}`;
  };

  return (
    <nav aria-label="Valuation Form Steps" className="overflow-x-auto">
      <div className="max-w-[1600px] w-full mx-auto px-2 sm:px-4 pt-1 pb-2">
        <ol className="grid grid-cols-6 min-w-[620px] lg:min-w-0">
          {VALUATION_STEPS.map((step, idx) => {
            const isActive = step.id === activeStep;
            const isCompleted = step.id < activeStep;
            const leftLineFilled = idx > 0 && step.id <= activeStep;
            const rightLineFilled = idx < VALUATION_STEPS.length - 1 && step.id < activeStep;

            const nodeContent = (
              <>
                <span
                  className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-label text-[11px] tabular-nums ring-4 ring-surface-container-lowest transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary font-bold shadow-xs'
                      : isCompleted
                      ? 'bg-secondary text-white font-semibold'
                      : 'bg-primary-container text-primary/80 font-semibold group-hover:bg-primary/15 group-hover:text-primary'
                  }`}
                >
                  {isCompleted ? (
                    <span className="material-symbols-outlined text-[14px] leading-none">check</span>
                  ) : (
                    step.id
                  )}
                </span>
                <span
                  className={`mt-1 font-label text-[11px] sm:text-label-sm leading-tight text-center transition-colors ${
                    isActive
                      ? 'text-primary font-semibold'
                      : isCompleted
                      ? 'text-on-secondary-container font-medium group-hover:text-secondary'
                      : 'text-on-surface-variant font-medium group-hover:text-primary'
                  }`}
                >
                  {step.label}
                </span>
              </>
            );

            return (
              <li
                key={step.id}
                aria-current={isActive ? 'step' : undefined}
                className="relative flex flex-col items-center"
              >
                {/* Left timeline segment (omit before step 1 so track starts at 1) */}
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-3 left-0 right-1/2 -translate-y-1/2 h-[1.5px] ${
                      leftLineFilled ? 'bg-secondary/60' : 'bg-outline-variant'
                    }`}
                  />
                )}
                {/* Right timeline segment (omit after step 6 so track ends at 6) */}
                {idx < VALUATION_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-3 left-1/2 right-0 -translate-y-1/2 h-[1.5px] ${
                      rightLineFilled ? 'bg-secondary/60' : 'bg-outline-variant'
                    }`}
                  />
                )}

                {isActive ? (
                  <div className="relative z-10 flex flex-col items-center px-1.5">
                    {nodeContent}
                  </div>
                ) : (
                  <Link
                    to={buildStepTo(step)}
                    className="group relative z-10 flex flex-col items-center px-1.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  >
                    {nodeContent}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default ValuationFormStepper;
