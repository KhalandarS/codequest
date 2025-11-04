import EmptyState from "../EmptyState";
import { Code } from "lucide-react";
import emptyImage from "@assets/generated_images/Empty_state_coding_illustration_c83f0581.png";

export default function EmptyStateExample() {
  return (
    <div className="p-8 space-y-8">
      <EmptyState
        icon={Code}
        title="No problems solved yet"
        description="Start your coding journey by solving your first problem!"
        actionLabel="Browse Problems"
        onAction={() => console.log("Browse clicked")}
      />
      <EmptyState
        image={emptyImage}
        title="Build your streak"
        description="Solve at least one problem every day to build your coding streak."
        actionLabel="Start Coding"
        onAction={() => console.log("Start clicked")}
      />
    </div>
  );
}
