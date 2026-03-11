import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import ExperienceEducation from '@/components/ExperienceEducation';
import Projects from '@/components/Projects';
import PortfolioData from '@/components/PortfolioData';
import Contact from '@/components/Contact';
import { visitsService } from '@/lib/supabase-services';

export default function Home() {
  useEffect(() => {
    // Track visit
    visitsService.trackVisit();
  }, []);
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <ExperienceEducation />
        <Projects />
        <PortfolioData />
        <Contact />
      </main>
      <footer className="border-t border-border bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Portfolio Personnel. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
