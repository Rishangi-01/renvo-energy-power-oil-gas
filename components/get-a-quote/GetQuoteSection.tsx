
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Factory,
  HardHat,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { renvoContentData } from "@/data";

const services = renvoContentData["components_get-a-quote_GetQuoteSection"]["services"];

const featureHighlights = renvoContentData["components_get-a-quote_GetQuoteSection"]["featureHighlights"].map(
  (item, index) => ({
    ...item,
    icon: [Factory, HardHat, CheckCircle2][index],
  }),
);

export default function GetQuoteSection() {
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

    // Connect your API here before showing success.
    setSubmitted(true);
  };

  return (
    <section
      id="get-a-quote"
      className="relative isolate w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-[38%] bg-[#F4F6F8]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <motion.div
          {...fadeUp(0.1)}
          className="mx-auto mb-12 max-w-[750px] text-center lg:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-[#F07824]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12]">
              {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text001"]}</span>
            <span className="h-[2px] w-9 bg-[#F07824]" />
          </div>

          <h2 className="text-[32px] font-extrabold leading-[1.15] tracking-[-0.04em] text-[#123B56] sm:text-[42px] lg:text-[50px]">
            {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text002"]}{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text003"]}
            <span className="text-[#F07824]">{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text004"]}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[620px] text-sm leading-7 text-[#64748B] sm:text-base">
            {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text005"]}</p>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-stretch gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">

          {/* Left Information Panel */}
          <motion.div
            {...fadeUp(0.2)}
            className="relative flex min-h-[580px] flex-col justify-between overflow-hidden bg-[#0B1F33] p-7 sm:p-10 lg:p-11"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text006"]}
                alt={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text007"]}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0B1F33]/95 via-[#0B1F33]/90 to-[#123B56]/90" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#F07824]/20" />

            <div className="relative z-10">
              <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#F07824] text-white">
                <ClipboardList size={27} />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F07824]">
                {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text008"]}</span>

              <h3 className="mt-4 max-w-[420px] text-3xl font-extrabold leading-tight tracking-[-0.035em] text-white sm:text-4xl">
                {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text009"]}</h3>

              <p className="mt-5 max-w-[410px] text-sm leading-7 text-white/65">
                {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text010"]}</p>

              {/* Feature List */}
              <div className="mt-9 space-y-5">
                {featureHighlights.map((item, index) => (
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

            {/* Contact Information */}
            <div className="relative z-10 mt-12 border-t border-white/15 pt-7">
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text011"]}</p>

              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <a
                  href={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text012"]}
                  className="group flex items-center gap-3 text-xs text-white/80 transition-colors hover:text-[#F07824]"
                >
                  <Mail size={17} className="text-[#F07824]" />
                  {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text013"]}</a>

                <a
                  href={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text014"]}
                  className="group flex items-center gap-3 text-xs text-white/80 transition-colors hover:text-[#F07824]"
                >
                  <Phone size={17} className="text-[#F07824]" />
                  {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text015"]}</a>
              </div>
            </div>
          </motion.div>

          {/* Right Quote Form */}
          <motion.div
            {...fadeUp(0.35)}
            className="relative flex flex-col justify-center border border-[#DCE3E9] bg-white p-6 shadow-[0_15px_60px_rgba(11,31,51,0.05)] sm:p-9 lg:p-11"
          >
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#F07824]">
                  {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text016"]}</span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1F33] sm:text-3xl">
                  {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text017"]}</h3>
              </div>

              <div className="hidden h-14 w-14 shrink-0 items-center justify-center bg-[#F4F6F8] text-[#F07824] sm:flex">
                <Send size={25} />
              </div>
            </div>

            {submitted ? (
              <div
                role="status"
                className="flex min-h-[390px] flex-col items-center justify-center bg-[#F4F6F8] p-8 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F07824]/10 text-[#F07824]">
                  <CheckCircle2 size={38} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#0B1F33]">
                  {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text018"]}</h3>

                <p className="mt-3 max-w-[360px] text-sm leading-7 text-[#64748B]">
                  {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text019"]}</p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 text-sm font-bold text-[#F07824] transition-colors hover:text-[#D85F12]"
                >
                  {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text020"]}</button>
              </div>
            ) : (
              <form
                action={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text021"]}
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Name and Company */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] font-bold text-[#123B56]">
                      {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text022"]}<span className="text-[#F07824]">{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text023"]}</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text024"]}
                      autoComplete="name"
                      minLength={2}
                      required
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-[11px] font-bold text-[#123B56]">
                      {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text025"]}</label>
                    <input
                      type="text"
                      name="company"
                      placeholder={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text026"]}
                      autoComplete="organization"
                      className={inputStyle}
                    />
                  </div>
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] font-bold text-[#123B56]">
                      {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text027"]}<span className="text-[#F07824]">{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text028"]}</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text029"]}
                      autoComplete="email"
                      required
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-[11px] font-bold text-[#123B56]">
                      {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text030"]}<span className="text-[#F07824]">{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text031"]}</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text032"]}
                      autoComplete="tel"
                      required
                      className={inputStyle}
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="mb-2 block text-[11px] font-bold text-[#123B56]">
                    {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text033"]}<span className="text-[#F07824]">{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text034"]}</span>
                  </label>

                  <select
                    name="service"
                    required
                    defaultValue=""
                    className={`${inputStyle} appearance-none cursor-pointer`}
                  >
                    <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text035"]} disabled>
                      {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text036"]}</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget and Timeline */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] font-bold text-[#123B56]">
                      {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text037"]}</label>
                    <select
                      name="budget"
                      defaultValue=""
                      className={`${inputStyle} appearance-none cursor-pointer`}
                    >
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text038"]} disabled>
                        {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text039"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text040"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text041"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text042"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text043"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text044"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text045"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text046"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text047"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text048"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text049"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text050"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text051"]}</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-[11px] font-bold text-[#123B56]">
                      {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text052"]}</label>
                    <select
                      name="timeline"
                      defaultValue=""
                      className={`${inputStyle} appearance-none cursor-pointer`}
                    >
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text053"]} disabled>
                        {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text054"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text055"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text056"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text057"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text058"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text059"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text060"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text061"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text062"]}</option>
                      <option value={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text063"]}>{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text064"]}</option>
                    </select>
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label className="mb-2 block text-[11px] font-bold text-[#123B56]">
                    {renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text065"]}<span className="text-[#F07824]">{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text066"]}</span>
                  </label>

                  <textarea
                    name="message"
                    rows={5}
                    minLength={10}
                    required
                    placeholder={renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text067"]}
                    className="min-h-[135px] w-full resize-y border border-transparent bg-[#F4F6F8] px-5 py-4 text-[13px] leading-7 text-[#081725] outline-none transition-all duration-300 placeholder:text-[#64748B] hover:bg-[#F0F3F6] focus:border-[#F07824] focus:bg-white focus:ring-4 focus:ring-[#F07824]/10"
                  />
                </div>

                {/* Submit Button */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="group relative flex h-[55px] items-center gap-7 overflow-hidden bg-[#F07824] px-8 text-[11px] font-extrabold uppercase tracking-[0.15em] text-white shadow-lg shadow-[#F07824]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#D85F12]"
                  >
                    <span className="relative z-10">{renvoContentData["components_get-a-quote_GetQuoteSection"].strings["text068"]}</span>
                    <ArrowUpRight
                      size={19}
                      className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                    <span className="absolute inset-0 -translate-x-full bg-[#D85F12] transition-transform duration-500 group-hover:translate-x-0" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
