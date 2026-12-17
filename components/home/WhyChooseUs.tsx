"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Factory,
  Settings2,
  Lightbulb,
  ShieldCheck,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import { renvoContentData } from "@/data";

const features = renvoContentData["components_home_WhyChooseUs"]["features"].map((item, index) => ({ ...item, icon: [Factory, Settings2, Lightbulb][index] }));

export default function WhyChooseUs() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="why-choose-us"
      className="relative isolate overflow-hidden bg-[#081725] text-white my-8 sm:my-12 lg:my-12"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[450px] w-[450px] rounded-full bg-[#123B56]/40 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 left-[35%] -z-10 h-[400px] w-[400px] rounded-full bg-[#F07824]/10 blur-[120px]" />

      {/* MAIN GRID */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:min-h-[620px] lg:grid-cols-[0.3fr_1.15fr] xl:grid-cols-[0.3fr_1.15fr]">
        {/* LEFT IMAGE */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 1.06 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="group relative min-h-[350px] overflow-hidden sm:min-h-[460px] lg:min-h-full"
        >
          <Image
            src={renvoContentData["components_home_WhyChooseUs"].strings["text001"]}
            alt={renvoContentData["components_home_WhyChooseUs"].strings["text002"]}
            fill
            priority={false}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#081725]/55 via-transparent to-transparent" />

          <div className="absolute bottom-7 left-7 z-10 sm:bottom-10 sm:left-10">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F07824]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white">
                {renvoContentData["components_home_WhyChooseUs"].strings["text003"]}</span>
            </div>
          </div>

          <div className="absolute right-0 top-0 h-24 w-24 border-b border-l border-white/20" />
        </motion.div>

        <div className="flex items-center px-6 py-16 sm:px-10 sm:py-20 lg:px-10 lg:py-16 xl:px-14 2xl:px-20">
          <div className="grid w-full grid-cols-1 gap-12 xl:grid-cols-[1fr_1fr] xl:items-center xl:gap-14">
            <div className="max-w-[480px]">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="mb-4 flex items-center justify-start gap-3"
              >
                <span className="h-[2px] w-8 bg-[#F07824]" />

                <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12] sm:text-xs">
                  {renvoContentData["components_home_WhyChooseUs"].strings["text004"]}</span>

                <span className="h-[2px] w-8 bg-[#F07824]" />
              </motion.div>

              <motion.h2
                {...reveal(0.2)}
                className="text-[30px] font-bold leading-[1.15] tracking-[-0.045em] text-white sm:text-[45px] lg:text-[42px] xl:text-[46px] 2xl:text-[46px]"
              >
                {renvoContentData["components_home_WhyChooseUs"].strings["text005"]}<span className="mt-2 block font-medium tracking-[-0.035em] text-[#F07824]">
                  {renvoContentData["components_home_WhyChooseUs"].strings["text006"]}</span>
              </motion.h2>

              <motion.p
                {...reveal(0.3)}
                className="mt-7 max-w-[430px] text-[14px] leading-[1.9] text-[#DCE3E9]/80 sm:text-[15px]"
              >
                {renvoContentData["components_home_WhyChooseUs"].strings["text007"]}</motion.p>

              <motion.div
                {...reveal(0.4)}
                className="mt-7 flex items-center gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F07824]/15 text-[#F07824]">
                  <ShieldCheck size={20} />
                </div>

                <p className="text-[12px] font-semibold leading-5 text-[#DCE3E9]">
                  {renvoContentData["components_home_WhyChooseUs"].strings["text008"]}</p>
              </motion.div>

              <motion.div {...reveal(0.5)} className="mt-9">
                <Link
                  href={renvoContentData["components_home_WhyChooseUs"].strings["text009"]}
                  className="group inline-flex h-[54px] items-center gap-7 rounded-lg bg-[#F07824] p-1.5 pl-6 text-[12px] font-bold text-white shadow-lg shadow-[#F07824]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#D85F12] hover:shadow-xl hover:shadow-[#F07824]/25"
                >
                  <span>{renvoContentData["components_home_WhyChooseUs"].strings["text010"]}</span>

                  <span className="flex h-[42px] w-[43px] items-center justify-center rounded-md bg-white text-[#0B1F33] transition-all duration-300 group-hover:rotate-[-35deg]">
                    <ArrowRight size={20} />
                  </span>
                </Link>
              </motion.div>
            </div>

            <div className="flex flex-col gap-7 sm:gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={index}
                    {...reveal(0.2 + index * 0.15)}
                    className="group flex items-start gap-5 rounded-xl border border-transparent p-3 transition-all duration-500 hover:border-white/10 hover:bg-white/[0.04] sm:gap-6 sm:p-4"
                  >
                    <div className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#123B56]/35 transition-all duration-500 group-hover:border-[#F07824]/40 group-hover:bg-[#F07824] sm:h-[80px] sm:w-[80px]">
                      <Icon
                        size={32}
                        strokeWidth={1.5}
                        className="relative z-10 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]"
                      />

                      <span className="absolute -bottom-8 -right-8 h-20 w-20 rounded-full bg-white/10 blur-xl transition-all duration-500 group-hover:scale-150" />
                    </div>

                    <div className="flex-1 pt-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-[#F07824] sm:text-[19px]">
                          {feature.title}
                        </h3>

                        <ArrowUpRight
                          size={18}
                          className="shrink-0 text-[#F07824] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                        />
                      </div>

                      <p className="mt-3 text-[12px] leading-[1.8] text-[#94A3B8] sm:text-[13px] sm:leading-[1.9]">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
