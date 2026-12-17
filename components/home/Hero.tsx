
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Play,
  Factory,
  Zap,
  Fuel,
} from "lucide-react";
import { renvoContentData } from "@/data";

const slides = renvoContentData["components_home_Hero"]["slides"];

const slideIcons = [Factory, Fuel, Zap];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = slides[current];
  const ActiveIcon = slideIcons[current];

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Automatic slider
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const textVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section
      id="home"
      className="relative isolate min-h-[650px] h-screen max-h-[950px] w-full overflow-hidden bg-[#081725]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* BACKGROUND SLIDER */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.3, ease: "easeInOut" }}
          className="absolute inset-0 z-[-2]"
        >
          <motion.div
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 6,
              ease: "linear",
            }}
            className="absolute inset-0"
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.category}
              fill
              priority={current === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 z-[-1] bg-gradient-to-r from-[#081725]/95 via-[#0B1F33]/65 to-[#0B1F33]/10" />

      <div className="absolute inset-0 z-[-1] bg-gradient-to-t from-[#081725]/50 via-transparent to-[#081725]/20" />

      {/* DECORATIVE ORANGE LIGHT */}
      <div className="pointer-events-none absolute left-[-150px] top-[20%] h-[350px] w-[350px] rounded-full bg-[#F07824]/10 blur-[130px]" />

      {/* MAIN CONTENT */}
      <div className="relative mx-auto flex h-full max-w-[1600px] items-center pb-12 pt-24 px-5 sm:px-8 lg:px-12">

        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_0.75fr]">

          {/* LEFT CONTENT */}
          <div className="relative z-10 max-w-[760px]">

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col items-start"
              >

                {/* TOP BADGE */}
                <motion.div
                  variants={textVariants}
                  className="mb-7 flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.10] p-2 pr-4 backdrop-blur-md"
                >
                  <span className="rounded-md bg-[#F07824] px-3 py-1.5 text-[10px] font-extrabold tracking-widest text-white sm:text-xs">
                    {renvoContentData["components_home_Hero"].strings["text001"]}</span>

                  <span className="text-[10px] font-bold tracking-[0.16em] text-white sm:text-xs">
                    {activeSlide.tag}
                  </span>
                </motion.div>

                {/* HEADING */}
                <motion.h1
                  variants={textVariants}
                  className="max-w-[760px] text-[42px] font-semibold leading-[1.13] tracking-[-0.045em] text-white sm:text-[55px] md:text-[64px] lg:text-[46px] xl:text-[52px]"
                >
                  {activeSlide.title.map((line, index) => (
                    <span
                      key={index}
                      className="block"
                    >
                      {index === activeSlide.title.length - 1 ? (
                        <>
                          {line.split(" ").map((word, index) => (
                            <span key={index}>
                              {word}{renvoContentData["components_home_Hero"].strings["text002"]}
                            </span>
                          ))}
                        </>
                      ) : (
                        line
                      )}
                    </span>
                  ))}
                </motion.h1>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE SLIDER CONTROLS */}
      <div className="absolute right-0 top-1/2 z-20 flex -translate-y-1/2 flex-col overflow-hidden rounded-l-xl bg-white shadow-xl">

        <button
          onClick={prevSlide}
          aria-label={renvoContentData["components_home_Hero"].strings["text003"]}
          className="flex h-[55px] w-[52px] items-center justify-center text-[#0B1F33] transition-all duration-300 hover:bg-[#F07824] hover:text-white"
        >
          <ArrowUp size={20} />
        </button>

        <div className="mx-auto h-px w-8 bg-[#DCE3E9]" />

        <button
          onClick={nextSlide}
          aria-label={renvoContentData["components_home_Hero"].strings["text004"]}
          className="flex h-[55px] w-[52px] items-center justify-center text-[#0B1F33] transition-all duration-300 hover:bg-[#F07824] hover:text-white"
        >
          <ArrowDown size={20} />
        </button>
      </div>

    </section>
  );
}
