import AchievementBadge from "../AchievementBadge";
import { Trophy, Star, Zap, Award } from "lucide-react";
import achievementImage from "@assets/generated_images/Achievement_trophy_badge_icon_f92b8663.png";

export default function AchievementBadgeExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8">
      <AchievementBadge
        icon={Trophy}
        title="First Blood"
        description="Solve your first problem"
        unlocked={true}
        image={achievementImage}
      />
      <AchievementBadge
        icon={Zap}
        title="Speed Demon"
        description="Solve 5 problems in one day"
        unlocked={true}
      />
      <AchievementBadge
        icon={Star}
        title="Week Warrior"
        description="Maintain a 7-day streak"
        unlocked={false}
      />
      <AchievementBadge
        icon={Award}
        title="Century Club"
        description="Solve 100 problems"
        unlocked={false}
      />
    </div>
  );
}
