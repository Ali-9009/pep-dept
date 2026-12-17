"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  Search,
  UserRound,
  FlaskConical,
  ChevronRight,
} from "lucide-react";

import { ShoppingCart } from "lucide-react";

import { useCart } from "@/context/CartContext";
import HeaderSearch from "./HeaderSearch";
import TopBar from "./TopBar";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "COA", href: "/coa" },
  { name: "Partner Program", href: "/partner-program" },
  { name: "Track Order", href: "/track-order" },
];

function MobileSidebar({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[100] lg:hidden ${open ? "visible" : "invisible delay-300"}`}
      aria-hidden={!open}
    >
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-dark/35 backdrop-blur-[3px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-modal="true"
        role="dialog"
        inert={!open}
        className={`absolute inset-y-0 right-0 flex w-[min(360px,90vw)] flex-col border-l border-border bg-white shadow-xl transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <Link href="/" onClick={onClose} aria-label="Pursuit Biolabs home">
            <Image
              src="/assets-p/pursuite.png"
              alt="Pursuit Biolabs"
              width={200}
              height={64}
              className="h-auto w-[130px] max-w-full object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-10 items-center justify-center rounded-full border border-border text-text transition-colors duration-300 hover:border-primary hover:bg-accent hover:text-primary"
          >
            <X size={21} strokeWidth={1.7} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Sidebar navigation"
          className="flex-1 overflow-y-auto px-4 py-6"
        >
          <p className="mb-4 px-3 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
            Explore Pursuit Biolabs
          </p>

          <div className="space-y-1.5">
            {navLinks.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center justify-between rounded-xl border px-4 py-3.5 font-sans text-[14px] font-medium transition-colors duration-300 ${active ? "border-primary/10 bg-accent text-primary" : "border-transparent text-text hover:bg-accent-light hover:text-primary"}`}
                >
                  {link.name}

                  <ChevronRight
                    size={17}
                    strokeWidth={1.7}
                    className={`transition-transform duration-300 group-hover:translate-x-1 ${active ? "text-primary" : "text-muted"}`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Account */}
          <div className="mt-7 border-t border-border pt-6">
            <p className="mb-4 px-3 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Your Account
            </p>

            <Link
              href="/account"
              onClick={onClose}
              className="group flex items-center gap-3 rounded-xl border border-transparent px-4 py-3.5 font-sans text-[14px] font-medium text-text transition-colors duration-300 hover:bg-accent-light hover:text-primary"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
                <UserRound size={19} strokeWidth={1.7} />
              </span>
              My Account
              <ChevronRight
                size={17}
                strokeWidth={1.7}
                className="ml-auto text-muted transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </nav>

        {/* Research Disclaimer */}
        <div className="border-t border-border bg-accent-light px-5 py-5">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FlaskConical size={19} strokeWidth={1.7} />
            </div>

            <div>
              <p className="font-sans text-[12px] font-semibold text-primary">
                Research Use Only
              </p>

              <p className="mt-1.5 font-sans text-[11px] leading-relaxed text-muted">
                For laboratory and in-vitro research use only. Not for human or
                animal consumption.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const { openCart, itemCount, hydrated } = useCart();
  const cartCount = hydrated ? itemCount : 0;

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frameId: number | null = null;

    const updateHeader = () => {
      const currentY = Math.max(0, window.scrollY);
      const difference = currentY - lastY;

      setScrolled(currentY > 80);

      if (currentY <= 80) {
        setHidden(false);
        lastY = currentY;
      } else if (Math.abs(difference) >= 10) {
        setHidden(difference > 0);
        lastY = currentY;
      }

      frameId = null;
    };

    const onScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateHeader);
    };

    updateHeader();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setHidden(false);

    const frameId = window.requestAnimationFrame(() => {
      setScrolled(window.scrollY > 80);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  const isHidden = hidden && !searchOpen && !menuOpen;

  return (
    <>
      <header
        className={`site-header-wrapper fixed inset-x-0 top-0 z-50 w-full ${isHidden ? "header-hidden" : "header-visible"} ${scrolled ? "header-scrolled" : "header-at-top"}`}
      >
        <div className="site-top-bar">
          <TopBar />
        </div>

        <div className="px-3 pt-2 sm:px-6">
          {/* Existing Navigation */}
          <div
            className={`site-header-container relative isolate mx-auto w-full rounded-full border border-white/80 shadow-[0_6px_24px_rgba(100,80,45,0.06),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(255,255,255,0.65)] backdrop-saturate-[120%] ${
              scrolled
                ? "max-w-5xl bg-white/70 backdrop-blur-[14px]"
                : "max-w-7xl bg-white/40 backdrop-blur-[3px]"
            }`}
          >
            <div className="grid h-[55px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 lg:h-[68px] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-8">
              <Link
                href="/"
                aria-label="Pursuit Biolabs home"
                className="flex min-w-0 items-center"
              >
                <Image
                  src="/assets-d/pep-dept.png"
                  alt="Pursuit Biolabs"
                  width={200}
                  height={64}
                  priority
                  className="h-auto w-[100px] max-w-full object-contain lg:w-[120px]"
                />
              </Link>

              {/* Desktop Navigation */}
              <nav
                aria-label="Main navigation"
                className="hidden items-center justify-center gap-6 lg:flex"
              >
                {navLinks.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname === link.href ||
                        pathname.startsWith(`${link.href}/`);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative whitespace-nowrap py-2 font-sans text-md font-semibold transition-colors duration-300 ${active ? "text-primary-dark" : "text-text hover:text-primary-dark"}`}
                    >
                      {link.name}

                      <span
                        className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-primary transition-all duration-300 ${active ? "w-5 opacity-100" : "w-0 opacity-0 group-hover:w-5 group-hover:opacity-100"}`}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Header Actions */}
              <div className="flex items-center justify-end gap-1.5 sm:gap-2">
                {/* Search */}

                <button
                  type="button"
                  data-header-search-trigger
                  onClick={() => {
                    setSearchOpen((current) => !current);
                    setMenuOpen(false);
                  }}
                  aria-label={searchOpen ? "Close search" : "Open search"}
                  aria-expanded={searchOpen}
                  aria-controls="header-search"
                  className={`group flex size-10 shrink-0 items-center justify-center rounded-full border text-[#352e24] shadow-[0_2px_6px_rgba(105,83,48,0.05)] transition-all duration-300 hover:border-[#d5ba8c] hover:bg-[#eddbbb] active:scale-95 sm:size-11 ${
                    searchOpen
                      ? "border-[#d5ba8c] bg-[#eddbbb]"
                      : "border-[#e5daca] bg-[#faf7f0]/85"
                  }`}
                >
                  {searchOpen ? (
                    <X size={21} strokeWidth={1.9} />
                  ) : (
                    <Search
                      size={21}
                      strokeWidth={1.9}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                </button>

                {/* Shopping Cart */}

                <button
                  type="button"
                  onClick={openCart}
                  aria-label={`Open shopping cart, ${cartCount} items`}
                  className="group relative flex size-10 shrink-0 items-center justify-center rounded-full border border-[#e5daca] bg-[#faf7f0]/85 text-[#352e24] shadow-[0_2px_6px_rgba(105,83,48,0.05)] transition-all duration-300 hover:border-[#d5ba8c] hover:bg-[#eddbbb] active:scale-95 sm:size-11"
                >
                  <ShoppingCart
                    size={22}
                    strokeWidth={1.9}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />

                  {/* Cart Counter */}

                  <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border border-[#c6a36b] bg-linear-to-br from-[#eed8b2] to-[#d5b27a] px-1 font-sans text-[11px] leading-none font-extrabold text-[#382913] shadow-sm ring-2 ring-[#faf8f4]">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                </button>

                {/* Account */}

                <Link
                  href="/account"
                  aria-label="My account"
                  className="group hidden size-11 shrink-0 items-center justify-center rounded-full border border-[#e5daca] bg-[#faf7f0]/85 text-[#352e24] shadow-[0_2px_6px_rgba(105,83,48,0.05)] transition-all duration-300 hover:border-[#d5ba8c] hover:bg-[#eddbbb] active:scale-95 sm:flex"
                >
                  <UserRound
                    size={22}
                    strokeWidth={1.9}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </Link>

                {/* Mobile Menu */}

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(true);
                    setSearchOpen(false);
                  }}
                  aria-label="Open navigation menu"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-navigation"
                  className="group flex size-10 shrink-0 items-center justify-center rounded-full border border-[#d9c29c] bg-linear-to-br from-[#f1e2c8] to-[#e2c89e] text-[#352e24] shadow-[0_2px_6px_rgba(105,83,48,0.08)] transition-all duration-300 hover:border-[#c6a673] active:scale-95 sm:size-11 lg:hidden"
                >
                  <Menu size={23} strokeWidth={1.9} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <HeaderSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      <MobileSidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
