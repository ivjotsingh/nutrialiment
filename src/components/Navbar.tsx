import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Instagram, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { BOOK_LINK, EMAIL_ADDRESS, EMAIL_URL, INSTAGRAM_URL, PHONE_URL, waLink } from "../lib/constants";
import { startScroll, stopScroll } from "../hooks/useLenis";
import { Magnetic } from "./motion/Magnetic";

const WHATSAPP_URL = waLink("Hi Mansi, I'd like to know more about your nutrition programme.");

const isHome =
  window.location.pathname === "/" || window.location.pathname === "/index.html";
const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`);

const LINKS = [
  { label: "Where we help", href: sectionHref("#where-we-help") },
  { label: "Process", href: sectionHref("#process") },
  { label: "Programme", href: sectionHref("#programme") },
  { label: "Why Mansi", href: sectionHref("#why-mansi") },
  { label: "Stories", href: sectionHref("#stories") },
  { label: "Recipes", href: "/recipes/" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      window.setTimeout(() => toggleRef.current?.focus(), 0);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep native anchor jumps clear of the fixed header at every breakpoint.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('[data-testid="navbar"]');
    const banner = header?.querySelector<HTMLElement>('[data-testid="contact-banner"]');
    const bar = header?.querySelector<HTMLElement>('[data-testid="navbar-main"]');
    if (!header || !banner || !bar) return;

    const updateOffset = () => {
      // Exclude the expanding mobile menu from the measurement.
      const chromeHeight =
        banner.getBoundingClientRect().height + bar.getBoundingClientRect().height;
      document.documentElement.style.scrollPaddingTop = `${Math.ceil(
        chromeHeight + 12,
      )}px`;
    };
    updateOffset();

    const observer = new ResizeObserver(updateOffset);
    observer.observe(banner);
    observer.observe(bar);
    window.addEventListener("resize", updateOffset);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateOffset);
    };
  }, []);

  // Lock the page, move focus into the menu and trap Tab while it is open.
  useEffect(() => {
    if (!open) return;

    stopScroll();
    const menu = document.getElementById("mobile-navigation");
    const focusables = menu
      ? Array.from(
          menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        )
      : [];
    const focusTimer = window.setTimeout(() => focusables[0]?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab" || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      startScroll();
    };
  }, [open, closeMenu]);

  // Close the mobile menu if the layout switches to desktop.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <motion.header
      data-testid="navbar"
      initial={shouldReduceMotion ? false : { y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: shouldReduceMotion ? 0 : 0.1 }}
      className={`fixed inset-x-0 top-0 z-50 border-b border-forest/10 transition-[background-color,box-shadow] duration-500 ${
        scrolled
          ? "bg-cream/90 shadow-[0_8px_30px_-24px_rgba(29,44,26,0.42)] backdrop-blur-xl"
          : "bg-cream/95"
      }`}
    >
      <div
        data-testid="contact-banner"
        className={`overflow-hidden border-b border-cream/10 bg-forest text-cream transition-[max-height,opacity] duration-500 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-10 max-w-[1480px] flex-wrap items-center justify-center gap-x-7 gap-y-0.5 px-4 text-[11px] font-medium tracking-[0.01em] sm:text-[12px] lg:justify-between lg:px-12">
          <a
            href={PHONE_URL}
            data-testid="banner-phone-link"
            className="inline-flex min-h-6 items-center gap-2 text-cream/85 transition-colors hover:text-cream"
          >
            <Phone size={13} className="text-sage" />
            +91 99531 75709
          </a>
          <a
            href={WHATSAPP_URL}
            data-testid="banner-whatsapp-link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-6 items-center gap-2 text-cream/85 transition-colors hover:text-cream"
          >
            <MessageCircle size={14} className="text-sage" />
            WhatsApp
          </a>
          <a
            href={INSTAGRAM_URL}
            data-testid="banner-instagram-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="NutriAliment on Instagram"
            className="inline-flex min-h-6 items-center gap-2 text-cream/85 transition-colors hover:text-cream"
          >
            <Instagram size={14} className="text-sage" />
            <span className="hidden sm:inline">Instagram</span>
          </a>
          <a
            href={EMAIL_URL}
            data-testid="banner-email-link"
            className="hidden min-h-6 items-center gap-2 text-cream/85 transition-colors hover:text-cream sm:inline-flex"
          >
            <Mail size={14} className="text-sage" />
            {EMAIL_ADDRESS}
          </a>
        </div>
      </div>
      <div
        data-testid="navbar-main"
        className="mx-auto flex h-[84px] max-w-[1480px] items-center justify-between px-6 lg:px-12"
      >
        <Logo testid="navbar-brand-logo" />

        <nav
          data-testid="nav-links"
          className="hidden items-center gap-6 lg:flex xl:gap-9"
          aria-label="Primary"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="group relative py-1 text-[15px] font-medium text-soft transition-colors duration-300 hover:text-ink"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-forest transition-[width] duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Magnetic className="hidden sm:inline-block">
            <motion.a
              data-testid="nav-book-consultation-button"
              href={BOOK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-[14px] font-semibold text-cream transition-colors duration-300 hover:bg-pine"
            >
              Book consultation
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </motion.a>
          </Magnetic>
          <button
            ref={toggleRef}
            data-testid="mobile-menu-toggle"
            onClick={() => (open ? closeMenu(true) : setOpen(true))}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-ink lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            data-testid="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-forest/10 bg-cream lg:hidden"
            aria-label="Mobile"
          >
            <div className="flex max-h-[calc(100dvh-10rem)] flex-col gap-1 overflow-y-auto px-6 py-6">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  data-testid={`mobile-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => closeMenu(true)}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-xl px-3 py-3 font-serif text-2xl text-ink transition-colors hover:bg-sagebg"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href={BOOK_LINK}
                data-testid="mobile-nav-book-consultation-button"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-[15px] font-semibold text-cream"
              >
                Book consultation <ArrowRight size={16} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
