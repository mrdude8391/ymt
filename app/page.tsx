import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import GroupPhoto from "@/components/GroupPhoto";
import Services from "@/components/Services";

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
