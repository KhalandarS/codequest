import DifficultyBadge from "../DifficultyBadge";

export default function DifficultyBadgeExample() {
  return (
    <div className="flex gap-2 p-8">
      <DifficultyBadge difficulty="Easy" />
      <DifficultyBadge difficulty="Medium" />
      <DifficultyBadge difficulty="Hard" />
    </div>
  );
}
