"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface TopBarItem {
  label: string;
  href: string;
  icon: ReactNode;
}

function GlobeIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
      <path d="M2.8 12h18.4" />
      <path d="M4.8 7.4h14.4" />
      <path d="M4.8 16.6h14.4" />
    </svg>
  );
}

function JurisdictionPinIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5c0 4.6 6.5 11.2 6.5 11.2s6.5-6.6 6.5-11.2A6.5 6.5 0 0 0 12 2.5Z" />
      <circle cx="12" cy="9" r="2.1" />
      <path d="M6.2 19.8c1.4.8 3.5 1.2 5.8 1.2s4.4-.4 5.8-1.2" />
    </svg>
  );
}

function TrustShieldIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3 4.8 6v5.7c0 4.7 3.1 8.9 7.2 10.3 4.1-1.4 7.2-5.6 7.2-10.3V6L12 3Z" />
      <path d="m9.2 12.1 1.9 1.9 3.8-4" />
    </svg>
  );
}

function HelpCircleIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.6 9.3a2.5 2.5 0 0 1 4.7 1.1c0 1.8-2.3 2.2-2.3 3.8" />
      <circle cx="12" cy="17.2" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PulseStatusIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 12.5h4.2l2.1-6.5 3.3 13 2.5-6.5h6.9" />
    </svg>
  );
}

function TranslateIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 6.5h9" />
      <path d="M9 4.5v2" />
      <path d="M6.5 6.5c.6 3.1 2.4 5.8 5.2 7.5" />
      <path d="M11.2 6.5c-.9 3-2.9 5.6-6.2 7.4" />
      <path d="m13.5 19.5 3.8-9.5 3.8 9.5" />
      <path d="M14.8 16.6h5" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-white/85"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const utilityLinks: TopBarItem[] = [
  {
    label: "Global Payroll",
    href: "/global-payroll",
    icon: <GlobeIcon />,
  },
  {
    label: "Jurisdictions",
    href: "/global-payroll/jurisdiction-directory",
    icon: <JurisdictionPinIcon />,
  },
];

const rightLinks: TopBarItem[] = [
  {
    label: "Trust Center",
    href: "/company/trust-center",
    icon: <TrustShieldIcon />,
  },
  {
    label: "Help Center",
    href: "/resources/help-center",
    icon: <HelpCircleIcon />,
  },
  {
    label: "System status",
    href: "/resources/system-status",
    icon: <PulseStatusIcon />,
  },
];

export default function TopBar() {
  return (
    <div className="bg-[#082B46] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[12.5px] leading-none font-normal tracking-[0.005em] sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 sm:gap-7">
          {utilityLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="inline-flex items-center gap-2 whitespace-nowrap text-white/95 transition-colors hover:text-white"
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-5 sm:gap-7">
          {rightLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hidden items-center gap-2 whitespace-nowrap text-white/95 transition-colors hover:text-white sm:inline-flex"
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
          <button
            type="button"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded px-1 py-0.5 text-white/95 transition-colors hover:text-white"
          >
            <TranslateIcon />
            <span>English (US)</span>
            <ChevronDownIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
