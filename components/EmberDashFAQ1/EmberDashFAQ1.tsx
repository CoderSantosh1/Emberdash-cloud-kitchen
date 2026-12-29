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

const PACK_DEFAULTS = {"eyebrow":"Delivery FAQ","headingPrefix":"Everything Before Your","headingHighlight":"First","headingSuffix":"Order","description":"Quick answers on delivery speed, multi-kitchen carts, packaging, allergens, and group catering.","items":[{"id":"faq-speed","question":"How fast do orders arrive, and how do you keep food hot?","answer":"Most orders hit your doorstep in 22 to 28 minutes. Every dish is packed in vented, double-walled kraft cartons or separate broth cups and dispatched inside insulated thermal bags so crusts stay crisp and bowls stay piping hot."},{"id":"faq-multi-kitchen","question":"Can I mix dishes from different kitchens in one order?","answer":"Yes! All six EmberDash kitchen concepts operate under one roof with synchronized firing times, so your smash burger, ramen bowl, and wood-fired flatbread all leave the kitchen together in a single delivery."},{"id":"faq-dietary","question":"Do you offer vegetarian, vegan, or allergy-friendly meals?","answer":"Absolutely. Every kitchen clearly marks vegetarian, vegan, dairy-free, and high-protein dishes. We maintain separate prep zones and clearly list allergens when you note dietary needs in your order."},{"id":"faq-hours","question":"What are your daily opening and late-night delivery hours?","answer":"EmberDash delivers 7 days a week from 11:00 AM to 11:30 PM. Selected smash burgers, loaded wraps, and dessert boxes stay open for late-night orders every Friday and Saturday."},{"id":"faq-catering","question":"Can I pre-order party boxes or recurring office lunches?","answer":"Yes! We serve startups, studios, birthdays, and house gatherings for 10 to 150+ guests with custom multi-cuisine platters, GST invoicing, labeled eco boxes, and scheduled delivery windows."},{"id":"faq-packaging","question":"Is your packaging eco-friendly and microwave-safe?","answer":"All bowls, wrap sleeves, and catering trays use FSC-certified recyclable kraft board with plant-based liners. Everything except our foil-lined crisp vents is safe for quick reheating."},{"id":"faq-hygiene","question":"What food safety and kitchen hygiene standards do you follow?","answer":"Our flagship kitchen is FSSAI-certified with digital temperature checks, daily supplier audits, color-coded prep stations, RO-filtered cooking water, and tamper-evident seal stickers on every bag."}],"supportTitle":"Still have a question?","supportDescription":"Tell us your cravings, pin code, or event size—our kitchen desk replies fast.","supportButton":"Message Our Kitchen","supportButtonHref":"/#contact"};

import { useEffect, useId, useRef, useState } from "react";



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;

function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className={`h-5 w-5 transition-transform duration-500 ${EASE} motion-reduce:transition-none ${open ? "rotate-45" : "rotate-0"}`}
    >
      <path d="M10 4v12M4 10h12" />
    </svg>
  );
}

