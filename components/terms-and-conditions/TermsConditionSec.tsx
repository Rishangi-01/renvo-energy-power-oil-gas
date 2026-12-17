"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FileText, ShieldCheck } from "lucide-react";
import { renvoContentData } from "@/data";

const termsData = renvoContentData["components_terms-and-conditions_TermsConditionSec"]["termsData"];

export default function TermsConditionSec() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24 w-full">
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#F07824]/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* SECTION HEADING */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#F07824]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12] sm:text-xs">
              {renvoContentData["components_terms-and-conditions_TermsConditionSec"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F33] sm:text-4xl lg:text-[46px]">
            {renvoContentData["components_terms-and-conditions_TermsConditionSec"].strings["text002"]}</h2>

          <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-[#F07824]" />

          <p className="mt-5 text-sm leading-7 text-[#64748B] sm:text-base">
            {renvoContentData["components_terms-and-conditions_TermsConditionSec"].strings["text003"]}</p>
        </motion.div>

        {/* TERMS LIST */}
        <div className="space-y-4">
          {termsData.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.04 }}
              className="group relative overflow-hidden rounded-xl border border-[#DCE3E9] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#F07824]/50 hover:shadow-[0_12px_35px_rgba(11,31,51,0.07)] sm:p-7"
            >
              {/* LEFT ACCENT */}
              <div className="absolute bottom-0 left-0 top-0 w-[3px] origin-bottom scale-y-0 bg-[#F07824] transition-transform duration-500 group-hover:scale-y-100" />

              <div className="flex items-start gap-4 sm:gap-6">
                {/* NUMBER */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F4F6F8] text-sm font-extrabold text-[#F07824] transition-all duration-300 group-hover:bg-[#F07824] group-hover:text-white sm:h-12 sm:w-12">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* CONTENT */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-extrabold text-[#0B1F33] transition-colors duration-300 group-hover:text-[#D85F12] sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-[1.9] text-[#64748B] sm:text-sm sm:leading-8">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
