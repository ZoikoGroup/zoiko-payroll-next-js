import Link from "next/link";
import { MapPin } from "lucide-react";
import Logo from "./Logo";
import { footerLinkColumns, headquarters, utilityLinks, bottomLegalLinks, type FooterLink } from "./footer-data";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  PinterestIcon,
  XSocialIcon,
  YouTubeIcon,
  ArrowRightIcon,
  GlobeIcon,
  ChevronDownIcon,
} from "../ui/icons";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/zoikopayroll/", Icon: LinkedInIcon },
  { label: "YouTube", href: "https://www.youtube.com/@ZoikoPayrollPlatform", Icon: YouTubeIcon },
  { label: "X", href: "https://x.com/ZoikoPayroll", Icon: XSocialIcon },
  { label: "Instagram", href: "https://www.instagram.com/zoikopayroll/", Icon: InstagramIcon },
  { label: "Facebook", href: "https://www.facebook.com/zoikopayroll/", Icon: FacebookIcon },
  { label: "Pinterest", href: "https://www.pinterest.com/zoikopayroll/", Icon: PinterestIcon },
] as const;

const linkClass =
  "text-[13px] leading-snug text-slate-100 underline-offset-4 transition-colors duration-200 hover:text-sky-300 hover:underline";

function FooterLinkList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="space-y-1.5 text-[13px] leading-snug">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={linkClass}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** "Integrations & APIs" keeps its lowercase "s" when the heading is set in caps. */
function ColumnTitle({ title }: { title: string }) {
  const isApis = title.endsWith("APIs");
  return (
    <>
      <span className="uppercase">{isApis ? title.slice(0, -1) : title}</span>
      {isApis && "s"}
    </>
  );
}

function RegionSelector() {
  return (
    <button
      type="button"
      className="flex w-fit shrink-0 items-center gap-2.5 rounded-lg border border-sky-300/50 px-3.5 py-1.5 text-sm font-medium text-white transition-colors duration-200 hover:border-sky-300 hover:bg-white/5"
    >
      <GlobeIcon className="h-4 w-4" />
      English (US)
      <ChevronDownIcon className="h-3.5 w-3.5" />
    </button>
  );
}

