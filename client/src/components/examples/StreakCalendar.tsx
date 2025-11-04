import StreakCalendar from "../StreakCalendar";

export default function StreakCalendarExample() {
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
    <div className="p-8 max-w-md">
      <StreakCalendar days={mockDays} currentStreak={5} />
    </div>
  );
}
