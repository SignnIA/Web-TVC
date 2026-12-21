import React, { useState } from 'react';
import { ArrowRight, Download, Sun, Moon, Eye } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: () => void;
  flagshipProjects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isDark,
  onToggleTheme,
  flagshipProjects,
  onSelectProject
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = flagshipProjects[activeIndex] || flagshipProjects[0];

  const stats = [
    {
      value: '2023',
      unit: 'Fundación',
      label: 'Primera organización formal de videojuegos en la provincia de Tucumán'
    },
    {
      value: '07',
      unit: 'Títulos & IPs',
      label: 'Juegos propios y publicados por integrantes para PC, Steam y Android'
    },
    {
      value: '10+',
      unit: 'Especialistas',
      label: 'Desarrolladores y actores de voz involucrados en producciones activas'
    },
    {
      value: '09',
      unit: 'Disciplinas',
      label: 'Producción, guion, diseño lúdico, arte 2D/3D/IA, UI, sonido y arte técnico'
    }
  ];

  return (
    <section
      id="inicio"
      className="relative pt-6 pb-16 lg:pt-8 lg:pb-24 border-b border-[#0D1612]/10 dark:border-white/10 overflow-hidden"
    >
      {/* Subtle ambient background accent obeying 60-30-10 discipline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[#03B16C]/8 dark:bg-[#03B16C]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-[#5D117B]/6 dark:bg-[#5D117B]/15 blur-3xl"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Workspace / Utility Bar: Regional context + PDF Documents + Theme Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#0D1612]/10 dark:border-white/10 text-xs text-[#43584E] dark:text-[#9EB5AA]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#03B16C] dark:text-[#07C845]">
              San Miguel de Tucumán, Argentina
            </span>
            <span aria-hidden="true">·</span>
            <span>Primera Cooperativa de Desarrollo de Videojuegos</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Clientes Públicos & Privados</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/assets/aistudio/Manual_de_marca_-_TVC_b8639b46.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#0D1612]/15 dark:border-white/15 text-[#0D1612] dark:text-[#E2ECE7] hover:border-[#03B16C] dark:hover:border-[#07C845] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[#03B16C] dark:text-[#07C845]" />
              <span>Manual de Marca PDF</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#0D1612]/15 dark:border-white/15 bg-white dark:bg-[#0D1612] text-[#0D1612] dark:text-[#F2F7F4] hover:border-[#03B16C] dark:hover:border-[#07C845] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#07C845]" />
                  <span>Modo Claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#5D117B]" />
                  <span>Modo Oscuro</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy & Direct CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#03B16C] dark:text-[#07C8B2] mb-4">
                <span>Tucumán Videojuegos Cooperativa</span>
                <span aria-hidden="true">·</span>
                <span>Estudio Fundado en 2023</span>
              </div>

              <h1
                className="font-display text-[#0D1612] dark:text-white text-balance leading-[1.12] mb-6"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
              >
                Videojuegos con identidad local y calidad de exportación.
              </h1>

              <p className="text-base sm:text-lg text-[#33473E] dark:text-[#B8CCC2] leading-relaxed max-w-[62ch] mb-8">
                Somos la primera organización formal dedicada al desarrollo de videojuegos en la
                provincia de Tucumán. Fomentamos y profesionalizamos el talento local creando IPs
                propias, videojuegos educativos y experiencias transmedia para PC, consolas y
                dispositivos móviles.
              </p>
            </div>

            <div className="pt-2">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <a
                  href="#proyectos"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#03B16C] hover:bg-[#07C845] active:bg-[#06BE0D] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explorar Catálogo de Juegos</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="/assets/aistudio/Portfolio_TVC_b5bd2740.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0D1612] dark:text-[#F2F7F4] bg-white dark:bg-[#0D1612] border border-[#0D1612]/20 dark:border-white/20 hover:border-[#03B16C] dark:hover:border-[#07C845] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4 text-[#03B16C] dark:text-[#07C845]" />
                  <span>Descargar Portfolio PDF</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#0D1612]/10 dark:border-white/10 text-xs text-[#4A5E54] dark:text-[#98B0A4] flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-semibold text-[#0D1612] dark:text-[#E2ECE7]">
                  Alianzas & Clientes Destacados:
                </span>
                <span>IC Cube (Incubación Internacional)</span>
                <span aria-hidden="true">·</span>
                <span>Honorable Legislatura de Tucumán</span>
                <span aria-hidden="true">·</span>
                <span>Museo Casa Histórica</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Flagship Developments Showcase */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="h-full rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-4 sm:p-5 flex flex-col justify-between">
              {/* Segmented selector for TVC's 2 Flagship Developments */}
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs font-medium text-[#4A5E54] dark:text-[#98B0A4]">
                  Desarrollos Destacados TVC
                </span>

                <div
                  role="tablist"
                  aria-label="Seleccionar desarrollo destacado de TVC"
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EEF4F1] dark:bg-[#070D0A] border border-[#0D1612]/10 dark:border-white/10"
                >
                  {flagshipProjects.map((proj, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={proj.id}
                        role="tab"
                        aria-selected={isSelected}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#03B16C] text-white'
                            : 'text-[#33473E] dark:text-[#B8CCC2] hover:text-[#0D1612] dark:hover:text-white'
                        }`}
                      >
                        {proj.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Main Visual Container */}
              {activeProject && (
                <div className="flex-1 flex flex-col justify-between gap-4">
                  <div className="relative rounded-xl overflow-hidden bg-[#070D0A] aspect-[16/9] border border-[#0D1612]/10 dark:border-white/10 group">
                    <img
                      src={activeProject.images[0]?.src}
                      alt={activeProject.images[0]?.caption || activeProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-4 sm:p-5">
                      <div className="w-full flex items-end justify-between gap-4">
                        <div>
                          <div className="text-xs text-[#07C8B2] font-medium mb-1">
                            {activeProject.origin} · {activeProject.platforms.join(' / ')}
                          </div>
                          <h2 className="font-display text-xl sm:text-2xl text-white">
                            {activeProject.title}
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectProject(activeProject)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/95 hover:bg-white text-[#0D1612] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#03B16C]" />
                          <span>Ver Ficha</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Clean unboxed summary, highlights & partner info */}
                  <div className="space-y-3">
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#33473E] dark:text-[#B8CCC2]">
                      {activeProject.highlights.slice(0, 3).map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <span className="text-[#03B16C] dark:text-[#07C845] font-bold">·</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-[#0D1612]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-[#5A7065] dark:text-[#8FA89C]">
                        Roles: {activeProject.rolesCovered.slice(0, 4).join(' · ')}
                      </span>
                      <span className="font-semibold text-[#03B16C] dark:text-[#07C845] whitespace-nowrap shrink-0">
                        {activeProject.clientOrPartner}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Row below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#0D1612]/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div key={stat.unit} className="flex flex-col">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-display text-3xl sm:text-4xl text-[#03B16C] dark:text-[#07C845] tabular-nums">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-[#5D117B] dark:text-[#07C8B2]">
                  {stat.unit}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#43584E] dark:text-[#9EB5AA] leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
