import Link from "next/link";
import {
  Activity,
  ChevronDown,
  CircleQuestionMark,
  Globe,
  ShieldCheck,
} from "lucide-react";

const utilityLinks = [
  { label: "Global Payroll", href: "/global-payroll" },
  {
    label: "33+ Jurisdictions",
    href: "/global-payroll/jurisdiction-directory",
  },
  { label: "Compliance", href: "/trust-security/compliance" },
  { label: "Security", href: "/product/security" },
];

const rightLinks = [
  { label: "Trust Center", href: "/company/trust-center", icon: ShieldCheck },
  {
    label: "Help Center",
    href: "/resources/help-center",
    icon: CircleQuestionMark,
  },
  { label: "System Status", href: "/resources/system-status", icon: Activity },
];

export default function TopBar() {
  return (
    <div className="h-[42px] bg-[#001F3D] text-white">
      <div className="flex h-full items-center justify-between gap-4 px-4 text-[13px] leading-none sm:px-6 lg:px-[3.6vw]">
        <div className="flex items-center">
          <Globe
            className="mr-3 h-5 w-5 shrink-0"
            strokeWidth={1.4}
            aria-hidden="true"
          />
          {utilityLinks.map((link, idx) => (
            <Link
              key={link.label}
              href={link.href}
              className={`whitespace-nowrap transition-colors hover:text-sky-300 ${
                idx > 0 ? "ml-3 border-l border-white/80 pl-3 xl:ml-5 xl:pl-5" : ""
              } ${idx > 1 ? "hidden md:block" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 xl:gap-7">
          {rightLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hidden items-center gap-2 whitespace-nowrap transition-colors hover:text-sky-300 lg:inline-flex"
            >
              <link.icon
                className="h-5 w-5 shrink-0"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              {link.label}
              {link.label === "System Status" && (
                <span
                  className="-ml-0.5 h-3 w-3 rounded-full bg-[#1DB954]"
                  aria-hidden="true"
                />
              )}
            </Link>
          ))}
          <button
            type="button"
            aria-label="Language: English"
            className="inline-flex items-center gap-2 whitespace-nowrap border-white/25 py-1 transition-colors hover:text-sky-300 lg:border-l lg:pl-4"
          >
            <Globe className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
            EN
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
