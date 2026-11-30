import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { startScroll, stopScroll } from "../../hooks/useLenis";

export type StoryMedia = {
  kind: "video" | "image";
  src: string;
  poster?: string;
  title: string;
  meta: string;
  caption: string;
  alt?: string;
};

export function StoryLightbox({
  media,
  onClose,
}: {
  media: StoryMedia | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!media) return;

    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    stopScroll();
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], video, input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusables.length === 0) return;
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
      trigger?.focus({ preventScroll: true });
    };
  }, [media, onClose]);

  return (
    <AnimatePresence>
      {media && (
        <motion.div
          data-testid="story-lightbox"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-forest/85 backdrop-blur-md"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={media.title}
            className={`relative z-10 flex w-full flex-col ${
              media.kind === "video"
                ? "max-w-[min(92vw,520px)]"
                : "max-w-[min(94vw,980px)]"
            }`}
            initial={
              reduce ? false : { opacity: 0, y: 18, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close story"
              data-testid="story-lightbox-close"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 bg-forest/75 text-cream backdrop-blur-md transition-colors duration-300 hover:bg-forest focus-visible:outline-offset-4"
            >
              <X size={18} />
            </button>

            <div className="w-full overflow-hidden rounded-[20px] border border-cream/15 bg-black shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)]">
              {media.kind === "video" ? (
                <video
                  key={media.src}
                  data-testid="story-video-player"
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  poster={media.poster}
                  className="mx-auto block max-h-[76vh] max-w-full bg-black object-contain"
                >
                  <source src={media.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img
                  src={media.src}
                  alt={media.alt ?? media.title}
                  className="mx-auto block max-h-[78vh] max-w-full bg-black object-contain"
                />
              )}
            </div>

            <div className="mt-5 w-full px-1 text-cream">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-sage">
                {media.meta}
              </p>
              <p className="mt-2 font-serif text-[24px] font-light leading-[1.25]">
                {media.title}
              </p>
              <p className="mt-2 max-w-[640px] text-[13px] leading-relaxed text-cream/55">
                {media.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
