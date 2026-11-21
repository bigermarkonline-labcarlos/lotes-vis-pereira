import { Language, RegulatoryStatusCategory, SectorCategory } from '../types/project';

export interface Translations {
  brandTitle: string;
  navOverview: string;
  navPortfolio: string;
  navComparison: string;
  navAnalytics: string;
  ctaRequestDossier: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPdfDownload: string;
  trmLabel: string;
  trmNote: string;
  langToggleLabel: string;
  kpiActiveLots: string;
  kpiActiveLotsSub: string;
  kpiTotalArea: string;
  kpiPriceRange: string;
  kpiUnitsAndCommercial: string;
  kpiCommercialSub: string;
  kpiMaturity: string;
  kpiMaturityLicensed: string;
  kpiMaturityPartialPlan: string;
  kpiMaturityRequiresPlan: string;
  searchPlaceholder: string;
  filterSector: string;
  filterAllSectors: string;
  filterStatus: string;
  filterAllStatuses: string;
  filterMaxBudget: string;
  filterAllBudgets: string;
  resetFilters: string;
  viewCards: string;
  viewTable: string;
  viewCharts: string;
  sortBy: string;
  sortDefault: string;
  sortPriceAsc: string;
  sortPriceDesc: string;
  sortAreaDesc: string;
  sortUnitsDesc: string;
  sortPriceM2Asc: string;
  emptyStateTitle: string;
  emptyStateBody: string;
  cardAreaLabel: string;
  cardUnitsLabel: string;
  cardUnitsOpen: string;
  cardCommercialLabel: string;
  cardUnitPriceLabel: string;
  cardImpliedPriceLabel: string;
  cardAuditFlag: string;
  cardInspectBtn: string;
  cardSelectLeadBtn: string;
  tableProject: string;
  tableSector: string;
  tableArea: string;
  tableStatus: string;
  tableUnits: string;
  tableCommercial: string;
  tablePriceM2: string;
  tableTotalPrice: string;
  tableActions: string;
  chartsPriceVsUnitsTitle: string;
  chartsPriceVsUnitsSub: string;
  chartsPricePerM2Title: string;
  chartsPricePerM2Sub: string;
  chartsMaturityTitle: string;
  chartsCondinaCubaTitle: string;
  chartsCondinaCubaSub: string;
  chartsOpenCapacityNote: string;
  modalTabSpecs: string;
  modalTabVisuals: string;
  modalTabCalculator: string;
  modalClose: string;
  modalAuditCalloutTitle: string;
  modalSubLotsTitle: string;
  modalBreakdownTitle: string;
  modalNormativeTitle: string;
  modalApprovedAreasTitle: string;
  modalTopographyTitle: string;
  modalNoVisualsTitle: string;
  modalNoVisualsBody: string;
  modalZoomVisual: string;
  calcTitle: string;
  calcDisclaimer: string;
  calcInputUnits: string;
  calcInputSellableM2: string;
  calcResultPerUnit: string;
  calcResultPerSellableM2: string;
  calcResultImpliedRatio: string;
  calcUsePdfDefaults: string;
  leadSectionTitle: string;
  leadSectionSubtitle: string;
  leadModalTitle: string;
  leadModalSubtitle: string;
  leadFieldName: string;
  leadFieldCompany: string;
  leadFieldRole: string;
  leadFieldEmail: string;
  leadFieldPhone: string;
  leadFieldRequestType: string;
  leadFieldProjects: string;
  leadFieldMessage: string;
  leadSubmitBtn: string;
  leadSuccessTitle: string;
  leadSuccessBody: string;
  leadNewInquiryBtn: string;
  leadRecentCount: string;
  leadValidationError: string;
  footerSourceNote: string;
  sectors: Record<SectorCategory, string>;
  statuses: Record<RegulatoryStatusCategory, string>;
  requestTypes: {
    dossier: string;
    topography: string;
    visit: string;
    negotiation: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  es: {
    brandTitle: 'Portafolio VIS Pereira',
    navOverview: 'Resumen',
    navPortfolio: 'Portafolio',
    navComparison: 'Comparativa',
    navAnalytics: 'Gráficos',
    ctaRequestDossier: 'Solicitar Dossier',
    heroEyebrow: 'Pereira y Dosquebradas · Portafolio de Suelo VIS / VIP · Noviembre 2026',
    heroTitle: 'Análisis Técnico y de Inversión para Desarrolladores VIS',
    heroSubtitle:
      'Evaluación comparativa de 7 predios estratégicos en Condina, corredor Cuba–Morelia, Cuba–El Cardal y Frailes (Dosquebradas), con cifras literales del dossier oficial, auditoría normativa y calculadora de incidencia de lote.',
    heroPdfDownload: 'Ver PDF Original',
    trmLabel: 'TRM Ref.',
    trmNote: 'COP / USD',
    langToggleLabel: 'EN',
    kpiActiveLots: 'Proyectos en vista',
    kpiActiveLotsSub: 'de 7 lotes del portafolio',
    kpiTotalArea: 'Área total acumulada',
    kpiPriceRange: 'Rango de ticket',
    kpiUnitsAndCommercial: 'Viviendas identificadas',
    kpiCommercialSub: 'Área comercial reportada',
    kpiMaturity: 'Madurez normativa',
    kpiMaturityLicensed: 'Licencia vigente',
    kpiMaturityPartialPlan: 'En Plan Parcial',
    kpiMaturityRequiresPlan: 'Requiere P. Parcial',
    searchPlaceholder: 'Buscar por sector, lote, Plan Parcial, UAU o normativa...',
    filterSector: 'Sector',
    filterAllSectors: 'Todos los sectores',
    filterStatus: 'Estado urbanístico',
    filterAllStatuses: 'Todos los estados',
    filterMaxBudget: 'Inversión máx.',
    filterAllBudgets: 'Sin límite',
    resetFilters: 'Restablecer filtros',
    viewCards: 'Tarjetas Ejecutivas',
    viewTable: 'Tabla Comparativa',
    viewCharts: 'Gráficos Comparativos',
    sortBy: 'Ordenar',
    sortDefault: 'Orden del PDF (1–7)',
    sortPriceAsc: 'Menor precio total',
    sortPriceDesc: 'Mayor precio total',
    sortAreaDesc: 'Mayor área (m²)',
    sortUnitsDesc: 'Más viviendas',
    sortPriceM2Asc: 'Menor valor / m²',
    emptyStateTitle: 'Ningún lote coincide con los filtros actuales',
    emptyStateBody:
      'Ajusta el rango de inversión, el sector o el estado urbanístico para volver a visualizar los predios disponibles.',
    cardAreaLabel: 'Extensión',
    cardUnitsLabel: 'Viviendas',
    cardUnitsOpen: 'Capacidad abierta (Norma libre)',
    cardCommercialLabel: 'Comercio / Servicios',
    cardUnitPriceLabel: 'Valor / m² (PDF)',
    cardImpliedPriceLabel: 'Valor / m² calculado',
    cardAuditFlag: 'Dato del PDF / Verificar en curaduría o topografía',
    cardInspectBtn: 'Ver ficha técnica',
    cardSelectLeadBtn: 'Solicitar dossier',
    tableProject: 'Proyecto / Predio',
    tableSector: 'Municipio y Sector',
    tableArea: 'Área (m²)',
    tableStatus: 'Estado Normativo',
    tableUnits: 'Viviendas',
    tableCommercial: 'Comercio (m²)',
    tablePriceM2: 'Valor / m²',
    tableTotalPrice: 'Precio Total',
    tableActions: 'Acción',
    chartsPriceVsUnitsTitle: 'Inversión Total vs. Unidades de Vivienda',
    chartsPriceVsUnitsSub:
      'Relación entre ticket de entrada (COP MM / USD) y cabida residencial reportada por predio.',
    chartsPricePerM2Title: 'Comparativo de Valor por m² por Lote',
    chartsPricePerM2Sub:
      'Tarifa reportada en ficha o calculada (Precio Total / Área Reportada) en COP y USD.',
    chartsMaturityTitle: 'Distribución por Madurez Normativa',
    chartsCondinaCubaTitle: 'Desglose de Áreas: Proyecto 2 (Condina - Cuba)',
    chartsCondinaCubaSub:
      'Transición de Área Bruta (51.082 m²) a Área Útil (25.426 m²) reportada en pág. 10 del PDF.',
    chartsOpenCapacityNote:
      'Nota: Proyecto 3 (Bella Vista) no define tope de unidades en PDF por tener altura e índices libres.',
    modalTabSpecs: 'Ficha Técnica y Normativa',
    modalTabVisuals: 'Visuales y Planos del PDF',
    modalTabCalculator: 'Calculadora Constructor',
    modalClose: 'Cerrar ficha',
    modalAuditCalloutTitle: 'Dato del PDF / Verificar en curaduría o topografía',
    modalSubLotsTitle: 'Desglose de lotes que conforman el predio',
    modalBreakdownTitle: 'Cuadro de áreas urbanísticas (PDF)',
    modalNormativeTitle: 'Normativa, usos y observaciones del documento',
    modalApprovedAreasTitle: 'Áreas aprobadas / proyectadas por uso',
    modalTopographyTitle: 'Topografía y servicios',
    modalNoVisualsTitle: 'Sin fotografías ni planos adjuntos en el PDF original',
    modalNoVisualsBody:
      'El documento fuente únicamente presenta ficha de texto para este predio. Solicite el dossier técnico completo con levantamiento topográfico y planimetría.',
    modalZoomVisual: 'Ampliar plano / foto',
    calcTitle: 'Calculadora Rápida de Incidencia de Lote',
    calcDisclaimer:
      'Herramienta de referencia exclusiva sobre el valor de compra del terreno reportado en el PDF. No estima costos directos de obra, urbanismo, licencias ni márgenes financieros.',
    calcInputUnits: 'Estimación propia de viviendas (udds)',
    calcInputSellableM2: 'Área vendible o construida estimada (m²)',
    calcResultPerUnit: 'Incidencia Precio Lote / Unidad',
    calcResultPerSellableM2: 'Incidencia Precio Lote / m² estimado',
    calcResultImpliedRatio: 'Relación Área Estimada / Área Lote',
    calcUsePdfDefaults: 'Restaurar datos del PDF',
    leadSectionTitle: 'Mesa Técnica B2B para Constructores e Inversionistas',
    leadSectionSubtitle:
      'Solicite planos topográficos en CAD/PDF, certificados de tradición, resoluciones de Plan Parcial, disponibilidad de servicios o agende visita técnica a los predios.',
    leadModalTitle: 'Solicitar Dossier Técnico o Visita al Predio',
    leadModalSubtitle:
      'Seleccione uno o varios lotes del portafolio y especifique el requerimiento técnico de su equipo de estructuración.',
    leadFieldName: 'Nombre completo',
    leadFieldCompany: 'Constructora / Fondo / Promotora',
    leadFieldRole: 'Cargo (Ej. Director de Estructuración, Gerente)',
    leadFieldEmail: 'Correo corporativo',
    leadFieldPhone: 'Teléfono / WhatsApp',
    leadFieldRequestType: 'Tipo de solicitud',
    leadFieldProjects: 'Proyectos de interés',
    leadFieldMessage: 'Notas técnicas o requerimientos específicos',
    leadSubmitBtn: 'Enviar solicitud técnica',
    leadSuccessTitle: 'Solicitud registrada para el equipo técnico',
    leadSuccessBody:
      'Su requerimiento se preparó para WhatsApp y quedó registrado en esta sesión. Si la ventana no abrió, use el botón a continuación.',
    leadNewInquiryBtn: 'Registrar otra solicitud',
    leadRecentCount: 'Solicitudes en sesión',
    leadValidationError: 'Complete nombre, empresa, correo válido y al menos un proyecto.',
    footerSourceNote:
      'Fuente de datos: PROYECTOS VIS PEREIRA NOV 2026.pdf (págs. 1–23). Valores expresados en COP y conversión referencial a USD según TRM editable.',
    sectors: {
      condina: 'Sector Condina (Pereira)',
      'cuba-morelia': 'Cuba – Nuevo Sol / Morelia',
      'cuba-cardal': 'Vía Cuba – El Cardal',
      'frailes-dosquebradas': 'Frailes (Dosquebradas)',
    },
    statuses: {
      'licencia-vigente': 'Licencia vigente / Norma libre',
      'plan-parcial': 'En Plan Parcial',
      'requiere-plan-parcial': 'Requiere Plan Parcial',
    },
    requestTypes: {
      dossier: 'Dossier técnico y cabida completa',
      topography: 'Planos topográficos y CAD / UAU',
      visit: 'Visita de reconocimiento al lote',
      negotiation: 'Mesa de negociación / oferta',
    },
  },
  en: {
    brandTitle: 'Pereira VIS Portfolio',
    navOverview: 'Overview',
    navPortfolio: 'Portfolio',
    navComparison: 'Comparison',
    navAnalytics: 'Analytics',
    ctaRequestDossier: 'Request Dossier',
    heroEyebrow: 'Pereira & Dosquebradas · VIS / VIP Land Portfolio · November 2026',
    heroTitle: 'Technical & Investment Analysis for VIS Developers',
    heroSubtitle:
      'Comparative evaluation of 7 strategic land parcels across Condina, Cuba–Morelia, Cuba–El Cardal, and Frailes (Dosquebradas), featuring literal PDF data, zoning audit notes, and a land-basis calculator.',
    heroPdfDownload: 'View Source PDF',
    trmLabel: 'FX Ref.',
    trmNote: 'COP / USD',
    langToggleLabel: 'ES',
    kpiActiveLots: 'Active projects',
    kpiActiveLotsSub: 'of 7 portfolio sites',
    kpiTotalArea: 'Combined land area',
    kpiPriceRange: 'Ticket range',
    kpiUnitsAndCommercial: 'Identified housing units',
    kpiCommercialSub: 'Reported commercial area',
    kpiMaturity: 'Zoning maturity',
    kpiMaturityLicensed: 'Active license',
    kpiMaturityPartialPlan: 'In Partial Plan',
    kpiMaturityRequiresPlan: 'Needs Partial Plan',
    searchPlaceholder: 'Search by sector, lot, Partial Plan, UAU, or zoning...',
    filterSector: 'Sector',
    filterAllSectors: 'All sectors',
    filterStatus: 'Zoning status',
    filterAllStatuses: 'All statuses',
    filterMaxBudget: 'Max investment',
    filterAllBudgets: 'No limit',
    resetFilters: 'Reset filters',
    viewCards: 'Executive Cards',
    viewTable: 'Comparison Table',
    viewCharts: 'Comparative Charts',
    sortBy: 'Sort',
    sortDefault: 'PDF Order (1–7)',
    sortPriceAsc: 'Lowest total price',
    sortPriceDesc: 'Highest total price',
    sortAreaDesc: 'Largest area (m²)',
    sortUnitsDesc: 'Most housing units',
    sortPriceM2Asc: 'Lowest price / m²',
    emptyStateTitle: 'No sites match the active filters',
    emptyStateBody:
      'Adjust the investment range, sector, or zoning status filter to view available land parcels.',
    cardAreaLabel: 'Land Area',
    cardUnitsLabel: 'Housing Units',
    cardUnitsOpen: 'Open capacity (Free zoning)',
    cardCommercialLabel: 'Commercial / Retail',
    cardUnitPriceLabel: 'Price / m² (PDF)',
    cardImpliedPriceLabel: 'Implied Price / m²',
    cardAuditFlag: 'PDF Data / Verify in curaduría or survey',
    cardInspectBtn: 'Technical sheet',
    cardSelectLeadBtn: 'Request dossier',
    tableProject: 'Project / Site',
    tableSector: 'City & Sector',
    tableArea: 'Area (m²)',
    tableStatus: 'Zoning Status',
    tableUnits: 'Units',
    tableCommercial: 'Commercial (m²)',
    tablePriceM2: 'Price / m²',
    tableTotalPrice: 'Total Price',
    tableActions: 'Action',
    chartsPriceVsUnitsTitle: 'Total Land Price vs. Housing Units',
    chartsPriceVsUnitsSub:
      'Relationship between entry ticket (COP M / USD) and reported residential capacity per parcel.',
    chartsPricePerM2Title: 'Land Price per m² Comparison',
    chartsPricePerM2Sub:
      'Reported or implied rate (Total Price / Reported Area) shown in COP and USD.',
    chartsMaturityTitle: 'Zoning Maturity Breakdown',
    chartsCondinaCubaTitle: 'Area Breakdown: Project 2 (Condina - Cuba)',
    chartsCondinaCubaSub:
      'Gross Area (51,082 m²) to Net Usable Area (25,426 m²) breakdown reported on PDF p. 10.',
    chartsOpenCapacityNote:
      'Note: Project 3 (Bella Vista) specifies no unit cap in the PDF due to free height & FAR indices.',
    modalTabSpecs: 'Technical & Zoning Sheet',
    modalTabVisuals: 'PDF Visuals & Plans',
    modalTabCalculator: 'Developer Calculator',
    modalClose: 'Close sheet',
    modalAuditCalloutTitle: 'PDF Data / Verify in curaduría or survey',
    modalSubLotsTitle: 'Component lots breakdown',
    modalBreakdownTitle: 'Urban area breakdown table (PDF)',
    modalNormativeTitle: 'Zoning, permitted uses & PDF notes',
    modalApprovedAreasTitle: 'Approved / projected areas by use',
    modalTopographyTitle: 'Topography & utilities',
    modalNoVisualsTitle: 'No photos or CAD plans attached in source PDF',
    modalNoVisualsBody:
      'The source presentation only provides text specifications for this parcel. Request the full technical dossier including topographic survey.',
    modalZoomVisual: 'Enlarge plan / photo',
    calcTitle: 'Quick Land-Basis Reference Calculator',
    calcDisclaimer:
      'Reference tool based strictly on the land acquisition price reported in the PDF. Does not fabricate construction costs, soft costs, or financial margins.',
    calcInputUnits: 'Your estimated housing units',
    calcInputSellableM2: 'Estimated sellable or built area (m²)',
    calcResultPerUnit: 'Land Cost / Housing Unit',
    calcResultPerSellableM2: 'Land Cost / Estimated m²',
    calcResultImpliedRatio: 'Estimated Area / Land Area Ratio',
    calcUsePdfDefaults: 'Restore PDF baseline',
    leadSectionTitle: 'B2B Advisory Desk for Developers & Investors',
    leadSectionSubtitle:
      'Request CAD/topographic surveys, title records, Partial Plan decrees, utility availability letters, or schedule an on-site engineering visit.',
    leadModalTitle: 'Request Technical Dossier or Site Visit',
    leadModalSubtitle:
      'Select one or more portfolio parcels and specify the technical documentation your underwriting team requires.',
    leadFieldName: 'Full name',
    leadFieldCompany: 'Development Firm / Fund',
    leadFieldRole: 'Role (e.g. Head of Acquisitions, Director)',
    leadFieldEmail: 'Corporate email',
    leadFieldPhone: 'Phone / WhatsApp',
    leadFieldRequestType: 'Request type',
    leadFieldProjects: 'Selected projects',
    leadFieldMessage: 'Technical notes or specific requirements',
    leadSubmitBtn: 'Submit technical request',
    leadSuccessTitle: 'Request logged for the technical desk',
    leadSuccessBody:
      'Your request was prepared for WhatsApp and logged for this session. If the window did not open, use the button below.',
    leadNewInquiryBtn: 'Submit another inquiry',
    leadRecentCount: 'Session inquiries',
    leadValidationError: 'Please enter name, company, valid email, and select at least one project.',
    footerSourceNote:
      'Data source: PROYECTOS VIS PEREIRA NOV 2026.pdf (pp. 1–23). Values shown in COP with reference USD conversion at the configurable FX rate.',
    sectors: {
      condina: 'Condina Sector (Pereira)',
      'cuba-morelia': 'Cuba – Nuevo Sol / Morelia',
      'cuba-cardal': 'Cuba – El Cardal Road',
      'frailes-dosquebradas': 'Frailes (Dosquebradas)',
    },
    statuses: {
      'licencia-vigente': 'Active license / Free zoning',
      'plan-parcial': 'In Partial Plan',
      'requiere-plan-parcial': 'Requires Partial Plan',
    },
    requestTypes: {
      dossier: 'Full technical dossier & massing info',
      topography: 'Topographic surveys & CAD / UAU files',
      visit: 'On-site technical inspection visit',
      negotiation: 'Acquisition / joint-venture desk',
    },
  },
};
