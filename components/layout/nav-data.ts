export type NavLink = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  /** With columns set too: the desktop label links here and the menu opens on hover. */
  href?: string;
  columns?: NavLink[];
};

export const navItems: NavItem[] = [
  {
    label: "Product",
    columns: [
      { label: "Overview", href: "/product-module" },
      { label: "Payroll Processing", href: "/product/payroll-processing" },
      { label: "Payroll Workflows", href: "/product/payroll-workflows" },
      {
        label: "Employee Self-Service",
        href: "/product/employee-payroll-records",
      },
      { label: "Reporting & Analytics", href: "/product/reporting" },
      { label: "Integrations", href: "/product/integrations" },
      { label: "Security & Controls", href: "/product/security" },
    ],
  },
  {
    label: "Solutions",
    columns: [
      { label: "Small Business", href: "/solutions/growing-businesses" },
      { label: "Mid-Market", href: "/solutions/mid-market-organizations" },
      { label: "Enterprise", href: "/solutions/enterprise-organizations" },
      { label: "Payroll Bureaus", href: "/solutions/payroll-bureaus" },
      { label: "Finance", href: "/solutions/finance-teams" },
      { label: "HR", href: "/solutions/hr-teams" },
      { label: "Payroll Operations", href: "/solutions/payroll-teams" },
      { label: "Multi-Entity", href: "/solutions/multi-entity" },
      { label: "Multi-Jurisdiction", href: "/solutions/multi-jurisdiction" },
    ],
  },
  {
    label: "Global Payroll",
    columns: [
      {
        label: "Jurisdictions Directory",
        href: "/global-payroll/jurisdiction-directory",
      },
      {
        label: "Coverage & Availability",
        href: "/global-payroll/jurisdiction-coverage",
      },
      {
        label: "Country Payroll Guides",
        href: "/resources/jurisdiction-guides",
      },
      {
        label: "Local Rules & Filing",
        href: "/global-payroll/payroll-requirements",
      },
      {
        label: "Multi-Currency Payroll",
        href: "/global-payroll/multi-currency",
      },
      { label: "Global Operations", href: "/global-payroll" },
    ],
  },
  {
    label: "Pricing",
    href: "/pricing",
    columns: [
      { label: "Overview", href: "/pricing" },
      { label: "Plans & Included Features", href: "/pricing/plans" },
      { label: "Enterprise Quote", href: "/pricing/enterprise" },
      { label: "Implementation & Onboarding", href: "/product/implementation" },
      { label: "Pricing FAQ", href: "/pricing/faqs" },
    ],
  },
  {
    label: "Resources",
    columns: [
      { label: "Knowledge Base", href: "/resources" },
      { label: "Guides", href: "/resources/payroll-guides" },
      { label: "Webinars", href: "/resources/webinars-events" },
      { label: "Product Documentation", href: "/resources/documentation" },
      { label: "Release Notes", href: "/resources/release-notes" },
      { label: "Help Center", href: "/resources/help-center" },
      { label: "Contact Support", href: "/contact" },
    ],
  },
  {
    label: "Company",
    columns: [
      { label: "About", href: "/company/about-us" },
      { label: "Our Technology", href: "/company/our-technology" },
      { label: "Security & Trust", href: "/company/trust-center" },
      { label: "Partners", href: "/company/partners" },
      { label: "Careers", href: "/company/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
