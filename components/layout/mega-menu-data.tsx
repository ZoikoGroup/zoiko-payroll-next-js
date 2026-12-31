import type { ReactNode } from "react";
import {
  BuildingsIcon,
  ChartIcon,
  CheckSquareIcon,
  DocumentTextIcon,
  GlobeIcon,
  GridIcon,
  LockIcon,
  NodesIcon,
  RecordsIcon,
  ScalesIcon,
  ShieldIcon,
  UserIcon,
  ListIcon,
  BookmarkIcon,
  SparkleIcon,
  ClockIcon,
  MailIcon,
  LinkIcon,
  DatabaseIcon,
  RefreshIcon,
  TrendIcon,
  CardIcon,
  PrinterIcon,
  InfoIcon,
} from "../ui/icons";

export type MegaLink = {
  title: string;
  href: string;
  icon?: ReactNode;
};

export type MegaColumn = {
  label: string;
  description?: string;
  icon?: ReactNode;
  links: MegaLink[];
};

export type MegaFeatured = {
  title: string;
  bullets?: string[];
  linkLabel: string;
  href: string;
  image?: string;
};

export type MegaFooter = {
  text: string;
  linkLabel: string;
  href: string;
};

export type MegaCta = {
  label: string;
  href: string;
};

export type MegaMenu = {
  columns: MegaColumn[];
  featured: MegaFeatured;
  footer?: MegaFooter;
  cta?: MegaCta;
};

