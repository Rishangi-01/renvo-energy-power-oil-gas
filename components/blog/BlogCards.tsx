
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { renvoContentData, formatSiteContent } from "@/data";

const blogs = renvoContentData["components_blog_BlogCards"]["blogs"];

const ITEMS_PER_PAGE = 6;

export default function BlogCards() {
  const reduceMotion = useReducedMotion();

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(blogs.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentBlogs = blogs.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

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

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("blogs")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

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
          backgroundImage:
            "radial-gradient(#F07824 1.5px, transparent 1.5px)",
          backgroundSize: "13px 13px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* BLOG GRID */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {currentBlogs.map((blog, index) => (
            <motion.article
              key={blog.slug}
              {...fadeUp(0.1 + index * 0.1)}
              className="group relative flex h-full flex-col overflow-hidden bg-white shadow-[0_10px_35px_rgba(11,31,51,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(11,31,51,0.13)]"
            >
              {/* BLOG IMAGE */}
              <Link
                href={blog.slug}
                aria-label={formatSiteContent(
                  renvoContentData["components_blog_BlogCards"].strings["text002"],
                  [blog.title]
                )}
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
                <div className="flex items-center gap-3" />

                {/* READ MORE */}
                <Link
                  href={blog.slug}
                  className="group/read flex shrink-0 items-center gap-2 text-[11px] font-extrabold uppercase tracking-wide text-[#F07824] transition-colors hover:text-[#D85F12]"
                >
                  {
                    renvoContentData["components_blog_BlogCards"]
                      .strings["text001"]
                  }
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover/read:translate-x-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:mt-16">

            {/* PREVIOUS */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-11 w-11 items-center justify-center border border-[#DCE3E9] bg-white text-[#0B1F33] transition-all duration-300 hover:border-[#F07824] hover:bg-[#F07824] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#DCE3E9] disabled:hover:bg-white disabled:hover:text-[#0B1F33]"
            >
              <ChevronLeft size={19} />
            </button>

            {/* PAGE NUMBERS */}
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`flex h-11 min-w-11 items-center justify-center border px-3 text-sm font-bold transition-all duration-300 ${
                    currentPage === page
                      ? "border-[#F07824] bg-[#F07824] text-white shadow-[0_5px_15px_rgba(240,120,36,0.25)]"
                      : "border-[#DCE3E9] bg-white text-[#0B1F33] hover:border-[#F07824] hover:bg-[#F07824] hover:text-white"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            {/* NEXT */}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-11 w-11 items-center justify-center border border-[#DCE3E9] bg-white text-[#0B1F33] transition-all duration-300 hover:border-[#F07824] hover:bg-[#F07824] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#DCE3E9] disabled:hover:bg-white disabled:hover:text-[#0B1F33]"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        )}

        {/* BLOG COUNT */}
        <p className="mt-5 text-center text-xs font-medium tracking-wide text-[#64748B]">
          Showing {blogs.length === 0 ? 0 : startIndex + 1}–
          {Math.min(startIndex + ITEMS_PER_PAGE, blogs.length)} of{" "}
          {blogs.length} Blogs
        </p>

      </div>
    </section>
  );
}
