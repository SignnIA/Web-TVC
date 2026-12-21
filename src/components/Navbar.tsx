import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TvcLogo } from './TvcLogo';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'El Estudio', href: '#estudio' },
    { label: 'Identidad', href: '#identidad' },
    { label: 'Contacto', href: '#contacto' }
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(href.replace('#', ''));
    }
  };

  return (
    <header className="sticky top-0 z-40 h-16 w-full bg-[#F8FAF9]/90 dark:bg-[#070D0A]/90 backdrop-blur-md border-b border-[#0D1612]/10 dark:border-white/10 transition-colors">
      <div className="max-w-[1240px] mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-6 lg:gap-8">
        {/* Zone 1: Single brand wordmark element */}
        <a
          href="#inicio"
          onClick={() => handleLinkClick('#inicio')}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03B16C] rounded-md whitespace-nowrap shrink-0"
          aria-label="Tucumán Videojuegos Cooperativa — Ir al inicio"
        >
          <TvcLogo variant="inline" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2A3B33] dark:text-[#C4D4CC]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleLinkClick(item.href)}
              className="hover:text-[#03B16C] dark:hover:text-[#07C845] py-1 border-b-2 border-transparent hover:border-[#03B16C] dark:hover:border-[#07C845] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA button (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#contacto"
            onClick={() => handleLinkClick('#contacto')}
            className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-[#03B16C] hover:bg-[#07C845] active:bg-[#06BE0D] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07C8B2]"
          >
            Iniciar Proyecto
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#0D1612]/15 dark:border-white/15 text-[#0D1612] dark:text-white hover:bg-[#03B16C]/10 transition-colors shrink-0"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F8FAF9] dark:bg-[#0D1612] border-b border-[#0D1612]/10 dark:border-white/10 px-4 pt-2 pb-5 space-y-1 shadow-xl">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleLinkClick(item.href)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-[#0D1612] dark:text-[#F2F7F4] hover:bg-[#03B16C]/10 hover:text-[#03B16C] dark:hover:text-[#07C845] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
