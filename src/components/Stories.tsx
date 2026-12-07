import { useCallback, useState } from "react";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { Reveal } from "./Reveal";
import { WordReveal } from "./motion/WordReveal";
import { Sprig } from "./motion/Botanical";
import { StoryLightbox, type StoryMedia } from "./stories/StoryLightbox";

type VideoStory = {
  id: string;
  name: string;
  tag: string;
  line: string;
  duration: string;
  poster: string;
  src: string;
  caption: string;
};

const VIDEOS: VideoStory[] = [
  {
    id: "arnav",
    name: "Arnav Tyagi",
    tag: "Competitive swimmer · 1 year",
    line: "A swimmer saw a real difference.",
    duration: "0:31",
    poster: "/assets/stories/arnav-tyagi-poster.jpg",
    src: "/assets/stories/arnav-tyagi-story.mp4",
    caption:
      "One year of nutrition built around training, recovery and competition.",
  },
  {
    id: "family",
    name: "A family's story",
    tag: "Sports nutrition · young athlete",
    line: "A father noticed a real difference.",
    duration: "0:40",
    poster: "/assets/stories/family-story-poster.jpg",
    src: "/assets/stories/client-story-2.mp4",
    caption:
      "A parent on the plan, the energy and the change he saw.",
  },
];

type Transformation = {
  id: string;
  tag: string;
  line: string;
  meta: string;
  image: string;
  webp: string;
  width: number;
  height: number;
  alt: string;
};

const TRANSFORMATIONS: Transformation[] = [
  {
    id: "gut",
    tag: "Gut health",
    line: "Gut first. Hormones and weight loss followed.",
    meta: "Before / after",
    image: "/assets/stories/client-health-gut-hormones.jpg",
    webp: "/assets/stories/client-health-gut-hormones-900.webp",
    width: 900,
    height: 985,
    alt: "Before and after photos of a client working on gut health, hormones and weight loss",
  },
  {
    id: "markers",
    tag: "Body markers",
    line: "Lower fat. Better body assessment markers.",
    meta: "Mar 2025 → Feb 2026",
    image: "/assets/stories/client-recomposition-11-months.jpg",
    webp: "/assets/stories/client-recomposition-11-months-900.webp",
    width: 900,
    height: 940,
    alt: "Before and after photos of a client over eleven months showing lower body fat and improved body assessment markers",
  },
  {
    id: "weight-management",
    tag: "Weight management",
    line: "11 kg down in 6 months, without a crash diet.",
    meta: "Before / after",
    image: "/assets/stories/client-weight-management-11kg.jpg",
    webp: "/assets/stories/client-weight-management-11kg-900.webp",
    width: 899,
    height: 954,
    alt: "Before and after photos of a client who lost eleven kilograms in six months without a crash diet",
  },
];

const QUOTES = [
  {
    quote:
      "As a cyclist training for competitive events, my goal was to lose weight while simultaneously building strength, a tough balance to strike. Thanks to their personalised nutrition plans, I lost 9 kg and felt stronger and more energetic. They tailored my diet around my lifestyle, including frequent travel for work.",
    name: "Neelmani Bhardwaj",
    tag: "Sports nutrition / Cycling",
  },
  {
    quote:
      "The personalised nutritional plans not only supported my fitness goals but also played a crucial role during my pregnancy. Their well-planned meals, frequent communication and special care made all the difference. Thanks to the team, including Mansi, I felt confident and healthy throughout my journey.",
    name: "Nishat Lakhani",
    tag: "Pregnancy nutrition",
  },
  {
    quote:
      "What really stood out was her detailed approach. It began with a comprehensive blood test, and Mansi designed a plan that fit seamlessly into my corporate lifestyle. With her guidance, I reduced my body-fat percentage and saw improvements in my gut health. I later extended my programme for another six months.",
    name: "Shagun Vaid",
    tag: "Gut health / Body composition",
  },
  {
    quote:
      "Mansi gently guided me through introducing semi-solid and solid foods to my baby, making the process smooth and stress-free. She also helped us with my little one's gut issues through a thoughtful food plan. With her support, my baby is now healthy, active and reaching milestones. It means the world to me as a parent.",
    name: "Nishat Lakhani",
    tag: "Infant & child nutrition",
  },
  {
    quote:
      "The diet plan not only helped me achieve my weight-loss goals, but also drastically improved my sleep quality. Their attention to detail and ongoing support made the process seamless. I appreciated Ayesha and Mansi being willing to adjust the plan to match my goals and preferences.",
    name: "Shivom Munjal",
    tag: "Weight loss / Sleep",
  },
  {
    quote:
      "After a thorough assessment and medical tests, the team created a personalised plan that significantly improved my hair, skin and overall health. I appreciated the focus on lifestyle changes rather than weight loss alone. The experience was so encouraging that I wanted to continue for a few more months.",
    name: "Kritika Rana",
    tag: "Overall wellbeing / Skin & hair",
  },
];

