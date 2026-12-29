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

const PACK_DEFAULTS = {"eyebrow":"Our Kitchen Showcase","headingPrefix":"Six Concepts, One","headingHighlight":"Fiery","headingSuffix":"Standard","description":"Take a closer look at our bestselling dishes—engineered for crisp texture, vivid flavor, and flawless doorstep arrival every single time.","viewProjectLabel":"View Dish","closeModalLabel":"Close dish preview","prevModalLabel":"Previous dish","nextModalLabel":"Next dish","secondaryButton":"Explore Kitchens","secondaryButtonHref":"/#services","items":[{"title":"Fire-Grilled Rice Bowls","tag":"Most Popular","description":"Char-grilled spiced paneer or herb chicken over aromatic jasmine rice with roasted corn, avocado, crisp veggies, and saffron aioli.","href":"/#contact","linkText":"Order Rice Bowls","image":"assets/service-1.webp","imageAlt":"Fire-Grilled Rice Bowls"},{"title":"Artisan Loaded Wraps","tag":"Best Seller","description":"Flaky griddled flatbreads stuffed with smoky fillings, pickled slaw, crisp greens, and house-whisked chipotle crema.","href":"/#contact","linkText":"Order Loaded Wraps","image":"assets/service-2.webp","imageAlt":"Artisan Loaded Wraps"},{"title":"Smash Burgers & Brioche","tag":"Late Night Hit","description":"Seared double-stack patties with lacy caramelized edges, aged cheddar, house pickles, and smoky ember sauce on toasted brioche.","href":"/#contact","linkText":"Order Smash Burgers","image":"assets/service-3.webp","imageAlt":"Smash Burgers & Brioche"},{"title":"Wok Asian Bowls & Ramen","tag":"Spicy Pick","description":"Slow-simmered savory broth ramen and smoky wok-tossed noodles with crisp greens, soft-boiled eggs, sesame, and roasted chili oil.","href":"/#contact","linkText":"Order Asian Bowls","image":"assets/service-4.webp","imageAlt":"Wok Asian Bowls & Ramen"},{"title":"Wood-Fired Flatbreads","tag":"Chef's Choice","description":"Naturally fermented blistered sourdough crusts topped with crushed San Marzano tomatoes, fresh mozzarella, and aromatic basil.","href":"/#contact","linkText":"Order Flatbreads","image":"assets/service-5.webp","imageAlt":"Wood-Fired Flatbreads"},{"title":"Party Boxes & Catering","tag":"Group Bundles","description":"Curated multi-cuisine spreads with hot chafing trays, dips, wraps, sliders, and desserts tailored for office lunches and house parties.","href":"/#contact","linkText":"Plan Group Order","image":"assets/service-6.webp","imageAlt":"Party Boxes & Catering"}]};

