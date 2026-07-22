"use client";

/* ============================================================
   Navbar — Glassmorphism sticky navigation
   Features: scroll-aware transparency, mobile drawer,
   smooth scroll, active section indicator.
   ============================================================ */

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import { navItems } from "@/data/content";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  /* Track scroll position for background opacity */
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Simple scroll-spy: observe which section is in view */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    /* Observe each section by its id */
    navItems.forEach(({ href }) => {
      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  /* Smooth-scroll to section and close mobile menu */
  const scrollTo = (href: string) => {
    setIsMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={[
          "fixed top-0 left-0 right-0 z-50",
          "transition-all duration-500",
          isScrolled ? "glass-nav shadow-lg shadow-navy-950/50" : "bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 lg:h-18 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center">
                <span className="text-navy-950 font-bold text-sm">A</span>
              </div>
              <span className="text-lg font-bold text-slate-100 tracking-tight">
                Accredian
                <span className="text-accent-cyan ml-1 font-normal text-sm opacity-70">
                  Enterprise
                </span>
              </span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <button
                    key={item.href}
                    onClick={() => scrollTo(item.href)}
                    className={[
                      "relative px-3 py-2 text-sm font-medium rounded-lg",
                      "transition-colors duration-200 cursor-pointer",
                      isActive
                        ? "text-accent-cyan"
                        : "text-slate-400 hover:text-slate-100",
                    ].join(" ")}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-accent-cyan rounded-full"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Button
                size="sm"
                onClick={() => scrollTo("#contact")}
              >
                Get Started
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-accent-cyan transition-colors cursor-pointer"
              aria-label="Toggle navigation"
            >
              {isMobileOpen ? (
                <HiOutlineXMark className="w-6 h-6" />
              ) : (
                <HiOutlineBars3 className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Drawer ─────────────────────────────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 z-40 bg-navy-950/80 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 glass-card-strong lg:hidden"
            >
              <div className="flex flex-col h-full p-6 pt-20">
                <nav className="flex flex-col gap-1">
                  {navItems.map((item, i) => {
                    const isActive =
                      activeSection === item.href.replace("#", "");
                    return (
                      <motion.button
                        key={item.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i }}
                        onClick={() => scrollTo(item.href)}
                        className={[
                          "text-left px-4 py-3 rounded-lg text-sm font-medium",
                          "transition-colors duration-200 cursor-pointer",
                          isActive
                            ? "text-accent-cyan bg-accent-cyan/10"
                            : "text-slate-300 hover:text-slate-100 hover:bg-white/5",
                        ].join(" ")}
                      >
                        {item.label}
                      </motion.button>
                    );
                  })}
                </nav>

                <div className="mt-auto">
                  <Button
                    size="md"
                    className="w-full"
                    onClick={() => scrollTo("#contact")}
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
