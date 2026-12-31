import {
  BookOpen,
  Building2,
  Globe,
  Headset,
  Laptop,
  Layers,
  Puzzle,
  Scale,
  ShieldCheck,
  Tag,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export type FooterLink = { label: string; href: string };
export type FooterColumn = { title: string; Icon: LucideIcon; links: FooterLink[] };

export const footerLinkColumns: FooterColumn[] = [
  {
    title: "Product",
    Icon: Layers,
    links: [
      { label: "Product overview", href: "/product-module" },
      { label: "How Zoiko Payroll works", href: "/product/how-it-works" },
      { label: "Payroll workspace", href: "/product/workspace" },
      { label: "Employee payroll records", href: "/product/employee-payroll-records" },
      { label: "Reporting and analytics", href: "/product/reporting" },
      { label: "Product tour", href: "/zoiko-payroll-product-tour" },
    ],
  },
  {
    title: "Payroll operations",
    Icon: Users,
    links: [
      { label: "Payroll processing", href: "/product/payroll-processing" },
      { label: "Inputs and validation", href: "/payroll-operations/inputs-validation" },
      { label: "Calculations", href: "/payroll-operations/calculations" },
      { label: "Approvals", href: "/product/payroll-approvals" },
      { label: "Deductions and adjustments", href: "/deductions-and-adjustments" },
      { label: "Payroll orchestration", href: "/payroll-operations/payments-orchestration" },
      { label: "Payroll close and audit", href: "/payroll-operations/close-and-audit" },
      { label: "Records and reports", href: "/payroll-operations/records-and-reports" },
    ],
  },
  {
    title: "Solutions",
    Icon: Building2,
    links: [
      { label: "Solutions overview", href: "/solutions" },
      { label: "Single-jurisdiction payroll", href: "/solutions/single-jurisdiction" },
      { label: "Multi-jurisdiction payroll", href: "/solutions/multi-jurisdiction" },
      { label: "Growing businesses", href: "/solutions/growing-businesses" },
      { label: "Mid-market organizations", href: "/solutions/mid-market-organizations" },
      { label: "International groups", href: "/solutions/international-groups" },
      { label: "Enterprise organizations", href: "/solutions/enterprise-organizations" },
      { label: "Payroll bureaus", href: "/solutions/payroll-bureaus" },
      { label: "Finance teams", href: "/solutions/finance-teams" },
      { label: "HR and people teams", href: "/solutions/hr-teams" },
      { label: "Multi-entity organizations", href: "/solutions/multi-entity" },
    ],
  },
  {
    title: "Global payroll",
    Icon: Globe,
    links: [
      { label: "Global payroll overview", href: "/global-payroll" },
      { label: "Jurisdiction directory", href: "/global-payroll/jurisdiction-directory" },
      { label: "Country and territory guides", href: "/global-payroll/country-guides" },
      { label: "Local payroll requirements", href: "/global-payroll/payroll-requirements" },
      { label: "Partner-supported payroll", href: "/global-payroll/partner-supported" },
      { label: "Multi-entity payroll", href: "/global-payroll/multi-entity-payroll" },
      { label: "Global implementation", href: "/global-payroll/implementation-migration" },
      { label: "Global reporting", href: "/global-payroll/reporting" },
    ],
  },
  {
    title: "Pricing & procurement",
    Icon: Tag,
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Plans and service models", href: "/pricing/plans" },
      { label: "Included and optional services", href: "/pricing/services" },
      { label: "Implementation pricing", href: "/pricing/implementation" },
      { label: "Multi-jurisdiction pricing", href: "/pricing/multi-jurisdiction" },
      { label: "Procurement resources", href: "/pricing/procurement" },
      { label: "Security review", href: "/pricing/security-review" },
      { label: "Pricing FAQs", href: "/pricing/faqs" },
    ],
  },
  {
    title: "Integrations & APIs",
    Icon: Puzzle,
    links: [
      { label: "Integrations overview", href: "/product/integrations" },
      { label: "HRIS and HCM systems", href: "/integrations/hcm-systems" },
      { label: "Finance and ERP systems", href: "/integrations/finance-erp" },
      { label: "Time and attendance", href: "/integrations/time-attendance" },
      { label: "Payment systems", href: "/integrations/payment-systems" },
      { label: "Identity and access", href: "/integrations/identity-access" },
      { label: "API documentation", href: "/integrations/api-documentation" },
      { label: "Webhooks", href: "/integrations/webhooks" },
      { label: "Integration support", href: "/integrations/support" },
    ],
  },
  {
    title: "Implementation & services",
    Icon: Laptop,
    links: [
      { label: "Implementation overview", href: "/product/implementation" },
      { label: "Business assessment", href: "/implementation/readiness-assessment" },
      { label: "Data migration", href: "/implementation/data-migration" },
      { label: "Configuration", href: "/implementation/configuration" },
      { label: "Parallel runs and validation", href: "/implementation/parallel-runs" },
      { label: "Change management", href: "/implementation/change-management" },
      { label: "Training", href: "/implementation/training" },
      { label: "Customer success", href: "/implementation/customer-success" },
      { label: "Professional services", href: "/implementation/professional-services" },
    ],
  },
  {
    title: "Resources",
    Icon: BookOpen,
    links: [
      { label: "Resource Center", href: "/resources" },
      { label: "Payroll guides", href: "/resources/payroll-guides" },
      { label: "Global payroll guides", href: "/resources/global-payroll-guide" },
      { label: "Jurisdiction guides", href: "/resources/jurisdiction-guides" },
      { label: "Payroll glossary", href: "/resources/payroll-glossary" },
      { label: "Customer stories", href: "/resources/customer-stories" },
      { label: "Webinars and events", href: "/resources/webinars-events" },
      { label: "Frequently asked questions", href: "/resources/faq" },
      { label: "Release notes", href: "/resources/release-notes" },
    ],
  },
  {
    title: "Customer & employee support",
    Icon: Headset,
    links: [
      { label: "Help Center", href: "/resources/help-center" },
      { label: "Product documentation", href: "/resources/documentation" },
      { label: "Contact support", href: "/contact" },
      { label: "Employee access help", href: "/customer/employee-access" },
      { label: "Payroll administrator help", href: "/customer/administrator-help" },
      { label: "Implementation support", href: "/customer/implementation-support" },
      { label: "Sign in", href: "https://app.zoikopayroll.com/login" },
      { label: "System status", href: "/resources/system-status" },
    ],
  },
  {
    title: "Trust, security & compliance",
    Icon: ShieldCheck,
    links: [
      { label: "Trust Center", href: "/company/trust-center" },
      { label: "Security", href: "/product/security" },
      { label: "Privacy and data protection", href: "/legal/privacy-notice" },
      { label: "Compliance and assurance", href: "/trust-security/compliance" },
      { label: "Data residency", href: "/trust-security/data-residency" },
      { label: "Business continuity", href: "/trust-security/business-continuity" },
      { label: "Subprocessors", href: "/trust-security/subprocessors" },
      { label: "Responsible disclosure", href: "/company/responsible-disclosure" },
      { label: "Accessibility", href: "/legal/accessibility-statement" },
    ],
  },
  {
    title: "Company & ecosystem",
    Icon: UsersRound,
    links: [
      { label: "About Zoiko Payroll", href: "/company/about-us" },
      { label: "Zoiko Group", href: "/company/zoiko-group" },
      { label: "Zoiko One", href: "/company/zoiko-one" },
      { label: "Leadership", href: "/company/leadership" },
      { label: "Partners", href: "/company/partners" },
      { label: "Careers", href: "/company/careers" },
      { label: "Newsroom", href: "/company/newsroom" },
      { label: "Contact", href: "/zoiko-payroll-contact" },
      { label: "Offices", href: "/company/offices" },
    ],
  },
  {
    title: "Legal & governance",
    Icon: Scale,
    links: [
      { label: "Legal Center", href: "/legal/legal-center" },
      { label: "Privacy Notice", href: "/legal/privacy-notice" },
      { label: "Cookie Notice", href: "/legal/cookie-notice" },
      { label: "Website Terms of Use", href: "/legal/website-terms" },
      { label: "Zoiko Payroll Service Terms", href: "/legal/service-terms" },
      { label: "Data Processing Addendum", href: "/legal/dpa" },
      { label: "Acceptable Use Policy", href: "/legal/acceptable-use-policy" },
      { label: "Accessibility Statement", href: "/legal/accessibility-statement" },
      { label: "Legal Notices", href: "/legal-governance-legal-notices" },
      { label: "Sitemap", href: "/legal/sitemap" },
    ],
  },
];

