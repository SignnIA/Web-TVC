import React, { useState } from 'react';
import { Copy, Check, Download, Calendar, MapPin, Users } from 'lucide-react';
import { BrandColorSpec } from '../data/portfolioData';
import { TvcLogo } from './TvcLogo';

interface StudioAndBrandSectionProps {
  colors: BrandColorSpec[];
}

export const StudioAndBrandSection: React.FC<StudioAndBrandSectionProps> = ({ colors }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1800);
  };

  return (
    <>
      {/* Section 03: Sobre el Estudio / Filosofía Cooperativa */}
      <section
        id="estudio"
        className="py-16 lg:py-24 border-b border-[#0D1612]/10 dark:border-white/10"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Cooperative Philosophy & Milestones */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <div className="text-xs sm:text-sm font-semibold text-[#03B16C] dark:text-[#07C845] mb-2">
                  03. Sobre el Estudio & Filosofía
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0D1612] dark:text-white tracking-tight text-balance mb-6">
                  Formalizando el talento local desde Tucumán hacia el mundo.
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-[#33473E] dark:text-[#B8CCC2] leading-relaxed">
                  <p>
                    <strong className="text-[#0D1612] dark:text-white">
                      Tucumán Videojuegos Cooperativa (TVC)
                    </strong>{' '}
                    fue fundada en 2023 como la primera organización formal dedicada al desarrollo
                    de videojuegos en la provincia de Tucumán. Nacimos con el propósito de fomentar,
                    articular y profesionalizar el trabajo de lxs desarrolladorxs locales.
                  </p>
                  <p>
                    Contamos con amplia experiencia en una gran variedad de proyectos a lo largo de
                    múltiples géneros y plataformas, trabajando codo a codo tanto con clientes y
                    asociados privados como con instituciones públicas.
                  </p>
                  <p>
                    Actualmente nuestro equipo está conformado por casi una decena de profesionales
                    que integran producción, guionado, diseño lúdico, arte 2D, arte 3D, diseño UI,
                    diseño sonoro, arte técnico y arte IA, sumando además talento de actuación de
                    voz en nuestras producciones mayores.
                  </p>
                </div>
              </div>

              {/* Editorial Quote / Highlight Frame using the official Portfolio Sand tone (#C5A678) */}
              <div className="rounded-2xl border border-[#C5A678]/45 bg-[#C5A678]/12 dark:bg-[#C5A678]/10 p-5 sm:p-6">
                <div className="text-xs font-semibold text-[#7A5E35] dark:text-[#DFC59B] mb-2">
                  Compromiso con la Comunidad & Industria Regional
                </div>
                <p className="text-sm sm:text-base font-medium text-[#0D1612] dark:text-[#F2F7F4] leading-relaxed mb-4">
                  &ldquo;Trabajamos en la industria de videojuegos impulsando espacios de formación,
                  mesas panel abiertas y trabajo colaborativo para que cada vez más creadores puedan
                  vivir de hacer videojuegos en Tucumán.&rdquo;
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#43584E] dark:text-[#B8CCC2]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#03B16C] dark:text-[#07C845]" />
                    <span>Mesa Panel: Trabajar en videojuegos en Tucumán</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#03B16C] dark:text-[#07C845]" />
                    <span>San Martín 435 · San Miguel de Tucumán</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#03B16C] dark:text-[#07C845]" />
                    <span>Fundada en 2023</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Showcase of TVC Community & Identity */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] overflow-hidden">
                <div className="aspect-[16/10] bg-[#070D0A] overflow-hidden">
                  <img
                    src="/assets/brand/mobile_event_mockup.png"
                    alt="Mesa Panel Trabajar en videojuegos en Tucumán — Actividad comunitaria de TVC"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#03B16C] dark:text-[#07C845] mb-0.5">
                      Comunidad & Divulgación
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0D1612] dark:text-white">
                      Encuentros, charlas abiertas y articulación federal
                    </h3>
                  </div>
                  <a
                    href="https://www.instagram.com/tvc.coop/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#03B16C] dark:text-[#07C845] hover:underline whitespace-nowrap shrink-0"
                  >
                    Seguir @tvc.coop →
                  </a>
                </div>
              </div>

              {/* Key Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-4">
                  <div className="font-display text-xs font-bold text-[#06BE0D] mb-1">
                    INDUSTRIA
                  </div>
                  <p className="text-xs text-[#33473E] dark:text-[#B8CCC2] leading-relaxed">
                    Producción formal de videojuegos con estándares comerciales para PC, consolas y
                    móviles.
                  </p>
                </div>
                <div className="rounded-xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-4">
                  <div className="font-display text-xs font-bold text-[#07C8B2] mb-1">
                    NOSOTROS
                  </div>
                  <p className="text-xs text-[#33473E] dark:text-[#B8CCC2] leading-relaxed">
                    Casi una decena de profesionales tucumanxs trabajando en esquema cooperativo.
                  </p>
                </div>
                <div className="rounded-xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-4">
                  <div className="font-display text-xs font-bold text-[#5D117B] dark:text-[#C58AE0] mb-1">
                    SOCIOS
                  </div>
                  <p className="text-xs text-[#33473E] dark:text-[#B8CCC2] leading-relaxed">
                    Articulación con organismos del Estado, museos, incubadoras y publishers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Manual de Marca & Sistema de Identidad Visual */}
      <section
        id="identidad"
        className="py-16 lg:py-24 border-b border-[#0D1612]/10 dark:border-white/10 bg-white/50 dark:bg-[#0A130F]/50"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="text-xs sm:text-sm font-semibold text-[#03B16C] dark:text-[#07C845] mb-2">
                04. Manual de Marca & Sistema Visual
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0D1612] dark:text-white tracking-tight text-balance">
                Identidad Visual Oficial TVC
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/assets/aistudio/Manual_de_marca_-_TVC_b8639b46.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#03B16C] hover:bg-[#07C845] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Descargar Manual de Marca (PDF)</span>
              </a>
            </div>
          </div>

          {/* Interactive Color Palette Specification (Page 5 of Brand Manual) */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-sans text-lg font-bold text-[#0D1612] dark:text-white">
                Cromática Principal, Secundaria y Editorial
              </h3>
              <span className="text-xs text-[#5A7065] dark:text-[#8FA89C]">
                Hacé clic en cualquier color para copiar su código HEX
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
              {colors.map((color) => {
                const isCopied = copiedHex === color.hex;
                return (
                  <button
                    key={color.hex}
                    type="button"
                    onClick={() => handleCopyHex(color.hex)}
                    className="text-left rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] hover:border-[#03B16C] dark:hover:border-[#07C845] transition-all overflow-hidden flex flex-col justify-between group cursor-pointer"
                    aria-label={`Copiar color ${color.name} ${color.hex}`}
                  >
                    <div
                      className="h-28 w-full flex items-end justify-between p-3.5 transition-transform"
                      style={{ backgroundColor: color.hex }}
                    >
                      <span className="px-2.5 py-1 rounded-md bg-white/95 text-[#0D1612] font-mono-num text-xs font-bold shadow-xs">
                        {color.hex}
                      </span>
                      <span className="w-7 h-7 rounded-md bg-black/35 text-white flex items-center justify-center">
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
                        )}
                      </span>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="text-[11px] font-semibold text-[#03B16C] dark:text-[#07C8B2] mb-0.5">
                          {color.role}
                        </div>
                        <div className="font-sans text-sm font-bold text-[#0D1612] dark:text-white mb-1">
                          {color.name}
                        </div>
                        <p className="text-xs text-[#43584E] dark:text-[#9EB5AA] leading-snug">
                          {color.usageNote}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#0D1612]/10 dark:border-white/10 font-mono-num text-[11px] text-[#5A7065] dark:text-[#8FA89C] space-y-0.5">
                        <div>{color.rgb}</div>
                        <div>{color.cmyk}</div>
                        {isCopied && (
                          <div className="text-[#03B16C] dark:text-[#07C845] font-semibold pt-1">
                            ¡Código {color.hex} copiado!
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Typography Hierarchy & Safe Area Specimen (Pages 3 & 7 of Brand Manual) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Typography Card */}
            <div className="lg:col-span-7 rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="text-xs font-semibold text-[#03B16C] dark:text-[#07C845] mb-1">
                  Sistema Tipográfico Oficial (Página 07 del Manual)
                </div>
                <h3 className="font-sans text-xl font-bold text-[#0D1612] dark:text-white mb-6">
                  Jerarquía de Títulos y Cuerpo Editorial
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Primary Font */}
                  <div className="p-4 rounded-xl bg-[#F8FAF9] dark:bg-[#070D0A] border border-[#0D1612]/10 dark:border-white/10">
                    <div className="text-xs text-[#03B16C] dark:text-[#07C8B2] font-medium mb-1">
                      Tipografía Principal
                    </div>
                    <div className="font-display text-2xl text-[#0D1612] dark:text-white tracking-wider mb-2">
                      NASALIZATION
                    </div>
                    <p className="font-display text-xs text-[#33473E] dark:text-[#B8CCC2] tracking-wide leading-relaxed mb-3">
                      Aa Bb Cc Dd Ee Ff Gg Hh Jj Kk Ll Mm Nn Ññ Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz
                    </p>
                    <div className="text-xs text-[#5A7065] dark:text-[#8FA89C]">
                      Tipografía con carácter para particularidad, logotipos y titulares de alto
                      impacto.
                    </div>
                  </div>

                  {/* Secondary Font */}
                  <div className="p-4 rounded-xl bg-[#F8FAF9] dark:bg-[#070D0A] border border-[#0D1612]/10 dark:border-white/10">
                    <div className="text-xs text-[#5D117B] dark:text-[#07C8B2] font-medium mb-1">
                      Tipografía Secundaria
                    </div>
                    <div className="font-sans text-2xl font-black text-[#0D1612] dark:text-white tracking-tight mb-2">
                      ARCHIVO
                    </div>
                    <p className="font-sans text-xs text-[#33473E] dark:text-[#B8CCC2] leading-relaxed mb-3">
                      Aa Bb Cc Dd Ee Ff Gg Hh Jj Kk Ll Mm Nn Ññ Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz
                    </p>
                    <div className="text-xs text-[#5A7065] dark:text-[#8FA89C]">
                      Tipografía con amplia familia de pesos para subtítulos, interfaces y lectura
                      fluida.
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#0D1612]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A7065] dark:text-[#8FA89C]">
                <span>Crédito de Diseño de Marca: Ailén Ovejero</span>
                <span>Tucumán Videojuegos Cooperativa · Manual Oficial</span>
              </div>
            </div>

            {/* Safe Area & Isotipo Card */}
            <div className="lg:col-span-5 rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-[#03B16C] text-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-white/85 mb-1">
                  Isotipo & Área Segura (Páginas 02–03)
                </div>
                <h3 className="font-sans text-xl font-bold text-white mb-4">
                  Símbolo del Cardón Tucumano
                </h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-6">
                  El área segura designa el espacio libre alrededor del isotipo del cardón en
                  contraforma y la sigla TVC para preservar su legibilidad, visibilidad y
                  reconocimiento en cualquier soporte físico o digital.
                </p>
              </div>

              <div className="my-2 p-6 rounded-xl border border-dashed border-white/50 bg-black/10 flex items-center justify-center">
                <div className="flex items-center gap-5">
                  <TvcLogo variant="mark-only" markColor="#03B16C" className="scale-125" />
                  <div className="flex flex-col font-display text-2xl leading-tight tracking-widest text-white">
                    <span>T</span>
                    <span>V</span>
                    <span>C</span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-white/85 pt-3 flex items-center justify-between">
                <span>Variantes: Vertical · Horizontal · Sello Circular</span>
                <span className="font-mono-num">#03B16C</span>
              </div>
            </div>
          </div>

              {/* Brand Applications Mockups from Manual de Marca (Pages 4 & 6) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] overflow-hidden">
              <div className="aspect-[16/10] bg-[#070D0A] overflow-hidden">
                <img
                  src="/assets/brand/stationery_mockup.png"
                  alt="Papelería corporativa, taza y tarjetas de Tucumán Videojuegos Cooperativa"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-5">
                <div className="text-xs font-semibold text-[#03B16C] dark:text-[#07C845] mb-1">
                  Aplicación Institucional · Página 06
                </div>
                <h4 className="font-sans text-base font-bold text-[#0D1612] dark:text-white">
                  Papelería Corporativa, Credenciales y Presentación Comercial
                </h4>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] overflow-hidden">
              <div className="aspect-[16/10] bg-[#070D0A] overflow-hidden">
                <img
                  src="/assets/brand/merch_mockup.png"
                  alt="Merchandising oficial TVC: Tote bag y mousepad con el isotipo del cardón"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-5">
                <div className="text-xs font-semibold text-[#03B16C] dark:text-[#07C845] mb-1">
                  Aplicación en Soportes · Página 04
                </div>
                <h4 className="font-sans text-base font-bold text-[#0D1612] dark:text-white">
                  Indumentaria, Tote Bag y Periféricos para Eventos e Industria
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
