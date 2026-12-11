"use client";
import { motion } from "framer-motion";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/content/services";
import { delayedFadeInUp } from "@/lib/motion";

const Services = () => {
  return (
    <section className=" max-container padding-container mb-12">
      <div className="flexCenter flex-col gap-8 py-4 px-4">
        <motion.h1
          variants={delayedFadeInUp(0.25)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="text-6xl text-gold-100 text-center"
        >
          Our Services
        </motion.h1>
        <div className="flex flex-col lg:flex-row gap-4">
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
