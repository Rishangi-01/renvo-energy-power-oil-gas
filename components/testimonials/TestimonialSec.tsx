
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Quote,
  Star,
  MessageSquareQuote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { renvoContentData } from "@/data";

const testimonials =
  renvoContentData["components_testimonials_TestimonialSec"]["testimonials"];

const ITEMS_PER_PAGE = 6;

export default function TestimonialSec() {
  const reduceMotion = useReducedMotion();

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(testimonials.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentTestimonials = testimonials.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F4F6F8] py-8 sm:py-12 lg:py-12"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#F07824]/[0.04] blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#123B56]/[0.05] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">

          {currentTestimonials.map((item, index) => (
            <motion.div
              key={startIndex + index}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 35,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.6,
                delay: reduceMotion ? 0 : (index % 4) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE3E9] bg-white p-6 shadow-[0_5px_25px_rgba(11,31,51,0.035)] transition-all duration-500 hover:-translate-y-2 hover:border-[#F07824]/40 hover:shadow-[0_20px_45px_rgba(11,31,51,0.10)] sm:p-7"
            >

              {/* Top Accent */}
              <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#F07824] transition-all duration-500 group-hover:w-full" />

              {/* Quote Icon */}
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF2E8] text-[#F07824] transition-all duration-300 group-hover:bg-[#F07824] group-hover:text-white">
                  <Quote size={22} />
                </div>

                <MessageSquareQuote
                  size={35}
                  className="text-[#DCE3E9] transition-colors duration-300 group-hover:text-[#F07824]/30"
                />
              </div>

              {/* Rating */}
              <div className="mb-5 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={15}
                    fill="#F07824"
                    stroke="#F07824"
                  />
                ))}

                <span className="ml-2 text-[11px] font-bold text-[#64748B]">
                  {
                    renvoContentData[
                      "components_testimonials_TestimonialSec"
                    ].strings["text001"]
                  }
                </span>
              </div>

              {/* Review */}
              <p className="mb-7 flex-1 text-[13px] leading-[1.9] text-[#64748B] transition-colors duration-300 group-hover:text-[#123B56]">
                {
                  renvoContentData[
                    "components_testimonials_TestimonialSec"
                  ].strings["text002"]
                }
                {item.review}
                {
                  renvoContentData[
                    "components_testimonials_TestimonialSec"
                  ].strings["text003"]
                }
              </p>

              {/* Divider */}
              <div className="mb-5 h-px w-full bg-[#DCE3E9] transition-colors duration-300 group-hover:bg-[#F07824]/40" />

              {/* Customer Details */}
              <div className="flex items-center gap-3">

                {/* Avatar */}
                <div className="relative h-[54px] w-[54px] shrink-0 overflow-hidden rounded-full border-2 border-[#DCE3E9] transition-all duration-500 group-hover:scale-105 group-hover:border-[#F07824]">

                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    sizes="54px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                </div>

                {/* Name and Role */}
                <div className="min-w-0">
                  <h3 className="truncate text-[14px] font-extrabold text-[#0B1F33] transition-colors duration-300 group-hover:text-[#F07824]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-[11px] font-semibold text-[#64748B]">
                    {item.role}
                  </p>

                  <p className="mt-0.5 truncate text-[10px] text-[#94A3B8]">
                    {item.company}
                  </p>
                </div>

              </div>

            </motion.div>
          ))}

        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">

            {/* Previous */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE3E9] bg-white text-[#123B56] transition-all duration-300 hover:border-[#F07824] hover:bg-[#FFF2E8] hover:text-[#F07824] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-bold transition-all duration-300 ${
                    currentPage === page
                      ? "border-[#F07824] bg-[#F07824] text-white shadow-md shadow-[#F07824]/20"
                      : "border-[#DCE3E9] bg-white text-[#123B56] hover:border-[#F07824] hover:bg-[#FFF2E8] hover:text-[#F07824]"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            {/* Next */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE3E9] bg-white text-[#123B56] transition-all duration-300 hover:border-[#F07824] hover:bg-[#FFF2E8] hover:text-[#F07824] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>

          </div>
        )}

        {/* PAGE INFO */}
        {totalPages > 1 && (
          <p className="mt-4 text-center text-xs font-medium text-[#94A3B8]">
            Showing {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, testimonials.length)} of {testimonials.length} testimonials
          </p>
        )}

      </div>
    </section>
  );
}
