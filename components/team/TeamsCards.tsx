
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { renvoContentData, formatSiteContent } from "@/data";

const teamMembers =
  renvoContentData["components_team_TeamsCards"]["teamMembers"];

const ITEMS_PER_PAGE = 8;

const socialIcons = [
  { key: "facebook", icon: FaFacebookF },
  { key: "twitter", icon: FaTwitter },
  { key: "instagram", icon: FaInstagram },
  { key: "linkedin", icon: FaLinkedinIn },
] as const;

export default function TeamsCards() {
  const reduceMotion = useReducedMotion();

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(teamMembers.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentMembers = teamMembers.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="team"
      className="relative isolate w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-12"
    >
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat opacity-1"
        style={{
          backgroundImage:
            renvoContentData["components_team_TeamsCards"].backgroundImages[0],
        }}
      />

      <div
        className="pointer-events-none absolute bottom-8 right-8 -z-10 h-36 w-36 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#F07824 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* TEAM GRID */}
        <div className="grid grid-cols-1 gap-x-7 gap-y-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 xl:gap-x-8">

          {currentMembers.map((member, index) => (
            <motion.article
              key={startIndex + index}
              {...reveal(reduceMotion ? 0 : 0.12 + index * 0.08)}
              className="group relative mx-auto w-full max-w-[360px]"
            >
              {/* Image */}
              <div className="relative aspect-[0.85/1] overflow-hidden bg-[#DCE3E9]">
                <Image
                  src={member.image}
                  alt={formatSiteContent(
                    renvoContentData["components_team_TeamsCards"].strings["text001"],
                    [member.name, member.role]
                  )}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-[#081725]/0 transition-all duration-500 group-hover:bg-[#081725]/70 group-focus-within:bg-[#081725]/70" />

                {/* Social Icons */}
                <div className="absolute inset-x-0 top-[45%] z-20 flex -translate-y-1/2 justify-center gap-2.5 opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
                  {socialIcons.map(({ key, icon: Icon }, socialIndex) => (
                    <a
                      key={key}
                      href={member.social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={formatSiteContent(
                        renvoContentData["components_team_TeamsCards"].strings["text002"],
                        [member.name, key]
                      )}
                      onClick={(e) => {
                        if (member.social[key] === "#") {
                          e.preventDefault();
                        }
                      }}
                      style={{
                        transitionDelay: `${socialIndex * 70}ms`,
                      }}
                      className="flex h-10 w-10 translate-y-5 items-center justify-center rounded-md bg-[#F07824] text-white opacity-0 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#F07824] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                    >
                      <Icon size={15} />
                    </a>
                  ))}
                </div>

                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#081725]/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {/* Member Details */}
              <div className="relative z-20 mx-[5%] -mt-14 min-h-[100px] bg-white px-3 py-5 text-center shadow-[0_12px_30px_rgba(11,31,51,0.09)] transition-all duration-500 ease-out group-hover:mx-0 group-hover:-mt-10 group-hover:bg-[#F07824] group-hover:shadow-[0_15px_35px_rgba(240,120,36,0.25)] group-focus-within:bg-[#F07824]">
                <Link href={member.profile} className="block outline-none">
                  <h3 className="text-[20px] font-extrabold tracking-tight text-[#0B1F33] transition-colors duration-300 group-hover:text-white group-focus-within:text-white sm:text-[21px]">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-[13px] font-semibold text-[#F07824] transition-colors duration-300 group-hover:text-white/90 group-focus-within:text-white/90">
                    {member.role}
                  </p>
                </Link>

                <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 text-white opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 lg:block">
                  <ArrowUpRight size={19} />
                </div>
              </div>
            </motion.article>
          ))}

        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="mt-16 flex flex-wrap items-center justify-center gap-2">

            {/* Previous Button */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE3E9] bg-white text-[#123B56] transition-all duration-300 hover:border-[#F07824] hover:bg-[#FFF2E8] hover:text-[#F07824] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Page Numbers */}
            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                aria-label={`Go to page ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
                className={`flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-bold transition-all duration-300 ${
                  currentPage === page
                    ? "border-[#F07824] bg-[#F07824] text-white shadow-md shadow-[#F07824]/20"
                    : "border-[#DCE3E9] bg-white text-[#123B56] hover:border-[#F07824] hover:bg-[#FFF2E8] hover:text-[#F07824]"
                }`}
              >
                {page}
              </button>
            ))}

            {/* Next Button */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE3E9] bg-white text-[#123B56] transition-all duration-300 hover:border-[#F07824] hover:bg-[#FFF2E8] hover:text-[#F07824] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>

          </div>
        )}

        {/* PAGE INFO */}
        {totalPages > 1 && (
          <p className="mt-4 text-center text-xs font-medium text-[#94A3B8]">
            Showing {startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, teamMembers.length)} of{" "}
            {teamMembers.length} team members
          </p>
        )}

      </div>
    </section>
  );
}
