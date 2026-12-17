
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import { renvoContentData, formatSiteContent} from "@/data";

const teamMember = renvoContentData["components_team_TeamDetailSec"]["teamMember"];

const socialLinks = renvoContentData["components_team_TeamDetailSec"]["socialLinks"].map(
  (item, index) => ({
    ...item,
    icon: [FaFacebook, FaTwitter, FaLinkedin, Mail][index],
  }),
);

export default function TeamDetailSec() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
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
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">

          {/* LEFT SIDE - TEAM IMAGE */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="relative mx-auto w-full max-w-[550px] lg:mx-0"
          >

            {/* Decorative Background */}
            <div className="absolute -left-4 -top-4 h-[45%] w-[45%] rounded-tl-[35px] bg-[#F07824] sm:-left-6 sm:-top-6" />

            <div className="absolute -bottom-4 -right-4 h-[45%] w-[45%] rounded-br-[35px] bg-[#123B56] sm:-bottom-6 sm:-right-6" />

            {/* Image */}
            <div className="group relative z-10 aspect-[4/4.5] overflow-hidden rounded-sm bg-[#F4F6F8]">

              <Image
                src={teamMember.image}
                alt={teamMember.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#081725]/40 via-transparent to-transparent opacity-70" />

              {/* Experience Badge */}
              <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-lg border border-white/20 bg-[#0B1F33]/90 p-4 text-white shadow-xl backdrop-blur-md sm:bottom-7 sm:left-7">

                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#F07824]">
                  <Award size={23} />
                </div>

                <div>
                  <h4 className="text-xl font-extrabold">
                    {renvoContentData["components_team_TeamDetailSec"].strings["text001"]}</h4>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-white/75">
                    {renvoContentData["components_team_TeamDetailSec"].strings["text002"]}</p>
                </div>

              </div>
            </div>
          </motion.div>


          {/* RIGHT SIDE - TEAM CONTENT */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="w-full"
          >

            {/* Section Label */}
            <div className="mb-5 flex items-center gap-3">

              <span className="h-[2px] w-9 bg-[#F07824]" />

              <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F07824]">
                {renvoContentData["components_team_TeamDetailSec"].strings["text003"]}</span>

            </div>

            {/* Name & Designation */}
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0B1F33] sm:text-4xl xl:text-[45px]">
              {teamMember.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-3">

              <span className="text-sm font-bold text-[#F07824]">
                {teamMember.designation}
              </span>

              <span className="h-1 w-1 rounded-full bg-[#DCE3E9]" />

              <span className="text-xs font-medium text-[#64748B]">
                {teamMember.experience}
              </span>

            </div>

            {/* Separator */}
            <div className="my-6 h-px w-full bg-[#DCE3E9]" />

            {/* Introduction */}
            <p className="text-[14px] leading-[2] text-[#64748B]">
              {teamMember.description}
            </p>

            {/* Additional Description */}
            <div className="mt-5 space-y-4">

              {teamMember.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 15 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="text-[13px] leading-[2] text-[#64748B]"
                >
                  {paragraph}
                </motion.p>
              ))}

            </div>

            {/* Expertise */}
            <div className="mt-8">

              <h3 className="mb-5 text-lg font-extrabold text-[#0B1F33]">
                {renvoContentData["components_team_TeamDetailSec"].strings["text004"]}</h3>

              <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">

                {teamMember.expertise.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={
                      reduceMotion ? false : { opacity: 0, x: -15 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="group flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-[#F07824] transition-transform duration-300 group-hover:scale-110"
                    />

                    <span className="text-[12px] font-semibold text-[#123B56] transition-colors group-hover:text-[#F07824] sm:text-[13px]">
                      {item}
                    </span>

                  </motion.div>
                ))}

              </div>
            </div>

     
            <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-[#DCE3E9] pt-7">

              <Link
                href={renvoContentData["components_team_TeamDetailSec"].strings["text005"]}
                className="group inline-flex items-center gap-4 rounded-md bg-[#F07824] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#D85F12] hover:shadow-lg hover:shadow-[#F07824]/20"
              >
                {renvoContentData["components_team_TeamDetailSec"].strings["text006"]}<span className="flex h-7 w-7 items-center justify-center rounded-sm bg-white text-[#F07824] transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowUpRight size={17} />
                </span>
              </Link>

              {/* Social Links */}
              <div className="flex items-center gap-2">

                <span className="mr-2 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  {renvoContentData["components_team_TeamDetailSec"].strings["text007"]}</span>

                {socialLinks.map((social, index) => {
                  const Icon = social.icon;

                  return (
                    <Link
                      key={index}
                      href={social.href}
                      target="_blank"
                      aria-label={formatSiteContent(renvoContentData["components_team_TeamDetailSec"].strings["text008"], [index + 1])}
                      className="flex h-9 w-9 items-center justify-center rounded-md border border-[#DCE3E9] text-[#123B56] transition-all duration-300 hover:-translate-y-1 hover:border-[#F07824] hover:bg-[#F07824] hover:text-white"
                    >
                      <Icon size={15} />
                    </Link>
                  );
                })}

              </div>

            </div>

          </motion.div>

        </div>
      </div>

    </section>
  );
}
