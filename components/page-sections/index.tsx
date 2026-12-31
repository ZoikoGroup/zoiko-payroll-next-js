import type { ReactNode } from "react";
import Link from "next/link";
import Reveal from "../ui/Reveal";
import Eyebrow from "../payroll-teams/Eyebrow";
import SectionHeading from "../payroll-teams/SectionHeading";

/** Data-driven sections shared by pages that do not need bespoke layouts. */

export type Action = { label: string; href: string };
export type Card = { title: string; description: string; link?: Action };

const buttonBase =
  "flex min-h-11 items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5";

function Actions({ primary, secondary }: { primary: Action; secondary?: Action }) {
  return (
    <>
      <Link href={primary.href} className={`${buttonBase} bg-blue-600`}>
        {primary.label}
      </Link>
      {secondary && (
        <Link href={secondary.href} className={`${buttonBase} border border-white/25 bg-white/5`}>
          {secondary.label}
        </Link>
      )}
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  primary,
  secondary,
  points = [],
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primary: Action;
  secondary?: Action;
  points?: string[];
  image?: { src: string; alt: string };
}) {
  return (
    <section className="bg-radial-[at_75%_0%] from-[#123B5E] via-[#0B2545] via-55% to-[#071A2E] py-14 sm:py-16">
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          image ? "grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14" : ""
        }`}
      >
        <Reveal>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-6 text-slate-300">{description}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Actions primary={primary} secondary={secondary} />
          </div>
          {points.length > 0 && (
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm leading-5 text-slate-300">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
        {image && (
          <Reveal delay={120}>
            <img
              src={image.src}
              alt={image.alt}
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  muted = false,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t border-slate-200 py-16 sm:py-20 ${
        muted ? "bg-[#F6F8FC]" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading wide eyebrow={eyebrow} title={title} description={description} />
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function CardGrid({ cards }: { cards: Card[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <div key={card.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-bold leading-6 text-slate-900">{card.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{card.description}</p>
          {card.link && (
            <Link
              href={card.link.href}
              className="mt-auto pt-4 text-sm font-semibold text-blue-600 hover:underline"
            >
              {card.link.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

export function StepList({ steps }: { steps: Card[] }) {
  return (
    <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 font-mono text-sm font-bold text-blue-600"
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <h3 className="mt-4 text-base font-bold leading-6 text-slate-900">{step.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}

export function DataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-2xl border-collapse text-left text-sm leading-6">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-slate-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-5 py-3 text-xs font-bold uppercase tracking-wide text-slate-500"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([heading, ...cells]) => (
            <tr key={heading} className="border-t border-slate-200 align-top">
              <th scope="row" className="px-5 py-4 font-bold text-slate-900">
                {heading}
              </th>
              {cells.map((cell, index) => (
                <td key={index} className="px-5 py-4 text-slate-600">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="mt-6 rounded-r-lg border-l-4 border-blue-600 bg-blue-50 px-5 py-4 text-sm leading-6 text-slate-700">
      {children}
    </p>
  );
}

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="max-w-4xl">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-slate-200">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              className="shrink-0 text-lg text-blue-600 transition-transform group-open:rotate-45"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="pb-5 text-sm leading-6 text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBanner({
  title,
  description,
  primary,
  secondary,
}: {
  title: string;
  description: string;
  primary: Action;
  secondary?: Action;
}) {
  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl bg-radial-[at_50%_0%] from-[#123B5E] via-[#0B2545] via-55% to-[#071A2E] px-6 py-14 text-center sm:px-10">
            <h2 className="mx-auto max-w-2xl text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-6 text-slate-300">{description}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Actions primary={primary} secondary={secondary} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const fieldClasses =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20";

/** Labelled input for use inside EmailForm, which reads the visible label. */
export function Field({
  id,
  label,
  type = "text",
  required = false,
  options,
  multiline = false,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
  multiline?: boolean;
  autoComplete?: string;
}) {
  const shared = { id, name: id, required, className: fieldClasses };
  return (
    <div className={multiline ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="text-sm font-semibold text-slate-900">
        {label}
        {required && " *"}
      </label>
      {options ? (
        <select {...shared} defaultValue="">
          <option value="">Select</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea {...shared} rows={4} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} />
      )}
    </div>
  );
}

export const submitClasses = `${buttonBase} mt-6 w-full cursor-pointer bg-blue-600 sm:w-auto`;
