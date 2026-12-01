import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { getStoredClients } from '../../utils/clientStore';
import { getStoredProperties } from '../../utils/propertyStore';

const COMPANY_PAGES = [
  { label: 'Dashboard', subtitle: 'Overview & valuation metrics', icon: 'dashboard', to: '/company-admin', category: 'Page' },
  { label: 'Valuations', subtitle: 'All valuation assignments', icon: 'add_location_alt', to: '/company-admin/valuation', category: 'Page' },
  { label: 'Add New Valuation', subtitle: 'Start 6-part Form-A valuation', icon: 'add_circle', to: '/company-admin/valuation/new', category: 'Action' },
  { label: 'Valuation Approvals', subtitle: 'Review & approve pending reports', icon: 'fact_check', to: '/company-admin/approval', category: 'Page' },
  { label: 'Property Master', subtitle: 'Registered properties & GPS records', icon: 'home_work', to: '/company-admin/masters/property', category: 'Master' },
  { label: 'Client Master', subtitle: 'Borrowers, developers & KYC records', icon: 'groups', to: '/company-admin/masters/client', category: 'Master' },
  { label: 'User Master', subtitle: 'Team members & valuer roles', icon: 'person', to: '/company-admin/masters/user', category: 'Master' },
  { label: 'Add New User', subtitle: 'Invite valuer or reviewer', icon: 'person_add', to: '/company-admin/masters/user/add', category: 'Action' },
  { label: 'Permission Matrix', subtitle: 'Role access & module permissions', icon: 'admin_panel_settings', to: '/company-admin/permission-matrix', category: 'Page' },
  { label: 'Report Preview', subtitle: 'Certified A4 valuation report', icon: 'description', to: '/company-admin/reports', category: 'Page' },
];

const COMPANY_VALUATIONS = [
  { label: '#TA-2026-089 — Kelambakkam, S.No 142/3B', subtitle: 'Raghavan Nair • Certified', icon: 'assignment_turned_in', to: '/company-admin/valuation', category: 'Valuation' },
  { label: '#TA-2026-088 — Sriperumbudur, S.No 88/1A', subtitle: 'Sri Lakshmi Developers • In Review', icon: 'pending_actions', to: '/company-admin/approval', category: 'Valuation' },
  { label: '#TA-2026-087 — Pollachi, Patta No. 419', subtitle: 'Karthik Sundaram • Certified', icon: 'assignment_turned_in', to: '/company-admin/valuation', category: 'Valuation' },
  { label: '#TA-2026-086 — Sarjapur Road, S.No 51/4', subtitle: 'Meera Krishnan • Draft', icon: 'edit_document', to: '/company-admin/valuation', category: 'Valuation' },
  { label: '#TA-2026-085 — Oragadam, S.No 204/2C', subtitle: 'Vanguard Auto Components • Certified', icon: 'assignment_turned_in', to: '/company-admin/valuation', category: 'Valuation' },
  { label: '#TA-2026-084 — Whitefield, Khata 712/9', subtitle: 'Ananya Deshmukh • In Review', icon: 'pending_actions', to: '/company-admin/approval', category: 'Valuation' },
];

const SAAS_PAGES = [
  { label: 'Overview', subtitle: 'Platform KPIs & tenant growth', icon: 'dashboard', to: '/saas-admin', category: 'Page' },
  { label: 'Company Master', subtitle: 'Manage tenant valuation firms', icon: 'corporate_fare', to: '/saas-admin/company-master', category: 'Master' },
  { label: 'Add New Company', subtitle: 'Onboard new valuation tenant', icon: 'domain_add', to: '/saas-admin/company-master/add', category: 'Action' },
  { label: 'Plan Master', subtitle: 'Subscription tiers & pricing', icon: 'workspace_premium', to: '/saas-admin/plan-master', category: 'Master' },
  { label: 'Create New Plan', subtitle: 'Configure subscription plan', icon: 'add_card', to: '/saas-admin/plan-master/add', category: 'Action' },
  { label: 'Guideline Rate Master', subtitle: 'Statutory land & SRO rates', icon: 'map', to: '/saas-admin/rates', category: 'Page' },
  { label: 'Billing & Invoices', subtitle: 'Tenant invoices & collections', icon: 'receipt_long', to: '/saas-admin/billing', category: 'Page' },
  { label: 'Audit Logs', subtitle: 'Security & compliance trail', icon: 'history', to: '/saas-admin/audit', category: 'Page' },
];

