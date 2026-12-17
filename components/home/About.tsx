
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Settings,
} from "lucide-react";
import { renvoContentData } from "@/data";

const features = renvoContentData["components_home_About"]["features"].map((item, index) => ({ ...item, icon: [ShieldCheck, Settings][index] }));

export default function About() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: 0.75,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-8 sm:py-12 lg:py-12"
    >
   
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[35%] bg-[#F4F6F8]/60 lg:block" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-24">


          <motion.div
            {...reveal()}
            className="relative mx-auto w-full max-w-[600px] lg:mx-0"
          >

          
            <div className="absolute -left-5 -top-10 h-[105%] w-[65%] bg-[#F07824] sm:-left-8 sm:-top-12 lg:-left-12 lg:-top-14" />

            
            <div
              className="absolute -left-3 top-0 z-[1] h-[180px] w-[180px] opacity-15"
              style={{
                backgroundImage:
                  "radial-gradient(#FFFFFF 1px, transparent 1px)",
                backgroundSize: "13px 13px",
              }}
            />

           
            <motion.div
              whileHover={
                reduceMotion
                  ? undefined
                  : { scale: 1.015, transition: { duration: 0.5 } }
              }
              className="group relative z-10 ml-4 aspect-[0.92/1] overflow-hidden border-[5px] border-white shadow-[0_20px_60px_rgba(11,31,51,0.17)] sm:ml-8 lg:ml-5"
            >
              <Image
                src={renvoContentData["components_home_About"].strings["text001"]}
                alt={renvoContentData["components_home_About"].strings["text002"]}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 48vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />

             
              <div className="absolute inset-0 bg-gradient-to-t from-[#081725]/55 via-transparent to-transparent" />
            </motion.div>

         
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="absolute -bottom-7 right-0 z-20 hidden border-l-[4px] border-[#F07824] bg-[#0B1F33] px-6 py-5 shadow-xl sm:block lg:-right-5"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                {renvoContentData["components_home_About"].strings["text003"]}</p>
              <p className="mt-1 text-lg font-bold text-white">
                {renvoContentData["components_home_About"].strings["text004"]}</p>
            </motion.div>

          
            <div className="absolute -bottom-10 left-0 z-0 h-16 w-24 border-b-[5px] border-l-[5px] border-[#D85F12] sm:h-20 sm:w-32" />

          </motion.div>

         
          <div className="relative z-10 lg:py-5">

         
            <motion.div
              {...reveal(0.1)}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-[2px] w-9 bg-[#F07824]" />

              <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12]">
                {renvoContentData["components_home_About"].strings["text005"]}</span>
            </motion.div>

           
            <motion.h2
              {...reveal(0.2)}
              className="max-w-[650px] text-[30px] font-extrabold leading-[1.17] tracking-[-0.04em] text-[#123B56] sm:text-[42px] md:text-[46px] xl:text-[46px]"
            >
              {renvoContentData["components_home_About"].strings["text006"]}{renvoContentData["components_home_About"].strings["text007"]}
              <span className="relative inline-block text-[#F07824]">
                {renvoContentData["components_home_About"].strings["text008"]}<span className="absolute -bottom-2 left-0 h-[4px] w-[65px] bg-[#F07824]" />
              </span>
            </motion.h2>

       
            <motion.p
              {...reveal(0.3)}
              className="mt-8 max-w-[620px] text-sm leading-[2] text-[#64748B] sm:text-base"
            >
              {renvoContentData["components_home_About"].strings["text009"]}</motion.p>

        
            <div className="mt-9 grid gap-7 sm:grid-cols-2 sm:gap-6">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={index}
                    {...reveal(0.4 + index * 0.15)}
                    className="group"
                  >

                    <div className="mb-3 flex items-center gap-3">

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E7] text-[#F07824] transition-all duration-300 group-hover:bg-[#F07824] group-hover:text-white">
                        <Icon size={18} />
                      </span>

                      <h3 className="text-[14px] font-extrabold leading-snug text-[#0B1F33] transition-colors duration-300 group-hover:text-[#F07824]">
                        {feature.title}
                      </h3>
                    </div>

                    <p className="pl-12 text-[13px] leading-7 text-[#64748B]">
                      {feature.description}
                    </p>

                  </motion.div>
                );
              })}

            </div>

        
            <motion.div
              {...reveal(0.65)}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <Link
                href={renvoContentData["components_home_About"].strings["text010"]}
                className="group relative inline-flex h-[55px] items-center gap-7 overflow-hidden bg-[#F07824] px-7 text-[12px] font-extrabold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#F07824]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#D85F12]"
              >
                <span className="relative z-10">
                  {renvoContentData["components_home_About"].strings["text011"]}</span>

                <ArrowUpRight
                  size={19}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />

                <span className="absolute inset-0 translate-x-[-100%] bg-[#D85F12] transition-transform duration-500 group-hover:translate-x-0" />
              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
