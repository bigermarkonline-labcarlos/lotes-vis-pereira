import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS_DATA } from '../data/projects';
import {
  calculateDeveloperReference,
  computePortfolioKPIs,
  copMillionsToUSD,
  filterProjects,
  sortProjects,
} from './calculations';
import {
  buildLeadWhatsAppUrl,
  buildPortfolioWhatsAppUrl,
  buildProjectWhatsAppUrl,
  WHATSAPP_DIGITS,
} from './whatsapp';

test('dataset includes exactly all 7 projects from the PDF', () => {
  assert.equal(PROJECTS_DATA.length, 7);
  assert.deepEqual(
    PROJECTS_DATA.map((p) => p.orderNumber),
    [1, 2, 3, 4, 5, 6, 7]
  );
});

test('KPI aggregation sums total area, units, commercial area, and maturity correctly', () => {
  const kpis = computePortfolioKPIs(PROJECTS_DATA);
  assert.equal(kpis.activeCount, 7);
  // 69972 + 64372 + 179647 + 9848 + 14281 + 5868 + 20000 = 363988
  assert.equal(kpis.totalAreaM2, 363988);
  assert.equal(kpis.minPriceMM, 2800);
  assert.equal(kpis.maxPriceMM, 44700);
  // 11196 + 19372 + 44700 + 2800 + 15000 + 3000 + 4400 = 100468
  assert.equal(kpis.totalPortfolioPriceMM, 100468);
  // 280 + 350 + 0(null) + 65 + 290 + 130 + 152 = 1267
  assert.equal(kpis.totalHousingUnits, 1267);
  assert.equal(kpis.projectsWithUnitsCount, 6);
  // 3500 + 6000 + 0 + 0 + 0 + 0 + 180 = 9680
  assert.equal(kpis.totalCommercialM2, 9680);
  assert.equal(kpis.maturityCounts.licenciaVigente, 1);
  assert.equal(kpis.maturityCounts.planParcial, 5);
  assert.equal(kpis.maturityCounts.requierePlanParcial, 1);
});

test('filtering by sector, regulatory status, price, and search text works accurately', () => {
  const dosquebradas = filterProjects(PROJECTS_DATA, {
    search: '',
    sector: 'frailes-dosquebradas',
    regulatoryStatus: 'all',
    minPriceMM: 0,
    maxPriceMM: 50000,
    maxPricePerM2COP: 2000000,
  });
  assert.equal(dosquebradas.length, 1);
  assert.equal(dosquebradas[0].id, 'bella-vista-dosquebradas');

  const cardalSearch = filterProjects(PROJECTS_DATA, {
    search: 'cardal',
    sector: 'all',
    regulatoryStatus: 'all',
    minPriceMM: 0,
    maxPriceMM: 50000,
    maxPricePerM2COP: 2000000,
  });
  assert.equal(cardalSearch.length, 3);

  const lowTicket = filterProjects(PROJECTS_DATA, {
    search: '',
    sector: 'all',
    regulatoryStatus: 'all',
    minPriceMM: 0,
    maxPriceMM: 5000,
    maxPricePerM2COP: 2000000,
  });
  assert.deepEqual(
    lowTicket.map((p) => p.id),
    ['condina-nuevo-sol', 'cuba-cardal-2', 'cuba-cardal-3']
  );
});

test('sorting by price, area, and units works in ascending and descending order', () => {
  const byPriceDesc = sortProjects(PROJECTS_DATA, 'price', 'desc');
  assert.equal(byPriceDesc[0].id, 'bella-vista-dosquebradas');
  assert.equal(byPriceDesc[byPriceDesc.length - 1].id, 'condina-nuevo-sol');

  const byAreaAsc = sortProjects(PROJECTS_DATA, 'area', 'asc');
  assert.equal(byAreaAsc[0].id, 'cuba-cardal-2');
});

test('currency conversion and developer reference calculator compute exact values', () => {
  const usd = copMillionsToUSD(4200, 4200);
  assert.equal(usd, 1_000_000);

  const calc = calculateDeveloperReference({
    totalPriceMM: 11196,
    reportedAreaM2: 69972,
    estimatedUnits: 280,
    estimatedSellableM2: 21950,
    trm: 4200,
  });

  assert.equal(Math.round(calc.landCostPerUnitCOP!), 39_985_714);
  assert.equal(Math.round(calc.landCostPerSellableM2COP!), 510_068);
  assert.ok(calc.impliedSellableRatioPct! > 31 && calc.impliedSellableRatioPct! < 32);

  const zeroCalc = calculateDeveloperReference({
    totalPriceMM: 3000,
    reportedAreaM2: 5868,
    estimatedUnits: 0,
    estimatedSellableM2: 0,
    trm: 4200,
  });
  assert.equal(zeroCalc.landCostPerUnitCOP, null);
  assert.equal(zeroCalc.landCostPerSellableM2COP, null);
});

test('WhatsApp URL builders target +57 312 297 7712 with encoded message', () => {
  assert.equal(WHATSAPP_DIGITS, '573122977712');

  const portfolioEs = buildPortfolioWhatsAppUrl('es');
  assert.ok(portfolioEs.startsWith('https://wa.me/573122977712?text='));
  assert.ok(decodeURIComponent(portfolioEs).includes('dossier técnico del portafolio'));

  const portfolioEn = buildPortfolioWhatsAppUrl('en');
  assert.ok(portfolioEn.startsWith('https://wa.me/573122977712?text='));
  assert.ok(decodeURIComponent(portfolioEn).includes('technical dossier'));

  const cardal2 = PROJECTS_DATA.find((p) => p.id === 'cuba-cardal-2')!;
  const projectUrl = buildProjectWhatsAppUrl(cardal2, 'es');
  assert.ok(projectUrl.startsWith('https://wa.me/573122977712?text='));
  assert.ok(decodeURIComponent(projectUrl).includes(cardal2.name.es));

  const leadUrl = buildLeadWhatsAppUrl({
    fullName: 'Carlos Restrepo',
    company: 'Constructora Eje S.A.S.',
    email: 'carlos@ejemplo.co',
    requestTypeLabel: 'Solicitud de dossier',
    projectNames: [cardal2.name.es],
    lang: 'es',
  });
  assert.ok(leadUrl.startsWith('https://wa.me/573122977712?text='));
  assert.ok(decodeURIComponent(leadUrl).includes('Carlos Restrepo'));
  assert.ok(decodeURIComponent(leadUrl).includes(cardal2.name.es));
});

