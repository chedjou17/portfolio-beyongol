import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, FileText } from 'lucide-react';
import { profileService } from '@/lib/supabase-services';
import type { Profile } from '@/lib/supabase';

interface HeroProps {
  onContactClick?: () => void;
}

export default function Hero({ onContactClick }: HeroProps) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await profileService.getProfile();
        setProfile(data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <section id="hero" className="py-20 md:py-32 bg-gradient-to-b from-background to-background/50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-4">
            <div className="h-8 bg-muted rounded w-3/4 animate-pulse" />
            <div className="h-6 bg-muted rounded w-1/2 animate-pulse" />
            <div className="h-4 bg-muted rounded w-full animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="hero" className="py-20 md:py-32 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="flex-1 space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                {profile?.name || 'Votre Nom'}
              </h1>
              <p className="text-xl text-muted-foreground">
                {profile?.title || 'Votre Titre'}
              </p>
            </div>

            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {profile?.intro || 'Votre introduction courte'}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={() => {
                  const element = document.querySelector('#projects');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Voir mes projets
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  onContactClick?.();
                  const element = document.querySelector('#contact');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Me contacter
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              {profile?.github_link && (
                <a
                  href={profile.github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}
              {profile?.linkedin_link && (
                <a
                  href={profile.linkedin_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {profile?.cv_link && (
                <a
                  href={profile.cv_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  aria-label="CV"
                >
                  <FileText className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          {/* Right - Profile Image */}
          <div className="flex-1 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-border shadow-2xl">
              {profile?.photo_url ? (
                <img
                  src={profile.photo_url}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-6xl font-bold">
                    {profile?.name?.charAt(0) || 'P'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
