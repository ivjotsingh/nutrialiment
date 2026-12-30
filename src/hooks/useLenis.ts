import { useEffect } from "react";
import Lenis from "lenis";

// One shared instance so overlays (mobile menu, legal dialog) can pause scrolling.
let activeLenis: Lenis | null = null;
let scrollLocks = 0;

function getHashTarget(hash: string) {
  const rawId = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!rawId) return null;

  let id = rawId;
  try {
    id = decodeURIComponent(rawId);
  } catch {
    return null;
  }
  return document.getElementById(id);
}

function getHeaderOffset() {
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
  return (
    (banner?.getBoundingClientRect().height ?? 0) +
    (bar?.getBoundingClientRect().height ?? 0) +
    12
  );
}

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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const jumpToHash = (hash: string) => {
        const el = getHashTarget(hash);
        if (!el) return;
        window.scrollTo({
          top:
            el.getBoundingClientRect().top +
            window.scrollY -
            getHeaderOffset(),
          behavior: "auto",
        });
      };
      const initialFrame = window.location.hash
        ? requestAnimationFrame(() => jumpToHash(window.location.hash))
        : 0;
      const onHashChange = () => jumpToHash(window.location.hash);
      window.addEventListener("hashchange", onHashChange);

      return () => {
        cancelAnimationFrame(initialFrame);
        window.removeEventListener("hashchange", onHashChange);
      };
    }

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
        lenis.scrollTo(el as HTMLElement, { offset: -getHeaderOffset() });
        // Keep the URL shareable without triggering a second jump.
        window.history.replaceState(null, "", target);
      }
    };
    anchors.forEach((a) => a.addEventListener("click", onClick));

    const jumpToHash = (hash: string, immediate: boolean) => {
      const el = getHashTarget(hash);
      if (!el) return;
      lenis.scrollTo(el, { offset: -getHeaderOffset(), immediate });
    };
    // Cross-page hash links arrive before React mounts the target element.
    const initialHash = window.location.hash;
    const initialFrame = initialHash
      ? requestAnimationFrame(() => jumpToHash(initialHash, true))
      : 0;
    const onHashChange = () => jumpToHash(window.location.hash, false);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(initialFrame);
      window.removeEventListener("hashchange", onHashChange);
      anchors.forEach((a) => a.removeEventListener("click", onClick));
      if (activeLenis === lenis) activeLenis = null;
      lenis.destroy();
    };
  }, []);
}
