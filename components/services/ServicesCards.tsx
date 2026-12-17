"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MoveRight,
  Building2,
  Cog,
  Factory,
  HardHat,
  Zap,
} from "lucide-react";
import { renvoContentData, formatSiteContent} from "@/data";

const industries = renvoContentData["components_services_ServicesCards"]["industries"].map((item, index) => ({ ...item, icon: [Building2, Cog, Factory, Factory, Building2, Zap, Factory, HardHat][index] }));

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

export default function ServicesCards() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="blogs"
      className="relative isolate overflow-hidden bg-white py-8 sm:py-12 lg:py-12"
    >
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-[#FFF3EA] blur-3xl" />

      <div
        className="pointer-events-none absolute bottom-10 right-8 -z-10 h-40 w-40 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(#F07824 1.5px, transparent 1.5px)",
          backgroundSize: "13px 13px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {industries.map((item, index) => {
            const Icon = item.icon;
            const isFeatured = index === 1;

            return (
              <motion.article
                key={index}
                variants={cardVariants}
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -12,
                        transition: { duration: 0.35 },
                      }
                }
                className={`group relative flex flex-col bg-white shadow-[0_8px_30px_rgba(11,31,51,0.09)] transition-shadow duration-500 hover:shadow-[0_25px_60px_rgba(11,31,51,0.17)] ${
                  isFeatured ? "lg:-translate-y-0" : ""
                }`}
              >
                <div className="relative h-[225px] overflow-hidden sm:h-[210px] xl:h-[230px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#081725]/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute left-5 top-5 rounded-md border border-white/25 bg-[#081725]/50 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white backdrop-blur-md">
                    {renvoContentData["components_services_ServicesCards"].strings["text001"]}{item.id}
                  </span>
                </div>

                <div className="absolute right-5 top-[184px] z-10 flex h-[76px] w-[76px] items-center justify-center border-[5px] border-white bg-[#F07824] text-white shadow-lg transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-[#D85F12] sm:top-[169px] xl:top-[189px]">
                  <Icon
                    size={33}
                    strokeWidth={1.6}
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="relative flex flex-1 flex-col px-7 pb-8 pt-9 sm:px-8">
                  <h3 className="max-w-[240px] text-[21px] font-extrabold leading-[1.35] text-[#081725] transition-colors duration-300 group-hover:text-[#F07824]">
                    {item.title}
                  </h3>

                  <p className="mt-5 flex-1 text-[13px] leading-[1.9] text-[#64748B] sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#DCE3E9] pt-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94A3B8] transition-colors group-hover:text-[#F07824]">
                      {renvoContentData["components_services_ServicesCards"].strings["text002"]}</span>

                    <Link
                      href={item.href}
                      aria-label={formatSiteContent(renvoContentData["components_services_ServicesCards"].strings["text003"], [item.title])}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3E9] text-[#64748B] transition-all duration-300 hover:border-[#F07824] hover:bg-[#F07824] hover:text-white group-hover:border-[#F07824] group-hover:text-[#F07824]"
                    >
                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>

                <div
                  className={`absolute bottom-0 left-0 h-[3px] bg-[#F07824] transition-all duration-500 ${
                    isFeatured ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />

                {isFeatured && (
                  <div className="absolute -left-0.5 top-1/2 hidden h-12 w-1 bg-[#F07824] lg:block" />
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
