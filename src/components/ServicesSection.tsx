import React from 'react';
import {
  Compass,
  Gamepad2,
  Feather,
  Palette,
  Box,
  Layout,
  Volume2,
  Cpu,
  Sparkles,
  ArrowUpRight,
  Building2,
  Rocket
} from 'lucide-react';
import { ServiceCapability } from '../data/portfolioData';

interface ServicesSectionProps {
  capabilities: ServiceCapability[];
  onSelectService: (serviceTitle: string) => void;
}

const ICON_MAP = {
  Compass,
  Gamepad2,
  Feather,
  Palette,
  Box,
  Layout,
  Volume2,
  Cpu,
  Sparkles
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  capabilities,
  onSelectService
}) => {
  return (
    <section
      id="servicios"
      className="py-16 lg:py-24 border-b border-[#0D1612]/10 dark:border-white/10 bg-white/50 dark:bg-[#0A130F]/50"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs sm:text-sm font-semibold text-[#03B16C] dark:text-[#07C845] mb-2">
              02. Servicios & Capacidades Técnicas
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0D1612] dark:text-white tracking-tight text-balance">
              Equipo Multidisciplinario de Punta a Punta
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#33473E] dark:text-[#B8CCC2] max-w-[54ch]">
            TVC está formado por casi una decena de desarrolladores especializados, cubriendo los 9
            roles esenciales para llevar un videojuego desde el concepto inicial hasta su
            publicación.
          </p>
        </div>

        {/* Public vs Private Collaboration Models Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <div className="rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs font-semibold text-[#03B16C] dark:text-[#07C845]">
                  Modalidad 01 · Sector Público & Educativo
                </span>
                <Building2 className="w-5 h-5 text-[#03B16C] dark:text-[#07C845]" />
              </div>
              <h3 className="font-sans text-xl font-bold text-[#0D1612] dark:text-white mb-2">
                Videojuegos Educativos, Culturales e Institucionales
              </h3>
              <p className="text-sm text-[#33473E] dark:text-[#B8CCC2] leading-relaxed mb-5">
                Diseñamos experiencias interactivas a medida para organismos públicos, museos,
                legislaturas y campañas de concientización en salud o historia regional.
              </p>
            </div>
            <div className="pt-4 border-t border-[#0D1612]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#43584E] dark:text-[#9EB5AA]">
              <span>
                Casos reales: <strong>Honorable Legislatura de Tucumán</strong> ·{' '}
                <strong>Museo Casa Histórica</strong>
              </span>
              <button
                type="button"
                onClick={() => onSelectService('Videojuego Educativo / Institucional (Sector Público / Museos)')}
                className="inline-flex items-center gap-1 font-semibold text-[#03B16C] dark:text-[#07C845] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Cotizar encargo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs font-semibold text-[#5D117B] dark:text-[#07C8B2]">
                  Modalidad 02 · Sector Privado, Co-Desarrollo & IPs
                </span>
                <Rocket className="w-5 h-5 text-[#5D117B] dark:text-[#07C8B2]" />
              </div>
              <h3 className="font-sans text-xl font-bold text-[#0D1612] dark:text-white mb-2">
                Propiedades Intelectuales, Co-Desarrollo & Porting
              </h3>
              <p className="text-sm text-[#33473E] dark:text-[#B8CCC2] leading-relaxed mb-5">
                Colaboramos con publishers, incubadoras y estudios privados en el desarrollo de
                títulos comerciales para PC (Steam), consolas y móviles, además de animación 3D.
              </p>
            </div>
            <div className="pt-4 border-t border-[#0D1612]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#43584E] dark:text-[#9EB5AA]">
              <span>
                Casos reales: <strong>Por el Campo (IC Cube)</strong> ·{' '}
                <strong>Don&apos;t Panik (Steam)</strong>
              </span>
              <button
                type="button"
                onClick={() => onSelectService('Consulta de Publisher / Incubación / Inversión')}
                className="inline-flex items-center gap-1 font-semibold text-[#03B16C] dark:text-[#07C845] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Proponer alianza</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric Bento Grid of the 9 Official Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {capabilities.map((cap, idx) => {
            const IconComponent = ICON_MAP[cap.iconName] || Gamepad2;
            // First 2 items take col-span-6, next 3 take col-span-4, last 4 take col-span-3 on 12-col desktop
            let spanClass = 'lg:col-span-4';
            if (idx < 2) {
              spanClass = 'lg:col-span-6';
            } else if (idx >= 5) {
              spanClass = 'lg:col-span-3';
            }

            return (
              <div
                key={cap.id}
                className={`${spanClass} rounded-2xl border border-[#0D1612]/12 dark:border-white/12 bg-white dark:bg-[#0D1612] hover:border-[#03B16C] dark:hover:border-[#07C845] transition-colors p-5 sm:p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono-num text-xs font-semibold text-[#03B16C] dark:text-[#07C8B2]">
                      {cap.index}. {cap.roleName}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#03B16C]/10 dark:bg-[#03B16C]/20 text-[#03B16C] dark:text-[#07C845] flex items-center justify-center shrink-0">
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-sans text-lg font-bold text-[#0D1612] dark:text-white mb-2">
                    {cap.title}
                  </h3>

                  <p className="text-sm text-[#33473E] dark:text-[#B8CCC2] leading-relaxed mb-4">
                    {cap.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#0D1612]/10 dark:border-white/10 flex items-center justify-between gap-2">
                  <span className="text-xs text-[#5A7065] dark:text-[#8FA89C]">
                    {cap.deliverables}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
