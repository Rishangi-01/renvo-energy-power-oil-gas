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
    <section className="bg-[#F4F6F8] py-8 sm:py-12 lg:py-12">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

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
