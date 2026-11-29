"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { primaryNav } from "@/data/site";
import { Container } from "./Container";

const DESKTOP_QUERY = "(min-width: 768px)";

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

/** True once the page has scrolled away from the very top. */
function useScrolled() {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 8,
    () => false,
  );
}

/** Tracks which nav section is currently in the middle of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          } else {
            setActive((current) => (current === entry.target.id ? null : current));
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const sectionIds = primaryNav.map((item) => item.href.slice(1));

export function Header() {
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // While the mobile menu is open: lock page scroll, close on Escape, and close
  // if the viewport grows to the desktop layout.
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  // Keep keyboard focus inside the header while the menu covers the page.
  const trapFocus = (event: KeyboardEvent<HTMLElement>) => {
    if (!open || event.key !== "Tab" || !headerRef.current) return;

    const focusable = Array.from(
      headerRef.current.querySelectorAll<HTMLElement>("a[href], button"),
    ).filter((element) => !element.closest("[inert]") && element.offsetParent !== null);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const solid = scrolled || open;

  return (
    <header
      ref={headerRef}
      onKeyDown={trapFocus}
      className="fixed inset-x-0 top-0 z-50 h-(--header-height)"
    >
      {/* Translucent material that fades in once content scrolls beneath it. */}
      <div
        aria-hidden="true"
        className={`header-material absolute inset-0 border-b bg-bg/70 backdrop-blur-xl backdrop-saturate-150 transition-[opacity,border-color] duration-300 ${
          solid ? "border-line opacity-100" : "border-transparent opacity-0"
        }`}
      />

      <Container className="relative flex h-full items-center justify-between gap-6">
        <a
          href="#top"
          aria-label="Vantiq Lab, back to top"
          className="-mx-2 flex h-11 items-center px-2"
          onClick={() => setOpen(false)}
        >
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative flex h-10 items-center px-3.5 text-sm transition-colors duration-200 hover:text-fg ${
                      isActive ? "text-fg" : "text-fg-2"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 bottom-1.5 h-px origin-left bg-accent transition-transform duration-500 ease-out-expo ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Button href="#contact" size="sm">
              Get in touch
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
            className="-mr-2.5 flex size-11 items-center justify-center text-fg transition-transform duration-100 active:scale-95 md:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={`absolute inset-x-0 top-0 h-px bg-current transition-transform duration-300 ease-out-expo ${
                  open ? "translate-y-[5.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-300 ease-out-expo ${
                  open ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </Container>

      {/* Mobile navigation. Kept in the DOM and made inert while closed so it
          can animate out along the same path it came in on. */}
      <div
        id="mobile-nav"
        data-open={open}
        inert={!open}
        onClick={(event) => {
          // Any link in the panel navigates within the page, so close behind it.
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className="mobile-nav fixed inset-x-0 top-(--header-height) bottom-0 overflow-y-auto bg-bg md:hidden"
      >
        <Container className="flex min-h-full flex-col justify-between gap-12 pt-6 pb-10">
          <nav aria-label="Mobile">
            <ul>
              {primaryNav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <a
                    href={item.href}
                    className="flex items-center justify-between py-5 font-display text-[2rem] leading-none tracking-[-0.03em] text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Button href="#contact" className="w-full" icon="arrow-right">
            Get in touch
          </Button>
        </Container>
      </div>
    </header>
  );
}
