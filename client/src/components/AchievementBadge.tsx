import { LucideIcon, Lock } from "lucide-react";

interface AchievementBadgeProps {
  icon: LucideIcon;
  title: string;
  description: string;
  unlocked?: boolean;
  image?: string;
}

export default function AchievementBadge({
  icon: Icon,
  title,
  description,
  unlocked = false,
  image,
}: AchievementBadgeProps) {
  return (
    <div
      className={`p-4 rounded-xl border bg-card text-center ${!unlocked && "opacity-40"}`}
      data-testid={`achievement-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="relative w-16 h-16 mx-auto rounded-full flex items-center justify-center bg-primary/10 mb-3">
        {unlocked ? (
          image ? (
            <img src={image} alt={title} className="w-12 h-12 object-contain" />
          ) : (
            <Icon className="h-8 w-8 text-primary" />
          )
        ) : (
          <Lock className="h-8 w-8 text-muted-foreground" />
        )}
      </div>
      <h4 className="text-sm font-semibold text-card-foreground mb-1">{title}</h4>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  );
}
