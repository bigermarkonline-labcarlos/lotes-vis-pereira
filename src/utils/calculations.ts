import {
  FilterState,
  LandProject,
  Language,
  PortfolioKPIs,
  SortDirection,
  SortField,
} from '../types/project';

export function filterProjects(
  projects: LandProject[],
  filters: FilterState
): LandProject[] {
  const query = filters.search.trim().toLowerCase();

  return projects.filter((p) => {
    if (filters.sector !== 'all' && p.sectorCategory !== filters.sector) {
      return false;
    }

    if (
      filters.regulatoryStatus !== 'all' &&
      p.regulatoryCategory !== filters.regulatoryStatus
    ) {
      return false;
    }

    if (p.totalPriceMM < filters.minPriceMM || p.totalPriceMM > filters.maxPriceMM) {
      return false;
    }

    const effectivePriceM2 = p.pricePerM2COP ?? p.computedPricePerM2COP;
    if (effectivePriceM2 > filters.maxPricePerM2COP) {
      return false;
    }

    if (query.length > 0) {
      const searchable = [
        p.name.es,
        p.name.en,
        p.locationLabel.es,
        p.locationLabel.en,
        p.municipality,
        p.regulatoryStatusLabel.es,
        p.regulatoryStatusLabel.en,
        p.soilClassification.es,
        p.soilClassification.en,
        ...p.normativeDetails.map((d) => `${d.es} ${d.en}`),
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(query)) {
        return false;
      }
    }

    return true;
  });
}

export function sortProjects(
  projects: LandProject[],
  field: SortField,
  direction: SortDirection
): LandProject[] {
  const copy = [...projects];
  const factor = direction === 'asc' ? 1 : -1;

  copy.sort((a, b) => {
    switch (field) {
      case 'index':
        return (a.orderNumber - b.orderNumber) * factor;
      case 'price':
        return (a.totalPriceMM - b.totalPriceMM) * factor;
      case 'pricePerM2': {
        const aVal = a.pricePerM2COP ?? a.computedPricePerM2COP;
        const bVal = b.pricePerM2COP ?? b.computedPricePerM2COP;
        return (aVal - bVal) * factor;
      }
      case 'area':
        return (a.reportedTotalAreaM2 - b.reportedTotalAreaM2) * factor;
      case 'units': {
        const aUnits = a.housingUnits ?? -1;
        const bUnits = b.housingUnits ?? -1;
        return (aUnits - bUnits) * factor;
      }
      default:
        return 0;
    }
  });

  return copy;
}

export function computePortfolioKPIs(projects: LandProject[]): PortfolioKPIs {
  if (projects.length === 0) {
    return {
      activeCount: 0,
      totalAreaM2: 0,
      minPriceMM: 0,
      maxPriceMM: 0,
      totalPortfolioPriceMM: 0,
      totalHousingUnits: 0,
      projectsWithUnitsCount: 0,
      totalCommercialM2: 0,
      maturityCounts: {
        licenciaVigente: 0,
        planParcial: 0,
        requierePlanParcial: 0,
      },
    };
  }

  let totalAreaM2 = 0;
  let minPriceMM = Infinity;
  let maxPriceMM = -Infinity;
  let totalPortfolioPriceMM = 0;
  let totalHousingUnits = 0;
  let projectsWithUnitsCount = 0;
  let totalCommercialM2 = 0;
  let licenciaVigente = 0;
  let planParcial = 0;
  let requierePlanParcial = 0;

  for (const p of projects) {
    totalAreaM2 += p.reportedTotalAreaM2;
    if (p.totalPriceMM < minPriceMM) minPriceMM = p.totalPriceMM;
    if (p.totalPriceMM > maxPriceMM) maxPriceMM = p.totalPriceMM;
    totalPortfolioPriceMM += p.totalPriceMM;

    if (typeof p.housingUnits === 'number' && p.housingUnits > 0) {
      totalHousingUnits += p.housingUnits;
      projectsWithUnitsCount += 1;
    }

    totalCommercialM2 += p.commercialAreaM2;

    if (p.regulatoryCategory === 'licencia-vigente') licenciaVigente += 1;
    else if (p.regulatoryCategory === 'plan-parcial') planParcial += 1;
    else requierePlanParcial += 1;
  }

  return {
    activeCount: projects.length,
    totalAreaM2,
    minPriceMM,
    maxPriceMM,
    totalPortfolioPriceMM,
    totalHousingUnits,
    projectsWithUnitsCount,
    totalCommercialM2,
    maturityCounts: {
      licenciaVigente,
      planParcial,
      requierePlanParcial,
    },
  };
}

export function copMillionsToUSD(priceMM: number, trm: number): number {
  if (!Number.isFinite(trm) || trm <= 0) return 0;
  return (priceMM * 1_000_000) / trm;
}

export function copToUSD(copAmount: number, trm: number): number {
  if (!Number.isFinite(trm) || trm <= 0) return 0;
  return copAmount / trm;
}

export interface DeveloperCalculationResult {
  landCostPerUnitCOP: number | null;
  landCostPerUnitUSD: number | null;
  landCostPerSellableM2COP: number | null;
  landCostPerSellableM2USD: number | null;
  impliedSellableRatioPct: number | null;
}

export function calculateDeveloperReference(params: {
  totalPriceMM: number;
  reportedAreaM2: number;
  estimatedUnits: number;
  estimatedSellableM2: number;
  trm: number;
}): DeveloperCalculationResult {
  const totalCOP = params.totalPriceMM * 1_000_000;
  const safeUnits =
    Number.isFinite(params.estimatedUnits) && params.estimatedUnits > 0
      ? params.estimatedUnits
      : null;
  const safeArea =
    Number.isFinite(params.estimatedSellableM2) && params.estimatedSellableM2 > 0
      ? params.estimatedSellableM2
      : null;

  const landCostPerUnitCOP = safeUnits ? totalCOP / safeUnits : null;
  const landCostPerUnitUSD =
    landCostPerUnitCOP !== null ? copToUSD(landCostPerUnitCOP, params.trm) : null;

  const landCostPerSellableM2COP = safeArea ? totalCOP / safeArea : null;
  const landCostPerSellableM2USD =
    landCostPerSellableM2COP !== null
      ? copToUSD(landCostPerSellableM2COP, params.trm)
      : null;

  const impliedSellableRatioPct =
    safeArea && params.reportedAreaM2 > 0
      ? (safeArea / params.reportedAreaM2) * 100
      : null;

  return {
    landCostPerUnitCOP,
    landCostPerUnitUSD,
    landCostPerSellableM2COP,
    landCostPerSellableM2USD,
    impliedSellableRatioPct,
  };
}

export function formatAreaM2(area: number, lang: Language = 'es'): string {
  const formatted = new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(area));
  return `${formatted} m²`;
}

export function formatCOPMillions(priceMM: number, lang: Language = 'es'): string {
  const formatted = new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(priceMM));
  return lang === 'es' ? `$${formatted} MM` : `$${formatted}M COP`;
}

export function formatCOPFull(amount: number, lang: Language = 'es'): string {
  const formatted = new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `$${formatted} COP`;
}

export function formatUSD(amountUSD: number, decimals = 0): string {
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amountUSD);
  return `USD $${formatted}`;
}
