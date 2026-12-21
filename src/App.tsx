/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import {
  TVC_PROJECTS,
  TVC_CAPABILITIES,
  TVC_BRAND_COLORS,
  ProjectItem
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ServicesSection } from './components/ServicesSection';
import { StudioAndBrandSection } from './components/StudioAndBrandSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [prefilledInquiry, setPrefilledInquiry] = useState<string | undefined>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const flagshipProjects = TVC_PROJECTS.filter((p) => p.origin === 'Desarrollo Actual TVC');

  const handleInquireAbout = (subjectLabel: string) => {
    setPrefilledInquiry(subjectLabel);
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9] text-[#0D1612] dark:bg-[#070D0A] dark:text-[#F2F7F4] transition-colors duration-200">
      <Navbar />

      <main className="flex-1">
        <HeroSection
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          flagshipProjects={flagshipProjects}
          onSelectProject={(proj) => setSelectedProject(proj)}
        />

        <ProjectShowcase
          projects={TVC_PROJECTS}
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
          onInquireProject={(title) =>
            handleInquireAbout(
              title === 'Por el Campo'
                ? 'Solicitar Demo Jugable — Por el Campo'
                : 'Desarrollo de Videojuego a Medida (PC / Consolas / Móvil)'
            )
          }
        />

        <ServicesSection
          capabilities={TVC_CAPABILITIES}
          onSelectService={(serviceType) => handleInquireAbout(serviceType)}
        />

        <StudioAndBrandSection colors={TVC_BRAND_COLORS} />

        <ContactAndFooter prefilledProjectType={prefilledInquiry} />
      </main>
    </div>
  );
}
