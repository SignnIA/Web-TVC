import React, { useState, useEffect } from 'react';
import {
  Search,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  RotateCcw
} from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../data/portfolioData';
import { filterProjects, getCategoryCounts } from '../utils/portfolioLogic';

interface ProjectShowcaseProps {
  projects: ProjectItem[];
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
  onInquireProject: (projectTitle: string) => void;
}

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos los Proyectos' },
  { id: 'tvc-propios', label: 'Desarrollos TVC' },
  { id: 'pc-consolas', label: 'PC & Consolas' },
  { id: 'moviles', label: 'Móviles / Android' },
  { id: 'educativos', label: 'Educativos & Culturales' }
];

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  projects,
  selectedProject,
  onSelectProject,
  onInquireProject
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const counts = getCategoryCounts(projects);
  const filteredProjects = filterProjects(projects, activeCategory, searchQuery);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        onSelectProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, onSelectProject]);

  return (
    <section
      id="proyectos"
      className="py-16 lg:py-24 border-b border-[#0D1612]/10 dark:border-white/10"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs sm:text-sm font-semibold text-[#03B16C] dark:text-[#07C845] mb-2">
              01. Catálogo Oficial & Obras Publicadas
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0D1612] dark:text-white tracking-tight text-balance">
              Showcase de Proyectos TVC
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#33473E] dark:text-[#B8CCC2] max-w-[54ch]">
            Explorá los videojuegos en desarrollo activo dentro de la cooperativa junto a las obras
            publicadas en Steam y Google Play por lxs profesionales que integran TVC.
          </p>
        </div>

        {/* Filter Bar & Search Input */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#0D1612]/10 dark:border-white/10">
          {/* Interactive Segmented Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filtrar catálogo por categoría"
            className="flex items-center gap-1.5 overflow-x-auto p-1.5 rounded-xl bg-[#EEF4F1] dark:bg-[#0D1612] border border-[#0D1612]/10 dark:border-white/10"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              const count = counts[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#03B16C] text-white shadow-xs'
                      : 'text-[#33473E] dark:text-[#B8CCC2] hover:text-[#0D1612] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/5'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`ml-1.5 font-mono-num text-xs ${
                      isActive ? 'text-white/90' : 'text-[#5A7065] dark:text-[#7E968A]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <label htmlFor="project-search" className="sr-only">
              Buscar proyecto por nombre, género o plataforma
            </label>
            <Search className="w-4 h-4 text-[#5A7065] dark:text-[#7E968A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar título, plataforma, rol..."
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-white dark:bg-[#0D1612] border border-[#0D1612]/15 dark:border-white/15 text-[#0D1612] dark:text-white placeholder:text-[#6C8277] focus:outline-none focus:border-[#03B16C] dark:focus:border-[#07C845] transition-colors"
            />
          </div>
        </div>

        {/* Empty Filter State */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-12 text-center">
            <p className="font-display text-lg font-bold text-[#0D1612] dark:text-white mb-2">
              No se encontraron proyectos con ese criterio
            </p>
            <p className="text-sm text-[#43584E] dark:text-[#9EB5AA] mb-6">
              Probá limpiando el filtro de búsqueda o seleccionando otra categoría del catálogo.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#03B16C] hover:bg-[#07C845] rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restablecer Filtros</span>
            </button>
          </div>
        ) : (
          /* Interactive Project Grid */
          <div
            data-testid="project-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
          >
            {filteredProjects.map((project) => {
              const isFeatured =
                project.featured && activeCategory === 'all' && !searchQuery.trim();
              const colSpanClass = isFeatured ? 'lg:col-span-6' : 'lg:col-span-4';

              return (
                <article
                  key={project.id}
                  className={`${colSpanClass} group rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] hover:border-[#03B16C] dark:hover:border-[#07C845] transition-colors overflow-hidden flex flex-col justify-between`}
                >
                  <div>
                    {/* Media Thumbnail */}
                    <div className="relative aspect-[16/9] bg-[#070D0A] overflow-hidden border-b border-[#0D1612]/10 dark:border-white/10">
                      <img
                        src={project.images[0]?.src}
                        alt={project.images[0]?.caption || project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/95 font-medium">
                        <span>{project.origin}</span>
                        <span className="font-mono-num">
                          {project.images.length}{' '}
                          {project.images.length === 1 ? 'captura' : 'capturas'}
                        </span>
                      </div>
                    </div>

                    {/* Card Body — Zero-Pill Unboxed Metadata Discipline */}
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#03B16C] dark:text-[#07C8B2] font-medium mb-2">
                        <span>{project.platforms.join(' / ')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.genre}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{project.year}</span>
                      </div>

                      <h3 className="font-sans text-xl font-bold text-[#0D1612] dark:text-white mb-2 group-hover:text-[#03B16C] dark:group-hover:text-[#07C845] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-[#33473E] dark:text-[#B8CCC2] leading-relaxed mb-4">
                        {project.shortSummary}
                      </p>

                      <div className="text-xs text-[#5A7065] dark:text-[#8FA89C]">
                        <span className="font-semibold text-[#0D1612] dark:text-[#E2ECE7]">
                          Entidad / Publicación:
                        </span>{' '}
                        {project.clientOrPartner}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="px-5 py-4 sm:px-6 border-t border-[#0D1612]/10 dark:border-white/10 flex items-center justify-between gap-4 bg-[#F8FAF9]/60 dark:bg-[#070D0A]/40">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#03B16C] dark:text-[#07C845] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Ver Detalle y Capturas</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <span className="text-xs text-[#5A7065] dark:text-[#8FA89C] truncate">
                      {project.rolesCovered.slice(0, 3).join(' · ')}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onSelectProject(null);
            }
          }}
        >
          <div className="relative w-full max-w-5xl rounded-2xl bg-[#F8FAF9] dark:bg-[#0D1612] border border-[#0D1612]/15 dark:border-white/15 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6 border-b border-[#0D1612]/10 dark:border-white/10 bg-white dark:bg-[#070D0A]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#03B16C] dark:text-[#07C8B2]">
                <span>{selectedProject.origin}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.platforms.join(' / ')}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">{selectedProject.year}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#0D1612]/15 dark:border-white/15 text-[#0D1612] dark:text-white hover:bg-[#03B16C] hover:text-white transition-colors cursor-pointer"
                aria-label="Cerrar modal de proyecto"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scrollable Content: 2-Column Split on Desktop */}
            <div className="p-5 sm:p-6 overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left 7 Columns: Gallery Viewer */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#070D0A] border border-[#0D1612]/10 dark:border-white/10">
                    <img
                      src={
                        selectedProject.images[activeImageIdx]?.src ||
                        selectedProject.images[0]?.src
                      }
                      alt={
                        selectedProject.images[activeImageIdx]?.caption ||
                        selectedProject.title
                      }
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain bg-black"
                    />

                    {selectedProject.images.length > 1 && (
                      <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveImageIdx((prev) =>
                              prev === 0 ? selectedProject.images.length - 1 : prev - 1
                            )
                          }
                          className="pointer-events-auto w-9 h-9 rounded-full bg-black/70 hover:bg-[#03B16C] text-white flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Captura anterior"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveImageIdx((prev) =>
                              prev === selectedProject.images.length - 1 ? 0 : prev + 1
                            )
                          }
                          className="pointer-events-auto w-9 h-9 rounded-full bg-black/70 hover:bg-[#03B16C] text-white flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Siguiente captura"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Caption + Thumbnails */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-[#43584E] dark:text-[#9EB5AA]">
                      {selectedProject.images[activeImageIdx]?.caption}
                    </p>

                    {selectedProject.images.length > 1 && (
                      <div className="flex items-center gap-2 shrink-0">
                        {selectedProject.images.map((img, idx) => (
                          <button
                            key={img.src}
                            type="button"
                            onClick={() => setActiveImageIdx(idx)}
                            className={`w-16 aspect-[16/9] rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                              idx === activeImageIdx
                                ? 'border-[#03B16C] scale-105'
                                : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                            aria-label={`Ver captura ${idx + 1} de ${selectedProject.title}`}
                          >
                            <img
                              src={img.src}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right 5 Columns: Project Details, Specs & Immediate Action CTAs */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div>
                      <h3
                        id="modal-project-title"
                        className="font-display text-2xl sm:text-3xl text-[#0D1612] dark:text-white mb-1"
                      >
                        {selectedProject.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#5D117B] dark:text-[#07C8B2]">
                        {selectedProject.genre} · {selectedProject.clientOrPartner}
                      </p>
                    </div>

                    <p className="text-sm text-[#33473E] dark:text-[#B8CCC2] leading-relaxed">
                      {selectedProject.fullDescription}
                    </p>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D1612] dark:text-white mb-2">
                        Puntos Clave del Desarrollo
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#33473E] dark:text-[#B8CCC2]">
                        {selectedProject.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#03B16C] dark:text-[#07C845] font-bold">·</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-white dark:bg-[#070D0A] border border-[#0D1612]/10 dark:border-white/10 p-3.5 text-xs space-y-1.5">
                      <div>
                        <span className="text-[#5A7065] dark:text-[#8FA89C]">
                          Disciplinas TVC:{' '}
                        </span>
                        <span className="font-medium text-[#0D1612] dark:text-white">
                          {selectedProject.rolesCovered.join(' · ')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {selectedProject.ctaType === 'demo' ? (
                      <button
                        type="button"
                        onClick={() => {
                          const title = selectedProject.title;
                          onSelectProject(null);
                          onInquireProject(title);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#03B16C] hover:bg-[#07C845] transition-colors cursor-pointer"
                      >
                        <span>{selectedProject.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <a
                        href={selectedProject.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#03B16C] hover:bg-[#07C845] transition-colors"
                      >
                        <span>{selectedProject.ctaLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        const title = selectedProject.title;
                        onSelectProject(null);
                        onInquireProject(title);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-[#0D1612] dark:text-[#F2F7F4] border border-[#0D1612]/15 dark:border-white/15 hover:border-[#03B16C] transition-colors cursor-pointer"
                    >
                      <span>Consultar Desarrollo</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
