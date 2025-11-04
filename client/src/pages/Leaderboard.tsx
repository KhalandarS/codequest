import LeaderboardEntry from "@/components/LeaderboardEntry";
import { Trophy } from "lucide-react";

export default function Leaderboard() {
  const leaderboardData = [
    { rank: 1, name: "Alice Johnson", xp: 12500, avatar: undefined },
    { rank: 2, name: "Bob Smith", xp: 11200, avatar: undefined },
    { rank: 3, name: "Charlie Davis", xp: 10800, avatar: undefined },
    { rank: 4, name: "Diana Prince", xp: 9500, avatar: undefined },
    { rank: 5, name: "You", xp: 8400, avatar: undefined, isCurrentUser: true },
    { rank: 6, name: "Frank Castle", xp: 7900, avatar: undefined },
    { rank: 7, name: "Grace Lee", xp: 7200, avatar: undefined },
    { rank: 8, name: "Henry Morgan", xp: 6800, avatar: undefined },
    { rank: 9, name: "Ivy Chen", xp: 6400, avatar: undefined },
    { rank: 10, name: "Jack Ryan", xp: 6100, avatar: undefined },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Trophy className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold text-foreground">Leaderboard</h1>
        </div>
        <p className="text-muted-foreground">
          Top performers in your department
        </p>
      </div>

      <div className="p-6 rounded-xl border bg-card">
        <div className="space-y-2">
          {leaderboardData.map((entry) => (
            <LeaderboardEntry
              key={entry.rank}
              rank={entry.rank}
              name={entry.name}
              avatar={entry.avatar}
              xp={entry.xp}
              isCurrentUser={entry.isCurrentUser}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
