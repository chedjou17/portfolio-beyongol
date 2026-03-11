import { useEffect, useState } from 'react';
import { experienceEducationService } from '@/lib/supabase-services';
import { Briefcase, GraduationCap } from 'lucide-react';
import type { ExperienceEducation } from '@/lib/supabase';

export default function ExperienceEducation() {
  const [items, setItems] = useState<ExperienceEducation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await experienceEducationService.getExperiences();
        setItems(data);
      } catch (error) {
        console.error('Error fetching items:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  if (loading) {
    return (
      <section id="experience" className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return null;
  }

  const experiences = items.filter((item) => item.type === 'experience');
  const education = items.filter((item) => item.type === 'education');

  return (
    <section id="experience" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Expérience & Formation</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          {experiences.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2">
                <Briefcase className="h-6 w-6 text-blue-500" />
                Expérience Professionnelle
              </h3>

              <div className="space-y-6">
                {experiences.map((item, idx) => (
                  <div key={item.id} className="relative">
                    {/* Timeline line */}
                    {idx !== experiences.length - 1 && (
                      <div className="absolute left-6 top-16 w-0.5 h-12 bg-gradient-to-b from-blue-500 to-transparent" />
                    )}

                    <div className="flex gap-4">
                      {/* Timeline dot */}
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white flex-shrink-0">
                          <Briefcase className="h-5 w-5" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-6">
                        <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-border">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-lg">{item.title}</h4>
                              <p className="text-sm text-muted-foreground">{item.organization}</p>
                            </div>
                            {item.is_current && (
                              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200">
                                En cours
                              </span>
                            )}
                          </div>

                          {item.description && (
                            <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                          )}

                          <div className="text-xs text-muted-foreground">
                            {new Date(item.start_date).toLocaleDateString('fr-FR', {
                              year: 'numeric',
                              month: 'long',
                            })}{' '}
                            -{' '}
                            {item.is_current
                              ? 'Actuellement'
                              : item.end_date
                                ? new Date(item.end_date).toLocaleDateString('fr-FR', {
                                    year: 'numeric',
                                    month: 'long',
                                  })
                                : 'N/A'}
                          </div>

                          {item.image_url && (
                            <img
                              src={item.image_url}
                              alt={item.title}
                              className="mt-3 w-full h-32 object-cover rounded"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-purple-500" />
                Formation
              </h3>

              <div className="space-y-6">
                {education.map((item, idx) => (
                  <div key={item.id} className="relative">
                    {/* Timeline line */}
                    {idx !== education.length - 1 && (
                      <div className="absolute left-6 top-16 w-0.5 h-12 bg-gradient-to-b from-purple-500 to-transparent" />
                    )}

                    <div className="flex gap-4">
                      {/* Timeline dot */}
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center text-white flex-shrink-0">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-6">
                        <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-border">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-lg">{item.title}</h4>
                              <p className="text-sm text-muted-foreground">{item.organization}</p>
                            </div>
                            {item.is_current && (
                              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200">
                                En cours
                              </span>
                            )}
                          </div>

                          {item.description && (
                            <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                          )}

                          <div className="text-xs text-muted-foreground">
                            {new Date(item.start_date).toLocaleDateString('fr-FR', {
                              year: 'numeric',
                              month: 'long',
                            })}{' '}
                            -{' '}
                            {item.is_current
                              ? 'Actuellement'
                              : item.end_date
                                ? new Date(item.end_date).toLocaleDateString('fr-FR', {
                                    year: 'numeric',
                                    month: 'long',
                                  })
                                : 'N/A'}
                          </div>

                          {item.image_url && (
                            <img
                              src={item.image_url}
                              alt={item.title}
                              className="mt-3 w-full h-32 object-cover rounded"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
