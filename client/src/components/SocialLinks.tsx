import { SiInstagram, SiX, SiGithub, SiTiktok, SiReddit, SiSnapchat } from 'react-icons/si';
import { Globe } from 'lucide-react';
import SocialLinkCard from './SocialLinkCard';
import { type SocialLink } from '@shared/schema';

interface SocialLinksProps {
  links: SocialLink[];
}

const iconMap: Record<string, React.ReactNode> = {
  instagram: <SiInstagram className="w-full h-full" />,
  twitter: <SiX className="w-full h-full" />,
  github: <SiGithub className="w-full h-full" />,
  tiktok: <SiTiktok className="w-full h-full" />,
  reddit: <SiReddit className="w-full h-full" />,
  snapchat: <SiSnapchat className="w-full h-full" />,
  website: <Globe className="w-full h-full" />,
};

export default function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="space-y-4" data-testid="container-social-links">
      {links.map((link) => (
        <SocialLinkCard
          key={link.id}
          icon={iconMap[link.icon] || <Globe className="w-full h-full" />}
          label={link.label}
          url={link.url}
          username={link.username || undefined}
        />
      ))}
    </div>
  );
}
