import { Badge } from "@/components/ui/badge";

type Difficulty = "Easy" | "Medium" | "Hard";

interface DifficultyBadgeProps {
  difficulty: Difficulty;
}

export default function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const colors = {
    Easy: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    Hard: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <Badge
      className={`${colors[difficulty]} font-semibold no-default-hover-elevate no-default-active-elevate`}
      data-testid={`badge-difficulty-${difficulty.toLowerCase()}`}
    >
      {difficulty}
    </Badge>
  );
}
