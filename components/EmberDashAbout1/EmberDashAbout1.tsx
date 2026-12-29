'use client';
import { WebsiteIcon, resolveWebsiteIconName } from "../../../lib/websiteIcons";
function ensureEmberDashTheme() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("emberdash-fonts")) {
    const link = document.createElement("link");
    link.id = "emberdash-fonts";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Manrope:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }
  let style = document.getElementById("emberdash-theme");
  if (!style) {
    style = document.createElement("style");
    style.id = "emberdash-theme";
    document.head.appendChild(style);
  }
  style.textContent = ".font-emberdash{font-family:var(--font-body,'Manrope',Arial,Helvetica,sans-serif)}.font-emberdash-display{font-family:var(--font-heading,'Bricolage Grotesque','Manrope',sans-serif)}.font-emberdash-condensed{font-family:'Bebas Neue',Impact,sans-serif}@keyframes navbar-enter{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}.animate-navbar-enter{animation:navbar-enter .55s cubic-bezier(.22,1,.36,1) both}@media (prefers-reduced-motion:reduce){.animate-navbar-enter{animation:none}}[data-site-theme-root] [class~='bg-[#F4A236]'],[data-site-theme-root] [class~='bg-[#FFB347]']{background-color:var(--secondary-bg,#F4A236)!important}[data-site-theme-root] [class~='hover:bg-[#FFB347]']:hover{background-color:color-mix(in srgb,var(--secondary-bg,#F4A236) 88%,#1F1412)!important}[data-site-theme-root] [class~='text-[#1F1412]']{color:var(--secondary-text,#1F1412)!important}[data-site-theme-root] [class~='text-[#6B1D14]'],[data-site-theme-root] [class~='text-[#7A2318]'],[data-site-theme-root] [class~='text-[#45140C]']{color:var(--primary-bg,#6B1D14)!important}[data-site-theme-root] [class~='bg-[#6B1D14]'],[data-site-theme-root] [class~='bg-[#7A2318]'],[data-site-theme-root] [class~='bg-[#45140C]']{background-color:var(--primary-bg,#6B1D14)!important}[data-site-theme-root] [class~='bg-[#FDF2EC]'],[data-site-theme-root] [class~='bg-[#FBE8DE]'],[data-site-theme-root] [class~='bg-[#F7DACE]'],[data-site-theme-root] [class~='bg-[#EFC2B0]']{background-color:color-mix(in srgb,var(--primary-bg,#6B1D14) 10%,white)!important}[data-site-theme-root] [class~='text-[#F4A236]'],[data-site-theme-root] [class~='text-[#FFB347]']{color:var(--secondary-bg,#F4A236)!important}[data-site-theme-root] [class~='bg-[linear-gradient(180deg,#6B1D14,#C44D2B_70%,#FCEEE7)]']{background-image:linear-gradient(180deg,var(--hero-bg,var(--primary-bg,#6B1D14)),var(--color-primary-light,#C44D2B),#FCEEE7)!important}[data-site-theme-root] [class~='bg-[linear-gradient(90deg,#45140C,#8F2D1E_55%,#C44D2B)]']{background-image:linear-gradient(90deg,var(--header-bg,#45140C),var(--primary-bg,#8F2D1E),var(--color-primary-light,#C44D2B))!important}[data-site-theme-root] [fill='#F4A236']{fill:var(--secondary-bg,#F4A236)!important}[data-site-theme-root] [class~='bg-[linear-gradient(160deg,#45140C,#6B1D14)]']{background-image:linear-gradient(160deg,var(--header-bg,#45140C),var(--primary-bg,#6B1D14))!important}";
}
import { mapThemeUploadAssetsInData, toLestowHref } from "../../../lib/emberDashAssets";
function normalizePackMedia(value) {
  if (typeof value === "string") {
    const t = value.trim();
    if (/^assets\//i.test(t) && /\.(webp|png|jpe?g|gif|svg|avif|mp4|webm)(\?|$)/i.test(t)) return t.replace(/^assets\//i, "");
    return value;
  }
  if (Array.isArray(value)) return value.map(normalizePackMedia);
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = normalizePackMedia(v);
    return out;
  }
  return value;
}
function mergePackContent(incoming, defaults) {
  const base = { ...defaults };
  const src = incoming && typeof incoming === "object" ? incoming : {};
  for (const [k, v] of Object.entries(src)) {
    if (v == null || v === "") continue;
    if (Array.isArray(v) && v.length === 0) continue;
    base[k] = v;
  }
  return mapThemeUploadAssetsInData(normalizePackMedia(base));
}
function normalize(raw) {
  return raw && typeof raw === "object" ? { ...raw } : {};
}
const manrope = { className: "font-emberdash" };
const bricolage = { className: "font-emberdash-display" };
const bodySans = { className: "font-emberdash" };
const bebasNeue = { className: "font-emberdash-condensed" };

