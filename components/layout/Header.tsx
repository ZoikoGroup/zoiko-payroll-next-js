"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import MegaMenu from "./MegaMenu";
import SubNav from "./SubNav";
import TopBar from "./TopBar";
import { navItems } from "./nav-data";
import { megaMenus } from "./mega-menu-data";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "../ui/icons";

const CLOSE_DELAY = 150;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimeout = () => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
  };

  const openMenu = (label: string) => {
    clearCloseTimeout();
    setOpenKey(label);
  };

  const scheduleClose = () => {
    clearCloseTimeout();
    closeTimeout.current = setTimeout(() => setOpenKey(null), CLOSE_DELAY);
  };

  const closeAll = useCallback(() => {
    clearCloseTimeout();
    setOpenKey(null);
    setMobileOpen(false);
    mobileRef.current
      ?.querySelectorAll<HTMLDetailsElement>("details[open]")
      .forEach((d) => {
        d.open = false;
      });
  }, []);

  const closeOnLinkClick = (event: React.MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) closeAll();
  };

  useEffect(() => {
    if (!openKey) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const insideNav = navRef.current?.contains(target) ?? false;
      const insidePanel = panelRef.current?.contains(target) ?? false;
      if (!insideNav && !insidePanel) {
        setOpenKey(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenKey(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openKey]);

  return (
    <>
      {/* Negative top lets the 42px TopBar scroll away while the nav stays put. */}
      <header className="sticky -top-[42px] z-40">
        <TopBar />
        <div className="border-b border-slate-200 bg-[#FBFCFF]/95 backdrop-blur">
          <div className="relative flex h-[76px] items-center justify-between gap-4 px-4 sm:px-6 lg:pl-[3.8vw] lg:pr-[2.4vw]">
            <Logo sizeClassName="h-11 w-auto xl:h-[58px]" />

            {/* Desktop nav */}
            <nav
              ref={navRef}
              className="hidden items-center lg:flex"
              aria-label="Primary"
            >
              {navItems.map((item) => {
                const menu = megaMenus[item.label];
                const isOpen = openKey === item.label;

                if (!menu) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href ?? "#"}
                      className="block rounded-md px-2 py-2 text-sm font-semibold transition-colors duration-200 xl:px-2.5 xl:text-base min-[87.5rem]:px-5 text-[#0B1B33] hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  );
                }

                if (item.href) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onMouseEnter={() => openMenu(item.label)}
                      onMouseLeave={scheduleClose}
                      onClick={closeAll}
                      className={`block rounded-md px-2 py-2 text-sm font-semibold transition-colors duration-200 xl:px-2.5 xl:text-base min-[87.5rem]:px-5 ${
                        isOpen ? "text-brand" : "text-[#0B1B33] hover:text-brand"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.label}
                    onMouseEnter={() => openMenu(item.label)}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        isOpen ? setOpenKey(null) : openMenu(item.label)
                      }
                      aria-expanded={isOpen}
                      className={`flex items-center gap-1 xl:gap-2 rounded-md px-2 py-2 text-sm font-semibold transition-colors duration-200 xl:px-2.5 xl:text-base min-[87.5rem]:px-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${
                        isOpen ? "text-brand" : "text-[#0B1B33] hover:text-brand"
                      }`}
                    >
                      {item.label}
                      <ChevronDownIcon
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-brand" : ""
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </nav>

            {/* Mega menu panel */}
            {openKey && megaMenus[openKey] && (
              <div
                ref={panelRef}
                className="absolute inset-x-0 top-full z-50 flex justify-center pt-2"
                onMouseEnter={() => openMenu(openKey)}
                onMouseLeave={scheduleClose}
                onClick={closeOnLinkClick}
              >
                <div className="animate-mega-menu w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                  <MegaMenu menu={megaMenus[openKey]} />
                </div>
              </div>
            )}

            {/* Desktop actions */}
            <div className="hidden items-center gap-3 lg:flex">
              <Link
                href="https://app.zoikopayroll.com/login"
                className="whitespace-nowrap rounded-md border border-[#0A5FB4] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1B33] transition-colors duration-200 hover:bg-sky-50 hover:text-brand xl:px-6 xl:text-base xl:leading-5"
              >
                Sign in
              </Link>
              <Link
                href="/book-a-demo"
                className="whitespace-nowrap rounded-md bg-linear-to-br from-[#0688DC] to-[#0542A8] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 xl:px-[22px] xl:text-base xl:leading-5"
              >
                Book a demo
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 transition-colors duration-200 hover:bg-slate-100 lg:hidden"
            >
              {mobileOpen ? (
                <CloseIcon className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile panel */}
          <div
            ref={mobileRef}
            onClick={closeOnLinkClick}
            className={`overflow-hidden transition-[max-height] duration-300 ease-in-out lg:hidden ${
              mobileOpen ? "max-h-[80vh]" : "max-h-0"
            }`}
          >
            <div className="space-y-1 border-t border-slate-200 px-4 py-4">
              {navItems.map((item) =>
                item.columns ? (
                  <details key={item.label} className="group/d rounded-lg">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-brand-dark transition-colors duration-200 hover:bg-slate-50">
                      {item.label}
                      <ChevronDownIcon className="h-4 w-4 transition-transform duration-200 group-open/d:rotate-180" />
                    </summary>
                    <div className="ml-2 space-y-1 border-l border-slate-200 pb-2 pl-4">
                      {item.columns.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block rounded-md px-3 py-2 text-sm text-slate-600 transition-colors duration-150 hover:text-brand"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href ?? "#"}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-brand-dark transition-colors duration-200 hover:bg-slate-50"
                  >
                    {item.label}
                  </Link>
                ),
              )}

              <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3">
                <Link
                  href="https://app.zoikopayroll.com/login"
                  className="rounded-lg px-3 py-2.5 text-center text-sm font-medium text-brand-dark transition-colors duration-200 hover:bg-slate-50"
                >
                  Sign in
                </Link>
                <Link
                  href="/book-a-demo"
                  className="bg-brand-gradient rounded-lg px-5 py-2.5 text-center text-sm font-semibold text-white transition-transform duration-200 active:scale-95"
                >
                  Book a demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
      <SubNav />
    </>
  );
}
