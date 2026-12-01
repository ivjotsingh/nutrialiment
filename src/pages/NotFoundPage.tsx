import { ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="bg-cream pt-[150px]">
      <div className="mx-auto max-w-[820px] px-6 py-24 lg:py-32">
        <p className="eyebrow text-faint">404</p>
        <h1 className="mt-5 font-serif text-[46px] font-light leading-[1.08] text-ink sm:text-[58px]">
          This page is not on the menu.
        </h1>
        <p className="mt-5 max-w-[520px] text-[16px] leading-[1.7] text-soft">
          The link may be old or mistyped. You can go back to the homepage, see
          where we can help, or browse the recipe library.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-[13px] font-semibold text-cream transition-colors hover:bg-pine"
          >
            Back to home <ArrowRight size={15} />
          </a>
          <a
            href="/recipes/"
            className="inline-flex items-center gap-2 rounded-full border border-forest/15 px-6 py-3.5 text-[13px] font-semibold text-ink transition-colors hover:border-moss/30 hover:bg-paper"
          >
            Browse recipes
          </a>
        </div>
      </div>
    </section>
  );
}
