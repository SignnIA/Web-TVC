import { ProjectCategory, TvcProject } from '../data/tvcData';

export interface ContactFormValues {
  name: string;
  organization: string;
  email: string;
  phone: string;
  projectType: string;
  customProjectType?: string;
  budgetRange: string;
  customBudgetRange?: string;
  message: string;
}

export interface ContactFormValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function isOtherOption(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return normalized === 'otro' || normalized === 'other';
}

export function resolveSelectedOption(
  selected: string,
  customValue?: string
): string {
  if (isOtherOption(selected)) {
    const trimmed = (customValue || '').trim();
    return trimmed ? `${selected}: ${trimmed}` : selected;
  }
  return selected;
}

export function filterProjects(
  projects: TvcProject[],
  category: ProjectCategory,
  searchQuery: string = ''
): TvcProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const projectCategories = project.categories ?? [project.category];
    const matchesCategory =
      category === 'all' || projectCategories.includes(category);
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const searchableText = [
      project.code,
      project.title,
      project.year,
      project.genreLabel,
      project.client,
      project.summary,
      project.objective,
      ...project.platforms,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getCategoryCounts(
  projects: TvcProject[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    all: projects.length,
    educativo: 0,
    instalaciones: 0,
    'ip-original': 0,
    advergame: 0,
  };

  for (const project of projects) {
    const projectCategories = project.categories ?? [project.category];
    for (const cat of projectCategories) {
      counts[cat] = (counts[cat] || 0) + 1;
    }
  }

  return counts;
}

export function validateContactForm(
  values: ContactFormValues,
  lang: 'es' | 'en' = 'es'
): ContactFormValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name =
      lang === 'en'
        ? 'Please enter your full name (minimum 2 characters).'
        : 'Ingresá tu nombre completo (mínimo 2 caracteres).';
  }

  if (!values.organization || values.organization.trim().length < 2) {
    errors.organization =
      lang === 'en'
        ? 'Please indicate your institution, brand, or studio.'
        : 'Indicá la institución, marca o estudio.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email || !emailRegex.test(values.email.trim())) {
    errors.email =
      lang === 'en'
        ? 'Please enter a valid email address (e.g. contact@organization.com).'
        : 'Ingresá un correo electrónico válido (ej. contacto@institucion.gob.ar).';
  }

  if (!values.projectType || values.projectType.trim().length === 0) {
    errors.projectType =
      lang === 'en'
        ? 'Please select the required experience or service type.'
        : 'Seleccioná el tipo de experiencia o servicio requerido.';
  } else if (
    isOtherOption(values.projectType) &&
    (!values.customProjectType || values.customProjectType.trim().length < 2)
  ) {
    errors.customProjectType =
      lang === 'en'
        ? 'Please specify your custom development line.'
        : 'Especificá cuál es la otra línea de desarrollo.';
  }

  if (
    isOtherOption(values.budgetRange) &&
    (!values.customBudgetRange || values.customBudgetRange.trim().length < 2)
  ) {
    errors.customBudgetRange =
      lang === 'en'
        ? 'Please specify your target platform or scale.'
        : 'Especificá cuál es la otra plataforma o escala.';
  }

  if (!values.message || values.message.trim().length < 15) {
    errors.message =
      lang === 'en'
        ? 'Briefly describe your project objective (minimum 15 characters).'
        : 'Contanos brevemente el objetivo del proyecto (mínimo 15 caracteres).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export const TVC_CONTACT_EMAIL = 'info@tvcgames.com';

export function buildInquiryMailtoUrl(
  values: ContactFormValues,
  lang: 'es' | 'en' = 'es'
): string {
  const resolvedProjectType = resolveSelectedOption(
    values.projectType,
    values.customProjectType
  );
  const resolvedBudgetRange = resolveSelectedOption(
    values.budgetRange,
    values.customBudgetRange
  );

  const subject =
    lang === 'en'
      ? `[TVC Games] Inquiry: ${resolvedProjectType} — ${values.organization.trim()}`
      : `[TVC Games] Consulta: ${resolvedProjectType} — ${values.organization.trim()}`;

  const bodyLines =
    lang === 'en'
      ? [
          `Name: ${values.name.trim()}`,
          `Organization / Brand / Studio: ${values.organization.trim()}`,
          `Contact Email: ${values.email.trim()}`,
          values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
          `Development Line: ${resolvedProjectType}`,
          `Scale / Platform: ${resolvedBudgetRange}`,
          '',
          'Message / Project Objective:',
          values.message.trim(),
        ].filter((line): line is string => line !== null)
      : [
          `Nombre: ${values.name.trim()}`,
          `Organización / Marca / Estudio: ${values.organization.trim()}`,
          `Email de contacto: ${values.email.trim()}`,
          values.phone.trim() ? `Teléfono: ${values.phone.trim()}` : null,
          `Línea de desarrollo: ${resolvedProjectType}`,
          `Escala / Plataforma: ${resolvedBudgetRange}`,
          '',
          'Mensaje / Objetivo del proyecto:',
          values.message.trim(),
        ].filter((line): line is string => line !== null);

  return `mailto:${TVC_CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}
