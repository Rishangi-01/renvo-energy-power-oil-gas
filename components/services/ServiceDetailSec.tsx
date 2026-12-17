"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  FolderOpen,
} from "lucide-react";
import { renvoContentData } from "@/data";

const serviceContent = renvoContentData["components_services_ServiceDetailSec"]["serviceContent"];

const recentServices = renvoContentData["components_services_ServiceDetailSec"]["recentServices"];

function ContentHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 text-[19px] font-extrabold tracking-tight text-[#0B1F33] sm:text-[21px]">
      {children}
    </h3>
  );
}

export default function ServiceDetailSec() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="service-content"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-10 xl:grid-cols-[minmax(0,1fr)_370px] xl:gap-12">
        {/* LEFT SIDE - SERVICE DETAILS */}

        <div className="min-w-0">
          {/* SERVICE BANNER */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="group relative h-[240px] overflow-hidden rounded-xl bg-[#0B1F33] sm:h-[320px] lg:h-[360px]"
          >
            <Image
              src={serviceContent.banner}
              alt={renvoContentData["components_services_ServiceDetailSec"].strings["text001"]}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#081725]/55 to-transparent" />

            <div className="absolute bottom-5 left-5 flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-[#F07824]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                {renvoContentData["components_services_ServiceDetailSec"].strings["text002"]}</span>
            </div>
          </motion.div>

          {/* SERVICE DESCRIPTION */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8"
          >
            <ContentHeading>{renvoContentData["components_services_ServiceDetailSec"].strings["text003"]}</ContentHeading>

            <p className="text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
              {serviceContent.description}
            </p>
          </motion.div>

          {/* OUR APPROACH */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8"
          >
            <ContentHeading>{renvoContentData["components_services_ServiceDetailSec"].strings["text004"]}</ContentHeading>

            <p className="text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
              {serviceContent.approach}
            </p>
          </motion.div>

          {/* SERVICE FEATURES */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8"
          >
            <ContentHeading>{renvoContentData["components_services_ServiceDetailSec"].strings["text005"]}</ContentHeading>

            <p className="mb-5 text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
              {renvoContentData["components_services_ServiceDetailSec"].strings["text006"]}</p>

            <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {serviceContent.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  className="group flex items-start gap-3"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-[2px] shrink-0 text-[#F07824] transition-transform duration-300 group-hover:scale-110"
                  />

                  <span className="text-[12px] leading-6 text-[#64748B] transition-colors group-hover:text-[#0B1F33] sm:text-[13px]">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* SERVICE BENEFITS */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-9"
          >
            <ContentHeading>{renvoContentData["components_services_ServiceDetailSec"].strings["text007"]}</ContentHeading>

            <p className="text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
              {serviceContent.benefits}
            </p>
          </motion.div>

          {/* SERVICE PROCESS */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-9"
          >
            <ContentHeading>{renvoContentData["components_services_ServiceDetailSec"].strings["text008"]}</ContentHeading>

            <p className="text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
              {serviceContent.process}
            </p>
          </motion.div>

          {/* SERVICE RESULT */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-9"
          >
            <ContentHeading>{renvoContentData["components_services_ServiceDetailSec"].strings["text009"]}</ContentHeading>

            <p className="text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
              {serviceContent.result}
            </p>

            {/* RESULT HIGHLIGHT */}

            <div className="mt-6 rounded-xl border-l-4 border-[#F07824] bg-[#F4F6F8] p-5 sm:p-6">
              <p className="text-sm font-bold leading-7 text-[#0B1F33]">
                {renvoContentData["components_services_ServiceDetailSec"].strings["text010"]}</p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDE - RECENT SERVICES */}

        <motion.aside
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-20 w-full space-y-6 lg:sticky lg:top-28"
        >
          {/* RECENT SERVICES CARD */}

          <div className="overflow-hidden rounded-xl border border-[#DCE3E9] bg-white shadow-[0_8px_30px_rgba(11,31,51,0.05)]">
            {/* SIDEBAR HEADING */}

            <div className="flex items-center justify-between bg-[#0B1F33] px-5 py-5">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#F07824]">
                  {renvoContentData["components_services_ServiceDetailSec"].strings["text011"]}</span>

                <h3 className="mt-1 text-lg font-extrabold text-white">
                  {renvoContentData["components_services_ServiceDetailSec"].strings["text012"]}</h3>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F07824] text-white">
                <FolderOpen size={20} />
              </div>
            </div>

            {/* SERVICE LIST */}

            <div className="px-4 py-2">
              {recentServices.map((item, index) => (
                <motion.div
                  key={index}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group border-b border-[#E9EDF1] last:border-0"
                >
                  <Link
                    href={item.href}
                    className="flex items-start gap-3 py-4"
                  >
                    {/* SERVICE IMAGE */}

                    <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-[#F1F4F6]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="72px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* SERVICE CONTENT */}

                    <div className="min-w-0 flex-1 pt-0.5">
                      <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[#C18B4D]">
                        {item.id.toString().padStart(2, "0")} {renvoContentData["components_services_ServiceDetailSec"].strings["text013"]}</span>

                      <h4 className="text-[13px] font-bold leading-[1.5] text-[#242424] transition-colors duration-300 group-hover:text-[#F07824] sm:text-[14px]">
                        {item.title}
                      </h4>

                      <p className="mt-1 line-clamp-2 text-[11px] leading-[1.6] text-[#777777]">
                        {item.description}
                      </p>
                    </div>

                    {/* ARROW */}

                    <div className="mt-2 shrink-0 text-[#F07824] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      <ArrowUpRight size={16} />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* VIEW ALL SERVICES */}

          <Link
            href={renvoContentData["components_services_ServiceDetailSec"].strings["text014"]}
            className="group flex w-full items-center justify-center gap-3 rounded-lg bg-[#F07824] px-5 py-4 text-[12px] font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#D85F12] hover:shadow-lg hover:shadow-[#F07824]/20"
          >
            {renvoContentData["components_services_ServiceDetailSec"].strings["text015"]}<ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.aside>
      </div>
    </section>
  );
}
