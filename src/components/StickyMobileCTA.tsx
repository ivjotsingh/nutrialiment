import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BOOK_LINK, waLink } from "../lib/constants";

const WHATSAPP_LINK = waLink(
  "Hi Mansi, I'd like to ask a quick question about the nutrition programme.",
);

const EASE = [0.22, 1, 0.36, 1] as const;

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Quick booking"
          data-testid="sticky-mobile-cta"
          initial={reduce ? false : { y: 88, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: 88, opacity: 0 }}
          transition={{ duration: 0.38, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-cream/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-12px_34px_-24px_rgba(29,44,26,0.45)] backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-[560px] items-center gap-2.5">
            <a
              href={BOOK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="sticky-mobile-book"
              className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-forest px-4 text-[13px] font-semibold text-cream transition-colors duration-300 hover:bg-pine active:scale-[0.99]"
            >
              Book a free consultation
              <ArrowRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="sticky-mobile-whatsapp"
              aria-label="Chat with Mansi on WhatsApp"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-[#1ebd5a] bg-[#25d366] px-3.5 text-[12px] font-semibold text-[#123d22] shadow-[0_10px_24px_-16px_rgba(37,211,102,0.75)] transition-[background-color,box-shadow,transform] duration-300 hover:bg-[#20c760] active:scale-[0.98]"
            >
              <MessageCircle size={17} strokeWidth={2.1} />
              <span className="hidden min-[360px]:inline">WhatsApp</span>
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
