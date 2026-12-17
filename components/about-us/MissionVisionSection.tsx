"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Target,
  Eye,
} from "lucide-react";
import { renvoContentData } from "@/data";

const missionVision = renvoContentData["components_about-us_MissionVisionSection"]["missionVision"].map(
  (item, index) => ({ ...item, Icon: [Target, Eye][index] }),
);

export default function MissionVisionSection() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="mission-vision"
      className="relative isolate overflow-hidden bg-[#F4F6F8] py-20 sm:py-24 lg:py-28"
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-[0.035]"
        style={{
          backgroundImage: renvoContentData["components_about-us_MissionVisionSection"].backgroundImages[0],
        }}
      />

      {/* DECORATIVE GLOW */}
      <div className="pointer-events-none absolute -left-40 top-40 -z-10 h-96 w-96 rounded-full bg-[#F07824]/[0.07] blur-[120px]" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* SECTION HEADING */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-14 max-w-[750px] text-center sm:mb-16"
        >
          {/* BADGE */}

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#F07824]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12] sm:text-xs">
              {renvoContentData["components_about-us_MissionVisionSection"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          {/* HEADING */}
          <h2 className="mt-2 text-[32px] font-extrabold leading-tight tracking-[-0.035em] text-[#0B1F33] sm:text-[40px] md:text-[46px]">
            {renvoContentData["components_about-us_MissionVisionSection"].strings["text002"]}<span className="text-[#F07824]">{renvoContentData["components_about-us_MissionVisionSection"].strings["text003"]}</span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-5 max-w-[620px] text-[13px] leading-7 text-[#64748B] sm:text-[15px]">
            {renvoContentData["components_about-us_MissionVisionSection"].strings["text004"]}</p>

          {/* ACCENT */}
          <div className="mx-auto mt-6 flex items-center justify-center gap-1.5">
            <span className="h-[3px] w-9 rounded-full bg-[#F07824]" />
            <span className="h-[3px] w-3 rounded-full bg-[#F07824]/40" />
          </div>
        </motion.div>

        {/* MISSION & VISION CARDS */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-9">
          {missionVision.map(({ title, description, Icon }, index) => (
            <motion.div
              key={index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              className="group rounded-xl border border-[#DCE3E9] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#F07824]/50 hover:shadow-xl sm:p-9 lg:p-10"
            >
              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF1E7] text-[#F07824] transition-all duration-300 group-hover:bg-[#F07824] group-hover:text-white">
                <Icon size={27} strokeWidth={1.8} />
              </div>

              {/* Content */}
              <h3 className="mt-6 text-2xl font-bold text-[#0B1F33]">
                {title}
              </h3>

              <div className="mt-3 h-[3px] w-10 rounded-full bg-[#F07824] transition-all duration-300 group-hover:w-16" />

              <p className="mt-5 text-sm leading-8 text-[#64748B] sm:text-[15px]">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