export type Headquarters = {
  label: string;
  entity?: string;
  addressLines: string[];
  contactLabel: string;
  href: string;
};

export const headquarters: Headquarters[] = [
  {
    label: "Global Headquarters",
    entity: "Zoiko Tech Inc.",
    addressLines: ["1401 21st Street, Suite R", "Sacramento, CA 95811", "United States"],
    contactLabel: "Contact Global Headquarters",
    href: "/contact",
  },
  {
    label: "European Headquarters",
    addressLines: ["167-169 Great Portland Street", "5th Floor", "London W1W 5PF", "United Kingdom"],
    contactLabel: "Contact European Headquarters",
    href: "/contact",
  },
  {
    label: "Pan-Asian Headquarters",
    addressLines: ["Bengaluru", "Karnataka", "India"],
    contactLabel: "Contact Pan-Asian Headquarters",
    href: "/contact",
  },
  {
    label: "Pan-African Headquarters",
    addressLines: ["Johannesburg", "Gauteng", "South Africa"],
    contactLabel: "Contact Pan-African Headquarters",
    href: "/contact",
  },
];

export const utilityLinks: FooterLink[] = [
  { label: "Help Center", href: "/zoiko-payroll-help-center" },
  { label: "Contact support", href: "/contact" },
  { label: "Documentation", href: "/resources/documentation" },
  { label: "Release notes", href: "/resources/release-notes" },
  { label: "Accessibility feedback", href: "/legal/accessibility-statement" },
];

export const bottomLegalLinks: FooterLink[] = [
  { label: "Privacy Notice", href: "/legal/privacy-notice" },
  { label: "Cookie Preferences", href: "/legal/cookie-notice" },
  { label: "Terms of Use", href: "/legal/website-terms" },
  { label: "Zoiko Payroll Service Terms", href: "/legal/service-terms" },
  { label: "Data Processing Addendum", href: "/legal/dpa" },
  { label: "Subprocessors", href: "/trust-security/subprocessors" },
  { label: "Acceptable Use Policy", href: "/legal/acceptable-use-policy" },
  { label: "Accessibility Statement", href: "/legal/accessibility-statement" },
  { label: "Legal Notices", href: "/legal/legal-notices" },
];