export const megaMenus: Record<string, MegaMenu> = {
  Product: {
    columns: [
      {
        label: "Run payroll",
        description: "Move each pay run through a structured process.",
        icon: <GridIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Overview",
            href: "/product-module",
            icon: <ListIcon className="h-4 w-4" />,
          },
          {
            title: "Payroll Processing",
            href: "/product/payroll-processing",
            icon: <CheckSquareIcon className="h-4 w-4" />,
          },
          {
            title: "Payroll Workflows",
            href: "/product/payroll-workflows",
            icon: <NodesIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "People & insight",
        description: "Give employees access and teams clear reporting.",
        icon: <UserIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Employee Self-Service",
            href: "/product/employee-payroll-records",
            icon: <UserIcon className="h-4 w-4" />,
          },
          {
            title: "Reporting & Analytics",
            href: "/product/reporting",
            icon: <ChartIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "Connect & control",
        description: "Link your systems and manage who can do what.",
        icon: <ShieldIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Integrations",
            href: "/product/integrations",
            icon: <LinkIcon className="h-4 w-4" />,
          },
          {
            title: "Security & Controls",
            href: "/product/security",
            icon: <LockIcon className="h-4 w-4" />,
          },
        ],
      },
    ],
    featured: {
      title: "Every pay run, in order",
      bullets: ["Prepare", "Validate", "Approve", "Report"],
      linkLabel: "See Workflows",
      href: "/product/payroll-workflows",
      image: "/images/navbar/1.png",
    },
    footer: {
      text: "Want to see it with your own process?",
      linkLabel: "Book a demo",
      href: "/book-a-demo",
    },
    cta: {
      label: "Explore product",
      href: "/product-module",
    },
  },

  Solutions: {
    columns: [
      {
        label: "By organization",
        description: "From a first payroll to many client payrolls.",
        icon: <BuildingsIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Small Business",
            href: "/solutions/growing-businesses",
            icon: <BuildingsIcon className="h-4 w-4" />,
          },
          {
            title: "Mid-Market",
            href: "/solutions/mid-market-organizations",
            icon: <BuildingsIcon className="h-4 w-4" />,
          },
          {
            title: "Enterprise",
            href: "/solutions/enterprise-organizations",
            icon: <BuildingsIcon className="h-4 w-4" />,
          },
          {
            title: "Payroll Bureaus",
            href: "/solutions/payroll-bureaus",
            icon: <PrinterIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "By team",
        description: "Views and controls for the people involved.",
        icon: <UserIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Finance",
            href: "/solutions/finance-teams",
            icon: <CardIcon className="h-4 w-4" />,
          },
          {
            title: "HR",
            href: "/solutions/hr-teams",
            icon: <UserIcon className="h-4 w-4" />,
          },
          {
            title: "Payroll Operations",
            href: "/solutions/payroll-teams",
            icon: <NodesIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "By need",
        description: "For payroll that spans companies or countries.",
        icon: <NodesIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Multi-Entity",
            href: "/solutions/multi-entity",
            icon: <BuildingsIcon className="h-4 w-4" />,
          },
          {
            title: "Multi-Jurisdiction",
            href: "/solutions/multi-jurisdiction",
            icon: <GlobeIcon className="h-4 w-4" />,
          },
        ],
      },
    ],
    featured: {
      title: "Made for the whole team",
      bullets: ["Finance", "HR", "Payroll"],
      linkLabel: "Talk to Us",
      href: "/contact",
      image: "/images/navbar/2.png",
    },
    footer: {
      text: "Want to see it with your own process?",
      linkLabel: "Book a demo",
      href: "/book-a-demo",
    },
    cta: {
      label: "Find your solution",
      href: "/solutions",
    },
  },

  "Global Payroll": {
    columns: [
      {
        label: "Coverage",
        description: "Check where and how each country is covered.",
        icon: <GlobeIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Jurisdictions Directory",
            href: "/global-payroll/jurisdiction-directory",
            icon: <ListIcon className="h-4 w-4" />,
          },
          {
            title: "Coverage & Availability",
            href: "/global-payroll/jurisdiction-coverage",
            icon: <CheckSquareIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "Local requirements",
        description: "Understand the rules before you run payroll.",
        icon: <ScalesIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Country Payroll Guides",
            href: "/resources/jurisdiction-guides",
            icon: <DocumentTextIcon className="h-4 w-4" />,
          },
          {
            title: "Local Rules & Filing Requirements",
            href: "/global-payroll/payroll-requirements",
            icon: <RecordsIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "Operations",
        description: "Work with several currencies and countries.",
        icon: <RefreshIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Multi-Currency Payroll Data",
            href: "/global-payroll/multi-currency",
            icon: <TrendIcon className="h-4 w-4" />,
          },
          {
            title: "Global Operations",
            href: "/global-payroll",
            icon: <GlobeIcon className="h-4 w-4" />,
          },
        ],
      },
    ],
    featured: {
      title: "Know the status of each country",
      bullets: ["Supported", "Beta", "Planned", "Information only"],
      linkLabel: "Check Coverage",
      href: "/global-payroll/jurisdiction-coverage",
      image: "/images/navbar/3.png",
    },
    footer: {
      text: "Coverage varies by country. Check availability before you plan.",
      linkLabel: "",
      href: "#",
    },
    cta: {
      label: "Explore jurisdictions",
      href: "/global-payroll/jurisdiction-directory",
    },
  },

  Pricing: {
    columns: [
      {
        label: "Plans",
        description: "Compare plans or ask for a tailored quote.",
        icon: <CardIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Overview",
            href: "/pricing",
            icon: <ListIcon className="h-4 w-4" />,
          },
          {
            title: "Plans & Included Features",
            href: "/pricing/plans",
            icon: <CheckSquareIcon className="h-4 w-4" />,
          },
          {
            title: "Enterprise Quote",
            href: "/pricing/enterprise",
            icon: <BuildingsIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "Before you decide",
        description: "What setup involves, and common questions.",
        icon: <InfoIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Implementation & Onboarding",
            href: "/product/implementation",
            icon: <SparkleIcon className="h-4 w-4" />,
          },
          {
            title: "Pricing FAQ",
            href: "/pricing/faqs",
            icon: <InfoIcon className="h-4 w-4" />,
          },
        ],
      },
      // empty third column for layout balance on Pricing
      {
        label: "",
        links: [],
      },
    ],
    featured: {
      title: "Find the right Plan",
      bullets: ["Compare features", "Plan your setup", "Request a quote"],
      linkLabel: "Get a Quote",
      href: "/pricing/enterprise",
      image: "/images/navbar/4.png",
    },
    footer: {
      text: "Want to see it with your own process?",
      linkLabel: "Book a demo",
      href: "/book-a-demo",
    },
    cta: {
      label: "View pricing",
      href: "/pricing",
    },
  },

  Resources: {
    columns: [
      {
        label: "Learn",
        description: "Practical reading and sessions for your team.",
        icon: <BookmarkIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Knowledge Base",
            href: "/resources",
            icon: <DocumentTextIcon className="h-4 w-4" />,
          },
          {
            title: "Guides",
            href: "/resources/payroll-guides",
            icon: <BookmarkIcon className="h-4 w-4" />,
          },
          {
            title: "Webinars",
            href: "/resources/webinars-events",
            icon: <ClockIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "Documentation",
        description: "How the product works and what has changed.",
        icon: <DocumentTextIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Product Documentation",
            href: "/resources/documentation",
            icon: <DocumentTextIcon className="h-4 w-4" />,
          },
          {
            title: "Release Notes",
            href: "/resources/release-notes",
            icon: <ListIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "Get help",
        description: "Find an answer or reach the support team.",
        icon: <MailIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Help Center",
            href: "/resources/help-center",
            icon: <InfoIcon className="h-4 w-4" />,
          },
          {
            title: "Contact Support",
            href: "/contact",
            icon: <MailIcon className="h-4 w-4" />,
          },
        ],
      },
    ],
    featured: {
      title: "New to Zoiko Payroll?",
      bullets: ["Read a guide", "Join a webinar", "Ask support"],
      linkLabel: "Start Here",
      href: "/resources",
      image: "/images/navbar/5.png",
    },
    footer: {
      text: "Want to see it with your own process?",
      linkLabel: "Book a demo",
      href: "/book-a-demo",
    },
    cta: {
      label: "Browse resources",
      href: "/resources",
    },
  },

  Company: {
    columns: [
      {
        label: "About us",
        description: "The company and the technology behind it.",
        icon: <BuildingsIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "About",
            href: "/company/about-us",
            icon: <InfoIcon className="h-4 w-4" />,
          },
          {
            title: "Our Technology",
            href: "/company/our-technology",
            icon: <DatabaseIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "Trust & partners",
        description: "How we handle security and who we work with.",
        icon: <ShieldIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Security & Trust",
            href: "/company/trust-center",
            icon: <LockIcon className="h-4 w-4" />,
          },
          {
            title: "Partners",
            href: "/company/partners",
            icon: <NodesIcon className="h-4 w-4" />,
          },
        ],
      },
      {
        label: "Connect",
        description: "Join the team or start a conversation.",
        icon: <MailIcon className="h-4 w-4 text-sky-600" />,
        links: [
          {
            title: "Careers",
            href: "/company/careers",
            icon: <UserIcon className="h-4 w-4" />,
          },
          {
            title: "Contact",
            href: "/contact",
            icon: <MailIcon className="h-4 w-4" />,
          },
        ],
      },
    ],
    featured: {
      title: "Work with Zoiko Payroll",
      bullets: ["Partner with us", "Join the team", "Get in touch"],
      linkLabel: "Contact Us",
      href: "/contact",
      image: "/images/navbar/6.png",
    },
    footer: {
      text: "Want to see it with your own process?",
      linkLabel: "Book a demo",
      href: "/book-a-demo",
    },
    cta: {
      label: "About Zoiko Payroll",
      href: "/company/about-us",
    },
  },
};