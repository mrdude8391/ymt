import type { Performance } from "@/content/schedule-2026";
import MapLink from "./MapLink";

// One performance. Renders two <li>s (desktop and mobile layouts) and lets
// CSS show the right one, so use it directly inside a <ul>.
const PerformanceRow = ({
  date,
  performance,
}: {
  date: Date;
  performance: Performance;
}) => {
  return (
    <>
      {/* Desktop Screens > lg size */}
      <li className="hidden lg:grid grid-cols-2 lg:grid-cols-5 event-container border-t border-t-white/10 pt-2 pb-4 font-[spartan] ">
        <p className="text-2xl col-span-2">{performance.location}</p>
        <p className="text-lg font-light">
          {date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </p>
        <p className="text-lg font-light">{performance.time}</p>
        <MapLink address={performance.address} note={performance.note} />
      </li>

      {/* Mobile Screens < lg size */}
      <li className="grid grid-cols-3 lg:hidden event-container border-t border-t-gray-90 pt-2 pb-4 font-[spartan] ">
        <div className="col-span-2">
          <h4 className="font-semibold">{performance.location}</h4>
          <MapLink address={performance.address} note={performance.note} />
        </div>
        <div>
          <p className="text-md text-end">
            {date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </p>
          <p className="text-md text-end">{performance.time}</p>
        </div>
      </li>
    </>
  );
};

export default PerformanceRow;
