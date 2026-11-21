import { LandProject, Language } from '../types/project';

export const WHATSAPP_NUMBER_DISPLAY = '+57 312 297 7712';
export const WHATSAPP_DIGITS = '573122977712';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export function buildPortfolioWhatsAppUrl(lang: Language): string {
  const msg =
    lang === 'es'
      ? 'Hola, estoy interesado en recibir el dossier técnico del portafolio de lotes VIS en Pereira y Dosquebradas.'
      : 'Hello, I am interested in receiving the technical dossier for the VIS land portfolio in Pereira and Dosquebradas.';
  return buildWhatsAppUrl(msg);
}

export function buildProjectWhatsAppUrl(
  project: Pick<LandProject, 'name' | 'reportedTotalAreaM2' | 'totalPriceMM'>,
  lang: Language
): string {
  const msg =
    lang === 'es'
      ? `Hola, solicito información y dossier técnico del predio: ${project.name.es} (${project.reportedTotalAreaM2.toLocaleString('es-CO')} m² · $${project.totalPriceMM.toLocaleString('es-CO')} MM COP).`
      : `Hello, I would like to request the technical dossier for: ${project.name.en} (${project.reportedTotalAreaM2.toLocaleString('en-US')} m² · $${project.totalPriceMM.toLocaleString('en-US')}M COP).`;
  return buildWhatsAppUrl(msg);
}

export function buildLeadWhatsAppUrl(params: {
  fullName: string;
  company: string;
  role?: string;
  email: string;
  phone?: string;
  requestTypeLabel: string;
  projectNames: string[];
  message?: string;
  lang: Language;
}): string {
  const lines =
    params.lang === 'es'
      ? [
          `Hola, solicito atención técnica B2B:`,
          `• Nombre: ${params.fullName}`,
          `• Empresa: ${params.company}`,
          params.role ? `• Cargo: ${params.role}` : null,
          `• Correo: ${params.email}`,
          params.phone ? `• Teléfono: ${params.phone}` : null,
          `• Tipo de solicitud: ${params.requestTypeLabel}`,
          `• Predios de interés: ${params.projectNames.join(', ')}`,
          params.message ? `• Notas: ${params.message}` : null,
        ]
      : [
          `Hello, I am submitting a B2B technical request:`,
          `• Name: ${params.fullName}`,
          `• Company: ${params.company}`,
          params.role ? `• Role: ${params.role}` : null,
          `• Email: ${params.email}`,
          params.phone ? `• Phone: ${params.phone}` : null,
          `• Request type: ${params.requestTypeLabel}`,
          `• Selected sites: ${params.projectNames.join(', ')}`,
          params.message ? `• Notes: ${params.message}` : null,
        ];

  return buildWhatsAppUrl(lines.filter(Boolean).join('\n'));
}
