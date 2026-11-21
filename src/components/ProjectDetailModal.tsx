import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  FileText,
  Image as ImageIcon,
  Maximize2,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import { Translations } from '../i18n/translations';
import { LandProject, Language, VisualAsset } from '../types/project';
import {
  calculateDeveloperReference,
  copMillionsToUSD,
  copToUSD,
  formatAreaM2,
  formatCOPFull,
  formatCOPMillions,
  formatUSD,
} from '../utils/calculations';
import { buildProjectWhatsAppUrl } from '../utils/whatsapp';
import { PendingLotDrawing } from './PendingLotDrawing';

interface ProjectDetailModalProps {
  project: LandProject | null;
  lang: Language;
  trm: number;
  t: Translations;
  onClose: () => void;
}

type DetailTab = 'specs' | 'visuals' | 'calculator';

export function ProjectDetailModal({
  project,
  lang,
  trm,
  t,
  onClose,
}: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('specs');
  const [lightboxAsset, setLightboxAsset] = useState<VisualAsset | null>(null);

  // Calculator state seeded from project PDF values
  const [estUnits, setEstUnits] = useState<number>(0);
  const [estSellableM2, setEstSellableM2] = useState<number>(0);

  useEffect(() => {
    if (!project) return;
    setActiveTab('specs');
    setLightboxAsset(null);
    setEstUnits(project.housingUnits ?? 250);
    const defaultArea =
      project.approvedAreas.totalResidentialM2 ??
      (project.approvedAreas.vipM2 || project.approvedAreas.visM2
        ? (project.approvedAreas.vipM2 ?? 0) +
          (project.approvedAreas.visM2 ?? 0) +
          (project.approvedAreas.otherResidentialM2 ?? 0) +
          (project.approvedAreas.commercialM2 ?? 0)
        : project.areaBreakdown?.find((a) => a.label.es === 'Área Útil')?.areaM2 ??
          Math.round(project.reportedTotalAreaM2 * 0.5));
    setEstSellableM2(defaultArea);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxAsset) setLightboxAsset(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, lightboxAsset, onClose]);

  if (!project) return null;

  const totalUSD = copMillionsToUSD(project.totalPriceMM, trm);
  const unitPriceCOP = project.pricePerM2COP ?? project.computedPricePerM2COP;
  const unitPriceUSD = copToUSD(unitPriceCOP, trm);

  const calcResult = calculateDeveloperReference({
    totalPriceMM: project.totalPriceMM,
    reportedAreaM2: project.reportedTotalAreaM2,
    estimatedUnits: estUnits,
    estimatedSellableM2: estSellableM2,
    trm,
  });

  const handleRestoreDefaults = () => {
    setEstUnits(project.housingUnits ?? 250);
    const defaultArea =
      project.approvedAreas.totalResidentialM2 ??
      (project.approvedAreas.vipM2 || project.approvedAreas.visM2
        ? (project.approvedAreas.vipM2 ?? 0) +
          (project.approvedAreas.visM2 ?? 0) +
          (project.approvedAreas.otherResidentialM2 ?? 0) +
          (project.approvedAreas.commercialM2 ?? 0)
        : project.areaBreakdown?.find((a) => a.label.es === 'Área Útil')?.areaM2 ??
          Math.round(project.reportedTotalAreaM2 * 0.5));
    setEstSellableM2(defaultArea);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      data-testid="project-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">{project.municipality}</span>
              <span aria-hidden="true">·</span>
              <span>{project.locationLabel[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">PDF {project.pdfPagesRef}</span>
            </div>
            <h2
              id="detail-modal-title"
              className="mt-1 font-display text-xl font-bold text-slate-900"
            >
              {project.name[lang]}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modalClose}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="px-6 pt-3 border-b border-slate-200 bg-slate-50 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('specs')}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold border-b-2 rounded-t-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'specs'
                ? 'bg-white border-teal-700 text-teal-800'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.modalTabSpecs}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('visuals')}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold border-b-2 rounded-t-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'visuals'
                ? 'bg-white border-teal-700 text-teal-800'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {t.modalTabVisuals} ({project.visuals.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('calculator')}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold border-b-2 rounded-t-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'calculator'
                ? 'bg-white border-teal-700 text-teal-800'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.modalTabCalculator}</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'specs' && (
            <div className="space-y-6">
              {/* Top Key Summary Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                  <p className="text-[11px] text-slate-500">{t.cardAreaLabel}</p>
                  <p className="font-mono-tabular text-base font-semibold text-slate-900 mt-0.5">
                    {formatAreaM2(project.reportedTotalAreaM2, lang)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">{t.cardUnitsLabel}</p>
                  <p className="font-mono-tabular text-base font-semibold text-slate-900 mt-0.5">
                    {project.housingUnits !== null
                      ? `${project.housingUnits} ${lang === 'es' ? 'udds' : 'units'}`
                      : lang === 'es'
                      ? 'Norma libre'
                      : 'Free index'}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">{t.tablePriceM2}</p>
                  <p className="font-mono-tabular text-base font-semibold text-slate-900 mt-0.5">
                    {formatCOPFull(unitPriceCOP, lang)}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-slate-500">
                    {formatUSD(unitPriceUSD, 0)} / m²
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">{t.tableTotalPrice}</p>
                  <p className="font-mono-tabular text-base font-semibold text-teal-800 mt-0.5">
                    {formatCOPMillions(project.totalPriceMM, lang)}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-slate-500">
                    {formatUSD(totalUSD, 0)}
                  </p>
                </div>
              </div>

              {/* Price Notes */}
              {project.priceNotes && (
                <p className="text-xs font-medium text-slate-700">
                  {project.priceNotes[lang]}
                </p>
              )}

              {/* Audit Discrepancy Callout */}
              {project.auditDiscrepancyNote && (
                <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl flex items-start gap-3">
                  <AlertTriangle
                    className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-amber-900">
                      {t.modalAuditCalloutTitle}
                    </p>
                    <p className="mt-1 text-xs text-amber-900/90 leading-relaxed">
                      {project.auditDiscrepancyNote[lang]}
                    </p>
                  </div>
                </div>
              )}

              {/* Sub-lots breakdown */}
              {project.subLots && project.subLots.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-slate-900 mb-2.5">
                    {t.modalSubLotsTitle}
                  </h3>
                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <tr>
                          <th className="py-2 px-3 font-semibold">
                            {lang === 'es' ? 'Sub-lote' : 'Sub-lot'}
                          </th>
                          <th className="py-2 px-3 font-semibold text-right">
                            {lang === 'es' ? 'Área' : 'Area'}
                          </th>
                          <th className="py-2 px-3 font-semibold">
                            {lang === 'es' ? 'Clasificación / Nota' : 'Classification / Note'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {project.subLots.map((lot) => (
                          <tr key={lot.label.es}>
                            <td className="py-2 px-3 font-medium text-slate-900">
                              {lot.label[lang]}
                            </td>
                            <td className="py-2 px-3 text-right font-mono-tabular text-slate-800">
                              {formatAreaM2(lot.areaM2, lang)}
                            </td>
                            <td className="py-2 px-3 text-slate-600">
                              {lot.soilType?.[lang] ?? lot.notes?.[lang] ?? '—'}
                              {lot.priceMM && (
                                <span className="block font-mono-tabular text-[11px] text-slate-500">
                                  {formatCOPMillions(lot.priceMM, lang)} ·{' '}
                                  {formatUSD(copMillionsToUSD(lot.priceMM, trm), 0)}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Urban Area Breakdown (Condina-Cuba) */}
              {project.areaBreakdown && project.areaBreakdown.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-slate-900 mb-2.5">
                    {t.modalBreakdownTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.areaBreakdown.map((item) => (
                      <div
                        key={item.label.es}
                        className="flex items-center justify-between px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                      >
                        <span className="text-slate-700">{item.label[lang]}</span>
                        <span className="font-mono-tabular font-semibold text-slate-900">
                          {formatAreaM2(item.areaM2, lang)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Approved Areas */}
              {(project.approvedAreas.vipM2 ||
                project.approvedAreas.visM2 ||
                project.approvedAreas.otherResidentialM2 ||
                project.approvedAreas.totalResidentialM2 ||
                project.approvedAreas.commercialM2) && (
                <div>
                  <h3 className="text-xs font-semibold text-slate-900 mb-2.5">
                    {t.modalApprovedAreasTitle}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    {project.approvedAreas.vipM2 && (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                        <span className="text-slate-500 block">VIP</span>
                        <span className="font-mono-tabular font-semibold text-slate-900">
                          {formatAreaM2(project.approvedAreas.vipM2, lang)}
                        </span>
                      </div>
                    )}
                    {project.approvedAreas.visM2 && (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                        <span className="text-slate-500 block">VIS</span>
                        <span className="font-mono-tabular font-semibold text-slate-900">
                          {formatAreaM2(project.approvedAreas.visM2, lang)}
                        </span>
                      </div>
                    )}
                    {project.approvedAreas.otherResidentialM2 && (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                        <span className="text-slate-500 block">
                          {lang === 'es' ? 'Otras' : 'Other'}
                        </span>
                        <span className="font-mono-tabular font-semibold text-slate-900">
                          {formatAreaM2(project.approvedAreas.otherResidentialM2, lang)}
                        </span>
                      </div>
                    )}
                    {project.approvedAreas.totalResidentialM2 && (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                        <span className="text-slate-500 block">
                          {lang === 'es' ? 'Uso Residencial' : 'Residential Use'}
                        </span>
                        <span className="font-mono-tabular font-semibold text-slate-900">
                          {formatAreaM2(project.approvedAreas.totalResidentialM2, lang)}
                        </span>
                      </div>
                    )}
                    {project.approvedAreas.commercialM2 && (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                        <span className="text-slate-500 block">
                          {lang === 'es' ? 'Comercio / Servicios' : 'Commercial'}
                        </span>
                        <span className="font-mono-tabular font-semibold text-slate-900">
                          {formatAreaM2(project.approvedAreas.commercialM2, lang)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Normative Bullets */}
              <div>
                <h3 className="text-xs font-semibold text-slate-900 mb-2">
                  {t.modalNormativeTitle}
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-5">
                  {project.normativeDetails.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Topography & Utilities */}
              {(project.topographyNotes || project.utilitiesNotes) && (
                <div className="pt-4 border-t border-slate-200">
                  <h3 className="text-xs font-semibold text-slate-900 mb-1.5">
                    {t.modalTopographyTitle}
                  </h3>
                  {project.topographyNotes && (
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {project.topographyNotes[lang]}
                    </p>
                  )}
                  {project.utilitiesNotes && (
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {project.utilitiesNotes[lang]}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'visuals' && (
            <div>
              {project.visuals.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.visuals.map((asset) => (
                    <div
                      key={asset.id}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col"
                    >
                      <div
                        className={`relative aspect-[16/10] overflow-hidden ${
                          asset.kind === 'topography' || asset.kind === 'pending-lot'
                            ? 'bg-white'
                            : 'bg-slate-100'
                        }`}
                      >
                        {asset.kind === 'pending-lot' ? (
                          <PendingLotDrawing
                            lang={lang}
                            lotLabel={project.shortName}
                            variant="modal"
                          />
                        ) : (
                          <img
                            src={asset.src}
                            alt={asset.title[lang]}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full ${
                              asset.kind === 'topography'
                                ? 'object-contain p-2'
                                : 'object-cover'
                            }`}
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setLightboxAsset(asset)}
                          aria-label={`${t.modalZoomVisual}: ${asset.title[lang]}`}
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900/85 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.modalZoomVisual}</span>
                        </button>
                      </div>
                      <div className="p-3.5 bg-white border-t border-slate-200">
                        {asset.isPendingPlaceholder && (
                          <p className="text-[11px] font-semibold text-amber-800 mb-1">
                            {lang === 'es'
                              ? 'Imagen pendiente · Esquema referencial (no incluida en PDF)'
                              : 'Image pending · Reference outline (not in source PDF)'}
                          </p>
                        )}
                        <p className="text-xs font-semibold text-slate-900">
                          {asset.title[lang]}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1">
                          {asset.caption[lang]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 px-6 border border-dashed border-slate-300 rounded-xl text-center bg-slate-50/70">
                  <ImageIcon
                    className="w-10 h-10 text-slate-400 mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold text-slate-900">
                    {t.modalNoVisualsTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 max-w-md mx-auto">
                    {t.modalNoVisualsBody}
                  </p>
                  <a
                    href={buildProjectWhatsAppUrl(project, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.cardSelectLeadBtn}</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {activeTab === 'calculator' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {t.calcTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 max-w-2xl">
                    {t.calcDisclaimer}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRestoreDefaults}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.calcUsePdfDefaults}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <div>
                  <label
                    htmlFor="calc-units-input"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t.calcInputUnits}
                  </label>
                  <input
                    id="calc-units-input"
                    type="number"
                    min={1}
                    max={10000}
                    value={estUnits}
                    onChange={(e) => setEstUnits(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-sm font-mono-tabular text-slate-900 bg-white border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label
                    htmlFor="calc-area-input"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t.calcInputSellableM2}
                  </label>
                  <input
                    id="calc-area-input"
                    type="number"
                    min={1}
                    max={500000}
                    value={estSellableM2}
                    onChange={(e) =>
                      setEstSellableM2(Math.max(0, Number(e.target.value)))
                    }
                    className="w-full px-3 py-2 text-sm font-mono-tabular text-slate-900 bg-white border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 border border-slate-200 rounded-xl bg-white">
                  <p className="text-xs text-slate-500">{t.calcResultPerUnit}</p>
                  <p
                    data-testid="calc-per-unit"
                    className="mt-1.5 font-mono-tabular text-lg font-semibold text-teal-800"
                  >
                    {calcResult.landCostPerUnitCOP !== null
                      ? formatCOPFull(calcResult.landCostPerUnitCOP, lang)
                      : '—'}
                  </p>
                  <p className="font-mono-tabular text-xs text-slate-500 mt-0.5">
                    {calcResult.landCostPerUnitUSD !== null
                      ? `${formatUSD(calcResult.landCostPerUnitUSD, 0)} / ${
                          lang === 'es' ? 'udd' : 'unit'
                        }`
                      : '—'}
                  </p>
                </div>

                <div className="p-4 border border-slate-200 rounded-xl bg-white">
                  <p className="text-xs text-slate-500">{t.calcResultPerSellableM2}</p>
                  <p
                    data-testid="calc-per-m2"
                    className="mt-1.5 font-mono-tabular text-lg font-semibold text-slate-900"
                  >
                    {calcResult.landCostPerSellableM2COP !== null
                      ? formatCOPFull(calcResult.landCostPerSellableM2COP, lang)
                      : '—'}
                  </p>
                  <p className="font-mono-tabular text-xs text-slate-500 mt-0.5">
                    {calcResult.landCostPerSellableM2USD !== null
                      ? `${formatUSD(calcResult.landCostPerSellableM2USD, 0)} / m²`
                      : '—'}
                  </p>
                </div>

                <div className="p-4 border border-slate-200 rounded-xl bg-white">
                  <p className="text-xs text-slate-500">{t.calcResultImpliedRatio}</p>
                  <p className="mt-1.5 font-mono-tabular text-lg font-semibold text-slate-900">
                    {calcResult.impliedSellableRatioPct !== null
                      ? `${calcResult.impliedSellableRatioPct.toFixed(1)}%`
                      : '—'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {lang === 'es' ? 'Sobre área reportada' : 'Over reported lot area'} (
                    {formatAreaM2(project.reportedTotalAreaM2, lang)})
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            {lang === 'es' ? 'Precio base PDF:' : 'PDF base price:'}{' '}
            <strong className="font-mono-tabular text-slate-900">
              {formatCOPMillions(project.totalPriceMM, lang)}
            </strong>{' '}
            <span className="font-mono-tabular text-slate-500">
              ({formatUSD(totalUSD, 0)})
            </span>
          </span>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              {t.modalClose}
            </button>
            <a
              href={buildProjectWhatsAppUrl(project, lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.cardSelectLeadBtn}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox for PDF Visuals */}
      {lightboxAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxAsset.title[lang]}
          className="fixed inset-0 z-60 bg-slate-950/90 flex flex-col items-center justify-center p-4"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxAsset(null);
          }}
        >
          <div
            className="w-full max-w-5xl flex items-center justify-between text-white mb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-sm font-semibold">{lightboxAsset.title[lang]}</p>
              <p className="text-xs text-slate-300">{lightboxAsset.caption[lang]}</p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxAsset(null)}
              aria-label={t.modalClose}
              className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {lightboxAsset.kind === 'pending-lot' ? (
            <div
              className="w-full max-w-3xl aspect-[16/10]"
              onClick={(e) => e.stopPropagation()}
            >
              <PendingLotDrawing
                lang={lang}
                lotLabel={project.shortName}
                variant="lightbox"
              />
            </div>
          ) : (
            <img
              src={lightboxAsset.src}
              alt={lightboxAsset.title[lang]}
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-full object-contain rounded-lg border border-white/15 bg-black"
            />
          )}
        </div>
      )}
    </div>
  );
}
