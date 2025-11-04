import LeaderboardEntry from "../LeaderboardEntry";

export default function LeaderboardEntryExample() {
  return (
    <div className="max-w-2xl p-8 space-y-2">
      <LeaderboardEntry rank={1} name="Alice Johnson" xp={8500} />
      <LeaderboardEntry rank={2} name="Bob Smith" xp={7200} />
      <LeaderboardEntry rank={3} name="Charlie Davis" xp={6800} />
      <LeaderboardEntry rank={4} name="You" xp={5400} isCurrentUser={true} />
      <LeaderboardEntry rank={5} name="Eve Wilson" xp={4900} />
    </div>
  );
}
