import Hero from "./_components/home/Hero";
import LogoMarquee from "./_components/home/LogoMarquee";
import GroupPhoto from "./_components/home/GroupPhoto";
import Services from "./_components/home/Services";

export default function HomePage() {
  return (
    <>
      <section className="max-container padding-container flexCenter flex-col gap-8 py-4 pb-24 lg:py-12">
        <Hero />
        {/* Previous Clients */}
        <div className="w-full mb-8">
          <LogoMarquee />
        </div>
        <GroupPhoto />
      </section>
      <Services />
    </>
  );
}
