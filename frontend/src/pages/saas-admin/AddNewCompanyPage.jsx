import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SaasAdminSidebar from '../../components/saas-admin/SaasAdminSidebar';
import PortalTopNavbar from '../../components/common/PortalTopNavbar';
import SearchableSelect from '../../components/common/SearchableSelect';

const companyTypeOptions = [
  { value: 'Valuation Firm', label: 'Valuation Firm', subtitle: 'Licensed property & asset valuers' },
  { value: 'NBFC / Bank', label: 'NBFC / Bank', subtitle: 'Banking & housing finance institutions' },
  { value: 'Advisory / Legal', label: 'Advisory / Legal', subtitle: 'Real estate advisory & legal audit' },
];

const planTierOptions = [
  { value: 'Enterprise', label: 'Enterprise', subtitle: 'Unlimited Seats • Bank-grade SLA' },
  { value: 'Pro', label: 'Pro', subtitle: '15 Seats • Multi-branch' },
  { value: 'Starter', label: 'Starter', subtitle: '3 Seats • Single Branch' },
];

export default function AddNewCompanyPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Form State
  const [companyCode, setCompanyCode] = useState('CMP-005');
  const [legalName, setLegalName] = useState('');
  const [companyType, setCompanyType] = useState('Valuation Firm');
  const [logoFile, setLogoFile] = useState(null);

  const [registrationNo, setRegistrationNo] = useState('');
  const [gstin, setGstin] = useState('');
  const [panNumber, setPanNumber] = useState('');

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');

  const [planTier, setPlanTier] = useState('Enterprise');
  const [maxSeats, setMaxSeats] = useState('25');
  const [startDate, setStartDate] = useState('01 Dec 2026');
  const [expiryDate, setExpiryDate] = useState('30 Nov 2027');
  const [isActive, setIsActive] = useState(true);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setLogoFile(e.target.files[0].name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting new company:', {
      companyCode,
      legalName,
      companyType,
      logoFile,
      registrationNo,
      gstin,
      panNumber,
      email,
      phone,
      address,
      city,
      state,
      pincode,
      planTier,
      maxSeats,
      startDate,
      expiryDate,
      isActive,
    });

    // In a real flow, you'll persist this to the backend API or state
    navigate('/saas-admin/company-master');
  };

  return (
    <div className="h-screen flex bg-surface text-on-surface font-body antialiased overflow-hidden relative">
      {/* Left Navigation Sidebar */}
      <SaasAdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        <PortalTopNavbar portal="saas" onMenuToggle={() => setSidebarOpen((prev) => !prev)} />
        <div className="flex-1 min-w-0 flex flex-col overflow-y-auto overflow-x-hidden">
        {/* Contextual Header */}
        <header className="bg-surface-container-lowest border-b border-outline-variant px-3 sm:px-6 lg:px-8 2xl:px-10 py-4 shrink-0">
          <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <Link
              to="/saas-admin/company-master"
              className="inline-flex items-center gap-1.5 font-label text-label-sm text-tertiary hover:underline w-fit"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Company Master</span>
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSidebarOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors duration-state-change shrink-0"
                aria-label="Open sidebar menu"
              >
                <span className="material-symbols-outlined text-[20px]">menu</span>
              </button>
              <h1 className="font-headline text-[15px] sm:text-[16px] lg:text-[17px] font-semibold text-primary">
                Add New Company
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-end">
            <Link
              to="/saas-admin/company-master"
              className="flex-1 sm:flex-none px-4 py-2 rounded bg-surface-container-lowest border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap text-center"
            >
              <span>Cancel</span>
            </Link>

            <button
              type="submit"
              form="add-company-form"
              className="flex-1 sm:flex-none px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:opacity-95 transition-colors duration-state-change whitespace-nowrap text-center"
            >
              <span>Save Company</span>
            </button>
          </div>
          </div>
        </header>

        {/* Main Form Workspace */}
        <main className="p-6 lg:p-8 2xl:p-10 flex-1 max-w-[1440px] w-full mx-auto">
          <form id="add-company-form" className="w-full flex flex-col gap-6" onSubmit={handleSubmit}>
            {/* 1. Basic Identity */}
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm p-6 flex flex-col gap-5">
              <div className="pb-3 border-b border-outline-variant">
                <h2 className="font-headline text-headline-sm text-primary">Basic Identity</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Tenant identifier, organization classification, and brand mark
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">Company Code</span>
                  <input
                    type="text"
                    value={companyCode}
                    onChange={(e) => setCompanyCode(e.target.value)}
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-mono-md text-primary focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5 md:col-span-2">
                  <span className="font-label text-label-sm text-on-surface">Legal Company Name</span>
                  <input
                    type="text"
                    value={legalName}
                    onChange={(e) => setLegalName(e.target.value)}
                    placeholder="e.g., Meridian Property Valuers LLP"
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div className="flex flex-col gap-1.5">
                  <label className="font-label text-label-sm text-on-surface">Company Type</label>
                  <SearchableSelect
                    value={companyType}
                    onChange={(val) => setCompanyType(val)}
                    options={companyTypeOptions}
                    placeholder="Select company type"
                    searchPlaceholder="Search company type..."
                    ariaLabel="Company Type"
                  />
                </div>

                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <span className="font-label text-label-sm text-on-surface">Company Logo</span>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/png, image/svg+xml, image/jpeg, image/jpg, image/webp"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    className="w-full border border-dashed border-outline-variant hover:border-primary/60 rounded bg-surface hover:bg-surface-container-low px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors duration-state-change group cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`material-symbols-outlined text-title-md shrink-0 transition-colors ${
                          logoFile ? 'text-secondary' : 'text-secondary group-hover:text-primary'
                        }`}
                        aria-hidden="true"
                      >
                        {logoFile ? 'check_circle' : 'cloud_upload'}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant group-hover:text-primary truncate">
                        {logoFile || 'Upload PNG or SVG (max 2MB)'}
                      </span>
                    </div>

                    {logoFile && (
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          setLogoFile(null);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-surface-container text-outline hover:text-error transition-colors"
                        title="Remove file"
                        aria-label="Remove uploaded logo"
                      >
                        <span className="material-symbols-outlined text-[16px]">close</span>
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </section>

            {/* 2. Statutory & Tax */}
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm p-6 flex flex-col gap-5">
              <div className="pb-3 border-b border-outline-variant">
                <h2 className="font-headline text-headline-sm text-primary">Statutory &amp; Tax</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Regulatory registration and tax compliance identifiers
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">IBBI / RERA Registration No.</span>
                  <input
                    type="text"
                    value={registrationNo}
                    onChange={(e) => setRegistrationNo(e.target.value)}
                    placeholder="IBBI/RV/05/2024/18412"
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-mono-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">GSTIN</span>
                  <input
                    type="text"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    placeholder="33AABCM9124K1Z4"
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-mono-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">PAN Number</span>
                  <input
                    type="text"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value)}
                    placeholder="AABCM9124K"
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-mono-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>
            </section>

            {/* 3. Contact & Address */}
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm p-6 flex flex-col gap-5">
              <div className="pb-3 border-b border-outline-variant">
                <h2 className="font-headline text-headline-sm text-primary">Contact &amp; Address</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Primary communication channels and registered office location
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">Official Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="operations@meridianvaluers.in"
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">Phone Number</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 44 2815 9020"
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface tabular-nums placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-on-surface">Registered Office Address</span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="18 Cathedral Road, Gopalapuram"
                  className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">City</span>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Chennai"
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">State</span>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Tamil Nadu"
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">Pincode</span>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="600086"
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-mono-md text-on-surface tabular-nums placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>
            </section>

            {/* 4. Subscription & Limits */}
            <section className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm p-6 flex flex-col gap-5">
              <div className="pb-3 border-b border-outline-variant">
                <h2 className="font-headline text-headline-sm text-primary">Subscription &amp; Limits</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Plan tier, user seat allocation, and contract validity
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-label text-label-sm text-on-surface">Plan Tier</label>
                  <SearchableSelect
                    value={planTier}
                    onChange={(val) => setPlanTier(val)}
                    options={planTierOptions}
                    placeholder="Select plan tier"
                    searchPlaceholder="Search plan tier..."
                    ariaLabel="Plan Tier"
                  />
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">Max User Seats</span>
                  <input
                    type="number"
                    value={maxSeats}
                    onChange={(e) => setMaxSeats(e.target.value)}
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-mono-md text-primary tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">Start Date</span>
                  <input
                    type="text"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface">Expiry Date</span>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
                <div>
                  <p className="font-label text-label-md text-on-surface">Active Tenant Status</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Enable immediate portal access for company administrators and valuers
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="sr-only peer"
                    aria-label="Active Tenant Status"
                  />
                  <div className="w-10 h-5 bg-surface-container rounded-full peer peer-checked:bg-secondary after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-surface-container-lowest after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:after:translate-x-5"></div>
                </label>
              </div>
            </section>

            {/* Bottom Action Bar */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <Link
                to="/saas-admin/company-master"
                className="px-4 py-2 rounded bg-surface-container-lowest border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Cancel</span>
              </Link>

              <button
                type="submit"
                className="px-5 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:opacity-95 transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Save Company</span>
              </button>
            </div>
          </form>
        </main>
        </div>
      </div>
    </div>
  );
}