const PACK_DEFAULTS = {"eyebrow":"About EmberDash","headingPrefix":"Built for Bold","headingHighlight":"Flavor","headingSuffix":"and Modern Delivery","description":"EmberDash reimagines delivery food from the flame up. Instead of cramped dining rooms, we invest every square foot into commercial-grade grills, wood-fired ovens, dedicated wok stations, and smart heat-retention packaging.","secondaryDescription":"Whether you are craving a crisp smash burger at midnight, a nourishing rice bowl between meetings, or a curated spread for 80 guests, every plate leaves our pass hot, fresh, and consistently crafted.","image":"assets/about.webp","imageAlt":"EmberDash head chef plating a fresh dish beneath warm copper heat lamps in a spotless modern cloud kitchen","experienceNumber":"25m","experienceLabel":"Average Doorstep Hot Delivery","badgeTitle":"Cooked to Order","badgeSubtitle":"Zero microwaves · Fresh sauces","highlights":[{"icon":"flame","title":"Open-Flame Craft","description":"High-heat charcoal grills and deck ovens built for real restaurant char and crunch."},{"icon":"leaf","title":"House-Made Sauces","description":"Every aioli, chili crisp, dressing, and marinade is blended fresh each morning."},{"icon":"award","title":"Sealed Hot Transit","description":"Vented boxes and separate broth cups preserve crispness and ideal serving temp."},{"icon":"sparkles","title":"Weekly Chef Drops","description":"Limited-edition seasonal specials launched every Friday across all six kitchens."}],"stats":[{"value":"18,000+","label":"Orders Monthly"},{"value":"4.9","label":"Customer Rating"},{"value":"65+","label":"Signature Dishes"}],"primaryButton":"Order a Meal","primaryButtonHref":"/#contact","secondaryButton":"Explore Kitchens","secondaryButtonHref":"/#services"};

import type { ReactNode } from "react";
import { Fragment, useEffect, useId, useRef, useState } from "react";


// Bricolage Grotesque 600 + 700: all bold text on this section

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;
const HOVER = "[@media(hover:hover)]";

function IconSvg({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      {children}
    </svg>
  );
}

function LeafIcon() {
  return (
    <IconSvg>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </IconSvg>
  );
}

function FlameIcon() {
  return (
    <IconSvg>
      <path d="M12 2.5c2 4 6.5 6.8 6.5 12.2a6.5 6.5 0 1 1-13 0c0-2.6 1.5-5 3-6.6 0 2 1 3 2 3.5-.5-3.6.5-6.6 1.5-9.1Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </IconSvg>
  );
}

function AwardIcon() {
  return (
    <IconSvg>
      <circle cx="12" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8.8 13.7 7.5 21l4.5-2.3 4.5 2.3-1.3-7.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconSvg>
  );
}

function SparklesIcon() {
  return (
    <IconSvg>
      <path
        d="m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m18.5 15.5.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z"
        fill="currentColor"
      />
    </IconSvg>
  );
}

const ABOUT_ICONS: Record<string, () => ReactNode> = {
  leaf: LeafIcon,
  flame: FlameIcon,
  award: AwardIcon,
  sparkles: SparklesIcon,
};

function parseValue(value: unknown) {
  const text = value == null ? "" : String(value);
  const match = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)([\s\S]*)$/);
  if (!match) {
    return null;
  }
  const [, prefix, num, suffix] = match;
  return {
    prefix,
    suffix,
    target: parseFloat(num.replace(/,/g, "")),
    decimals: num.includes(".") ? num.split(".")[1].length : 0,
    grouping: num.includes(","),
  };
}

