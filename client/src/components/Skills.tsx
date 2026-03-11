import { useEffect, useState } from 'react';
import { skillsService } from '@/lib/supabase-services';
import type { Skill } from '@/lib/supabase';

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await skillsService.getSkills();
        setSkills(data);
      } catch (error) {
        console.error('Error fetching skills:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const categoryLabels: Record<string, string> = {
    developpement: 'Développement',
    analyse_donnees: 'Analyse de Données',
    outils: 'Outils',
  };

  return (
    <section id="skills" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Compétences techniques</h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-4">
                <div className="h-6 bg-muted rounded w-1/2 animate-pulse" />
                <div className="space-y-2">
                  {[1, 2, 3].map((j) => (
                    <div key={j} className="h-4 bg-muted rounded animate-pulse" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category} className="space-y-4">
                <h3 className="text-xl font-semibold">
                  {categoryLabels[category] || category}
                </h3>
                <ul className="space-y-2">
                  {categorySkills.map((skill) => (
                    <li
                      key={skill.id}
                      className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      <span>{skill.skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {!loading && skills.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Aucune compétence disponible pour le moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}
