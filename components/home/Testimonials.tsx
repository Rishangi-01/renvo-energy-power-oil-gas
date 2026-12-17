
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  Quote,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { renvoContentData, formatSiteContent} from "@/data";

const testimonials = renvoContentData["components_home_Testimonials"]["testimonials"];

export default function Testimonials() {
  const reduceMotion = useReducedMotion();

  const [current, setCurrent] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2);
  const [isPaused, setIsPaused] = useState(false);

  const totalPages = Math.ceil(
    testimonials.length / visibleCount
  );

  const currentTestimonials = testimonials.slice(
    current * visibleCount,
    current * visibleCount + visibleCount
  );

  // Responsive slider: 2 cards desktop, 1 card mobile
  useEffect(() => {
    const updateLayout = () => {
      const count = window.innerWidth < 768 ? 1 : 2;

      setVisibleCount((previous) => {
        if (previous !== count) {
          setCurrent(0);
        }
        return count;
      });
    };

    updateLayout();

    window.addEventListener("resize", updateLayout);

    return () =>
      window.removeEventListener("resize", updateLayout);
  }, []);

  // Automatic slider
  useEffect(() => {
    if (isPaused || reduceMotion) return;

    const interval = setInterval(() => {
      setCurrent((previous) => (previous + 1) % totalPages);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, reduceMotion, totalPages]);

  const nextSlide = () => {
    setCurrent((previous) => (previous + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrent(
      (previous) => (previous - 1 + totalPages) % totalPages
    );
  };

  const cardVariants = {
    initial: {
      opacity: 0,
      x: 45,
    },
    animate: {
      opacity: 1,
      x: 0,
    },
    exit: {
      opacity: 0,
      x: -35,
    },
  };

  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-[#F4F6F8] py-8 sm:py-12 lg:py-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-[0.055]"
        style={{
          backgroundImage:
            renvoContentData["components_home_Testimonials"].backgroundImages[0],
        }}
      />

      {/* BACKGROUND OVERLAY */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/80 via-[#F4F6F8]/90 to-white/90" />

      {/* DECORATIVE ORANGE GLOW */}
      <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-80 w-80 rounded-full bg-[#F07824]/[0.07] blur-[100px]" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}
        <div className="mx-auto mb-12 max-w-[750px] text-center sm:mb-16">

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#F07824]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12] sm:text-xs">
              {renvoContentData["components_home_Testimonials"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl font-extrabold tracking-tight text-[#123B56] sm:text-4xl md:text-[46px]"
          >
            {renvoContentData["components_home_Testimonials"].strings["text002"]}{renvoContentData["components_home_Testimonials"].strings["text003"]}
            <span className="text-[#F07824]">
              {renvoContentData["components_home_Testimonials"].strings["text004"]}</span>
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-5 max-w-[580px] text-sm leading-7 text-[#64748B] sm:text-base"
          >
            {renvoContentData["components_home_Testimonials"].strings["text005"]}</motion.p>
        </div>

        {/* TESTIMONIAL SLIDER */}
        <div className="relative mx-auto max-w-[1250px]">

          <AnimatePresence mode="wait">
            <motion.div
              key={formatSiteContent(renvoContentData["components_home_Testimonials"].strings["text011"], [current, visibleCount])}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={{
                initial: {},
                animate: {
                  transition: {
                    staggerChildren: 0.13,
                  },
                },
                exit: {},
              }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6 xl:gap-8"
            >
              {currentTestimonials.map((item, index) => (
                <motion.article
                  key={index}
                  variants={cardVariants}
                  transition={{
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -7,
                          transition: { duration: 0.3 },
                        }
                  }
                  className={`group relative flex min-h-[300px] flex-col justify-between px-7 pb-12 pt-10 shadow-[0_12px_35px_rgba(11,31,51,0.07)] transition-shadow duration-500 hover:shadow-[0_25px_55px_rgba(11,31,51,0.12)] sm:px-10 sm:pb-12 sm:pt-11 lg:min-h-[325px] lg:px-10 ${
                    item.dark
                      ? "bg-[#081725] text-white"
                      : "bg-white text-[#081725]"
                  }`}
                >

                  {/* QUOTE BADGE */}
                  <div className="absolute -right-0 -top-0 flex h-[54px] w-[54px] -translate-y-1/4 translate-x-1/4 items-center justify-center rounded-full border-[4px] border-[#F4F6F8] bg-[#F07824] text-white shadow-lg transition-transform duration-500 group-hover:rotate-[-12deg] sm:-right-0 sm:-top-0">
                    <Quote
                      size={22}
                      fill="currentColor"
                      strokeWidth={1}
                    />
                  </div>

                  {/* REVIEW CONTENT */}
                  <div>
                    <div className="mb-6 flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star, index) => (
                        <span
                          key={index}
                          className="text-sm text-[#F07824]"
                        >
                          {renvoContentData["components_home_Testimonials"].strings["text006"]}</span>
                      ))}
                    </div>

                    <p
                      className={`max-w-[490px] text-[14px] leading-[1.95] sm:text-[15px] ${
                        item.dark
                          ? "text-white/75"
                          : "text-[#64748B]"
                      }`}
                    >
                      {item.review}
                    </p>
                  </div>

                  {/* CLIENT DETAILS */}
                  <div className="mt-8 pr-16">

                    <h3 className="text-[15px] font-extrabold text-[#F07824]">
                      {item.name}
                    </h3>

                    <p
                      className={`mt-1.5 text-[11px] font-medium tracking-wide ${
                        item.dark
                          ? "text-white/55"
                          : "text-[#64748B]"
                      }`}
                    >
                      {item.role}
                    </p>

                  </div>

                  {/* CLIENT PROFILE IMAGE */}
                  <div className="absolute -bottom-7 right-8 h-[72px] w-[72px] border-[3px] border-[#F07824] bg-white p-[3px] shadow-lg transition-transform duration-500 group-hover:-translate-y-2 sm:right-10 sm:h-[78px] sm:w-[78px]">

                    <div className="relative h-full w-full overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* DECORATIVE BOTTOM PATTERN */}
                  <div
                    className={`pointer-events-none absolute bottom-0 right-0 h-12 w-[45%] opacity-30 ${
                      item.dark
                        ? "opacity-[0.06]"
                        : "opacity-40"
                    }`}
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(135deg, #F07824 0px, #F07824 8px, transparent 8px, transparent 18px)",
                      maskImage:
                        "linear-gradient(to right, transparent, black)",
                    }}
                  />

                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

        </div>

        {/* SLIDER CONTROLS */}
        <div className="mx-auto mt-16 flex max-w-[1250px] items-center justify-between">

          {/* PAGINATION */}
          <div className="flex items-center gap-2.5">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                aria-label={formatSiteContent(renvoContentData["components_home_Testimonials"].strings["text012"], [index + 1])}
                aria-current={current === index ? "true" : undefined}
                className={`h-[4px] rounded-full transition-all duration-500 ${
                  current === index
                    ? "w-11 bg-[#F07824]"
                    : "w-5 bg-[#DCE3E9] hover:bg-[#F07824]/60"
                }`}
              />
            ))}

            <span className="ml-2 text-xs font-bold tabular-nums text-[#64748B]">
              {renvoContentData["components_home_Testimonials"].strings["text007"]}{current + 1} {renvoContentData["components_home_Testimonials"].strings["text008"]}{totalPages}
            </span>
          </div>

          {/* PREVIOUS / NEXT */}
          <div className="flex items-center gap-3">

            <button
              onClick={prevSlide}
              aria-label={renvoContentData["components_home_Testimonials"].strings["text009"]}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE3E9] bg-white text-[#0B1F33] transition-all duration-300 hover:border-[#F07824] hover:bg-[#F07824] hover:text-white"
            >
              <ChevronLeft size={21} />
            </button>

            <button
              onClick={nextSlide}
              aria-label={renvoContentData["components_home_Testimonials"].strings["text010"]}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE3E9] bg-white text-[#0B1F33] transition-all duration-300 hover:border-[#F07824] hover:bg-[#F07824] hover:text-white"
            >
              <ChevronRight size={21} />
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}
