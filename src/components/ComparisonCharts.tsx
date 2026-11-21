import { Translations } from '../i18n/translations';
import { LandProject, Language } from '../types/project';
import {
  copMillionsToUSD,
  copToUSD,
  formatAreaM2,
  formatCOPFull,
  formatCOPMillions,
  formatUSD,
} from '../utils/calculations';

interface ComparisonChartsProps {
  projects: LandProject[];
  lang: Language;
  trm: number;
  t: Translations;
  onInspect: (project: LandProject) => void;
}

export function ComparisonCharts({
  projects,
  lang,
  trm,
  t,
  onInspect,
}: ComparisonChartsProps) {
  const maxPriceMM = Math.max(...projects.map((p) => p.totalPriceMM), 1);
  const maxUnits = Math.max(...projects.map((p) => p.housingUnits ?? 0), 1);
  const maxUnitPrice = Math.max(
    ...projects.map((p) => p.pricePerM2COP ?? p.computedPricePerM2COP),
    1
  );

  const condinaCuba = projects.find((p) => p.id === 'condina-cuba');

  const licensedCount = projects.filter(
    (p) => p.regulatoryCategory === 'licencia-vigente'
  ).length;
  const partialPlanCount = projects.filter(
    (p) => p.regulatoryCategory === 'plan-parcial'
  ).length;
  const requiresPlanCount = projects.filter(
    (p) => p.regulatoryCategory === 'requiere-plan-parcial'
  ).length;

  return (
    <div data-testid="comparison-charts-container" className="space-y-6">
      {/* Chart 1 & Chart 2 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Total Price vs Housing Units */}
        <section className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {t.chartsPriceVsUnitsTitle}
          </h3>
          <p className="mt-1 text-xs text-slate-500">{t.chartsPriceVsUnitsSub}</p>

          <div className="mt-5 space-y-4">
            {projects.map((p) => {
              const pricePct = Math.max((p.totalPriceMM / maxPriceMM) * 100, 3);
              const unitsPct =
                p.housingUnits !== null
                  ? Math.max((p.housingUnits / maxUnits) * 100, 3)
                  : 0;
              const usdVal = copMillionsToUSD(p.totalPriceMM, trm);

              return (
                <div key={p.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onInspect(p)}
                      className="font-semibold text-slate-800 hover:text-teal-700 text-left truncate cursor-pointer"
                    >
                      {p.orderNumber}. {p.shortName}
                    </button>
                    <span className="font-mono-tabular text-slate-600 shrink-0">
                      {formatCOPMillions(p.totalPriceMM, lang)} ·{' '}
                      <span className="text-slate-400">{formatUSD(usdVal, 0)}</span>
                    </span>
                  </div>

                  {/* Price Bar */}
                  <div className="h-2.5 bg-slate-100 rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-teal-700 rounded-sm"
                      style={{ width: `${pricePct}%` }}
                    />
                  </div>

                  {/* Units Bar */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-100 rounded-sm overflow-hidden">
                      {p.housingUnits !== null ? (
                        <div
                          className="h-full bg-slate-600 rounded-sm"
                          style={{ width: `${unitsPct}%` }}
                        />
                      ) : (
                        <div className="h-full w-full bg-emerald-100 border border-dashed border-emerald-400 rounded-sm" />
                      )}
                    </div>
                    <span className="font-mono-tabular text-[11px] text-slate-600 w-24 text-right shrink-0">
                      {p.housingUnits !== null
                        ? `${p.housingUnits} ${lang === 'es' ? 'udds' : 'units'}`
                        : lang === 'es'
                        ? 'Norma libre'
                        : 'Free index'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-2 bg-teal-700 inline-block rounded-xs" />
                <span>{t.tableTotalPrice} (COP / USD)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-2 bg-slate-600 inline-block rounded-xs" />
                <span>{t.tableUnits}</span>
              </span>
            </div>
            <span>{t.chartsOpenCapacityNote}</span>
          </div>
        </section>

        {/* Chart 2: Price per m2 Comparison */}
        <section className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {t.chartsPricePerM2Title}
          </h3>
          <p className="mt-1 text-xs text-slate-500">{t.chartsPricePerM2Sub}</p>

          <div className="mt-5 space-y-4">
            {projects.map((p) => {
              const unitPrice = p.pricePerM2COP ?? p.computedPricePerM2COP;
              const unitUSD = copToUSD(unitPrice, trm);
              const barPct = Math.max((unitPrice / maxUnitPrice) * 100, 4);
              const isReported = p.pricePerM2COP !== null;

              return (
                <div key={p.id} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onInspect(p)}
                      className="font-semibold text-slate-800 hover:text-teal-700 text-left truncate cursor-pointer"
                    >
                      {p.orderNumber}. {p.shortName}
                    </button>
                    <div className="font-mono-tabular text-right shrink-0">
                      <span className="font-semibold text-slate-900">
                        {formatCOPFull(unitPrice, lang)}
                      </span>
                      <span className="text-slate-400 ml-1.5">
                        ({formatUSD(unitUSD, 0)}/m²)
                      </span>
                      <span className="font-sans text-[10px] text-slate-400 ml-1.5">
                        · {isReported
                          ? lang === 'es'
                            ? 'PDF'
                            : 'PDF'
                          : lang === 'es'
                          ? 'Calc.'
                          : 'Est.'}
                      </span>
                    </div>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-sm overflow-hidden">
                    <div
                      className={`h-full rounded-sm ${
                        isReported ? 'bg-slate-800' : 'bg-amber-600'
                      }`}
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-4 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-2 bg-slate-800 inline-block rounded-xs" />
              <span>{lang === 'es' ? 'Valor/m² explícito en PDF' : 'Explicit PDF unit price'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-2 bg-amber-600 inline-block rounded-xs" />
              <span>
                {lang === 'es'
                  ? 'Valor/m² implícito (Total / Área)'
                  : 'Implied unit price (Total / Area)'}
              </span>
            </span>
          </div>
        </section>
      </div>

      {/* Bottom Row: Maturity Distribution + Condina-Cuba Area Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {t.chartsMaturityTitle}
          </h3>
          <div className="mt-4 space-y-3">
            {[
              {
                label: t.kpiMaturityLicensed,
                count: licensedCount,
                color: 'bg-emerald-600',
                textColor: 'text-emerald-800',
              },
              {
                label: t.kpiMaturityPartialPlan,
                count: partialPlanCount,
                color: 'bg-amber-600',
                textColor: 'text-amber-800',
              },
              {
                label: t.kpiMaturityRequiresPlan,
                count: requiresPlanCount,
                color: 'bg-sky-600',
                textColor: 'text-sky-800',
              },
            ].map((item) => {
              const pct = projects.length > 0 ? (item.count / projects.length) * 100 : 0;
              return (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-semibold ${item.textColor}`}>
                      {item.label}
                    </span>
                    <span className="font-mono-tabular font-semibold text-slate-900">
                      {item.count} / {projects.length} ({Math.round(pct)}%)
                    </span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-sm overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-sm`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {condinaCuba && condinaCuba.areaBreakdown && (
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="font-display text-base font-semibold text-slate-900">
              {t.chartsCondinaCubaTitle}
            </h3>
            <p className="mt-1 text-xs text-slate-500">{t.chartsCondinaCubaSub}</p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {condinaCuba.areaBreakdown.map((item) => {
                const pct = (item.areaM2 / 51082) * 100;
                return (
                  <div key={item.label.es} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-700 font-medium">
                        {item.label[lang]}
                      </span>
                      <span className="font-mono-tabular font-semibold text-slate-900">
                        {formatAreaM2(item.areaM2, lang)} ({pct.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-teal-700 rounded-sm"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
