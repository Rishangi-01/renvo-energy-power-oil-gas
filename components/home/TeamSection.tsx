"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { renvoContentData, formatSiteContent} from "@/data";

const teamMembers = renvoContentData["components_home_TeamSection"]["teamMembers"];

const socialIcons = [
  { key: "facebook", icon: FaFacebookF },
  { key: "twitter", icon: FaTwitter },
  { key: "instagram", icon: FaInstagram },
  { key: "linkedin", icon: FaLinkedinIn },
] as const;

export default function TeamSection() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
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
      id="team"
      className="relative isolate overflow-hidden bg-white py-8 sm:py-12 lg:py-12 w-full"
    >
      {/* BACKGROUND IMAGE - NO SVG */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat opacity-[1]"
        style={{
          backgroundImage: renvoContentData["components_home_TeamSection"].backgroundImages[0],
        }}
      />

      {/* DECORATIVE ORANGE DOTS */}
      <div
        className="pointer-events-none absolute bottom-8 right-8 -z-10 h-36 w-36 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#F07824 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        <div className="mx-auto mb-6 max-w-[750px] text-center sm:mb-8">
          {/* BADGE */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#F07824]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12] sm:text-xs">
              {renvoContentData["components_home_TeamSection"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          <motion.h2
            {...reveal(0.12)}
            className="text-[30px] font-extrabold leading-[1.2] tracking-[-0.035em] text-[#123B56] sm:text-[43px] md:text-[46px] lg:text-[46px]"
          >
            {renvoContentData["components_home_TeamSection"].strings["text002"]}<span className="mt-1 block text-[#F07824]">{renvoContentData["components_home_TeamSection"].strings["text003"]}</span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            {...reveal(0.22)}
            className="mx-auto mt-5 max-w-[560px] text-sm leading-7 text-[#64748B] sm:text-base"
          >
            {renvoContentData["components_home_TeamSection"].strings["text004"]}</motion.p>
        </div>

        {/* TEAM GRID */}
        <div className="grid grid-cols-1 gap-x-7 gap-y-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 xl:gap-x-8">
          {teamMembers.map((member, index) => (
            <motion.article
              key={index}
              {...reveal(0.12 + index * 0.12)}
              className="group relative mx-auto w-full max-w-[360px]"
            >
              {/* IMAGE CARD */}
              <div className="relative aspect-[0.85/1] overflow-hidden bg-[#DCE3E9]">
                {/* TEAM IMAGE */}
                <Image
                  src={member.image}
                  alt={formatSiteContent(renvoContentData["components_home_TeamSection"].strings["text007"], [member.name, member.role])}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* DARK HOVER OVERLAY */}
                <div className="absolute inset-0 bg-[#081725]/0 transition-all duration-500 group-hover:bg-[#081725]/70 group-focus-within:bg-[#081725]/70" />

                {/* SOCIAL ICONS */}
                <div className="absolute inset-x-0 top-[45%] z-20 flex -translate-y-1/2 justify-center gap-2.5 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-[-50%] group-focus-within:opacity-100">
                  {socialIcons.map(({ key, icon: Icon }, index) => (
                    <a
                      key={index}
                      href={member.social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={formatSiteContent(renvoContentData["components_home_TeamSection"].strings["text008"], [member.name, key])}
                      onClick={(e) => {
                        if (member.social[key] === "#") {
                          e.preventDefault();
                        }
                      }}
                      style={{
                        transitionDelay: `${index * 70}ms`,
                      }}
                      className="flex h-10 w-10 translate-y-5 items-center justify-center rounded-md bg-[#F07824] text-white opacity-0 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#F07824] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                    >
                      <Icon size={15} />
                    </a>
                  ))}
                </div>

                {/* IMAGE BOTTOM GRADIENT */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#081725]/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {/* MEMBER INFORMATION CARD */}
              <div className="relative z-20 mx-[5%] -mt-14 min-h-[100px] bg-white px-3 py-5 text-center shadow-[0_12px_30px_rgba(11,31,51,0.09)] transition-all duration-500 ease-out group-hover:mx-0 group-hover:-mt-10 group-hover:bg-[#F07824] group-hover:shadow-[0_15px_35px_rgba(240,120,36,0.25)] group-focus-within:bg-[#F07824]">
                <Link href={member.profile} className="block outline-none">
                  <h3 className="text-[20px] font-extrabold tracking-tight text-[#0B1F33] transition-colors duration-300 group-hover:text-white group-focus-within:text-white sm:text-[21px]">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-[13px] font-semibold text-[#F07824] transition-colors duration-300 group-hover:text-white/90 group-focus-within:text-white/90">
                    {member.role}
                  </p>
                </Link>

                {/* SMALL ARROW */}
                <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 text-white opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 lg:block">
                  <ArrowUpRight size={19} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* VIEW ALL TEAM BUTTON */}
        <motion.div
          {...reveal(0.5)}
          className="mt-16 flex flex-col items-center justify-center gap-4 sm:mt-20"
        >
          <Link
            href={renvoContentData["components_home_TeamSection"].strings["text005"]}
            className="group relative inline-flex h-[55px] items-center gap-8 overflow-hidden bg-[#0B1F33] px-8 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#F07824] hover:shadow-xl hover:shadow-[#F07824]/20"
          >
            <span className="relative z-10">{renvoContentData["components_home_TeamSection"].strings["text006"]}</span>

            <ArrowRight
              size={19}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-2"
            />

            <span className="absolute inset-0 translate-x-[-100%] bg-[#F07824] transition-transform duration-500 group-hover:translate-x-0" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
