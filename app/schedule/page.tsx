import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import {
  SCHEDULE_2026,
  type Performance,
  type ScheduleDay,
} from "@/content/schedule-2026";
import MapLink from "@/components/MapLink";

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "YMT Lion Dance's 2026 Lunar New Year performance schedule.",
};

const SchedulePage = () => {
  return (
    
      <FadeIn className="max-container padding-container flex flex-col gap-16 my-10"
      >
        <h1 className="bold-32 text-gold-100">Schedule</h1>
        <section className="flexCenter flex-col gap-10 mb-10">
          <div className="container">
            <h2 className="mb-8">2026 Lunar New Year Performances Schedule</h2>
            <div className="container-inner">
              <ul className="day-list flex flex-col gap-4">
                {SCHEDULE_2026.map((day: ScheduleDay) => (
                  <li
                    key={day.date.toLocaleDateString("en-US", {
                      month: "numeric",
                      day: "numeric",
                    })}
                    className="day-container py-2"
                  >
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
                ))}
              </ul>
            </div>
          </div>
        </section>
      </FadeIn>

  );
};

export default SchedulePage;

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
