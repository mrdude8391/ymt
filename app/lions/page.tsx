import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import { LIONS } from "@/content/lions";
import LionGroup from "./_components/LionGroup";

export const metadata: Metadata = {
  title: "Meet the Lions",
  description:
    "Meet YMT's traditional and LED lions.",
};

const LionsPage = () => {
  return (

      <FadeIn className="max-container padding-container flex flex-col gap-16 my-10"
      >
        <h1 className="bold-32 text-gold-100">
          Meet the Lions
          <span>
            <p>Traditional and LED</p>
          </span>
        </h1>

        <section className="body mb-10">
          <div className="body-inner flex flex-col gap-16 my-10">
            <LionGroup
              title="Main Lions"
              lions={LIONS.filter((lion) => lion.type === "traditional")}
            />
            <hr className=" shadow " />
            <LionGroup
              title="LED Lions"
              lions={LIONS.filter((lion) => lion.type === "led")}
            />
          </div>
        </section>
      </FadeIn>

  );
};

export default LionsPage;
