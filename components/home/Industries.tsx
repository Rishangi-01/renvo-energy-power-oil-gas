
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Cog,
  Factory,
  ArrowUpRight,
} from "lucide-react";
import { renvoContentData, formatSiteContent} from "@/data";

const industries = renvoContentData["components_home_Industries"]["industries"].map((item, index) => ({ ...item, icon: [Building2, Cog, Factory][index] }));

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 65,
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

export default function Industries() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="industries"
      className="relative isolate overflow-hidden bg-[#F4F6F8] pb-16"
    >
      {/* DARK TOP BACKGROUND */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[390px] overflow-hidden bg-[#081725]">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.13]"
          style={{
            backgroundImage:
              renvoContentData["components_home_Industries"].backgroundImages[0],
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#081725]/70 to-[#0B1F33]" />

        {/* Decorative Glow */}
        <div className="absolute -left-40 top-0 h-[350px] w-[350px] rounded-full bg-[#F07824]/10 blur-[130px]" />

        <div className="absolute -right-40 bottom-0 h-[300px] w-[300px] rounded-full bg-[#123B56]/60 blur-[100px]" />

        {/* Decorative Grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}
        <div className="relative z-10 mx-auto max-w-[750px] pt-20 text-center sm:pt-24">

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-7 bg-[#F07824]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#F07824] sm:text-xs">
              {renvoContentData["components_home_Industries"].strings["text001"]}</span>

            <span className="h-[2px] w-7 bg-[#F07824]" />
          </motion.div>

          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[46px]"
          >
            {renvoContentData["components_home_Industries"].strings["text002"]}{renvoContentData["components_home_Industries"].strings["text003"]}
            <span className="text-[#F07824]">{renvoContentData["components_home_Industries"].strings["text004"]}</span>
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-4 max-w-[570px] text-sm leading-7 text-white/65 sm:text-base"
          >
            {renvoContentData["components_home_Industries"].strings["text005"]}</motion.p>
        </div>

        {/* INDUSTRY CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-10 mx-auto mt-12 grid max-w-[1250px] grid-cols-1 items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:gap-8"
        >
          {industries.map((item, index) => {
            const Icon = item.icon;
            const isFeatured = index === 1;

            return (
              <motion.article
                key={index}
                variants={cardVariants}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -12,
                        transition: { duration: 0.35 },
                      }
                }
                className={`group relative flex flex-col bg-white shadow-[0_8px_30px_rgba(11,31,51,0.09)] transition-shadow duration-500 hover:shadow-[0_25px_60px_rgba(11,31,51,0.17)] ${
                  isFeatured
                    ? "lg:-translate-y-0"
                    : ""
                }`}
              >

                {/* IMAGE */}
                <div className="relative h-[225px] overflow-hidden sm:h-[210px] xl:h-[230px]">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081725]/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Image Number */}
                  <span className="absolute left-5 top-5 rounded-md border border-white/25 bg-[#081725]/50 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white backdrop-blur-md">
                    {renvoContentData["components_home_Industries"].strings["text006"]}{item.id}
                  </span>
                </div>

                {/* FLOATING ICON */}
                <div className="absolute right-5 top-[184px] z-10 flex h-[76px] w-[76px] items-center justify-center border-[5px] border-white bg-[#F07824] text-white shadow-lg transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-[#D85F12] sm:top-[169px] xl:top-[189px]">
                  <Icon
                    size={33}
                    strokeWidth={1.6}
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* CARD CONTENT */}
                <div className="relative flex flex-1 flex-col px-7 pb-8 pt-9 sm:px-8">

                  <h3 className="max-w-[240px] text-[21px] font-extrabold leading-[1.35] text-[#081725] transition-colors duration-300 group-hover:text-[#F07824]">
                    {item.title}
                  </h3>

                  <p className="mt-5 flex-1 text-[13px] leading-[1.9] text-[#64748B] sm:text-sm">
                    {item.description}
                  </p>

                  {/* BOTTOM LINK */}
                  <div className="mt-7 flex items-center justify-between border-t border-[#DCE3E9] pt-5">

                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94A3B8] transition-colors group-hover:text-[#F07824]">
                      {renvoContentData["components_home_Industries"].strings["text007"]}</span>

                    <Link
                      href={item.href}
                      aria-label={formatSiteContent(renvoContentData["components_home_Industries"].strings["text008"], [item.title])}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3E9] text-[#64748B] transition-all duration-300 hover:border-[#F07824] hover:bg-[#F07824] hover:text-white group-hover:border-[#F07824] group-hover:text-[#F07824]"
                    >
                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>

                {/* BOTTOM ORANGE LINE */}
                <div
                  className={`absolute bottom-0 left-0 h-[3px] bg-[#F07824] transition-all duration-500 ${
                    isFeatured
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />

                {/* FEATURED CARD SIDE ACCENT */}
                {isFeatured && (
                  <div className="absolute -left-0.5 top-1/2 hidden h-12 w-1 bg-[#F07824] lg:block" />
                )}
              </motion.article>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
