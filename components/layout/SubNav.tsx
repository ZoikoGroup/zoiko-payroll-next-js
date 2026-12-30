import Link from "next/link";
import {
  Globe,
  Landmark,
  Layers,
  Puzzle,
  ShieldCheck,
  Users,
} from "lucide-react";

const links = [
  {
    label: "Payroll Processing",
    href: "/product/payroll-processing",
    icon: Layers,
  },
  {
    label: "Employee Self-Service",
    href: "/product/employee-payroll-records",
    icon: Users,
  },
  {
    label: "Multi-Entity Payroll",
    href: "/global-payroll/multi-entity-payroll",
    icon: Landmark,
  },
  {
    label: "Jurisdictions",
    href: "/global-payroll/jurisdiction-directory",
    icon: Globe,
  },
  { label: "Integrations", href: "/product/integrations", icon: Puzzle },
  {
    label: "Security & Compliance",
    href: "/trust-security/compliance",
    icon: ShieldCheck,
  },
];

export default function SubNav() {
  return (
    <nav
      aria-label="Popular pages"
      className="overflow-x-auto border-b border-[#D9E4F0] bg-[#E9F1FA] [scrollbar-width:none]"
    >
      <ul className="flex h-12 min-w-max items-center justify-between gap-7 px-4 sm:px-6 lg:gap-3 lg:px-[3.8vw] xl:px-[5.2vw]">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="flex items-center gap-2.5 whitespace-nowrap text-sm lg:text-[13px] text-[#0B1B33] transition-colors hover:text-brand xl:gap-3 xl:text-[14.5px]"
            >
              <link.icon
                className="h-5 w-5 shrink-0 xl:h-6 xl:w-6"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