function CountUp({
  value,
  start,
  delay = 0,
}: {
  value: unknown;
  start: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const parsed = parseValue(value);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!node || !parsed || reduced) {
      return;
    }

    const formatter = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: parsed.decimals,
      maximumFractionDigits: parsed.decimals,
      useGrouping: parsed.grouping,
    });
    const write = (n: number) => {
      node.textContent = `${parsed.prefix}${formatter.format(n)}${parsed.suffix}`;
    };

    if (!start) {
      write(0);
      return;
    }

    const duration = 1600;
    let frame = 0;
    let begin = 0;

    const tick = (time: number) => {
      if (!begin) {
        begin = time;
      }
      const t = Math.min(1, Math.max(0, (time - begin - delay) / duration));
      write(parsed.target * (1 - Math.pow(1 - t, 4)));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        write(parsed.target);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}

function Words({
  text,
  revealed,
  delay,
}: {
  text: string;
  revealed: boolean;
  delay: number;
}) {
  const words = text.split(" ").filter(Boolean);

  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="-mx-[0.05em] inline-block overflow-hidden px-[0.05em] pb-[0.14em] align-bottom -mb-[0.14em]">
            <span
              className={`inline-block transition-transform duration-[900ms] ${EASE} motion-reduce:translate-y-0 motion-reduce:transition-none ${
                revealed ? "translate-y-0" : "translate-y-[115%]"
              }`}
              style={{
                transitionDelay: revealed ? `${delay + index * 70}ms` : "0ms",
              }}
            >
              {word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/** Splits copy into a short bold lead (first sentence) and the remainder. */
function splitLead(text: string) {
  const trimmed = text.trim();
  const match = trimmed.match(/^(.+?[.!?])(\s+[\s\S]*)?$/);
  if (!match) return { lead: trimmed, rest: "" };
  return { lead: match[1], rest: (match[2] ?? "").trim() };
}

export default function EmberDashAbout1({ data }: { data?: any }) {
  ensureEmberDashTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headingId = useId();

  const reveal = (delay: number) => ({
    className: `${REVEAL} ${revealed ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`,
    style: { transitionDelay: revealed ? `${delay}ms` : "0ms" },
  });

  const draw = (delay: number) => ({
    className: `origin-left transition-transform duration-[1100ms] ${EASE} motion-reduce:scale-x-100 motion-reduce:transition-none ${
      revealed ? "scale-x-100" : "scale-x-0"
    }`,
    style: { transitionDelay: revealed ? `${delay}ms` : "0ms" },
  });

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => setRevealed(true), 0);
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateParallax = () => {
      frame = 0;
      const section = sectionRef.current;
      const image = imageRef.current;
      if (!section || !image) return;

      if (reducedMotion.matches) {
        image.style.transform = "translate3d(0, 0, 0) scale(1.06)";
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 900;
      const progress = Math.max(
        -1,
        Math.min(1, (rect.top + rect.height * 0.5 - viewportHeight * 0.5) / viewportHeight)
      );
      image.style.transform = `translate3d(0, ${(progress * -12).toFixed(2)}px, 0) scale(1.06)`;
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const prefixCount = data.headingPrefix.split(" ").filter(Boolean).length;
  const headingStart = 200;
  const highlightDelay = headingStart + prefixCount * 70;
  const suffixDelay = highlightDelay + 90;
  const copyDelay = 520;

  const { lead, rest } = splitLead(data.description);

  const badgeBlock = reveal(700);
  const experienceBlock = reveal(820);
  const eyebrowBlock = reveal(100);
  const copyBlock = reveal(copyDelay);
  const ctaBlock = reveal(1100);
  const statsRule = draw(900);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${manrope.className} relative w-full overflow-hidden bg-white py-8 antialiased`}
    >
      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-[clamp(40px,4.78vw,61px)]">
        {/* Image column */}
        <div className="relative lg:col-span-5 lg:flex">
          <div
            className={`group relative aspect-[4/4.6] w-full overflow-hidden lg:aspect-auto lg:min-h-[520px] rounded-[28px] bg-[#6B1D14] shadow-[0_28px_60px_-30px_rgba(34,9,5,0.4)] transition-[clip-path] duration-[1400ms] ${EASE} motion-reduce:transition-none motion-reduce:[clip-path:inset(0)] sm:rounded-[32px] ${
              revealed ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(100%_0_0_0)]"
            }`}
          >
            <div
              ref={imageRef}
              className="absolute inset-0 will-change-transform"
              style={{ transform: "translate3d(0, 0, 0) scale(1.06)" }}
            >
              <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                src={data.image}
                alt={data.imageAlt}
                className={`absolute inset-0 h-full w-full object-cover object-[84%_22%] transition-transform duration-[1200ms] ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:scale-[1.04]`}
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#220905]/70 via-[#220905]/5 to-transparent"
            />

            <div
              className={`absolute top-4 left-4 flex items-center gap-3 rounded-full bg-white/92 py-2 pr-5 pl-3 backdrop-blur-sm sm:top-6 sm:left-6 ${badgeBlock.className}`}
              style={badgeBlock.style}
            >
              <div aria-hidden="true" className="flex items-center -space-x-1.5">
                <span className="h-3.5 w-3.5 rounded-full bg-[#6B1D14] ring-2 ring-white" />
                <span className="h-3.5 w-3.5 rounded-full bg-[#F4A236] ring-2 ring-white" />
                <span className="h-3.5 w-3.5 rounded-full bg-[#C44D2B] ring-2 ring-white" />
              </div>
              <div className="text-left">
                <p className={`${bricolage.className} text-[12.5px] leading-tight font-semibold text-[#1F1412]`}>
                  {data.badgeTitle}
                </p>
                <p className="text-[11px] leading-tight text-[#6B5852]">
                  {data.badgeSubtitle}
                </p>
              </div>
            </div>

            <div
              className={`absolute inset-x-0 bottom-0 flex items-end gap-4 p-6 text-white sm:p-8 ${experienceBlock.className}`}
              style={experienceBlock.style}
            >
              <span
                className={`${bricolage.className} text-[clamp(48px,6vw,68px)] leading-[0.9] font-bold tracking-[-0.03em] text-[#F4A236]`}
              >
                <CountUp value={data.experienceNumber} start={revealed} delay={900} />
              </span>
              <span
                className={`${bricolage.className} max-w-[170px] pb-1 text-[14px] leading-[1.3] font-bold text-white`}
              >
                {data.experienceLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Text column */}
        <div className="lg:col-span-7 lg:pl-4">
          <div className={eyebrowBlock.className} style={eyebrowBlock.style}>
            <span
              className={`${bricolage.className} inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#6B1D14]`}
            >
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-[#F4A236] opacity-50 motion-safe:animate-ping" />
                <span className="relative h-2 w-2 rounded-full bg-[#F4A236]" />
              </span>
              {data.eyebrow}
            </span>
          </div>

          <h2
            id={headingId}
            className={`${bricolage.className} mt-4 max-w-[640px] text-[clamp(32px,4vw,52px)] leading-[1.08] font-bold tracking-[-0.03em] text-[#1F1412]`}
          >
            <span data-editor-inline-format-key="headingPrefix">{data.headingPrefix}</span>{" "}
            <span className="relative inline-block text-[#6B1D14]">
              <span data-editor-inline-format-key="headingHighlight">{data.headingHighlight}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 250 20"
                preserveAspectRatio="none"
                fill="none"
                className={`pointer-events-none absolute top-[90%] left-[2%] h-[0.16em] w-[96%] transition-[clip-path] duration-800 ${EASE} motion-reduce:[clip-path:inset(0_0_0_0)] motion-reduce:transition-none ${
                  revealed
                    ? "[clip-path:inset(0_0_0_0)]"
                    : "[clip-path:inset(0_100%_0_0)]"
                }`}
                style={{ transitionDelay: revealed ? `${highlightDelay + 450}ms` : "0ms" }}
              >
                <path
                  d="M2 17C60 8 150 2 242 3c8 0 9 8 1 8C160 9 80 13 4 20c-4 0-5-2-2-3Z"
                  fill="#F4A236"
                />
              </svg>
            </span>{" "}
            {" "}<span data-editor-inline-format-key="headingSuffix">{data.headingSuffix}</span>
          </h2>

          {/* Short copy: one bold lead sentence + a two-line supporting note */}
          <div
            className={`mt-6 max-w-[560px] ${copyBlock.className}`}
            style={copyBlock.style}
          >
            <p
              className={`${bricolage.className} text-[17px] leading-[1.45] font-semibold text-[#1F1412] sm:text-[19px]`}
            >
              {lead}
            </p>
            {rest ? (
              <p className="mt-3 line-clamp-2 text-[14.5px] leading-[1.65] text-[#6B5852] sm:text-[15.5px]">
                {rest}
              </p>
            ) : null}
          </div>

          {/* Highlights: compact 2x2, bold titles only (descriptions stay for screen readers) */}
          <ul className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {data.highlights.map((item, index) => {
              const customIconName = !ABOUT_ICONS[item.icon] ? resolveWebsiteIconName(String(item.icon || ""), "") : "";
              const Icon = ABOUT_ICONS[item.icon] ?? LeafIcon;
              const itemReveal = reveal(copyDelay + 120 + index * 90);
              const rule = draw(copyDelay + 120 + index * 90);

              return (
                <li
                  key={item.title}
                  style={itemReveal.style}
                  className={`group relative flex items-center gap-3.5 py-4 ${REVEAL} ${
                    revealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-px bg-slate-200 ${rule.className}`}
                    style={rule.style}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#6B1D14] transition-transform duration-500 ${EASE} motion-reduce:transition-none group-active:scale-x-100 ${HOVER}:group-hover:scale-x-100`}
                  />
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FDF2EC] text-[#6B1D14] transition-[background-color,color] duration-300 ${EASE} motion-reduce:transition-none group-active:bg-[#6B1D14] group-active:text-white ${HOVER}:group-hover:bg-[#6B1D14] ${HOVER}:group-hover:text-white`}
                  >
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <h3
                      className={`${bricolage.className} text-[15px] leading-tight font-semibold text-[#1F1412]`}
                    >
                      {item.title}
                    </h3>
                    <p className="sr-only">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Stats: bold numbers with dividers */}
          <div className="relative mt-2 grid grid-cols-3 pt-6">
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-px bg-slate-200 ${statsRule.className}`}
              style={statsRule.style}
            />
            {(Array.isArray(data.stats) ? data.stats : []).map((stat, index) => {
              const statReveal = reveal(960 + index * 90);

              return (
                <div
                  key={stat.label}
                  className={`${statReveal.className} ${
                    index > 0 ? "border-l border-slate-200 pl-4 sm:pl-6" : ""
                  }`}
                  style={statReveal.style}
                >
                  <p
                    className={`${bricolage.className} text-[clamp(28px,3.4vw,42px)] leading-none font-bold tracking-[-0.03em] text-[#6B1D14]`}
                  >
                    <CountUp value={stat.value} start={revealed} delay={1000 + index * 90} />
                  </p>
                  <p
                    className={`${bricolage.className} mt-2 text-[12px] leading-tight font-semibold text-[#6B5852] sm:text-[13px]`}
                  >
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>

          <div
            style={ctaBlock.style}
            className={`mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 ${ctaBlock.className}`}
          >
            <a
              href={toLestowHref(data.primaryButtonHref)}
              className={`${bricolage.className} group inline-flex min-h-[48px] items-center gap-4 rounded-full bg-[#F4A236] px-7 text-[15px] font-semibold text-[#1F1412] transition-[translate,background-color,box-shadow,scale] duration-300 ${EASE} motion-reduce:transition-none active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B1D14] ${HOVER}:hover:-translate-y-0.5 ${HOVER}:hover:bg-[#FFB347] ${HOVER}:hover:shadow-[0_14px_30px_rgba(244,162,54,0.4)]`}
            >
              <span>{data.primaryButton}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-[18px] shrink-0 transition-transform duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover:translate-x-1`}
              >
                <path d="M2 9h16M11 2l7 7-7 7" />
              </svg>
            </a>

            <a
              href={toLestowHref(data.secondaryButtonHref)}
              className={`${bricolage.className} group inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#6B1D14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B1D14]`}
            >
              <span className="relative">
                {data.secondaryButton}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-[0.28] bg-[#6B1D14] transition-transform duration-500 ${EASE} motion-reduce:transition-none group-active:scale-x-100 ${HOVER}:group-hover:scale-x-100`}
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

(EmberDashAbout1 as typeof EmberDashAbout1 & { editorFields: readonly string[] }).editorFields = ["eyebrow","headingPrefix","headingHighlight","headingSuffix","description","secondaryDescription","image","imageAlt","experienceNumber","experienceLabel","badgeTitle","badgeSubtitle","highlights","stats","primaryButton","primaryButtonHref","secondaryButton","secondaryButtonHref"];

(EmberDashAbout1 as any).manageableFields = ["highlights","stats"];
