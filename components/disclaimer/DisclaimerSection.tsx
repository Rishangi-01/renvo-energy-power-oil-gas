
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldAlert,
  Info,
  FileText,
  BriefcaseBusiness,
  AlertTriangle,
  Scale,
  ExternalLink,
  CheckCircle,
  Mail,
} from "lucide-react";
import { renvoContentData } from "@/data";

const disclaimerSections = renvoContentData["components_disclaimer_DisclaimerSection"]["disclaimerSections"].map((item, index) => ({ ...item, icon: [Info, BriefcaseBusiness, FileText, AlertTriangle, ExternalLink, ShieldAlert, Scale, CheckCircle, FileText, Mail][index] }));

export default function DisclaimerSec() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* Background Decorative Elements */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#F07824]/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-[#123B56]/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* SECTION HEADING */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          {/* Small Label */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#F07824]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12] sm:text-xs">
              {renvoContentData["components_disclaimer_DisclaimerSection"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          {/* Main Heading */}
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F33] sm:text-4xl lg:text-5xl">
            {renvoContentData["components_disclaimer_DisclaimerSection"].strings["text002"]}<span className="text-[#F07824]">{renvoContentData["components_disclaimer_DisclaimerSection"].strings["text003"]}</span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
            {renvoContentData["components_disclaimer_DisclaimerSection"].strings["text004"]}</p>
        </motion.div>

        {/* DISCLAIMER CONTENT */}
        <div className="space-y-5">
          {disclaimerSections.map((section, index) => {
            const Icon = section.icon;

            return (
              <motion.div
                key={index}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: reduceMotion ? 0 : (index % 3) * 0.08,
                }}
                className="group relative overflow-hidden rounded-xl border border-[#DCE3E9] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#F07824]/50 hover:shadow-[0_12px_35px_rgba(11,31,51,0.07)] sm:p-7 lg:p-8"
              >
                {/* Left Accent */}
                <div className="absolute bottom-0 left-0 top-0 w-[3px] origin-bottom scale-y-0 bg-[#F07824] transition-transform duration-500 group-hover:scale-y-100" />

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F4F6F8] text-[#F07824] transition-all duration-300 group-hover:bg-[#F07824] group-hover:text-white sm:h-12 sm:w-12">
                    <Icon size={19} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-3 text-base font-bold text-[#0B1F33] transition-colors duration-300 group-hover:text-[#D85F12] sm:text-lg">
                      {section.title}
                    </h3>

                    <p className="text-[13px] leading-7 text-[#64748B] sm:text-sm sm:leading-8">
                      {section.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
