
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  UserRound,
  Clock3,
  FolderOpen,
  CheckCircle2,
  Share2,
  Tag,
} from "lucide-react";
import { renvoContentData } from "@/data";

const blogContent = renvoContentData["components_blog_BlogDetailsSec"]["blogContent"];

const recentBlogs = renvoContentData["components_blog_BlogDetailsSec"]["recentBlogs"];

function ContentHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h3 className="mb-3 text-[19px] font-extrabold tracking-tight text-[#0B1F33] sm:text-[21px]">
      {children}
    </h3>
  );
}

export default function BlogDetailSec() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="blog-content"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-10 xl:grid-cols-[minmax(0,1fr)_370px] xl:gap-12">

        {/* ===================================== */}
        {/* LEFT SIDE - BLOG DETAILS */}
        {/* ===================================== */}

        <div className="min-w-0">

          {/* BLOG BANNER IMAGE */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="group relative h-[240px] overflow-hidden rounded-xl bg-[#0B1F33] sm:h-[320px] lg:h-[360px]"
          >
            <Image
              src={blogContent.banner}
              alt={blogContent.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#081725]/65 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-[#F07824]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                {renvoContentData["components_blog_BlogDetailsSec"].strings["text001"]}</span>
            </div>
          </motion.div>

          {/* BLOG META INFORMATION */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-[#DCE3E9] pb-5"
          >
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <FolderOpen size={15} className="text-[#F07824]" />
              {blogContent.category}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <CalendarDays size={15} className="text-[#F07824]" />
              {blogContent.date}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <UserRound size={15} className="text-[#F07824]" />
              {blogContent.author}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <Clock3 size={15} className="text-[#F07824]" />
              {blogContent.readTime}
            </div>
          </motion.div>

          {/* BLOG TITLE */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-7"
          >
            <h1 className="max-w-4xl text-2xl font-extrabold leading-[1.35] tracking-tight text-[#0B1F33] sm:text-3xl lg:text-[36px]">
              {blogContent.title}
            </h1>

            <div className="mt-5 h-[3px] w-16 rounded-full bg-[#F07824]" />
          </motion.div>

          {/* BLOG INTRODUCTION */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-7"
          >
            <p className="text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
              {blogContent.introduction}
            </p>
          </motion.div>

          {/* BLOG CONTENT SECTIONS */}
          {blogContent.sections.map((section, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-9"
            >
              <ContentHeading>
                {section.heading}
              </ContentHeading>

              <div className="space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[13px] leading-[2] text-[#64748B] sm:text-[14px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}

          {/* KEY HIGHLIGHTS */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-9"
          >
            <ContentHeading>
              {renvoContentData["components_blog_BlogDetailsSec"].strings["text002"]}</ContentHeading>

            <p className="mb-5 text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
              {renvoContentData["components_blog_BlogDetailsSec"].strings["text003"]}</p>

            <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {blogContent.highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={
                    reduceMotion ? false : { opacity: 0, x: -12 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  className="group flex items-start gap-3"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-[2px] shrink-0 text-[#F07824] transition-transform duration-300 group-hover:scale-110"
                  />

                  <span className="text-[12px] leading-6 text-[#64748B] transition-colors group-hover:text-[#0B1F33] sm:text-[13px]">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* BLOG CONCLUSION */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-9"
          >
            <ContentHeading>
              {renvoContentData["components_blog_BlogDetailsSec"].strings["text004"]}</ContentHeading>

            <p className="text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
              {blogContent.conclusion}
            </p>

            {/* HIGHLIGHT BOX */}
            <div className="mt-6 rounded-xl border-l-4 border-[#F07824] bg-[#F4F6F8] p-5 sm:p-6">
              <p className="text-sm font-bold leading-7 text-[#0B1F33]">
                {renvoContentData["components_blog_BlogDetailsSec"].strings["text005"]}</p>
            </div>
          </motion.div>
        </div>

        {/* ===================================== */}
        {/* RIGHT SIDE - RECENT BLOGS */}
        {/* ===================================== */}

        <motion.aside
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-20 w-full space-y-6 lg:sticky lg:top-28"
        >
          {/* RECENT BLOGS CARD */}
          <div className="overflow-hidden rounded-xl border border-[#DCE3E9] bg-white shadow-[0_8px_30px_rgba(11,31,51,0.05)]">

            {/* SIDEBAR HEADING */}
            <div className="flex items-center justify-between bg-[#0B1F33] px-5 py-5">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#F07824]">
                  {renvoContentData["components_blog_BlogDetailsSec"].strings["text006"]}</span>

                <h3 className="mt-1 text-lg font-extrabold text-white">
                  {renvoContentData["components_blog_BlogDetailsSec"].strings["text007"]}</h3>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F07824] text-white">
                <FolderOpen size={20} />
              </div>
            </div>

            {/* BLOG LIST */}
            <div className="px-4 py-2">
              {recentBlogs.map((item, index) => (
                <motion.div
                  key={index}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 12 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group border-b border-[#E9EDF1] last:border-0"
                >
                  <Link
                    href={item.href}
                    className="flex items-start gap-3 py-4"
                  >
                    {/* BLOG THUMBNAIL */}
                    <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-[#F1F4F6]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="72px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* BLOG CONTENT */}
                    <div className="min-w-0 flex-1 pt-0.5">
                      <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[#F07824]">
                        {item.date}
                      </span>

                      <h4 className="text-[13px] font-bold leading-[1.5] text-[#0B1F33] transition-colors duration-300 group-hover:text-[#F07824] sm:text-[14px]">
                        {item.title}
                      </h4>

                      <p className="mt-1 line-clamp-2 text-[11px] leading-[1.6] text-[#64748B]">
                        {item.description}
                      </p>
                    </div>

                    {/* ARROW */}
                    <div className="mt-2 shrink-0 text-[#F07824] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      <ArrowUpRight size={16} />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* VIEW ALL BLOGS BUTTON */}
          <Link
            href={renvoContentData["components_blog_BlogDetailsSec"].strings["text008"]}
            className="group flex w-full items-center justify-center gap-3 rounded-lg bg-[#F07824] px-5 py-4 text-[12px] font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#D85F12] hover:shadow-lg hover:shadow-[#F07824]/20"
          >
            {renvoContentData["components_blog_BlogDetailsSec"].strings["text009"]}<ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.aside>

      </div>
    </section>
  );
}
