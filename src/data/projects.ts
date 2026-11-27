import { LandProject } from '../types/project';

export const PDF_SOURCE_URL =
  '/assets/aistudio/PROYECTOS_VIS_PEREIRA___NOV__2026_aac703a0.pdf';

export const DEFAULT_TRM_COP_USD = 4200;

export const PROJECTS_DATA: LandProject[] = [
  {
    id: 'condina-pereira',
    orderNumber: 1,
    name: {
      es: '1. Proyecto Condina - Pereira',
      en: '1. Condina Project - Pereira',
    },
    shortName: 'Condina - Pereira',
    municipality: 'Pereira',
    sectorCategory: 'condina',
    locationLabel: {
      es: 'Sector Condina, Pereira',
      en: 'Condina Sector, Pereira',
    },
    regulatoryCategory: 'plan-parcial',
    regulatoryStatusLabel: {
      es: 'En Plan Parcial (UAU 1–4)',
      en: 'Partial Plan Adopted (UAU 1–4)',
    },
    soilClassification: {
      es: 'Mixto: Urbano (Lote 1) + Rural (Lote 2)',
      en: 'Mixed: Urban (Lot 1) + Rural (Lot 2)',
    },
    reportedTotalAreaM2: 69972,
    subLots: [
      {
        label: { es: 'Lote 1', en: 'Lot 1' },
        areaM2: 22836,
        soilType: { es: 'Urbano', en: 'Urban' },
      },
      {
        label: { es: 'Lote 2', en: 'Lot 2' },
        areaM2: 47140,
        soilType: { es: 'Rural', en: 'Rural' },
      },
    ],
    housingUnits: 280,
    unitsStatus: {
      es: '280 viviendas aprobadas (VIP, VIS y otras)',
      en: '280 approved housing units (VIP, VIS & other)',
    },
    approvedAreas: {
      vipM2: 2250,
      visM2: 9000,
      otherResidentialM2: 7200,
      commercialM2: 3500,
    },
    commercialAreaM2: 3500,
    totalPriceMM: 11196,
    pricePerM2COP: 160000,
    computedPricePerM2COP: Math.round((11196 * 1_000_000) / 69972),
    priceNotes: {
      es: 'Precio unitario reportado: $160.000 / m² · Total: $11.196 millones.',
      en: 'Reported unit price: $160,000 COP / m² · Total: $11,196M COP.',
    },
    normativeDetails: [
      {
        es: 'Pertenecen a Plan Parcial con plano topográfico y delimitación UAU 1, UAU 2, UAU 3 y UAU 4.',
        en: 'Belongs to a Partial Plan with topographic survey and UAU 1, UAU 2, UAU 3, and UAU 4 units.',
      },
      {
        es: 'Áreas aprobadas: VIP 2.250 m², VIS 9.000 m², Otras 7.200 m², Usos comerciales 3.500 m².',
        en: 'Approved areas: VIP 2,250 m², VIS 9,000 m², Other 7,200 m², Commercial uses 3,500 m².',
      },
      {
        es: 'Total de viviendas aprobadas: 280 unidades.',
        en: 'Total approved housing units: 280 units.',
      },
    ],
    topographyNotes: {
      es: 'Incluye levantamiento topográfico con curvas de nivel y cuadro de coordenadas para UAU 1–4.',
      en: 'Includes topographic survey with contour lines and coordinate tables for UAU 1–4.',
    },
    auditDiscrepancyNote: {
      es: 'Nota de auditoría: El PDF reporta un total de 69.972 m², pero la suma aritmética de Lote 1 (22.836 m²) + Lote 2 (47.140 m²) es 69.976 m². A $160.000/m², el valor de $11.196 millones equivale a 69.975 m². Verificar linderos y cabida en curaduría o topografía.',
      en: 'Audit note: The PDF reports 69,972 m² total, whereas Lot 1 (22,836 m²) + Lot 2 (47,140 m²) equals 69,976 m². At $160,000 COP/m², $11,196M corresponds to 69,975 m². Verify boundaries and area in survey/curaduría.',
    },
    visuals: [
      {
        id: 'p1-photo',
        src: '/assets/pdf-visuals/p1_condina_pereira_foto.jpg',
        pdfPage: 2,
        kind: 'photo',
        title: {
          es: 'Vista del predio y vía de acceso',
          en: 'Site view and access road',
        },
        caption: {
          es: 'Fotografía de campo (PDF pág. 2) — Lote en sector Condina con vía vehicular y pradera.',
          en: 'Field photograph (PDF p. 2) — Condina sector land with access road and pasture.',
        },
      },
      {
        id: 'p1-plan',
        src: '/assets/pdf-visuals/p1_condina_pereira_plano_uau.jpg',
        pdfPage: 3,
        kind: 'topography',
        title: {
          es: 'Plano Topográfico y Unidades de Actuación (UAU 1–4)',
          en: 'Topographic Plan & Action Units (UAU 1–4)',
        },
        caption: {
          es: 'Plano del PDF (pág. 3) con delimitación UAU 1, UAU 2, UAU 3 y UAU 4 y cuadros de coordenadas.',
          en: 'PDF plan (p. 3) showing UAU 1, UAU 2, UAU 3, and UAU 4 boundaries and coordinate tables.',
        },
      },
    ],
    pdfPagesRef: 'Págs. 2–6',
  },
  {
    id: 'condina-cuba',
    orderNumber: 2,
    name: {
      es: '2. Proyecto Condina - Cuba',
      en: '2. Condina - Cuba Project',
    },
    shortName: 'Condina - Cuba',
    municipality: 'Pereira',
    sectorCategory: 'cuba-morelia',
    locationLabel: {
      es: 'Sector Nuevo Sol - Cuba / Condina - Cuba, Pereira',
      en: 'Nuevo Sol - Cuba / Condina - Cuba Sector, Pereira',
    },
    regulatoryCategory: 'plan-parcial',
    regulatoryStatusLabel: {
      es: 'En Plan Parcial',
      en: 'In Partial Plan',
    },
    soilClassification: {
      es: 'Plan Parcial (2 lotes reportados en resumen)',
      en: 'Partial Plan (2 lots reported in summary)',
    },
    // Note: Lote 1 (51.372 m2) + Lote 2 (13.000 m2) = 64.372 m2 combined in summary slide 11
    reportedTotalAreaM2: 64372,
    subLots: [
      {
        label: { es: 'Lote 1 (En Plan Parcial)', en: 'Lot 1 (In Partial Plan)' },
        areaM2: 51372,
        priceMM: 15372,
        notes: {
          es: 'Precio reportado: $15.372 millones',
          en: 'Reported price: $15,372M COP',
        },
      },
      {
        label: { es: 'Lote 2', en: 'Lot 2' },
        areaM2: 13000,
        priceMM: 4000,
        notes: {
          es: 'Precio reportado: $4.000 millones',
          en: 'Reported price: $4,000M COP',
        },
      },
    ],
    areaBreakdown: [
      { label: { es: 'Área Bruta', en: 'Gross Area' }, areaM2: 51082 },
      { label: { es: 'Área de protección', en: 'Protection Area' }, areaM2: 8963 },
      { label: { es: 'Sistema vial', en: 'Road System' }, areaM2: 4444 },
      { label: { es: 'Área Neta Urbanizable', en: 'Net Developable Area' }, areaM2: 37674 },
      { label: { es: 'Cesión Urbanística', en: 'Urban Cession' }, areaM2: 7726 },
      { label: { es: 'Vías locales', en: 'Local Roads' }, areaM2: 4520 },
      { label: { es: 'Área Útil', en: 'Net Usable Area' }, areaM2: 25426 },
    ],
    housingUnits: 350,
    unitsStatus: {
      es: '350 viviendas proyectadas (Uso residencial 35.000 m²)',
      en: '350 housing units (35,000 m² residential use)',
    },
    approvedAreas: {
      totalResidentialM2: 35000,
      commercialM2: 6000,
    },
    commercialAreaM2: 6000,
    totalPriceMM: 19372, // 15.372 + 4.000 = 19.372 MM
    pricePerM2COP: 300000,
    computedPricePerM2COP: Math.round((19372 * 1_000_000) / 64372),
    priceNotes: {
      es: 'Lote 1: $15.372 MM + Lote 2: $4.000 MM = $19.372 MM · Unitario de referencia: $300.000 / m².',
      en: 'Lot 1: $15,372M + Lot 2: $4,000M = $19,372M COP · Reference unit price: $300,000 COP / m².',
    },
    normativeDetails: [
      {
        es: 'Ubicación reportada: Sector Nuevo Sol - Cuba (pág. 7) y Sector Condina - Cuba (pág. 11).',
        en: 'Reported location: Nuevo Sol - Cuba Sector (p. 7) and Condina - Cuba Sector (p. 11).',
      },
      {
        es: 'Uso Residencial: 35.000 m² · Total de viviendas: 350 · Comercio y servicios: 6.000 m².',
        en: 'Residential Use: 35,000 m² · Total housing: 350 units · Commerce & services: 6,000 m².',
      },
      {
        es: 'Desglose urbanístico reportado: Área Bruta 51.082 m² → Área Neta Urbanizable 37.674 m² → Área Útil 25.426 m².',
        en: 'Urban breakdown: Gross Area 51,082 m² → Net Developable 37,674 m² → Usable Area 25,426 m².',
      },
    ],
    topographyNotes: {
      es: 'Terreno explanado / intervenido en fotografía de campo (pág. 9).',
      en: 'Graded terrain visible in field photograph (p. 9).',
    },
    auditDiscrepancyNote: {
      es: 'Nota de auditoría: La ficha combina datos de Lote 1 (51.372 m² en pág. 7/11) y Lote 2 (13.000 m² en pág. 11) con un desglose de áreas sobre 51.082 m² brutos (pág. 10). En la pág. 8 aparece "350 M²" junto a "Total de viviendas: 350" (error tipográfico del PDF por unidades). Validar planos y escrituras por lote.',
      en: 'Audit note: The sheet combines Lot 1 (51,372 m²) and Lot 2 (13,000 m²) with an urban area breakdown based on 51,082 m² gross (p. 10). Page 8 prints "350 M²" next to housing count (PDF typo for units). Validate deeds and CAD plans per lot.',
    },
    visuals: [
      {
        id: 'p2-photo',
        src: '/assets/pdf-visuals/p2_condina_cuba_foto.jpg',
        pdfPage: 9,
        kind: 'photo',
        title: {
          es: 'Vista de terreno explanado — Condina Cuba',
          en: 'Graded terrain view — Condina Cuba',
        },
        caption: {
          es: 'Fotografía de campo (PDF pág. 9) mostrando explanación y vías de entorno.',
          en: 'Field photograph (PDF p. 9) showing graded lot and surrounding corridor.',
        },
      },
    ],
    pdfPagesRef: 'Págs. 7–11',
  },
  {
    id: 'bella-vista-dosquebradas',
    orderNumber: 3,
    name: {
      es: '3. Proyecto Bella Vista (Dosquebradas)',
      en: '3. Bella Vista Project (Dosquebradas)',
    },
    shortName: 'Bella Vista',
    municipality: 'Dosquebradas',
    sectorCategory: 'frailes-dosquebradas',
    locationLabel: {
      es: 'Sector / Vereda Frailes, contiguo a Central Park, Dosquebradas',
      en: 'Frailes Sector, adjacent to Central Park, Dosquebradas',
    },
    regulatoryCategory: 'licencia-vigente',
    regulatoryStatusLabel: {
      es: 'Licencia de urbanismo vigente · Norma libre',
      en: 'Active Urbanism License · Free Indices',
    },
    soilClassification: {
      es: 'Urbano (4 lotes urbanos)',
      en: 'Urban (4 urban lots)',
    },
    reportedTotalAreaM2: 179647,
    subLots: [
      {
        label: { es: 'Gran predio (4 lotes urbanos)', en: 'Macro-site (4 urban lots)' },
        areaM2: 179647,
        soilType: { es: 'Urbano', en: 'Urban' },
      },
    ],
    housingUnits: null,
    unitsStatus: {
      es: 'Capacidad abierta (Altura e índices libres según POT y licencia vigente)',
      en: 'Open capacity (Free height & FAR/coverage per POT & active license)',
    },
    approvedAreas: {},
    commercialAreaM2: 0,
    totalPriceMM: 44700,
    pricePerM2COP: 250000,
    computedPricePerM2COP: Math.round((44700 * 1_000_000) / 179647),
    priceNotes: {
      es: 'Precio unitario: $250.000 / m² · Precio total: $44.700 millones.',
      en: 'Unit price: $250,000 COP / m² · Total price: $44,700M COP.',
    },
    normativeDetails: [
      {
        es: 'Consta de 4 lotes urbanos que conforman un gran predio de 179.647 m².',
        en: 'Comprises 4 urban lots forming a 179,647 m² macro-parcel.',
      },
      {
        es: 'Dispone de licencia de urbanismo vigente, áreas de cesión ya aprobadas, vías y disponibilidad de servicios públicos.',
        en: 'Holds an active urbanism license, pre-approved cession areas, roads, and public utilities availability.',
      },
      {
        es: 'Norma del predio según POT vigente para desarrollo urbanístico VIS: Altura LIBRE, Índice de Ocupación LIBRE, Índice de Construcción LIBRE.',
        en: 'Zoning per current POT for VIS development: Height FREE, Coverage Index FREE, Construction Index FREE.',
      },
    ],
    topographyNotes: {
      es: 'Levantamiento topográfico (Finca El Carmelo / Bellavista / La Yolanda, Escala 1:2.500, Coordenadas Planas Cartesianas Origen AZA-129). Cuadro de plano registra 27,5262 Has (43,0097 Cuadras); verificar correspondencia con los 179.647 m² ofertados.',
      en: 'Topographic survey (Finca El Carmelo / Bellavista / La Yolanda, Scale 1:2,500). Plan box lists 27.5262 Ha; verify correspondence with the 179,647 m² offered area.',
    },
    utilitiesNotes: {
      es: 'Disponibilidad de servicios públicos y áreas de cesión aprobadas.',
      en: 'Public utilities available and cession areas approved.',
    },
    auditDiscrepancyNote: {
      es: 'Nota de auditoría: El plano topográfico (pág. 14, feb 2013) muestra polígonos de 100.007,38 m² + 36.064,02 m² y tabla de 27,5262 Has totales, mientras la oferta comercial consolida 4 lotes urbanos por 179.647 m². A $250.000/m², 179.647 m² serían $44.911,75 MM vs. $44.700 MM reportados. Confirmar cabida exacta y vigencia de licencia en curaduría.',
      en: 'Audit note: The 2013 survey (p. 14) shows 27.5262 Ha total while commercial summary states 4 urban lots totaling 179,647 m². Also $44,700M / 179,647 m² = $248,821/m² vs $250,000/m² listed. Confirm exact lot areas and license validity.',
    },
    visuals: [
      {
        id: 'p3-sat',
        src: '/assets/pdf-visuals/p3_bellavista_satelite.jpg',
        pdfPage: 12,
        kind: 'satellite',
        title: {
          es: 'Vista satelital Google Earth — Sector Frailes',
          en: 'Google Earth Satellite View — Frailes Sector',
        },
        caption: {
          es: 'Delimitación aproximada en sector Frailes, Dosquebradas (PDF pág. 12).',
          en: 'Approximate boundary overlay in Frailes sector, Dosquebradas (PDF p. 12).',
        },
      },
      {
        id: 'p3-pano',
        src: '/assets/pdf-visuals/p3_bellavista_panoramica.jpg',
        pdfPage: 13,
        kind: 'photo',
        title: {
          es: 'Panorámica del predio hacia Dosquebradas',
          en: 'Panoramic site view toward Dosquebradas',
        },
        caption: {
          es: 'Vista aérea/panorámica desde el terreno (PDF pág. 13).',
          en: 'Panoramic view from the site overlooking urban Dosquebradas (PDF p. 13).',
        },
      },
      {
        id: 'p3-topo',
        src: '/assets/pdf-visuals/p3_bellavista_topografico.jpg',
        pdfPage: 14,
        kind: 'topography',
        title: {
          es: 'Levantamiento Topográfico Bellavista / Finca El Carmelo',
          en: 'Topographic Survey Bellavista / El Carmelo',
        },
        caption: {
          es: 'Plano topográfico oficial del PDF (pág. 14) — Vereda Frailes, Origen AZA-129.',
          en: 'Official PDF topographic survey (p. 14) — Vereda Frailes, Dosquebradas.',
        },
      },
    ],
    pdfPagesRef: 'Págs. 12–17',
  },
  {
    id: 'condina-nuevo-sol',
    orderNumber: 4,
    name: {
      es: '4. Lote Condina Nuevo Sol',
      en: '4. Condina Nuevo Sol Lot',
    },
    shortName: 'Condina Nuevo Sol',
    municipality: 'Pereira',
    sectorCategory: 'cuba-morelia',
    locationLabel: {
      es: 'Vía Cuba - Morelia, Pereira',
      en: 'Cuba - Morelia Road, Pereira',
    },
    regulatoryCategory: 'plan-parcial',
    regulatoryStatusLabel: {
      es: 'En Plan Parcial Gonzalo Vallejo (Expansión)',
      en: 'Gonzalo Vallejo Partial Plan (Expansion)',
    },
    soilClassification: {
      es: 'Zona de expansión urbana · Plan Parcial Gonzalo Vallejo',
      en: 'Urban expansion zone · Gonzalo Vallejo Partial Plan',
    },
    reportedTotalAreaM2: 9848,
    housingUnits: 65,
    unitsStatus: {
      es: '65 unidades de vivienda aprobadas',
      en: '65 approved housing units',
    },
    approvedAreas: {},
    commercialAreaM2: 0,
    totalPriceMM: 2800,
    pricePerM2COP: null,
    computedPricePerM2COP: Math.round((2800 * 1_000_000) / 9848),
    priceNotes: {
      es: 'Precio total: $2.800 millones + pago de plusvalía (equivale a ~$284.322 / m² base).',
      en: 'Total price: $2,800M COP + capital gains tax (plusvalía) (~$284,322 COP / m² base).',
    },
    normativeDetails: [
      {
        es: 'Lote en zona de expansión urbana dentro del Plan Parcial GONZALO VALLEJO.',
        en: 'Lot located in urban expansion zone under GONZALO VALLEJO Partial Plan.',
      },
      {
        es: 'Uso residencial con 65 unidades de vivienda aprobadas.',
        en: 'Residential use with 65 approved housing units.',
      },
      {
        es: 'Condición financiera clave: el comprador/desarrollador debe considerar el pago de plusvalía adicional al valor de $2.800 millones.',
        en: 'Key financial note: buyer must account for plusvalía tax on top of the $2,800M COP land price.',
      },
    ],
    visuals: [
      {
        id: 'p4-photo1',
        src: '/assets/pdf-visuals/p4_nuevo_sol_foto1.jpg',
        pdfPage: 18,
        kind: 'photo',
        title: {
          es: 'Frente y arbolado del lote',
          en: 'Lot frontage and tree cover',
        },
        caption: {
          es: 'Fotografía de campo (PDF pág. 18) — Lote en Vía Cuba - Morelia.',
          en: 'Field photograph (PDF p. 18) — Lot on Cuba - Morelia corridor.',
        },
      },
      {
        id: 'p4-photo2',
        src: '/assets/pdf-visuals/p4_nuevo_sol_foto2.jpg',
        pdfPage: 19,
        kind: 'photo',
        title: {
          es: 'Explanada plana en césped',
          en: 'Flat grass field view',
        },
        caption: {
          es: 'Fotografía interior del predio (PDF pág. 19).',
          en: 'Interior site photograph (PDF p. 19).',
        },
      },
    ],
    pdfPagesRef: 'Págs. 18–19',
  },
  {
    id: 'finca-premium',
    orderNumber: 5,
    name: {
      es: '5. Finca Premium Con Destinación Para Parcelación',
      en: '5. Finca Premium With Parcelation Destination',
    },
    shortName: 'Finca Premium',
    municipality: 'Pereira',
    sectorCategory: 'condina',
    locationLabel: {
      es: 'El Tigre Cerritos',
      en: 'El Tigre Cerritos',
    },
    regulatoryCategory: 'plan-parcial',
    regulatoryStatusLabel: {
      es: 'Lote urbano · Proyecto para parcelar',
      en: 'Urban lot · Parcelation project',
    },
    soilClassification: {
      es: 'Suelo urbano para parcelación · Tierra con pequeños cerritos, plana y ondulada',
      en: 'Urban land for parcelation · Land with small hills, flat and undulating areas',
    },
    reportedTotalAreaM2: 628000,
    subLots: [
      {
        label: { es: 'Lote 1', en: 'Lot 1' },
        areaM2: 157000,
        soilType: { es: 'Urbano', en: 'Urban' },
      },
      {
        label: { es: 'Lote 2', en: 'Lot 2' },
        areaM2: 157000,
        soilType: { es: 'Urbano', en: 'Urban' },
      },
      {
        label: { es: 'Lote 3', en: 'Lot 3' },
        areaM2: 157000,
        soilType: { es: 'Urbano', en: 'Urban' },
      },
      {
        label: { es: 'Lote 4', en: 'Lot 4' },
        areaM2: 157000,
        soilType: { es: 'Urbano', en: 'Urban' },
      },
    ],
    housingUnits: 4,
    unitsStatus: {
      es: '4 viviendas',
      en: '4 housing units',
    },
    approvedAreas: {},
    commercialAreaM2: 0,
    totalPriceMM: 47100,
    pricePerM2COP: 75000,
    computedPricePerM2COP: Math.round((47100 * 1_000_000) / 628000),
    priceNotes: {
      es: 'Precio: $75.000 x m² · Precio Total Venta: $47.100 millones · Se puede vender 35 Hectáreas.',
      en: 'Price: $75,000 per m² · Total Sale Price: $47.100 million · 35 Hectares can be sold.',
    },
    normativeDetails: [
      {
        es: 'Finca con nombre comercial, clasificada como lote urbano para fines de parcelación.',
        en: 'Commercially named finca, classified as urban land for parcelation purposes.',
      },
      {
        es: 'La propiedad está dividida en 4 escrituras.',
        en: 'The property is divided into 4 deeds.',
      },
      {
        es: 'Proyecto para parcelar con destino a parcelación.',
        en: 'Parcelation project with parcelation destination.',
      },
    ],
    topographyNotes: {
      es: 'El Terreno está conformado por pequeños cerritos, tierra plana, ondulada y con bajas pendientes.',
      en: 'The terrain is composed of small hills, flat land, undulating and with gentle slopes.',
    },
    utilitiesNotes: undefined,
    auditDiscrepancyNote: undefined,
    visuals: [],
    pdfPagesRef: '',
  },
  {
    id: 'el-cardal-1',
    orderNumber: 6,
    name: {
      es: '6. Lote El Cardal 1',
      en: '6. El Cardal 1 Lot',
    },
    shortName: 'El Cardal 1',
    municipality: 'Pereira',
    sectorCategory: 'cuba-cardal',
    locationLabel: {
      es: 'Sector El Cardal / Corredor Cuba - Cardal, Pereira',
      en: 'El Cardal Sector / Cuba - Cardal Corridor, Pereira',
    },
    regulatoryCategory: 'plan-parcial',
    regulatoryStatusLabel: {
      es: 'En Plan Parcial (UAU 3 · VIS/VIP)',
      en: 'In Partial Plan (UAU 3 · VIS/VIP)',
    },
    soilClassification: {
      es: 'Urbano (2.840 m²) + Expansión Urbana (12.205 m²)',
      en: 'Urban (2,840 m²) + Urban Expansion (12,205 m²)',
    },
    reportedTotalAreaM2: 14281,
    subLots: [
      {
        label: { es: 'Franja Urbano (según ficha)', en: 'Urban Portion (per sheet)' },
        areaM2: 2840,
        soilType: { es: 'Urbano', en: 'Urban' },
      },
      {
        label: { es: 'Zona de expansión Urbano (según ficha)', en: 'Urban Expansion Zone (per sheet)' },
        areaM2: 12205,
        soilType: { es: 'Expansión Urbano', en: 'Urban Expansion' },
      },
    ],
    housingUnits: 290,
    unitsStatus: {
      es: 'Planteamiento de 290 unidades de vivienda (VIS / VIP)',
      en: 'Proposed 290 housing units (VIS / VIP)',
    },
    approvedAreas: {},
    commercialAreaM2: 0,
    totalPriceMM: 15000,
    pricePerM2COP: null,
    computedPricePerM2COP: Math.round((15000 * 1_000_000) / 14281),
    priceNotes: {
      es: 'Precio total: $15.000 millones (~$1.050.347 / m² sobre 14.281 m²).',
      en: 'Total price: $15,000M COP (~$1,050,347 COP / m² over 14,281 m²).',
    },
    normativeDetails: [
      {
        es: 'En Plan Parcial · Usos permitidos: UAU 3, Unifamiliar, Multifamiliar (VIS, VIP).',
        en: 'In Partial Plan · Permitted uses: UAU 3, Single-family, Multifamily (VIS, VIP).',
      },
      {
        es: 'Se planteó proyecto de 290 unidades de vivienda.',
        en: 'Proposed project layout of 290 housing units.',
      },
      {
        es: 'Frente directo sobre vía vehicular asfaltada (visible en fotografía de pág. 20).',
        en: 'Direct frontage on paved road (visible in field photo p. 20).',
      },
    ],
    auditDiscrepancyNote: {
      es: 'Nota de auditoría: El PDF reporta Área Total de 14.281 m², pero en el desglose de uso de suelo indica Urbano: 2.840 m² y Expansión Urbano: 12.205 m² (cuya suma es 15.045 m², diferencia de 764 m²). Verificar linderos, escrituras y sumatoria en curaduría/topografía.',
      en: 'Audit note: PDF states Total Area 14,281 m², while zoning breakdown lists Urban: 2,840 m² + Expansion: 12,205 m² (= 15,045 m², a 764 m² gap). Verify deed boundaries and survey.',
    },
    visuals: [
      {
        id: 'p5-photo1',
        src: '/assets/pdf-visuals/p5_cardal1_foto1.jpg',
        pdfPage: 20,
        kind: 'photo',
        title: {
          es: 'Frente vial y topografía del predio',
          en: 'Road frontage and site slope',
        },
        caption: {
          es: 'Fotografía de campo (PDF pág. 20) sobre vía vehicular.',
          en: 'Field photograph (PDF p. 20) along paved roadway.',
        },
      },
      {
        id: 'p5-photo2',
        src: '/assets/pdf-visuals/p5_cardal1_foto2.jpg',
        pdfPage: 21,
        kind: 'photo',
        title: {
          es: 'Vista interior hacia desarrollos multifamiliares vecinos',
          en: 'Interior view toward nearby residential towers',
        },
        caption: {
          es: 'Fotografía de campo (PDF pág. 21) con entorno residencial consolidado al fondo.',
          en: 'Field photograph (PDF p. 21) showing neighboring apartment developments.',
        },
      },
    ],
    pdfPagesRef: 'Págs. 20–21',
  },
  {
    id: 'cuba-cardal-2',
    orderNumber: 7,
    name: {
      es: '7. Lote Cuba - Cardal 2',
      en: '7. Cuba - Cardal 2 Lot',
    },
    shortName: 'Cuba - Cardal 2',
    municipality: 'Pereira',
    sectorCategory: 'cuba-cardal',
    locationLabel: {
      es: 'Vía Cuba - El Cardal, Pereira',
      en: 'Cuba - El Cardal Road, Pereira',
    },
    regulatoryCategory: 'requiere-plan-parcial',
    regulatoryStatusLabel: {
      es: 'Urbano · Requiere realizar Plan Parcial',
      en: 'Urban · Requires Partial Plan',
    },
    soilClassification: {
      es: 'Suelo Urbano (requiere realizar Plan Parcial)',
      en: 'Urban Land (Partial Plan required)',
    },
    reportedTotalAreaM2: 5868,
    housingUnits: 130,
    unitsStatus: {
      es: 'Anteproyecto con 130 unidades de vivienda',
      en: 'Preliminary design (anteproyecto) with 130 housing units',
    },
    approvedAreas: {},
    commercialAreaM2: 0,
    totalPriceMM: 3000,
    pricePerM2COP: null,
    computedPricePerM2COP: Math.round((3000 * 1_000_000) / 5868),
    priceNotes: {
      es: 'Precio total: $3.000 millones (~$511.247 / m²).',
      en: 'Total price: $3,000M COP (~$511,247 COP / m²).',
    },
    normativeDetails: [
      {
        es: 'Uso de suelo urbano; requiere tramitar/realizar Plan Parcial.',
        en: 'Urban land zoning; requires executing a Partial Plan.',
      },
      {
        es: 'Cuenta con anteproyecto planteado para 130 unidades de vivienda.',
        en: 'Preliminary design drafted for 130 housing units.',
      },
    ],
    topographyNotes: {
      es: 'Topografía: Plano con pequeña caída al final.',
      en: 'Topography: Flat with a slight drop at the rear.',
    },
    auditDiscrepancyNote: {
      es: 'Dato del PDF: El documento original no incluye fotografías ni planos topográficos para este lote (solo ficha técnica en pág. 22). Imagen pendiente de registro fotográfico en sitio.',
      en: 'PDF note: Original presentation includes no photos or CAD plans for this lot (data sheet only on p. 22). Site photograph pending.',
    },
    visuals: [
      {
        id: 'p6-pending',
        src: '',
        pdfPage: 22,
        kind: 'pending-lot',
        isPendingPlaceholder: true,
        title: {
          es: 'Imagen pendiente · Lote Cuba - Cardal 2',
          en: 'Image pending · Cuba - Cardal 2 Lot',
        },
        caption: {
          es: 'Esquema ilustrativo de lote (el PDF pág. 22 solo incluye ficha de texto; fotografía pendiente en sitio).',
          en: 'Illustrative lot outline (PDF p. 22 contains text specs only; on-site photo pending).',
        },
      },
    ],
    pdfPagesRef: 'Pág. 22',
  },
  {
    id: 'cuba-cardal-3',
    orderNumber: 8,
    name: {
      es: '8. Lote Cuba - Cardal 3',
      en: '8. Cuba - Cardal 3 Lot',
    },
    shortName: 'Cuba - Cardal 3',
    municipality: 'Pereira',
    sectorCategory: 'cuba-cardal',
    locationLabel: {
      es: 'Vía Cuba - El Cardal, Pereira',
      en: 'Cuba - El Cardal Road, Pereira',
    },
    regulatoryCategory: 'plan-parcial',
    regulatoryStatusLabel: {
      es: 'Expansión · En Plan Parcial (152 VIS aprobadas)',
      en: 'Expansion · In Partial Plan (152 VIS approved)',
    },
    soilClassification: {
      es: 'Suelo de expansión (en Plan Parcial)',
      en: 'Expansion land (in Partial Plan)',
    },
    reportedTotalAreaM2: 20000,
    housingUnits: 152,
    unitsStatus: {
      es: '152 unidades VIS aprobadas + 180 m² comerciales',
      en: '152 approved VIS units + 180 m² commercial',
    },
    approvedAreas: {
      commercialM2: 180,
    },
    commercialAreaM2: 180,
    totalPriceMM: 4400,
    pricePerM2COP: null,
    computedPricePerM2COP: Math.round((4400 * 1_000_000) / 20000),
    priceNotes: {
      es: 'Precio total: $4.400 millones ($220.000 / m² implícito sobre 20.000 m²).',
      en: 'Total price: $4,400M COP ($220,000 COP / m² implied over 20,000 m²).',
    },
    normativeDetails: [
      {
        es: 'Suelo de expansión incluido en Plan Parcial.',
        en: 'Urban expansion land included in Partial Plan.',
      },
      {
        es: '152 unidades VIS aprobadas y 180 m² para uso comercial.',
        en: '152 approved VIS units and 180 m² allocated for commercial use.',
      },
    ],
    auditDiscrepancyNote: {
      es: 'Dato del PDF: El documento original no incluye fotografías ni planos topográficos para este lote (solo ficha técnica en pág. 23). Imagen pendiente de registro fotográfico en sitio.',
      en: 'PDF note: Original presentation includes no photos or CAD plans for this lot (data sheet only on p. 23). Site photograph pending.',
    },
    visuals: [
      {
        id: 'p7-pending',
        src: '',
        pdfPage: 23,
        kind: 'pending-lot',
        isPendingPlaceholder: true,
        title: {
          es: 'Imagen pendiente · Lote Cuba - Cardal 3',
          en: 'Image pending · Cuba - Cardal 3 Lot',
        },
        caption: {
          es: 'Esquema ilustrativo de lote (el PDF pág. 23 solo incluye ficha de texto; fotografía pendiente en sitio).',
          en: 'Illustrative lot outline (PDF p. 23 contains text specs only; on-site photo pending).',
        },
      },
    ],
    pdfPagesRef: 'Pág. 23',
  },
  {
    id: 'lote-urbano-dosquebradas',
    orderNumber: 9,
    name: {
      es: '9. Lote Urbano en Dosquebradas',
      en: '9. Urban Lot in Dosquebradas',
    },
    shortName: 'Lote Urbano Dosquebradas',
    municipality: 'Dosquebradas',
    sectorCategory: 'frailes-dosquebradas',
    locationLabel: {
      es: 'Dosquebradas',
      en: 'Dosquebradas',
    },
    regulatoryCategory: 'requiere-plan-parcial',
    regulatoryStatusLabel: {
      es: 'Lote urbano · Información urbanística por confirmar',
      en: 'Urban lot · Zoning information to be confirmed',
    },
    soilClassification: {
      es: 'Suelo urbano',
      en: 'Urban land',
    },
    reportedTotalAreaM2: 100000,
    housingUnits: null,
    unitsStatus: {
      es: 'Número de viviendas por determinar',
      en: 'Housing units to be determined',
    },
    approvedAreas: {},
    commercialAreaM2: 0,
    totalPriceMM: 5000,
    pricePerM2COP: null,
    computedPricePerM2COP: 50000,
    priceNotes: {
      es: 'Precio total: $5.000 millones ($50.000 / m² implícito sobre 100.000 m²).',
      en: 'Total price: $5,000M COP ($50,000 COP / m² implied over 100,000 m²).',
    },
    normativeDetails: [
      {
        es: 'Lote urbano ubicado en Dosquebradas.',
        en: 'Urban lot located in Dosquebradas.',
      },
      {
        es: 'No se suministró información adicional sobre licencias, planes parciales o proyecto de vivienda.',
        en: 'No additional information was supplied regarding licenses, partial plans, or housing projects.',
      },
    ],
    visuals: [
      {
        id: 'dosquebradas-aerea',
        src: '/assets/pdf-visuals/dosquebradas_lote_100000_aerea.jpg',
        pdfPage: 0,
        kind: 'satellite',
        title: {
          es: 'Vista aérea del lote',
          en: 'Aerial view of the lot',
        },
        caption: {
          es: 'Imagen aérea adjunta que muestra la ubicación aproximada del lote.',
          en: 'Attached aerial image showing the approximate location of the lot.',
        },
      },
    ],
    pdfPagesRef: 'Imagen adjunta',
  },
];
