import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Check,
  CirclePlay,
  CreditCard,
  FileText,
  Globe,
  Layers,
  Scale,
  ShieldCheck,
  Star,
  Users,
  Zap,
} from "lucide-react";
import CountryMarquee from "../ui/CountryMarquee";
import styles from "./HeroSection.module.css";

const features = [
  { icon: Zap, lines: ["Fast & accurate", "payroll"] },
  { icon: Scale, lines: ["Built-in", "compliance"] },
  { icon: Layers, lines: ["Multi-country", "& multi-entity"] },
  { icon: Users, lines: ["Employee", "self-service"] },
  { icon: ChartNoAxesColumnIncreasing, lines: ["Real-time", "reporting"] },
  { icon: Layers, lines: ["Integrates with", "HR & Billing"] },
];

const statusCards = [
  { icon: CalendarDays, label: "Payroll processed", color: "text-teal-600" },
  { icon: Users, label: "Employees paid", color: "text-blue-600" },
  { icon: FileText, label: "Compliance updated", color: "text-violet-600" },
];

const badges = [
  { icon: ShieldCheck, name: "SOC 2", status: "Aligned" },
  { icon: Globe, name: "ISO/IEC 27001", status: "Certified" },
  { icon: CreditCard, name: "PCI DSS", status: "Compliant" },
  { icon: null, name: "FCC", status: "Compliant" },
];

export default function HeroSection() {
  return (
    <section className={`${styles.hero} overflow-hidden bg-white text-[#0B1B33]`}>
      <div className={styles.stage}>
        <div className={`${styles.copy} px-4 pb-10 pt-10 sm:px-6 lg:px-[3.8vw]`}>
          <p
            className={`${styles.eyebrow} border-l-4 border-[#0A5FB4] pl-3 text-sm font-semibold uppercase text-[#0A4FA3]`}
          >
            Global payroll management
          </p>
          <h1
            className={`${styles.title} mt-5 text-4xl font-bold tracking-[-0.035em] text-[#06122B] sm:text-5xl`}
          >
            Run payroll anywhere,
            <br />
            with{" "}
            <span className="text-[#0A78D0]">local compliance</span> built in.
          </h1>
          <p className={`${styles.lead} mt-4 max-w-xl text-lg text-[#24344D]`}>
            A secure, scalable payroll platform for organizations of every size. Process
            payroll, manage compliance, and support your people across multiple countries —
            all in one place.
          </p>

          <div className={`${styles.actions} mt-6 flex flex-col gap-3 sm:flex-row`}>
            <Link
              href="/book-a-demo"
              className="inline-flex h-12 items-center justify-center gap-3 rounded-md bg-linear-to-br from-[#0688DC] to-[#0542A8] px-6 font-semibold text-white transition hover:brightness-110"
            >
              Book a demo
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/product-module"
              className="inline-flex h-12 items-center justify-center gap-3 rounded-md border border-[#0A5FB4] bg-white px-6 font-semibold transition hover:bg-sky-50 hover:text-brand"
            >
              <CirclePlay className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              Explore the platform
            </Link>
          </div>

          <ul
            className={`${styles.features} mt-8 grid grid-cols-2 gap-6 text-center text-[13px] font-medium leading-tight sm:grid-cols-3`}
          >
            {features.map(({ icon: Icon, lines }) => (
              <li key={lines[0]}>
                <Icon
                  className="mx-auto mb-2 h-7 w-7 text-[#0A5FC4]"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <span className="block">
                  {lines[0]}
                  <br />
                  {lines[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visual}>
          <div className={styles.photo}>
            <Image
              src="/images/home/hero-banner.webp"
              alt="Payroll manager working on a laptop in a bright office"
              width={1440}
              height={554}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <ul className={styles.cards}>
            {statusCards.map(({ icon: Icon, label, color }) => (
              <li key={label} className={styles.card}>
                <Icon
                  className={`h-6 w-6 shrink-0 ${color}`}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className={styles.label}>{label}</span>
                <span
                  className={`${styles.tick} ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#12A150] p-[3px] text-white`}
                >
                  <Check strokeWidth={3.5} aria-hidden="true" />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`${styles.assurance} flex flex-wrap items-center justify-center gap-x-10 gap-y-6 px-4 py-8 text-[13px] leading-[18px]`}
        >
          {badges.map(({ icon: Icon, name, status }) => (
            <div key={name} className={`${styles.badge} flex items-center gap-3`}>
              {Icon ? (
                <Icon className="h-8 w-8" strokeWidth={1.4} aria-hidden="true" />
              ) : (
                <span
                  className={`${styles.fcc} text-2xl font-extrabold tracking-tighter`}
                  aria-hidden="true"
                >
                  FCC
                </span>
              )}
              <p>
                <strong className="block font-semibold">{name}</strong>
                {status}
              </p>
            </div>
          ))}
          <div
            className={`${styles.rating} flex flex-wrap items-center justify-center gap-x-5 gap-y-2`}
          >
            <span>Trusted by growing businesses worldwide</span>
            <span className="flex items-center gap-3">
              <span className="flex gap-px text-[#F59300]" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <span>
                <strong className="font-semibold">4.8/5</strong>{" "}
                <span className="text-[0.9em]">(2,500+ reviews)</span>
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="border-y border-slate-200 py-6">
        <CountryMarquee />
      </div>
    </section>
  );
}
