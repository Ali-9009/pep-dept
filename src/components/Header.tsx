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
    const previousFocus = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";

    const sidebar = document.getElementById("mobile-navigation");

    const closeButton =
      sidebar?.querySelector<HTMLButtonElement>("[data-menu-close]");

    closeButton?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !sidebar) return;

      const focusable = sidebar.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex="0"]'
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);

      previousFocus?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const accountActive =
    pathname === "/account" || pathname.startsWith("/account/");

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[100] transition-[visibility] duration-500 lg:hidden ${
        open ? "visible pointer-events-auto" : "invisible pointer-events-none"
      }`}
    >
      {/* ==========================================
          BACKDROP
      ========================================== */}

      <div
        aria-hidden="true"
        onClick={onClose}
        className={`absolute inset-0 bg-[#211A10]/35 backdrop-blur-[5px] transition-opacity duration-500 ease-out motion-reduce:transition-none ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* ==========================================
          SIDEBAR
      ========================================== */}

      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-modal="true"
        role="dialog"
        inert={!open}
        className={`absolute inset-y-0 right-0 flex h-dvh w-[min(385px,91vw)] flex-col overflow-hidden rounded-l-[28px] border-l border-[#E9DFCE] bg-linear-to-b from-[#FCFAF6] via-[#FFFEFB] to-white shadow-[-15px_0_60px_rgba(69,48,19,0.14)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* ==========================================
            SIDEBAR HEADER
        ========================================== */}

        <header className="relative isolate shrink-0 overflow-hidden px-5 pt-[max(20px,env(safe-area-inset-top))] pb-5 sm:px-6">
          {/* Subtle Champagne Glow */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,#EBD6B2_0%,transparent_75%)] opacity-45"
          />

          <div className="flex items-center justify-between gap-4">
            {/* Logo */}

            <Link
              href="/"
              onClick={onClose}
              aria-label="Pep Dept. home"
              className="inline-flex items-center"
            >
              <Image
                src="/assets-d/pep-dept.png"
                alt="Pep Dept."
                width={200}
                height={64}
                className="h-auto w-[125px] max-w-full object-contain"
              />
            </Link>

            {/* Close Button */}

            <button
              data-menu-close
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="group flex size-11 shrink-0 items-center justify-center rounded-full border border-[#E5D8C1] bg-white/80 text-[#352B1D] shadow-[0_3px_10px_rgba(110,79,30,0.05)] backdrop-blur-md transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F7ECD7] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A48250]"
            >
              <X
                size={21}
                strokeWidth={1.7}
                aria-hidden="true"
                className="transition-transform duration-500 ease-out group-hover:rotate-90"
              />
            </button>
          </div>
        </header>

        {/* Header Divider */}

        <div className="mx-5 h-px shrink-0 bg-linear-to-r from-[#E9DFCE] via-[#DCC6A0] to-[#E9DFCE] sm:mx-6" />

        {/* ==========================================
            NAVIGATION
        ========================================== */}

        <nav
          aria-label="Sidebar navigation"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 [scrollbar-width:none] sm:px-5 [&::-webkit-scrollbar]:hidden"
        >
          {/* Navigation Label */}

          <div
            className={`mb-4 flex items-center gap-3 px-3 transition-all duration-500 motion-reduce:transition-none ${
              open
                ? "translate-y-0 opacity-100 delay-100"
                : "translate-y-2 opacity-0"
            }`}
          >
            <span aria-hidden="true" className="h-px w-5 bg-[#B99762]" />

            <p className="font-sans text-[11px] font-bold tracking-[0.16em] text-[#896531] uppercase">
              Explore Pep Dept.
            </p>
          </div>

          {/* Navigation Links */}

          <div className="space-y-1.5">
            {navLinks.map((link, index) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));

              return (
                <div
                  key={link.href}
                  className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    open
                      ? "translate-x-0 opacity-100"
                      : "translate-x-5 opacity-0"
                  }`}
                  style={{
                    transitionDelay: open ? `${120 + index * 45}ms` : "0ms",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex min-h-[54px] items-center justify-between gap-3 overflow-hidden rounded-[16px] border px-4 transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#A48250] ${
                      active
                        ? "border-[#E5D1AC] bg-linear-to-r from-[#F8EEDA] to-[#F3E3C7] shadow-[0_3px_10px_rgba(137,100,42,0.055)]"
                        : "border-transparent hover:border-[#EDE2CF] hover:bg-[#F8F4EC]"
                    }`}
                  >
                    {/* Link Title */}

                    <span
                      className={`font-heading text-[17px] leading-tight font-semibold tracking-[-0.035em] transition-all duration-300 group-hover:translate-x-1 ${
                        active
                          ? "text-[#68491E]"
                          : "text-[#29251F] group-hover:text-[#805D2D]"
                      }`}
                    >
                      {link.name}
                    </span>

                    {/* Navigation Arrow */}

                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        active
                          ? "border border-white/80 bg-white/70 text-[#896531]"
                          : "text-[#AC997A] group-hover:bg-white group-hover:text-[#896531]"
                      }`}
                    >
                      <ChevronRight
                        size={17}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* ==========================================
              ACCOUNT
          ========================================== */}

          <div
            className={`mt-6 border-t border-[#E9DFCE] pt-6 transition-all duration-500 ease-out motion-reduce:transition-none ${
              open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
            style={{
              transitionDelay: open ? `${150 + navLinks.length * 45}ms` : "0ms",
            }}
          >
            <div className="mb-4 flex items-center gap-3 px-3">
              <span aria-hidden="true" className="h-px w-5 bg-[#B99762]" />

              <p className="font-sans text-[11px] font-bold tracking-[0.16em] text-[#896531] uppercase">
                Your Account
              </p>
            </div>

            <Link
              href="/account"
              onClick={onClose}
              aria-current={accountActive ? "page" : undefined}
              className={`group flex items-center gap-3.5 rounded-[19px] border p-3.5 transition-all duration-300 active:scale-[0.98] ${
                accountActive
                  ? "border-[#D9B77F] bg-[#F7ECD7]"
                  : "border-[#E9DFCE] bg-[#FCF9F3] hover:border-[#D9B77F] hover:bg-[#F8F1E5]"
              }`}
            >
              {/* Account Icon */}

              <span className="flex size-12 shrink-0 items-center justify-center rounded-[15px] border border-[#E6D4B3] bg-linear-to-br from-[#FCF7EE] to-[#EFDCB9] text-[#805D2D] shadow-[0_3px_8px_rgba(137,100,42,0.05)] transition-all duration-300 group-hover:border-[#C6A36A]">
                <UserRound
                  size={23}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              </span>

              {/* Account Details */}

              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[16px] font-bold tracking-[-0.035em] text-[#29251F]">
                  My Account
                </span>

                <span className="mt-1 block font-sans text-[12px] leading-relaxed font-medium text-[#746B5E]">
                  Orders, documents & profile
                </span>
              </span>

              <ChevronRight
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="shrink-0 text-[#A48250] transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </nav>

        {/* ==========================================
            RESEARCH DISCLAIMER
        ========================================== */}

        <footer
          className={`shrink-0 px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] transition-all duration-500 ease-out motion-reduce:transition-none sm:px-5 ${
            open
              ? "translate-y-0 opacity-100 delay-300"
              : "translate-y-3 opacity-0"
          }`}
        >
          <div className="relative isolate overflow-hidden rounded-[20px] border border-[#E8D9BE] bg-linear-to-br from-[#FCF7EE] via-[#F9F0E0] to-[#F2E2C6] p-4">
            {/* Soft Light */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,#FFFFFF_0%,transparent_70%)] opacity-65"
            />

            <div className="flex items-start gap-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[13px] border border-white bg-white/75 text-[#896531] shadow-[0_3px_8px_rgba(137,100,42,0.06)]">
                <FlaskConical size={21} strokeWidth={1.6} aria-hidden="true" />
              </span>

              <div className="min-w-0">
                <h3 className="font-heading text-[14px] font-bold tracking-[-0.025em] text-[#352B1D]">
                  Research Use Only
                </h3>

                <p className="mt-1.5 font-sans text-[12px] leading-[1.7] font-medium text-[#655743]">
                  For laboratory and in-vitro research only. Not for human or
                  animal consumption.
                </p>
              </div>
            </div>
          </div>
        </footer>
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
                aria-label="Pep Dept"
                className="flex min-w-0 items-center"
              >
                <Image
                  src="/assets-d/pep-dept.png"
                  alt="Pep Dept"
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
