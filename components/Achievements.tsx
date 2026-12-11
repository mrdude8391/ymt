import { ACHIEVEMENTS } from "@/content/achievements";

// Competition results, as a plain list under the home page introduction.
const Achievements = () => {
  return (
    <div className="w-full">
      <p>Competitions:</p>
      <ul>
        {ACHIEVEMENTS.map((achievement) => (
          <li key={achievement}>{achievement}</li>
        ))}
      </ul>
    </div>
  );
};

export default Achievements;
