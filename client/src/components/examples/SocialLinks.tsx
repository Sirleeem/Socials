import SocialLinks, { type SocialLink } from '../SocialLinks';

const mockLinks: SocialLink[] = [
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
    platform: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/alexmorgan',
    username: 'Alex Morgan',
    icon: 'linkedin',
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
    platform: 'youtube',
    label: 'YouTube',
    url: 'https://youtube.com/@alexmorgan',
    username: '@alexmorgan',
    icon: 'youtube',
  },
  {
    id: '6',
    platform: 'website',
    label: 'Portfolio Website',
    url: 'https://alexmorgan.com',
    icon: 'website',
  },
];

export default function SocialLinksExample() {
  return (
    <div className="max-w-md mx-auto p-6">
      <SocialLinks links={mockLinks} />
    </div>
  );
}
