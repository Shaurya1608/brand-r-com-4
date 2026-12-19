"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, FileText, ChevronDown } from "lucide-react";
import { heroMeta } from "@/data/season4Data";

const DEFAULT_S4_NAV_LINKS = [
  { name: "Theme", href: "#theme", id: "theme" },
  { name: "Sessions", href: "#agenda", id: "agenda" },
  { name: "Speakers", href: "#speakers", id: "speakers" },
  { name: "Awards", href: "#awards", id: "awards" },
  { name: "Partners", href: "#partners", id: "partners" },
  { name: "Glimpses", href: "#glimpses", id: "glimpses" },
];

const PAST_EDITIONS = [
  { name: "All Seasons Hub", href: "/seasons" },
  { name: "Brand R.Comm Season 1", href: "/seasons/season-1" },
  { name: "Brand R.Comm Season 2", href: "/seasons/season-2" },
  { name: "Brand R.Comm Season 3", href: "/seasons/season-3" },
  { name: "Brand R.Comm Season 4 (2026)", href: "/seasons/season-4" },
];

export default function ArchiveNavbar({
  logo = heroMeta.navLogo,
  logoClassName = "h-9 sm:h-10 md:h-12 lg:h-14 -my-1.5 md:-my-3 w-auto object-contain transition-transform duration-300 group-hover:scale-105",
  navLinks = DEFAULT_S4_NAV_LINKS,
  reportUrl = heroMeta.reportUrl,
  reportLabel = heroMeta.reportLabel,
  mobileReportLabel = "Report",
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mobilePastOpen, setMobilePastOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const sectionIds = useMemo(
    () => navLinks.filter((l) => l.id).map((l) => l.id),
    [navLinks]
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveSection("");
    if (sectionIds.length === 0) return;
    const observers = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [pathname, sectionIds]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isEditionActive = (href) => {
    if (href === "/seasons/season-4") {
      return pathname === "/" || pathname === "/seasons/season-4";
    }
    if (href === "/seasons/season-3") {
      return pathname === "/seasons/season-3" || pathname === "/season-3";
    }
    return pathname === href;
  };

  const currentEditionBadge = (() => {
    if (pathname === "/seasons/season-1") return "Season 1";
    if (pathname === "/seasons/season-2") return "Season 2";
    if (pathname === "/seasons/season-3" || pathname === "/season-3") return "Season 3";
    if (pathname === "/" || pathname === "/seasons/season-4") return "Season 4";
    if (pathname === "/seasons") return "All";
    return null;
  })();

  const isPastMenuActive =
    pathname?.startsWith("/seasons") || pathname === "/season-3" || pathname === "/";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* GPU Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] w-full bg-brand-primary origin-left fixed top-0 left-0 z-[60] pointer-events-none"
      />

      {/* Main Frosted Bar */}
      <div
        className={`w-full backdrop-blur-xl border-b transition-all duration-300 py-2 md:py-2.5 px-4 sm:px-6 md:px-10 ${
          scrolled
            ? "bg-brand-surface/95 border-brand-primary/15 shadow-md"
            : "bg-brand-surface/90 border-brand-primary/10 shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="lg:flex-1 flex items-center flex-shrink-0 group cursor-pointer">
            <Link href="/" className="flex items-center">
              <img
                src={logo}
                alt="Brand R.Comm Logo"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className={logoClassName}
              />
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-3.5 xl:space-x-5 shrink-0">
            {navLinks.map((link) => {
              const isHash = link.href.startsWith("#");
              const isActive = isHash
                ? activeSection === link.id
                : pathname === link.href;

              if (isHash) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`relative text-sm whitespace-nowrap transition-colors py-2 group ${
                      isActive
                        ? "text-brand-primary font-bold"
                        : "font-medium text-brand-dark/80 hover:text-brand-primary"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-brand-primary transition-all duration-300 rounded-full ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </a>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm whitespace-nowrap transition-colors py-2 group ${
                    isActive
                      ? "text-brand-primary font-bold"
                      : "font-medium text-brand-dark/80 hover:text-brand-primary"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-brand-primary transition-all duration-300 rounded-full ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}

            {/* Past Editions Dropdown */}
            <div className="relative group">
              <div
                className={`text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer py-2 relative group-hover:text-brand-primary ${
                  isPastMenuActive
                    ? "text-brand-primary font-bold"
                    : "text-brand-dark/80 hover:text-brand-primary"
                }`}
              >
                <span>Past Editions</span>
                {currentEditionBadge && (
                  <span className="bg-brand-primary text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-full leading-none">
                    {currentEditionBadge}
                  </span>
                )}
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-brand-primary transition-all duration-300 rounded-full ${
                    isPastMenuActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </div>
              <div className="absolute top-full right-0 w-72 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-brand-primary/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col py-2.5 z-50 translate-y-2 group-hover:translate-y-0">
                {PAST_EDITIONS.map((edition) => {
                  const active = isEditionActive(edition.href);
                  return (
                    <Link
                      key={edition.href}
                      href={edition.href}
                      className={`px-4 py-2 text-xs font-medium transition-colors flex items-center justify-between gap-2 ${
                        active
                          ? "bg-brand-surface text-brand-primary font-bold"
                          : "text-brand-dark/80 hover:bg-brand-surface/70 hover:text-brand-primary"
                      }`}
                    >
                      <span>{edition.name}</span>
                      {active && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-brand-primary shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                          Current
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Desktop Report CTA (always rendered to keep nav centered even when reportUrl is null) */}
          <div className="hidden lg:flex lg:flex-1 items-center justify-end">
            {reportUrl && (
              <a
                href={reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white px-5 py-2 rounded-lg text-xs font-bold tracking-wide transition-all shadow-md shadow-brand-primary/25 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{reportLabel}</span>
              </a>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2.5">
            {reportUrl && (
              <a
                href={reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-brand-primary hover:bg-brand-primary-hover text-white px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide shadow-sm"
              >
                <FileText className="w-3 h-3" />
                <span>{mobileReportLabel}</span>
              </a>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              className="text-brand-dark hover:text-brand-primary focus:outline-none p-1 cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden absolute top-full left-0 w-full bg-brand-surface/95 backdrop-blur-md border-b border-brand-dark/10 py-5 px-5 flex flex-col space-y-3 shadow-xl max-h-[82vh] overflow-y-auto"
          >
            {navLinks.map((link) => {
              const isHash = link.href.startsWith("#");
              const isActive = isHash
                ? activeSection === link.id
                : pathname === link.href;

              if (isHash) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`flex items-center justify-between text-base font-serif border-b border-brand-dark/5 pb-2 transition-colors ${
                      isActive
                        ? "text-brand-primary font-bold"
                        : "text-brand-dark/90 hover:text-brand-primary"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-brand-primary" />
                    )}
                  </a>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between text-base font-serif border-b border-brand-dark/5 pb-2 transition-colors ${
                    isActive
                      ? "text-brand-primary font-bold"
                      : "text-brand-dark/90 hover:text-brand-primary"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-brand-primary" />
                  )}
                </Link>
              );
            })}

            {/* Mobile Past Editions Collapsible */}
            <div className="border-b border-brand-dark/5 pb-2">
              <button
                type="button"
                onClick={() => setMobilePastOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-base font-serif text-brand-dark/90 hover:text-brand-primary cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span>Past Editions</span>
                  {currentEditionBadge && (
                    <span className="bg-brand-primary text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-full leading-none">
                      {currentEditionBadge}
                    </span>
                  )}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobilePastOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobilePastOpen && (
                <div className="mt-2 pl-3 flex flex-col space-y-1.5 border-l-2 border-brand-primary/25">
                  {PAST_EDITIONS.map((edition) => {
                    const active = isEditionActive(edition.href);
                    return (
                      <Link
                        key={edition.href}
                        href={edition.href}
                        onClick={() => setIsOpen(false)}
                        className={`py-1 text-sm flex items-center justify-between transition-colors ${
                          active
                            ? "text-brand-primary font-bold"
                            : "text-brand-dark/75 hover:text-brand-primary"
                        }`}
                      >
                        <span>{edition.name}</span>
                        {active && (
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-primary">
                            Current
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {reportUrl && (
              <a
                href={reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white px-5 py-3 rounded-xl text-sm font-bold tracking-wide transition-colors shadow-md"
              >
                <FileText className="w-4 h-4" />
                <span>{reportLabel}</span>
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