const INITIAL_NOTIFICATIONS = {
  company: [
    {
      id: 'n1',
      title: 'Valuation #TA-2026-088 Pending Approval',
      detail: 'Submitted by Vikram Rao • Sri Lakshmi Developers',
      time: '12m ago',
      unread: true,
      to: '/company-admin/approval',
      icon: 'pending_actions',
    },
    {
      id: 'n2',
      title: 'Report #TA-2026-089 Certified',
      detail: 'Kelambakkam residential plot ready for bank dispatch',
      time: '2h ago',
      unread: true,
      to: '/company-admin/reports',
      icon: 'verified',
    },
    {
      id: 'n3',
      title: 'Client KYC Verified (#CL-2026-005)',
      detail: 'Vanguard Auto Components Pvt. Ltd. documents verified',
      time: 'Yesterday',
      unread: false,
      to: '/company-admin/masters/client',
      icon: 'verified_user',
    },
  ],
  saas: [
    {
      id: 's1',
      title: 'New Tenant Onboarding: Southern Advisors',
      detail: 'Pro Plan activation pending verification',
      time: '18m ago',
      unread: true,
      to: '/saas-admin/company-master',
      icon: 'corporate_fare',
    },
    {
      id: 's2',
      title: 'Enterprise Plan Renewal Completed',
      detail: 'Apex Valuations renewed annual quota',
      time: '3h ago',
      unread: false,
      to: '/saas-admin/plan-master',
      icon: 'workspace_premium',
    },
  ],
};

