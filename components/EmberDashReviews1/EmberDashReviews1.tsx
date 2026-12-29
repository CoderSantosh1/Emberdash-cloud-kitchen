'use client';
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

const PACK_DEFAULTS = {"eyebrow":"Guest Reviews","headingPrefix":"Crave-Worthy Bites,","headingHighlight":"Happy","headingSuffix":"Foodies","description":"Late-night regulars, busy teams, and weekend hosts share why EmberDash is their go-to delivery kitchen.","rating":{"score":4.9,"outOf":5,"label":"Average diner rating","basedOn":"Based on 6,200+ verified orders","starsLabel":"out of 5 stars"},"breakdown":[{"stars":5,"percent":94},{"stars":4,"percent":4},{"stars":3,"percent":1},{"stars":2,"percent":1},{"stars":1,"percent":0}],"highlights":[{"value":"25 min","label":"Avg. hot delivery"},{"value":"97%","label":"Repeat customers"}],"sliderLabel":"Guest reviews","prevLabel":"Previous review","nextLabel":"Next review","selectLabel":"Show review from","autoplayMs":6500,"items":[{"id":"review-karan-malhotra","name":"Karan Malhotra","role":"Design Lead, Koramangala","service":"Smash Burgers & Brioche","rating":5,"date":"December 2026","quote":"Finally a delivery burger that doesn't arrive steamed and soggy. The brioche stays pillowy, the edges are lacy and crisp, and that ember sauce is unreal."},{"id":"review-priya-nair","name":"Priya Nair","role":"Marketing Head, Indiranagar","service":"Fire-Grilled Rice Bowls","rating":5,"date":"November 2026","quote":"Our whole team orders from EmberDash twice a week because everyone can grab what they want—bowls, ramen, wraps—in a single hot delivery right on schedule."},{"id":"review-devika-sen","name":"Devika Sen","role":"Software Engineer, HSR Layout","service":"Wok Asian Bowls & Ramen","rating":5,"date":"October 2026","quote":"Packing the ramen broth separately is a game changer. Five minutes after the rider rings, it tastes straight out of a bustling noodle bar."},{"id":"review-arjun-verma","name":"Arjun Verma","role":"Producer, Bellandur","service":"Wood-Fired Flatbreads","rating":5,"date":"September 2026","quote":"The blistered sourdough crust actually has chew and char even after a 20-minute ride. Hands down our Friday night staple."},{"id":"review-rhea-kapoor","name":"Rhea Kapoor","role":"Founder, Richmond Town","service":"Party Boxes & Catering","rating":5,"date":"August 2026","quote":"Booked party boxes for 45 guests during our product launch. Labels were crisp, dips stayed chilled, hot mains stayed steaming, and zero stress on our end."},{"id":"review-kabir-sharma","name":"Kabir Sharma","role":"Content Creator, JP Nagar","service":"Artisan Loaded Wraps","rating":4,"date":"July 2026","quote":"Generous fillings, bright house slaw, and seriously bold smoky seasoning. The toasted wrap holds together cleanly from first bite to last."}],"ctaHeading":"Ready to taste restaurant-grade delivery at home?","ctaDescription":"Place your first combo order today and enjoy 20% off with priority insulated delivery.","primaryButton":"Order Now","primaryButtonHref":"/#contact","secondaryButton":"View All Kitchens","secondaryButtonHref":"/#services"};

import type { KeyboardEvent, PointerEvent } from "react";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;
const GAP = 24;
const SLIDE_MS = 700;
const SWIPE_THRESHOLD = 50;

function StarIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.500 14.900 8.600l6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8L12 2.500Z" />
    </svg>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d={direction === "left" ? "M12.500 4 6.500 10l6 6" : "m7.500 4 6 6-6 6"} />
    </svg>
  );
}

function Stars({ value, label, size = "h-4 w-4" }: { value: number; label: string; size?: string }) {
  return (
    <span role="img" aria-label={`${value} ${label}`} className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((index) => (
        <StarIcon key={index} className={`${size} ${index < Math.round(value) ? "text-[#F4A236]" : "text-slate-200"}`} />
      ))}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getVisibleCount() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

function useVisibleCount() {
  return useSyncExternalStore(subscribeResize, getVisibleCount, () => 3);
}

function useCountUp(target: number, run: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setValue(target));
      return () => window.cancelAnimationFrame(frame);
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frame);
  }, [target, run, duration]);

  return value;
}

