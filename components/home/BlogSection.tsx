"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Heart,
  CalendarDays,
  MoveRight,
} from "lucide-react";
import { renvoContentData, formatSiteContent} from "@/data";

const blogs = renvoContentData["components_home_BlogSection"]["blogs"];

export default function BlogSection() {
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
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-[#FFF3EA] blur-3xl" />

      <div
        className="pointer-events-none absolute bottom-10 right-8 -z-10 h-40 w-40 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(#F07824 1.5px, transparent 1.5px)",
          backgroundSize: "13px 13px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        <div className="mx-auto mb-12 max-w-[760px] text-center sm:mb-16">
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
              {renvoContentData["components_home_BlogSection"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          {/* HEADING */}
          <motion.h2
            {...fadeUp(0.12)}
            className="text-[30px] font-extrabold leading-[1.2] tracking-[-0.035em] text-[#123B56] sm:text-[43px] md:text-[46px] lg:text-[46px]"
          >
            {renvoContentData["components_home_BlogSection"].strings["text002"]}<span className="mt-1 block text-[#F07824]">{renvoContentData["components_home_BlogSection"].strings["text003"]}</span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            {...fadeUp(0.22)}
            className="mx-auto mt-5 max-w-[580px] text-sm leading-7 text-[#64748B] sm:text-base"
          >
            {renvoContentData["components_home_BlogSection"].strings["text004"]}</motion.p>
        </div>

        {/* BLOG GRID */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {blogs.map((blog, index) => (
            <motion.article
              key={index}
              {...fadeUp(0.15 + index * 0.15)}
              className="group relative flex h-full flex-col overflow-hidden bg-white shadow-[0_10px_35px_rgba(11,31,51,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(11,31,51,0.13)]"
            >
              {/* BLOG IMAGE */}
              <Link
                href={blog.slug}
                aria-label={formatSiteContent(renvoContentData["components_home_BlogSection"].strings["text008"], [blog.title])}
                className="relative block aspect-[1.43/1] overflow-hidden bg-[#DCE3E9]"
              >
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                {/* DARK IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-[#081725]/0 transition-all duration-500 group-hover:bg-[#081725]/65" />

                {/* CATEGORY BADGE */}
                <div className="absolute left-5 top-5 z-10 -translate-y-2 rounded-sm bg-[#F07824] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {blog.category}
                </div>

                {/* DATE BADGE */}
                <div className="absolute bottom-0 right-0 z-10 flex items-center gap-2 bg-[#F07824] px-5 py-3 text-[12px] font-bold text-white transition-all duration-500 group-hover:bg-[#D85F12]">
                  <CalendarDays size={14} />
                  {blog.date}
                </div>

                {/* CENTER READ ICON */}
                <div className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-50 items-center justify-center rounded-full bg-[#F07824] text-white opacity-0 shadow-xl transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <ArrowUpRight size={25} />
                </div>
              </Link>

              {/* BLOG CONTENT */}
              <div className="flex flex-1 flex-col px-6 pb-6 pt-7 sm:px-7 sm:pt-8">
                {/* TITLE */}
                <Link href={blog.slug} className="group/title">
                  <h3 className="text-[19px] font-bold leading-snug tracking-[-0.02em] text-[#0B1F33] transition-colors duration-300 group-hover/title:text-[#F07824] sm:text-[20px]">
                    {blog.title}
                  </h3>
                </Link>

                {/* DESCRIPTION */}
                <p className="mt-4 flex-1 text-[13px] leading-[1.8] text-[#64748B] sm:text-[14px]">
                  {blog.description}
                </p>
              </div>

              {/* BLOG FOOTER */}
              <div className="flex items-center justify-between gap-3 border-t border-[#DCE3E9] px-6 py-5 sm:px-7">
                {/* LIKE + COMMENT */}
                <div className="flex items-center gap-3">
                
                </div>

                {/* READ MORE */}
                <Link
                  href={blog.slug}
                  className="group/read flex shrink-0 items-center gap-2 text-[11px] font-extrabold uppercase tracking-wide text-[#F07824] transition-colors hover:text-[#D85F12]"
                >
                  {renvoContentData["components_home_BlogSection"].strings["text005"]}<ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover/read:translate-x-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* VIEW ALL BUTTON */}
        <motion.div
          {...fadeUp(0.5)}
          className="mt-12 flex flex-col items-center gap-4 sm:mt-16"
        >

          <Link
            href={renvoContentData["components_home_BlogSection"].strings["text006"]}
            className="group relative inline-flex h-[55px] items-center gap-8 overflow-hidden bg-[#0B1F33] px-8 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#F07824]/20"
          >
            <span className="absolute inset-0 translate-x-[-100%] bg-[#F07824] transition-transform duration-500 group-hover:translate-x-0" />

            <span className="relative z-10">{renvoContentData["components_home_BlogSection"].strings["text007"]}</span>

            <MoveRight
              size={19}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
