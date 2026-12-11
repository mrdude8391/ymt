"use client";
import { motion } from "framer-motion";
import { HOME_GROUP_PHOTO } from "@/content/gallery";
import { delayedFadeInUp } from "@/lib/motion";

// Large team photo near the bottom of the home page; fades up when scrolled into view.
const GroupPhoto = () => {
  return (
    <motion.div
      variants={delayedFadeInUp(0.25)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-75px" }}
    >
      <img src={HOME_GROUP_PHOTO.src} alt={HOME_GROUP_PHOTO.alt} />
    </motion.div>
  );
};

export default GroupPhoto;
