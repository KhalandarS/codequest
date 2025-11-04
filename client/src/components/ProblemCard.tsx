import { CheckCircle, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import DifficultyBadge from "./DifficultyBadge";

type Difficulty = "Easy" | "Medium" | "Hard";

interface ProblemCardProps {
  id: number;
  title: string;
  description: string;
  difficulty: Difficulty;
  tags: string[];
  solved?: boolean;
  onClick?: () => void;
}

export default function ProblemCard({
  id,
  title,
  description,
  difficulty,
  tags,
  solved = false,
  onClick,
}: ProblemCardProps) {
  return (
    <div
      className="p-6 rounded-xl border bg-card hover-elevate active-elevate-2 cursor-pointer transition-transform hover:scale-[1.02]"
      onClick={onClick}
      data-testid={`problem-card-${id}`}
    >
      <div className="flex items-start justify-between mb-3">
        <DifficultyBadge difficulty={difficulty} />
        {solved && (
          <CheckCircle className="h-5 w-5 text-green-500" data-testid="icon-solved" />
        )}
      </div>
      <h3 className="text-lg font-semibold text-card-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{description}</p>
      <div className="flex items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs"
              data-testid={`tag-${tag.toLowerCase()}`}
            >
              <Tag className="h-3 w-3 mr-1" />
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
