import XPProgressBar from "../XPProgressBar";

export default function XPProgressBarExample() {
  return (
    <div className="p-8 max-w-md">
      <XPProgressBar currentXP={1250} nextLevelXP={2000} />
    </div>
  );
}