export default function PortalTopNavbar({ portal = 'company', onMenuToggle }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(
    () => INITIAL_NOTIFICATIONS[portal] || INITIAL_NOTIFICATIONS.company
  );

  const [searchPos, setSearchPos] = useState(null);
  const [notifPos, setNotifPos] = useState(null);
  const [userPos, setUserPos] = useState(null);

  const sidebarStorageKey =
    portal === 'saas' ? 'trueark_saas_sidebar_collapsed' : 'trueark_company_sidebar_collapsed';

  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(sidebarStorageKey) === 'true';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setSidebarCollapsed(localStorage.getItem(sidebarStorageKey) === 'true');
    const handleSidebarSync = (e) => {
      if (e.detail?.portal === portal) {
        setSidebarCollapsed(Boolean(e.detail.collapsed));
      }
    };
    window.addEventListener('trueark-sidebar-collapse-change', handleSidebarSync);
    return () => window.removeEventListener('trueark-sidebar-collapse-change', handleSidebarSync);
  }, [portal, sidebarStorageKey]);

  const handleToggleSidebarCollapse = () => {
    const next = !sidebarCollapsed;
    setSidebarCollapsed(next);
    localStorage.setItem(sidebarStorageKey, String(next));
    window.dispatchEvent(
      new CustomEvent('trueark-sidebar-collapse-change', { detail: { portal, collapsed: next } })
    );
  };

  const searchContainerRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchPortalRef = useRef(null);

  const notifBtnRef = useRef(null);
  const notifPortalRef = useRef(null);

  const userBtnRef = useRef(null);
  const userPortalRef = useRef(null);

  const userProfile =
    portal === 'saas'
      ? { name: 'Vikramaditya Rao', role: 'Super Admin', initials: 'VR' }
      : { name: 'Arjun Mehta', role: 'Lead Certified Valuer', initials: 'AM' };

  const syncPositions = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (searchFocused && searchContainerRef.current) {
      const r = searchContainerRef.current.getBoundingClientRect();
      setSearchPos({ top: r.bottom + 6, left: r.left, width: r.width });
    }
    if (notifOpen && notifBtnRef.current) {
      const r = notifBtnRef.current.getBoundingClientRect();
      setNotifPos({ top: r.bottom + 8, right: Math.max(8, window.innerWidth - r.right) });
    }
    if (userMenuOpen && userBtnRef.current) {
      const r = userBtnRef.current.getBoundingClientRect();
      setUserPos({ top: r.bottom + 8, right: Math.max(8, window.innerWidth - r.right) });
    }
  }, [searchFocused, notifOpen, userMenuOpen]);

  useEffect(() => {
    syncPositions();
    if (searchFocused || notifOpen || userMenuOpen) {
      window.addEventListener('resize', syncPositions);
      window.addEventListener('scroll', syncPositions, true);
      return () => {
        window.removeEventListener('resize', syncPositions);
        window.removeEventListener('scroll', syncPositions, true);
      };
    }
  }, [searchFocused, notifOpen, userMenuOpen, syncPositions]);

  // Keyboard shortcut Ctrl/Cmd + K to focus universal search, Escape to close popovers
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchFocused(true);
      } else if (e.key === 'Escape') {
        setSearchFocused(false);
        setNotifOpen(false);
        setUserMenuOpen(false);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close popovers on outside click (checking both triggers and portaled menus)
  useEffect(() => {
    const handleClickOutside = (e) => {
      const insideSearch =
        searchContainerRef.current?.contains(e.target) || searchPortalRef.current?.contains(e.target);
      const insideNotif =
        notifBtnRef.current?.contains(e.target) || notifPortalRef.current?.contains(e.target);
      const insideUser =
        userBtnRef.current?.contains(e.target) || userPortalRef.current?.contains(e.target);

      if (!insideSearch) setSearchFocused(false);
      if (!insideNotif) setNotifOpen(false);
      if (!insideUser) setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const basePages = portal === 'saas' ? SAAS_PAGES : COMPANY_PAGES;

    if (!q) {
      return basePages.slice(0, 6);
    }

    const pageHits = basePages.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );

    if (portal === 'saas') {
      return pageHits.slice(0, 8);
    }

    const valuationHits = COMPANY_VALUATIONS.filter(
      (item) => item.label.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    );

    const clientHits = getStoredClients()
      .filter(
        (c) =>
          (c.clientName || '').toLowerCase().includes(q) ||
          (c.code || '').toLowerCase().includes(q) ||
          (c.panNumber || '').toLowerCase().includes(q) ||
          (c.city || '').toLowerCase().includes(q)
      )
      .slice(0, 4)
      .map((c) => ({
        label: `${c.clientName} (${c.code})`,
        subtitle: `${c.clientType} • ${c.city || 'India'}`,
        icon: 'groups',
        to: '/company-admin/masters/client',
        category: 'Client',
      }));

    const propertyHits = getStoredProperties()
      .filter(
        (p) =>
          (p.property || '').toLowerCase().includes(q) ||
          (p.code || '').toLowerCase().includes(q) ||
          (p.owner || '').toLowerCase().includes(q) ||
          (p.district || '').toLowerCase().includes(q)
      )
      .slice(0, 4)
      .map((p) => ({
        label: `${p.property} (${p.code})`,
        subtitle: `${p.owner} • ${p.propertyType}`,
        icon: 'home_work',
        to: '/company-admin/masters/property',
        category: 'Property',
      }));

    return [...pageHits, ...valuationHits, ...clientHits, ...propertyHits].slice(0, 10);
  }, [searchQuery, portal]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleSelectResult = (item) => {
    setSearchFocused(false);
    setSearchQuery('');
    navigate(item.to);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleLogout = () => {
    setUserMenuOpen(false);
    navigate('/login');
  };

  const handleToggleUserMenu = () => {
    if (!userMenuOpen && userBtnRef.current) {
      const r = userBtnRef.current.getBoundingClientRect();
      setUserPos({ top: r.bottom + 8, right: Math.max(8, window.innerWidth - r.right) });
    }
    setUserMenuOpen((prev) => !prev);
    setNotifOpen(false);
    setSearchFocused(false);
  };

  const handleToggleNotif = () => {
    if (!notifOpen && notifBtnRef.current) {
      const r = notifBtnRef.current.getBoundingClientRect();
      setNotifPos({ top: r.bottom + 8, right: Math.max(8, window.innerWidth - r.right) });
    }
    setNotifOpen((prev) => !prev);
    setUserMenuOpen(false);
    setSearchFocused(false);
  };

  const handleFocusSearch = () => {
    if (searchContainerRef.current) {
      const r = searchContainerRef.current.getBoundingClientRect();
      setSearchPos({ top: r.bottom + 6, left: r.left, width: r.width });
    }
    setSearchFocused(true);
    setNotifOpen(false);
    setUserMenuOpen(false);
  };

  return (
    <div className="bg-surface-container-lowest border-b border-outline-variant px-3 sm:px-5 lg:px-6 2xl:px-8 py-2 shrink-0 z-40 relative">
      <div className="max-w-[1760px] w-full mx-auto flex items-center justify-between gap-2.5 sm:gap-4">
        {/* Left: Sidebar Toggle Controls + Universal Search Bar */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          {onMenuToggle && (
            <button
              type="button"
              onClick={onMenuToggle}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors shrink-0 cursor-pointer"
              aria-label="Open navigation menu"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>
          )}

          {/* Desktop Sidebar Collapse Toggle */}
          <button
            type="button"
            onClick={handleToggleSidebarCollapse}
            className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors shrink-0 cursor-pointer"
            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            aria-label={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            aria-pressed={sidebarCollapsed}
          >
            <span className="material-symbols-outlined text-[20px]">
              {sidebarCollapsed ? 'menu' : 'menu_open'}
            </span>
          </button>

          {/* Universal Search Bar (aligned left beside sidebar toggle) */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-md lg:max-w-lg">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px] select-none pointer-events-none"
            >
              search
            </span>
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onFocus={handleFocusSearch}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                handleFocusSearch();
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchResults.length > 0) {
                  e.preventDefault();
                  handleSelectResult(searchResults[0]);
                }
              }}
              placeholder={
                portal === 'saas'
                  ? 'Universal search: companies, plans, billing...'
                  : 'Universal search: valuations, clients, properties, screens...'
              }
              aria-label="Universal Search"
              className="w-full h-9 rounded-md border border-outline-variant bg-surface pl-9 pr-14 font-body text-[12.5px] text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-colors"
            />
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border border-outline-variant bg-surface-container-lowest text-[10.5px] font-mono text-outline absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none select-none">
              Ctrl K
            </span>
          </div>
        </div>

        {/* Right: Notification Icon & User Account Dropdown (with Logout) */}
        <div className="flex items-center justify-end gap-2 sm:gap-2.5 justify-self-end shrink-0">
          {/* Notification Bell */}
          <button
            ref={notifBtnRef}
            type="button"
            onClick={handleToggleNotif}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className={`relative inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant transition-colors cursor-pointer ${
              notifOpen
                ? 'bg-primary-container text-primary border-primary/40'
                : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">notifications</span>
            {unreadCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-tertiary ring-2 ring-surface-container-lowest"
              />
            )}
          </button>

          {/* Separate User Icon & Name with Account Logout Trigger */}
          <div ref={userBtnRef} className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleUserMenu}
              aria-label="User profile and logout"
              aria-haspopup="menu"
              aria-expanded={userMenuOpen}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer shrink-0 ${
                userMenuOpen
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-primary-container text-primary border-outline-variant hover:border-primary/40 hover:bg-primary hover:text-on-primary'
              }`}
              title={`${userProfile.name} (${userProfile.role})`}
            >
              <span className="material-symbols-outlined text-[20px]">person</span>
            </button>

            <button
              type="button"
              onClick={handleToggleUserMenu}
              aria-haspopup="menu"
              aria-expanded={userMenuOpen}
              className="hidden sm:inline-flex items-center gap-0.5 font-label text-[12px] font-medium text-primary hover:text-tertiary transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{userProfile.name}</span>
              <span
                className={`material-symbols-outlined text-[15px] text-on-surface-variant transition-transform duration-150 ${
                  userMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Portal: Universal Search Results Dropdown */}
      {searchFocused &&
        searchPos &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={searchPortalRef}
            style={{
              position: 'fixed',
              top: searchPos.top,
              left: searchPos.left,
              width: searchPos.width,
              zIndex: 9999,
            }}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg shadow-xl overflow-hidden"
          >
            <div className="px-3 py-1.5 border-b border-outline-variant bg-surface-container-low/60 flex items-center justify-between text-[11px] font-label text-on-surface-variant">
              <span>{searchQuery.trim() ? 'Search Results' : 'Quick Jump'}</span>
              <span>{searchResults.length} matches</span>
            </div>
            {searchResults.length === 0 ? (
              <div className="px-4 py-6 text-center font-body text-[12.5px] text-outline">
                No matching screens, valuations, clients, or properties found.
              </div>
            ) : (
              <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
                {searchResults.map((item, idx) => (
                  <button
                    key={`${item.to}-${item.label}-${idx}`}
                    type="button"
                    onClick={() => handleSelectResult(item)}
                    className="w-full text-left px-2.5 py-2 rounded-md hover:bg-surface-container-low flex items-center justify-between gap-2.5 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-7 h-7 rounded bg-primary-container/70 text-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
                      </span>
                      <div className="min-w-0">
                        <p className="font-body text-[12.5px] font-medium text-primary truncate">
                          {item.label}
                        </p>
                        <p className="font-body text-[11px] text-on-surface-variant truncate">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10.5px] font-label px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant border border-outline-variant shrink-0">
                      {item.category}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>,
          document.body
        )}

      {/* Portal: Notification Dropdown */}
      {notifOpen &&
        notifPos &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={notifPortalRef}
            style={{
              position: 'fixed',
              top: notifPos.top,
              right: notifPos.right,
              zIndex: 9999,
            }}
            className="w-80 max-w-[calc(100vw-24px)] bg-surface-container-lowest border border-outline-variant rounded-lg shadow-xl overflow-hidden"
          >
            <div className="px-4 py-2.5 border-b border-outline-variant flex items-center justify-between gap-2 bg-surface-container-low/50">
              <div className="flex items-center gap-2">
                <span className="font-headline text-[13.5px] font-semibold text-primary">
                  Notifications
                </span>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-tertiary/15 text-tertiary font-label text-[10.5px] font-semibold tabular-nums">
                    {unreadCount} new
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  className="font-label text-[11px] text-tertiary hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-72 overflow-y-auto divide-y divide-outline-variant/60">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setNotifications((prev) =>
                      prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item))
                    );
                    setNotifOpen(false);
                    navigate(n.to);
                  }}
                  className={`w-full text-left px-4 py-3 flex items-start gap-2.5 hover:bg-surface-container-low/70 transition-colors cursor-pointer ${
                    n.unread ? 'bg-primary-container/10' : ''
                  }`}
                >
                  <span className="w-7 h-7 rounded-md bg-primary-container/60 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[16px]">{n.icon}</span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-body text-[12.5px] font-semibold text-primary leading-snug">
                        {n.title}
                      </p>
                      {n.unread && (
                        <span className="w-1.5 h-1.5 rounded-full bg-tertiary shrink-0 mt-1.5" />
                      )}
                    </div>
                    <p className="font-body text-[11.5px] text-on-surface-variant mt-0.5 line-clamp-2">
                      {n.detail}
                    </p>
                    <span className="font-body text-[10.5px] text-outline mt-1 block">
                      {n.time}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}

      {/* Portal: User Account & Logout Dropdown */}
      {userMenuOpen &&
        userPos &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={userPortalRef}
            role="menu"
            style={{
              position: 'fixed',
              top: userPos.top,
              right: userPos.right,
              zIndex: 9999,
            }}
            className="w-60 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-xl overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-outline-variant bg-surface-container-low/40 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-primary-container text-primary font-label text-label-sm font-semibold flex items-center justify-center shrink-0">
                {userProfile.initials}
              </div>
              <div className="min-w-0">
                <p className="font-label text-[13px] font-semibold text-primary truncate">
                  {userProfile.name}
                </p>
                <p className="font-body text-[11px] text-on-surface-variant truncate">
                  {userProfile.role}
                </p>
              </div>
            </div>

            <div className="p-1.5">
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="w-full px-3 py-2 rounded-md flex items-center gap-2.5 text-left font-label text-[13px] font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                <span>Logout</span>
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
