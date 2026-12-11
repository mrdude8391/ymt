"use client";
import { motion } from "framer-motion";
import type { Service } from "@/content/services";
import { delayedFadeInUp } from "@/lib/motion";

// Title, image and caption for one service; fades up when scrolled into view.
const ServiceCard = ({ service }: { service: Service }) => {
  return (
    <motion.div
      variants={delayedFadeInUp(0.25)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-75px" }}
      className="flex flex-col justify-between gap-8 py-4 px-4"
    >
      <h2 className="text-center text-gold-100">{service.title}</h2>
      <div className="flexCenter flex-col gap-4">
        <img
          src={service.image}
          alt={service.alt}
          className="h-96 w-96 object-cover"
        />
        <p className="text-center p-4 md:text-2xl ">{service.caption}</p>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
