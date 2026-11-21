import { useMemo, useState } from 'react';
import { ExternalLink, FileSearch } from 'lucide-react';
import { ComparisonCharts } from './components/ComparisonCharts';
import { ComparisonTable } from './components/ComparisonTable';
import { FilterToolbar, SORT_OPTIONS } from './components/FilterToolbar';
import { Header } from './components/Header';
import { KpiBar } from './components/KpiBar';
import { LeadCaptureSection } from './components/LeadCaptureModal';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import {
  DEFAULT_TRM_COP_USD,
  PDF_SOURCE_URL,
  PROJECTS_DATA,
} from './data/projects';
import { TRANSLATIONS } from './i18n/translations';
import {
  FilterState,
  LandProject,
  Language,
  LeadSubmission,
  SortDirection,
  SortField,
  ViewMode,
} from './types/project';
import {
  computePortfolioKPIs,
  filterProjects,
  sortProjects,
} from './utils/calculations';

const INITIAL_FILTERS: FilterState = {
  search: '',
  sector: 'all',
  regulatoryStatus: 'all',
  minPriceMM: 0,
  maxPriceMM: 50000,
  maxPricePerM2COP: 2000000,
};

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [trm, setTrm] = useState<number>(DEFAULT_TRM_COP_USD);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [sortKey, setSortKey] = useState<string>('index-asc');
  const [selectedProject, setSelectedProject] = useState<LandProject | null>(null);
  const [leadSubmissions, setLeadSubmissions] = useState<LeadSubmission[]>([]);

  const t = TRANSLATIONS[lang];

  const activeSort = useMemo(() => {
    return (
      SORT_OPTIONS.find((opt) => opt.key === sortKey) ?? {
        key: 'index-asc',
        field: 'index' as SortField,
        dir: 'asc' as SortDirection,
      }
    );
  }, [sortKey]);

  const filteredProjects = useMemo(() => {
    const filtered = filterProjects(PROJECTS_DATA, filters);
    return sortProjects(filtered, activeSort.field, activeSort.dir);
  }, [filters, activeSort]);

  const kpis = useMemo(
    () => computePortfolioKPIs(filteredProjects),
    [filteredProjects]
  );

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.sector !== 'all' ||
    filters.regulatoryStatus !== 'all' ||
    filters.maxPriceMM !== 50000;

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setSortKey('index-asc');
  };

  const handleNavigateView = (mode: ViewMode, anchorId?: string) => {
    setViewMode(mode);
    if (anchorId) {
      const el = document.getElementById(anchorId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTableSortColumn = (field: SortField) => {
    if (activeSort.field === field) {
      const nextDir: SortDirection = activeSort.dir === 'asc' ? 'desc' : 'asc';
      const matching = SORT_OPTIONS.find(
        (o) => o.field === field && o.dir === nextDir
      );
      if (matching) {
        setSortKey(matching.key);
      } else {
        setSortKey(`${field}-${nextDir}`);
      }
    } else {
      const defaultDir: SortDirection =
        field === 'area' || field === 'units' ? 'desc' : 'asc';
      const matching = SORT_OPTIONS.find(
        (o) => o.field === field && o.dir === defaultDir
      );
      setSortKey(matching ? matching.key : 'index-asc');
    }
  };

  const handleLeadSubmit = (
    payload: Omit<LeadSubmission, 'id' | 'createdAt'>
  ) => {
    const newEntry: LeadSubmission = {
      ...payload,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setLeadSubmissions((prev) => [newEntry, ...prev]);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header lang={lang} t={t} onNavigateView={handleNavigateView} />

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Executive Hero Header */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-medium text-teal-800">{t.heroEyebrow}</p>
            <h1
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              {t.heroTitle}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PDF_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>{t.heroPdfDownload}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Dynamic KPI Strip */}
        <KpiBar kpis={kpis} trm={trm} lang={lang} t={t} />

        {/* Filter & View Switcher Toolbar */}
        <FilterToolbar
          filters={filters}
          onChangeFilters={setFilters}
          onResetFilters={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          sortKey={sortKey}
          onChangeSortKey={setSortKey}
          lang={lang}
          onToggleLanguage={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
          trm={trm}
          onChangeTrm={setTrm}
          t={t}
        />

        {/* Active View Content */}
        {filteredProjects.length === 0 ? (
          <section
            data-testid="empty-filter-state"
            className="bg-white border border-slate-200 rounded-xl py-14 px-6 text-center"
          >
            <FileSearch
              className="w-10 h-10 text-slate-400 mx-auto mb-3"
              aria-hidden="true"
            />
            <h2 className="font-display text-base font-semibold text-slate-900">
              {t.emptyStateTitle}
            </h2>
            <p className="mt-1.5 text-xs text-slate-600 max-w-md mx-auto">
              {t.emptyStateBody}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </section>
        ) : (
          <>
            {viewMode === 'cards' && (
              <section
                aria-label={t.viewCards}
                data-testid="cards-grid"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
              >
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    lang={lang}
                    trm={trm}
                    t={t}
                    onInspect={setSelectedProject}
                  />
                ))}
              </section>
            )}

            {viewMode === 'table' && (
              <ComparisonTable
                projects={filteredProjects}
                lang={lang}
                trm={trm}
                t={t}
                sortField={activeSort.field}
                sortDirection={activeSort.dir}
                onSortColumn={handleTableSortColumn}
                onInspect={setSelectedProject}
              />
            )}

            {viewMode === 'charts' && (
              <ComparisonCharts
                projects={filteredProjects}
                lang={lang}
                trm={trm}
                t={t}
                onInspect={setSelectedProject}
              />
            )}
          </>
        )}

        {/* Inline B2B Developer Lead Capture Section */}
        <LeadCaptureSection
          projects={PROJECTS_DATA}
          submissions={leadSubmissions}
          lang={lang}
          t={t}
          onSubmitLead={handleLeadSubmit}
        />
      </main>

      <footer className="bg-white border-t border-slate-200 mt-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>{t.footerSourceNote}</p>
          <p className="font-mono-tabular shrink-0">
            1 USD = {new Intl.NumberFormat('es-CO').format(trm)} COP
          </p>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        lang={lang}
        trm={trm}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
