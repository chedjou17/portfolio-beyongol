import { useEffect, useState } from 'react';
import { dataProjectsService } from '@/lib/supabase-services';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { DataProject } from '@/lib/supabase';

export default function PortfolioData() {
  const [dataProjects, setDataProjects] = useState<DataProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDataProjects = async () => {
      try {
        const data = await dataProjectsService.getDataProjects();
        setDataProjects(data);
      } catch (error) {
        console.error('Error fetching data projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDataProjects();
  }, []);

  return (
    <section id="portfolio-data" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Portfolio Data</h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-lg border border-border p-6 animate-pulse">
                <div className="h-40 bg-muted rounded mb-4" />
                <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                <div className="h-4 bg-muted rounded w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dataProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Image */}
                <div className="h-40 bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-white text-3xl font-bold opacity-50">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold line-clamp-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>

                  {/* Links */}
                  <div className="flex gap-2 pt-2">
                    {project.notebook_link && (
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="flex-1"
                      >
                        <a
                          href={project.notebook_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span className="text-xs">Notebook</span>
                        </a>
                      </Button>
                    )}
                    {project.dashboard_link && (
                      <Button
                        size="sm"
                        asChild
                        className="flex-1"
                      >
                        <a
                          href={project.dashboard_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span className="text-xs">Dashboard</span>
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && dataProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Aucune analyse disponible pour le moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}
