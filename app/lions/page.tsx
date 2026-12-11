import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import { LIONS, type Lion } from "@/content/lions";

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

const LionCard = ({ lion }: { lion: Lion }) => {
  return (
    <li className="flex flex-col">
      <img
        src={lion.image}
        alt={`lion picture ${lion.name} ${lion.colors}`}
        width={400}
        height={"auto"}
      />
      <div className="font-[spartan]  p-4">
        <p className="text-start absolute justify-start">{lion.name}.</p>
        <p className="text-center">{lion.colors}</p>
      </div>
    </li>
  );
};

const LionGroup = ({ title, lions }: { title: string; lions: Lion[] }) => {
  return (
    <div className="flexCenter flex-col">
      <h2 className="bold-32">{title}</h2>
      <div className="lion-cards-container flex flex-col flex-initial justify-center">
        <ul className="flex lg:grid justify-evenly flex-col flex-wrap lg:grid-cols-3 gap-16 my-10">
          {lions.map((lion) => (
            <LionCard key={lion.name} lion={lion} />
          ))}
        </ul>
      </div>
    </div>
  );
};