export default function EmberDashFAQ1({ data }: { data?: any }) {
  ensureEmberDashTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [openId, setOpenId] = useState<string | null>(data.items?.[0]?.id || "faq-0");
  const baseId = useId();
  const headingId = `${baseId}-heading`;

  const reveal = (delay: number) => ({
    className: `${REVEAL} ${inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`,
    style: { transitionDelay: inView ? `${delay}ms` : "0ms" },
  });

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

  const heading = reveal(0);
  const support = reveal(220);

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${manrope.className} relative w-full overflow-hidden bg-[linear-gradient(160deg,#45140C,#6B1D14)] py-8 antialiased`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
          <div className="min-w-0">
            <div className={heading.className} style={heading.style}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[14px] font-medium text-white">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F4A236]" />
                {data.eyebrow}
              </span>
              <h2
                id={headingId}
                className={`${bricolage.className} mt-5 text-[clamp(32px,5vw,52px)] leading-[1.1] tracking-[-0.02em] text-white`}
              >
                <span data-editor-inline-format-key="headingPrefix">{data.headingPrefix}</span>{" "}
                <span className="relative inline-block text-[#F4A236] italic">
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
              <p className="mt-5 max-w-[460px] text-[16px] leading-[1.6] text-white/85 sm:text-[17px]">{data.description}</p>
            </div>

            <div
              className={`relative mt-10 hidden overflow-hidden rounded-[28px] bg-white p-8 text-[#1F1412] shadow-[0_24px_60px_rgba(34,9,5,0.3)] lg:block ${support.className}`}
              style={support.style}
            >
              <div aria-hidden="true" className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#6B1D14]/5" />
              <div aria-hidden="true" className="absolute -bottom-20 -left-12 h-44 w-44 rounded-full bg-[#F4A236]/20" />
              <div className="relative">
                <h3 className={`${bricolage.className} text-[24px] leading-[1.25]`}>{data.supportTitle}</h3>
                <p className="mt-3 max-w-[340px] text-[15px] leading-[1.6] text-slate-600">{data.supportDescription}</p>
                <a
                  href={toLestowHref(data.supportButtonHref)}
                  className={`group mt-6 inline-flex h-14 items-center gap-5 rounded-full bg-[#F4A236] px-7 text-[15px] font-medium text-[#1F1412] shadow-[0_10px_24px_rgba(34,9,5,0.22)] transition-[translate,background-color,box-shadow] duration-300 ${EASE} hover:-translate-y-0.5 hover:bg-[#FFB347] hover:shadow-[0_14px_30px_rgba(34,9,5,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A2318] motion-reduce:transition-none`}
                >
                  <span className="whitespace-nowrap">{data.supportButton}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-[16px] w-[18px] shrink-0 transition-transform duration-300 ${EASE} group-hover:translate-x-1`}
                  >
                    <path d="M2 9h16M11 2l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <ul className="flex min-w-0 flex-col gap-4">
            {data.items.map((item, index) => {
              const itemId = item.id || `faq-${index}`;
              const open = openId === itemId;
              const row = reveal(160 + index * 80);
              const buttonId = `${baseId}-${itemId}-button`;
              const panelId = `${baseId}-${itemId}-panel`;

              return (
                <li key={itemId} className={row.className} style={row.style}>
                  <div
                    className={`rounded-[24px] border-2 bg-white transition-[border-color,box-shadow] duration-500 ${EASE} motion-reduce:transition-none ${
                      open
                        ? "border-[#F4A236] shadow-[0_20px_44px_rgba(34,9,5,0.3)]"
                        : "border-transparent hover:border-[#F4A236]/70"
                    }`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenId(open ? null : itemId)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-5 rounded-[24px] px-6 py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#7A2318] sm:px-7 sm:py-6"
                      >
                        <span className="text-[17px] leading-[1.45] font-medium text-[#1F1412] sm:text-[18px]">{item.question}</span>
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[background-color,color] duration-300 motion-reduce:transition-none ${
                            open ? "bg-[#7A2318] text-white" : "bg-[#FDF2EC] text-[#7A2318] group-hover:bg-[#F7DACE]"
                          }`}
                        >
                          <PlusIcon open={open} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows] duration-500 ${EASE} motion-reduce:transition-none ${
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={`px-6 pb-6 text-[16px] leading-[1.7] text-slate-600 transition-[opacity,translate] duration-500 ${EASE} motion-reduce:transition-none sm:px-7 sm:pb-7 ${
                            open ? "translate-y-0 opacity-100 delay-100" : "-translate-y-1 opacity-0"
                          }`}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div
            className={`relative overflow-hidden rounded-[28px] bg-white p-7 text-[#1F1412] shadow-[0_24px_60px_rgba(34,9,5,0.3)] sm:p-8 lg:hidden ${support.className}`}
            style={support.style}
          >
            <div aria-hidden="true" className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#6B1D14]/5" />
            <div className="relative">
              <h3 className={`${bricolage.className} text-[22px] leading-[1.25] sm:text-[24px]`}>{data.supportTitle}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-slate-600">{data.supportDescription}</p>
              <a
                href={toLestowHref(data.supportButtonHref)}
                className={`mt-6 inline-flex h-14 items-center rounded-full bg-[#F4A236] px-7 text-[15px] font-medium text-[#1F1412] shadow-[0_10px_24px_rgba(34,9,5,0.22)] transition-[translate,background-color] duration-300 ${EASE} hover:-translate-y-0.5 hover:bg-[#FFB347] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A2318] motion-reduce:transition-none`}
              >
                {data.supportButton}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

(EmberDashFAQ1 as typeof EmberDashFAQ1 & { editorFields: readonly string[] }).editorFields = ["eyebrow","headingPrefix","headingHighlight","headingSuffix","description","items","supportTitle","supportDescription","supportButton","supportButtonHref"];

(EmberDashFAQ1 as any).manageableFields = ["items"];
