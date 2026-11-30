import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const navItems = [
  { label: 'Overview', icon: 'dashboard', to: '/saas-admin' },
  { label: 'Company Master', icon: 'corporate_fare', to: '/saas-admin/company-master' },
  { label: 'Plan Master', icon: 'workspace_premium', to: '/saas-admin/plan-master' },
  { label: 'Guideline Rate Master', icon: 'map', to: '/saas-admin/rates' },
  { label: 'Billing & Invoices', icon: 'receipt_long', to: '/saas-admin/billing' },
  { label: 'Audit Logs', icon: 'history', to: '/saas-admin/audit' },
];

export default function SaasAdminSidebar({ isOpen, onClose }) {
  // Persistent Collapsed state for desktop
  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem('trueark_saas_sidebar_collapsed') === 'true';
  });

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('trueark_saas_sidebar_collapsed', String(next));
      return next;
    });
  };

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
        aria-label="SaaS Admin Sidebar"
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
                to="/saas-admin"
                onClick={onClose}
                className="inline-flex items-center focus:outline-none focus:ring-2 focus:ring-primary/20 rounded cursor-pointer"
                aria-label="TrueArk Admin Overview"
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
                  to="/saas-admin"
                  onClick={onClose}
                  className="inline-flex items-center justify-center focus:outline-none rounded cursor-pointer p-1"
                  aria-label="TrueArk Admin Overview"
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

          {/* Navigation Menu */}
          <nav aria-label="SaaS Admin Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/saas-admin'}
                onClick={onClose}
                title={isCollapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center ${
                    isCollapsed ? 'justify-center p-2.5' : 'gap-3 px-3 py-2.5'
                  } rounded font-label text-label-md transition-colors duration-state-change ${
                    isActive
                      ? 'bg-secondary-container text-primary font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`material-symbols-outlined text-title-md shrink-0 ${
                        isActive ? 'text-tertiary' : ''
                      }`}
                    >
                      {item.icon}
                    </span>
                    {!isCollapsed && <span>{item.label}</span>}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div
          className={`pt-4 border-t border-outline-variant ${
            isCollapsed ? 'flex justify-center px-1' : 'px-2 flex items-center justify-center'
          }`}
        >
          <Link
            to="/login"
            onClick={onClose}
            title="Logout"
            aria-label="Logout"
            className={`${
              isCollapsed ? 'w-8 h-8' : 'w-full gap-2 px-3 py-2'
            } inline-flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container-low hover:text-primary font-label text-label-md transition-colors duration-state-change`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              logout
            </span>
            {!isCollapsed && <span>Logout</span>}
          </Link>
        </div>
      </aside>
    </>
  );
}
