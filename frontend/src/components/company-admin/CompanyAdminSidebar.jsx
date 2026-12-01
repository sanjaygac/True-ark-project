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

  // Persistent Collapsed state for desktop (synced with top navbar toggle)
  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem('trueark_company_sidebar_collapsed') === 'true';
  });

  useEffect(() => {
    const handleSync = (e) => {
      if (e.detail?.portal === 'company') {
        setIsCollapsed(Boolean(e.detail.collapsed));
      }
    };
    const handleStorage = (e) => {
      if (e.key === 'trueark_company_sidebar_collapsed') {
        setIsCollapsed(e.newValue === 'true');
      }
    };
    window.addEventListener('trueark-sidebar-collapse-change', handleSync);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('trueark-sidebar-collapse-change', handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    if (isMastersActive) {
      setMastersOpen(true);
    }
  }, [isMastersActive]);

  const navLinkClass = ({ isActive }) =>
    `flex items-center ${
      isCollapsed ? 'justify-center p-2' : 'gap-2.5 px-2 py-2'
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
          flex flex-col overflow-y-auto overflow-x-hidden
          transform transition-all duration-300 ease-in-out
          ${isOpen ? 'translate-x-0 w-56 px-2.5 py-4' : '-translate-x-full w-56 px-2.5 py-4'}
          lg:static lg:translate-x-0 lg:z-20
          ${isCollapsed ? 'lg:w-[60px] lg:px-1.5 lg:py-4' : 'lg:w-56 lg:px-2.5 lg:py-4'}
        `}
      >
        <div className="flex flex-col gap-4">
          {/* Brand Logo */}
          <div className="px-1.5 pt-0.5">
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
                  className="h-10 sm:h-11 w-auto object-contain hover:opacity-90 transition-opacity"
                />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="lg:hidden inline-flex items-center justify-center w-7 h-7 rounded text-on-surface-variant hover:bg-surface-container-low cursor-pointer"
                aria-label="Close sidebar"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {/* Desktop Collapsed View (Arrow mark at the top) */}
            {isCollapsed && (
              <div className="hidden lg:flex flex-col items-center w-full">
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
                    className="h-9 w-auto object-contain hover:scale-105 transition-transform"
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
                  isCollapsed ? 'justify-center p-2' : 'justify-between gap-2 px-2 py-2'
                } rounded font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                  isMastersActive
                    ? 'bg-primary-container text-primary font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                }`}
              >
                <span className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-2.5'}`}>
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
                    isCollapsed ? 'items-center pt-1' : 'ml-2.5 pl-2 border-l border-outline-variant'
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
                          isCollapsed ? 'justify-center w-9 h-9 p-0' : 'gap-2 px-2 py-1.5'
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
      </aside>
    </>
  );
}
