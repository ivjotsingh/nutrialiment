import { useEffect } from "react";
import Lenis from "lenis";

// One shared instance so overlays (mobile menu, legal dialog) can pause scrolling.
let activeLenis: Lenis | null = null;
let scrollLocks = 0;

export function stopScroll() {
  scrollLocks += 1;
  if (scrollLocks > 1) return;

  if (activeLenis) {
    activeLenis.stop();
    return;
  }
  // Reduced-motion / no-Lenis fallback.
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}

export function startScroll() {
  scrollLocks = Math.max(0, scrollLocks - 1);
  if (scrollLocks > 0) return;

  if (activeLenis) activeLenis.start();
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
}

export function scrollToTop() {
  if (activeLenis) {
    activeLenis.scrollTo(0, { duration: 1.15 });
    return;
  }
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

export function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    activeLenis = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // The skip link must keep native focus behaviour; do not intercept it.
    const anchors = document.querySelectorAll<HTMLAnchorElement>(
      'a[href^="#"]:not(.skip-link)',
    );
    const onClick = (e: Event) => {
      const target = (e.currentTarget as HTMLAnchorElement).getAttribute("href");
      if (!target || target === "#") return;
      const el = document.querySelector(target);
      if (el) {
        e.preventDefault();
        const header = document.querySelector<HTMLElement>(
          '[data-testid="navbar"]',
        );
        const banner = header?.querySelector<HTMLElement>(
          '[data-testid="contact-banner"]',
        );
        const bar = header?.querySelector<HTMLElement>(
          '[data-testid="navbar-main"]',
        );
        // Use the closed header chrome, not the expanded mobile menu.
        const headerHeight =
          (banner?.getBoundingClientRect().height ?? 0) +
          (bar?.getBoundingClientRect().height ?? 0);
        lenis.scrollTo(el as HTMLElement, { offset: -(headerHeight + 12) });
        // Keep the URL shareable without triggering a second jump.
        window.history.replaceState(null, "", target);
      }
    };
    anchors.forEach((a) => a.addEventListener("click", onClick));

    return () => {
      cancelAnimationFrame(raf);
      anchors.forEach((a) => a.removeEventListener("click", onClick));
      if (activeLenis === lenis) activeLenis = null;
      lenis.destroy();
    };
  }, []);
}
