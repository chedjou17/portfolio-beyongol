import { useEffect, useState } from 'react';
import { aboutService } from '@/lib/supabase-services';
import type { About as AboutType } from '@/lib/supabase';

export default function About() {
  const [about, setAbout] = useState<AboutType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const data = await aboutService.getAbout();
        setAbout(data);
      } catch (error) {
        console.error('Error fetching about:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, []);

  return (
    <section id="about" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">À propos de moi</h2>

          {loading ? (
            <div className="space-y-4">
              <div className="h-4 bg-muted rounded w-full animate-pulse" />
              <div className="h-4 bg-muted rounded w-full animate-pulse" />
              <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
            </div>
          ) : (
            <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {about?.content || 'Aucune information "À propos" disponible pour le moment.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
