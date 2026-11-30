import React, { useState, useEffect } from 'react';
import CompanyAdminSidebar from '../../components/company-admin/CompanyAdminSidebar';
import SearchableSelect from '../../components/common/SearchableSelect';
import { getStoredClients, saveStoredClients } from '../../utils/clientStore';

const statusFilterOptions = [
  { value: 'All Status', label: 'All Status' },
  { value: 'Verified', label: 'Verified' },
  { value: 'In Review', label: 'In Review' },
  { value: 'Draft', label: 'Draft' },
];

const typeFilterOptions = [
  { value: 'All Types', label: 'All Types' },
  { value: 'Individual', label: 'Individual' },
  { value: 'Corporate / Pvt Ltd', label: 'Corporate / Pvt Ltd' },
  { value: 'Partnership Firm', label: 'Partnership Firm' },
  { value: 'Proprietorship', label: 'Proprietorship' },
  { value: 'Builder / Developer', label: 'Builder / Developer' },
  { value: 'Trust / Society', label: 'Trust / Society' },
];

const stateOptions = [
  'Tamil Nadu',
  'Karnataka',
  'Kerala',
  'Andhra Pradesh',
  'Telangana',
  'Maharashtra',
  'Delhi',
  'Gujarat',
  'Haryana',
  'West Bengal',
  'Other',
];

