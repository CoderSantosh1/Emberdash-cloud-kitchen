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

const PACK_DEFAULTS = {"eyebrow":"Order & Catering","headingPrefix":"Craving Something","headingHighlight":"Fresh","headingSuffix":"Tonight?","description":"Share your favorite dishes, delivery area, or group event details. Our kitchen desk will confirm your order, combo pricing, and exact delivery window right away.","info":[{"icon":"phone","label":"Order or WhatsApp","value":"+91 98450 77210","href":"tel:+919845077210"},{"icon":"mail","label":"Email our kitchen","value":"orders@emberdash.in","href":"mailto:orders@emberdash.in"},{"icon":"pin","label":"Flagship cloud kitchen","value":"18 Flamehouse Lane, Koramangala"},{"icon":"clock","label":"Delivery hours","value":"Mon – Sun, 11:00 AM – 11:30 PM"}],"badge":"20% off your first combo order","form":{"title":"Start Your Order or Catering Request","subtitle":"Tell us what you are craving and we will share live menu links and combo savings.","fields":{"name":{"label":"Full name","placeholder":"Your name"},"email":{"label":"Email address","placeholder":"you@example.com"},"phone":{"label":"Phone / WhatsApp","placeholder":"+91 98XXX XXXXX"},"service":{"label":"Preferred kitchen","placeholder":"Select a kitchen","options":["Fire-Grilled Rice Bowls","Artisan Loaded Wraps","Smash Burgers & Brioche","Wok Asian Bowls & Ramen","Wood-Fired Flatbreads","Party Boxes & Catering"]},"message":{"label":"Order details & area","placeholder":"Delivery neighborhood, spice level, preferred time, or guest count for catering…"}},"submit":"Send Order Request","sending":"Sending…","privacyNote":"We only use your details to confirm your order and delivery slot.","errors":{"required":"This field is required.","email":"Enter a valid email address.","submit":"Something went wrong while sending. Please try again."},"success":{"title":"Order request received!","description":"Our EmberDash kitchen desk will reach out shortly with confirmation and your hot delivery ETA.","button":"Send another request"}}};

import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";