/** Decorative glowing wave along the bottom edge. */
function FooterWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 220"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full lg:h-40"
    >
      <defs>
        <linearGradient id="footer-wave-fill" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0b6fd6" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#0a4fa8" stopOpacity="0.05" />
          <stop offset="1" stopColor="#0b7ff0" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="footer-wave-line" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2aa5ff" stopOpacity="0.8" />
          <stop offset="0.45" stopColor="#2aa5ff" stopOpacity="0.15" />
          <stop offset="1" stopColor="#4cc3ff" />
        </linearGradient>
      </defs>
      <path
        d="M0 130C260 130 420 215 800 212S1330 125 1600 115V220H0Z"
        fill="url(#footer-wave-fill)"
        opacity="0.45"
      />
      <path
        d="M0 175C300 160 560 222 900 216S1380 130 1600 70V220H0Z"
        fill="url(#footer-wave-fill)"
        opacity="0.6"
      />
      <g fill="none" stroke="url(#footer-wave-line)" strokeWidth="2">
        <path d="M0 130C260 130 420 215 800 212S1330 125 1600 115" vectorEffect="non-scaling-stroke" />
        <path d="M0 175C300 160 560 222 900 216S1380 130 1600 70" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-[#021a3c] bg-[radial-gradient(ellipse_at_50%_0%,#07407f_0%,transparent_60%),radial-gradient(ellipse_at_100%_35%,#06386f_0%,transparent_45%)] text-slate-100">
      <FooterWave />

      <div className="relative mx-auto max-w-[1560px] px-4 pb-20 pt-10 lg:pb-14 sm:px-6 lg:px-8">
        {/* Brand + headquarters */}
        <div className="grid gap-10 pb-9 xl:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] xl:gap-8">
          <div>
            <Logo src="/footer-logo.png" sizeClassName="h-14 w-auto" />
            <p className="mt-4 font-semibold text-white">Global payroll control, built around local requirements.</p>
            <p className="mt-1 text-sm text-slate-200">
              Use Zoiko Payroll as standalone SaaS or as part of Zoiko One.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-300/20 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-brand-dark"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {headquarters.map((hq) => (
              <div
                key={hq.label}
                className="flex flex-col lg:border-l lg:border-sky-200/30 lg:px-3 lg:first:border-l-0 lg:last:pr-0"
              >
                <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                  <MapPin aria-hidden="true" strokeWidth={1.5} className="h-5 w-5 shrink-0 text-sky-400" />
                  {hq.label}
                </h3>
                <address className="mb-3 mt-3 text-[13px] not-italic leading-snug text-slate-100">
                  {hq.entity && <p>{hq.entity}</p>}
                  {hq.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
                <Link
                  href={hq.href}
                  className="group mt-auto text-[13px] font-medium text-sky-300 transition-colors duration-200 hover:text-white"
                >
                  {hq.contactLabel.replace(/ Headquarters$/, "")}{" "}
                  <span className="whitespace-nowrap">
                    Headquarters
                    <ArrowRightIcon className="ml-1.5 inline h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Link grid: 6 columns on desktop, 3 on tablet */}
        <div className="hidden md:grid md:grid-cols-3 xl:grid-cols-6">
          {footerLinkColumns.map(({ title, Icon, links }) => (
            <div
              key={title}
              className="relative border-t border-sky-200/30 px-4 py-6 before:absolute before:inset-y-5 before:left-0 before:w-px before:bg-sky-200/30 md:max-xl:[&:nth-child(3n+1)]:before:hidden xl:[&:nth-child(6n+1)]:before:hidden"
            >
              <h3 className="mb-3 flex min-h-9 items-center gap-3 text-[13px] font-semibold leading-tight text-white">
                <Icon aria-hidden="true" strokeWidth={1.5} className="h-6 w-6 shrink-0 text-sky-400" />
                <span>
                  <ColumnTitle title={title} />
                </span>
              </h3>
              <div className="pl-3">
                <FooterLinkList links={links} />
              </div>
            </div>
          ))}
        </div>

        {/* Link accordion on mobile */}
        <div className="border-t border-sky-200/30 md:hidden">
          {footerLinkColumns.map(({ title, Icon, links }) => (
            <details key={title} className="group/d border-b border-sky-200/20">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-3.5 text-sm font-medium text-white [&::-webkit-details-marker]:hidden">
                <Icon aria-hidden="true" strokeWidth={1.5} className="h-5 w-5 shrink-0 text-sky-400" />
                {title}
                <ChevronDownIcon className="ml-auto h-4 w-4 text-slate-300 transition-transform duration-200 group-open/d:rotate-180" />
              </summary>
              <div className="pb-4 pl-8">
                <FooterLinkList links={links} />
              </div>
            </details>
          ))}
        </div>

        {/* Utility bar */}
        <div className="mt-6 flex flex-col gap-5 rounded-3xl border border-sky-300/40 bg-sky-500/15 px-6 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-2.5">
          <ul className="flex flex-wrap items-center gap-y-3 text-sm font-medium text-white">
            {utilityLinks.map((link) => (
              <li key={link.href} className="mr-5 leading-none lg:border-r lg:border-sky-200/50 lg:pr-5">
                <Link href={link.href} className="transition-colors duration-200 hover:text-sky-300">
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-3 leading-none">
              <span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
              All systems operational
            </li>
          </ul>
          <RegionSelector />
        </div>

        {/* Legal links + copyright */}
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {bottomLegalLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-[13px] text-slate-100">
          <span className="font-semibold text-white">© {year} Zoiko Payroll. All rights reserved.</span>{" "}
          Zoiko Payroll is a platform owned and operated by Zoiko Tech Inc., a Zoiko Group company.
        </p>
        <p className="mt-2 text-center text-xs text-slate-200">
          Product availability, functionality, service models, delivery entities, and support may vary by jurisdiction
          and contract.
        </p>
      </div>
    </footer>
  );
}
