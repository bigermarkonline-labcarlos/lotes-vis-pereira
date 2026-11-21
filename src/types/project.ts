export type Language = 'es' | 'en';

export type SectorCategory =
  | 'condina'
  | 'cuba-morelia'
  | 'cuba-cardal'
  | 'frailes-dosquebradas';

export type RegulatoryStatusCategory =
  | 'licencia-vigente'
  | 'plan-parcial'
  | 'requiere-plan-parcial';

export type ViewMode = 'cards' | 'table' | 'charts';

export type SortField = 'index' | 'price' | 'pricePerM2' | 'area' | 'units';
export type SortDirection = 'asc' | 'desc';

export interface BilingualText {
  es: string;
  en: string;
}

export interface SubLotDetail {
  label: BilingualText;
  areaM2: number;
  soilType?: BilingualText;
  priceMM?: number;
  notes?: BilingualText;
}

export interface AreaBreakdownItem {
  label: BilingualText;
  areaM2: number;
}

export interface ApprovedAreas {
  vipM2?: number;
  visM2?: number;
  otherResidentialM2?: number;
  totalResidentialM2?: number;
  commercialM2?: number;
}

export interface VisualAsset {
  id: string;
  src: string;
  pdfPage: number;
  kind: 'photo' | 'topography' | 'satellite' | 'pending-lot';
  isPendingPlaceholder?: boolean;
  title: BilingualText;
  caption: BilingualText;
}

export interface LandProject {
  id: string;
  orderNumber: number;
  name: BilingualText;
  shortName: string;
  municipality: 'Pereira' | 'Dosquebradas';
  sectorCategory: SectorCategory;
  locationLabel: BilingualText;
  regulatoryCategory: RegulatoryStatusCategory;
  regulatoryStatusLabel: BilingualText;
  soilClassification: BilingualText;

  // Area figures (m2)
  reportedTotalAreaM2: number;
  subLots?: SubLotDetail[];
  areaBreakdown?: AreaBreakdownItem[];

  // Units & approved areas
  housingUnits: number | null;
  unitsStatus: BilingualText;
  approvedAreas: ApprovedAreas;
  commercialAreaM2: number;

  // Pricing (COP)
  totalPriceMM: number; // In Millions of COP (e.g., 11196 = $11.196 millones)
  pricePerM2COP: number | null; // Explicit PDF unit price when provided
  computedPricePerM2COP: number; // Reference calculation totalPriceMM * 1e6 / reportedTotalAreaM2
  priceNotes?: BilingualText;

  // Normative & Topography details
  normativeDetails: BilingualText[];
  topographyNotes?: BilingualText;
  utilitiesNotes?: BilingualText;
  auditDiscrepancyNote?: BilingualText;

  // Visual assets extracted from PDF
  visuals: VisualAsset[];
  pdfPagesRef: string;
}

export interface FilterState {
  search: string;
  sector: SectorCategory | 'all';
  regulatoryStatus: RegulatoryStatusCategory | 'all';
  maxPriceMM: number;
  minPriceMM: number;
  maxPricePerM2COP: number;
}

export interface PortfolioKPIs {
  activeCount: number;
  totalAreaM2: number;
  minPriceMM: number;
  maxPriceMM: number;
  totalPortfolioPriceMM: number;
  totalHousingUnits: number;
  projectsWithUnitsCount: number;
  totalCommercialM2: number;
  maturityCounts: {
    licenciaVigente: number;
    planParcial: number;
    requierePlanParcial: number;
  };
}

export interface LeadSubmission {
  id: string;
  createdAt: string;
  fullName: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  requestType: 'dossier' | 'topography' | 'visit' | 'negotiation';
  selectedProjectIds: string[];
  message: string;
}
