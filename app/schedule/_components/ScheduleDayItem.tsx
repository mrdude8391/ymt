import type { ScheduleDay } from "@/content/schedule-2026";
import PerformanceRow from "./PerformanceRow";

// One day of the schedule: a date heading followed by that day's performances.
const ScheduleDayItem = ({ day }: { day: ScheduleDay }) => {
  return (
    <li className="day-container py-2">
      <div className="flex w-full">
        {/* Desktop View */}
        <h3 className="hidden lg:block mb-8">
          {day.date.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            weekday: "long",
          })}
        </h3>
        {/* Mobile View */}
        <h3 className="lg:hidden mb-8">
          {day.date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            weekday: "long",
          })}
        </h3>
        <hr className="flex-grow m-3.5  bg-white"></hr>
      </div>
      <ul className="events-list">
        {day.performances.map((performance, idx) => (
          <PerformanceRow
            key={`${performance.time}-${idx}`}
            date={day.date}
            performance={performance}
          />
        ))}
      </ul>
    </li>
  );
};

export default ScheduleDayItem;