const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const REVEAL = `transition-[opacity,translate] duration-800 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const EMPTY_VALUES: ContactFormValues = { name: "", email: "", phone: "", service: "", message: "" };

function IconSvg({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
    >
      {children}
    </svg>
  );
}

function PhoneIcon() {
  return (
    <IconSvg>
      <path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6A19.790 19.790 0 0 1 2.120 4.180 2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.130.960.360 1.900.700 2.810a2 2 0 0 1-.450 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.450c.910.340 1.850.570 2.810.700A2 2 0 0 1 22 16.920Z" />
    </IconSvg>
  );
}

function MailIcon() {
  return (
    <IconSvg>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </IconSvg>
  );
}

function PinIcon() {
  return (
    <IconSvg>
      <path d="M12 21s-7-6.200-7-11a7 7 0 1 1 14 0c0 4.800-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.500" />
    </IconSvg>
  );
}

function ClockIcon() {
  return (
    <IconSvg>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </IconSvg>
  );
}

const INFO_ICONS: Record<string, () => ReactNode> = {
  phone: PhoneIcon,
  mail: MailIcon,
  pin: PinIcon,
  clock: ClockIcon,
};

function inputClass(hasError: boolean, textColor = "text-[#1F1412]") {
  return `w-full rounded-2xl border-2 bg-[#FDF9F6] px-5 text-[16px] ${textColor} placeholder:text-slate-400 transition-[border-color,box-shadow,background-color] duration-300 focus:bg-white focus:outline-none motion-reduce:transition-none ${
    hasError
      ? "border-[#E5484D] focus:border-[#E5484D] focus:shadow-[0_0_0_4px_rgba(229,72,77,0.35)]"
      : "border-[#EFE0D7] focus:border-[#F4A236] focus:shadow-[0_0_0_4px_rgba(244,162,54,0.35)]"
  }`;
}

export default function EmberDashContact1({ data, onSubmit }: { data?: any; onSubmit?: (values: ContactFormValues) => Promise<void> }) {
  ensureEmberDashTheme();
  data = normalize(mergePackContent(data, PACK_DEFAULTS));
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [inView, setInView] = useState(false);
  const [values, setValues] = useState<ContactFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const baseId = useId();
  const headingId = `${baseId}-heading`;
  const form = data.form;
  const sent = status === "sent";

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

  const handleChange =
    (field: keyof ContactFormValues) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
      if (status === "error") setStatus("idle");
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const next: FieldErrors = {};
    if (!values.name.trim()) next.name = form.errors.required;
    if (!values.email.trim()) next.email = form.errors.required;
    else if (!EMAIL_PATTERN.test(values.email.trim())) next.email = form.errors.email;
    if (!values.message.trim()) next.message = form.errors.required;

    setErrors(next);

    if (Object.keys(next).length > 0) {
      window.requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      });
      return;
    }

    setStatus("sending");

    try {
      if (onSubmit) await onSubmit(values);
      else await new Promise((resolve) => window.setTimeout(resolve, 900));
      setValues(EMPTY_VALUES);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const heading = reveal(0);
  const badge = reveal(120 + data.info.length * 90 + 120);
  const card = reveal(200);

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${manrope.className} relative w-full overflow-hidden bg-white py-8 antialiased`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-24 h-[420px] w-[420px] rounded-full bg-[#6B1D14]/5" />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
          <div className="min-w-0">
            <div className={heading.className} style={heading.style}>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FDF2EC] px-4 py-2 text-[14px] font-medium text-[#7A2318]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#7A2318]" />
                {data.eyebrow}
              </span>
              <h2
                id={headingId}
                className={`${bricolage.className} mt-5 text-[clamp(34px,5vw,56px)] leading-[1.1] tracking-[-0.02em] text-[#1F1412]`}
              >
                {data.headingPrefix}{" "}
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
                {data.headingSuffix}
              </h2>
              <p className="mt-5 max-w-[480px] text-[16px] leading-[1.6] text-slate-600 sm:text-[17px]">{data.description}</p>
            </div>

            <ul className="mt-10 flex flex-col gap-5">
              {data.info.map((item, index) => {
                const customIconName = !INFO_ICONS[item.icon] ? resolveWebsiteIconName(String(item.icon || ""), "") : "";
                const Icon = INFO_ICONS[item.icon] ?? PhoneIcon;
                const row = reveal(120 + index * 90);
                const body = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FDF2EC] p-3 text-[#7A2318] transition-[background-color,color,scale] duration-300 group-hover:scale-105 group-hover:bg-[#F4A236] group-hover:text-[#1F1412] motion-reduce:transition-none">
                      <Icon />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13.5px] text-slate-500">{item.label}</span>
                      <span className="block text-[17px] font-medium text-[#1F1412]">{item.value}</span>
                    </span>
                  </>
                );

                return (
                  <li key={item.label} className={row.className} style={row.style}>
                    {item.href ? (
                      <a
                        href={toLestowHref(item.href)}
                        className="group flex items-center gap-4 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A2318]"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className={`mt-10 ${badge.className}`} style={badge.style}>
              <span className="inline-flex items-center gap-3 rounded-full border border-[#EFE0D7] bg-white px-5 py-3 text-[14.5px] font-medium text-[#1F1412] shadow-[0_10px_24px_rgba(34,9,5,0.12)]">
                <span className="relative flex h-2.5 w-2.5">
                  <span aria-hidden="true" className="absolute inset-0 animate-[ping_2.8s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-[#7A2318] motion-reduce:hidden" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[#7A2318]" />
                </span>
                {data.badge}
              </span>
            </div>
          </div>

          <div
            className={`min-w-0 rounded-[32px] bg-[linear-gradient(160deg,#45140C,#6B1D14)] p-7 sm:p-10 ${card.className}`}
            style={card.style}
          >
            <div className="grid">
              <div
                aria-hidden={sent}
                className={`col-start-1 row-start-1 transition-[opacity,visibility,translate] duration-500 ${EASE} motion-reduce:transition-none ${
                  sent ? "pointer-events-none invisible -translate-y-3 opacity-0" : "visible translate-y-0 opacity-100"
                }`}
              >
                <h3 className={`${bricolage.className} text-[26px] leading-[1.2] text-white sm:text-[30px]`}>{form.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-white/85">{form.subtitle}</p>

                <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${baseId}-name`} className="mb-2 block text-[14px] font-medium text-white">
                      {form.fields.name.label}
                    </label>
                    <input
                      id={`${baseId}-name`}
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange("name")}
                      placeholder={form.fields.name.placeholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? `${baseId}-name-error` : undefined}
                      className={`h-14 ${inputClass(Boolean(errors.name))}`}
                    />
                    {errors.name ? (
                      <p id={`${baseId}-name-error`} className="mt-2 text-[13.5px] font-medium text-[#FFE0E0]">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor={`${baseId}-email`} className="mb-2 block text-[14px] font-medium text-white">
                      {form.fields.email.label}
                    </label>
                    <input
                      id={`${baseId}-email`}
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange("email")}
                      placeholder={form.fields.email.placeholder}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? `${baseId}-email-error` : undefined}
                      className={`h-14 ${inputClass(Boolean(errors.email))}`}
                    />
                    {errors.email ? (
                      <p id={`${baseId}-email-error`} className="mt-2 text-[13.5px] font-medium text-[#FFE0E0]">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor={`${baseId}-phone`} className="mb-2 block text-[14px] font-medium text-white">
                      {form.fields.phone.label}
                    </label>
                    <input
                      id={`${baseId}-phone`}
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={handleChange("phone")}
                      placeholder={form.fields.phone.placeholder}
                      className={`h-14 ${inputClass(false)}`}
                    />
                  </div>

                  <div>
                    <label htmlFor={`${baseId}-service`} className="mb-2 block text-[14px] font-medium text-white">
                      {form.fields.service.label}
                    </label>
                    <div className="relative">
                      <select
                        id={`${baseId}-service`}
                        value={values.service}
                        onChange={handleChange("service")}
                        className={`h-14 cursor-pointer appearance-none pr-12 ${inputClass(false, values.service ? "text-[#1F1412]" : "text-slate-400")}`}
                      >
                        <option value="">{form.fields.service.placeholder}</option>
                        {form.fields.service.options.map((option) => (
                          <option key={option} value={option} className="text-[#1F1412]">
                            {option}
                          </option>
                        ))}
                      </select>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="pointer-events-none absolute top-1/2 right-5 h-5 w-5 -translate-y-1/2 text-[#7A2318]"
                      >
                        <path d="m5 8 5 5 5-5" />
                      </svg>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${baseId}-message`} className="mb-2 block text-[14px] font-medium text-white">
                      {form.fields.message.label}
                    </label>
                    <textarea
                      id={`${baseId}-message`}
                      rows={5}
                      value={values.message}
                      onChange={handleChange("message")}
                      placeholder={form.fields.message.placeholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
                      className={`min-h-[140px] resize-y py-4 leading-[1.6] ${inputClass(Boolean(errors.message))}`}
                    />
                    {errors.message ? (
                      <p id={`${baseId}-message-error`} className="mt-2 text-[13.5px] font-medium text-[#FFE0E0]">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className={`group inline-flex h-14 w-full cursor-pointer items-center justify-center gap-4 rounded-full bg-[#F4A236] px-8 text-[15px] font-medium text-[#1F1412] shadow-[0_10px_24px_rgba(34,9,5,0.22)] transition-[translate,background-color,box-shadow,opacity] duration-300 ${EASE} hover:-translate-y-0.5 hover:bg-[#FFB347] hover:!text-white hover:shadow-[0_14px_30px_rgba(34,9,5,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0 motion-reduce:transition-none sm:w-auto`}
                    >
                      <span className="whitespace-nowrap">{status === "sending" ? form.sending : form.submit}</span>
                      {status === "sending" ? (
                        <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-[#1F1412]/25 border-t-[#1F1412] motion-reduce:animate-none" />
                      ) : (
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
                      )}
                    </button>
                    <p className="text-[13.5px] leading-[1.5] text-white/80 sm:max-w-[260px] sm:text-right">{form.privacyNote}</p>
                  </div>

                  {status === "error" ? (
                    <p role="alert" className="rounded-2xl bg-[#FFF0F0] px-5 py-3 text-[14px] text-[#B42318] sm:col-span-2">
                      {form.errors.submit}
                    </p>
                  ) : null}
                </form>
              </div>

              <div
                aria-hidden={!sent}
                aria-live="polite"
                className={`col-start-1 row-start-1 flex flex-col items-center justify-center text-center transition-[opacity,visibility,translate] duration-500 ${EASE} motion-reduce:transition-none ${
                  sent ? "visible translate-y-0 opacity-100 delay-200" : "pointer-events-none invisible translate-y-3 opacity-0"
                }`}
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/15 text-[#F4A236]">
                  <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10">
                    <path
                      d="m12 25 8 8 16-18"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={sent ? 0 : 1}
                      style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.22,1,0.36,1) 400ms" }}
                    />
                  </svg>
                </span>
                <h3 className={`${bricolage.className} mt-6 text-[26px] leading-[1.2] text-white sm:text-[30px]`}>{form.success.title}</h3>
                <p className="mt-3 max-w-[420px] text-[16px] leading-[1.6] text-white/85">{form.success.description}</p>
                <button
                  type="button"
                  tabIndex={sent ? 0 : -1}
                  onClick={() => setStatus("idle")}
                  className={`mt-8 inline-flex h-14 cursor-pointer items-center rounded-full border border-white/45 px-7 text-[15px] font-medium text-white transition-[background-color,color] duration-300 ${EASE} hover:bg-white hover:text-[#7A2318] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none`}
                >
                  {form.success.button}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

(EmberDashContact1 as typeof EmberDashContact1 & { editorFields: readonly string[] }).editorFields = ["eyebrow","headingPrefix","headingHighlight","headingSuffix","description","info","badge","form"];
