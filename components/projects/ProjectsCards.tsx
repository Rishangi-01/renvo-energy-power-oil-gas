
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { renvoContentData, formatSiteContent } from "@/data";

const projects =
  renvoContentData["components_projects_ProjectsCards"]["projects"];

const ITEMS_PER_PAGE = 6;

export default function ProjectsCards() {
  const reduceMotion = useReducedMotion();

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentProjects = projects.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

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

  const changePage = (page: number) => {
    setCurrentPage(page);

    document.getElementById("projects")?.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden bg-white py-8 sm:py-12 lg:py-12 w-full"
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat opacity-[0.055]"
        style={{
          backgroundImage:
            renvoContentData["components_projects_ProjectsCards"]
              .backgroundImages[0],
        }}
      />

      {/* SOFT BACKGROUND OVERLAY */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-white/75" />

      {/* DECORATIVE LEFT ORANGE SHAPE */}
      <div className="pointer-events-none absolute -left-36 -top-20 -z-10 h-[430px] w-[330px] rounded-full bg-[#FFF1E7] opacity-90 sm:-left-48 sm:h-[550px] sm:w-[420px]" />

      {/* DECORATIVE PLUS */}
      <div className="pointer-events-none absolute left-[21%] top-10 -z-10 text-[#F07824]/20">
        <Plus size={45} strokeWidth={1.2} />
      </div>

      {/* DECORATIVE ORANGE PATTERN */}
      <div
        className="pointer-events-none absolute right-[5%] top-[15%] -z-10 h-40 w-40 opacity-[0.10]"
        style={{
          backgroundImage:
            "radial-gradient(#F07824 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {currentProjects.map((project, index) => (
            <motion.article
              key={project.id}
              {...reveal(0.15 + index * 0.12)}
              className="group relative"
            >
              <Link
                href={project.link}
                aria-label={formatSiteContent(
                  renvoContentData["components_projects_ProjectsCards"]
                    .strings["text003"],
                  [project.title]
                )}
                className="relative block aspect-[0.91/1] overflow-hidden bg-[#0B1F33] shadow-[0_12px_35px_rgba(11,31,51,0.10)] outline-none focus-visible:ring-4 focus-visible:ring-[#F07824]"
              >
                {/* PROJECT IMAGE */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                {/* DARK IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-[#081725]/0 transition-all duration-500 group-hover:bg-[#081725]/65" />

                {/* CENTER ICON */}
                <div className="absolute left-1/2 top-1/2 z-20 flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 scale-50 items-center justify-center rounded-full bg-[#F07824] text-white opacity-0 shadow-[0_8px_25px_rgba(240,120,36,0.35)] transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 sm:h-[65px] sm:w-[65px]">
                  <ArrowUpRight
                    size={26}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:rotate-45"
                  />
                </div>

                {/* BOTTOM CONTENT OVERLAY */}
                <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full bg-gradient-to-r from-[#D85F12]/95 via-[#F07824]/95 to-[#F07824]/90 px-5 py-5 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:px-6 sm:py-5">
                  <h3 className="text-center text-xl font-extrabold tracking-tight text-white sm:text-[21px]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-center text-[12px] font-semibold tracking-wide text-white/85">
                    {
                      renvoContentData["components_projects_ProjectsCards"]
                        .strings["text001"]
                    }
                    {project.category}
                  </p>
                </div>

                {/* PROJECT NUMBER */}
                <div className="absolute left-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-white/40 bg-[#081725]/35 text-[11px] font-bold text-white opacity-100 backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-3 group-hover:opacity-0">
                  {
                    renvoContentData["components_projects_ProjectsCards"]
                      .strings["text002"]
                  }
                  {project.id}
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:mt-14">

            {/* PREVIOUS */}
            <button
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center border border-[#F07824]/30 text-[#0B1F33] transition-all hover:bg-[#F07824] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#0B1F33]"
            >
              <ChevronLeft size={20} />
            </button>

            {/* PAGE NUMBERS */}
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => changePage(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`flex h-10 min-w-10 items-center justify-center border px-3 text-sm font-semibold transition-all duration-300 ${
                    currentPage === page
                      ? "border-[#F07824] bg-[#F07824] text-white shadow-md shadow-[#F07824]/20"
                      : "border-[#F07824]/30 bg-white text-[#0B1F33] hover:border-[#F07824] hover:bg-[#FFF1E7]"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            {/* NEXT */}
            <button
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center border border-[#F07824]/30 text-[#0B1F33] transition-all hover:bg-[#F07824] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#0B1F33]"
            >
              <ChevronRight size={20} />
            </button>

          </div>
        )}

        {/* PAGE INFO */}
        {totalPages > 1 && (
          <p className="mt-4 text-center text-sm text-[#0B1F33]/60">
            Showing {startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, projects.length)} of{" "}
            {projects.length} projects
          </p>
        )}

      </div>
    </section>
  );
}