function VideoCard({
  video,
  onOpen,
}: {
  video: VideoStory;
  onOpen: (media: StoryMedia) => void;
}) {
  return (
    <button
      type="button"
      data-testid={`story-video-${video.id}`}
      aria-label={`Play the story: ${video.name}, ${video.duration}`}
      onClick={() =>
        onOpen({
          kind: "video",
          src: video.src,
          poster: video.poster,
          title: video.name,
          meta: video.tag,
          caption: video.caption,
        })
      }
      className="group flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-cream/10 bg-pine/30 text-left shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)] transition-transform duration-500 motion-safe:hover:-translate-y-1 focus-visible:outline-offset-4"
    >
      <span className="relative block overflow-hidden bg-black">
        <img
          src={video.poster}
          alt=""
          width={720}
          height={1280}
          loading="lazy"
          decoding="async"
          className="aspect-[9/16] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
        />
        <span className="absolute right-4 top-4 rounded-full bg-forest/70 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-cream/80 backdrop-blur">
          {video.duration}
        </span>
        <span className="absolute inset-x-0 bottom-7 flex justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-cream/40 bg-cream/10 text-cream backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-sage group-hover:bg-sage group-hover:text-forest">
            <Play size={22} className="ml-0.5 fill-current" />
          </span>
        </span>
      </span>
      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-sage">
          Client story
        </span>
        <span className="mt-2 block font-serif text-[27px] font-light leading-[1.1] text-cream">
          {video.name}
        </span>
        <span className="mt-1 block text-[12px] font-medium text-cream/60">
          {video.tag}
        </span>
        <span className="mt-4 block font-serif text-[16px] italic leading-snug text-cream/85">
          {video.line}
        </span>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/70">
          Watch the story
          <ArrowUpRight
            size={13}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </span>
    </button>
  );
}

function TransformationCard({
  item,
  index,
  onOpen,
}: {
  item: Transformation;
  index: number;
  onOpen: (media: StoryMedia) => void;
}) {
  return (
    <button
      type="button"
      data-testid={`story-transformation-${index}`}
      aria-label={`View transformation: ${item.line}`}
      onClick={() =>
        onOpen({
          kind: "image",
          src: item.image,
          title: item.line,
          meta: `${item.tag} · ${item.meta}`,
          caption:
            "Faces blurred for privacy. Photo shared with permission. Individual results vary.",
          alt: item.alt,
        })
      }
      className="group block w-full overflow-hidden rounded-[22px] border border-cream/10 bg-pine/35 text-left transition-transform duration-500 motion-safe:hover:-translate-y-1 focus-visible:outline-offset-4"
    >
      <span className="relative block overflow-hidden bg-forest/40">
        <picture>
          <source
            type="image/webp"
            srcSet={`${item.webp} 900w`}
            sizes="(min-width: 1280px) 380px, (min-width: 640px) 33vw, 82vw"
          />
          <img
            src={item.image}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </picture>
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-forest/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/85 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          View
          <ArrowUpRight size={12} />
        </span>
      </span>
      <span className="block p-5 sm:p-6">
        <span className="flex items-baseline justify-between gap-3">
          <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.22em] text-sage">
            {item.tag}
          </span>
          <span className="shrink-0 whitespace-nowrap text-right text-[10px] font-medium uppercase tracking-[0.14em] text-cream/40">
            {item.meta}
          </span>
        </span>
        <span className="mt-3 block font-serif text-[21px] font-light leading-[1.3] text-cream sm:text-[22px]">
          {item.line}
        </span>
      </span>
    </button>
  );
}

function QuoteCard({
  quote,
  name,
  tag,
  testid,
}: {
  quote: string;
  name: string;
  tag: string;
  testid: string;
}) {
  return (
    <div
      data-testid={testid}
      className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-sage/25 bg-pine/45 p-7 shadow-[0_18px_46px_-34px_rgba(0,0,0,0.5)] transition-[border-color,background-color,transform] duration-300 motion-safe:hover:-translate-y-1 hover:border-sage/45 hover:bg-pine/60 sm:p-8"
    >
      <span
        aria-hidden="true"
        className="origin-top-left font-serif text-[38px] leading-none text-sage transition-transform duration-500 group-hover:scale-110"
      >
        &#8221;
      </span>
      <p className="mt-4 font-serif text-[18px] font-light leading-[1.65] text-cream/90">
        {quote}
      </p>
      <div className="mt-auto flex items-center gap-4 pt-7">
        <span className="h-px w-9 bg-sage/50 transition-[width] duration-500 group-hover:w-14" />
        <div>
          <p className="text-[14px] font-bold text-cream">{name}</p>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/80">
            {tag}
          </p>
        </div>
      </div>
      <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-cream/35">
        Guided by Mansi Chadha
      </p>
    </div>
  );
}

