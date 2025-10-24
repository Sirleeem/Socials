import SocialLinkCard from '../SocialLinkCard';
import { SiInstagram } from 'react-icons/si';

export default function SocialLinkCardExample() {
  return (
    <div className="max-w-md mx-auto p-6">
      <SocialLinkCard
        icon={<SiInstagram className="w-full h-full" />}
        label="Instagram"
        url="https://instagram.com"
        username="@alexmorgan"
      />
    </div>
  );
}
