"use client";

import { useCart } from "@/context/CartContext";
import { Search, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export default function Header() {
  const { cart } = useCart();
  const cartCount = cart?.reduce((total, item) => total + item.quantity, 0) || 0;
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  const toggleMobileMenu = useCallback(() => setIsMobileOpen((p) => !p), []);
  const isActivePath = (path: string) => pathname === path;

  const navItems = [
    { href: "/colecciones", label: "Colecciones" },
    { href: "/anillos",     label: "Anillos"      },
    { href: "/collares",    label: "Collares"      },
    { href: "/pulseras",    label: "Pulseras"      },
    { href: "/nosotros",    label: "Nosotros"      },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-white/[0.07] transition-all duration-300 ${
        isScrolled
          ? " bg-[#ffff]/50 boderd-[#0c2016] text-black"
          : "bg-[#0c2016]/92 backdrop-blur-lg text-white"
      }`}
    >
      <div className="mx-auto max-w-[1080px] px-6 h-[52px] flex items-center justify-between gap-4">

        {/* LOGO */}
        <Link href="/" aria-label="Indeleble Joyería" className="flex flex-row items-center gap-3 flex-shrink-0 no-underline">
          <img
            src="/images/ala-plata.svg"
            alt="Indeleble"
            className="w-9 h-9 object-contain"
          />
          <div className="flex flex-col leading-none">
            <span className="font-['Cormorant_Garamond'] font-light text-[1.15rem] tracking-[0.22em]  whitespace-nowrap">
              INDELEBLE
            </span>
            <span className="font-['Cormorant_Garamond'] font-light text-[0.42rem] tracking-[0.52em]  mt-[2px] uppercase">
              Joyería
            </span>
          </div>
        </Link>

        {/* NAV — desktop center */}
        <nav className="hidden md:flex flex-1 items-center justify-center" aria-label="Navegación principal">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActivePath(href) ? "page" : undefined}
              className={`h-[52px] flex items-center px-[14px] text-[0.72rem] tracking-[0.01em] whitespace-nowrap transition-colors duration-200 no-underline ${
                isActivePath(href)
                  ? "text-white"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-1 flex-shrink-0">

          {/* Search */}
          <button
            onClick={() => setIsSearchOpen((p) => !p)}
            aria-label="Buscar"
            className="w-9 h-9 flex items-center justify-center rounded-full text-white/75 hover:text-white hover:bg-white/[0.08] transition-all duration-200"
          >
            {isSearchOpen
              ? <X size={17} strokeWidth={1.6} />
              : <Search size={17} strokeWidth={1.6} />}
          </button>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label={`Carrito (${cartCount})`}
            className="relative w-9 h-9 flex items-center justify-center rounded-full text-white/75 hover:text-white hover:bg-white/[0.08] transition-all duration-200"
          >
            <ShoppingBag size={17} strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-[#c9963e] text-white text-[9px] font-semibold min-w-[14px] h-[14px] rounded-full flex items-center justify-center px-[3px] leading-none">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={toggleMobileMenu}
            aria-label="Menú"
            aria-expanded={isMobileOpen}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full text-white/75 hover:text-white hover:bg-white/[0.08] transition-all duration-200"
          >
            {isMobileOpen
              ? <X size={18} strokeWidth={1.6} />
              : (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <line x1="2" y1="5"  x2="16" y2="5"  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="2" y1="9"  x2="16" y2="9"  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="2" y1="13" x2="16" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              )}
          </button>
        </div>
      </div>

      {/* Search dropdown */}
      {isSearchOpen && (
        <div className="absolute left-0 right-0 bg-[#08160e]/97 backdrop-blur-xl border-b border-white/[0.07] px-6 py-3 flex items-center gap-3 animate-in slide-in-from-top duration-200">
          <Search size={16} className="text-white/40 flex-shrink-0" />
          <input
            type="search"
            placeholder="Buscar en Indeleble..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            aria-label="Buscar productos"
            className="flex-1 bg-white/[0.07] rounded-lg px-4 py-2 text-sm text-white placeholder:text-white/35 outline-none border-none"
          />
        </div>
      )}

      {/* Mobile menu */}
      {isMobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden fixed inset-0 top-[52px] bg-[#08160e]/98 backdrop-blur-2xl z-50 flex flex-col px-7 pt-8 animate-in fade-in duration-200"
        >
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsMobileOpen(false)}
              aria-current={isActivePath(href) ? "page" : undefined}
              className={`font-['Cormorant_Garamond'] font-light text-[1.8rem] tracking-[0.08em] py-4 border-b border-white/[0.06] transition-colors duration-200 no-underline ${
                isActivePath(href) ? "text-white" : "text-white/85 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}