import type { PointerEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";

/** Only the content.json fields this section uses. */
interface Photo {
  title: string;
  tag: string;
  description: string;
  href: string;
  linkText: string;
  image?: string;
  imageAlt?: string;
}

interface GalleryText {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  viewProjectLabel: string;
  closeModalLabel: string;
  prevModalLabel: string;
  nextModalLabel: string;
  secondaryButton: string;
  secondaryButtonHref: string;
}

// Text comes from the Gallery section; the images come from your Services items.


const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;
const ARROW =
  "hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full border transition-[background-color,color,scale] duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:flex";
const VIEWER_BUTTON =
  "flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors duration-300 hover:bg-[#F4A236] hover:text-[#1F1412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const KEYFRAMES = `
  @keyframes ed-gallery-pop { from { opacity: 0; transform: scale(0.96); } }
`;

const PATHS = {
  left: "m15 18-6-6 6-6",
  right: "m9 18 6-6-6-6",
  close: "M6 6l12 12M18 6 6 18",
  open: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
};

function Icon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
      <path d={path} />
    </svg>
  );
}

export default function EmberDashGallery1({ data }: { data?: any }) {
  ensureEmberDashTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const text = data;
  const items = Array.isArray(data.items) ? data.items : [];
  const photos = items.filter((item) => Boolean(item.image));
  const count = photos.length;

  const [revealed, setRevealed] = useState(false);
  const [first, setFirst] = useState(0);
  const [perView, setPerView] = useState(4);
  const [hovered, setHovered] = useState<number | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const headingId = useId();

  const isOpen = openIndex !== null;
  const current = openIndex === null ? null : photos[openIndex];
  const canScroll = count > perView;
  // Like the reference, the second visible card is raised until you point at another.
  const active = hovered ?? Math.min(first + (perView > 2 ? 1 : 0), count - 1);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Track how many cards fit and which one is first in view.
  useEffect(() => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;

    const measure = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = card.offsetWidth + gap;
      setPerView(Math.max(1, Math.floor((track.clientWidth + gap) / step)));
      setFirst(Math.min(count - 1, Math.max(0, Math.round(track.scrollLeft / step))));
    };

    measure();
    track.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      track.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [count]);

  // The native dialog traps focus, closes on Escape and restores focus afterwards.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    dialog.showModal();
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  /** Moves the carousel by one card and wraps around at either end. */
  const slide = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;

    setHovered(null);
    const end = track.scrollWidth - track.clientWidth;
    const step = card.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
    if (direction === 1 && track.scrollLeft >= end - 2) track.scrollTo({ left: 0, behavior: "smooth" });
    else if (direction === -1 && track.scrollLeft <= 2) track.scrollTo({ left: end, behavior: "smooth" });
    else track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const step = (delta: number) =>
    setOpenIndex((index) => (index === null ? index : (index + delta + count) % count));

  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1);
  };

  const reveal = `${REVEAL} ${revealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${manrope.className} relative w-full overflow-hidden bg-[linear-gradient(160deg,#45140C,#6B1D14)] py-8 text-[#1F1412] antialiased`}
    >
      <style>{KEYFRAMES}</style>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-24 lg:px-[100px]">
        {/* Header */}
        <div className={`flex flex-col items-start gap-6 sm:flex-row sm:justify-between ${reveal}`}>
          <div>
            <p className="inline-flex items-center gap-3 text-[15px] font-semibold text-white">
              <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-[#F4A236]" />
              {text.eyebrow}
            </p>
            <h2 id={headingId} className={`${bebasNeue.className} mt-3 text-[clamp(38px,4.4vw,60px)] leading-[1.02] text-white uppercase`}>
              <span className="sm:block">
                {text.headingPrefix}{" "}
                <span className="relative inline-block text-[#F4A236]">
                  {text.headingHighlight}
                  <svg aria-hidden="true" viewBox="0 0 250 20" preserveAspectRatio="none" className="pointer-events-none absolute top-[94%] left-0 h-[0.15em] w-full fill-[#F4A236]">
                    <path d="M2 17C60 8 150 2 242 3c8 0 9 8 1 8C160 9 80 13 4 20c-4 0-5-2-2-3Z" />
                  </svg>
                </span>
              </span>{" "}
              <span className="sm:block">{text.headingSuffix}</span>
            </h2>
            <p className="mt-3 max-w-[520px] text-[16px] leading-[1.65] text-white/85">{text.description}</p>
          </div>
        </div>

        {count === 0 ? null : (
          <div className={`relative mt-6 lg:mt-8 ${reveal}`} style={{ transitionDelay: revealed ? "150ms" : "0ms" }}>
            {/* Padding gives the raised card and its shadow room inside the scroller. */}
            <ul
              ref={trackRef}
              onPointerLeave={() => setHovered(null)}
              className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-4 pb-28 [scrollbar-width:none] lg:gap-6 [&::-webkit-scrollbar]:hidden"
            >
              {photos.map((item, index) => {
                const raised = index === active;

                return (
                  <li
                    key={`${item.title}-${index}`}
                    className="relative aspect-[2/3] w-[82%] shrink-0 snap-start sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-72px)/4)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(index)}
                      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(index)}
                      onFocus={() => setHovered(index)}
                      onBlur={() => setHovered(null)}
                      aria-label={`${text.viewProjectLabel}: ${item.title}`}
                      aria-haspopup="dialog"
                      className="absolute inset-0 block w-full cursor-pointer text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <span className="absolute inset-0 overflow-hidden bg-[#FBF4F0]">
                        <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                          src={item.image as string}
                          alt={item.imageAlt ?? item.title}
                          className={`absolute inset-0 h-full w-full object-cover transition-[scale] duration-700 ${EASE} motion-reduce:transition-none ${raised ? "scale-105" : "scale-100"}`}
                        />
                      </span>

                      {/* Open icon */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#6B1D14] shadow-md transition-[opacity,scale] duration-400 ${EASE} motion-reduce:transition-none ${
                          raised ? "scale-100 opacity-100" : "scale-50 opacity-0"
                        }`}
                      >
                        <Icon path={PATHS.open} />
                      </span>

                      {/* Info panel: rises over the photo and drops just below it */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-[85%] flex min-h-[112px] flex-col items-center justify-center bg-white px-4 py-4 shadow-[0_24px_36px_-18px_rgba(34,9,5,0.52)] transition-[opacity,translate] duration-500 ${EASE} motion-reduce:transition-none ${
                          raised ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-5 opacity-0"
                        }`}
                      >
                        <span className="block text-[10px] font-semibold tracking-[0.14em] text-[#6B1D14] uppercase">{item.tag}</span>
                        <span className={`${bebasNeue.className} mt-1.5 block text-[20px] leading-[1.1] uppercase`}>{item.title}</span>
                        <span className="mt-2.5 block h-[3px] w-8 rounded-full bg-[#F4A236]" />
                        <span className="mt-2.5 block text-[12px] text-[#6B5852]">{text.viewProjectLabel}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Side arrows, centred on the photos */}
            {canScroll ? (
              <>
                <button
                  type="button"
                  onClick={() => slide(-1)}
                  aria-label={text.prevModalLabel}
                  className={`${ARROW} absolute top-[calc(50%-40px)] -left-[72px] -translate-y-1/2 border-[#1F1412]/10 bg-white text-[#6B1D14] shadow-[0_10px_24px_-14px_rgba(34,9,5,0.42)] hover:bg-[#F4A236] hover:text-[#1F1412]`}
                >
                  <Icon path={PATHS.left} />
                </button>
                <button
                  type="button"
                  onClick={() => slide(1)}
                  aria-label={text.nextModalLabel}
                  className={`${ARROW} absolute top-[calc(50%-40px)] -right-[72px] -translate-y-1/2 border-[#1F1412]/10 bg-white text-[#6B1D14] shadow-[0_10px_24px_-14px_rgba(34,9,5,0.42)] hover:bg-[#F4A236] hover:text-[#1F1412]`}
                >
                  <Icon path={PATHS.right} />
                </button>
              </>
            ) : null}
          </div>
        )}
      </div>

      {/* Popup viewer */}
      <dialog
        ref={dialogRef}
        aria-label={current?.title}
        onClose={() => setOpenIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-[#220905]/96 p-0 text-white backdrop:bg-transparent"
      >
        {current && openIndex !== null ? (
          <div className="flex h-full flex-col gap-4 p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <p aria-live="polite" className="text-[14px] text-white/80">
                {openIndex + 1} / {count}
              </p>
              <button type="button" onClick={(e) => { const href = toLestowHref(current.href); dialogRef.current?.close(); setOpenIndex(null); if (href && href.startsWith("#")) { e.preventDefault(); const el = document.getElementById(href.slice(1)); if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50); } }} aria-label={text.closeModalLabel} className={VIEWER_BUTTON}>
                <Icon path={PATHS.close} />
              </button>
            </div>

            {/* Swipe to change photo. Clicking the dark area closes the viewer. */}
            <div
              onClick={(event) => {
                if (event.target === event.currentTarget) dialogRef.current?.close();
              }}
              onPointerDown={(event) => {
                swipeStart.current = event.clientX;
              }}
              onPointerUp={onPointerUp}
              onPointerCancel={() => {
                swipeStart.current = null;
              }}
              className="flex min-h-0 flex-1 touch-pan-y items-center justify-center select-none"
            >
              <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                key={current.image}
                src={current.image as string}
                alt={current.imageAlt ?? current.title}
                width={1600}
                height={1200}
                draggable={false}
                className="h-auto max-h-full w-auto max-w-full object-contain motion-safe:animate-[ed-gallery-pop_0.45s_cubic-bezier(0.22,1,0.36,1)]"
              />
            </div>

            <div className="flex items-center justify-center gap-3 sm:gap-6">
              <button type="button" onClick={() => step(-1)} aria-label={text.prevModalLabel} className={VIEWER_BUTTON}>
                <Icon path={PATHS.left} />
              </button>
              <div className="min-w-0 max-w-[560px] flex-1 text-center">
                <p className={`${bebasNeue.className} text-[26px] leading-[1.1] uppercase`}>{current.title}</p>
                <p className="mt-1 text-[14px] leading-[1.55] text-white/75 [@media(max-height:600px)]:hidden">{current.description}</p>
                <a
                  href={toLestowHref(current.href)}
                  onClick={() => dialogRef.current?.close()}
                  className="mt-3 inline-flex min-h-11 items-center rounded-full bg-[#F4A236] px-6 text-[13px] font-semibold text-[#1F1412] transition-colors hover:bg-[#FFB347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {current.linkText}
                </a>
              </div>
              <button type="button" onClick={() => step(1)} aria-label={text.nextModalLabel} className={VIEWER_BUTTON}>
                <Icon path={PATHS.right} />
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}

(EmberDashGallery1 as typeof EmberDashGallery1 & { editorFields: readonly string[] }).editorFields = ["eyebrow","headingPrefix","headingHighlight","headingSuffix","description","viewProjectLabel","closeModalLabel","prevModalLabel","nextModalLabel","secondaryButton","secondaryButtonHref","items"];
