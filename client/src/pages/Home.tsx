import { useQuery } from '@tanstack/react-query';
import ProfileSection from '@/components/ProfileSection';
import SocialLinks from '@/components/SocialLinks';
import { type Profile, type SocialLink } from '@shared/schema';
import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';

export default function Home() {
  const { data: profile, isLoading: profileLoading } = useQuery<Profile>({
    queryKey: ['/api/profile'],
  });

  const { data: socialLinks = [], isLoading: linksLoading } = useQuery<SocialLink[]>({
    queryKey: ['/api/social-links'],
  });

  const isLoading = profileLoading || linksLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-md mx-auto px-6 py-8">
        {isLoading ? (
          <>
            <div className="flex flex-col items-center text-center space-y-4 py-8">
              <Skeleton className="w-28 h-28 md:w-32 md:h-32 rounded-full" />
              <div className="space-y-2 px-6">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-64" />
              </div>
            </div>

            <div className="mt-8 mb-16 space-y-4" data-testid="container-loading-skeleton">
              {[1, 2, 3, 4, 5].map((i) => (
                <Card key={i} className="h-16" />
              ))}
            </div>
          </>
        ) : profile ? (
          <>
            <ProfileSection
              name={profile.name}
              bio={profile.bio}
              imageUrl={profile.imageUrl}
              initials={profile.initials || undefined}
            />

            <div className="mt-8 mb-16">
              <SocialLinks links={socialLinks} />
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground" data-testid="text-error">
              Failed to load profile. Please try again later.
            </p>
          </div>
        )}

        <footer className="py-6 text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-footer">
            Built with ❤️ using Replit
          </p>
        </footer>
      </div>
    </div>
  );
}
