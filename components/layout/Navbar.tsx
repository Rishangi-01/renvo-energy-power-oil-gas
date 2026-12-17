"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  LayoutGrid,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { renvoContentData, formatSiteContent} from "@/data";

type NavigationItem = {
  name: string;
  href: string;
  children: { name: string; href: string }[];
};

const navbarContent = renvoContentData["components_layout_Navbar"];
const navItems: NavigationItem[] = navbarContent.navItems;
const exploreLinks = navbarContent.exploreLinks;

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState("/");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
  const current = navItems.find((item) => {
    if (item.href.startsWith("#")) return false;

    if (item.href === "/") return pathname === "/";

    return pathname === item.href || pathname.startsWith(item.href + "/");
  });

  setActiveItem(current ? current.href : "");
}, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navItems
      .filter((item) => item.href.startsWith("#"))
      .map((item) => document.querySelector(item.href))
      .filter(Boolean) as Element[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveItem(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (href: string) => {
  if (href.startsWith("#")) {
    return pathname === "/" && activeItem === href;
  }

  if (href === "/") return pathname === "/";

  return pathname === href || pathname.startsWith(href + "/");
};

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 z-[100] w-full transition-all duration-500 ${
          scrolled
            ? "bg-gradient-to-br from-[#081725]/90 via-[#081725]/95 to-[#081725]"
            : "bg-gradient-to-br from-[#08172500] via-[#08172500] to-[#08172500]"
        }`}
      >
        <div className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
          <Link
            href={renvoContentData["components_layout_Navbar"].strings["text001"]}
            className="group flex shrink-0 items-center"
            aria-label={renvoContentData["components_layout_Navbar"].strings["text002"]}
          >
            <Image
              src={renvoContentData["components_layout_Navbar"].strings["text003"]}
              alt={renvoContentData["components_layout_Navbar"].strings["text004"]}
              width={205}
              height={65}
              priority
              className="h-[55px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>

          <nav className="hidden lg:flex items-center rounded-xl border border-white/[0.09] bg-white/[0.035] p-[7px] xl:gap-1">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="group relative"
                onMouseEnter={() =>
                  setOpenDropdown(item.children.length ? item.name : null)
                }
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  onClick={() => setActiveItem(item.href)}
                  className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-3 text-[13px] font-bold tracking-wide transition-all duration-300 xl:px-4 ${
                    isActive(item.href)
                      ? "bg-[#F07824] text-[#FFF]"
                      : "text-white/90 hover:bg-white/10 hover:text-[#F07824]"
                  }`}
                >
                  {item.name}

                  {item.children.length > 0 && (
                    <ChevronDown
                      size={14}
                      className="transition-transform duration-300 group-hover:rotate-180"
                    />
                  )}
                </Link>

                {/* DROPDOWN */}
                <AnimatePresence>
                  {item.children.length > 0 && openDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full z-50 w-[245px] pt-4"
                    >
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B1F33] p-2 shadow-2xl">
                        {item.children.map((child, index) => (
                          <Link
                            key={index}
                            href={child.href}
                            className="group/drop flex items-center justify-between rounded-lg px-4 py-3 text-[13px] font-medium text-white/80 transition-all duration-300 hover:bg-[#F07824] hover:text-white"
                          >
                            <span>{child.name}</span>
                            <ArrowUpRight
                              size={15}
                              className="opacity-0 -translate-x-1 transition-all duration-300 group-hover/drop:translate-x-0 group-hover/drop:opacity-100"
                            />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* RIGHT BUTTONS */}
          <div className="hidden lg:flex shrink-0 items-center gap-4">
            <Link
              href={renvoContentData["components_layout_Navbar"].strings["text005"]}
              className="group flex h-[53px] items-center gap-4 overflow-hidden rounded-[9px] bg-[#F07824] pl-5 pr-1.5 text-[14px] font-bold text-white transition-all duration-300 hover:bg-[#F07824]"
            >
              <span>{renvoContentData["components_layout_Navbar"].strings["text006"]}</span>

              <span className="flex h-[41px] w-[43px] items-center justify-center rounded-md bg-white text-[#0B1F33] transition-all duration-300 group-hover:bg-[#0B1F33] group-hover:text-white">
                <ArrowRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </Link>

            <button
              aria-label={renvoContentData["components_layout_Navbar"].strings["text007"]}
              onClick={() =>
                setOpenDropdown(openDropdown === "explore" ? null : "explore")
              }
              className="relative flex h-[51px] w-[51px] items-center justify-center rounded-lg border border-white/10 text-white transition-all duration-300 hover:border-[#F07824] hover:bg-[#F07824]"
            >
              <LayoutGrid size={23} />
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-all hover:border-[#F07824] hover:bg-[#F07824] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden border-t border-white/10 bg-[#0B1F33] lg:hidden"
            >
              <div className="mx-auto max-h-[75vh] max-w-[1600px] overflow-y-auto px-5 py-5 sm:px-8">
                {navItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-white/[0.08]"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => {
                          setActiveItem(item.href);
                          setMobileOpen(false);
                        }}
                        className={`flex-1 py-4 text-sm font-bold tracking-wide transition-colors ${
                          isActive(item.href)
                            ? "text-[#F07824]"
                            : "text-white hover:text-[#F07824]"
                        }`}
                      >
                        {item.name}
                      </Link>

                      {item.children.length > 0 && (
                        <button
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === item.name ? null : item.name,
                            )
                          }
                          aria-label={formatSiteContent(renvoContentData["components_layout_Navbar"].strings["text012"], [item.name])}
                          aria-expanded={openDropdown === item.name}
                          className="p-3 text-white/80 hover:text-[#F07824]"
                        >
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-300 ${
                              openDropdown === item.name ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {openDropdown === item.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-3 pl-4">
                            {item.children.map((child, index) => (
                              <Link
                                key={index}
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-2 py-2.5 text-[13px] text-white/65 transition-colors hover:text-[#F07824]"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#F07824]" />
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}

                <Link
                  href={renvoContentData["components_layout_Navbar"].strings["text008"]}
                  onClick={() => setMobileOpen(false)}
                  className="mt-6 flex h-[52px] items-center justify-between rounded-lg bg-[#F07824] px-5 font-bold text-white transition-all hover:bg-[#D85F12]"
                >
                  {renvoContentData["components_layout_Navbar"].strings["text009"]}<ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* EXPLORE QUICK LINKS */}
      <AnimatePresence>
        {openDropdown === "explore" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed right-6 top-[90px] z-[110] w-[260px] rounded-xl border border-white/10 bg-[#0B1F33] p-5 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-white">{renvoContentData["components_layout_Navbar"].strings["text010"]}</h3>
              <button
                onClick={() => setOpenDropdown(null)}
                className="text-white/60 hover:text-[#F07824]"
                aria-label={renvoContentData["components_layout_Navbar"].strings["text011"]}
              >
                <X size={19} />
              </button>
            </div>
            {exploreLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                onClick={() => setOpenDropdown(null)}
                className="flex items-center justify-between border-b border-white/10 py-3 text-sm text-white/75 transition-colors hover:text-[#F07824]"
              >
                {link.name}
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
