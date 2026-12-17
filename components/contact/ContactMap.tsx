
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  MapPin,
  Navigation,
  ExternalLink,
  MapPinned,
} from "lucide-react";
import { renvoContentData, formatSiteContent} from "@/data";

const MAP_ADDRESS = renvoContentData["components_contact_ContactMap"].mapAddress;

export default function ContactMap() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F4F6F8] py-16 sm:py-20 lg:py-24 w-full">

      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADING */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-[#F07824]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F07824]">
              {renvoContentData["components_contact_ContactMap"].strings["text001"]}</span>
            <span className="h-[2px] w-9 bg-[#F07824]" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F33] sm:text-4xl lg:text-[46px]">
            {renvoContentData["components_contact_ContactMap"].strings["text002"]}<span className="text-[#F07824]">{renvoContentData["components_contact_ContactMap"].strings["text003"]}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#64748B]">
            {renvoContentData["components_contact_ContactMap"].strings["text004"]}</p>
        </motion.div>

        {/* MAP CONTAINER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-2xl border border-[#DCE3E9] bg-white shadow-[0_15px_50px_rgba(11,31,51,0.09)]"
        >

          {/* GOOGLE MAP */}
          <div className="relative h-[350px] w-full sm:h-[430px] lg:h-[520px]">
            <iframe
              title={renvoContentData["components_contact_ContactMap"].strings["text005"]}
              src={formatSiteContent(renvoContentData["components_contact_ContactMap"].strings["text009"], [encodeURIComponent(MAP_ADDRESS)])}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full"
            />
          </div>

          {/* LOCATION CARD */}
          <div className="relative z-10 border-t-4 border-[#F07824] bg-[#0B1F33] p-6 sm:p-8 lg:absolute lg:bottom-7 lg:left-7 lg:w-[360px] lg:rounded-xl lg:border-t-0 lg:border-l-4 lg:shadow-2xl">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F07824] text-white">
                <MapPinned size={23} />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F07824]">
                  {renvoContentData["components_contact_ContactMap"].strings["text006"]}</span>

                <h3 className="mt-2 text-xl font-extrabold text-white">
                  {renvoContentData["components_contact_ContactMap"].strings["text007"]}</h3>
              </div>

            </div>

            <div className="my-6 h-px bg-white/15" />

            <div className="flex items-start gap-3">
              <MapPin
                size={18}
                className="mt-1 shrink-0 text-[#F07824]"
              />

              <p className="text-sm leading-7 text-white/75">
                {MAP_ADDRESS}
              </p>
            </div>

            <a
              href={formatSiteContent(renvoContentData["components_contact_ContactMap"].strings["text010"], [encodeURIComponent(MAP_ADDRESS)])}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 flex w-full items-center justify-between rounded-lg bg-[#F07824] px-5 py-4 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#D85F12]"
            >
              {renvoContentData["components_contact_ContactMap"].strings["text008"]}<Navigation
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
