import ProfileSection from '@/components/ProfileSection';
import SocialLinks, { type SocialLink } from '@/components/SocialLinks';
import profileImage from '@assets/generated_images/Professional_profile_picture_placeholder_a7f29070.png';

//todo: remove mock functionality - replace with real data
const mockSocialLinks: SocialLink[] = [
  {
    id: '1',
    platform: 'instagram',
    label: 'Instagram',
    url: 'https://instagram.com/alexmorgan',
    username: '@alexmorgan',
    icon: 'instagram',
  },
  {
    id: '2',
    platform: 'twitter',
    label: 'Twitter',
    url: 'https://twitter.com/alexmorgan',
    username: '@alexmorgan',
    icon: 'twitter',
  },
  {
    id: '3',
    platform: 'snapchat',
    label: 'Snapchat',
    url: 'https://snapchat.com/add/alexmorgan',
    username: '@alexmorgan',
    icon: 'snapchat',
  },
  {
    id: '4',
    platform: 'github',
    label: 'GitHub',
    url: 'https://github.com/alexmorgan',
    username: '@alexmorgan',
    icon: 'github',
  },
  {
    id: '5',
    platform: 'reddit',
    label: 'Reddit',
    url: 'https://reddit.com/user/alexmorgan',
    username: 'u/alexmorgan',
    icon: 'reddit',
  },
  {
    id: '6',
    platform: 'tiktok',
    label: 'TikTok',
    url: 'https://tiktok.com/@alexmorgan',
    username: '@alexmorgan',
    icon: 'tiktok',
  },
  {
    id: '7',
    platform: 'website',
    label: 'Portfolio Website',
    url: 'https://alexmorgan.com',
    icon: 'website',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-md mx-auto px-6 py-8">
        <ProfileSection
          name="Alex Morgan"
          bio="Creative designer & developer sharing inspiration, tutorials, and projects across the web"
          imageUrl={profileImage}
          initials="AM"
        />

        <div className="mt-8 mb-16">
          <SocialLinks links={mockSocialLinks} />
        </div>

        <footer className="py-6 text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-footer">
            Built with ❤️ using Replit
          </p>
        </footer>
      </div>
    </div>
  );
}
