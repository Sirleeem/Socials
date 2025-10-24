import ProfileSection from '../ProfileSection';
import profileImage from '@assets/generated_images/Professional_profile_picture_placeholder_a7f29070.png';

export default function ProfileSectionExample() {
  return (
    <ProfileSection
      name="Alex Morgan"
      bio="Creative designer & developer sharing inspiration, tutorials, and projects"
      imageUrl={profileImage}
      initials="AM"
    />
  );
}
