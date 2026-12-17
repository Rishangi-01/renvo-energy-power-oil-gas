
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { renvoContentData } from "@/data";

const clients = renvoContentData["components_our-clients_OurClientSec"]["clients"];

export default function OurClientSec() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="clients"
      className="relative overflow-hidden bg-[#F4F6F8] py-16 sm:py-20 lg:py-24 w-full"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#F07824]/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#123B56]/[0.05] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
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
              {renvoContentData["components_our-clients_OurClientSec"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F33] sm:text-4xl lg:text-[44px]">
            {renvoContentData["components_our-clients_OurClientSec"].strings["text002"]}{renvoContentData["components_our-clients_OurClientSec"].strings["text003"]}
            <span className="text-[#F07824]">{renvoContentData["components_our-clients_OurClientSec"].strings["text004"]}</span>
          </h2>

          <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-[#F07824]" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
            {renvoContentData["components_our-clients_OurClientSec"].strings["text005"]}</p>
        </motion.div>

        {/* Clients Logo Gallery */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 30, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex h-[125px] items-center justify-center overflow-hidden rounded-xl border border-[#DCE3E9] bg-white p-6 shadow-[0_5px_20px_rgba(11,31,51,0.03)] transition-all duration-500 hover:-translate-y-2 hover:border-[#F07824]/50 hover:shadow-[0_15px_35px_rgba(11,31,51,0.10)] sm:h-[150px] sm:p-8"
            >
              {/* Hover Accent */}
              <span className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 bg-[#F07824] transition-all duration-500 group-hover:w-full" />

              {/* Client Logo */}
              <div className="relative h-full w-full">
                <Image
                  src={client.image}
                  alt={client.name}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw"
                  className="object-contain p-1 transition-all duration-500 group-hover:scale-110"
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
