interface XPProgressBarProps {
  currentXP: number;
  nextLevelXP: number;
}

export default function XPProgressBar({ currentXP, nextLevelXP }: XPProgressBarProps) {
  const progress = (currentXP / nextLevelXP) * 100;

  return (
    <div className="w-full" data-testid="xp-progress-bar">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-medium text-muted-foreground">
          {currentXP.toLocaleString()} / {nextLevelXP.toLocaleString()} XP
        </span>
        <span className="text-xs font-semibold text-primary">
          {Math.round(progress)}%
        </span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-500 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
