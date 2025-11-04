import { Trophy, Zap, Code, Flame } from "lucide-react";
import StatCard from "@/components/StatCard";
import StreakCalendar from "@/components/StreakCalendar";
import LevelBadge from "@/components/LevelBadge";
import XPProgressBar from "@/components/XPProgressBar";
import ProblemCard from "@/components/ProblemCard";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const mockDays = [
    { day: "Mon", solved: 2, maxSolved: 5 },
    { day: "Tue", solved: 4, maxSolved: 5 },
    { day: "Wed", solved: 1, maxSolved: 5 },
    { day: "Thu", solved: 5, maxSolved: 5 },
    { day: "Fri", solved: 3, maxSolved: 5 },
    { day: "Sat", solved: 0, maxSolved: 5 },
    { day: "Sun", solved: 2, maxSolved: 5 },
  ];

  const featuredProblems = [
    {
      id: 1,
      title: "Two Sum",
      description: "Find two numbers that add up to a target value in an array.",
      difficulty: "Easy" as const,
      tags: ["Array", "Hash Table"],
      solved: true,
    },
    {
      id: 2,
      title: "Valid Parentheses",
      description: "Determine if a string of parentheses is valid.",
      difficulty: "Easy" as const,
      tags: ["Stack", "String"],
      solved: false,
    },
    {
      id: 3,
      title: "Binary Tree Level Order Traversal",
      description: "Return level order traversal of a binary tree's nodes.",
      difficulty: "Medium" as const,
      tags: ["Tree", "BFS"],
      solved: false,
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Track your coding progress and achievements</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Trophy} label="Current Level" value="5" trend="+1 this week" />
        <StatCard icon={Zap} label="Total XP" value="3,520" trend="+450 this week" />
        <StatCard icon={Code} label="Problems Solved" value="47" trend="+8 this week" />
        <StatCard icon={Flame} label="Current Streak" value="5" trend="Keep it up!" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <StreakCalendar days={mockDays} currentStreak={5} />
        </div>
        <div className="p-6 rounded-xl border bg-card">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Your Progress</h3>
          <div className="flex justify-center mb-6">
            <LevelBadge
              level={5}
              title="Algo Pro"
              currentXP={3520}
              nextLevelXP={5000}
              size="lg"
            />
          </div>
          <XPProgressBar currentXP={3520} nextLevelXP={5000} />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Daily Challenge</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredProblems.map((problem) => (
            <ProblemCard
              key={problem.id}
              {...problem}
              onClick={() => setLocation(`/problem/${problem.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
