import LevelBadge from "../LevelBadge";

export default function LevelBadgeExample() {
  return (
    <div className="flex gap-8 p-8">
      <LevelBadge
        level={3}
        title="Code Explorer"
        currentXP={1250}
        nextLevelXP={2000}
        size="sm"
      />
      <LevelBadge
        level={5}
        title="Algo Pro"
        currentXP={3500}
        nextLevelXP={5000}
        size="md"
      />
      <LevelBadge
        level={10}
        title="Code Master"
        currentXP={8000}
        nextLevelXP={10000}
        size="lg"
      />
    </div>
  );
}
