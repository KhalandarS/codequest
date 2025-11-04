interface LevelBadgeProps {
  level: number;
  title: string;
  currentXP: number;
  nextLevelXP: number;
  size?: "sm" | "md" | "lg";
}

export default function LevelBadge({
  level,
  title,
  currentXP,
  nextLevelXP,
  size = "md",
}: LevelBadgeProps) {
  const progress = (currentXP / nextLevelXP) * 100;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-20 h-20",
    lg: "w-24 h-24",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <div className="flex flex-col items-center" data-testid={`level-badge-${level}`}>
      <div className={`relative ${sizeClasses[size]}`}>
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="4"
          />
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`${textSizes[size]} font-bold font-accent text-foreground`}>
            {level}
          </span>
        </div>
      </div>
      <p className="text-sm font-semibold text-foreground mt-2 font-accent">
        Level {level}: {title}
      </p>
    </div>
  );
}
