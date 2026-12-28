import { ProjectCategory, ProjectItem } from '../data/portfolioData';

export interface ContactFormInput {
  fullName: string;
  email: string;
  organization: string;
  projectType: string;
  budgetOrTimeline: string;
  message: string;
}

export interface ContactFormValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface CommercialInquiryTicket {
  ticketId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  organization: string;
  projectType: string;
  budgetOrTimeline: string;
  message: string;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  searchQuery: string
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      category === 'all' || project.categories.includes(category);

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      project.title,
      project.genre,
      project.clientOrPartner,
      project.shortSummary,
      project.fullDescription,
      project.year,
      ...project.platforms,
      ...project.rolesCovered
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getCategoryCounts(
  projects: ProjectItem[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    all: projects.length,
    'tvc-propios': 0,
    'pc-consolas': 0,
    moviles: 0,
    educativos: 0
  };

  for (const project of projects) {
    for (const cat of project.categories) {
      if (cat !== 'all' && cat in counts) {
        counts[cat] += 1;
      }
    }
  }

  return counts;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  input: ContactFormInput
): ContactFormValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  const name = input.fullName.trim();
  const email = input.email.trim();
  const org = input.organization.trim();
  const type = input.projectType.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.fullName = 'Ingresá tu nombre completo (mínimo 2 caracteres).';
  }

  if (!email) {
    errors.email = 'Ingresá un correo electrónico de contacto.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Ingresá un formato de correo electrónico válido (ej. nombre@entidad.com).';
  }

  if (org.length < 2) {
    errors.organization = 'Indicá tu organización, institución, estudio o proyecto.';
  }

  if (!type) {
    errors.projectType = 'Seleccioná el tipo de consulta o servicio.';
  }

  if (message.length < 15) {
    errors.message = 'Describí brevemente tu proyecto o consulta (mínimo 15 caracteres).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function createInquiryTicket(
  input: ContactFormInput,
  timestampMs: number
): CommercialInquiryTicket {
  const shortHash = String(timestampMs % 10000).padStart(4, '0');
  const dateIso = new Date(timestampMs).toLocaleDateString('es-AR', {
    year: 'numeric',
    month: 'short',
    day: '2-digit'
  });

  return {
    ticketId: `TVC-${shortHash}`,
    submittedAt: dateIso,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    organization: input.organization.trim(),
    projectType: input.projectType.trim(),
    budgetOrTimeline: input.budgetOrTimeline.trim() || 'A definir en reunión inicial',
    message: input.message.trim()
  };
}
