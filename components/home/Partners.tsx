
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { renvoContentData, formatSiteContent} from "@/data";

const partners = renvoContentData["components_home_Partners"]["partners"];

export default function Partners() {
  const reduceMotion = useReducedMotion();

  // Duplicate logos for a seamless infinite marquee.
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="relative isolate overflow-hidden bg-[#F07824] py-8 sm:py-12 lg:py-12 w-full">

      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        {/* Left geometric pattern */}
        <div
          className="absolute -left-12 -top-16 h-[300px] w-[300px] rotate-45 opacity-[0.10]"
          style={{
            backgroundImage:
              "linear-gradient(45deg, transparent 40%, #FFFFFF 40%, #FFFFFF 55%, transparent 55%), linear-gradient(-45deg, transparent 40%, #FFFFFF 40%, #FFFFFF 55%, transparent 55%)",
            backgroundSize: "65px 65px",
          }}
        />

        {/* Right dotted pattern */}
        <div
          className="absolute -bottom-10 right-[3%] h-[200px] w-[400px] opacity-[0.16]"
          style={{
            backgroundImage:
              "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)",
            backgroundSize: "13px 13px",
            maskImage:
              "linear-gradient(to right, transparent, black)",
          }}
        />

        {/* Soft gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#D85F12]/20 via-transparent to-[#FF8A24]/30" />

        {/* Decorative circles */}
        <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full border border-white/10" />

      </div>

      {/* LOGO SLIDER */}
      <div className="group relative mx-auto max-w-[1600px] overflow-hidden">

        {/* Left fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#F07824] to-transparent sm:w-16 lg:w-20" />

        {/* Right fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#F07824] to-transparent sm:w-16 lg:w-20" />

        <motion.div
          className="flex w-max"
          animate={
            reduceMotion
              ? { x: 0 }
              : { x: ["0%", "-50%"] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  x: {
                    duration: 30,
                    ease: "linear",
                    repeat: Infinity,
                    repeatType: "loop",
                  },
                }
          }
          whileHover="paused"
          variants={{
            paused: {
              transition: {
                duration: 0,
              },
            },
          }}
        >

          {/* LOGO GROUPS */}
          {[0, 1].map((group, index) => (
            <div
              key={index}
              className="flex shrink-0 items-center gap-5 px-3 sm:gap-7 sm:px-4 lg:gap-[30px] lg:px-5"
            >

              {partners.map((partner, index) => (
                <motion.div
                  key={index}
                  initial={false}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -5, scale: 1.025 }
                  }
                  transition={{ duration: 0.3 }}
                  className="flex h-[90px] w-[210px] shrink-0 items-center justify-center bg-white px-7 py-5 shadow-[0_8px_25px_rgba(8,23,37,0.07)] transition-shadow duration-300 hover:shadow-[0_15px_35px_rgba(8,23,37,0.15)] sm:h-[105px] sm:w-[250px] sm:px-9 lg:h-[110px] lg:w-[270px] xl:w-[290px]"
                >

                  <Image
                    src={partner.logo}
                    alt={formatSiteContent(renvoContentData["components_home_Partners"].strings["text001"], [partner.name])}
                    width={220}
                    height={80}
                    sizes="(max-width: 640px) 210px, 290px"
                    className="h-full max-h-[65px] w-full object-contain transition-all duration-500"
                  />

                </motion.div>
              ))}

            </div>
          ))}

        </motion.div>

      </div>

      {/* BOTTOM DECORATIVE LINE */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-white/30 to-transparent" />

    </section>
  );
}
