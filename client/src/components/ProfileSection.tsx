import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProfileSectionProps {
  name: string;
  bio: string;
  imageUrl: string;
  initials?: string;
}

export default function ProfileSection({ name, bio, imageUrl, initials }: ProfileSectionProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-4 py-8">
      <Avatar className="w-28 h-28 md:w-32 md:h-32 border-4 border-card shadow-lg">
        <AvatarImage src={imageUrl} alt={name} />
        <AvatarFallback className="text-2xl font-semibold">
          {initials || name.split(' ').map(n => n[0]).join('')}
        </AvatarFallback>
      </Avatar>
      
      <div className="space-y-2 px-6">
        <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-profile-name">
          {name}
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed max-w-sm" data-testid="text-profile-bio">
          {bio}
        </p>
      </div>
    </div>
  );
}
