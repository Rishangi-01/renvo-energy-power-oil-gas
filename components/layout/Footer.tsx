"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Factory,
  ShieldCheck,
} from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { renvoContentData } from "@/data";

const quickLinks = renvoContentData["components_layout_Footer"]["quickLinks"];

const services = renvoContentData["components_layout_Footer"]["services"];

const socialLinks = renvoContentData["components_layout_Footer"]["socialLinks"].map((item, index) => ({ ...item, icon: [FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaYoutube][index] }));

export default function Footer() {
  const reduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: {
      duration: 0.75,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your newsletter API here.
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="relative isolate overflow-hidden bg-[#081725] text-white"
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: renvoContentData["components_layout_Footer"].backgroundImages[0],
        }}
      />

      {/* DARK IMAGE OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-[#081725]/95" />

      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#123B56]/50 via-[#081725]/85 to-[#081725]" />

      {/* DECORATIVE ORANGE GLOW */}
      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-[#F07824]/10 blur-[130px]" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* FOOTER COLUMNS */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          {/* COMPANY INFO */}
          <motion.div {...reveal(0.1)} className="lg:col-span-4">
            <Link href={renvoContentData["components_layout_Footer"].strings["text001"]} className="inline-flex">
              <Image
                src={renvoContentData["components_layout_Footer"].strings["text002"]}
                alt={renvoContentData["components_layout_Footer"].strings["text003"]}
                width={190}
                height={65}
                className="h-[58px] w-auto object-contain"
              />
            </Link>

            <p className="mt-6 max-w-[370px] text-[13px] leading-[2] text-[#94A3B8]">
              {renvoContentData["components_layout_Footer"].strings["text004"]}</p>

            {/* SOCIAL ICONS */}
            <div className="mt-7">
              <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                {renvoContentData["components_layout_Footer"].strings["text005"]}</h4>

              <div className="flex gap-2.5">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      onClick={(e) => {
                        if (social.href === "#") e.preventDefault();
                      }}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#94A3B8] transition-all duration-300 hover:-translate-y-1 hover:border-[#F07824] hover:bg-[#F07824] hover:text-white"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div {...reveal(0.2)} className="lg:col-span-2">
            <FooterHeading title={renvoContentData["components_layout_Footer"].strings["text006"]} />

            <ul className="mt-7 space-y-4">
              {quickLinks.map((link, index) => (
                <FooterLink key={index} {...link} />
              ))}
            </ul>
          </motion.div>

          {/* SERVICES */}
          <motion.div {...reveal(0.3)} className="lg:col-span-3">
            <FooterHeading title={renvoContentData["components_layout_Footer"].strings["text007"]} />

            <ul className="mt-7 space-y-4">
              {services.map((service, index) => (
                <FooterLink key={index} {...service} />
              ))}
            </ul>
          </motion.div>

          {/* CONTACT DETAILS */}
          <motion.div {...reveal(0.4)} className="lg:col-span-3">
            <FooterHeading title={renvoContentData["components_layout_Footer"].strings["text008"]} />

            <div className="mt-7 space-y-6">
              <ContactItem
                icon={<MapPin size={19} />}
                title={renvoContentData["components_layout_Footer"].strings["text009"]}
                description={renvoContentData["components_layout_Footer"].contactDescriptions.address}
              />

              <ContactItem
                icon={<Phone size={18} />}
                title={renvoContentData["components_layout_Footer"].strings["text010"]}
                description={renvoContentData["components_layout_Footer"].contactDescriptions.phone}
                href={renvoContentData["components_layout_Footer"].strings["text011"]}
              />

              <ContactItem
                icon={<Mail size={18} />}
                title={renvoContentData["components_layout_Footer"].strings["text012"]}
                description={renvoContentData["components_layout_Footer"].contactDescriptions.email}
                href={renvoContentData["components_layout_Footer"].strings["text013"]}
              />
            </div>
          </motion.div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-white/10 py-7">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
            <p className="text-center text-[11px] leading-6 text-[#fff] md:text-left">
              {renvoContentData["components_layout_Footer"].strings["text014"]}{renvoContentData["components_layout_Footer"].strings["text015"]}
              <a
                href={renvoContentData["components_layout_Footer"].strings["text016"]}
                className="font-semibold text-[#F07824]"
              >
                {renvoContentData["components_layout_Footer"].strings["text017"]}</a>
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <Link
                href={renvoContentData["components_layout_Footer"].strings["text018"]}
                className="text-[11px] text-[#94A3B8] transition-colors hover:text-[#F07824]"
              >
                {renvoContentData["components_layout_Footer"].strings["text019"]}</Link>

              <span className="h-3 w-px bg-white/20" />

              <Link
                href={renvoContentData["components_layout_Footer"].strings["text020"]}
                className="text-[11px] text-[#94A3B8] transition-colors hover:text-[#F07824]"
              >
                {renvoContentData["components_layout_Footer"].strings["text021"]}</Link>

              <span className="h-3 w-px bg-white/20" />

              <Link
                href={renvoContentData["components_layout_Footer"].strings["text022"]}
                className="text-[11px] text-[#94A3B8] transition-colors hover:text-[#F07824]"
              >
                {renvoContentData["components_layout_Footer"].strings["text023"]}</Link>
            </div>

            {/* BACK TO TOP */}
            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              aria-label={renvoContentData["components_layout_Footer"].strings["text024"]}
              className="group flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#F07824] transition-all duration-300 hover:-translate-y-1 hover:border-[#F07824] hover:bg-[#F07824] hover:text-white"
            >
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* FOOTER COLUMN HEADING */
function FooterHeading({ title }: { title: string }) {
  return (
    <div>
      <h3 className="text-[16px] font-bold tracking-tight text-white">
        {title}
      </h3>

      <div className="mt-3 flex items-center gap-1.5">
        <span className="h-[3px] w-8 rounded-full bg-[#F07824]" />
        <span className="h-[3px] w-3 rounded-full bg-[#F07824]/40" />
      </div>
    </div>
  );
}

/* FOOTER LINKS */
function FooterLink({ name, href }: { name: string; href: string }) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-center gap-2 text-[12px] text-[#94A3B8] transition-all duration-300 hover:translate-x-1 hover:text-[#F07824]"
      >
        <ChevronRight
          size={14}
          className="shrink-0 text-[#F07824] transition-transform group-hover:translate-x-1"
        />
        {name}
      </Link>
    </li>
  );
}

/* CONTACT ITEM */
function ContactItem({
  icon,
  title,
  description,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href?: string;
}) {
  const content = (
    <div className="group flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#123B56]/40 text-[#F07824] transition-all duration-300 group-hover:border-[#F07824] group-hover:bg-[#F07824] group-hover:text-white">
        {icon}
      </div>

      <div className="min-w-0 pt-0.5">
        <h4 className="text-[12px] font-bold text-white">{title}</h4>

        <p className="mt-1.5 break-words text-[11px] leading-6 text-[#94A3B8] transition-colors group-hover:text-white">
          {description}
        </p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}