export default function Stories() {
  const [active, setActive] = useState<StoryMedia | null>(null);
  const closeLightbox = useCallback(() => setActive(null), []);

  return (
    <section
      id="stories"
      data-testid="stories-section"
      className="grain relative overflow-hidden bg-forest"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-12%] top-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,156,131,0.14),transparent_68%)]" />
        <span className="absolute right-2 top-24 hidden select-none font-serif text-[176px] italic leading-none text-cream/[0.03] xl:block">
          stories
        </span>
        <Sprig
          variant="wide"
          className="absolute -left-14 bottom-24 hidden w-[280px] rotate-[6deg] text-sage/20 lg:block"
        />
      </div>

      <div className="relative mx-auto max-w-[1480px] px-6 py-24 lg:px-12 lg:py-32">
        <Reveal>
          <p className="eyebrow text-sage">Their stories</p>
        </Reveal>
        <WordReveal
          as="h2"
          className="mt-6 font-serif text-[42px] font-light text-cream sm:text-[54px]"
        >
          Real people.{" "}
          <span className="italic text-sage">Thoughtful care.</span>
        </WordReveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-[620px] text-[16px] leading-[1.7] text-cream/60">
            Real programmes, real timelines and real words, all shared with
            permission. Individual results vary and are not guaranteed.
          </p>
        </Reveal>

        {/* Filmed stories */}
        <div className="mt-14">
          <div className="mx-auto max-w-[620px] text-center">
            <p className="eyebrow text-sage">In motion</p>
            <h3 className="mt-4 font-serif text-[30px] font-light leading-[1.15] text-cream sm:text-[38px]">
              A few minutes with the people behind the plans.
            </h3>
          </div>

          <div className="no-scrollbar mx-auto mt-8 flex max-w-[780px] snap-x snap-mandatory gap-5 overflow-x-auto pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0">
            {VIDEOS.map((video, i) => (
              <div
                key={video.id}
                className="w-[82%] min-w-[82%] snap-start sm:mx-auto sm:w-full sm:min-w-0 sm:max-w-[360px]"
              >
                <Reveal delay={0.08 * i} amount={0.01} className="h-full">
                  <VideoCard video={video} onOpen={setActive} />
                </Reveal>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-cream/35 sm:hidden">
            Swipe to see both stories
            <ArrowRight size={12} aria-hidden="true" />
          </p>
        </div>

        {/* Transformations */}
        <div className="mt-16">
          <p className="eyebrow text-sage">Before &amp; after</p>
          <h3 className="mt-4 max-w-[620px] font-serif text-[30px] font-light leading-[1.15] text-cream sm:text-[38px]">
            Real timelines, not quick fixes.
          </h3>

          <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
            {TRANSFORMATIONS.map((item, i) => (
              <div
                key={item.id}
                className="w-[82%] min-w-[82%] snap-start lg:w-full lg:min-w-0"
              >
                <Reveal delay={0.06 * i} amount={0.01} className="h-full">
                  <TransformationCard
                    item={item}
                    index={i}
                    onOpen={setActive}
                  />
                </Reveal>
              </div>
            ))}
          </div>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-cream/35 lg:hidden">
            Swipe to see all three timelines
            <ArrowRight size={12} aria-hidden="true" />
          </p>

          <p className="mt-4 text-[11px] leading-relaxed text-cream/40">
            Faces are blurred for privacy. Photos shared with permission.
            Individual results vary.
          </p>
        </div>

        {/* Written stories */}
        <div className="mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-sage">In their words</p>
              <h3 className="mt-4 max-w-[620px] font-serif text-[30px] font-light leading-[1.15] text-cream sm:text-[38px]">
                The notes that stayed with us.
              </h3>
            </div>
            <p className="max-w-[240px] text-[11px] leading-[1.7] text-cream/40 sm:text-right">
              Some feedback was shared during Mansi's earlier professional work.
            </p>
          </div>

          <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 md:block md:columns-2 md:gap-5 md:overflow-visible md:pb-0 xl:columns-3">
            {QUOTES.map((quote, i) => (
              <div
                key={`${quote.name}-${quote.tag}`}
                className="w-[85%] min-w-[85%] snap-start md:mb-5 md:w-auto md:min-w-0 md:break-inside-avoid"
              >
                <QuoteCard
                  {...quote}
                  testid={
                    i < 4 ? `story-card-${i}` : `story-more-card-${i - 4}`
                  }
                />
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-[11px] text-cream/35 md:hidden">
            Swipe to read more notes.
          </p>
        </div>
      </div>

      <StoryLightbox media={active} onClose={closeLightbox} />
    </section>
  );
}
