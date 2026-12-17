"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Mail,
  Phone,
} from "lucide-react";
import { renvoContentData } from "@/data";

function getContactIcon(icon: string) {
  switch (icon) {
    case "MapPin":
      return MapPin;
    case "Phone":
      return Phone;
    case "Mail":
      return Mail;
    default:
      throw new Error(`Unknown contact icon: ${icon}`);
  }
}

const contactDetails = renvoContentData[
  "components_get-a-quote_GetQuoteSection"
]["contactDetails"].map((item) => ({
  ...item,
  icon: getContactIcon(item.icon),
}));

export default function ContactSection() {
  const reduceMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: 0.75,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  const inputStyle =
    "h-[54px] w-full border border-transparent bg-[#F4F6F8] px-5 text-[13px] text-[#081725] outline-none transition-all duration-300 placeholder:text-[#64748B] hover:bg-[#F0F3F6] focus:border-[#F07824] focus:bg-white focus:ring-4 focus:ring-[#F07824]/10";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-white py-8 sm:py-12 lg:py-12 w-full"
    >

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="relative grid min-h-[570px] items-center lg:grid-cols-[1fr_1fr]">
          <div className="relative z-20 w-full max-w-[680px] py-5 lg:py-10">
            <motion.div
              {...fadeUp(0.1)}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-[2px] w-9 bg-[#F07824]" />

              <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12]">
                {
                  renvoContentData["components_contact_ContactSection"].strings[
                    "text001"
                  ]
                }
              </span>
            </motion.div>

            <motion.h2
              {...fadeUp(0.2)}
              className="max-w-[570px] text-[30px] font-extrabold leading-[1.16] tracking-[-0.04em] text-[#123B56] sm:text-[44px] md:text-[46px] lg:text-[46px] xl:text-[46px]"
            >
              {
                renvoContentData["components_contact_ContactSection"].strings[
                  "text002"
                ]
              }
              {
                renvoContentData["components_contact_ContactSection"].strings[
                  "text003"
                ]
              }
              <span className="text-[#F07824]">
                {
                  renvoContentData["components_contact_ContactSection"].strings[
                    "text004"
                  ]
                }
              </span>
            </motion.h2>

            <motion.p
              {...fadeUp(0.3)}
              className="mt-5 max-w-[520px] text-sm leading-7 text-[#64748B] sm:text-base"
            >
              {
                renvoContentData["components_contact_ContactSection"].strings[
                  "text005"
                ]
              }
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="mt-8 max-w-[600px]">
              {submitted ? (
                <div
                  role="status"
                  className="flex min-h-[250px] flex-col items-center justify-center border border-[#DCE3E9] bg-[#F4F6F8] p-8 text-center"
                >
                  <CheckCircle2 size={48} className="text-[#F07824]" />
                  <h3 className="mt-5 text-xl font-bold text-[#0B1F33]">
                    {
                      renvoContentData["components_contact_ContactSection"]
                        .strings["text006"]
                    }
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">
                    {
                      renvoContentData["components_contact_ContactSection"]
                        .strings["text007"]
                    }
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-sm font-bold text-[#F07824] hover:text-[#D85F12]"
                  >
                    {
                      renvoContentData["components_contact_ContactSection"]
                        .strings["text008"]
                    }
                  </button>
                </div>
              ) : (
                <form
                  action={
                    renvoContentData["components_contact_ContactSection"]
                      .strings["text009"]
                  }
                  method="POST"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      placeholder={
                        renvoContentData["components_contact_ContactSection"]
                          .strings["text010"]
                      }
                      aria-label={
                        renvoContentData["components_contact_ContactSection"]
                          .strings["text011"]
                      }
                      autoComplete="name"
                      required
                      minLength={2}
                      className={inputStyle}
                    />

                    <input
                      type="email"
                      name="email"
                      placeholder={
                        renvoContentData["components_contact_ContactSection"]
                          .strings["text012"]
                      }
                      aria-label={
                        renvoContentData["components_contact_ContactSection"]
                          .strings["text013"]
                      }
                      autoComplete="email"
                      required
                      className={inputStyle}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="tel"
                      name="phone"
                      placeholder={
                        renvoContentData["components_contact_ContactSection"]
                          .strings["text014"]
                      }
                      aria-label={
                        renvoContentData["components_contact_ContactSection"]
                          .strings["text015"]
                      }
                      autoComplete="tel"
                      className={inputStyle}
                    />

                    <input
                      type="text"
                      name="subject"
                      placeholder={
                        renvoContentData["components_contact_ContactSection"]
                          .strings["text016"]
                      }
                      aria-label={
                        renvoContentData["components_contact_ContactSection"]
                          .strings["text017"]
                      }
                      required
                      className={inputStyle}
                    />
                  </div>

                  <textarea
                    name="message"
                    placeholder={
                      renvoContentData["components_contact_ContactSection"]
                        .strings["text018"]
                    }
                    aria-label={
                      renvoContentData["components_contact_ContactSection"]
                        .strings["text019"]
                    }
                    required
                    minLength={10}
                    rows={6}
                    className="min-h-[165px] w-full resize-y border border-transparent bg-[#F4F6F8] px-5 py-5 text-[13px] leading-7 text-[#081725] outline-none transition-all duration-300 placeholder:text-[#64748B] hover:bg-[#F0F3F6] focus:border-[#F07824] focus:bg-white focus:ring-4 focus:ring-[#F07824]/10 sm:min-h-[185px]"
                  />

                  <div className="flex flex-wrap items-center gap-5 pt-1">
                    <button
                      type="submit"
                      className="group relative flex h-[53px] items-center gap-6 overflow-hidden bg-[#F07824] px-7 text-[11px] font-extrabold uppercase tracking-[0.15em] text-white shadow-lg shadow-[#F07824]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#D85F12]"
                    >
                      <span className="relative z-10">
                        {
                          renvoContentData["components_contact_ContactSection"]
                            .strings["text020"]
                        }
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />

                      <span className="absolute inset-0 translate-x-[-100%] bg-[#D85F12] transition-transform duration-500 group-hover:translate-x-0" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>

          <motion.div
            {...fadeUp(0.2)}
            className="relative flex min-h-[580px] flex-col justify-between overflow-hidden bg-[#0B1F33] p-7 sm:p-10 lg:p-11"
          >
            <div className="absolute inset-0">
              <Image
                src={
                  renvoContentData["components_get-a-quote_GetQuoteSection"]
                    .strings["text006"]
                }
                alt={
                  renvoContentData["components_get-a-quote_GetQuoteSection"]
                    .strings["text007"]
                }
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover opacity-20"
              />
            </div>

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#F07824]/20" />

            <div className="relative z-10">
              <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#F07824] text-white">
                <ClipboardList size={27} />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F07824]">
                {
                  renvoContentData["components_get-a-quote_GetQuoteSection"]
                    .strings["text008"]
                }
              </span>

              <h3 className="mt-4 max-w-[420px] text-3xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-4xl">
                {
                  renvoContentData["components_get-a-quote_GetQuoteSection"]
                    .strings["text009"]
                }
              </h3>

              <p className="mt-5 max-w-[410px] text-sm leading-7 text-white/65">
                {
                  renvoContentData["components_get-a-quote_GetQuoteSection"]
                    .strings["text010"]
                }
              </p>

              <div className="mt-9 space-y-5">
                {contactDetails.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35 + index * 0.12, duration: 0.6 }}
                    className="group flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-white/5 text-[#F07824] transition-all duration-300 group-hover:border-[#F07824] group-hover:bg-[#F07824] group-hover:text-white">
                      <item.icon size={20} />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-6 text-white/55">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
