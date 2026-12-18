"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar({ logo = "/logo/brand-r-comm-logo.png", logoClassName = "h-10 md:h-12 lg:h-14 -my-2 md:-my-3" }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const calculateTimeLeft = () => {
    const targetDate = new Date('2026-12-04T00:00:00');
    const now = new Date();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Awards", href: "/#awards" },
    { name: "Sponsors", href: "/#sponsors" },
    { name: "Delegates", href: "/#delegates" },
    { name: "Coffee Table Book", href: "/#coffee-table-book" },
    { 
      name: "Past Editions", 
      href: "/seasons",
      dropdown: [
        { name: "All Seasons Hub", href: "/seasons" },
        { name: "Brand R.Comm Season 1", href: "/seasons/season-1" },
        { name: "Brand R.Comm Season 2", href: "/seasons/season-2" },
        { name: "Brand R.Comm Season 3", href: "/seasons/season-3" },
        { name: "Brand R.Comm Season 4", href: "/seasons/season-4" },
      ]
    },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Top Strip */}
      <div className="bg-gradient-to-r from-brand-primary-hover via-brand-primary to-brand-primary-hover w-full py-1.5 md:py-1 px-2 md:px-8 flex flex-col xl:flex-row justify-between items-center text-[8.5px] sm:text-[10px] md:text-[11px] font-bold tracking-wide sm:tracking-widest md:tracking-[0.2em] text-white shadow-md z-50">
        <div className="hidden xl:block flex-1"></div>
        <div className="text-center xl:flex-shrink-0 mb-1.5 xl:mb-0 uppercase flex flex-wrap justify-center items-center gap-x-1 sm:gap-x-3 md:gap-x-4 lg:gap-x-5 gap-y-0.5 w-full xl:w-auto">
          <span className="whitespace-nowrap">EARLY BIRD LIVE</span>
          <span className="font-normal text-white/50 inline-block px-0.5 sm:px-0">•</span>
          <span className="whitespace-nowrap">AWARDS OPEN</span>
          <span className="font-normal text-white/50 inline-block px-0.5 sm:px-0 hidden min-[380px]:inline-block">•</span>
          <span className="whitespace-nowrap">SPONSORSHIP OPEN</span>
        </div>
        <div className="flex-1 flex justify-center xl:justify-end font-mono whitespace-nowrap text-[10px] sm:text-[11px] md:text-sm w-full xl:w-auto mt-0.5 xl:mt-0">
          <div className="flex items-center space-x-1 font-mono text-[10px] md:text-xs">
            <div className="bg-black/20 backdrop-blur-sm rounded px-1.5 py-0.5 min-w-[3ch] text-center">{mounted ? timeLeft.days.toString().padStart(3, '0') : '000'}</div>
            <span className="text-white/70">:</span>
            <div className="bg-black/20 backdrop-blur-sm rounded px-1.5 py-0.5 min-w-[2ch] text-center">{mounted ? timeLeft.hours.toString().padStart(2, '0') : '00'}</div>
            <span className="text-white/70 animate-pulse">:</span>
            <div className="bg-black/20 backdrop-blur-sm rounded px-1.5 py-0.5 min-w-[2ch] text-center">{mounted ? timeLeft.minutes.toString().padStart(2, '0') : '00'}</div>
            <span className="text-white/70 animate-pulse">:</span>
            <div className="bg-black/20 backdrop-blur-sm rounded px-1.5 py-0.5 min-w-[2ch] text-center text-brand-surface">{mounted ? timeLeft.seconds.toString().padStart(2, '0') : '00'}</div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="w-full bg-brand-surface/90 backdrop-blur-xl border-b border-brand-primary/10 py-1.5 md:py-2 px-6 md:px-12 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex-shrink-0 group cursor-pointer">
            <Link href="/" className="flex items-center">
              <img src={logo} alt="Brand R.Comm Logo" loading="eager" fetchPriority="high" decoding="async" className={`${logoClassName} w-auto object-contain transition-transform duration-300 group-hover:scale-105`} />
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-8">
            {navLinks.map((link) => {
              const isParentActive = link.dropdown
                ? link.dropdown.some((drop) => drop.href === pathname) || pathname?.startsWith('/seasons')
                : pathname === link.href;

              return (
                <div key={link.name} className="relative group">
                  {link.dropdown ? (
                    <>
                      <div className={`text-sm font-medium transition-colors flex items-center gap-1 cursor-pointer py-2 relative group-hover:text-brand-primary ${
                        isParentActive ? "text-brand-primary font-bold" : "text-brand-dark/80 hover:text-brand-primary"
                      }`}>
                        {link.name}
                        <svg className="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                        <span className={`absolute -bottom-1 left-0 h-0.5 bg-brand-primary transition-all duration-300 rounded-full ${
                          isParentActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}></span>
                      </div>
                      <div className="absolute top-full left-0 w-64 bg-brand-light/95 backdrop-blur-xl rounded-xl shadow-xl border border-brand-primary/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-3 z-50 transform translate-y-2 group-hover:translate-y-0">
                        {link.dropdown.map((dropLink) => {
                          const isDropActive = pathname === dropLink.href;
                          return (
                            <Link
                              key={dropLink.name}
                              href={dropLink.href}
                              target={dropLink.external ? "_blank" : "_self"}
                              rel={dropLink.external ? "noopener noreferrer" : ""}
                              className={`px-5 py-2.5 text-sm flex items-center justify-between transition-all duration-200 ${
                                isDropActive
                                  ? "text-brand-primary font-bold bg-brand-primary/10 pl-6 border-l-3 border-brand-primary"
                                  : "font-medium text-brand-dark/70 hover:text-brand-primary hover:bg-brand-primary/5 hover:pl-7"
                              }`}
                            >
                              <span>{dropLink.name}</span>
                              {isDropActive && (
                                <span className="w-2 h-2 rounded-full bg-brand-primary ml-2 flex-shrink-0" />
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <Link 
                      href={link.href}
                      className={`relative text-sm font-medium transition-colors py-2 group-hover:text-brand-primary ${
                        isParentActive ? "text-brand-primary font-bold" : "text-brand-dark/80 hover:text-brand-primary"
                      }`}
                    >
                      {link.name}
                      <span className={`absolute -bottom-1 left-0 h-0.5 bg-brand-primary transition-all duration-300 rounded-full ${
                        isParentActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}></span>
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link 
              href="/media-kit"
              className="bg-brand-primary hover:bg-brand-primary-hover text-white px-5 py-2 rounded-lg text-sm font-bold tracking-wide transition-colors shadow-md shadow-brand-primary/30 transform hover:-translate-y-0.5 duration-200 text-center"
            >
              Social Media Kit
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-dark hover:text-brand-primary focus:outline-none"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-brand-surface/95 backdrop-blur-md border-b border-brand-dark/10 py-6 px-6 flex flex-col space-y-4">
          {navLinks.map((link) => {
            const isParentActive = link.dropdown
              ? link.dropdown.some((drop) => drop.href === pathname) || pathname?.startsWith('/seasons')
              : pathname === link.href;

            return (
              <div key={link.name} className="border-b border-brand-dark/5 pb-2">
                {link.dropdown ? (
                  <div className="flex flex-col">
                    <button 
                      onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                      className={`w-full flex items-center justify-between text-lg font-serif transition-colors ${
                        isParentActive ? "text-brand-primary font-bold" : "text-brand-dark/90 hover:text-brand-primary"
                      }`}
                    >
                      <span>{link.name}</span>
                      <svg className={`w-4 h-4 transition-transform ${mobileDropdownOpen || isParentActive ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {(mobileDropdownOpen || isParentActive) && (
                      <div className="flex flex-col space-y-2 mt-3 ml-4 border-l-2 border-brand-primary/20 pl-4">
                        {link.dropdown.map((dropLink) => {
                          const isDropActive = pathname === dropLink.href;
                          return (
                            <Link
                              key={dropLink.name}
                              href={dropLink.href}
                              target={dropLink.external ? "_blank" : "_self"}
                              rel={dropLink.external ? "noopener noreferrer" : ""}
                              onClick={() => !dropLink.external && setIsOpen(false)}
                              className={`text-sm flex items-center justify-between transition-colors ${
                                isDropActive
                                  ? "text-brand-primary font-bold"
                                  : "font-medium text-brand-dark/70 hover:text-brand-primary"
                              }`}
                            >
                              <span>{dropLink.name}</span>
                              {isDropActive && (
                                <span className="w-2 h-2 rounded-full bg-brand-primary ml-2 flex-shrink-0" />
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block text-lg font-serif transition-colors ${
                      isParentActive ? "text-brand-primary font-bold" : "text-brand-dark/90 hover:text-brand-primary"
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            );
          })}
          <div className="flex flex-col pt-6 mt-2 border-t border-brand-dark/10">
             <Link 
               href="/media-kit"
               onClick={() => setIsOpen(false)}
               className="bg-brand-primary hover:bg-brand-primary-hover text-white w-full py-3.5 rounded-lg text-sm font-bold tracking-wide transition-colors shadow-md shadow-brand-primary/30 text-center"
             >
               Social Media Kit
             </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
