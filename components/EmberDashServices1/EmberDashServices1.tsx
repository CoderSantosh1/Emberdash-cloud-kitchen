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

const PACK_DEFAULTS = {"eyebrow":"Our Cloud Kitchens","headingPrefix":"Six Signature","headingHighlight":"Kitchens","headingSuffix":"Under One Roof","description":"Mix and match fire-grilled bowls, artisan wraps, smash burgers, ramen, and sourdough flatbreads in one effortless order—all arriving together, piping hot.","items":[{"icon":"bowls","tag":"Most Popular","featured":true,"title":"Fire-Grilled Rice Bowls","description":"Char-grilled spiced paneer or herb chicken over aromatic jasmine rice with roasted corn, avocado, crisp veggies, and saffron aioli.","points":["Customizable spice & grain base","Packed hot in recyclable kraft bowls"],"linkText":"Order Rice Bowls","href":"/#contact","image":"assets/service-1.webp","imageAlt":"Colorful fire-grilled protein rice bowl with fresh vegetables, corn, herbs, and boiled eggs in a kraft delivery bowl","detail":"20–25 min · High protein"},{"icon":"wraps","tag":"Best Seller","title":"Artisan Loaded Wraps","description":"Flaky griddled flatbreads stuffed with smoky fillings, pickled slaw, crisp greens, and house-whisked chipotle crema.","points":["Toasted fresh to stay crisp in transit","Pair with spiced fries & cold brew"],"linkText":"Order Loaded Wraps","href":"/#contact","image":"assets/service-2.webp","imageAlt":"Two artisan toasted wraps halved showing vibrant filling, fresh herbs, purple slaw, and spices","detail":"18–22 min · Crispy finish"},{"icon":"burgers","tag":"Late Night Hit","title":"Smash Burgers & Brioche","description":"Seared double-stack patties with lacy caramelized edges, aged cheddar, house pickles, and smoky ember sauce on toasted brioche.","points":["Zero-soggy vented burger cartons","Available daily until 11:30 PM"],"linkText":"Order Smash Burgers","href":"/#contact","image":"assets/service-3.webp","imageAlt":"Double gourmet smash burger on golden toasted brioche bun with melted cheddar, pickles, and signature sauce","detail":"20–25 min · Aged cheddar"},{"icon":"noodles","tag":"Spicy Pick","title":"Wok Asian Bowls & Ramen","description":"Slow-simmered savory broth ramen and smoky wok-tossed noodles with crisp greens, soft-boiled eggs, sesame, and roasted chili oil.","points":["Broth & noodles sealed separately","Freshly hand-pulled noodle texture"],"linkText":"Order Asian Bowls","href":"/#contact","image":"assets/service-4.webp","imageAlt":"Steaming Asian ramen noodle bowl garnished with prawns, soft-boiled eggs, snow peas, and black sesame","detail":"22–28 min · Chili garlic"},{"icon":"flatbread","tag":"Chef's Choice","title":"Wood-Fired Flatbreads","description":"Naturally fermented blistered sourdough crusts topped with crushed San Marzano tomatoes, fresh mozzarella, and aromatic basil.","points":["48-hour cold-proofed artisan dough","Corrugated heat-lock pizza boxes"],"linkText":"Order Flatbreads","href":"/#contact","image":"assets/service-5.webp","imageAlt":"Wood-fired blistered sourdough margherita flatbread pizza topped with melted mozzarella and fresh basil","detail":"25–30 min · Sourdough crust"},{"icon":"party","tag":"Group Bundles","title":"Party Boxes & Catering","description":"Curated multi-cuisine spreads with hot chafing trays, dips, wraps, sliders, and desserts tailored for office lunches and house parties.","points":["Serves 10 to 150+ guests effortlessly","GST billing & scheduled drop-offs"],"linkText":"Plan Group Order","href":"/#contact","image":"assets/service-6.webp","imageAlt":"Polished catering chafing platters filled with freshly prepared hot dishes arranged for group dining","detail":"10–150 guests · Hot setup"}],"ctaHeading":"Planning a team lunch, watch party, or weekend feast?","ctaDescription":"Get 20% off your first combo order or request a custom group menu tailored to your guests.","ctaButton":"Order Combo Box","ctaButtonHref":"/#contact","ctaSecondaryButton":"Browse Full Menu","ctaSecondaryButtonHref":"/#gallery"};

