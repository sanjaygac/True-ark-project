/**
 * Client Store for persisting and sharing registered client KYC profiles
 * (Individuals, Corporates, Developers, Title Holders) across TrueArk
 */

export function formatClientPhone(phone = '') {
  const trimmed = String(phone).trim();
  if (!trimmed) return '';
  // Keep space after country code (e.g. +91 9841044219) and remove internal spaces inside the digits
  const intlMatch = trimmed.match(/^(\+\d{1,3})\s*(.+)$/);
  if (intlMatch) {
    const restDigits = intlMatch[2].replace(/\s+/g, '');
    return `${intlMatch[1]} ${restDigits}`;
  }
  return trimmed.replace(/\s+/g, '');
}

export const INITIAL_CLIENTS = [
  {
    id: 'CL-2026-001',
    code: '#CL-2026-001',
    clientName: 'Raghavan Nair',
    clientType: 'Individual',
    phone: '+91 9841044219',
    email: 'raghavan.nair@agroenterprises.com',
    panNumber: 'BNZPN4418K',
    aadharNumber: '6721 4892 3105',
    address: 'Plot No. 14, Sri Sai Nagar Main Road, Kelambakkam',
    city: 'Chengalpattu',
    state: 'Tamil Nadu',
    pincode: '603103',
    gstin: '',
    status: 'Verified',
    totalValuations: 2,
    notes: 'Title holder & primary borrower for Kelambakkam residential valuation (#TA-2026-089)',
    createdDate: '24 Nov 2026',
  },
  {
    id: 'CL-2026-002',
    code: '#CL-2026-002',
    clientName: 'Sri Lakshmi Developers',
    clientType: 'Corporate / Pvt Ltd',
    phone: '+91 9444088214',
    email: 'projects@srilakshmidev.in',
    panNumber: 'AAACL7781E',
    aadharNumber: 'N/A (Corporate)',
    address: 'Survey No. 88/1A, SIPCOT Industrial Park, Sriperumbudur',
    city: 'Kancheepuram',
    state: 'Tamil Nadu',
    pincode: '602105',
    gstin: '33AAACL7781E1Z8',
    status: 'In Review',
    totalValuations: 3,
    notes: 'Commercial developer client for industrial park collateral (#TA-2026-088)',
    createdDate: '22 Nov 2026',
  },
  {
    id: 'CL-2026-003',
    code: '#CL-2026-003',
    clientName: 'Karthik Sundaram',
    clientType: 'Individual',
    phone: '+91 9842219043',
    email: 'karthik.sundaram@farmgrow.co',
    panNumber: 'CKGPS9920M',
    aadharNumber: '8923 1142 5678',
    address: 'Patta No. 419, Anamalai Road, Pollachi Taluk',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pincode: '642001',
    gstin: '',
    status: 'Verified',
    totalValuations: 1,
    notes: 'Agricultural land applicant for Canara Bank Agri finance (#TA-2026-087)',
    createdDate: '20 Nov 2026',
  },
  {
    id: 'CL-2026-004',
    code: '#CL-2026-004',
    clientName: 'Meera Krishnan',
    clientType: 'Individual',
    phone: '+91 9741165092',
    email: 'meera.krishnan@techcloud.io',
    panNumber: 'AVKPK3104D',
    aadharNumber: '3412 9018 7654',
    address: 'S.No 51/4, Sarjapur Main Road, Anekal Taluk',
    city: 'Bengaluru Urban',
    state: 'Karnataka',
    pincode: '562125',
    gstin: '',
    status: 'Draft',
    totalValuations: 1,
    notes: 'Home loan applicant for Sarjapur residential plot (#TA-2026-086)',
    createdDate: '18 Nov 2026',
  },
  {
    id: 'CL-2026-005',
    code: '#CL-2026-005',
    clientName: 'Vanguard Auto Components Pvt. Ltd.',
    clientType: 'Corporate / Pvt Ltd',
    phone: '+91 9840891234',
    email: 'finance@vanguardauto.com',
    panNumber: 'AABCV5542G',
    aadharNumber: 'N/A (Corporate)',
    address: 'Plot 204/2C, SIPCOT Growth Centre, Oragadam',
    city: 'Kancheepuram',
    state: 'Tamil Nadu',
    pincode: '602105',
    gstin: '33AABCV5542G1ZP',
    status: 'Verified',
    totalValuations: 4,
    notes: 'Industrial manufacturing facility for SBI term loan renewal (#TA-2026-085)',
    createdDate: '15 Nov 2026',
  },
  {
    id: 'CL-2026-006',
    code: '#CL-2026-006',
    clientName: 'Ananya Deshmukh',
    clientType: 'Individual',
    phone: '+91 9980023145',
    email: 'ananya.deshmukh@infotech.net',
    panNumber: 'BZQPD8821L',
    aadharNumber: '5671 2389 4410',
    address: 'Khata 712/9, Whitefield Inner Circle, KR Puram',
    city: 'Bengaluru Urban',
    state: 'Karnataka',
    pincode: '560066',
    gstin: '',
    status: 'In Review',
    totalValuations: 2,
    notes: 'Mortgage applicant for Whitefield villa assessment (#TA-2026-084)',
    createdDate: '12 Nov 2026',
  },
  {
    id: 'CL-2026-007',
    code: '#CL-2026-007',
    clientName: 'Premier Warehousing & Logistics LLP',
    clientType: 'Partnership Firm',
    phone: '+91 9843377120',
    email: 'admin@premierlogistics.in',
    panNumber: 'AABFP1190K',
    aadharNumber: 'N/A (Firm)',
    address: 'S.No 112/5, Rajiv Gandhi Salai (OMR), Thoraipakkam',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600097',
    gstin: '33AABFP1190K1Z2',
    status: 'Verified',
    totalValuations: 2,
    notes: 'Commercial logistics hub on OMR corridor for consortium finance',
    createdDate: '10 Nov 2026',
  },
  {
    id: 'CL-2026-008',
    code: '#CL-2026-008',
    clientName: 'Sunland Agro Exporters',
    clientType: 'Proprietorship',
    phone: '+91 9443255678',
    email: 'exports@sunlandagro.com',
    panNumber: 'APSPS6632Q',
    aadharNumber: '7789 4412 9034',
    address: 'S.No 312/1, SIPCOT Phase 1, Mookandapalli',
    city: 'Hosur',
    state: 'Tamil Nadu',
    pincode: '635126',
    gstin: '33APSPS6632Q1Z4',
    status: 'Draft',
    totalValuations: 1,
    notes: 'Cold storage unit & industrial shed for credit line evaluation',
    createdDate: '08 Nov 2026',
  },
];

const STORAGE_KEY = 'trueark_client_master_records';

export function getStoredClients() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CLIENTS));
      return INITIAL_CLIENTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((c) => ({ ...c, phone: formatClientPhone(c.phone) }));
    }
    return INITIAL_CLIENTS;
  } catch (err) {
    return INITIAL_CLIENTS;
  }
}

export function saveStoredClients(clients) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
  } catch (err) {
    console.error('Failed to save clients to localStorage:', err);
  }
}
