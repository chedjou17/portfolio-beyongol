import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { projectsService } from '@/lib/supabase-services-enhanced';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ExternalLink, Download } from 'lucide-react';
import type { Project } from '@/lib/supabase';

export default function ProjectsEnhanced() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
const [, navigate] = useLocation();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await projectsService.getProjects();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleViewDetails = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  if (loading) {
    return (
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
            <p className="mt-4 text-muted-foreground">Chargement des projets...</p>
          </div>
        </div>
      </section>
    );
  }

  if (projects.length === 0) {
    return (
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Mes Projets</h2>
          <p className="text-muted-foreground">Aucun projet disponible pour le moment.</p>
        </div>
      </section>
    );
  }

  const currentProject = projects[currentIndex];

  return (
    <section  id="projects" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Mes Projets</h2>
          <p className="text-xl text-muted-foreground">
            Découvrez mes derniers travaux et réalisations
          </p>
        </div>

        {/* Carousel */}
        <div className="space-y-8">
          {/* Main Project Card */}
          <div className="bg-white dark:bg-slate-900 rounded-lg shadow-lg overflow-hidden border border-border">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Project Image */}
              {currentProject.image_url && (
                <div className="relative h-96 md:h-full overflow-hidden">
                  <img
                    src={currentProject.image_url}
                    alt={currentProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
              )}

              {/* Project Info */}
              <div className="p-8 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">{currentProject.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {currentProject.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  {currentProject.tech && (
                    <div>
                      <p className="text-sm font-semibold mb-2">Technologies:</p>
                      <div className="flex flex-wrap gap-2">
                        {currentProject.tech.split(',').map((tech, idx) => (
                          <span
                            key={idx}
                            className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                          >
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-6">
                  <Button
                    onClick={() => handleViewDetails(currentProject.id)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Voir les détails
                  </Button>

                  {currentProject.download_link && (
                    <a
                      href={currentProject.download_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition flex items-center justify-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Télécharger
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrev}
              className="h-12 w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            {/* Indicators */}
            <div className="flex gap-2">
              {projects.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'bg-blue-600 w-8'
                      : 'bg-muted-foreground/30 w-2'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              className="h-12 w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Projects Grid */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Tous les projets</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white dark:bg-slate-900 rounded-lg shadow-md border border-border overflow-hidden hover:shadow-lg transition group cursor-pointer"
                  onClick={() => handleViewDetails(project.id)}
                >
                  {/* Project Image */}
                  {project.image_url && (
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                      />
                    </div>
                  )}

                  {/* Project Card Content */}
                  <div className="p-4 space-y-3">
                    <h4 className="font-semibold text-lg group-hover:text-blue-600 transition">
                      {project.title}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>

                    {project.tech && (
                      <div className="flex flex-wrap gap-1">
                        {project.tech.split(',').slice(0, 2).map((tech, idx) => (
                          <span
                            key={idx}
                            className="inline-block px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded text-xs"
                          >
                            {tech.trim()}
                          </span>
                        ))}
                        {project.tech.split(',').length > 2 && (
                          <span className="inline-block px-2 py-1 text-xs text-muted-foreground">
                            +{project.tech.split(',').length - 2}
                          </span>
                        )}
                      </div>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(project.id);
                      }}
                    >
                      Voir plus
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
