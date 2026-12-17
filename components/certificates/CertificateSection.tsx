"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X, ShieldCheck } from "lucide-react";
import { renvoContentData, formatSiteContent} from "@/data";

const certificates = renvoContentData["components_certificates_CertificateSection"]["certificates"];

export default function CertificateSection() {
  const reduceMotion = useReducedMotion();
  const [selectedCertificate, setSelectedCertificate] = useState<
    (typeof certificates)[number] | null
  >(null);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden bg-[#F4F6F8] py-16 sm:py-20 lg:py-24 w-full"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-2xl text-center"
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
              {renvoContentData["components_certificates_CertificateSection"].strings["text001"]}</span>

            <span className="h-[2px] w-8 bg-[#F07824]" />
          </motion.div>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F33] sm:text-4xl lg:text-[44px]">
            {renvoContentData["components_certificates_CertificateSection"].strings["text002"]}{renvoContentData["components_certificates_CertificateSection"].strings["text003"]}
            <span className="text-[#F07824]">{renvoContentData["components_certificates_CertificateSection"].strings["text004"]}</span>
          </h2>

          <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-[#F07824]" />

          <p className="mt-5 text-sm leading-7 text-[#64748B] sm:text-base">
            {renvoContentData["components_certificates_CertificateSection"].strings["text005"]}</p>
        </motion.div>

        {/* CERTIFICATE GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((certificate, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              className="group overflow-hidden rounded-xl border border-[#DCE3E9] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#F07824]/50 hover:shadow-[0_20px_45px_rgba(11,31,51,0.10)]"
            >
              {/* IMAGE */}
              <div className="relative flex h-[240px] items-center justify-center overflow-hidden bg-white p-5 sm:h-[260px]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#F4F6F8] to-white opacity-80" />

                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-5 transition-transform duration-700 group-hover:scale-105"
                />

                {/* VIEW BUTTON */}
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(certificate)}
                  aria-label={formatSiteContent(renvoContentData["components_certificates_CertificateSection"].strings["text008"], [certificate.title])}
                  className="absolute inset-0 flex items-center justify-center bg-[#0B1F33]/70 opacity-0 transition-all duration-500 group-hover:opacity-100 focus-visible:opacity-100"
                >
                  <span className="flex items-center gap-2 rounded-lg bg-[#F07824] px-5 py-3 text-xs font-bold text-white transition-transform duration-300 group-hover:scale-100">
                    {renvoContentData["components_certificates_CertificateSection"].strings["text006"]}<ArrowUpRight size={16} />
                  </span>
                </button>
              </div>

              {/* CONTENT */}
              <div className="border-t border-[#DCE3E9] p-5">

                <h3 className="text-base font-bold text-[#0B1F33] transition-colors duration-300 group-hover:text-[#F07824]">
                  {certificate.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CERTIFICATE PREVIEW MODAL */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#081725]/90 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-xl bg-white p-4 shadow-2xl sm:p-7"
            >
              <button
                onClick={() => setSelectedCertificate(null)}
                aria-label={renvoContentData["components_certificates_CertificateSection"].strings["text007"]}
                className="absolute -right-3 -top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F07824] text-white shadow-lg transition-colors hover:bg-[#D85F12]"
              >
                <X size={20} />
              </button>

              <h3 className="mb-5 pr-8 text-lg font-bold text-[#0B1F33]">
                {selectedCertificate.title}
              </h3>

              <div className="relative h-[350px] w-full sm:h-[500px]">
                <Image
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