import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-700 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;
const HOVER = "[@media(hover:hover)]";
const QUOTE_LABEL = "Order dish";

/*
 * Panel switching.
 * Every service panel sits in the same grid cell. The selected one "rolls on" over the
 * previous one with a left-to-right clip-path wipe. A panel that is switched off keeps its
 * open clip and visibility for 800ms (longer than the 700ms wipe) so the incoming panel
 * always covers it, then it closes instantly and drops out of the tab order.
 */
const WIPE_ON =
  "[clip-path:inset(0_0_0_0)] [transition:clip-path_700ms_cubic-bezier(0.65,0,0.35,1)] motion-reduce:[transition:none]";
const WIPE_OFF =
  "[clip-path:inset(0_100%_0_0)] [transition:clip-path_0s_linear_800ms] motion-reduce:[transition:none]";
const PANEL_ON =
  "visible grid-rows-[1fr] lg:z-10 [transition:grid-template-rows_500ms_cubic-bezier(0.22,1,0.36,1),visibility_0s] motion-reduce:[transition:none]";
const PANEL_OFF =
  "invisible grid-rows-[0fr] lg:z-0 [transition:grid-template-rows_500ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_800ms] motion-reduce:[transition:none]";

interface Swatch {
  /** The paint colour. Used for the panel, the row chip and the glow. */
  base: string;
}

const SWATCHES: Swatch[] = [
  { base: "#6B1D14" },
  { base: "#B45309" },
  { base: "#1E3A5F" },
  { base: "#7A341A" },
  { base: "#8C2342" },
  { base: "#3D4F2E" },
];

/**
 * Painting facts for each service type, shown as small chips on the colour panel.
 * Separate facts with "·". To override one, add a `detail: "..."` string to a service
 * in content.json.
 */
const SERVICE_DETAIL: Record<string, string> = {
  bowls: "20–25 min · High protein",
  wraps: "18–22 min · Crispy finish",
  burgers: "20–25 min · Aged cheddar",
  noodles: "22–28 min · Chili garlic",
  flatbread: "25–30 min · Sourdough crust",
  party: "10–150 guests · Hot setup",
};

function IconSvg({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      {children}
    </svg>
  );
}

function InteriorIcon() {
  return (
    <IconSvg>
      <rect x="4" y="4" width="13" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M17 6.5h2.2a1.3 1.3 0 0 1 1.3 1.3v2.4a1.3 1.3 0 0 1-1.3 1.3H11.8a1.3 1.3 0 0 0-1.3 1.3V15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="8.5" y="15" width="4" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
    </IconSvg>
  );
}

function ExteriorIcon() {
  return (
    <IconSvg>
      <path
        d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </IconSvg>
  );
}

function CommercialIcon() {
  return (
    <IconSvg>
      <path
        d="M4 21V5a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 14 5v16M14 9.5h4.5A1.5 1.5 0 0 1 20 11v10M2.5 21h19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 7.5h3M7.5 11.5h3M7.5 15.5h3M16.5 13.5h1M16.5 17h1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </IconSvg>
  );
}

function CabinetIcon() {
  return (
    <IconSvg>
      <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 4v16M9 10.5v3M15 10.5v3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </IconSvg>
  );
}

function ColorIcon() {
  return (
    <IconSvg>
      <path
        d="M7 4h6a1.5 1.5 0 0 1 1.5 1.5v13A2.5 2.5 0 0 1 12 21H7a1.5 1.5 0 0 1-1.5-1.5v-14A1.5 1.5 0 0 1 7 4Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M14.5 7.5 18.8 10a1.5 1.5 0 0 1 .5 2l-4.8 8.2M5.5 10h9M5.5 15h9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="18" r="1" fill="currentColor" />
    </IconSvg>
  );
}

function TextureIcon() {
  return (
    <IconSvg>
      <path
        d="m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 19.5c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </IconSvg>
  );
}

