"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SITE_DATA } from "@/content/siteData";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isStuck, setIsStuck] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = pathname === "/" ? 600 : 20;
      setIsStuck(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* 1. Desktop Navbar */}
      <nav
        aria-label="Navegação principal"
        className={cn(
          "w-full sticky top-0 z-50 transition-all duration-500 hidden md:block",
          isStuck
            ? "bg-white/85 backdrop-blur-md border-b border-gray-100 py-3 shadow-sm"
            : "bg-transparent border-b border-transparent py-6"
        )}
      >
        <div className="max-w-6xl mx-auto px-4 flex justify-center items-center gap-8">
          {SITE_DATA.navigation.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-sm uppercase tracking-widest transition-colors hover:text-primary",
                  isActive ? "text-secondary font-bold" : "text-gray-500"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* 2. Mobile Floating Menu Button & Fullscreen Drawer */}
      <div className="md:hidden">
        {!isStuck && <div className="w-full h-16 pointer-events-none" />}

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="fixed top-6 right-6 z-[60] w-14 h-14 bg-secondary text-white rounded-full shadow-2xl flex items-center justify-center transition-transform active:scale-90 border border-white/10"
          aria-label={isMobileMenuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {isMobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="fixed inset-0 z-[55] bg-secondary flex flex-col items-center justify-center p-8 text-center animate-fade-slide-up"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -z-10" />

            <nav aria-label="Navegação mobile" className="flex flex-col gap-8">
              {SITE_DATA.navigation.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "text-2xl uppercase tracking-[0.2em] transition-colors",
                      isActive ? "text-primary font-bold" : "text-white/80 hover:text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-16 pt-8 border-t border-white/10 w-full space-y-1">
              <p className="text-[10px] text-white/60 uppercase tracking-widest font-bold">
                {SITE_DATA.office.fullName}
              </p>
              <p className="text-[10px] text-primary uppercase tracking-widest font-bold">
                {SITE_DATA.office.oab}
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
