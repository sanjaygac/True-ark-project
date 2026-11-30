/**
 * Property Store for persisting and sharing registered properties between
 * Property Master and Valuation Forms (Part A, Part B, etc.)
 */

export const DEFAULT_DIMENSIONS = [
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

export const INITIAL_PROPERTIES = [
  {
    id: 'PR-2026-089',
    code: '#PR-2026-089',
    property: 'Kelambakkam, S.No 142/3B',
    owner: 'Raghavan Nair',
    propertyType: 'Residential Plot',
    extent: '4,800 Sq.ft',
    extentRaw: 4800,
    unit: 'Sq.ft',
    marketValue: '₹1,48,50,000',
    marketValueRaw: 14850000,
    status: 'Verified',
    district: 'Chengalpattu',
    taluk: 'Thiruporur',
    village: 'Kelambakkam',
    latitude: '12.7894° N',
    longitude: '80.2215° E',
    coordinates: '12.7894° N, 80.2215° E',
    postalAddress: 'Plot No. 14, Sri Sai Nagar Main Road, Kelambakkam, Chengalpattu — 603103',
    localBody: 'Kelambakkam Town Panchayat',
    surveyNo: '142',
    subDivision: '3B (Plot No. 14)',
    tsNo: 'TS-142/3B',
    sroOffice: 'SRO Thiruporur',
    tenure: 'Freehold (Absolute Title)',
    landmark: 'Near Sri Sai Nagar Main Arch',
    createdDate: '24 Nov 2026',
    dimensions: [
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
    ],
  },
  {
    id: 'PR-2026-088',
    code: '#PR-2026-088',
    property: 'Sriperumbudur, S.No 88/1A',
    owner: 'Sri Lakshmi Developers',
    propertyType: 'Commercial',
    extent: '12,400 Sq.ft',
    extentRaw: 12400,
    unit: 'Sq.ft',
    marketValue: '₹4,15,00,000',
    marketValueRaw: 41500000,
    status: 'In Review',
    district: 'Kancheepuram',
    taluk: 'Sriperumbudur',
    village: 'Irungattukottai',
    latitude: '12.9642° N',
    longitude: '79.9472° E',
    coordinates: '12.9642° N, 79.9472° E',
    postalAddress: 'Survey No. 88/1A, SIPCOT Industrial Park, Sriperumbudur, Kancheepuram — 602105',
    localBody: 'Sriperumbudur Town Panchayat',
    surveyNo: '88',
    subDivision: '1A',
    tsNo: 'TS-88/1A',
    sroOffice: 'SRO Sriperumbudur',
    tenure: 'Freehold (Absolute Title)',
    landmark: 'Opp. Hyundai Vendor Park',
    createdDate: '22 Nov 2026',
    dimensions: [
      {
        direction: 'North',
        deed: '100.0 ft — 40 ft Access Road',
        actual: '100.0 ft — 40 ft Access Road',
        tslr: '30.5 m — Access Road',
      },
      {
        direction: 'South',
        deed: '100.0 ft — S.No. 88/1B',
        actual: '100.0 ft — Industrial Shed',
        tslr: '30.5 m — S.No. 88/1B',
      },
      {
        direction: 'East',
        deed: '124.0 ft — S.No. 88/2',
        actual: '124.0 ft — Vacant Plot',
        tslr: '37.8 m — S.No. 88/2',
      },
      {
        direction: 'West',
        deed: '124.0 ft — Vendor Park Road',
        actual: '124.0 ft — Vendor Park Road',
        tslr: '37.8 m — Vendor Park Road',
      },
    ],
  },
  {
    id: 'PR-2026-087',
    code: '#PR-2026-087',
    property: 'Pollachi, Patta No. 419',
    owner: 'Karthik Sundaram',
    propertyType: 'Agricultural',
    extent: '3.45 Acres',
    extentRaw: 3.45,
    unit: 'Acres',
    marketValue: '₹96,60,000',
    marketValueRaw: 9660000,
    status: 'Verified',
    district: 'Coimbatore',
    taluk: 'Pollachi',
    village: 'Anamalai Road',
    latitude: '10.6609° N',
    longitude: '77.0048° E',
    coordinates: '10.6609° N, 77.0048° E',
    postalAddress: 'Patta No. 419, Anamalai Road, Pollachi Taluk, Coimbatore — 642001',
    localBody: 'Pollachi Municipality',
    surveyNo: '419',
    subDivision: 'Patta 419',
    tsNo: 'TS-419',
    sroOffice: 'SRO Pollachi',
    tenure: 'Freehold (Absolute Title)',
    landmark: 'Adjacent to Canal Distributary 4',
    createdDate: '20 Nov 2026',
    dimensions: [
      {
        direction: 'North',
        deed: '380.0 ft — Canal Distributary',
        actual: '380.0 ft — Canal Distributary',
        tslr: '115.8 m — Irrigation Canal',
      },
      {
        direction: 'South',
        deed: '395.0 ft — Patta 420 (Coconut Grove)',
        actual: '395.0 ft — Coconut Grove',
        tslr: '120.4 m — Patta 420',
      },
      {
        direction: 'East',
        deed: '390.0 ft — Anamalai Panchayat Road',
        actual: '390.0 ft — 20 ft Tar Road',
        tslr: '118.9 m — Panchayat Road',
      },
      {
        direction: 'West',
        deed: '385.0 ft — Patta 418 (Farmland)',
        actual: '385.0 ft — Open Farmland',
        tslr: '117.3 m — Patta 418',
      },
    ],
  },
  {
    id: 'PR-2026-086',
    code: '#PR-2026-086',
    property: 'Sarjapur Road, S.No 51/4',
    owner: 'Meera Krishnan',
    propertyType: 'Residential Plot',
    extent: '3,600 Sq.ft',
    extentRaw: 3600,
    unit: 'Sq.ft',
    marketValue: '₹2,34,00,000',
    marketValueRaw: 23400000,
    status: 'Draft',
    district: 'Bengaluru Urban',
    taluk: 'Anekal',
    village: 'Sarjapur',
    latitude: '12.8624° N',
    longitude: '77.7836° E',
    coordinates: '12.8624° N, 77.7836° E',
    postalAddress: 'S.No 51/4, Sarjapur Main Road, Anekal Taluk, Bengaluru Urban — 562125',
    localBody: 'Sarjapur Grama Panchayat',
    surveyNo: '51',
    subDivision: '4',
    tsNo: 'Khata 51/4',
    sroOffice: 'SRO Sarjapur',
    tenure: 'Freehold (Absolute Title)',
    landmark: 'Behind Decathlon Sports',
    createdDate: '18 Nov 2026',
    dimensions: [
      {
        direction: 'North',
        deed: '60.0 ft — 40 ft Layout Road',
        actual: '60.0 ft — 40 ft Layout Road',
        tslr: '18.3 m — Layout Road',
      },
      {
        direction: 'South',
        deed: '60.0 ft — Plot No. 12',
        actual: '60.0 ft — Residential Villa',
        tslr: '18.3 m — Plot No. 12',
      },
      {
        direction: 'East',
        deed: '60.0 ft — Plot No. 15',
        actual: '60.0 ft — Vacant Plot',
        tslr: '18.3 m — Plot No. 15',
      },
      {
        direction: 'West',
        deed: '60.0 ft — Decathlon Boundary',
        actual: '60.0 ft — Compound Wall',
        tslr: '18.3 m — Decathlon Boundary',
      },
    ],
  },
  {
    id: 'PR-2026-085',
    code: '#PR-2026-085',
    property: 'Oragadam, S.No 204/2C',
    owner: 'Vanguard Auto Components',
    propertyType: 'Industrial',
    extent: '8,200 Sq.ft',
    extentRaw: 8200,
    unit: 'Sq.ft',
    marketValue: '₹1,92,70,000',
    marketValueRaw: 19270000,
    status: 'Verified',
    district: 'Kancheepuram',
    taluk: 'Sriperumbudur',
    village: 'Oragadam SIPCOT',
    latitude: '12.8398° N',
    longitude: '79.9482° E',
    coordinates: '12.8398° N, 79.9482° E',
    postalAddress: 'S.No 204/2C, SIPCOT Growth Centre, Oragadam, Kancheepuram — 602105',
    localBody: 'Oragadam Village Panchayat',
    surveyNo: '204',
    subDivision: '2C',
    tsNo: 'TS-204/2C',
    sroOffice: 'SRO Sriperumbudur',
    tenure: 'Freehold (Absolute Title)',
    landmark: 'Near Renault Nissan Gate 3',
    createdDate: '15 Nov 2026',
    dimensions: [
      {
        direction: 'North',
        deed: '82.0 ft — 60 ft SIPCOT Road',
        actual: '82.0 ft — 60 ft SIPCOT Road',
        tslr: '25.0 m — SIPCOT Road',
      },
      {
        direction: 'South',
        deed: '82.0 ft — S.No. 204/2D',
        actual: '82.0 ft — Warehouse',
        tslr: '25.0 m — S.No. 204/2D',
      },
      {
        direction: 'East',
        deed: '100.0 ft — S.No. 205',
        actual: '100.0 ft — Industrial Plant',
        tslr: '30.5 m — S.No. 205',
      },
      {
        direction: 'West',
        deed: '100.0 ft — S.No. 204/2B',
        actual: '100.0 ft — Open Land',
        tslr: '30.5 m — S.No. 204/2B',
      },
    ],
  },
  {
    id: 'PR-2026-084',
    code: '#PR-2026-084',
    property: 'Whitefield, Khata 712/9',
    owner: 'Ananya Deshmukh',
    propertyType: 'Residential Plot',
    extent: '5,400 Sq.ft',
    extentRaw: 5400,
    unit: 'Sq.ft',
    marketValue: '₹3,18,60,000',
    marketValueRaw: 31860000,
    status: 'In Review',
    district: 'Bengaluru Urban',
    taluk: 'KR Puram',
    village: 'Whitefield Inner Circle',
    latitude: '12.9698° N',
    longitude: '77.7499° E',
    coordinates: '12.9698° N, 77.7499° E',
    postalAddress: 'Khata 712/9, Whitefield Inner Circle, KR Puram, Bengaluru Urban — 560066',
    localBody: 'BBMP Mahadevapura Zone',
    surveyNo: '712',
    subDivision: '9',
    tsNo: 'Khata 712/9',
    sroOffice: 'SRO KR Puram',
    tenure: 'Freehold (Absolute Title)',
    landmark: 'Near ITPL Metro Station',
    createdDate: '12 Nov 2026',
    dimensions: [
      {
        direction: 'North',
        deed: '60.0 ft — 30 ft Inner Circle Road',
        actual: '60.0 ft — 30 ft Inner Circle Road',
        tslr: '18.3 m — Inner Circle Road',
      },
      {
        direction: 'South',
        deed: '60.0 ft — Khata 712/10',
        actual: '60.0 ft — Independent House',
        tslr: '18.3 m — Khata 712/10',
      },
      {
        direction: 'East',
        deed: '90.0 ft — Khata 713',
        actual: '90.0 ft — Residential Plot',
        tslr: '27.4 m — Khata 713',
      },
      {
        direction: 'West',
        deed: '90.0 ft — Khata 712/8',
        actual: '90.0 ft — Apartment Complex',
        tslr: '27.4 m — Khata 712/8',
      },
    ],
  },
  {
    id: 'PR-2026-083',
    code: '#PR-2026-083',
    property: 'Thoraipakkam, S.No 112/5',
    owner: 'Suresh Babu',
    propertyType: 'Residential Building',
    extent: '3,200 Sq.ft',
    extentRaw: 3200,
    unit: 'Sq.ft',
    marketValue: '₹1,65,00,000',
    marketValueRaw: 16500000,
    status: 'Verified',
    district: 'Chennai',
    taluk: 'Sholinganallur',
    village: 'Thoraipakkam',
    latitude: '12.9348° N',
    longitude: '80.2312° E',
    coordinates: '12.9348° N, 80.2312° E',
    postalAddress: 'S.No 112/5, Rajiv Gandhi Salai (OMR), Thoraipakkam, Chennai — 600097',
    localBody: 'Greater Chennai Corporation (Zone 14)',
    surveyNo: '112',
    subDivision: '5',
    tsNo: 'TS-112/5',
    sroOffice: 'SRO Neelankarai',
    tenure: 'Freehold (Absolute Title)',
    landmark: 'OMR Road Service Lane',
    createdDate: '10 Nov 2026',
    dimensions: [
      {
        direction: 'North',
        deed: '40.0 ft — 30 ft Service Road',
        actual: '40.0 ft — 30 ft Service Road',
        tslr: '12.2 m — Service Road',
      },
      {
        direction: 'South',
        deed: '40.0 ft — S.No. 112/6',
        actual: '40.0 ft — Commercial Building',
        tslr: '12.2 m — S.No. 112/6',
      },
      {
        direction: 'East',
        deed: '80.0 ft — S.No. 113',
        actual: '80.0 ft — Residential House',
        tslr: '24.4 m — S.No. 113',
      },
      {
        direction: 'West',
        deed: '80.0 ft — Rajiv Gandhi Salai (OMR)',
        actual: '80.0 ft — OMR Main Road',
        tslr: '24.4 m — OMR Road',
      },
    ],
  },
  {
    id: 'PR-2026-082',
    code: '#PR-2026-082',
    property: 'Hosur SIPCOT, S.No 312/1',
    owner: 'Kaveri Logistics Park',
    propertyType: 'Industrial',
    extent: '2.50 Acres',
    extentRaw: 2.5,
    unit: 'Acres',
    marketValue: '₹5,80,00,000',
    marketValueRaw: 58000000,
    status: 'Draft',
    district: 'Krishnagiri',
    taluk: 'Hosur',
    village: 'Mookandapalli',
    latitude: '12.7409° N',
    longitude: '77.8253° E',
    coordinates: '12.7409° N, 77.8253° E',
    postalAddress: 'S.No 312/1, SIPCOT Phase 1, Mookandapalli, Hosur, Krishnagiri — 635126',
    localBody: 'Hosur City Municipal Corporation',
    surveyNo: '312',
    subDivision: '1',
    tsNo: 'TS-312/1',
    sroOffice: 'SRO Hosur',
    tenure: 'Freehold (Absolute Title)',
    landmark: 'Behind Ashok Leyland Unit 2',
    createdDate: '08 Nov 2026',
    dimensions: [
      {
        direction: 'North',
        deed: '330.0 ft — Phase 1 Industrial Avenue',
        actual: '330.0 ft — 60 ft Road',
        tslr: '100.6 m — Industrial Avenue',
      },
      {
        direction: 'South',
        deed: '330.0 ft — S.No. 312/2',
        actual: '330.0 ft — Logistics Yard',
        tslr: '100.6 m — S.No. 312/2',
      },
      {
        direction: 'East',
        deed: '330.0 ft — Ashok Leyland Compound',
        actual: '330.0 ft — Boundary Wall',
        tslr: '100.6 m — Ashok Leyland',
      },
      {
        direction: 'West',
        deed: '330.0 ft — S.No. 311',
        actual: '330.0 ft — Engineering Unit',
        tslr: '100.6 m — S.No. 311',
      },
    ],
  },
];

const STORAGE_KEY = 'trueark_property_master_records';

export function getStoredProperties() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PROPERTIES));
      return INITIAL_PROPERTIES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Ensure all stored properties have dimensions fallback if created in older versions
      let hasUpdates = false;
      const enriched = parsed.map((prop) => {
        if (!prop.dimensions || !Array.isArray(prop.dimensions) || prop.dimensions.length === 0) {
          hasUpdates = true;
          const matchInit = INITIAL_PROPERTIES.find((p) => p.id === prop.id || p.code === prop.code);
          return {
            ...prop,
            dimensions: matchInit?.dimensions ? JSON.parse(JSON.stringify(matchInit.dimensions)) : JSON.parse(JSON.stringify(DEFAULT_DIMENSIONS)),
          };
        }
        return prop;
      });
      if (hasUpdates) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(enriched));
      }
      return enriched;
    }
    return INITIAL_PROPERTIES;
  } catch (err) {
    return INITIAL_PROPERTIES;
  }
}

export function saveStoredProperties(properties) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  } catch (err) {
    console.error('Failed to save properties to localStorage:', err);
  }
}
