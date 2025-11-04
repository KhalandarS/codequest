import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import LevelBadge from "@/components/LevelBadge";
import XPProgressBar from "@/components/XPProgressBar";
import AchievementBadge from "@/components/AchievementBadge";
import StreakCalendar from "@/components/StreakCalendar";
import { Trophy, Star, Zap, Award, Settings } from "lucide-react";
import achievementImage from "@assets/generated_images/Achievement_trophy_badge_icon_f92b8663.png";
import shieldImage from "@assets/generated_images/Code_mastery_shield_badge_0d95c47c.png";

export default function Profile() {
  const mockDays = [
    { day: "Mon", solved: 2, maxSolved: 5 },
    { day: "Tue", solved: 4, maxSolved: 5 },
    { day: "Wed", solved: 1, maxSolved: 5 },
    { day: "Thu", solved: 5, maxSolved: 5 },
    { day: "Fri", solved: 3, maxSolved: 5 },
    { day: "Sat", solved: 0, maxSolved: 5 },
    { day: "Sun", solved: 2, maxSolved: 5 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-foreground">Profile</h1>
        <Button variant="outline" data-testid="button-settings">
          <Settings className="h-4 w-4 mr-2" />
          Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <Card className="p-6 text-center">
          <Avatar className="h-24 w-24 mx-auto mb-4">
            <AvatarImage src={undefined} />
            <AvatarFallback className="text-2xl">JD</AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold text-foreground mb-1">John Doe</h2>
          <p className="text-muted-foreground mb-4">Year 3 • Computer Science</p>
          <div className="flex justify-center">
            <LevelBadge
              level={5}
              title="Algo Pro"
              currentXP={3520}
              nextLevelXP={5000}
              size="md"
            />
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-foreground mb-4">Level Progress</h3>
          <XPProgressBar currentXP={3520} nextLevelXP={5000} />
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">47</p>
              <p className="text-sm text-muted-foreground">Problems Solved</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">3,520</p>
              <p className="text-sm text-muted-foreground">Total XP</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">5</p>
              <p className="text-sm text-muted-foreground">Day Streak</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mb-8">
        <StreakCalendar days={mockDays} currentStreak={5} />
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Achievements</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
            title="Code Master"
            description="Solve 50 problems"
            unlocked={true}
            image={shieldImage}
          />
          <AchievementBadge
            icon={Award}
            title="Week Warrior"
            description="Maintain a 7-day streak"
            unlocked={false}
          />
          <AchievementBadge
            icon={Trophy}
            title="Century Club"
            description="Solve 100 problems"
            unlocked={false}
          />
          <AchievementBadge
            icon={Star}
            title="Perfectionist"
            description="Get 10 perfect submissions"
            unlocked={false}
          />
        </div>
      </div>
    </div>
  );
}
