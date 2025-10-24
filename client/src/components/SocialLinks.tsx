import { SiInstagram, SiX, SiLinkedin, SiGithub, SiTiktok, SiYoutube } from 'react-icons/si';
import { Globe } from 'lucide-react';
import SocialLinkCard from './SocialLinkCard';

export interface SocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  username?: string;
  icon: 'instagram' | 'twitter' | 'linkedin' | 'github' | 'tiktok' | 'youtube' | 'website';
}

interface SocialLinksProps {
  links: SocialLink[];
}

const iconMap = {
  instagram: <SiInstagram className="w-full h-full" />,
  twitter: <SiX className="w-full h-full" />,
  linkedin: <SiLinkedin className="w-full h-full" />,
  github: <SiGithub className="w-full h-full" />,
  tiktok: <SiTiktok className="w-full h-full" />,
  youtube: <SiYoutube className="w-full h-full" />,
  website: <Globe className="w-full h-full" />,
};

export default function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="space-y-4" data-testid="container-social-links">
      {links.map((link) => (
        <SocialLinkCard
          key={link.id}
          icon={iconMap[link.icon]}
          label={link.label}
          url={link.url}
          username={link.username}
        />
      ))}
    </div>
  );
}
