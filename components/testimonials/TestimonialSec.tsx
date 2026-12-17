
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Quote,
  Star,
  MessageSquareQuote,
} from "lucide-react";
import { renvoContentData } from "@/data";

const testimonials = renvoContentData["components_testimonials_TestimonialSec"]["testimonials"];

export default function TestimonialSec() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F4F6F8] py-16 sm:py-20 lg:py-24"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#F07824]/[0.04] blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#123B56]/[0.05] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">

        {/* TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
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
                {[1, 2, 3, 4, 5].map((star, index) => (
                  <Star
                    key={index}
                    size={15}
                    fill="#F07824"
                    stroke="#F07824"
                  />
                ))}

                <span className="ml-2 text-[11px] font-bold text-[#64748B]">
                  {renvoContentData["components_testimonials_TestimonialSec"].strings["text001"]}</span>
              </div>

              {/* Review */}
              <p className="mb-7 flex-1 text-[13px] leading-[1.9] text-[#64748B] transition-colors duration-300 group-hover:text-[#123B56]">
                {renvoContentData["components_testimonials_TestimonialSec"].strings["text002"]}{item.review}{renvoContentData["components_testimonials_TestimonialSec"].strings["text003"]}</p>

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

      </div>
    </section>
  );
}