function ReviewCard({ item, starsLabel }: { item: any; starsLabel: string }) {
  return (
    <article
      className={`group relative flex w-full flex-col overflow-hidden rounded-[28px] border border-[#EFE0D7] bg-white p-7 transition-[translate,border-color,box-shadow] duration-500 ${EASE} hover:-translate-y-1 hover:border-[#EFC2B0] hover:shadow-[0_20px_44px_rgba(34,9,5,0.1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-0 left-8 h-1 w-10 rounded-b-full bg-[#F4A236] transition-[width] duration-500 ${EASE} group-hover:w-20 motion-reduce:transition-none`}
      />

      <Stars value={item.rating} label={starsLabel} />

      <blockquote className="mt-5 flex-1 text-[16px] leading-[1.65] text-[#1F1412]/85">{item.quote}</blockquote>

      <footer className="mt-7 flex items-center gap-3.5 border-t border-slate-100 pt-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FDF2EC] text-[14px] font-medium text-[#7A2318] transition-[background-color,color] duration-300 group-hover:bg-[#7A2318] group-hover:text-white motion-reduce:transition-none">
          {initials(item.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-medium text-[#1F1412]">{item.name}</span>
          <span className="block truncate text-[13.5px] text-slate-500">
            {item.role} · {item.service}
          </span>
        </span>
      </footer>
    </article>
  );
}

export default function EmberDashReviews1({ data }: { data?: any }) {
  ensureEmberDashTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const sectionRef = useRef<HTMLElement>(null);
  const startXRef = useRef(0);
  const total = data.items.length;
  const visible = useVisibleCount();
  const [inView, setInView] = useState(false);
  const [index, setIndex] = useState(total);
  const [animate, setAnimate] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const headingId = useId();
  const score = useCountUp(data.rating.score, inView);

  const reveal = (delay: number) => ({
    className: `${REVEAL} ${inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`,
    style: { transitionDelay: inView ? `${delay}ms` : "0ms" },
  });

  const go = useCallback((delta: number) => {
    setAnimate(true);
    setIndex((current) => current + delta);
  }, []);

  const jumpTo = useCallback(
    (target: number) => {
      setAnimate(true);
      setIndex(total + target);
    },
    [total],
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (index >= total && index < total * 2) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => {
        setAnimate(false);
        setIndex((current) => (((current % total) + total) % total) + total);
      },
      reduced ? 0 : SLIDE_MS,
    );

    return () => window.clearTimeout(timer);
  }, [index, total]);

  useEffect(() => {
    if (animate) return;

    let second = 0;
    const first = window.requestAnimationFrame(() => {
      second = window.requestAnimationFrame(() => setAnimate(true));
    });

    return () => {
      window.cancelAnimationFrame(first);
      window.cancelAnimationFrame(second);
    };
  }, [animate]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    startXRef.current = event.clientX;
    setDragging(true);
    setDragX(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragX(event.clientX - startXRef.current);
  };

  const handlePointerEnd = () => {
    if (!dragging) return;
    const distance = dragX;
    setDragging(false);
    setDragX(0);
    if (Math.abs(distance) > SWIPE_THRESHOLD) go(distance < 0 ? 1 : -1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === "ArrowRight") go(1);
  };

  const cardWidth = `((100% - ${(visible - 1) * GAP}px) / ${visible})`;
  const trackStyle = {
    gap: `${GAP}px`,
    transform: `translateX(calc(${-index} * (${cardWidth} + ${GAP}px) + ${dragX}px))`,
  };
  const extended = [...data.items, ...data.items, ...data.items];
  const activeDot = index % total;

  const heading = reveal(0);
  const summary = reveal(140);
  const carousel = reveal(240);

  return (
    <section
      id="testimonial"
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${manrope.className} relative w-full overflow-hidden bg-[#FDF9F6] py-8 antialiased`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className={`max-w-[680px] ${heading.className}`} style={heading.style}>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FDF2EC] px-4 py-2 text-[14px] font-medium text-[#7A2318]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F4A236]" />
              {data.eyebrow}
            </span>
            <h2
              id={headingId}
              className={`${bricolage.className} mt-5 text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] text-[#1F1412]`}
            >
              <span data-editor-inline-format-key="headingPrefix">{data.headingPrefix}</span>{" "}
              <span className="relative inline-block text-[#7A2318] italic">
                {data.headingHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 250 20"
                  preserveAspectRatio="none"
                  fill="currentColor"
                  className={`pointer-events-none absolute top-[88%] left-[3%] h-[0.15em] w-[94%] text-[#F4A236] transition-[clip-path] delay-[700ms] duration-800 ${EASE} motion-reduce:transition-none ${
                    inView ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_100%_0_0)]"
                  }`}
                >
                  <path d="M2 17C60 8 150 2 242 3c8 0 9 8 1 8C160 9 80 13 4 20c-4 0-5-2-2-3Z" />
                </svg>
              </span>{" "}
              <span data-editor-inline-format-key="headingSuffix">{data.headingSuffix}</span>
            </h2>
            <p className="mt-5 max-w-[540px] text-[16px] leading-[1.6] text-slate-600 sm:text-[17px]">{data.description}</p>
          </div>

          <div className={`flex items-center gap-5 ${summary.className}`} style={summary.style}>
            <span className={`${bricolage.className} text-[clamp(56px,7vw,76px)] leading-none tracking-[-0.03em] text-[#1F1412] tabular-nums`}>
              {score.toFixed(1)}
            </span>
            <span className="flex flex-col gap-2 border-l border-[#E5CFC3] pl-5">
              <Stars value={data.rating.score} label={data.rating.starsLabel} size="h-5 w-5" />
              <span className="text-[14px] leading-[1.4] text-slate-600">{data.rating.basedOn}</span>
            </span>
          </div>
        </div>

        <div className={`mt-12 ${carousel.className}`} style={carousel.style}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={data.sliderLabel}
            onKeyDown={handleKeyDown}
            className="-mx-2 -my-6 overflow-hidden px-2 py-6"
          >
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              style={trackStyle}
              className={`flex touch-pan-y select-none will-change-transform ${
                dragging ? "cursor-grabbing transition-none" : `cursor-grab transition-transform duration-700 ${EASE}`
              } ${animate ? "" : "transition-none!"} motion-reduce:transition-none`}
            >
              {extended.map((item, position) => (
                <div
                  key={`${item.id}-${position}`}
                  aria-hidden={Math.floor(position / total) !== 1}
                  style={{ width: `calc${cardWidth}` }}
                  className="flex flex-none"
                >
                  <ReviewCard item={item} starsLabel={data.rating.starsLabel} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1">
              {data.items.map((item, position) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`${data.selectLabel} ${item.name}`}
                  aria-current={position === activeDot}
                  onClick={() => jumpTo(position)}
                  className="flex h-6 cursor-pointer items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A2318]"
                >
                  <span
                    className={`block h-2 rounded-full transition-[width,background-color] duration-500 ${EASE} motion-reduce:transition-none ${
                      position === activeDot ? "w-7 bg-[#7A2318]" : "w-2 bg-[#EFC2B0]"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={data.prevLabel}
                onClick={() => go(-1)}
                className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#E5CFC3] bg-white text-[#7A2318] transition-[translate,background-color,color] duration-300 ${EASE} hover:-translate-x-0.5 hover:bg-[#7A2318] hover:!text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A2318] motion-reduce:transition-none`}
              >
                <Chevron direction="left" />
              </button>
              <button
                type="button"
                aria-label={data.nextLabel}
                onClick={() => go(1)}
                className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#E5CFC3] bg-white text-[#7A2318] transition-[translate,background-color,color] duration-300 ${EASE} hover:translate-x-0.5 hover:bg-[#7A2318] hover:!text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A2318] motion-reduce:transition-none`}
              >
                <Chevron direction="right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

(EmberDashReviews1 as typeof EmberDashReviews1 & { editorFields: readonly string[] }).editorFields = ["eyebrow","headingPrefix","headingHighlight","headingSuffix","description","rating","items"];

(EmberDashReviews1 as any).manageableFields = ["items"];