function BowlIcon() {
  return (
    <IconSvg>
      <path d="M4 12h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 7c0-1.5 1-2 1-3M12 7c0-1.5 1-2 1-3M15 7c0-1.5 1-2 1-3M3 12h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </IconSvg>
  );
}
function WrapIcon() {
  return (
    <IconSvg>
      <rect x="4" y="7" width="16" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 12h16M10 12v2.5M14 12v2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </IconSvg>
  );
}
function BurgerIcon() {
  return (
    <IconSvg>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M3 20c1.5-2.5 4-4.2 7-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </IconSvg>
  );
}
function NoodleIcon() {
  return (
    <IconSvg>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 8v8M8.5 12h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </IconSvg>
  );
}
function FlatbreadIcon() {
  return (
    <IconSvg>
      <path d="M5 10h14l-1.2 8.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 10Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M3.5 10h17M9 6.5c0-1.5 1-2 1-3M12 6.5c0-1.5 1-2 1-3M15 6.5c0-1.5 1-2 1-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </IconSvg>
  );
}
function PartyIcon() {
  return (
    <IconSvg>
      <circle cx="9" cy="8" r="2.8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16.5" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M14.5 19c.2-2.2 1.8-3.8 4-3.8 1 0 1.8.3 2.5.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </IconSvg>
  );
}
const SERVICE_ICONS: Record<string, () => ReactNode> = {
  bowls: BowlIcon,
  wraps: WrapIcon,
  burgers: BurgerIcon,
  noodles: NoodleIcon,
  flatbread: FlatbreadIcon,
  party: PartyIcon,
  homestyle: BowlIcon,
  corporate: WrapIcon,
  diet: BurgerIcon,
  satvik: NoodleIcon,
  weekend: FlatbreadIcon,
  catering: PartyIcon,
};

