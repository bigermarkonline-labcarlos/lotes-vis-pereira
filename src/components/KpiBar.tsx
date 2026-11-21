import { Translations } from '../i18n/translations';
import { Language, PortfolioKPIs } from '../types/project';
import {
  copMillionsToUSD,
  formatAreaM2,
  formatCOPMillions,
  formatUSD,
} from '../utils/calculations';

interface KpiBarProps {
  kpis: PortfolioKPIs;
  trm: number;
  lang: Language;
  t: Translations;
}

export function KpiBar({ kpis, trm, lang, t }: KpiBarProps) {
  const minUSD = copMillionsToUSD(kpis.minPriceMM, trm);
  const maxUSD = copMillionsToUSD(kpis.maxPriceMM, trm);
  const totalUSD = copMillionsToUSD(kpis.totalPortfolioPriceMM, trm);

  return (
    <section
      id="kpi-overview"
      aria-label={t.navOverview}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {/* KPI 1: Active Lots & Total Ticket */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{t.kpiActiveLots}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span
              data-testid="kpi-active-count"
              className="font-mono-tabular text-3xl font-semibold text-slate-900"
            >
              {kpis.activeCount}
            </span>
            <span className="text-xs text-slate-500">{t.kpiActiveLotsSub}</span>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 flex items-center justify-between gap-2">
          <span>{t.kpiPriceRange}:</span>
          <span className="font-mono-tabular font-medium text-slate-900 text-right">
            {kpis.activeCount > 0
              ? `${formatCOPMillions(kpis.minPriceMM, lang)} – ${formatCOPMillions(kpis.maxPriceMM, lang)}`
              : '—'}
          </span>
        </div>
        <div className="text-[11px] font-mono-tabular text-slate-500 text-right mt-0.5">
          {kpis.activeCount > 0
            ? `${formatUSD(minUSD)} – ${formatUSD(maxUSD)}`
            : 'USD $0'}
        </div>
      </div>

      {/* KPI 2: Combined Area & Portfolio Value */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{t.kpiTotalArea}</p>
          <div className="mt-2">
            <span
              data-testid="kpi-total-area"
              className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-slate-900"
            >
              {formatAreaM2(kpis.totalAreaM2, lang)}
            </span>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>{lang === 'es' ? 'Valor acumulado' : 'Combined ask'}</span>
            <span className="font-mono-tabular font-medium text-slate-900">
              {formatCOPMillions(kpis.totalPortfolioPriceMM, lang)}
            </span>
          </div>
          <div className="text-[11px] font-mono-tabular text-slate-500 text-right mt-0.5">
            {formatUSD(totalUSD)}
          </div>
        </div>
      </div>

      {/* KPI 3: Housing Units & Commercial Area */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{t.kpiUnitsAndCommercial}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span
              data-testid="kpi-total-units"
              className="font-mono-tabular text-3xl font-semibold text-slate-900"
            >
              {new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US').format(
                kpis.totalHousingUnits
              )}
            </span>
            <span className="text-xs text-slate-500">
              {lang === 'es'
                ? `en ${kpis.projectsWithUnitsCount} predios`
                : `across ${kpis.projectsWithUnitsCount} sites`}
            </span>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 flex items-center justify-between gap-2">
          <span>{t.kpiCommercialSub}</span>
          <span className="font-mono-tabular font-medium text-slate-900">
            {formatAreaM2(kpis.totalCommercialM2, lang)}
          </span>
        </div>
        <div className="text-[11px] text-slate-500 mt-0.5">
          {lang === 'es'
            ? '+ Bella Vista con capacidad abierta (norma libre)'
            : '+ Bella Vista open capacity (free zoning)'}
        </div>
      </div>

      {/* KPI 4: Regulatory Maturity */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <p className="text-xs font-medium text-slate-500">{t.kpiMaturity}</p>
        <div className="mt-3 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-emerald-700 font-medium">{t.kpiMaturityLicensed}</span>
            <span className="font-mono-tabular font-semibold text-slate-900">
              {kpis.maturityCounts.licenciaVigente}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-amber-700 font-medium">{t.kpiMaturityPartialPlan}</span>
            <span className="font-mono-tabular font-semibold text-slate-900">
              {kpis.maturityCounts.planParcial}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sky-700 font-medium">{t.kpiMaturityRequiresPlan}</span>
            <span className="font-mono-tabular font-semibold text-slate-900">
              {kpis.maturityCounts.requierePlanParcial}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
