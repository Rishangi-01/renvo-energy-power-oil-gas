
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { renvoContentData, formatSiteContent} from "@/data";

interface InnerPageBannerProps {
  title?: string;
  previousPage?: string;
  currentPage?: string;
  backgroundImage?: string;
}

export default function ProjectDetailsHero({
  title = renvoContentData["components_projects_ProjectDetailsHero"].defaults["title"],
  previousPage = renvoContentData["components_projects_ProjectDetailsHero"].defaults["previousPage"],
  currentPage = renvoContentData["components_projects_ProjectDetailsHero"].defaults["currentPage"],
  backgroundImage = renvoContentData["components_projects_ProjectDetailsHero"].defaults["backgroundImage"],
}: InnerPageBannerProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative isolate flex min-h-[260px] w-full items-center justify-center overflow-hidden bg-[#081725] sm:min-h-[300px] lg:min-h-[355px]"
      aria-label={formatSiteContent(renvoContentData["components_projects_ProjectDetailsHero"].strings["text005"], [currentPage])}
    >
      
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
        }}
      />

     
      <div className="absolute inset-0 -z-10 bg-[#081725]/75" />

      
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081725]/75 via-[#0B1F33]/50 to-[#081725]/75" />

      
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-48 w-80 -translate-x-1/2 rounded-full bg-[#F07824]/10 blur-[100px]" />

      
      <div className="relative z-10 mx-auto w-full max-w-[1600px] py-16 text-center px-5 sm:px-8 lg:px-12">

        
        <motion.h1
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30, filter: "blur(8px)" }
          }
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl md:text-[46px] lg:text-[50px]"
        >
          {title}
        </motion.h1>

        
        <motion.nav
          aria-label={renvoContentData["components_projects_ProjectDetailsHero"].strings["text001"]}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="mt-5 flex items-center justify-center gap-2.5 text-[13px] font-medium sm:text-sm"
        >
          <Link
            href={renvoContentData["components_projects_ProjectDetailsHero"].strings["text002"]}
            className="text-white transition-colors duration-300 hover:text-[#F07824]"
          >
            {renvoContentData["components_projects_ProjectDetailsHero"].strings["text003"]}</Link>

          <ChevronRight
            size={15}
            className="text-white/50"
          />

          <Link
            href={renvoContentData["components_projects_ProjectDetailsHero"].strings["text004"]}
            className="text-white transition-colors duration-300 hover:text-[#F07824]"
          >
            {previousPage}
          </Link>

          <ChevronRight
            size={15}
            className="text-white/50"
          />

          <span
            aria-current="page"
            className="text-[#F07824]"
          >
            {currentPage}
          </span>
        </motion.nav>

       
        <motion.div
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.4,
            ease: "easeOut",
          }}
          className="mx-auto mt-6 h-[3px] w-12 origin-center rounded-full bg-[#F07824]"
        />
      </div>
    </section>
  );
}