function Chevron({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

/**
 * A wall being rolled in the service colour. The last stripe and the roller
 * travel up together when the panel opens.
 */
function PaintedWall({ color, id, open }: { color: string; id: string; open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 260"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        {/* Roughens the edges so they read as wet paint. */}
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09 0.035" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g fill={color} filter={`url(#${id})`}>
        <path d="M-30-30H196V290H-30Z" />
        <rect x="186" y="-30" width="94" height="320" />
        <rect x="270" y="34" width="86" height="260" rx="8" />
      </g>

      {/* Soft seams between roller passes */}
      <path d="M96-10V270M188-10V270M274 40V270" stroke="#fff" strokeOpacity="0.14" strokeWidth="5" />

      <g
        className={`motion-reduce:[transform:none] motion-reduce:[transition:none] ${
          open
            ? "[transform:translateY(0px)] [transition:transform_1100ms_cubic-bezier(0.22,1,0.36,1)_350ms]"
            : "[transform:translateY(120px)] [transition:transform_0s_linear_800ms]"
        }`}
      >
        <rect x="346" y="92" width="86" height="300" fill={color} filter={`url(#${id})`} />

        {/* Paint roller */}
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M438 86H456V120L389 138V164" stroke="#1F1412" strokeWidth="6" />
          <path d="M389 164V230" stroke="#1F1412" strokeWidth="16" />
          <rect x="336" y="68" width="104" height="36" rx="14" fill={color} />
          <rect x="336" y="68" width="104" height="36" rx="14" fill="#000" fillOpacity="0.14" />
          <path d="M350 77H426" stroke="#fff" strokeOpacity="0.5" strokeWidth="5" />
        </g>
      </g>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
    >
      <path d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  );
}

/** Flips to `true` once the element scrolls into view, and stays there. */
function useReveal<T extends Element>(threshold: number) {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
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
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, revealed] as const;
}

export default function EmberDashServices1({ data }: { data?: any }) {
  ensureEmberDashTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const count = data.items.length;
  const featuredIndex = data.items.findIndex((item) => item.featured);
  const startIndex =
    featuredIndex >= 0 ? featuredIndex : Math.min(2, Math.max(count - 1, 0));

  const [sectionRef, revealed] = useReveal<HTMLElement>(0.12);
  const [active, setActive] = useState<number | null>(startIndex);
  const [interacted, setInteracted] = useState(false);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const headingId = `${baseId}-heading`;

  if (count === 0) return null;

  const select = (index: number) => {
    if (index === active) {
      if (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches) {
        return;
      }
      setInteracted(true);
      setActive(null);
      return;
    }
    setInteracted(true);
    setActive(index);
  };

  const onRowKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const targets: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    rowRefs.current[(targets[event.key] + count) % count]?.focus();
  };

  const reveal = (on: boolean, delay: number) => ({
    className: `${REVEAL} ${on ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`,
    style: { transitionDelay: on ? `${delay}ms` : "0ms" },
  });

  const header = reveal(revealed, 60);
  const list = reveal(revealed, 260);

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${bodySans.className} relative w-full overflow-hidden bg-white antialiased`}
    >
      <div className="relative mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-[clamp(40px,4.78vw,61px)]">
        {/* Header: heading on the left, intro on the right */}
        <div
          style={header.style}
          className={`grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-16 ${header.className}`}
        >
          <div>
            <span className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#6B1D14]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F4A236]" />
              {data.eyebrow}
            </span>

            <h2
              id={headingId}
              className="mt-4 max-w-[760px] text-balance text-[clamp(34px,4.4vw,56px)] leading-[1.05] font-medium tracking-[-0.03em] text-[#1F1412]"
            >
              {data.headingPrefix}{" "}
              <span className="relative inline-block text-[#6B1D14]">
                {data.headingHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 250 20"
                  preserveAspectRatio="none"
                  fill="none"
                  className={`pointer-events-none absolute top-[88%] left-[2%] h-[0.15em] w-[96%] transition-[clip-path] duration-700 ${EASE} motion-reduce:[clip-path:inset(0_0_0_0)] motion-reduce:transition-none ${
                    revealed
                      ? "[clip-path:inset(0_0_0_0)]"
                      : "[clip-path:inset(0_100%_0_0)]"
                  }`}
                  style={{ transitionDelay: revealed ? "500ms" : "0ms" }}
                >
                  <path
                    d="M2 17C60 8 150 2 242 3c8 0 9 8 1 8C160 9 80 13 4 20c-4 0-5-2-2-3Z"
                    fill="#F4A236"
                  />
                </svg>
              </span>{" "}
              {data.headingSuffix}
            </h2>
          </div>

          <p className="max-w-[460px] text-[16px] leading-[1.65] text-[#6B5852] sm:text-[17px] lg:justify-self-end lg:pb-2">
            {data.description}
          </p>
        </div>

        {/*
          Services: a list on the left, one large colour panel on the right.
          Below `lg` it becomes an accordion and each panel opens under its own row.
        */}
        <div
          style={{ ...list.style, "--rows": `repeat(${count}, auto) 1fr` } as CSSProperties}
          className={`mt-12 grid gap-2.5 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-10 lg:gap-y-2 lg:[grid-template-rows:var(--rows)] ${list.className}`}
        >
          {data.items.map((service, index) => {
            const swatch = SWATCHES[index % SWATCHES.length];
            const Icon = SERVICE_ICONS[service.icon] ?? BowlIcon;
            const media = service as typeof service & {
              image?: string;
              imageAlt?: string;
              detail?: string;
            };
            const detail = media.detail ?? SERVICE_DETAIL[service.icon];
            const facts = detail
              ? detail.split("·").map((fact) => fact.trim()).filter(Boolean)
              : [];
            const isActive = active === index;
            const isDesktopFallback = active === null && index === startIndex;
            const open = (isActive || isDesktopFallback) && revealed;
            const rowId = `${baseId}-row-${index}`;
            const panelId = `${baseId}-panel-${index}`;

            return (
              <div
                key={`${service.title}-${index}`}
                className={`rounded-[22px] transition-[background-color,box-shadow] duration-500 motion-reduce:transition-none lg:contents ${
                  isActive
                    ? "bg-white shadow-[0_18px_40px_-26px_rgba(31,20,18,0.26)]"
                    : "bg-white/55"
                }`}
              >
                <button
                  ref={(node) => {
                    rowRefs.current[index] = node;
                  }}
                  id={rowId}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onRowKeyDown(event, index)}
                  className={`flex min-h-[72px] w-full cursor-pointer items-center gap-4 rounded-[22px] px-4 py-3 text-left transition-[background-color,box-shadow] duration-300 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D14] lg:col-start-1 ${
                    isActive
                      ? "lg:bg-white lg:shadow-[0_18px_40px_-26px_rgba(31,20,18,0.26)]"
                      : `${HOVER}:hover:bg-white/70`
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] text-white"
                    style={{ backgroundColor: swatch.base }}
                  >
                    <Icon />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-[19px] leading-tight font-medium tracking-[-0.01em] text-[#1F1412] sm:text-[21px]">
                      {service.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[14px] text-[#6B5852]">
                      {service.tag}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[rotate,background-color,color] duration-300 motion-reduce:transition-none ${
                      isActive
                        ? "rotate-90 bg-[#1F1412] text-white lg:rotate-0"
                        : "text-[#1F1412]/50"
                    }`}
                  >
                    <Chevron />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="group"
                  aria-labelledby={rowId}
                  style={{ gridRow: "1 / -1" }}
                  className={`grid lg:col-start-2 lg:grid-rows-[1fr] ${
                    isActive
                      ? PANEL_ON
                      : isDesktopFallback
                        ? `${PANEL_OFF} lg:grid-rows-[1fr]`
                        : PANEL_OFF
                  }`}
                >
                  <div className="min-h-0 overflow-hidden lg:h-full lg:overflow-visible">
                    <div className="px-2 pb-2 lg:h-full lg:p-0">
                      <article
                        className={`relative flex flex-col overflow-hidden rounded-[22px] border border-[#1F1412]/10 bg-white p-2 lg:h-full lg:rounded-[28px] lg:p-2.5 ${
                          open ? WIPE_ON : WIPE_OFF
                        }`}
                        style={open && !interacted ? { transitionDelay: "450ms" } : undefined}
                      >
                        {/* Visual: your photo if the service has one, otherwise a painted wall */}
                        <div
                          className="relative min-h-[170px] flex-1 overflow-hidden rounded-[16px] lg:min-h-[220px] lg:rounded-[20px]"
                          style={{ backgroundColor: `color-mix(in srgb, ${swatch.base} 14%, white)` }}
                        >
                          {media.image ? (
                            <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                              src={media.image}
                              alt={media.imageAlt ?? ""}
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          ) : (
                            <PaintedWall color={swatch.base} id={`${panelId}-rough`} open={open} />
                          )}

                          <span
                            aria-hidden="true"
                            className="absolute top-3 left-3 hidden h-12 w-12 items-center justify-center rounded-[14px] bg-white shadow-[0_10px_22px_-10px_rgba(31,20,18,0.35)] lg:top-4 lg:left-4 lg:flex"
                            style={{ color: swatch.base }}
                          >
                            <Icon />
                          </span>
                        </div>

                        {/* Details: what it is, key facts and what to do next */}
                        <div className="px-3 pt-4 pb-2 lg:px-5 lg:pt-5 lg:pb-3">
                          <h3 className="hidden text-[clamp(24px,2.3vw,30px)] leading-[1.1] font-medium tracking-[-0.02em] text-[#1F1412] lg:block">
                            {service.title}
                          </h3>
                          <p className="text-[15.5px] leading-[1.6] text-[#6B5852] lg:mt-2 lg:max-w-[52ch]">
                            {service.description}
                          </p>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F1412]/10 pt-4">
                            {facts.length > 0 && (
                              <ul className="flex flex-col gap-1.5">
                                {facts.map((fact) => (
                                  <li
                                    key={fact}
                                    className="flex items-center gap-2 text-[14px] font-medium text-[#1F1412]"
                                  >
                                    <span
                                      className="flex h-5 w-5 items-center justify-center rounded-full text-white"
                                      style={{ backgroundColor: swatch.base }}
                                    >
                                      <CheckIcon />
                                    </span>
                                    {fact}
                                  </li>
                                ))}
                              </ul>
                            )}

                            <a
                              href={toLestowHref(service.href)}
                              aria-label={`${QUOTE_LABEL}: ${service.title}`}
                              className={`group/link inline-flex min-h-[48px] w-full items-center justify-between gap-3 sm:ml-auto sm:w-auto rounded-full bg-[#F4A236] pr-2 pl-6 text-[15px] font-medium text-[#1F1412] transition-[background-color,scale] duration-300 ${EASE} motion-reduce:transition-none active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D14] ${HOVER}:hover:bg-[#FFB347]`}
                            >
                              <span>{QUOTE_LABEL}</span>
                              <span
                                className={`flex h-8 w-8 items-center justify-center rounded-full bg-[#1F1412] text-white transition-transform duration-300 ${EASE} motion-reduce:transition-none ${HOVER}:group-hover/link:translate-x-0.5`}
                              >
                                <Chevron />
                              </span>
                            </a>
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

(EmberDashServices1 as typeof EmberDashServices1 & { editorFields: readonly string[] }).editorFields = ["eyebrow","headingPrefix","headingHighlight","headingSuffix","description","items","ctaHeading","ctaDescription","ctaButton","ctaButtonHref","ctaSecondaryButton","ctaSecondaryButtonHref"];
