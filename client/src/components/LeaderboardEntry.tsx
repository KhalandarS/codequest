import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Medal } from "lucide-react";

interface LeaderboardEntryProps {
  rank: number;
  name: string;
  avatar?: string;
  xp: number;
  isCurrentUser?: boolean;
}

export default function LeaderboardEntry({
  rank,
  name,
  avatar,
  xp,
  isCurrentUser = false,
}: LeaderboardEntryProps) {
  const getMedalColor = (rank: number) => {
    if (rank === 1) return "text-yellow-500";
    if (rank === 2) return "text-gray-400";
    if (rank === 3) return "text-amber-600";
    return "";
  };

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`flex items-center justify-between p-4 rounded-lg hover-elevate ${
        isCurrentUser ? "border-2 border-primary bg-primary/5" : ""
      }`}
      data-testid={`leaderboard-entry-${rank}`}
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-8 h-8">
          {rank <= 3 ? (
            <Medal className={`h-6 w-6 ${getMedalColor(rank)}`} />
          ) : (
            <span className="text-lg font-bold text-muted-foreground">{rank}</span>
          )}
        </div>
        <Avatar className="h-10 w-10">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-foreground">
            {name}
            {isCurrentUser && (
              <span className="ml-2 text-xs text-primary">(You)</span>
            )}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-lg font-bold text-foreground" data-testid={`xp-${rank}`}>
          {xp.toLocaleString()}
        </p>
        <p className="text-xs text-muted-foreground">XP</p>
      </div>
    </div>
  );
}
