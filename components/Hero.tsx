"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Achievements from "@/components/Achievements";
import { staggerContainer, fadeInUp } from "@/lib/motion";

// Top of the home page: logo, introduction, competition results and the
// main call to action. Each block fades up in turn.
const Hero = () => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="flexCenter flex-col gap-8"
    >
      <motion.div variants={fadeInUp}>
        {/* Logo */}
        <Image width={200} height={200} src="/ymt-logo.png" alt="YMT Logo" />
      </motion.div>

      {/* Intro Message */}
      <motion.div
        variants={fadeInUp}
        className="max-w-3xl flex flex-col items-center"
      >
        {/* 2026 Schedule */}
        {/* <Link href="/schedule">
          <button className="px-8 py-2 text-2xl mb-8 shadow-md rounded-lg text-white bg-gold-100 hover:bg-gold-120 ">
            2026 Lunar New Year Performance Schedule
          </button>
        </Link> */}
        <h2 className="pb-8  text-center text-gold-100">
          YMT Toronto Lion Dance
        </h2>

        <p className="text-justify ">
          Yi Mo Tong (YMT) Lion Dance brings together over 25 years of
          combined experience, blending Chinese tradition with athleticism and
          artistry. In 2026, we secured 2nd place at the Canadian National
          Lion Dance Championship and in 2024 secured 3rd. We are passionate
          about elevating lion dance as both a competitive sport and a vital
          part of Canada&apos;s multicultural heritage. From grand openings
          and corporate events to weddings and cultural celebrations, YMT
          brings energy, tradition, and good fortune to every occasion.
        </p>
        <Achievements />
      </motion.div>

      {/* Book Button */}
      <motion.div variants={fadeInUp} className="flexCenter mb-8 py-4">
        <Link href="/booking">
          <button className="px-16 pt-4 py-2 text-4xl shadow-md bg-gold-100 text-white rounded-lg hover:bg-gold-120 font-[spartan]">
            Book Now ↗
          </button>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default Hero;
