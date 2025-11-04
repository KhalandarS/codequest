import StatCard from "../StatCard";
import { Trophy, Zap, Code, Flame } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8">
      <StatCard icon={Trophy} label="Current Level" value="5" trend="+1 this week" />
      <StatCard icon={Zap} label="Total XP" value="3,520" trend="+450 this week" />
      <StatCard icon={Code} label="Problems Solved" value="47" trend="+8 this week" />
      <StatCard icon={Flame} label="Current Streak" value="5" trend="Keep it up!" />
    </div>
  );
}
