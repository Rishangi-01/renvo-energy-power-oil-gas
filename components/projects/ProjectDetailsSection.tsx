
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Building2,
  Clock3,
  CheckCircle2,
  Factory,
  Zap,
  ShieldCheck,
  Settings,
  HardHat,
  Target,
  Lightbulb,
  Award,
  ChevronRight,
} from "lucide-react";
import { renvoContentData } from "@/data";

const project = renvoContentData["components_projects_ProjectDetailsSection"]["project"];

const challenges = renvoContentData["components_projects_ProjectDetailsSection"]["challenges"];

const solutions = renvoContentData["components_projects_ProjectDetailsSection"]["solutions"];

const projectIcons = {
  Building2,
  MapPin,
  CalendarDays,
  Clock3,
  Factory,
  Zap,
  Settings,
  ShieldCheck,
  HardHat,
};

function getProjectIcon(name: string) {
  if (!Object.prototype.hasOwnProperty.call(projectIcons, name)) {
    throw new Error(`Unknown project icon: ${name}`);
  }
  return projectIcons[name as keyof typeof projectIcons];
}

export default function ProjectDetailsSection() {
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
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="project-details"
      className="relative overflow-hidden bg-[#F4F6F8] py-20 sm:py-24 lg:py-28"
    >
      
      <div
        className="pointer-events-none absolute -right-40 top-40 h-[400px] w-[400px] rounded-full bg-[#F07824]/[0.05] blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">

        
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-14 max-w-[760px] text-center sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-md bg-[#F07824] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-md shadow-[#F07824]/20">
            <Factory size={14} />
            {renvoContentData["components_projects_ProjectDetailsSection"].strings["text001"]}</span>

          <h2 className="mt-6 text-[32px] font-extrabold leading-tight tracking-[-0.035em] text-[#0B1F33] sm:text-[40px] md:text-[46px]">
            {renvoContentData["components_projects_ProjectDetailsSection"].strings["text002"]}{renvoContentData["components_projects_ProjectDetailsSection"].strings["text003"]}
            <span className="text-[#F07824]">{renvoContentData["components_projects_ProjectDetailsSection"].strings["text004"]}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[620px] text-[13px] leading-7 text-[#64748B] sm:text-[15px]">
            {renvoContentData["components_projects_ProjectDetailsSection"].strings["text005"]}</p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-1.5">
            <span className="h-[3px] w-9 rounded-full bg-[#F07824]" />
            <span className="h-[3px] w-3 rounded-full bg-[#F07824]/40" />
          </div>
        </motion.div>

        
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="group relative h-[300px] overflow-hidden rounded-2xl bg-[#0B1F33] sm:h-[420px] lg:h-[500px]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
            style={{
              backgroundImage: `url('${project.image}')`,
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#081725]/95 via-[#081725]/25 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-end sm:p-10 lg:p-12">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-md bg-[#F07824] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-white">
                {project.category}
              </span>

              <h3 className="mt-5 text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[46px]">
                {project.title}
              </h3>

              <p className="mt-4 max-w-2xl text-xs leading-7 text-white/75 sm:text-sm">
                {project.subtitle}
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#F07824] group-hover:border-[#F07824]">
              <ArrowUpRight size={23} />
            </div>
          </div>
        </motion.div>

        
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_350px] lg:gap-12 xl:grid-cols-[1fr_390px]">

          
          <div className="space-y-12">

            
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-8 w-1 rounded-full bg-[#F07824]" />
                <h3 className="text-2xl font-extrabold text-[#0B1F33] sm:text-[28px]">
                  {renvoContentData["components_projects_ProjectDetailsSection"].strings["text006"]}</h3>
              </div>

              <p className="text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
                {renvoContentData["components_projects_ProjectDetailsSection"].strings["text007"]}</p>

              <p className="mt-4 text-[13px] leading-[2] text-[#64748B] sm:text-[14px]">
                {renvoContentData["components_projects_ProjectDetailsSection"].strings["text008"]}</p>
            </motion.div>

            
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="mb-7 flex items-center gap-3">
                <span className="h-8 w-1 rounded-full bg-[#F07824]" />
                <div>
                  <h3 className="text-2xl font-extrabold text-[#0B1F33] sm:text-[28px]">
                    {renvoContentData["components_projects_ProjectDetailsSection"].strings["text009"]}</h3>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {renvoContentData["components_projects_ProjectDetailsSection"].strings["text010"]}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.scope.map((item, index) => {
                  const Icon = getProjectIcon(item.icon);

                  return (
                    <motion.div
                      key={index}
                      initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="group rounded-xl border border-[#DCE3E9] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F07824]/50 hover:shadow-xl hover:shadow-[#0B1F33]/[0.06]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F07824]/10 text-[#F07824] transition-all duration-300 group-hover:bg-[#F07824] group-hover:text-white">
                        <Icon size={23} />
                      </div>

                      <h4 className="mt-5 text-[16px] font-bold text-[#0B1F33]">
                        {item.title}
                      </h4>

                      <p className="mt-3 text-xs leading-7 text-[#64748B]">
                        {item.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="mb-7 flex items-center gap-3">
                <span className="h-8 w-1 rounded-full bg-[#F07824]" />
                <h3 className="text-2xl font-extrabold text-[#0B1F33] sm:text-[28px]">
                  {renvoContentData["components_projects_ProjectDetailsSection"].strings["text011"]}</h3>
              </div>

              <div className="space-y-4">
                {challenges.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[#DCE3E9] bg-white p-5 sm:p-6"
                  >
                    <div className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1F33] text-xs font-bold text-[#F07824]">
                        {renvoContentData["components_projects_ProjectDetailsSection"].strings["text012"]}{index + 1}
                      </span>

                      <div>
                        <h4 className="font-bold text-[#0B1F33]">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-xs leading-7 text-[#64748B] sm:text-[13px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-[#0B1F33] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Lightbulb className="text-[#F07824]" size={25} />
                  <h4 className="text-lg font-bold text-white">
                    {renvoContentData["components_projects_ProjectDetailsSection"].strings["text013"]}</h4>
                </div>

                <div className="mt-6 space-y-5">
                  {solutions.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <CheckCircle2
                        size={19}
                        className="mt-1 shrink-0 text-[#F07824]"
                      />
                      <div>
                        <h5 className="text-sm font-bold text-white">
                          {item.title}
                        </h5>
                        <p className="mt-1 text-xs leading-6 text-white/60">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>

          
          <motion.aside
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-6 lg:sticky lg:top-28"
          >
            
            <div className="overflow-hidden rounded-xl bg-white shadow-[0_10px_40px_rgba(11,31,51,0.07)]">
              <div className="relative overflow-hidden bg-[#0B1F33] px-6 py-7">
                <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full border-[25px] border-white/[0.04]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F07824]">
                  {renvoContentData["components_projects_ProjectDetailsSection"].strings["text014"]}</span>

                <h3 className="mt-3 text-xl font-extrabold text-white">
                  {renvoContentData["components_projects_ProjectDetailsSection"].strings["text015"]}</h3>

                <p className="mt-2 text-xs leading-6 text-white/55">
                  {renvoContentData["components_projects_ProjectDetailsSection"].strings["text016"]}</p>
              </div>

              <div className="p-6">
                <div className="space-y-6">
                  {project.details.map((detail, index) => {
                    const Icon = getProjectIcon(detail.icon);

                    return (
                      <div
                        key={index}
                        className="flex items-start gap-4"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F07824]/10 text-[#F07824]">
                          <Icon size={19} />
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                            {detail.label}
                          </p>

                          <p className="mt-1 text-sm font-bold text-[#0B1F33]">
                            {detail.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-7 border-t border-[#DCE3E9] pt-6">
                  <Link
                    href={renvoContentData["components_projects_ProjectDetailsSection"].strings["text017"]}
                    className="group flex w-full items-center justify-center gap-3 rounded-lg bg-[#F07824] px-5 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#D85F12] hover:shadow-lg hover:shadow-[#F07824]/20"
                  >
                    {renvoContentData["components_projects_ProjectDetailsSection"].strings["text018"]}<ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>

            
            <div className="relative overflow-hidden rounded-xl bg-[#123B56] p-7">
              <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full border-[25px] border-white/[0.04]" />

              <div className="relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F07824] text-white">
                  <Award size={24} />
                </div>

                <h4 className="mt-6 text-xl font-extrabold text-white">
                  {renvoContentData["components_projects_ProjectDetailsSection"].strings["text019"]}</h4>

                <p className="mt-3 text-xs leading-7 text-white/65">
                  {renvoContentData["components_projects_ProjectDetailsSection"].strings["text020"]}</p>

                <Link
                  href={renvoContentData["components_projects_ProjectDetailsSection"].strings["text021"]}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#F07824] transition-all hover:gap-4"
                >
                  {renvoContentData["components_projects_ProjectDetailsSection"].strings["text022"]}<ChevronRight size={18} />
                </Link>
              </div>
            </div>
          </motion.aside>

        </div>

        
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-20"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F07824]">
                {renvoContentData["components_projects_ProjectDetailsSection"].strings["text023"]}</span>

              <h3 className="mt-3 text-2xl font-extrabold text-[#0B1F33] sm:text-[30px]">
                {renvoContentData["components_projects_ProjectDetailsSection"].strings["text024"]}</h3>

              <p className="mt-2 text-xs text-[#64748B] sm:text-sm">
                {renvoContentData["components_projects_ProjectDetailsSection"].strings["text025"]}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((image, index) => (
              <motion.div
                key={index}
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.6 }}
                className="group relative h-[250px] overflow-hidden rounded-xl bg-[#0B1F33] sm:h-[280px] lg:h-[300px]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${image}')`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#081725]/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute bottom-5 left-5 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F07824] text-sm font-bold text-white">
                    {renvoContentData["components_projects_ProjectDetailsSection"].strings["text026"]}{index + 1}
                  </span>

                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    {renvoContentData["components_projects_ProjectDetailsSection"].strings["text027"]}</span>
                </div>

                <div className="absolute right-5 top-5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-[#F07824] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 overflow-hidden rounded-2xl bg-[#0B1F33] p-7 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F07824]">
                {renvoContentData["components_projects_ProjectDetailsSection"].strings["text028"]}</span>

              <h3 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                {renvoContentData["components_projects_ProjectDetailsSection"].strings["text029"]}</h3>

              <p className="mt-3 text-xs leading-7 text-white/60 sm:text-sm">
                {renvoContentData["components_projects_ProjectDetailsSection"].strings["text030"]}</p>
            </div>

            <Link
              href={renvoContentData["components_projects_ProjectDetailsSection"].strings["text031"]}
              className="group inline-flex shrink-0 items-center gap-4 rounded-lg bg-[#F07824] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#D85F12] hover:shadow-xl hover:shadow-[#F07824]/20"
            >
              {renvoContentData["components_projects_ProjectDetailsSection"].strings["text032"]}<ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