export default function CompanyClientMasterPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [clients, setClients] = useState(() => getStoredClients());

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Form State for Add / Edit
  const [formData, setFormData] = useState({
    clientName: '',
    clientType: 'Individual',
    phone: '',
    email: '',
    panNumber: '',
    aadharNumber: '',
    address: '',
    city: '',
    state: 'Tamil Nadu',
    pincode: '',
    gstin: '',
    status: 'Verified',
    notes: '',
  });

  useEffect(() => {
    document.title = 'Client Master — TrueArk';
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const filteredClients = clients.filter((item) => {
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.code.toLowerCase().includes(query) ||
      item.clientName.toLowerCase().includes(query) ||
      (item.phone && item.phone.toLowerCase().includes(query)) ||
      (item.email && item.email.toLowerCase().includes(query)) ||
      (item.panNumber && item.panNumber.toLowerCase().includes(query)) ||
      (item.aadharNumber && item.aadharNumber.toLowerCase().includes(query)) ||
      (item.city && item.city.toLowerCase().includes(query)) ||
      (item.pincode && item.pincode.toLowerCase().includes(query));

    const matchesStatus =
      statusFilter === 'All Status' || item.status.toLowerCase() === statusFilter.toLowerCase();

    const matchesType =
      typeFilter === 'All Types' || item.clientType.toLowerCase() === typeFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Verified':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
            Verified
          </span>
        );
      case 'In Review':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
            In Review
          </span>
        );
      case 'Draft':
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label text-label-sm">
            {status}
          </span>
        );
    }
  };

  const handleOpenAddModal = () => {
    setFormData({
      clientName: '',
      clientType: 'Individual',
      phone: '',
      email: '',
      panNumber: '',
      aadharNumber: '',
      address: '',
      city: '',
      state: 'Tamil Nadu',
      pincode: '',
      gstin: '',
      status: 'Verified',
      notes: '',
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (client) => {
    setSelectedClient(client);
    setFormData({
      clientName: client.clientName,
      clientType: client.clientType || 'Individual',
      phone: client.phone || '',
      email: client.email || '',
      panNumber: client.panNumber || '',
      aadharNumber: client.aadharNumber || '',
      address: client.address || '',
      city: client.city || '',
      state: client.state || 'Tamil Nadu',
      pincode: client.pincode || '',
      gstin: client.gstin || '',
      status: client.status || 'Verified',
      notes: client.notes || '',
    });
    setIsEditModalOpen(true);
  };

  const handleOpenViewModal = (client) => {
    setSelectedClient(client);
    setIsViewModalOpen(true);
  };

  // Format Aadhaar in 4-digit groups (e.g. 1234 5678 9012)
  const formatAadhaarInput = (val) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 12);
    const parts = cleaned.match(/.{1,4}/g);
    return parts ? parts.join(' ') : cleaned;
  };

  // Format PAN in uppercase (e.g. ABCDE1234F)
  const formatPanInput = (val) => {
    return val.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10);
  };

  // Format Phone
  const formatPhoneInput = (val) => {
    const cleaned = val.replace(/[^\d+ ]/g, '');
    return cleaned.slice(0, 16);
  };

  const handleSaveNewClient = (e) => {
    e.preventDefault();
    if (!formData.clientName.trim()) {
      alert('Client / Entity Name is required.');
      return;
    }
    if (!formData.phone.trim()) {
      alert('Phone / Mobile Number is required.');
      return;
    }
    if (!formData.panNumber.trim()) {
      alert('PAN Number is required for client KYC.');
      return;
    }
    if (formData.clientType === 'Individual' && !formData.aadharNumber.trim()) {
      alert('Aadhaar Number is required for individual clients.');
      return;
    }
    if (!formData.address.trim()) {
      alert('Address is required.');
      return;
    }
    if (!formData.pincode.trim()) {
      alert('Pincode is required.');
      return;
    }

    const nextNum = clients.length + 1;
    const padNum = String(nextNum).padStart(3, '0');
    const newCode = `#CL-2026-${padNum}`;

    const newClient = {
      id: `CL-2026-${padNum}`,
      code: newCode,
      clientName: formData.clientName.trim(),
      clientType: formData.clientType,
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      panNumber: formData.panNumber.trim().toUpperCase(),
      aadharNumber: formData.aadharNumber.trim() || 'N/A',
      address: formData.address.trim(),
      city: formData.city.trim() || 'Chennai',
      state: formData.state,
      pincode: formData.pincode.trim(),
      gstin: formData.gstin.trim().toUpperCase(),
      status: formData.status,
      totalValuations: 0,
      notes: formData.notes.trim(),
      createdDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    };

    const updated = [newClient, ...clients];
    setClients(updated);
    saveStoredClients(updated);
    setIsAddModalOpen(false);
    showToast(`Client ${newCode} (${newClient.clientName}) created successfully!`);
  };

  const handleSaveEditClient = (e) => {
    e.preventDefault();
    if (!formData.clientName.trim()) {
      alert('Client / Entity Name is required.');
      return;
    }
    if (!formData.phone.trim()) {
      alert('Phone Number is required.');
      return;
    }
    if (!formData.panNumber.trim()) {
      alert('PAN Number is required.');
      return;
    }

    const updated = clients.map((c) => {
      if (c.id === selectedClient.id) {
        return {
          ...c,
          clientName: formData.clientName.trim(),
          clientType: formData.clientType,
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          panNumber: formData.panNumber.trim().toUpperCase(),
          aadharNumber: formData.aadharNumber.trim() || 'N/A',
          address: formData.address.trim(),
          city: formData.city.trim(),
          state: formData.state,
          pincode: formData.pincode.trim(),
          gstin: formData.gstin.trim().toUpperCase(),
          status: formData.status,
          notes: formData.notes.trim(),
        };
      }
      return c;
    });

    setClients(updated);
    saveStoredClients(updated);
    setIsEditModalOpen(false);
    showToast(`Client ${selectedClient.code} updated successfully!`);
  };

  return (
    <div className="h-screen flex bg-surface text-on-surface font-body antialiased overflow-hidden relative">
      {/* Left Sidebar (Company Admin Portal) */}
      <CompanyAdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col h-screen overflow-y-auto overflow-x-hidden">
        {/* Top Action Bar (Exact Styling as Valuation / Property Master Page) */}
        <header className="bg-surface-container-lowest border-b border-outline-variant px-3 sm:px-5 lg:px-6 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 shrink-0">
          <div className="flex flex-col gap-0.5 min-w-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSidebarOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors shrink-0 cursor-pointer"
                aria-label="Open sidebar menu"
              >
                <span className="material-symbols-outlined text-[20px]">menu</span>
              </button>
              <h1 className="font-headline text-[15px] sm:text-[16px] lg:text-[17px] font-semibold text-primary">
                Client Master
              </h1>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant pl-10 lg:pl-0">
              Manage client directory, borrower identities, KYC verification, and contact particulars.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5 w-full lg:w-auto shrink-0">
            {/* Quick-search input */}
            <div className="relative w-full sm:w-56 xl:w-64">
              <span
                aria-hidden="true"
                className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-title-md select-none"
              >
                search
              </span>
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Client Name, PAN, Aadhar, Phone..."
                className="w-full rounded border border-outline-variant bg-surface pl-9 pr-3 py-2 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto">
              {/* Searchable Status Filter Dropdown */}
              <div className="w-32 shrink-0">
                <SearchableSelect
                  value={statusFilter}
                  onChange={(val) => setStatusFilter(val)}
                  options={statusFilterOptions}
                  placeholder="All Status"
                  searchPlaceholder="Search status..."
                  ariaLabel="Filter by Status"
                />
              </div>

              {/* Searchable Type Filter Dropdown */}
              <div className="w-36 shrink-0 hidden md:block">
                <SearchableSelect
                  value={typeFilter}
                  onChange={(val) => setTypeFilter(val)}
                  options={typeFilterOptions}
                  placeholder="All Types"
                  searchPlaceholder="Search type..."
                  ariaLabel="Filter by Client Type"
                />
              </div>

              {/* Prominent Emerald Green + Add New Client Button */}
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded bg-tertiary text-on-tertiary font-label text-label-md hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  add
                </span>
                <span>Add New Client</span>
              </button>
            </div>
          </div>
        </header>

        {/* Toast Feedback */}
        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 bg-secondary text-on-secondary px-4 py-2.5 rounded shadow-lg text-[13px] font-medium flex items-center gap-2 animate-in fade-in slide-in-from-top duration-200">
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
            <span>{toastMessage}</span>
          </div>
        )}

        <main className="p-3 sm:p-4 flex-1 flex flex-col gap-3 min-w-0">
          {/* Clients Table Card */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm overflow-hidden">
            <div className="px-3.5 sm:px-4 py-3 border-b border-outline-variant flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-headline text-headline-sm text-primary">All Registered Clients</h2>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                Showing {filteredClients.length} of {clients.length} clients
              </span>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[980px] table-fixed text-left border-collapse">
                <colgroup>
                  <col className="w-[11%]" />
                  <col className="w-[20%]" />
                  <col className="w-[14%]" />
                  <col className="w-[14%]" />
                  <col className="w-[15%]" />
                  <col className="w-[14%]" />
                  <col className="w-[8%]" />
                  <col className="w-[8%]" />
                </colgroup>
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap truncate">
                      Client ID
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap truncate">
                      Client / Entity Name
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap truncate">
                      Client Type
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap truncate">
                      Contact Details
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap truncate">
                      KYC (PAN &amp; Aadhaar)
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap truncate">
                      City &amp; Pincode
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap truncate">
                      Status
                    </th>
                    <th scope="col" className="px-2.5 xl:px-3 py-2.5 font-label text-label-sm text-on-surface-variant text-right whitespace-nowrap truncate">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-body text-body-sm">
                  {filteredClients.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-on-surface-variant">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <span className="material-symbols-outlined text-[36px] text-outline">groups</span>
                          <span className="font-semibold text-body-md text-on-surface">No clients found</span>
                          <span className="text-body-sm">Try adjusting your search criteria or add a new client record.</span>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredClients.map((item) => (
                      <tr key={item.id} className="hover:bg-surface-container-lowest/70 transition-colors">
                        {/* Client ID */}
                        <td className="px-2.5 xl:px-3 py-3 font-mono text-[13px] font-medium text-primary whitespace-nowrap">
                          {item.code}
                        </td>

                        {/* Client Name + Email */}
                        <td className="px-2.5 xl:px-3 py-3 font-body text-body-sm text-on-surface">
                          <div className="truncate font-semibold text-primary">{item.clientName}</div>
                          {item.email && (
                            <div className="text-[12px] text-on-surface-variant truncate font-mono">
                              {item.email}
                            </div>
                          )}
                        </td>

                        {/* Client Type */}
                        <td className="px-2.5 xl:px-3 py-3 font-body text-body-sm text-on-surface-variant truncate">
                          {item.clientType}
                        </td>

                        {/* Contact Details */}
                        <td className="px-2.5 xl:px-3 py-3 font-body text-body-sm text-on-surface">
                          <div className="flex items-center gap-1.5 font-mono text-[12px]">
                            <span className="material-symbols-outlined text-[15px] text-primary">call</span>
                            <span>{item.phone}</span>
                          </div>
                        </td>

                        {/* KYC (PAN & Aadhaar) */}
                        <td className="px-2.5 xl:px-3 py-3 font-mono text-[12px]">
                          <div className="flex items-center gap-1.5 text-on-surface">
                            <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary">PAN</span>
                            <span className="font-semibold text-primary tracking-wide">{item.panNumber}</span>
                          </div>
                          {item.aadharNumber && item.aadharNumber !== 'N/A' && (
                            <div className="text-on-surface-variant text-[11px] mt-0.5 tracking-wider">
                              UID: {item.aadharNumber}
                            </div>
                          )}
                        </td>

                        {/* City & Pincode */}
                        <td className="px-2.5 xl:px-3 py-3 font-body text-body-sm text-on-surface-variant">
                          <div className="truncate font-medium text-on-surface">{item.city}</div>
                          <div className="text-[11px] font-mono text-outline">{item.pincode ? `PIN: ${item.pincode}` : item.state}</div>
                        </td>

                        {/* Status */}
                        <td className="px-2.5 xl:px-3 py-3 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>

                        {/* Actions */}
                        <td className="px-2.5 xl:px-3 py-3 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditModal(item)}
                              className="text-primary hover:underline font-label text-label-sm font-medium cursor-pointer"
                            >
                              Edit
                            </button>
                            <span className="text-outline-variant">|</span>
                            <button
                              type="button"
                              onClick={() => handleOpenViewModal(item)}
                              className="text-primary hover:underline font-label text-label-sm font-medium cursor-pointer"
                            >
                              View
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

      {/* ========================================================================= */}
      {/* ADD NEW CLIENT MODAL (Matching TrueArk Form Screen UI)                     */}
      {/* ========================================================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col my-auto">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between sticky top-0 bg-surface-container-lowest z-10">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">person_add</span>
                </span>
                <div>
                  <h3 className="font-headline text-headline-sm text-primary font-semibold">
                    Add New Client Record
                  </h3>
                  <p className="font-body text-body-xs text-on-surface-variant">
                    Register client KYC particulars, phone number, PAN, Aadhaar, and postal address.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded hover:bg-surface-container-low text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveNewClient} className="p-5 flex flex-col gap-4">
              {/* KYC Identification Notice Box */}
              <div className="bg-primary/5 border border-primary/20 rounded-md p-3 flex items-start gap-2.5">
                <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">verified_user</span>
                <p className="font-body text-body-xs text-on-surface-variant leading-relaxed">
                  Enter valid phone, PAN and Aadhaar records. These details will be linked with borrower and title holder data for certified valuation reports.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Client / Entity Name */}
                <div className="sm:col-span-2">
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Client / Entity Name <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Raghavan Nair or Sri Lakshmi Developers"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* Client Type */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Client Type <span className="text-red-600 font-bold">*</span>
                  </label>
                  <select
                    value={formData.clientType}
                    onChange={(e) => setFormData({ ...formData, clientType: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
                  >
                    <option value="Individual">Individual</option>
                    <option value="Corporate / Pvt Ltd">Corporate / Pvt Ltd</option>
                    <option value="Partnership Firm">Partnership Firm</option>
                    <option value="Proprietorship">Proprietorship</option>
                    <option value="Builder / Developer">Builder / Developer</option>
                    <option value="Trust / Society">Trust / Society</option>
                  </select>
                </div>

                {/* Verification Status */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Verification Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
                  >
                    <option value="Verified">Verified</option>
                    <option value="In Review">In Review</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Phone / Mobile Number <span className="text-red-600 font-bold">*</span>
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                      call
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98410 44219"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: formatPhoneInput(e.target.value) })}
                      className="w-full rounded border border-outline-variant bg-surface pl-9 pr-3 py-2 font-mono text-[13px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                      mail
                    </span>
                    <input
                      type="email"
                      placeholder="e.g. client@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded border border-outline-variant bg-surface pl-9 pr-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                {/* PAN Number */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    PAN Number <span className="text-red-600 font-bold">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      maxLength={10}
                      placeholder="e.g. ABCDE1234F"
                      value={formData.panNumber}
                      onChange={(e) => setFormData({ ...formData, panNumber: formatPanInput(e.target.value) })}
                      className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-primary font-bold uppercase tracking-wider focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                    <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-[11px] font-mono">
                      10 CHARS
                    </span>
                  </div>
                </div>

                {/* Aadhaar Number */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Aadhaar Number {formData.clientType === 'Individual' && <span className="text-red-600 font-bold">*</span>}
                    <span className="text-gray-400 font-normal ml-1">(12 Digits)</span>
                  </label>
                  <input
                    type="text"
                    maxLength={14}
                    placeholder="e.g. 1234 5678 9012"
                    value={formData.aadharNumber}
                    onChange={(e) => setFormData({ ...formData, aadharNumber: formatAadhaarInput(e.target.value) })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-on-surface tracking-wider focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* Postal Address */}
                <div className="sm:col-span-2">
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Postal Address <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Plot No. 14, Sri Sai Nagar Main Road, Kelambakkam"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* City / District */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    City / District <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chengalpattu or Chennai"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* State */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    State <span className="text-red-600 font-bold">*</span>
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
                  >
                    {stateOptions.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Pincode */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Pincode <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="e.g. 603103"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* GSTIN (Optional) */}
                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    GSTIN <span className="text-gray-400 font-normal">(Optional for firms)</span>
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    placeholder="e.g. 33AAACL7781E1Z8"
                    value={formData.gstin}
                    onChange={(e) => setFormData({ ...formData, gstin: e.target.value.toUpperCase() })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-on-surface uppercase focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* Notes / Remarks */}
                <div className="sm:col-span-2">
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Notes &amp; Valuation Reference
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Borrower for Mortgage / Collateral Security valuation..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-3 border-t border-outline-variant flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded border border-outline-variant text-on-surface font-label text-label-md hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-tertiary text-on-tertiary font-label text-label-md hover:opacity-95 font-semibold transition-opacity shadow-xs cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">check</span>
                  <span>Save Client Record</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* EDIT CLIENT MODAL                                                         */}
      {/* ========================================================================= */}
      {isEditModalOpen && selectedClient && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col my-auto">
            <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between sticky top-0 bg-surface-container-lowest z-10">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </span>
                <div>
                  <h3 className="font-headline text-headline-sm text-primary font-semibold">
                    Edit Client — {selectedClient.code}
                  </h3>
                  <p className="font-body text-body-xs text-on-surface-variant">
                    Update borrower KYC particulars, phone, PAN, Aadhaar, and address details.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="w-8 h-8 rounded hover:bg-surface-container-low text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveEditClient} className="p-5 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Client / Entity Name <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Client Type
                  </label>
                  <select
                    value={formData.clientType}
                    onChange={(e) => setFormData({ ...formData, clientType: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
                  >
                    <option value="Individual">Individual</option>
                    <option value="Corporate / Pvt Ltd">Corporate / Pvt Ltd</option>
                    <option value="Partnership Firm">Partnership Firm</option>
                    <option value="Proprietorship">Proprietorship</option>
                    <option value="Builder / Developer">Builder / Developer</option>
                    <option value="Trust / Society">Trust / Society</option>
                  </select>
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Verification Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
                  >
                    <option value="Verified">Verified</option>
                    <option value="In Review">In Review</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Phone / Mobile Number <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: formatPhoneInput(e.target.value) })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    PAN Number <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={10}
                    value={formData.panNumber}
                    onChange={(e) => setFormData({ ...formData, panNumber: formatPanInput(e.target.value) })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-primary font-bold uppercase focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Aadhaar Number
                  </label>
                  <input
                    type="text"
                    maxLength={14}
                    value={formData.aadharNumber}
                    onChange={(e) => setFormData({ ...formData, aadharNumber: formatAadhaarInput(e.target.value) })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Postal Address <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    City / District <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    State
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
                  >
                    {stateOptions.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Pincode <span className="text-red-600 font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    GSTIN
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    value={formData.gstin}
                    onChange={(e) => setFormData({ ...formData, gstin: e.target.value.toUpperCase() })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-[13px] text-on-surface uppercase focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-label text-label-sm text-on-surface font-semibold mb-1">
                    Notes &amp; Valuation Reference
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-outline-variant flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded border border-outline-variant text-on-surface font-label text-label-md hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-white font-label text-label-md hover:bg-primary/90 font-semibold transition-colors shadow-xs cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">save</span>
                  <span>Update Client Record</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW CLIENT DETAILS MODAL                                                 */}
      {/* ========================================================================= */}
      {isViewModalOpen && selectedClient && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-xl w-full shadow-2xl flex flex-col my-auto">
            <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">account_circle</span>
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-headline text-headline-sm text-primary font-semibold">
                      {selectedClient.clientName}
                    </h3>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant text-on-surface-variant">
                      {selectedClient.code}
                    </span>
                  </div>
                  <p className="font-body text-body-xs text-on-surface-variant">
                    {selectedClient.clientType} • Added {selectedClient.createdDate}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsViewModalOpen(false)}
                className="w-8 h-8 rounded hover:bg-surface-container-low text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="p-5 flex flex-col gap-4">
              {/* Status and Type Pills */}
              <div className="flex items-center justify-between p-3 rounded-md bg-surface-container-low border border-outline-variant">
                <div className="flex items-center gap-2">
                  <span className="font-label text-label-sm text-on-surface-variant">Status:</span>
                  {getStatusBadge(selectedClient.status)}
                </div>
                <div className="text-right">
                  <span className="font-label text-label-xs text-on-surface-variant">Associated Valuations:</span>
                  <span className="ml-1.5 font-bold font-mono text-primary text-sm">
                    {selectedClient.totalValuations || 0}
                  </span>
                </div>
              </div>

              {/* KYC Information Card */}
              <div className="border border-outline-variant rounded-md p-3.5 flex flex-col gap-2.5">
                <h4 className="font-headline text-[13px] font-bold text-primary flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[17px]">badge</span>
                  <span>KYC Identifiers</span>
                </h4>
                <div className="grid grid-cols-2 gap-3 text-body-sm">
                  <div>
                    <span className="block text-[11px] font-label text-on-surface-variant font-medium">PAN Number</span>
                    <span className="font-mono font-bold text-primary text-[14px]">{selectedClient.panNumber}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-label text-on-surface-variant font-medium">Aadhaar Number</span>
                    <span className="font-mono font-semibold text-on-surface text-[13px]">{selectedClient.aadharNumber || 'N/A'}</span>
                  </div>
                  {selectedClient.gstin && (
                    <div className="col-span-2">
                      <span className="block text-[11px] font-label text-on-surface-variant font-medium">GSTIN</span>
                      <span className="font-mono font-semibold text-on-surface text-[13px]">{selectedClient.gstin}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Information */}
              <div className="border border-outline-variant rounded-md p-3.5 flex flex-col gap-2.5">
                <h4 className="font-headline text-[13px] font-bold text-primary flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[17px]">contact_phone</span>
                  <span>Contact Particulars</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-body-sm">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-outline text-[18px]">call</span>
                    <span className="font-mono text-[13px]">{selectedClient.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-outline text-[18px]">mail</span>
                    <span className="font-mono text-[12px] truncate">{selectedClient.email || 'Not provided'}</span>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="border border-outline-variant rounded-md p-3.5 flex flex-col gap-2">
                <h4 className="font-headline text-[13px] font-bold text-primary flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[17px]">location_on</span>
                  <span>Postal Address</span>
                </h4>
                <p className="font-body text-body-sm text-on-surface">
                  {selectedClient.address}
                </p>
                <div className="flex items-center gap-2 text-[12px] font-mono text-on-surface-variant pt-1 border-t border-outline-variant">
                  <span>{selectedClient.city}, {selectedClient.state}</span>
                  <span>•</span>
                  <span className="font-semibold text-primary">PIN: {selectedClient.pincode}</span>
                </div>
              </div>

              {/* Notes */}
              {selectedClient.notes && (
                <div className="bg-surface-container-low p-3 rounded-md text-[12px] text-on-surface-variant">
                  <span className="font-semibold text-on-surface">Notes: </span>
                  {selectedClient.notes}
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-outline-variant flex items-center justify-between bg-surface-container-lowest">
              <button
                type="button"
                onClick={() => {
                  setIsViewModalOpen(false);
                  handleOpenEditModal(selectedClient);
                }}
                className="inline-flex items-center gap-1 text-primary hover:underline font-label text-label-sm font-semibold cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">edit</span>
                <span>Edit Client</span>
              </button>
              <button
                type="button"
                onClick={() => setIsViewModalOpen(false)}
                className="px-4 py-2 rounded bg-surface-container-low border border-outline-variant hover:bg-surface-container text-on-surface font-label text-label-sm cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
