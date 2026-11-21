import { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Map as MapIcon,
  MessageCircle,
} from 'lucide-react';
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
import { buildProjectWhatsAppUrl } from '../utils/whatsapp';
import { PendingLotDrawing } from './PendingLotDrawing';

interface ProjectCardProps {
  project: LandProject;
  lang: Language;
  trm: number;
  t: Translations;
  onInspect: (project: LandProject) => void;
}

export function ProjectCard({
  project,
  lang,
  trm,
  t,
  onInspect,
}: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const primaryVisual = project.visuals[0];
  const totalUSD = copMillionsToUSD(project.totalPriceMM, trm);
  const unitPriceCOP = project.pricePerM2COP ?? project.computedPricePerM2COP;
  const unitPriceUSD = copToUSD(unitPriceCOP, trm);

  const statusMeta = {
    'licencia-vigente': {
      colorClass: 'text-emerald-700',
      Icon: CheckCircle2,
    },
    'plan-parcial': {
      colorClass: 'text-amber-700',
      Icon: FileText,
    },
    'requiere-plan-parcial': {
      colorClass: 'text-sky-700',
      Icon: Clock,
    },
  }[project.regulatoryCategory];

  const StatusIcon = statusMeta.Icon;

  return (
    <article
      data-testid={`project-card-${project.id}`}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300"
    >
      <div>
        {/* Media Slot with Pending Lot Drawing or PDF Photo */}
        <div className="relative h-48 bg-slate-100 border-b border-slate-200 overflow-hidden">
          {primaryVisual?.kind === 'pending-lot' ? (
            <PendingLotDrawing
              lang={lang}
              lotLabel={project.shortName}
              variant="card"
            />
          ) : primaryVisual && !imgFailed ? (
            <img
              src={primaryVisual.src}
              alt={primaryVisual.title[lang]}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-100 via-slate-50 to-teal-50/50 flex flex-col items-center justify-center p-4 text-center">
              <MapIcon className="w-8 h-8 text-slate-400 mb-2" aria-hidden="true" />
              <p className="text-xs font-medium text-slate-600">{project.shortName}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {lang === 'es' ? 'Imagen pendiente' : 'Image pending'}
              </p>
            </div>
          )}

          {/* Clean contrast scrim for bottom PDF page attribution */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-4 py-2.5 flex items-center justify-between text-[11px] text-white/95">
            <span className="font-mono-tabular font-medium">
              PDF · {project.pdfPagesRef}
            </span>
            <span>
              {primaryVisual?.isPendingPlaceholder
                ? lang === 'es'
                  ? 'Esquema referencial'
                  : 'Reference outline'
                : project.visuals.length > 0
                ? `${project.visuals.length} ${
                    lang === 'es'
                      ? project.visuals.length === 1
                        ? 'visual'
                        : 'visuales'
                      : project.visuals.length === 1
                      ? 'visual'
                      : 'visuals'
                  }`
                : lang === 'es'
                ? 'Solo datos'
                : 'Data only'}
            </span>
          </div>
        </div>

        <div className="p-5">
          {/* Unboxed Metadata Line (Zero-Pill Rule) */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <span className="font-medium text-slate-700">{project.municipality}</span>
            <span aria-hidden="true">·</span>
            <span>{t.sectors[project.sectorCategory]}</span>
          </div>

          <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-900 leading-snug">
            {project.name[lang]}
          </h3>

          <p className="mt-1 text-xs text-slate-600">{project.locationLabel[lang]}</p>

          {/* Explicit text + icon status indicator (never hue-only) */}
          <div className={`mt-3 flex items-center gap-1.5 text-xs font-semibold ${statusMeta.colorClass}`}>
            <StatusIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{project.regulatoryStatusLabel[lang]}</span>
          </div>

          {/* Core Metrics Grid */}
          <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-x-4 gap-y-3">
            <div>
              <p className="text-[11px] text-slate-500">{t.cardAreaLabel}</p>
              <p className="font-mono-tabular text-sm font-semibold text-slate-900 mt-0.5">
                {formatAreaM2(project.reportedTotalAreaM2, lang)}
              </p>
            </div>

            <div>
              <p className="text-[11px] text-slate-500">{t.cardUnitsLabel}</p>
              <p className="font-mono-tabular text-sm font-semibold text-slate-900 mt-0.5">
                {project.housingUnits !== null ? (
                  `${project.housingUnits} ${lang === 'es' ? 'udds' : 'units'}`
                ) : (
                  <span className="text-xs font-sans font-medium text-emerald-700">
                    {lang === 'es' ? 'Norma libre' : 'Open (Free)'}
                  </span>
                )}
              </p>
            </div>

            <div>
              <p className="text-[11px] text-slate-500">
                {project.pricePerM2COP !== null
                  ? t.cardUnitPriceLabel
                  : t.cardImpliedPriceLabel}
              </p>
              <p className="font-mono-tabular text-sm font-semibold text-slate-900 mt-0.5">
                {formatCOPFull(unitPriceCOP, lang)}
              </p>
              <p className="font-mono-tabular text-[11px] text-slate-500">
                {formatUSD(unitPriceUSD, 0)} / m²
              </p>
            </div>

            <div>
              <p className="text-[11px] text-slate-500">{t.tableTotalPrice}</p>
              <p className="font-mono-tabular text-sm font-semibold text-teal-800 mt-0.5">
                {formatCOPMillions(project.totalPriceMM, lang)}
              </p>
              <p className="font-mono-tabular text-[11px] text-slate-500">
                {formatUSD(totalUSD, 0)}
              </p>
            </div>
          </div>

          {project.commercialAreaM2 > 0 && (
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>{t.cardCommercialLabel}</span>
              </span>
              <span className="font-mono-tabular font-medium text-slate-900">
                {formatAreaM2(project.commercialAreaM2, lang)}
              </span>
            </div>
          )}

          {project.auditDiscrepancyNote && (
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-start gap-1.5 text-[11px] text-amber-800">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" aria-hidden="true" />
              <span>{t.cardAuditFlag}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-200 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-teal-700 transition-colors whitespace-nowrap cursor-pointer"
        >
          <span>{t.cardInspectBtn}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <a
          href={buildProjectWhatsAppUrl(project, lang)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.cardSelectLeadBtn} — ${project.shortName} (WhatsApp)`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-white border border-slate-200 hover:border-teal-600 hover:bg-teal-50/40 rounded-lg transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.cardSelectLeadBtn}</span>
        </a>
      </div>
    </article>
  );
}
