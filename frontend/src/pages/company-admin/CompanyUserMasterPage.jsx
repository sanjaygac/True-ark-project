import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import CompanyAdminSidebar from '../../components/company-admin/CompanyAdminSidebar';
import PortalTopNavbar from '../../components/common/PortalTopNavbar';
import SearchableSelect from '../../components/common/SearchableSelect';
import ActionMenu from '../../components/common/ActionMenu';

const statusFilterOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'Active', label: 'Active' },
  { value: 'Invited', label: 'Invited' },
  { value: 'Suspended', label: 'Suspended' },
];

const initialUsers = [
  {
    id: 'USR-001',
    name: 'Arjun Mehta',
    email: 'arjun.mehta@apexvaluations.in',
    company: 'Apex Valuation Associates',
    role: 'Lead Certified Valuer',
    status: 'Active',
  },
  {
    id: 'USR-002',
    name: 'Priya Nair',
    email: 'priya.nair@kaverihousing.in',
    company: 'Kaveri Housing Finance',
    role: 'Org Admin',
    status: 'Active',
  },
  {
    id: 'USR-003',
    name: 'Vikram Rao',
    email: 'vikram.rao@southernland.in',
    company: 'Southern Land Advisors',
    role: 'Field Valuer',
    status: 'Invited',
  },
  {
    id: 'USR-004',
    name: 'Deepak Menon',
    email: 'deepak.m@apexvaluations.in',
    company: 'Apex Valuation Associates',
    role: 'Senior Valuer',
    status: 'Active',
  },
  {
    id: 'USR-005',
    name: 'Kavitha Rajan',
    email: 'kavitha.r@deccanrealty.in',
    company: 'Deccan Realty Audit',
    role: 'Reviewer',
    status: 'Suspended',
  },
];

export default function CompanyUserMasterPage() {
  const [users, setUsers] = useState(initialUsers);
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const tableRef = useRef(null);

  useEffect(() => {
    document.title = 'User Master — TrueArk';
  }, []);

  // Close open dropdown menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (tableRef.current && !tableRef.current.contains(event.target)) {
        setActiveMenuId(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleRowMenu = (id) => {
    setActiveMenuId((prev) => (prev === id ? null : id));
  };

  const toggleRowStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextStatus = u.status === 'Active' ? 'Suspended' : 'Active';
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
    setActiveMenuId(null);
  };

  const getStatusBadge = (status) => {
    if (status === 'Active') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
          Active
        </span>
      );
    }
    if (status === 'Invited') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
          Invited
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container font-label text-label-sm">
        {status}
      </span>
    );
  };

  const filteredUsers = users.filter((u) => {
    return statusFilter === 'all' || u.status === statusFilter;
  });

  return (
    <div className="h-screen flex bg-surface text-on-surface font-body antialiased overflow-hidden relative">
      {/* Left Navigation Sidebar (Company Admin Portal Only) */}
      <CompanyAdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        <PortalTopNavbar portal="company" onMenuToggle={() => setSidebarOpen((prev) => !prev)} />
        <div className="flex-1 min-w-0 flex flex-col overflow-y-auto overflow-x-hidden">
        {/* Main Workspace (same gap size as Company Master & Plan Master) */}
        <main className="p-3 sm:p-4 lg:p-5 2xl:p-6 flex-1 flex flex-col gap-3 max-w-[1760px] w-full mx-auto min-w-0" ref={tableRef}>
          {/* Main Data Table Card */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm overflow-visible">
            <div className="px-3.5 sm:px-4 py-3 border-b border-outline-variant flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="font-headline text-headline-sm text-primary">All Registered Users</h2>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Showing {filteredUsers.length} of {users.length} users
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto shrink-0">
                {/* Searchable Status Filter Dropdown */}
                <div className="w-36 shrink-0">
                  <SearchableSelect
                    value={statusFilter}
                    onChange={(val) => setStatusFilter(val)}
                    options={statusFilterOptions}
                    placeholder="All Status"
                    searchPlaceholder="Search status..."
                    ariaLabel="Filter by Status"
                  />
                </div>

                {/* Primary Add Button */}
                <Link
                  to="/company-admin/masters/user/add"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded bg-tertiary text-on-tertiary font-label text-label-md hover:opacity-95 transition-colors duration-state-change whitespace-nowrap shrink-0 shadow-xs"
                >
                  <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                    add
                  </span>
                  <span>Add New User</span>
                </Link>
              </div>
            </div>
            <div className="rounded-md overflow-x-auto lg:overflow-visible">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                      User ID
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                      Full Name
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                      Email
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                      Company
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                      Role
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                      Status
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant text-right whitespace-nowrap">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-3 py-6 text-center text-outline font-body text-body-md">
                        No users match the selected criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((user, index) => {
                      const openUpward = index >= filteredUsers.length - 2 && filteredUsers.length > 2;
                      return (
                        <tr
                          key={user.id}
                          className="user-row hover:bg-surface-container-low/50 transition-colors duration-state-change"
                        >
                          <td className="px-2.5 xl:px-3 py-2.5 font-mono text-[11px] xl:text-mono-md text-primary whitespace-nowrap">
                            {user.id}
                          </td>
                          <td className="px-2.5 xl:px-3 py-2.5">
                            <p className="font-title text-title-sm text-primary whitespace-nowrap">
                              {user.name}
                            </p>
                          </td>
                          <td className="px-2.5 xl:px-3 py-2.5 font-body text-body-sm text-on-surface-variant">
                            {user.email}
                          </td>
                          <td className="px-2.5 xl:px-3 py-2.5 font-body text-body-sm text-on-surface">
                            {user.company}
                          </td>
                          <td className="px-2.5 xl:px-3 py-2.5 font-body text-body-sm text-on-surface whitespace-nowrap">
                            {user.role}
                          </td>
                          <td className="px-2.5 xl:px-3 py-2.5 whitespace-nowrap">
                            {getStatusBadge(user.status)}
                          </td>
                          <td className="px-2.5 xl:px-3 py-2.5 text-right whitespace-nowrap">
                            <ActionMenu
                              align="right"
                              openUpward={openUpward}
                              items={[
                                {
                                  label: 'View',
                                  icon: 'visibility',
                                  to: `/company-admin/masters/user/view/${user.id}`,
                                },
                                {
                                  label: 'Edit',
                                  icon: 'edit',
                                  to: `/company-admin/masters/user/edit/${user.id}`,
                                },
                                {
                                  label: 'Reset Password',
                                  icon: 'lock_reset',
                                  onClick: () => {
                                    alert(`Password reset link sent to ${user.email}`);
                                  },
                                },
                                {
                                  label: 'Status Change',
                                  icon: 'sync_alt',
                                  onClick: () => toggleRowStatus(user.id),
                                },
                              ]}
                              ariaLabel={`Actions for ${user.name}`}
                            />
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
        </div>
      </div>
    </div>
  );
}
