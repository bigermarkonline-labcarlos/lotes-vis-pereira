import {
  BarChart3,
  Globe,
  LayoutGrid,
  RotateCcw,
  Search,
  Table2,
} from 'lucide-react';
import { Translations } from '../i18n/translations';
import {
  FilterState,
  Language,
  RegulatoryStatusCategory,
  SectorCategory,
  SortField,
  ViewMode,
} from '../types/project';

interface FilterToolbarProps {
  filters: FilterState;
  onChangeFilters: (next: FilterState) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  sortKey: string;
  onChangeSortKey: (key: string) => void;
  lang: Language;
  onToggleLanguage: () => void;
  trm: number;
  onChangeTrm: (nextTrm: number) => void;
  t: Translations;
}

export const SORT_OPTIONS: { key: string; field: SortField; dir: 'asc' | 'desc' }[] = [
  { key: 'index-asc', field: 'index', dir: 'asc' },
  { key: 'price-asc', field: 'price', dir: 'asc' },
  { key: 'price-desc', field: 'price', dir: 'desc' },
  { key: 'area-desc', field: 'area', dir: 'desc' },
  { key: 'units-desc', field: 'units', dir: 'desc' },
  { key: 'priceM2-asc', field: 'pricePerM2', dir: 'asc' },
];

export function FilterToolbar({
  filters,
  onChangeFilters,
  onResetFilters,
  hasActiveFilters,
  viewMode,
  onChangeViewMode,
  sortKey,
  onChangeSortKey,
  lang,
  onToggleLanguage,
  trm,
  onChangeTrm,
  t,
}: FilterToolbarProps) {
  const sortLabels: Record<string, string> = {
    'index-asc': t.sortDefault,
    'price-asc': t.sortPriceAsc,
    'price-desc': t.sortPriceDesc,
    'area-desc': t.sortAreaDesc,
    'units-desc': t.sortUnitsDesc,
    'priceM2-asc': t.sortPriceM2Asc,
  };

  return (
    <div
      id="portfolio-workspace"
      className="bg-white border border-slate-200 rounded-xl p-4 space-y-4"
    >
      {/* Top Row: View Mode Switcher, Language Switch & TRM Reference */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div
          role="tablist"
          aria-label="View modes"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'cards'}
            onClick={() => onChangeViewMode('cards')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'cards'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.viewCards}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'table'}
            onClick={() => onChangeViewMode('table')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'table'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.viewTable}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'charts'}
            onClick={() => onChangeViewMode('charts')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'charts'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.viewCharts}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Editable TRM Reference */}
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <label htmlFor="trm-input" className="font-medium whitespace-nowrap">
              {t.trmLabel} ({t.trmNote}):
            </label>
            <input
              id="trm-input"
              type="number"
              min={1000}
              max={10000}
              step={50}
              value={trm}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (Number.isFinite(val) && val > 0) onChangeTrm(val);
              }}
              className="w-24 px-2.5 py-1.5 text-xs font-mono-tabular text-slate-900 bg-slate-50 border border-slate-200 rounded-md"
            />
          </div>

          {/* Language Switcher ES / EN */}
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={lang === 'es' ? 'Switch interface to English' : 'Cambiar interfaz a Español'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
            <span>{lang === 'es' ? 'ES → EN' : 'EN → ES'}</span>
          </button>
        </div>
      </div>

      {/* Bottom Row: Search, Sector, Status, Max Budget, Sort */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        <div className="lg:col-span-4">
          <label htmlFor="search-lots" className="sr-only">
            {t.searchPlaceholder}
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="search-lots"
              type="search"
              value={filters.search}
              onChange={(e) =>
                onChangeFilters({ ...filters, search: e.target.value })
              }
              placeholder={t.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="filter-sector"
            className="block text-[11px] font-medium text-slate-500 mb-1"
          >
            {t.filterSector}
          </label>
          <select
            id="filter-sector"
            value={filters.sector}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                sector: e.target.value as SectorCategory | 'all',
              })
            }
            className="w-full px-2.5 py-2 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
          >
            <option value="all">{t.filterAllSectors}</option>
            <option value="condina">{t.sectors.condina}</option>
            <option value="cuba-morelia">{t.sectors['cuba-morelia']}</option>
            <option value="cuba-cardal">{t.sectors['cuba-cardal']}</option>
            <option value="frailes-dosquebradas">
              {t.sectors['frailes-dosquebradas']}
            </option>
          </select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="filter-status"
            className="block text-[11px] font-medium text-slate-500 mb-1"
          >
            {t.filterStatus}
          </label>
          <select
            id="filter-status"
            value={filters.regulatoryStatus}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                regulatoryStatus: e.target.value as RegulatoryStatusCategory | 'all',
              })
            }
            className="w-full px-2.5 py-2 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
          >
            <option value="all">{t.filterAllStatuses}</option>
            <option value="licencia-vigente">{t.statuses['licencia-vigente']}</option>
            <option value="plan-parcial">{t.statuses['plan-parcial']}</option>
            <option value="requiere-plan-parcial">
              {t.statuses['requiere-plan-parcial']}
            </option>
          </select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="filter-budget"
            className="block text-[11px] font-medium text-slate-500 mb-1"
          >
            {t.filterMaxBudget}
          </label>
          <select
            id="filter-budget"
            value={filters.maxPriceMM}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                maxPriceMM: Number(e.target.value),
              })
            }
            className="w-full px-2.5 py-2 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
          >
            <option value={50000}>{t.filterAllBudgets}</option>
            <option value={5000}>≤ $5.000 MM COP</option>
            <option value={12000}>≤ $12.000 MM COP</option>
            <option value={20000}>≤ $20.000 MM COP</option>
          </select>
        </div>

        <div className="lg:col-span-2 flex items-end gap-2">
          <div className="flex-1">
            <label
              htmlFor="sort-lots"
              className="block text-[11px] font-medium text-slate-500 mb-1"
            >
              {t.sortBy}
            </label>
            <select
              id="sort-lots"
              value={sortKey}
              onChange={(e) => onChangeSortKey(e.target.value)}
              className="w-full px-2.5 py-2 text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {sortLabels[opt.key]}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              title={t.resetFilters}
              aria-label={t.resetFilters}
              className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
