import React, { useState, useEffect } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  FileText,
  MapPin
} from 'lucide-react';
import {
  ContactFormInput,
  CommercialInquiryTicket,
  validateContactForm,
  createInquiryTicket
} from '../utils/portfolioLogic';
import { TvcLogo } from './TvcLogo';

interface ContactAndFooterProps {
  prefilledProjectType?: string;
}

const PROJECT_TYPE_OPTIONS = [
  'Desarrollo de Videojuego a Medida (PC / Consolas / Móvil)',
  'Videojuego Educativo / Institucional (Sector Público / Museos)',
  'Co-Desarrollo / Arte 2D & 3D / Diseño Sonoro',
  'Solicitar Demo Jugable — Por el Campo',
  'Consulta de Publisher / Incubación / Inversión',
  'Prensa, Charlas o Mesa Panel en Tucumán'
];

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({
  prefilledProjectType
}) => {
  const [formData, setFormData] = useState<ContactFormInput>({
    fullName: '',
    email: '',
    organization: '',
    projectType: PROJECT_TYPE_OPTIONS[0],
    budgetOrTimeline: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedTickets, setSubmittedTickets] = useState<CommercialInquiryTicket[]>([]);
  const [latestTicket, setLatestTicket] = useState<CommercialInquiryTicket | null>(null);

  useEffect(() => {
    if (prefilledProjectType) {
      setFormData((prev) => ({
        ...prev,
        projectType: prefilledProjectType,
        message:
          prev.message ||
          `Hola equipo de TVC, nos interesa conversar sobre: ${prefilledProjectType}.`
      }));
      setLatestTicket(null);
    }
  }, [prefilledProjectType]);

  const handleChange = (
    field: keyof ContactFormInput,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const ticket = createInquiryTicket(formData, Date.now());
    setLatestTicket(ticket);
    setSubmittedTickets((prev) => [ticket, ...prev]);
  };

  const handleResetNewInquiry = () => {
    setLatestTicket(null);
    setFormData({
      fullName: '',
      email: '',
      organization: '',
      projectType: PROJECT_TYPE_OPTIONS[0],
      budgetOrTimeline: '',
      message: ''
    });
    setErrors({});
  };

  return (
    <>
      <section
        id="contacto"
        className="py-16 lg:py-24 border-b border-[#0D1612]/10 dark:border-white/10"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Commercial Contact Channels */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="text-xs sm:text-sm font-semibold text-[#03B16C] dark:text-[#07C845] mb-2">
                  05. Contacto Comercial & Institucional
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0D1612] dark:text-white tracking-tight text-balance mb-4">
                  Impulsemos tu próximo videojuego o proyecto interactivo.
                </h2>
                <p className="text-sm sm:text-base text-[#33473E] dark:text-[#B8CCC2] leading-relaxed">
                  Ya sea que representes a una institución pública buscando un videojuego educativo,
                  un publisher interesado en nuestras IPs o un estudio que requiera co-desarrollo,
                  nuestro equipo cooperativo está listo para colaborar.
                </p>
              </div>

              {/* Direct Contact Cards */}
              <div className="space-y-3.5">
                <a
                  href="mailto:vjtuc.coop@gmail.com"
                  className="rounded-xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] hover:border-[#03B16C] dark:hover:border-[#07C845] p-4 flex items-center justify-between gap-4 transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#03B16C]/10 dark:bg-[#03B16C]/20 text-[#03B16C] dark:text-[#07C845] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-[#5A7065] dark:text-[#8FA89C]">
                        Correo Oficial de la Cooperativa
                      </div>
                      <div className="font-mono-num text-sm sm:text-base font-semibold text-[#0D1612] dark:text-white group-hover:text-[#03B16C] dark:group-hover:text-[#07C845] transition-colors">
                        vjtuc.coop@gmail.com
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#5A7065] group-hover:text-[#03B16C]" />
                </a>

                <a
                  href="https://www.instagram.com/tvc.coop/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] hover:border-[#03B16C] dark:hover:border-[#07C845] p-4 flex items-center justify-between gap-4 transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#5D117B]/10 dark:bg-[#5D117B]/25 text-[#5D117B] dark:text-[#07C8B2] flex items-center justify-center shrink-0 font-display font-bold text-sm">
                      IG
                    </div>
                    <div>
                      <div className="text-xs text-[#5A7065] dark:text-[#8FA89C]">
                        Instagram Oficial & Novedades
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-[#0D1612] dark:text-white group-hover:text-[#03B16C] dark:group-hover:text-[#07C845] transition-colors">
                        @tvc.coop
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#5A7065] group-hover:text-[#03B16C]" />
                </a>

                <div className="rounded-xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#07C8B2]/10 dark:bg-[#07C8B2]/20 text-[#03B16C] dark:text-[#07C8B2] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#5A7065] dark:text-[#8FA89C]">
                      Sede & Provincia
                    </div>
                    <div className="text-sm font-semibold text-[#0D1612] dark:text-white">
                      San Miguel de Tucumán, Tucumán, Argentina
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Dossiers Box */}
              <div className="rounded-xl border border-[#0D1612]/12 dark:border-white/12 bg-white/70 dark:bg-[#0D1612]/70 p-4 space-y-3">
                <div className="text-xs font-semibold text-[#0D1612] dark:text-white">
                  Documentación Oficial Adjunta
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <a
                    href="/assets/aistudio/Portfolio_TVC_b5bd2740.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#03B16C] dark:text-[#07C845] hover:underline"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Portfolio TVC (PDF)</span>
                  </a>
                  <span aria-hidden="true" className="text-[#5A7065]">
                    ·
                  </span>
                  <a
                    href="/assets/aistudio/Manual_de_marca_-_TVC_b8639b46.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#03B16C] dark:text-[#07C845] hover:underline"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Manual de Marca TVC (PDF)</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Commercial Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-6 sm:p-8">
                {latestTicket ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="space-y-6 py-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#03B16C]/15 text-[#03B16C] dark:text-[#07C845] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-mono-num text-xs font-semibold text-[#03B16C] dark:text-[#07C845] mb-1">
                          SOLICITUD REGISTRADA · CÓDIGO {latestTicket.ticketId}
                        </div>
                        <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#0D1612] dark:text-white">
                          ¡Gracias por contactar a TVC, {latestTicket.fullName}!
                        </h3>
                        <p className="text-sm text-[#33473E] dark:text-[#B8CCC2] mt-1">
                          Hemos registrado los datos de tu consulta comercial para{' '}
                          <strong>{latestTicket.organization}</strong>. Nuestro equipo de producción
                          responderá a <strong>{latestTicket.email}</strong>.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#F8FAF9] dark:bg-[#070D0A] border border-[#0D1612]/10 dark:border-white/10 p-4 space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between gap-4">
                        <span className="text-[#5A7065] dark:text-[#8FA89C]">Línea de Interés:</span>
                        <span className="font-semibold text-[#0D1612] dark:text-white text-right">
                          {latestTicket.projectType}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#5A7065] dark:text-[#8FA89C]">
                          Plazo / Presupuesto:
                        </span>
                        <span className="font-semibold text-[#0D1612] dark:text-white text-right">
                          {latestTicket.budgetOrTimeline}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-[#0D1612]/10 dark:border-white/10">
                        <span className="text-[#5A7065] dark:text-[#8FA89C] block mb-1">
                          Mensaje enviado:
                        </span>
                        <p className="text-[#33473E] dark:text-[#B8CCC2]">
                          {latestTicket.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <a
                        href={`mailto:vjtuc.coop@gmail.com?subject=${encodeURIComponent(
                          `[${latestTicket.ticketId}] ${latestTicket.projectType} — ${latestTicket.organization}`
                        )}&body=${encodeURIComponent(
                          `Nombre: ${latestTicket.fullName}\nOrganización: ${latestTicket.organization}\nEmail: ${latestTicket.email}\nPlazo/Presupuesto: ${latestTicket.budgetOrTimeline}\n\nMensaje:\n${latestTicket.message}`
                        )}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#03B16C] hover:bg-[#07C845] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Abrir Copia en Cliente de Correo</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleResetNewInquiry}
                        className="px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-[#0D1612] dark:text-white border border-[#0D1612]/15 dark:border-white/15 hover:border-[#03B16C] transition-colors cursor-pointer"
                      >
                        Enviar Otra Consulta
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="border-b border-[#0D1612]/10 dark:border-white/10 pb-4">
                      <h3 className="font-sans text-lg sm:text-xl font-bold text-[#0D1612] dark:text-white">
                        Formulario de Contacto Comercial
                      </h3>
                      <p className="text-xs text-[#5A7065] dark:text-[#8FA89C] mt-1">
                        Completá los datos de tu institución, estudio o proyecto para coordinar una
                        reunión con producción.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="contact-fullname"
                          className="block text-xs font-semibold text-[#0D1612] dark:text-white mb-1.5"
                        >
                          Nombre y Apellido *
                        </label>
                        <input
                          id="contact-fullname"
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          placeholder="Ej. Lucía Medina"
                          aria-invalid={Boolean(errors.fullName)}
                          className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#F8FAF9] dark:bg-[#070D0A] border ${
                            errors.fullName
                              ? 'border-red-500'
                              : 'border-[#0D1612]/15 dark:border-white/15 focus:border-[#03B16C] dark:focus:border-[#07C845]'
                          } text-[#0D1612] dark:text-white focus:outline-none transition-colors`}
                        />
                        {errors.fullName && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#0D1612] dark:text-white mb-1.5"
                        >
                          Correo Electrónico *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="nombre@organizacion.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#F8FAF9] dark:bg-[#070D0A] border ${
                            errors.email
                              ? 'border-red-500'
                              : 'border-[#0D1612]/15 dark:border-white/15 focus:border-[#03B16C] dark:focus:border-[#07C845]'
                          } text-[#0D1612] dark:text-white focus:outline-none transition-colors`}
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Organization */}
                      <div>
                        <label
                          htmlFor="contact-organization"
                          className="block text-xs font-semibold text-[#0D1612] dark:text-white mb-1.5"
                        >
                          Organización / Institución / Estudio *
                        </label>
                        <input
                          id="contact-organization"
                          type="text"
                          value={formData.organization}
                          onChange={(e) => handleChange('organization', e.target.value)}
                          placeholder="Ej. Ministerio de Educación / Indie Studio"
                          aria-invalid={Boolean(errors.organization)}
                          className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#F8FAF9] dark:bg-[#070D0A] border ${
                            errors.organization
                              ? 'border-red-500'
                              : 'border-[#0D1612]/15 dark:border-white/15 focus:border-[#03B16C] dark:focus:border-[#07C845]'
                          } text-[#0D1612] dark:text-white focus:outline-none transition-colors`}
                        />
                        {errors.organization && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.organization}</span>
                          </p>
                        )}
                      </div>

                      {/* Timeline or Budget */}
                      <div>
                        <label
                          htmlFor="contact-timeline"
                          className="block text-xs font-semibold text-[#0D1612] dark:text-white mb-1.5"
                        >
                          Plazo Estimado / Etapa (Opcional)
                        </label>
                        <input
                          id="contact-timeline"
                          type="text"
                          value={formData.budgetOrTimeline}
                          onChange={(e) => handleChange('budgetOrTimeline', e.target.value)}
                          placeholder="Ej. Q3 2026 / Preproducción"
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#F8FAF9] dark:bg-[#070D0A] border border-[#0D1612]/15 dark:border-white/15 focus:border-[#03B16C] dark:focus:border-[#07C845] text-[#0D1612] dark:text-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Project Type Select */}
                    <div>
                      <label
                        htmlFor="contact-project-type"
                        className="block text-xs font-semibold text-[#0D1612] dark:text-white mb-1.5"
                      >
                        Tipo de Proyecto o Servicio *
                      </label>
                      <select
                        id="contact-project-type"
                        value={formData.projectType}
                        onChange={(e) => handleChange('projectType', e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#F8FAF9] dark:bg-[#070D0A] border border-[#0D1612]/15 dark:border-white/15 focus:border-[#03B16C] dark:focus:border-[#07C845] text-[#0D1612] dark:text-white focus:outline-none transition-colors"
                      >
                        {PROJECT_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#0D1612] dark:text-white mb-1.5"
                      >
                        Detalles del Proyecto o Consulta *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Contanos sobre la plataforma objetivo, audiencia, referencias o necesidades de desarrollo..."
                        aria-invalid={Boolean(errors.message)}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#F8FAF9] dark:bg-[#070D0A] border ${
                          errors.message
                            ? 'border-red-500'
                            : 'border-[#0D1612]/15 dark:border-white/15 focus:border-[#03B16C] dark:focus:border-[#07C845]'
                        } text-[#0D1612] dark:text-white focus:outline-none transition-colors`}
                      />
                      {errors.message && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-[#5A7065] dark:text-[#8FA89C]">
                        Respuesta directa del equipo de producción de TVC.
                      </span>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#03B16C] hover:bg-[#07C845] active:bg-[#06BE0D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Send className="w-4 h-4" />
                        <span>Enviar Propuesta Comercial</span>
                      </button>
                    </div>
                  </form>
                )}

                {submittedTickets.length > 0 && !latestTicket && (
                  <div className="mt-6 pt-4 border-t border-[#0D1612]/10 dark:border-white/10 flex items-center justify-between text-xs text-[#5A7065] dark:text-[#8FA89C]">
                    <span>
                      Consultas enviadas en esta sesión: {submittedTickets.length} (Última:{' '}
                      {submittedTickets[0].ticketId})
                    </span>
                    <button
                      type="button"
                      onClick={() => setLatestTicket(submittedTickets[0])}
                      className="font-semibold text-[#03B16C] dark:text-[#07C845] hover:underline cursor-pointer"
                    >
                      Ver comprobante
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Institutional Footer */}
      <footer className="py-12 bg-[#EEF4F1] dark:bg-[#050A07] text-[#33473E] dark:text-[#9EB5AA]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#0D1612]/10 dark:border-white/10">
            <div className="md:col-span-5 space-y-3">
              <TvcLogo variant="stacked" />
              <p className="text-xs sm:text-sm text-[#43584E] dark:text-[#8FA89C] max-w-sm leading-relaxed pt-1">
                Primera organización formal dedicada al desarrollo de videojuegos en la provincia de
                Tucumán. Fundada en 2023 para fomentar y formalizar el talento local.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm">
              <div className="font-display font-bold text-[#0D1612] dark:text-white text-xs uppercase tracking-wider">
                Secciones
              </div>
              <ul className="space-y-2">
                <li>
                  <a href="#inicio" className="hover:text-[#03B16C] dark:hover:text-[#07C845]">
                    Inicio & Resumen
                  </a>
                </li>
                <li>
                  <a href="#proyectos" className="hover:text-[#03B16C] dark:hover:text-[#07C845]">
                    Showcase de Proyectos
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="hover:text-[#03B16C] dark:hover:text-[#07C845]">
                    Servicios & Capacidades
                  </a>
                </li>
                <li>
                  <a href="#estudio" className="hover:text-[#03B16C] dark:hover:text-[#07C845]">
                    Sobre la Cooperativa
                  </a>
                </li>
                <li>
                  <a href="#identidad" className="hover:text-[#03B16C] dark:hover:text-[#07C845]">
                    Manual de Marca Oficial
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-xs sm:text-sm">
              <div className="font-display font-bold text-[#0D1612] dark:text-white text-xs uppercase tracking-wider">
                Contacto & Legales
              </div>
              <p>San Miguel de Tucumán, Provincia de Tucumán, Argentina</p>
              <p>
                Mail:{' '}
                <a
                  href="mailto:vjtuc.coop@gmail.com"
                  className="font-mono-num text-[#03B16C] dark:text-[#07C845] hover:underline"
                >
                  vjtuc.coop@gmail.com
                </a>
              </p>
              <p>
                Instagram:{' '}
                <a
                  href="https://www.instagram.com/tvc.coop/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#03B16C] dark:text-[#07C845] hover:underline"
                >
                  @tvc.coop
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A7065] dark:text-[#7E968A]">
            <div>
              © {new Date().getFullYear()} Tucumán Videojuegos Cooperativa Limitada (TVC). Todos los
              derechos reservados.
            </div>
            <div className="flex items-center gap-3">
              <span>Identidad Visual: Nasalization & Archivo</span>
              <span aria-hidden="true">·</span>
              <span>Cromática Oficial #03B16C</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
