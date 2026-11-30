import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

const primaryNavItems = [
  { label: 'Dashboard', icon: 'dashboard', to: '/company-admin' },
  { label: 'Valuation', icon: 'add_location_alt', to: '/company-admin/valuation' },
  { label: 'Planning', icon: 'event_note', to: '/company-admin/planning' },
  { label: 'Approval', icon: 'fact_check', to: '/company-admin/approval' },
];

const masterSubItems = [
  { label: 'Property Master', icon: 'home_work', to: '/company-admin/masters/property' },
  { label: 'Branch Master', icon: 'account_tree', to: '/company-admin/masters/branch' },
  { label: 'Client Master', icon: 'groups', to: '/company-admin/masters/client' },
  { label: 'User Master', icon: 'person', to: '/company-admin/masters/user' },
];

const secondaryNavItems = [
  { label: 'Permission Matrix', icon: 'admin_panel_settings', to: '/company-admin/permission-matrix' },
  { label: 'Team & Settings', icon: 'settings', to: '/company-admin/settings' },
];

export default function CompanyAdminSidebar({ isOpen, onClose }) {
  const location = useLocation();
  const isMastersActive = location.pathname.startsWith('/company-admin/masters');
  const [mastersOpen, setMastersOpen] = useState(isMastersActive);

  // Persistent Collapsed state for desktop
  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem('trueark_company_sidebar_collapsed') === 'true';
  });

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('trueark_company_sidebar_collapsed', String(next));
      return next;
    });
  };

  useEffect(() => {
    if (isMastersActive) {
      setMastersOpen(true);
    }
  }, [isMastersActive]);

  const navLinkClass = ({ isActive }) =>
    `flex items-center ${
      isCollapsed ? 'justify-center p-2.5' : 'gap-3 px-3 py-2.5'
    } rounded font-label text-label-md transition-colors duration-state-change ${
      isActive
        ? 'bg-primary text-on-primary'
        : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
    }`;

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Company Admin Sidebar"
        className={`
          fixed inset-y-0 left-0 z-40 shrink-0 bg-surface-container-lowest border-r border-outline-variant
          flex flex-col justify-between overflow-y-auto overflow-x-hidden
          transform transition-all duration-300 ease-in-out
          ${isOpen ? 'translate-x-0 w-60 p-5' : '-translate-x-full w-60 p-5'}
          lg:static lg:translate-x-0 lg:z-20
          ${isCollapsed ? 'lg:w-[68px] lg:px-2.5 lg:py-4' : 'lg:w-60 lg:p-5'}
        `}
      >
        <div className="flex flex-col gap-5">
          {/* Brand Logo & Hamburger Top-Right */}
          <div className="px-1 pt-1">
            {/* Desktop Expanded View & Mobile View */}
            <div className={`flex items-center justify-between w-full ${isCollapsed ? 'lg:hidden' : ''}`}>
              <Link
                to="/company-admin"
                onClick={onClose}
                className="inline-flex items-center focus:outline-none focus:ring-2 focus:ring-primary/20 rounded cursor-pointer"
                aria-label="TrueArk Valuation Dashboard"
              >
                <img
                  src="/company-logo.png"
                  alt="TrueArk"
                  className="h-8 w-auto object-contain hover:opacity-90 transition-opacity"
                />
              </Link>
              <div className="flex items-center gap-1">
                {/* Desktop Hamburger button on top right to hide sidebar */}
                <button
                  type="button"
                  onClick={toggleCollapse}
                  className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
                  title="Hide Sidebar"
                  aria-label="Hide Sidebar"
                >
                  <span className="material-symbols-outlined text-[20px]">menu_open</span>
                </button>
                {/* Mobile close button */}
                <button
                  type="button"
                  onClick={onClose}
                  className="lg:hidden inline-flex items-center justify-center w-7 h-7 rounded text-on-surface-variant hover:bg-surface-container-low cursor-pointer"
                  aria-label="Close sidebar"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
            </div>

            {/* Desktop Collapsed View (Hamburger top right + Arrow mark only) */}
            {isCollapsed && (
              <div className="hidden lg:flex flex-col items-center gap-2.5 w-full">
                <div className="w-full flex justify-end">
                  <button
                    type="button"
                    onClick={toggleCollapse}
                    className="inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
                    title="Show Sidebar"
                    aria-label="Show Sidebar"
                  >
                    <span className="material-symbols-outlined text-[20px]">menu</span>
                  </button>
                </div>
                {/* Arrow logo only, TrueArk text is hidden */}
                <Link
                  to="/company-admin"
                  onClick={onClose}
                  className="inline-flex items-center justify-center focus:outline-none rounded cursor-pointer p-1"
                  aria-label="TrueArk Valuation Dashboard"
                  title="TrueArk"
                >
                  <img
                    src="/logo-mark.png"
                    alt="TrueArk"
                    className="h-7 w-auto object-contain hover:scale-105 transition-transform"
                  />
                </Link>
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <nav aria-label="User Portal Navigation" className="flex flex-col gap-1">
            {primaryNavItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/company-admin'}
                onClick={onClose}
                title={isCollapsed ? item.label : undefined}
                className={navLinkClass}
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
                {!isCollapsed && <span>{item.label}</span>}
              </NavLink>
            ))}

            {/* Masters Collapsible Menu */}
            <div className="flex flex-col">
              <button
                type="button"
                onClick={() => setMastersOpen((prev) => !prev)}
                aria-expanded={mastersOpen}
                title={isCollapsed ? 'Masters' : undefined}
                className={`w-full flex items-center ${
                  isCollapsed ? 'justify-center p-2.5' : 'justify-between gap-2 px-3 py-2.5'
                } rounded font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                  isMastersActive
                    ? 'bg-primary-container text-primary font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                }`}
              >
                <span className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    folder_managed
                  </span>
                  {!isCollapsed && <span>Masters</span>}
                </span>
                {!isCollapsed && (
                  <span
                    className={`material-symbols-outlined text-[18px] transition-transform duration-state-change ${
                      mastersOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                )}
              </button>

              {mastersOpen && (
                <div
                  className={`mt-1 flex flex-col gap-1 ${
                    isCollapsed ? 'items-center pt-1' : 'ml-3 pl-3 border-l border-outline-variant'
                  }`}
                >
                  {masterSubItems.map((sub) => {
                    const isSubActive =
                      location.pathname === sub.to || location.pathname.startsWith(`${sub.to}/`);
                    return (
                      <NavLink
                        key={sub.label}
                        to={sub.to}
                        onClick={onClose}
                        title={isCollapsed ? sub.label : undefined}
                        className={`flex items-center ${
                          isCollapsed ? 'justify-center w-9 h-9 p-0' : 'gap-2.5 px-2.5 py-2'
                        } rounded font-label text-label-md transition-colors duration-state-change ${
                          isSubActive
                            ? 'bg-primary text-on-primary'
                            : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[17px] shrink-0" aria-hidden="true">
                          {sub.icon}
                        </span>
                        {!isCollapsed && <span>{sub.label}</span>}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>

            {secondaryNavItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={onClose}
                title={isCollapsed ? item.label : undefined}
                className={navLinkClass}
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
                {!isCollapsed && <span>{item.label}</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer: Valuer Profile */}
        <div
          className={`pt-4 border-t border-outline-variant ${
            isCollapsed ? 'flex flex-col items-center gap-2 px-1' : 'px-2 flex items-center justify-between gap-2'
          }`}
        >
          {isCollapsed ? (
            <>
              <div
                className="w-8 h-8 rounded-full bg-primary-container text-primary font-label text-label-sm flex items-center justify-center shrink-0 cursor-default"
                title="Arjun Mehta (Lead Certified Valuer)"
              >
                AM
              </div>
              <Link
                to="/login"
                title="Sign Out"
                aria-label="Sign Out"
                className="inline-flex items-center justify-center w-8 h-8 rounded text-outline hover:bg-surface-container-low hover:text-primary transition-colors duration-state-change shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
              </Link>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-primary-container text-primary font-label text-label-sm flex items-center justify-center shrink-0">
                  AM
                </div>
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-primary truncate">Arjun Mehta</p>
                  <p className="font-body text-body-sm text-outline truncate">Lead Certified Valuer</p>
                </div>
              </div>
              <Link
                to="/login"
                title="Sign Out"
                aria-label="Sign Out"
                className="inline-flex items-center justify-center w-7 h-7 rounded text-outline hover:bg-surface-container-low hover:text-primary transition-colors duration-state-change shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
              </Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
