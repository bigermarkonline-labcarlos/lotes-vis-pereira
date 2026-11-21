import { MessageCircle } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { Language, ViewMode } from '../types/project';
import { buildPortfolioWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  lang: Language;
  t: Translations;
  onNavigateView: (mode: ViewMode, anchorId?: string) => void;
}

export function Header({ lang, t, onNavigateView }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          {t.brandTitle}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigateView('cards', 'kpi-overview')}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navOverview}
          </button>
          <button
            type="button"
            onClick={() => onNavigateView('cards', 'portfolio-workspace')}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navPortfolio}
          </button>
          <button
            type="button"
            onClick={() => onNavigateView('table', 'portfolio-workspace')}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navComparison}
          </button>
          <button
            type="button"
            onClick={() => onNavigateView('charts', 'portfolio-workspace')}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navAnalytics}
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={buildPortfolioWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t.ctaRequestDossier}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
