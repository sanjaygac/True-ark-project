import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import CompanyAdminSidebar from '../../components/company-admin/CompanyAdminSidebar';
import PortalTopNavbar from '../../components/common/PortalTopNavbar';
import WordDocumentPreviewModal from '../../components/company-admin/WordDocumentPreviewModal';
import SearchableSelect from '../../components/common/SearchableSelect';
import { getStoredProperties } from '../../utils/propertyStore';

const initialDimensions = [
  {
    direction: 'North',
    deed: '60.0 ft — 30 ft Main Road',
    actual: '60.0 ft — 30 ft Main Road',
    tslr: '18.3 m — Municipal Road',
  },
  {
    direction: 'South',
    deed: '60.0 ft — S.No. 142/3C',
    actual: '60.0 ft — Vacant Plot',
    tslr: '18.3 m — S.No. 142/3C',
  },
  {
    direction: 'East',
    deed: '80.0 ft — S.No. 142/4',
    actual: '80.0 ft — Residential House',
    tslr: '24.4 m — S.No. 142/4',
  },
  {
    direction: 'West',
    deed: '80.0 ft — S.No. 142/3A',
    actual: '80.0 ft — Compound Wall',
    tslr: '24.4 m — S.No. 142/3A',
  },
];

const initialAdjacentTransactions = [
  { deed: 'Doc #1482 • S.No 142/2A', date: '14 Jan 2026', rate: '₹3,050' },
  { deed: 'Doc #2190 • S.No 143/1', date: '02 Feb 2026', rate: '₹3,180' },
];

