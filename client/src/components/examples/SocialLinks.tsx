import SocialLinks from '../SocialLinks';
import { type SocialLink } from '@shared/schema';

const mockLinks: SocialLink[] = [
  {
    id: '1',
    profileId: 'demo',
    platform: 'instagram',
    label: 'Instagram',
    url: 'https://instagram.com/alexmorgan',
    username: '@alexmorgan',
    icon: 'instagram',
    order: 0,
  },
  {
    id: '2',
    profileId: 'demo',
    platform: 'twitter',
    label: 'Twitter',
    url: 'https://twitter.com/alexmorgan',
    username: '@alexmorgan',
    icon: 'twitter',
    order: 1,
  },
  {
    id: '3',
    profileId: 'demo',
    platform: 'snapchat',
    label: 'Snapchat',
    url: 'https://snapchat.com/add/alexmorgan',
    username: '@alexmorgan',
    icon: 'snapchat',
    order: 2,
  },
  {
    id: '4',
    profileId: 'demo',
    platform: 'github',
    label: 'GitHub',
    url: 'https://github.com/alexmorgan',
    username: '@alexmorgan',
    icon: 'github',
    order: 3,
  },
  {
    id: '5',
    profileId: 'demo',
    platform: 'reddit',
    label: 'Reddit',
    url: 'https://reddit.com/user/alexmorgan',
    username: 'u/alexmorgan',
    icon: 'reddit',
    order: 4,
  },
  {
    id: '6',
    profileId: 'demo',
    platform: 'website',
    label: 'Portfolio Website',
    url: 'https://alexmorgan.com',
    username: null,
    icon: 'website',
    order: 5,
  },
];

export default function SocialLinksExample() {
  return (
    <div className="max-w-md mx-auto p-6">
      <SocialLinks links={mockLinks} />
    </div>
  );
}
