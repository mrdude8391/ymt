import type { Lion } from "@/content/lions";

// A lion's portrait with its name and colours. Renders an <li>.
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

export default LionCard;
