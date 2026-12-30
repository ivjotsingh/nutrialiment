import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import {
  waLink,
  INSTAGRAM_URL,
  EMAIL_ADDRESS,
  EMAIL_URL,
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  MAPS_URL,
} from "../lib/constants";
import { LEGAL_PATHS } from "../lib/legal";

const isHome =
  window.location.pathname === "/" || window.location.pathname === "/index.html";
const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`);

const NAV = [
  { label: "Where we help", href: sectionHref("#where-we-help") },
  { label: "Process", href: sectionHref("#process") },
  { label: "Programme", href: sectionHref("#programme") },
  { label: "Why Mansi", href: sectionHref("#why-mansi") },
  { label: "Stories", href: sectionHref("#stories") },
  { label: "Recipes", href: "/recipes/" },
];

const MARQUEE_ITEMS = [
  "Bio-individuality",
  "Science-backed plans",
  "Clinical & sports nutrition",
  "One-to-one with Mansi",
  "Food first",
  "Sustainable results",
];

export default function Footer() {
  const reduce = useReducedMotion();

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const skew = useTransform(velocity, [-2400, 0, 2400], [2.4, 0, -2.4], {
    clamp: true,
  });
  const skewX = useSpring(skew, { stiffness: 80, damping: 24, mass: 0.6 });

  return (
    <footer data-testid="footer" className="grain relative overflow-hidden bg-forest">
      {/* marquee */}
      <motion.div
        style={reduce ? undefined : { skewX }}
        className="group border-b border-cream/10 py-7"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max items-center gap-10 group-hover:[animation-play-state:paused]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className="whitespace-nowrap font-serif text-[26px] font-light italic text-sage">
                {item}
              </span>
              <svg width="14" height="14" viewBox="0 0 14 14" className="shrink-0 text-sage/50">
                <path
                  d="M7 13c0-3.5 0-5.5-.3-7.5M6.7 5.5C5.2 4.8 4 5 3.3 6c1.1.7 2.6.7 3.4-.5zm.7 1c.4-1.8 1.5-2.9 3.3-3.3 0 1.8-1.1 3.3-3.3 3.3z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          ))}
        </div>
      </motion.div>

      <div className="mx-auto max-w-[1480px] px-6 pt-16 pb-28 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo light testid="footer-brand-logo" play="view" />
            <p className="mt-6 max-w-[340px] font-serif text-[24px] font-light italic leading-[1.4] text-cream/80">
              The science of nourishment through food.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    data-testid={`footer-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="inline-flex min-h-6 items-center py-0.5 text-[15px] text-cream/70 transition-colors hover:text-cream"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-sage">
              Reach out
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={waLink(
                    "Hi Mansi, I'd like to know more about your nutrition programme and how it works.",
                  )}
                  data-testid="footer-whatsapp-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-6 items-center gap-2 py-0.5 text-[15px] text-cream/70 transition-colors hover:text-cream"
                >
                  WhatsApp · +91 99531 75709
                  <ArrowUpRight size={14} className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  data-testid="footer-instagram-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-6 items-center gap-2 py-0.5 text-[15px] text-cream/70 transition-colors hover:text-cream"
                >
                  @nutrialiment.mansi
                  <ArrowUpRight size={14} className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={EMAIL_URL}
                  data-testid="footer-email-link"
                  className="group inline-flex min-h-6 items-center gap-2 py-0.5 text-[15px] text-cream/70 transition-colors hover:text-cream"
                >
                  {EMAIL_ADDRESS}
                  <ArrowUpRight size={14} className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
              <li className="pt-1 text-[12px] leading-[1.6] text-cream/45">
                Consultations: Mon, Tue, Thu, Fri, Sat
                <br />
                10:00 AM to 7:00 PM IST
              </li>
              <li>
                <a
                  href={MAPS_URL}
                  data-testid="footer-address-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-6 items-start gap-2 py-0.5 text-[13px] leading-[1.6] text-cream/50 transition-colors hover:text-cream"
                >
                  <MapPin size={14} className="mt-1 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5" />
                  <address className="not-italic">
                    {ADDRESS_LINE_1}, {ADDRESS_LINE_2}
                  </address>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-cream/50">
            © {new Date().getFullYear()} NutriAliment by Mansi. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-cream/50">
            <a
              href={LEGAL_PATHS.privacy}
              className="inline-flex min-h-6 items-center transition-colors hover:text-cream"
            >
              Privacy
            </a>
            <a
              href={LEGAL_PATHS.terms}
              className="inline-flex min-h-6 items-center transition-colors hover:text-cream"
            >
              Terms
            </a>
            <a
              href={LEGAL_PATHS.refund}
              className="inline-flex min-h-6 items-center transition-colors hover:text-cream"
            >
              Refunds
            </a>
            <a
              href={LEGAL_PATHS.disclaimer}
              className="inline-flex min-h-6 items-center transition-colors hover:text-cream"
            >
              Medical disclaimer
            </a>
          </div>
          <p className="text-[13px] text-cream/50">
            Clinical &amp; Sports Nutritionist · New Delhi, India
          </p>
        </div>
      </div>
    </footer>
  );
}