export default function ValuationFormPartBPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const bankParam = searchParams.get('bank');
  const bankName = bankParam || 'Canara Bank — Hi Tech Agri Finance Branch';
  const propertyIdParam = searchParams.get('propertyId');

  // Load registered properties from Property Master store
  const [availableProperties] = useState(() => getStoredProperties());
  const selectedPropertyId = propertyIdParam || localStorage.getItem('trueark_active_valuation_property_id') || '';

  // Card 1: Dimensions & Plot Extent State
  const [plotExtent, setPlotExtent] = useState(4800);
  const [plotUnit, setPlotUnit] = useState('Sq.ft');
  const [dimensions, setDimensions] = useState(initialDimensions);

  useEffect(() => {
    // Automatically auto-fill dimensions & extent from the property selected in Part A
    const activePropId = propertyIdParam || localStorage.getItem('trueark_active_valuation_property_id');
    if (activePropId) {
      const prop = availableProperties.find((p) => p.id === activePropId || p.code === activePropId);
      if (prop) {
        if (prop.extentRaw !== undefined && prop.extentRaw !== null && prop.extentRaw !== '') {
          setPlotExtent(prop.extentRaw);
        } else if (prop.extent) {
          const parsed = parseFloat(prop.extent);
          if (!isNaN(parsed)) setPlotExtent(parsed);
        }
        if (prop.unit) {
          setPlotUnit(prop.unit);
        }
        if (prop.dimensions && Array.isArray(prop.dimensions) && prop.dimensions.length === 4) {
          setDimensions(JSON.parse(JSON.stringify(prop.dimensions)));
        }
      }
    }
  }, [propertyIdParam, availableProperties]);

  // Card 2: 14 Site Characteristics State
  const [localityCharacter, setLocalityCharacter] = useState('Developing Residential');
  const [classification, setClassification] = useState('High'); // High | Middle | Poor
  const [flooding, setFlooding] = useState('No Risk'); // No Risk | Prone
  const [civicAmenities, setCivicAmenities] = useState('All Available Within 1 km');
  const [civicAmenitiesSelect, setCivicAmenitiesSelect] = useState('All Available Within 1 km');
  const [customCivicAmenities, setCustomCivicAmenities] = useState('');
  const [topography, setTopography] = useState('Level & Above Road Grade');
  const [landShape, setLandShape] = useState('Regular Rectangular');
  const [tpApproved, setTpApproved] = useState('Yes (DTCP / CMDA)'); // Yes (DTCP / CMDA) | Unapproved
  const [plotType, setPlotType] = useState('Intermittent Plot (Single Frontage)');
  const [roadWidth, setRoadWidth] = useState('Above 20 ft'); // Below 20 ft | Above 20 ft
  const [landlocked, setLandlocked] = useState('No (Direct Access)'); // No (Direct Access) | Yes (Landlocked)
  const [waterPotentiality, setWaterPotentiality] = useState('Good (Municipal + Borewell at 85 ft)');
  const [powerSupply, setPowerSupply] = useState('3-Phase EB Line Available');
  const [crzRemarks, setCrzRemarks] = useState(
    'Outside CRZ limits; no pending highway or metro land acquisition notices.'
  );
  const [accessibility, setAccessibility] = useState('Tarred 30 ft Public Road');

  // Card 3: GLR & PMR Calculation State
  const [glrRate, setGlrRate] = useState(1850);
  const [pmrRate, setPmrRate] = useState(3100);
  const [sroFileName, setSroFileName] = useState('SRO_Kelambakkam_GLR_2026.pdf');
  const sroUploadRef = useRef(null);

  // UI Feedback States
  const [draftSaved, setDraftSaved] = useState(false);
  const [nextStepToast, setNextStepToast] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showWordPreview, setShowWordPreview] = useState(false);

  useEffect(() => {
    document.title = 'Valuation Form — Part B: Land & GLR/PMR — TrueArk';
  }, []);

  // Conversion helper to Sq.ft
  const getExtentInSqft = () => {
    const raw = parseFloat(plotExtent) || 0;
    if (plotUnit === 'Cent') return raw * 435.6;
    if (plotUnit === 'Acre') return raw * 43560;
    return raw;
  };

  const formatINR = (num) => {
    const val = Math.round(Number(num) || 0);
    return '₹' + val.toLocaleString('en-IN');
  };

  const currentSqft = getExtentInSqft();
  const calculatedGlrTotal = currentSqft * (parseFloat(glrRate) || 0);
  const calculatedPmrTotal = currentSqft * (parseFloat(pmrRate) || 0);

  const formattedSqftLabel = Math.round(currentSqft).toLocaleString('en-IN') + ' Sq.ft';
  const glrFormula = `${formattedSqftLabel} × ${formatINR(glrRate)} / Sq.ft`;
  const pmrFormula = `${formattedSqftLabel} × ${formatINR(pmrRate)} / Sq.ft`;

  const handleDimensionChange = (index, field, value) => {
    setDimensions((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleSroFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSroFileName(e.target.files[0].name);
    }
  };

  const handleSaveDraft = () => {
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2000);
  };

  const handleNextPartC = () => {
    setNextStepToast(true);
    setTimeout(() => {
      navigate(
        `/company-admin/valuation/new/part-c?bank=${encodeURIComponent(bankName)}${selectedPropertyId ? `&propertyId=${encodeURIComponent(selectedPropertyId)}` : ''}`
      );
    }, 400);
  };

  return (
    <div className="h-screen flex bg-surface text-on-surface font-body antialiased overflow-clip relative">
      {/* Left Sidebar (Company Admin Portal) */}
      <CompanyAdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        <PortalTopNavbar portal="company" onMenuToggle={() => setSidebarOpen((prev) => !prev)} />
        <div className="flex-1 min-w-0 flex flex-col overflow-y-auto overflow-x-hidden">
        {/* Top Sticky Header */}
        <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant shadow-xs shrink-0">
          <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-6 xl:px-8 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors shrink-0 cursor-pointer"
                aria-label="Open sidebar menu"
              >
                <span className="material-symbols-outlined text-[20px]">menu</span>
              </button>

              <Link
                to={`/company-admin/valuation/new?bank=${encodeURIComponent(bankName)}`}
                className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-surface-container-lowest text-primary glow-hover-green transition-colors cursor-pointer shrink-0"
                title="Previous: Part A General"
                aria-label="Previous: Part A General"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              </Link>

              <div className="min-w-0">
                <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container-low border border-outline-variant font-mono text-[11px] sm:text-[12px] text-on-surface-variant tabular-nums">
                  #TA-2026-089
                </span>
              </div>
            </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              id="save-draft-btn"
              type="button"
              onClick={handleSaveDraft}
              className={`inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-lowest border border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer shrink-0 ${draftSaved ? 'text-secondary border-secondary' : 'text-primary'}`}
              title={draftSaved ? 'Draft Saved' : 'Save Draft'}
              aria-label={draftSaved ? 'Draft Saved' : 'Save Draft'}
            >
              <span className="material-symbols-outlined text-[18px]">
                {draftSaved ? 'check_circle' : 'save'}
              </span>
            </button>

            <button
              id="preview-doc-btn"
              type="button"
              onClick={() => setShowWordPreview(true)}
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-primary text-white hover:bg-primary/90 transition-colors duration-state-change cursor-pointer shadow-xs shrink-0"
              title="Preview Document"
              aria-label="Preview Document"
            >
              <span className="material-symbols-outlined text-[16px]">visibility</span>
            </button>

            <button
              type="button"
              onClick={handleNextPartC}
              className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 sm:px-4 rounded bg-tertiary text-on-tertiary font-label text-label-md hover:opacity-95 transition-colors duration-state-change whitespace-nowrap cursor-pointer shadow-xs"
            >
              <span>Next</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* 6-Step Horizontal Progress Stepper */}
        <nav aria-label="Valuation Form Steps" className="bg-surface border-t border-outline-variant overflow-x-auto">
          <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-6 xl:px-8 py-2 sm:py-2.5">
            <ol className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 min-w-[620px] lg:min-w-0">
              {/* Step 1: Completed */}
              <li>
                <Link
                  to={`/company-admin/valuation/new?bank=${encodeURIComponent(bankName)}`}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-secondary/40 hover:bg-surface-container-low transition-colors"
                >
                  <span className="w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                  </span>
                  <span className="font-label text-[11px] sm:text-label-sm text-on-secondary-container leading-tight truncate">
                    1. Part A: General
                  </span>
                </Link>
              </li>

              {/* Step 2: Active */}
              <li aria-current="step" className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-primary-container border border-primary">
                <span className="w-5 h-5 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label text-[11px] font-bold tabular-nums">
                  2
                </span>
                <span className="font-label text-[11px] sm:text-label-sm text-primary font-semibold leading-tight truncate">
                  2. Part B: Land & GLR
                </span>
              </li>

              {/* Step 3 */}
              <li className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-colors">
                <Link
                  to={`/company-admin/valuation/new/part-c?bank=${encodeURIComponent(bankName)}`}
                  className="flex items-center gap-2 w-full"
                >
                  <span className="w-5 h-5 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center shrink-0 font-label text-[11px] tabular-nums">
                    3
                  </span>
                  <span className="font-label text-[11px] sm:text-label-sm text-on-surface-variant leading-tight truncate">
                    3. Part C: Building
                  </span>
                </Link>
              </li>

              {/* Step 4 */}
              <li className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-colors">
                <Link
                  to={`/company-admin/valuation/new/part-d-e?bank=${encodeURIComponent(bankName)}`}
                  className="flex items-center gap-2 w-full"
                >
                  <span className="w-5 h-5 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center shrink-0 font-label text-[11px] tabular-nums">
                    4
                  </span>
                  <span className="font-label text-[11px] sm:text-label-sm text-on-surface-variant leading-tight truncate">
                    4. Part D &amp; E: Services
                  </span>
                </Link>
              </li>

              {/* Step 5 */}
              <li className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-colors">
                <Link
                  to={`/company-admin/valuation/new/part-f?bank=${encodeURIComponent(bankName)}`}
                  className="flex items-center gap-2 w-full"
                >
                  <span className="w-5 h-5 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center shrink-0 font-label text-[11px] tabular-nums">
                    5
                  </span>
                  <span className="font-label text-[11px] sm:text-label-sm text-on-surface-variant leading-tight truncate">
                    5. Part F: Summary
                  </span>
                </Link>
              </li>

              {/* Step 6 */}
              <li className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-colors">
                <Link
                  to={`/company-admin/valuation/new/form-a?bank=${encodeURIComponent(bankName)}`}
                  className="flex items-center gap-2 w-full"
                >
                  <span className="w-5 h-5 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center shrink-0 font-label text-[11px] tabular-nums">
                    6
                  </span>
                  <span className="font-label text-[11px] sm:text-label-sm text-on-surface-variant leading-tight truncate">
                    6. Form-A: Declaration
                  </span>
                </Link>
              </li>
            </ol>
          </div>
        </nav>
      </header>

      {/* Part C Toast */}
      {nextStepToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-primary text-on-primary px-4 py-3 rounded-md shadow-lg flex items-center gap-3 animate-in slide-in-from-bottom-3 duration-200">
          <span className="material-symbols-outlined text-[20px] text-secondary">check_circle</span>
          <span className="font-body text-body-sm">
            Part B saved. Proceeding to Part C: Building Valuation...
          </span>
        </div>
      )}

      {/* Main Form Content (Unified Single Container) */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-3 sm:p-5 xl:px-8 xl:py-6">
        <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-5 sm:p-6 shadow-sm flex flex-col gap-6">
          {/* Subsection 1: Site Dimensions Comparison Table */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3.5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md">straighten</span>
                </span>
                <div>
                  <h2 className="font-headline text-headline-sm text-primary">Site Dimensions Comparison Table</h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Compare linear measurements across registered deed, physical site inspection, and revenue TSLR extract.
                  </p>
                </div>
              </div>

              {/* Total Plot Extent + Unit Selector */}
              <div className="flex items-center gap-2.5 bg-surface-container-low border border-outline-variant rounded px-3 py-1.5">
                <label htmlFor="plot-extent-input" className="font-label text-label-md text-primary whitespace-nowrap">
                  Total Plot Extent:
                </label>
                <input
                  id="plot-extent-input"
                  type="number"
                  min="0"
                  value={plotExtent}
                  onChange={(e) => setPlotExtent(e.target.value)}
                  className="w-24 rounded border border-outline-variant bg-surface-container-lowest px-2.5 py-1 font-mono text-[13px] text-primary tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
                <SearchableSelect
                  value={plotUnit}
                  onChange={setPlotUnit}
                  options={['Sq.ft', 'Cent', 'Acre']}
                  searchable={false}
                  ariaLabel="Plot Extent Unit"
                  className="w-28 shrink-0"
                  triggerClassName="!py-1 text-label-sm font-label text-primary"
                />
              </div>
            </div>

            <div className="border border-outline-variant rounded-md overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-3.5 py-2.5 font-label text-label-sm text-on-surface-variant w-1/5 whitespace-nowrap">
                      Direction
                    </th>
                    <th scope="col" className="px-3.5 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                      As per Deed (A)
                    </th>
                    <th scope="col" className="px-3.5 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                      As per Actual (B)
                    </th>
                    <th scope="col" className="px-3.5 py-2.5 font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                      As per TSLR Extract (C)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {dimensions.map((row, idx) => (
                    <tr key={row.direction} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="px-3.5 py-2.5 font-label text-label-md text-primary font-semibold">
                        {row.direction}
                      </td>
                      <td className="px-3.5 py-2">
                        <input
                          type="text"
                          value={row.deed}
                          onChange={(e) => handleDimensionChange(idx, 'deed', e.target.value)}
                          aria-label={`${row.direction} As per Deed`}
                          className="w-full rounded border border-outline-variant bg-surface-container-lowest px-3 py-1.5 font-body text-body-sm text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                        />
                      </td>
                      <td className="px-3.5 py-2">
                        <input
                          type="text"
                          value={row.actual}
                          onChange={(e) => handleDimensionChange(idx, 'actual', e.target.value)}
                          aria-label={`${row.direction} As per Actual`}
                          className="w-full rounded border border-outline-variant bg-surface-container-lowest px-3 py-1.5 font-body text-body-sm text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                        />
                      </td>
                      <td className="px-3.5 py-2">
                        <input
                          type="text"
                          value={row.tslr}
                          onChange={(e) => handleDimensionChange(idx, 'tslr', e.target.value)}
                          aria-label={`${row.direction} As per TSLR Extract`}
                          className="w-full rounded border border-outline-variant bg-surface-container-lowest px-3 py-1.5 font-body text-body-sm text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                        />
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-primary-container/40 font-label">
                    <td className="px-3.5 py-2.5 font-label text-label-md text-primary font-bold">
                      Total
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-[13px] text-primary tabular-nums font-semibold">
                      {formattedSqftLabel} (60 × 80 ft)
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-[13px] text-primary tabular-nums font-semibold">
                      {formattedSqftLabel} (Verified)
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-[13px] text-on-secondary-container tabular-nums font-semibold">
                      {(currentSqft * 0.092903).toFixed(1)} Sq.m ({formattedSqftLabel})
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Subsection 2: Site Characteristics Grid (14 Parameters) */}
          <div className="border-t border-outline-variant/80 pt-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md">fact_check</span>
              </span>
              <div>
                <h2 className="font-headline text-headline-sm text-primary">Site Characteristics</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Physical, statutory, and civic infrastructure parameters observed during site inspection.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {/* 1. Locality Character */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Locality Character</span>
                <SearchableSelect
                  value={localityCharacter}
                  onChange={setLocalityCharacter}
                  options={[
                    'Developing Residential',
                    'Prime Commercial',
                    'Mixed Residential & Commercial',
                    'Industrial / Warehouse',
                    'Agricultural / Semi-Urban',
                  ]}
                  searchable={false}
                  ariaLabel="Locality Character"
                />
              </div>

              {/* 2. Classification Toggle */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Classification</span>
                <div className="grid grid-cols-3 gap-1 p-1 rounded bg-surface-container-low border border-outline-variant" role="group" aria-label="Classification">
                  {['High', 'Middle', 'Poor'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setClassification(opt)}
                      className={`px-2 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                        classification === opt
                          ? 'bg-primary text-on-primary font-semibold shadow-xs'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Flooding Possibility Toggle */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Flooding Possibility</span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded bg-surface-container-low border border-outline-variant" role="group" aria-label="Flooding Possibility">
                  {['No Risk', 'Prone'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFlooding(opt)}
                      className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                        flooding === opt
                          ? 'bg-secondary-container text-on-secondary-container border border-secondary/30 font-semibold shadow-xs'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Civic Amenities */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Civic Amenities
                </span>
                <SearchableSelect
                  value={civicAmenitiesSelect}
                  onChange={(val) => {
                    setCivicAmenitiesSelect(val);
                    if (val !== 'Others') {
                      setCivicAmenities(val);
                    } else {
                      setCivicAmenities(customCivicAmenities || '');
                    }
                  }}
                  options={[
                    'All Available Within 1 km',
                    'Available Within 2–3 km',
                    'Basic Amenities Only',
                    'Limited / Distant',
                    'Others',
                  ]}
                  searchable={false}
                  ariaLabel="Civic Amenities"
                />

                {civicAmenitiesSelect === 'Others' && (
                  <div className="relative mt-1 animate-in fade-in duration-150">
                    <input
                      type="text"
                      placeholder="Type custom civic amenities..."
                      value={customCivicAmenities}
                      onChange={(e) => {
                        setCustomCivicAmenities(e.target.value);
                        setCivicAmenities(e.target.value);
                      }}
                      className="w-full rounded border border-primary/50 bg-surface-container-lowest pl-3 pr-8 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                      autoFocus
                    />
                    <span className="material-symbols-outlined text-[18px] text-primary absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none select-none">
                      edit
                    </span>
                  </div>
                )}
              </div>

              {/* 5. Topography */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Topography</span>
                <SearchableSelect
                  value={topography}
                  onChange={setTopography}
                  options={[
                    'Level & Above Road Grade',
                    'Level with Road',
                    'Low-Lying (Needs Filling)',
                    'Sloping / Undulated',
                  ]}
                  searchable={false}
                  ariaLabel="Topography"
                />
              </div>

              {/* 6. Land Shape */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Land Shape</span>
                <SearchableSelect
                  value={landShape}
                  onChange={setLandShape}
                  options={[
                    'Regular Rectangular',
                    'Square',
                    'Trapezoidal',
                    'Irregular / L-Shaped',
                  ]}
                  searchable={false}
                  ariaLabel="Land Shape"
                />
              </div>

              {/* 7. Town-Planning Approved Layout Toggle */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Town-Planning Approved Layout</span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded bg-surface-container-low border border-outline-variant" role="group" aria-label="Town-Planning Approved Layout">
                  {['Yes (DTCP / CMDA)', 'Unapproved'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTpApproved(opt)}
                      className={`px-2 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                        tpApproved === opt
                          ? 'bg-secondary-container text-on-secondary-container border border-secondary/30 font-semibold shadow-xs'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* 8. Corner / Intermittent Plot */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Corner / Intermittent Plot</span>
                <SearchableSelect
                  value={plotType}
                  onChange={setPlotType}
                  options={[
                    'Intermittent Plot (Single Frontage)',
                    'Corner Plot (Two-Side Road)',
                    'Through Plot (Front & Rear Road)',
                  ]}
                  searchable={false}
                  ariaLabel="Corner or Intermittent Plot"
                />
              </div>

              {/* 9. Road Width Toggle */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Road Width</span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded bg-surface-container-low border border-outline-variant" role="group" aria-label="Road Width">
                  {['Below 20 ft', 'Above 20 ft'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setRoadWidth(opt)}
                      className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                        roadWidth === opt
                          ? 'bg-primary text-on-primary font-semibold shadow-xs'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* 10. Landlocked Status Toggle */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Landlocked Status</span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded bg-surface-container-low border border-outline-variant" role="group" aria-label="Landlocked Status">
                  {['No (Direct Access)', 'Yes (Landlocked)'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setLandlocked(opt)}
                      className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                        landlocked === opt
                          ? 'bg-secondary-container text-on-secondary-container border border-secondary/30 font-semibold shadow-xs'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* 11. Water Potentiality */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Water Potentiality</span>
                <SearchableSelect
                  value={waterPotentiality}
                  onChange={setWaterPotentiality}
                  options={[
                    'Good (Municipal + Borewell at 85 ft)',
                    'Moderate (Borewell Only)',
                    'Scarce / Tanker Dependent',
                  ]}
                  searchable={false}
                  ariaLabel="Water Potentiality"
                />
              </div>

              {/* 12. Power Supply */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Power Supply</span>
                <SearchableSelect
                  value={powerSupply}
                  onChange={setPowerSupply}
                  options={[
                    '3-Phase EB Line Available',
                    'Single-Phase EB Line',
                    'Pole Extension Required',
                  ]}
                  searchable={false}
                  ariaLabel="Power Supply"
                />
              </div>

              {/* 13. CRZ / Acquisition Remarks */}
              <label className="flex flex-col gap-1.5 md:col-span-2">
                <span className="font-label text-label-md text-on-surface">CRZ / Acquisition Remarks</span>
                <input
                  type="text"
                  value={crzRemarks}
                  onChange={(e) => setCrzRemarks(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </label>

              {/* 14. Accessibility */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Accessibility</span>
                <SearchableSelect
                  value={accessibility}
                  onChange={setAccessibility}
                  options={[
                    'Tarred 30 ft Public Road',
                    'Concrete 24 ft Layout Road',
                    'WBM / Mud Road',
                    'Private Right of Way',
                  ]}
                  searchable={false}
                  ariaLabel="Accessibility"
                />
              </div>
            </div>
          </div>

          {/* Subsection 3: GLR & PMR Land Valuation */}
          <div className="border-t border-outline-variant/80 pt-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded bg-primary-container text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md">calculate</span>
              </span>
              <div>
                <h2 className="font-headline text-headline-sm text-primary">GLR &amp; PMR Land Valuation</h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Compare Sub-Registrar Guideline Rate (GLR) against Prevailing Market Rate (PMR) backed by adjacent sale deeds.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
              {/* Left Box: Guideline Rate (GLR) */}
              <div className="rounded-md bg-surface border border-outline-variant p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-[15px] sm:text-[16px] font-semibold text-primary">
                      Guideline Rate (GLR)
                    </h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-[11px] font-semibold text-primary">
                      SRO Statutory
                    </span>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-primary font-medium">
                      Guideline Rate (₹ per Sq.ft)
                    </span>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 font-mono text-[13px] text-primary font-medium">₹</span>
                      <input
                        id="glr-rate-input"
                        type="number"
                        min="0"
                        value={glrRate}
                        onChange={(e) => setGlrRate(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface-container-lowest pl-7 pr-3 py-1.5 font-mono text-[13px] text-primary tabular-nums font-medium focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                      />
                    </div>
                  </label>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-primary font-medium">SRO Evidence Upload</span>
                    <label className="flex items-center justify-between gap-3 rounded border border-dashed border-outline-variant bg-surface-container-lowest px-3.5 py-2 cursor-pointer hover:bg-surface-container-low transition-colors duration-state-change">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="material-symbols-outlined text-primary text-[20px] shrink-0">upload_file</span>
                        <div className="min-w-0">
                          <p id="sro-file-name" className="font-label text-label-sm text-primary truncate font-medium">
                            {sroFileName}
                          </p>
                          <p className="font-body text-[11px] text-on-surface-variant">
                            Verified Sub-Registrar Extract • 420 KB
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-[10px] font-semibold">
                        Uploaded
                      </span>
                      <input
                        ref={sroUploadRef}
                        id="sro-upload-input"
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={handleSroFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-4">
                  <div>
                    <p className="font-label text-label-xs text-primary font-medium">Auto-Calculated GLR Land Value</p>
                    <p id="glr-formula" className="font-body text-[11.5px] text-on-surface-variant tabular-nums">
                      {glrFormula}
                    </p>
                  </div>
                  <p id="glr-total-value" className="font-headline text-[15px] sm:text-[16px] font-bold text-primary tabular-nums">
                    {formatINR(calculatedGlrTotal)}
                  </p>
                </div>
              </div>

              {/* Right Box: Prevailing Market Rate (PMR) */}
              <div className="rounded-md bg-surface border border-outline-variant p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-[15px] sm:text-[16px] font-semibold text-primary">
                      Prevailing Market Rate (PMR)
                    </h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-[11px] font-semibold text-on-secondary-container">
                      Market Adopted
                    </span>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-primary font-medium">
                      Adopted Market Rate (₹ per Sq.ft)
                    </span>
                    <div className="relative flex items-center">
                      <span className="absolute left-3 font-mono text-[13px] text-primary font-medium">₹</span>
                      <input
                        id="pmr-rate-input"
                        type="number"
                        min="0"
                        value={pmrRate}
                        onChange={(e) => setPmrRate(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface-container-lowest pl-7 pr-3 py-1.5 font-mono text-[13px] text-primary tabular-nums font-medium focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                      />
                    </div>
                  </label>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-primary font-medium">Adjacent Property Transactions</span>
                    <div className="rounded border border-outline-variant bg-surface-container-lowest overflow-hidden">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-surface-container-low border-b border-outline-variant">
                          <tr>
                            <th scope="col" className="px-3 py-1.5 font-label text-label-sm text-on-surface-variant">
                              Deed / Survey Ref
                            </th>
                            <th scope="col" className="px-3 py-1.5 font-label text-label-sm text-on-surface-variant">
                              Date
                            </th>
                            <th scope="col" className="px-3 py-1.5 font-label text-label-sm text-on-surface-variant text-right">
                              Rate / Sq.ft
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant">
                          {initialAdjacentTransactions.map((tx, i) => (
                            <tr key={i} className="hover:bg-surface-container-low/50 transition-colors">
                              <td className="px-3 py-1.5 font-mono text-[12px] text-primary">{tx.deed}</td>
                              <td className="px-3 py-1.5 font-body text-[12px] text-on-surface-variant tabular-nums">
                                {tx.date}
                              </td>
                              <td className="px-3 py-1.5 font-label text-[12px] text-on-secondary-container text-right tabular-nums font-semibold">
                                {tx.rate}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-4">
                  <div>
                    <p className="font-label text-label-xs text-primary font-medium">Adopted PMR Land Value</p>
                    <p id="pmr-formula" className="font-body text-[11.5px] text-on-surface-variant tabular-nums">
                      {pmrFormula}
                    </p>
                  </div>
                  <p id="pmr-total-value" className="font-headline text-[15px] sm:text-[16px] font-bold text-on-secondary-container tabular-nums">
                    {formatINR(calculatedPmrTotal)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Word Document Preview Modal with Multi-Bank Support */}
      <WordDocumentPreviewModal
        isOpen={showWordPreview}
        onClose={() => setShowWordPreview(false)}
        bankName={bankName}
        valuerName="Vr. R. Ramasamy"
        ibbiRegNo="IBBI/RV/05/2019/11482"
        empanelmentCode="CAN-TN-2024-089"
        dateOfDeclaration="14.05.2026"
        dateOfInspection="13.05.2026"
        placeOfSigning="Chennai, Tamil Nadu"
      />
      </div>
    </div>
  </div>
  );
}