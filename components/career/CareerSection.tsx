"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Upload,
  Users,
  TrendingUp,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Send,
} from "lucide-react";
import { renvoContentData } from "@/data";

const benefits = renvoContentData["components_career_CareerSection"]["benefits"].map((item, index) => ({ ...item, icon: [TrendingUp, Users, GraduationCap][index] }));

export default function CareerSection() {
  const reduceMotion = useReducedMotion();
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your application API here.
    setSubmitted(true);
  };

  return (
    <section
      id="career"
      className="relative overflow-hidden bg-[#F4F6F8] py-16 sm:py-20 lg:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#F07824]/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#123B56]/[0.07] blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADING */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-12 max-w-5xl text-center sm:mb-16"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#F07824]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.23em] text-[#D85F12] sm:text-xs">
              {renvoContentData["components_career_CareerSection"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F33] sm:text-4xl lg:text-5xl">
            {renvoContentData["components_career_CareerSection"].strings["text002"]}{renvoContentData["components_career_CareerSection"].strings["text003"]}
            <span className="mt-1 text-[#F07824]"> {renvoContentData["components_career_CareerSection"].strings["text004"]}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
            {renvoContentData["components_career_CareerSection"].strings["text005"]}</p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#F07824]" />
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          {/* LEFT CONTENT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative flex flex-col justify-center overflow-hidden rounded-2xl bg-cover bg-center p-6 sm:p-8"
            style={{
              backgroundImage: renvoContentData["components_career_CareerSection"].backgroundImages[0],
            }}
          >
            {/* BACKGROUND OVERLAY */}
            <div className="absolute inset-0 bg-white/90" />

            {/* CONTENT */}
            <div className="relative z-10">
              <div className="mb-7">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07824]">
                  {renvoContentData["components_career_CareerSection"].strings["text006"]}</span>

                <h3 className="mt-3 text-2xl font-extrabold leading-snug text-[#0B1F33] sm:text-3xl">
                  {renvoContentData["components_career_CareerSection"].strings["text007"]}<span className="text-[#F07824]"> {renvoContentData["components_career_CareerSection"].strings["text008"]}</span>
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#64748B]">
                  {renvoContentData["components_career_CareerSection"].strings["text009"]}</p>
              </div>

              {/* BENEFITS */}
              <div className="space-y-5">
                {benefits.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={index}
                      initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.12, duration: 0.5 }}
                      className="group flex items-center gap-4"
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-[#F07824] shadow-md transition-all duration-300 group-hover:bg-[#F07824] group-hover:text-white">
                        <Icon size={24} strokeWidth={1.7} />
                      </div>

                      <div>
                        <h4 className="text-base font-bold text-[#0B1F33] transition-colors group-hover:text-[#F07824]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-6 text-[#64748B] sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* CONTACT INFORMATION */}
              <div className="mt-9 rounded-xl bg-[#0B1F33]/95 p-6 sm:p-7">
                <h4 className="text-lg font-bold text-white">
                  {renvoContentData["components_career_CareerSection"].strings["text010"]}</h4>

                <p className="mt-2 text-xs leading-6 text-white/60">
                  {renvoContentData["components_career_CareerSection"].strings["text011"]}</p>

                <div className="mt-6 space-y-4">
                  <a
                    href={renvoContentData["components_career_CareerSection"].strings["text012"]}
                    className="flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-[#F07824]"
                  >
                    <Mail size={17} className="text-[#F07824]" />
                    {renvoContentData["components_career_CareerSection"].strings["text013"]}</a>

                  <a
                    href={renvoContentData["components_career_CareerSection"].strings["text014"]}
                    className="flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-[#F07824]"
                  >
                    <Phone size={17} className="text-[#F07824]" />
                    {renvoContentData["components_career_CareerSection"].strings["text015"]}</a>

                  <div className="flex items-center gap-3 text-sm text-white/80">
                    <MapPin size={17} className="shrink-0 text-[#F07824]" />
                    {renvoContentData["components_career_CareerSection"].strings["text016"]}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT APPLICATION FORM */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative rounded-2xl border border-[#DCE3E9] bg-white p-5 shadow-[0_15px_60px_rgba(11,31,51,0.07)] sm:p-8 lg:p-9"
          >
            {/* Form Top */}
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#F07824]/10 text-[#F07824]">
                <BriefcaseBusiness size={27} />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-[#0B1F33] sm:text-2xl">
                  {renvoContentData["components_career_CareerSection"].strings["text017"]}</h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  {renvoContentData["components_career_CareerSection"].strings["text018"]}</p>
              </div>
            </div>

            {submitted ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={55} className="text-green-600" />
                <h3 className="mt-5 text-2xl font-bold text-[#0B1F33]">
                  {renvoContentData["components_career_CareerSection"].strings["text019"]}</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-[#64748B]">
                  {renvoContentData["components_career_CareerSection"].strings["text020"]}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-bold text-[#F07824] hover:text-[#D85F12]"
                >
                  {renvoContentData["components_career_CareerSection"].strings["text021"]}</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* NAME + EMAIL */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold text-[#0B1F33]">
                      {renvoContentData["components_career_CareerSection"].strings["text022"]}</label>
                    <input
                      type="text"
                      required
                      placeholder={renvoContentData["components_career_CareerSection"].strings["text023"]}
                      className="w-full rounded-lg border border-[#DCE3E9] bg-[#F4F6F8] px-4 py-3.5 text-sm text-[#0B1F33] outline-none transition-all placeholder:text-[#94A3B8] focus:border-[#F07824] focus:bg-white focus:ring-4 focus:ring-[#F07824]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold text-[#0B1F33]">
                      {renvoContentData["components_career_CareerSection"].strings["text024"]}</label>
                    <input
                      type="email"
                      required
                      placeholder={renvoContentData["components_career_CareerSection"].strings["text025"]}
                      className="w-full rounded-lg border border-[#DCE3E9] bg-[#F4F6F8] px-4 py-3.5 text-sm text-[#0B1F33] outline-none transition-all placeholder:text-[#94A3B8] focus:border-[#F07824] focus:bg-white focus:ring-4 focus:ring-[#F07824]/10"
                    />
                  </div>
                </div>

                {/* PHONE + POSITION */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold text-[#0B1F33]">
                      {renvoContentData["components_career_CareerSection"].strings["text026"]}</label>
                    <input
                      type="tel"
                      required
                      placeholder={renvoContentData["components_career_CareerSection"].strings["text027"]}
                      className="w-full rounded-lg border border-[#DCE3E9] bg-[#F4F6F8] px-4 py-3.5 text-sm text-[#0B1F33] outline-none transition-all placeholder:text-[#94A3B8] focus:border-[#F07824] focus:bg-white focus:ring-4 focus:ring-[#F07824]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold text-[#0B1F33]">
                      {renvoContentData["components_career_CareerSection"].strings["text028"]}</label>
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCE3E9] bg-[#F4F6F8] px-4 py-3.5 text-sm text-[#64748B] outline-none transition-all focus:border-[#F07824] focus:bg-white focus:ring-4 focus:ring-[#F07824]/10"
                    >
                      <option value={renvoContentData["components_career_CareerSection"].strings["text029"]} disabled>
                        {renvoContentData["components_career_CareerSection"].strings["text030"]}</option>
                      <option>{renvoContentData["components_career_CareerSection"].strings["text031"]}</option>
                      <option>{renvoContentData["components_career_CareerSection"].strings["text032"]}</option>
                      <option>{renvoContentData["components_career_CareerSection"].strings["text033"]}</option>
                      <option>{renvoContentData["components_career_CareerSection"].strings["text034"]}</option>
                      <option>{renvoContentData["components_career_CareerSection"].strings["text035"]}</option>
                      <option>{renvoContentData["components_career_CareerSection"].strings["text036"]}</option>
                    </select>
                  </div>
                </div>

                {/* EXPERIENCE */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#0B1F33]">
                    {renvoContentData["components_career_CareerSection"].strings["text037"]}</label>
                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-[#DCE3E9] bg-[#F4F6F8] px-4 py-3.5 text-sm text-[#64748B] outline-none transition-all focus:border-[#F07824] focus:bg-white focus:ring-4 focus:ring-[#F07824]/10"
                  >
                    <option value={renvoContentData["components_career_CareerSection"].strings["text038"]} disabled>
                      {renvoContentData["components_career_CareerSection"].strings["text039"]}</option>
                    <option>{renvoContentData["components_career_CareerSection"].strings["text040"]}</option>
                    <option>{renvoContentData["components_career_CareerSection"].strings["text041"]}</option>
                    <option>{renvoContentData["components_career_CareerSection"].strings["text042"]}</option>
                    <option>{renvoContentData["components_career_CareerSection"].strings["text043"]}</option>
                    <option>{renvoContentData["components_career_CareerSection"].strings["text044"]}</option>
                  </select>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#0B1F33]">
                    {renvoContentData["components_career_CareerSection"].strings["text045"]}</label>
                  <textarea
                    required
                    rows={4}
                    placeholder={renvoContentData["components_career_CareerSection"].strings["text046"]}
                    className="w-full resize-none rounded-lg border border-[#DCE3E9] bg-[#F4F6F8] px-4 py-3.5 text-sm text-[#0B1F33] outline-none transition-all placeholder:text-[#94A3B8] focus:border-[#F07824] focus:bg-white focus:ring-4 focus:ring-[#F07824]/10"
                  />
                </div>

                {/* RESUME UPLOAD */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#0B1F33]">
                    {renvoContentData["components_career_CareerSection"].strings["text047"]}</label>

                  <label className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#DCE3E9] bg-[#F4F6F8] px-4 py-6 text-center transition-all duration-300 hover:border-[#F07824] hover:bg-[#F07824]/5">
                    <Upload
                      size={25}
                      className="text-[#F07824] transition-transform group-hover:-translate-y-1"
                    />

                    <span className="mt-3 text-sm font-bold text-[#0B1F33]">
                      {fileName || "Click to upload your resume"}
                    </span>

                    <span className="mt-1 text-[11px] text-[#64748B]">
                      {renvoContentData["components_career_CareerSection"].strings["text048"]}</span>

                    <input
                      type="file"
                      required
                      accept=".pdf,.doc,.docx"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];

                        if (file && file.size > 5 * 1024 * 1024) {
                          e.target.value = "";
                          setFileName("");
                          alert("Please upload a file smaller than 5MB.");
                          return;
                        }

                        setFileName(file?.name || "");
                      }}
                    />
                  </label>
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-lg bg-[#F07824] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#F07824]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#D85F12] hover:shadow-xl hover:shadow-[#F07824]/30"
                >
                  {renvoContentData["components_career_CareerSection"].strings["text049"]}<Send
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
