import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";

interface SocialLinkCardProps {
  icon: React.ReactNode;
  label: string;
  url: string;
  username?: string;
}

export default function SocialLinkCard({ icon, label, url, username }: SocialLinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full"
      data-testid={`link-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <Card className="h-16 flex items-center px-6 hover-elevate active-elevate-2 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-6 h-6 flex items-center justify-center text-foreground" data-testid={`icon-${label.toLowerCase().replace(/\s+/g, '-')}`}>
            {icon}
          </div>
          <div className="flex-1 flex flex-col items-start">
            <span className="text-base font-medium" data-testid={`text-${label.toLowerCase().replace(/\s+/g, '-')}-label`}>
              {label}
            </span>
            {username && (
              <span className="text-sm text-muted-foreground" data-testid={`text-${label.toLowerCase().replace(/\s+/g, '-')}-username`}>
                {username}
              </span>
            )}
          </div>
          <ExternalLink className="w-4 h-4 text-muted-foreground" />
        </div>
      </Card>
    </a>
  );
}
