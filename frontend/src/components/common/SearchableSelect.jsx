import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';

export default function SearchableSelect({
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  searchPlaceholder = 'Search options...',
  className = '',
  triggerClassName = '',
  disabled = false,
  searchable = true,
  ariaLabel = 'Select option',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [menuStyle, setMenuStyle] = useState(null);

  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const searchInputRef = useRef(null);

  // Normalize options to { value, label, subtitle?, renderLabel?, renderSubtitle?, title? }
  const normalizedOptions = options.map((opt) => {
    if (typeof opt === 'object' && opt !== null) {
      return {
        value: opt.value ?? opt.label,
        label: opt.label ?? String(opt.value),
        subtitle: opt.subtitle,
        renderLabel: opt.renderLabel,
        renderSubtitle: opt.renderSubtitle,
        title: opt.title,
      };
    }
    return { value: opt, label: String(opt) };
  });

  // Current selected label
  const selectedOption = normalizedOptions.find(
    (opt) => String(opt.value).toLowerCase() === String(value).toLowerCase()
  );

  // Filter options by search term
  const filteredOptions = normalizedOptions.filter(
    (opt) =>
      opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (opt.subtitle && opt.subtitle.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Compute responsive state & desktop portal coordinates
  const updatePosition = useCallback(() => {
    if (typeof window === 'undefined') return;
    const mobileView = window.innerWidth < 640;
    setIsMobile(mobileView);

    if (mobileView || !triggerRef.current) {
      setMenuStyle(null);
      return;
    }

    const rect = triggerRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const spaceBelow = viewportHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    const openUpward = spaceBelow < 220 && spaceAbove > spaceBelow;
    const width = Math.max(rect.width, 180);
    const left = Math.min(Math.max(8, rect.left), viewportWidth - width - 8);

    if (openUpward) {
      setMenuStyle({
        position: 'fixed',
        bottom: viewportHeight - rect.top + 6,
        left,
        width,
        maxHeight: Math.min(300, spaceAbove),
      });
    } else {
      setMenuStyle({
        position: 'fixed',
        top: rect.bottom + 6,
        left,
        width,
        maxHeight: Math.min(300, Math.max(160, spaceBelow)),
      });
    }
  }, []);

  // Recalculate position and focus search (desktop only) when opened
  useEffect(() => {
    if (isOpen) {
      updatePosition();
      const timer = setTimeout(() => {
        if (searchable && window.innerWidth >= 640 && searchInputRef.current) {
          searchInputRef.current.focus();
        }
      }, 40);

      window.addEventListener('resize', updatePosition);
      window.addEventListener('scroll', updatePosition, true);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', updatePosition);
        window.removeEventListener('scroll', updatePosition, true);
      };
    } else {
      setSearchTerm('');
    }
  }, [isOpen, searchable, updatePosition]);

  // Click outside & Escape key handling
  useEffect(() => {
    function handleClickOutside(event) {
      const clickedTrigger = containerRef.current && containerRef.current.contains(event.target);
      const clickedMenu = menuRef.current && menuRef.current.contains(event.target);
      if (!clickedTrigger && !clickedMenu) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (optValue) => {
    onChange(optValue);
    setIsOpen(false);
    setSearchTerm('');
  };

  const renderMenuContent = () => (
    <>
      {/* Mobile Bottom Sheet Handle & Header */}
      {isMobile && (
        <div className="shrink-0 border-b border-outline-variant/70">
          <div className="w-10 h-1 rounded-full bg-outline-variant mx-auto mt-2.5 mb-1.5" />
          <div className="flex items-center justify-between px-4 pb-2.5">
            <span className="font-headline text-[14px] font-semibold text-primary truncate">
              {ariaLabel || placeholder}
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full hover:bg-surface-container-low text-on-surface-variant flex items-center justify-center cursor-pointer"
              aria-label="Close dropdown"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Optional Embedded Search Input Header */}
      {searchable && (
        <div className="px-2.5 py-2 border-b border-outline-variant/70 shrink-0">
          <div className="relative flex items-center">
            <span
              className="material-symbols-outlined absolute left-2.5 text-[16px] text-outline select-none pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              ref={searchInputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full h-8 rounded-md border border-outline-variant bg-surface pl-8 pr-8 font-body text-[12px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary/20 focus:outline-none"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && filteredOptions.length > 0) {
                  e.preventDefault();
                  handleSelect(filteredOptions[0].value);
                }
              }}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSearchTerm('');
                  searchInputRef.current?.focus();
                }}
                className="absolute right-2 p-0.5 rounded text-outline hover:text-on-surface cursor-pointer"
                aria-label="Clear search"
              >
                <span className="material-symbols-outlined text-[15px]">close</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Options List with Left/Right Container Inset Padding */}
      <div className="overflow-y-auto px-2 py-2 flex flex-col gap-1">
        {filteredOptions.length > 0 ? (
          filteredOptions.map((opt) => {
            const isSelected =
              selectedOption &&
              String(selectedOption.value).toLowerCase() === String(opt.value).toLowerCase();

            return (
              <button
                key={String(opt.value)}
                type="button"
                role="option"
                aria-selected={isSelected}
                title={opt.title}
                onClick={() => handleSelect(opt.value)}
                className={`w-full px-2.5 py-1.5 rounded-md flex items-center justify-between text-left text-[12px] font-body transition-colors duration-100 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-container text-primary font-semibold'
                    : 'text-on-surface hover:bg-surface-container-low hover:text-primary'
                }`}
              >
                <div className="flex flex-col min-w-0 flex-1 gap-0.5">
                  <span className="truncate">{opt.renderLabel || opt.label}</span>
                  {(opt.renderSubtitle || opt.subtitle) && (
                    <span className="text-[11px] text-on-surface-variant font-normal truncate">
                      {opt.renderSubtitle || opt.subtitle}
                    </span>
                  )}
                </div>
                {isSelected && (
                  <span
                    className="material-symbols-outlined text-[17px] text-primary shrink-0 ml-2.5"
                    aria-hidden="true"
                  >
                    check
                  </span>
                )}
              </button>
            );
          })
        ) : (
          <div className="px-3 py-4 text-center text-outline text-[12.5px] font-body">
            No matching options found
          </div>
        )}
      </div>
    </>
  );

  return (
    <div ref={containerRef} className={`relative select-none ${className}`}>
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        className={`w-full h-8 rounded border bg-surface-container-lowest px-2.5 flex items-center justify-between gap-2 text-left font-body text-[12px] leading-none transition-colors duration-state-change focus:outline-none focus:ring-2 focus:ring-primary/20 ${
          isOpen ? 'border-primary ring-2 ring-primary/20' : 'border-outline-variant hover:border-primary/50'
        } ${disabled ? 'opacity-60 cursor-not-allowed bg-surface-container-low' : 'cursor-pointer'} ${triggerClassName}`}
      >
        <span className={`truncate ${selectedOption ? 'text-on-surface' : 'text-outline'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span
          className={`material-symbols-outlined text-[16px] text-on-surface-variant transition-transform duration-state-change shrink-0 ${
            isOpen ? 'rotate-180 text-primary' : ''
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {/* Portal Dropdown (Desktop Popover / Mobile Bottom Sheet) */}
      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          isMobile ? (
            <div
              className="fixed inset-0 z-[90] flex items-end justify-center bg-black/45 animate-in fade-in duration-150"
              onClick={() => setIsOpen(false)}
            >
              <div
                ref={menuRef}
                role="listbox"
                aria-label={ariaLabel}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-h-[58vh] bg-surface-container-lowest rounded-t-2xl border-t border-outline-variant shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-200 pb-2"
              >
                {renderMenuContent()}
              </div>
            </div>
          ) : (
            menuStyle && (
              <div
                ref={menuRef}
                role="listbox"
                aria-label={ariaLabel}
                style={menuStyle}
                className="z-[95] rounded-lg border border-outline-variant bg-surface-container-lowest shadow-xl shadow-shadow/10 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-100"
              >
                {renderMenuContent()}
              </div>
            )
          ),
          document.body
        )}
    </div>
  );
}
