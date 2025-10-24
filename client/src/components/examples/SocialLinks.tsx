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
