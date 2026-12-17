"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Plus,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { renvoContentData, formatSiteContent} from "@/data";

const faqs = renvoContentData["components_faqs_FAQSection"]["faqs"];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="faqs"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#F07824]/[0.05] blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#123B56]/[0.04] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* LEFT CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:sticky lg:top-28 lg:p-9 h-[100%]"
          >
            {/* Background Image */}
            <Image
              src={renvoContentData["components_faqs_FAQSection"].strings["text001"]}
              alt={renvoContentData["components_faqs_FAQSection"].strings["text002"]}
              fill
              priority
              className="object-cover object-center"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-[#0B1F33]/90" />


            {/* Content */}
            <div className="relative z-10 h-[95%]">
              {/* Section Label */}
              <div className="mb-5 flex items-center gap-3 lg:mt-10">
                <span className="h-[2px] w-9 bg-[#F07824]" />

                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F07824]">
                  {renvoContentData["components_faqs_FAQSection"].strings["text003"]}</span>
              </div>

              {/* Heading */}
              <h2 className="text-xl font-extrabold leading-tight tracking-tight text-white sm:text-xl xl:text-[30px]">
                {renvoContentData["components_faqs_FAQSection"].strings["text004"]}<span className="block text-[#F07824]">{renvoContentData["components_faqs_FAQSection"].strings["text005"]}</span>
              </h2>

              {/* Description */}
              <p className="mt-5 max-w-lg text-sm leading-8 text-white/75">
                {renvoContentData["components_faqs_FAQSection"].strings["text006"]}</p>

              {/* Help Card */}
              <div className="absolute bottom-0 mt-9 overflow-hidden rounded-xl border border-white/10 bg-white/[0.08] p-6 text-white backdrop-blur-sm sm:p-7">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border-[25px] border-white/[0.06]" />

                <div className="relative z-10">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#F07824]">
                    <MessageCircle size={23} />
                  </div>

                  <h3 className="text-xl font-bold">{renvoContentData["components_faqs_FAQSection"].strings["text007"]}</h3>

                  <p className="mt-3 text-[13px] leading-7 text-white/70">
                    {renvoContentData["components_faqs_FAQSection"].strings["text008"]}</p>

                  <Link
                    href={renvoContentData["components_faqs_FAQSection"].strings["text009"]}
                    className="group mt-6 inline-flex items-center gap-3 rounded-md bg-[#F07824] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#D85F12] hover:shadow-lg hover:shadow-[#F07824]/20"
                  >
                    {renvoContentData["components_faqs_FAQSection"].strings["text010"]}<ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT - FAQ ACCORDION */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="w-full"
          >
            {/* Accordion Items */}
            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = activeIndex === index;

                return (
                  <motion.div
                    key={index}
                    layout={!reduceMotion}
                    className={`group overflow-hidden rounded-lg border transition-all duration-300 ${
                      isOpen
                        ? "border-[#F07824]/50 bg-white shadow-[0_10px_30px_rgba(11,31,51,0.07)]"
                        : "border-[#DCE3E9] bg-[#F4F6F8]/60 hover:border-[#F07824]/40 hover:bg-white"
                    }`}
                  >
                    {/* Question Button */}
                    <button
                      type="button"
                      onClick={() => setActiveIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={formatSiteContent(renvoContentData["components_faqs_FAQSection"].strings["text011"], [index])}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`text-xs font-extrabold transition-colors duration-300 ${
                            isOpen ? "text-[#F07824]" : "text-[#94A3B8]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={`text-[13px] font-bold leading-6 transition-colors duration-300 sm:text-sm ${
                            isOpen
                              ? "text-[#0B1F33]"
                              : "text-[#123B56] group-hover:text-[#F07824]"
                          }`}
                        >
                          {faq.question}
                        </span>
                      </div>

                      {/* Animated Icon */}
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 bg-[#F07824] text-white"
                            : "bg-white text-[#123B56] group-hover:bg-[#FFF2E8] group-hover:text-[#F07824]"
                        }`}
                      >
                        <Plus size={18} />
                      </span>
                    </button>

                    {/* Answer */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={formatSiteContent(renvoContentData["components_faqs_FAQSection"].strings["text012"], [index])}
                          key={index}
                          initial={
                            reduceMotion
                              ? false
                              : {
                                  height: 0,
                                  opacity: 0,
                                }
                          }
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.35,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="ml-10 mr-5 border-t border-[#DCE3E9] px-0 pb-5 pt-4 sm:ml-14 sm:mr-6">
                            <p className="text-[12px] leading-[2] text-[#64748B] sm:text-[13px]">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
