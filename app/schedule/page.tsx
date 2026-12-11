import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import { SCHEDULE_2026 } from "@/content/schedule-2026";
import ScheduleDayItem from "./_components/ScheduleDayItem";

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
                {SCHEDULE_2026.map((day) => (
                  <ScheduleDayItem key={day.date.toISOString()} day={day} />
                ))}
              </ul>
            </div>
          </div>
        </section>
      </FadeIn>

  );
};

export default SchedulePage;
