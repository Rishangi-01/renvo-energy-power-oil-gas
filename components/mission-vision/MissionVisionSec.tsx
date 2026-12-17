"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Target, Eye } from "lucide-react";
import { renvoContentData } from "@/data";

const missionVision = renvoContentData["components_mission-vision_MissionVisionSec"]["missionVision"].map(
  (item, index) => ({ ...item, Icon: [Target, Eye][index] }),
);

export default function MissionVisionSec() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F4F6F8] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-14"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#F07824]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12] sm:text-xs">
              {renvoContentData["components_mission-vision_MissionVisionSec"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0B1F33] sm:text-4xl lg:text-5xl">
            {renvoContentData["components_mission-vision_MissionVisionSec"].strings["text002"]}</h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#F07824]" />

          <p className="mt-5 text-sm leading-7 text-[#64748B] sm:text-base">
            {renvoContentData["components_mission-vision_MissionVisionSec"].strings["text003"]}</p>
        </motion.div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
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
