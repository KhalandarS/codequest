import { Flame } from "lucide-react";

interface StreakDay {
  day: string;
  solved: number;
  maxSolved: number;
}

interface StreakCalendarProps {
  days: StreakDay[];
  currentStreak: number;
}

export default function StreakCalendar({ days, currentStreak }: StreakCalendarProps) {
  const getIntensity = (solved: number, max: number) => {
    if (solved === 0) return "bg-muted";
    const ratio = solved / max;
    if (ratio >= 0.75) return "bg-primary";
    if (ratio >= 0.5) return "bg-primary/70";
    if (ratio >= 0.25) return "bg-primary/40";
    return "bg-primary/20";
  };

  return (
    <div className="p-6 rounded-xl border bg-card" data-testid="streak-calendar">
      <div className="flex items-center gap-2 mb-4">
        <Flame className="h-5 w-5 text-orange-500" />
        <h3 className="text-lg font-semibold text-card-foreground">
          {currentStreak} Day Streak
        </h3>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => (
          <div key={index} className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-md ${getIntensity(day.solved, day.maxSolved)} transition-colors flex items-center justify-center`}
              title={`${day.day}: ${day.solved} problems solved`}
            >
              {day.solved > 0 && (
                <span className="text-xs font-semibold text-primary-foreground">
                  {day.solved}
                </span>
              )}
            </div>
            <span className="text-xs text-muted-foreground mt-1">{day.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
