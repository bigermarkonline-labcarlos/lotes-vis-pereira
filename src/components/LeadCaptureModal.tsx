import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, FileCheck2, MessageCircle, Send, X } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { LandProject, Language, LeadSubmission } from '../types/project';
import {
  buildLeadWhatsAppUrl,
  buildPortfolioWhatsAppUrl,
  WHATSAPP_NUMBER_DISPLAY,
} from '../utils/whatsapp';

interface LeadFormProps {
  idPrefix: string;
  projects: LandProject[];
  preselectedIds: string[];
  lang: Language;
  t: Translations;
  onSubmitLead: (submission: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}

function LeadForm({
  idPrefix,
  projects,
  preselectedIds,
  lang,
  t,
  onSubmitLead,
}: LeadFormProps) {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [requestType, setRequestType] = useState<
    'dossier' | 'topography' | 'visit' | 'negotiation'
  >('dossier');
  const [selectedProjectIds, setSelectedProjectIds] =
    useState<string[]>(preselectedIds);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<Omit<
    LeadSubmission,
    'id' | 'createdAt'
  > | null>(null);

  useEffect(() => {
    setSelectedProjectIds(preselectedIds);
  }, [preselectedIds]);

  const toggleProject = (id: string) => {
    setSelectedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (
      !fullName.trim() ||
      !company.trim() ||
      !emailValid ||
      selectedProjectIds.length === 0
    ) {
      setErrorMsg(t.leadValidationError);
      return;
    }

    setErrorMsg(null);
    const payload: Omit<LeadSubmission, 'id' | 'createdAt'> = {
      fullName: fullName.trim(),
      company: company.trim(),
      role: role.trim(),
      email: email.trim(),
      phone: phone.trim(),
      requestType,
      selectedProjectIds,
      message: message.trim(),
    };

    onSubmitLead(payload);
    setSubmittedData(payload);

    const selectedNames = projects
      .filter((project) => selectedProjectIds.includes(project.id))
      .map((project) => project.name[lang]);
    const whatsappUrl = buildLeadWhatsAppUrl({
      fullName: payload.fullName,
      company: payload.company,
      role: payload.role,
      email: payload.email,
      phone: payload.phone,
      requestTypeLabel: t.requestTypes[payload.requestType],
      projectNames: selectedNames,
      message: payload.message,
      lang,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (submittedData) {
    const selectedNames = projects
      .filter((p) => submittedData.selectedProjectIds.includes(p.id))
      .map((p) => p.name[lang]);

    return (
      <div
        data-testid="lead-success-panel"
        className="p-6 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h4 className="font-display text-base font-semibold text-emerald-950">
              {t.leadSuccessTitle}
            </h4>
            <p className="text-xs text-emerald-900 mt-1">{t.leadSuccessBody}</p>
          </div>
        </div>

        <div className="p-4 bg-white border border-emerald-200 rounded-lg text-xs space-y-1.5 text-slate-700">
          <p>
            <strong>{t.leadFieldName}:</strong> {submittedData.fullName} (
            {submittedData.company})
          </p>
          <p>
            <strong>{t.leadFieldEmail}:</strong> {submittedData.email}
          </p>
          <p>
            <strong>{t.leadFieldRequestType}:</strong>{' '}
            {t.requestTypes[submittedData.requestType]}
          </p>
          <div>
            <strong>{t.leadFieldProjects}:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">
              {selectedNames.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={buildLeadWhatsAppUrl({
              fullName: submittedData.fullName,
              company: submittedData.company,
              role: submittedData.role,
              email: submittedData.email,
              phone: submittedData.phone,
              requestTypeLabel: t.requestTypes[submittedData.requestType],
              projectNames: selectedNames,
              message: submittedData.message,
              lang,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lang === 'es'
                ? `Enviar por WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`
                : `Send via WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`}
            </span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setMessage('');
            }}
            className="px-4 py-2 text-xs font-semibold text-teal-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            {t.leadNewInquiryBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errorMsg && (
        <div
          role="alert"
          className="p-3 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor={`${idPrefix}-lead-name`}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            {t.leadFieldName} *
          </label>
          <input
            id={`${idPrefix}-lead-name`}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-lead-company`}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            {t.leadFieldCompany} *
          </label>
          <input
            id={`${idPrefix}-lead-company`}
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-lead-role`}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            {t.leadFieldRole}
          </label>
          <input
            id={`${idPrefix}-lead-role`}
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-lead-email`}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            {t.leadFieldEmail} *
          </label>
          <input
            id={`${idPrefix}-lead-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-lead-phone`}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            {t.leadFieldPhone}
          </label>
          <input
            id={`${idPrefix}-lead-phone`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-lead-type`}
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            {t.leadFieldRequestType}
          </label>
          <select
            id={`${idPrefix}-lead-type`}
            value={requestType}
            onChange={(e) =>
              setRequestType(
                e.target.value as 'dossier' | 'topography' | 'visit' | 'negotiation'
              )
            }
            className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
          >
            <option value="dossier">{t.requestTypes.dossier}</option>
            <option value="topography">{t.requestTypes.topography}</option>
            <option value="visit">{t.requestTypes.visit}</option>
            <option value="negotiation">{t.requestTypes.negotiation}</option>
          </select>
        </div>
      </div>

      {/* Project Multi-Selector */}
      <fieldset>
        <legend className="block text-xs font-semibold text-slate-700 mb-2">
          {t.leadFieldProjects} *
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {projects.map((p) => {
            const checked = selectedProjectIds.includes(p.id);
            return (
              <label
                key={p.id}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                  checked
                    ? 'bg-teal-50/70 border-teal-600 text-slate-900 font-medium'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleProject(p.id)}
                  className="rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                />
                <span className="truncate">{p.name[lang]}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label
          htmlFor={`${idPrefix}-lead-message`}
          className="block text-xs font-semibold text-slate-700 mb-1"
        >
          {t.leadFieldMessage}
        </label>
        <textarea
          id={`${idPrefix}-lead-message`}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={buildPortfolioWhatsAppUrl(lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-teal-800 bg-white border border-teal-200 hover:bg-teal-50 rounded-lg transition-colors"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
        </a>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{t.leadSubmitBtn}</span>
        </button>
      </div>
    </form>
  );
}

interface LeadCaptureModalProps {
  isOpen: boolean;
  projects: LandProject[];
  preselectedIds: string[];
  lang: Language;
  t: Translations;
  onClose: () => void;
  onSubmitLead: (submission: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}

export function LeadCaptureModal({
  isOpen,
  projects,
  preselectedIds,
  lang,
  t,
  onClose,
  onSubmitLead,
}: LeadCaptureModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      data-testid="lead-capture-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <h2
              id="lead-modal-title"
              className="font-display text-lg font-bold text-slate-900"
            >
              {t.leadModalTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600">{t.leadModalSubtitle}</p>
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

        <div className="p-6 overflow-y-auto">
          <LeadForm
            idPrefix="modal"
            projects={projects}
            preselectedIds={preselectedIds}
            lang={lang}
            t={t}
            onSubmitLead={onSubmitLead}
          />
        </div>
      </div>
    </div>
  );
}

interface LeadCaptureSectionProps {
  projects: LandProject[];
  submissions: LeadSubmission[];
  lang: Language;
  t: Translations;
  onSubmitLead: (submission: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}

export function LeadCaptureSection({
  projects,
  submissions,
  lang,
  t,
  onSubmitLead,
}: LeadCaptureSectionProps) {
  return (
    <section
      id="b2b-lead-section"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            {t.leadSectionTitle}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {t.leadSectionSubtitle}
          </p>

          <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">
              {lang === 'es'
                ? 'Documentación disponible por predio:'
                : 'Available documentation per site:'}
            </p>
            <ul className="space-y-1.5 list-disc pl-4">
              <li>
                {lang === 'es'
                  ? 'Levantamientos topográficos y delimitaciones UAU (Condina / Bella Vista).'
                  : 'Topographic surveys and UAU boundary files (Condina / Bella Vista).'}
              </li>
              <li>
                {lang === 'es'
                  ? 'Resoluciones de Plan Parcial, licencias de urbanismo vigentes y factibilidad.'
                  : 'Partial Plan decrees, active urbanism licenses, and utility letters.'}
              </li>
              <li>
                {lang === 'es'
                  ? 'Validación de cabida y auditoría de linderos en curaduría.'
                  : 'Boundary verification and curaduría regulatory audit.'}
              </li>
            </ul>
          </div>

          {submissions.length > 0 && (
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 mb-2">
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  {t.leadRecentCount}: {submissions.length}
                </span>
              </div>
              <div className="space-y-2">
                {submissions.slice(0, 3).map((sub) => (
                  <div
                    key={sub.id}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700"
                  >
                    <div className="font-semibold text-slate-900">
                      {sub.company} · {sub.fullName}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {t.requestTypes[sub.requestType]} · {sub.selectedProjectIds.length}{' '}
                      {lang === 'es' ? 'lote(s)' : 'lot(s)'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <LeadForm
            idPrefix="inline"
            projects={projects}
            preselectedIds={[projects[0]?.id ?? 'condina-pereira']}
            lang={lang}
            t={t}
            onSubmitLead={onSubmitLead}
          />
        </div>
      </div>
    </section>
  );
}
