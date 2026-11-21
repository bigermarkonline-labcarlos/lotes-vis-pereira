import { AlertTriangle, ArrowUpDown, MessageCircle } from 'lucide-react';
import { Translations } from '../i18n/translations';
import {
  LandProject,
  Language,
  SortDirection,
  SortField,
} from '../types/project';
import {
  copMillionsToUSD,
  copToUSD,
  formatAreaM2,
  formatCOPFull,
  formatCOPMillions,
  formatUSD,
} from '../utils/calculations';
import { buildProjectWhatsAppUrl } from '../utils/whatsapp';

interface ComparisonTableProps {
  projects: LandProject[];
  lang: Language;
  trm: number;
  t: Translations;
  sortField: SortField;
  sortDirection: SortDirection;
  onSortColumn: (field: SortField) => void;
  onInspect: (project: LandProject) => void;
}

export function ComparisonTable({
  projects,
  lang,
  trm,
  t,
  sortField,
  sortDirection,
  onSortColumn,
  onInspect,
}: ComparisonTableProps) {
  const renderSortButton = (label: string, field: SortField, alignRight = false) => {
    const active = sortField === field;
    return (
      <button
        type="button"
        onClick={() => onSortColumn(field)}
        className={`inline-flex items-center gap-1 font-semibold text-xs text-slate-700 hover:text-slate-900 cursor-pointer whitespace-nowrap ${
          alignRight ? 'ml-auto' : ''
        }`}
      >
        <span>{label}</span>
        <ArrowUpDown
          className={`w-3 h-3 ${active ? 'text-teal-700' : 'text-slate-400'}`}
          aria-hidden="true"
        />
        {active && (
          <span className="sr-only">
            ({sortDirection === 'asc' ? 'ascending' : 'descending'})
          </span>
        )}
      </button>
    );
  };

  return (
    <div
      data-testid="comparison-table-container"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="py-3 px-4">{renderSortButton(t.tableProject, 'index')}</th>
              <th className="py-3 px-3 text-xs font-semibold text-slate-700 whitespace-nowrap">
                {t.tableSector}
              </th>
              <th className="py-3 px-3 text-right">
                {renderSortButton(t.tableArea, 'area', true)}
              </th>
              <th className="py-3 px-3 text-xs font-semibold text-slate-700 whitespace-nowrap">
                {t.tableStatus}
              </th>
              <th className="py-3 px-3 text-right">
                {renderSortButton(t.tableUnits, 'units', true)}
              </th>
              <th className="py-3 px-3 text-right text-xs font-semibold text-slate-700 whitespace-nowrap">
                {t.tableCommercial}
              </th>
              <th className="py-3 px-3 text-right">
                {renderSortButton(t.tablePriceM2, 'pricePerM2', true)}
              </th>
              <th className="py-3 px-3 text-right">
                {renderSortButton(t.tableTotalPrice, 'price', true)}
              </th>
              <th className="py-3 px-4 text-right text-xs font-semibold text-slate-700 whitespace-nowrap">
                {t.tableActions}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {projects.map((p) => {
              const unitPriceCOP = p.pricePerM2COP ?? p.computedPricePerM2COP;
              const unitPriceUSD = copToUSD(unitPriceCOP, trm);
              const totalUSD = copMillionsToUSD(p.totalPriceMM, trm);

              const statusColor =
                p.regulatoryCategory === 'licencia-vigente'
                  ? 'text-emerald-700'
                  : p.regulatoryCategory === 'plan-parcial'
                  ? 'text-amber-700'
                  : 'text-sky-700';

              return (
                <tr
                  key={p.id}
                  className="hover:bg-slate-50/80 transition-colors align-top"
                >
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-900">{p.name[lang]}</div>
                    {p.auditDiscrepancyNote && (
                      <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-amber-800">
                        <AlertTriangle className="w-3 h-3 shrink-0 text-amber-600" aria-hidden="true" />
                        <span>{t.cardAuditFlag}</span>
                      </div>
                    )}
                  </td>

                  <td className="py-3.5 px-3 text-slate-600">
                    <div className="font-medium text-slate-800">{p.municipality}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {p.locationLabel[lang]}
                    </div>
                  </td>

                  <td className="py-3.5 px-3 text-right font-mono-tabular font-medium text-slate-900 whitespace-nowrap">
                    {formatAreaM2(p.reportedTotalAreaM2, lang)}
                  </td>

                  <td className="py-3.5 px-3">
                    <span className={`font-semibold ${statusColor}`}>
                      {p.regulatoryStatusLabel[lang]}
                    </span>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {p.soilClassification[lang]}
                    </div>
                  </td>

                  <td className="py-3.5 px-3 text-right font-mono-tabular whitespace-nowrap">
                    {p.housingUnits !== null ? (
                      <span className="font-semibold text-slate-900">
                        {p.housingUnits}
                      </span>
                    ) : (
                      <span className="font-sans text-[11px] font-semibold text-emerald-700">
                        {lang === 'es' ? 'Libre' : 'Free'}
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 px-3 text-right font-mono-tabular text-slate-700 whitespace-nowrap">
                    {p.commercialAreaM2 > 0 ? formatAreaM2(p.commercialAreaM2, lang) : '—'}
                  </td>

                  <td className="py-3.5 px-3 text-right font-mono-tabular whitespace-nowrap">
                    <div className="font-medium text-slate-900">
                      {formatCOPFull(unitPriceCOP, lang)}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {formatUSD(unitPriceUSD, 0)}
                    </div>
                    {p.pricePerM2COP === null && (
                      <div className="text-[10px] text-slate-400">
                        ({lang === 'es' ? 'calc.' : 'est.'})
                      </div>
                    )}
                  </td>

                  <td className="py-3.5 px-3 text-right font-mono-tabular whitespace-nowrap">
                    <div className="font-semibold text-teal-800">
                      {formatCOPMillions(p.totalPriceMM, lang)}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {formatUSD(totalUSD, 0)}
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onInspect(p)}
                        className="px-2.5 py-1 text-[11px] font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                      >
                        {lang === 'es' ? 'Ficha' : 'Specs'}
                      </button>
                      <a
                        href={buildProjectWhatsAppUrl(p, lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Dossier ${p.shortName} (WhatsApp)`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-teal-800 border border-teal-200 hover:bg-teal-50 rounded-md transition-colors"
                      >
                        <MessageCircle className="w-3 h-3" aria-hidden="true" />
                        <span>{lang === 'es' ? 'Dossier' : 'Dossier'}</span>
                      </a>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
