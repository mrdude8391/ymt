import type { Lion } from "@/content/lions";
import LionCard from "./LionCard";

// A titled grid of lions.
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

export default LionGroup;
