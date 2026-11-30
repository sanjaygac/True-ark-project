import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable Action Menu component for table rows and action bars across TrueArk.
 * Replaces plain action text with a clean kebab (3-dots) menu and light green glow hover effects.
 */
export default function ActionMenu({
  items = [],
  align = 'right',
  openUpward = false,
  ariaLabel = 'Open actions menu',
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <div className={`relative inline-block text-left ${className}`} ref={menuRef}>
      {/* Trigger Button with light green glow on hover */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full inline-flex items-center justify-center transition-all duration-200 cursor-pointer ${
          isOpen
            ? 'bg-primary/10 text-primary shadow-[0_0_10px_rgba(0,103,84,0.35)] ring-1 ring-primary/40'
            : 'text-on-surface-variant hover:text-primary hover:bg-primary/10 hover:shadow-[0_0_10px_rgba(0,103,84,0.35)]'
        }`}
      >
        <span className="material-symbols-outlined text-[19px] sm:text-[20px] select-none" aria-hidden="true">
          more_vert
        </span>
      </button>

      {/* Floating Action Menu Popover */}
      {isOpen && (
        <div
          className={`absolute ${
            align === 'right' ? 'right-0' : 'left-0'
          } ${
            openUpward ? 'bottom-full mb-1' : 'top-full mt-1'
          } w-36 sm:w-40 rounded-md bg-surface-container-lowest border border-outline-variant shadow-xl py-1 z-50 text-left animate-in fade-in zoom-in-95 duration-150`}
        >
          {items.map((item, index) => {
            const itemClasses = `group w-full px-3 py-2 flex items-center gap-2.5 font-body text-body-sm transition-all duration-200 cursor-pointer text-left ${
              item.danger
                ? 'text-error hover:bg-error/10 hover:shadow-[0_0_8px_rgba(186,26,26,0.25)]'
                : 'text-on-surface hover:text-primary hover:bg-primary/10 hover:shadow-[0_0_10px_rgba(0,103,84,0.35)]'
            }`;

            if (item.to) {
              return (
                <Link
                  key={item.label || index}
                  to={item.to}
                  onClick={() => setIsOpen(false)}
                  className={itemClasses}
                >
                  {item.icon && (
                    <span
                      className={`material-symbols-outlined text-[18px] transition-all duration-200 ${
                        item.danger
                          ? 'text-error'
                          : 'text-on-surface-variant group-hover:text-primary group-hover:drop-shadow-[0_0_5px_rgba(0,103,84,0.6)]'
                      }`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  )}
                  <span className="font-medium text-[13px]">{item.label}</span>
                </Link>
              );
            }

            return (
              <button
                key={item.label || index}
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  if (item.onClick) item.onClick();
                }}
                className={itemClasses}
              >
                {item.icon && (
                  <span
                    className={`material-symbols-outlined text-[18px] transition-all duration-200 ${
                      item.danger
                        ? 'text-error'
                        : 'text-on-surface-variant group-hover:text-primary group-hover:drop-shadow-[0_0_5px_rgba(0,103,84,0.6)]'
                    }`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                )}
                <span className="font-medium text-[13px]">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
