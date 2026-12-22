"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { pricingFaqsInCategories, searchPricingFaq } from "./pricing-faq-search";

const quickFilterPills = [
  { label: "Plans", categories: ["Plans FAQ", "Plan Capacity FAQ"] },
  { label: "Worker-Months", categories: ["Billable Worker-Month (BWM)"] },
  { label: "Implementation", categories: ["Implementation Pricing FAQ"] },
  {
    label: "Multi-jurisdiction",
    categories: ["Multi-entity & Multi-jurisdiction FAQ"],
  },
  { label: "Upgrades", categories: ["Upgrades FAQ"] },
  {
    label: "Taxes & billing",
    categories: ["Tax & Filing Pricing FAQ", "Billing and Payment Terms FAQ"],
  },
  {
    label: "Enterprise",
    categories: [
      "Enterprise Contracts & SLAs FAQ",
      "Enterprise Procurement & Compliance FAQ",
    ],
  },
];

export default function PricingFaqsHeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [activePill, setActivePill] = useState<string | null>(null);

  const pill = quickFilterPills.find(({ label }) => label === activePill);
  const heading = pill?.label ?? submitted;
  const results = pill
    ? pricingFaqsInCategories(pill.categories)
    : searchPricingFaq(submitted);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActivePill(null);
    setSubmitted(searchQuery.trim());
  };

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#0B2338E5] text-white overflow-hidden">
      {/* Background Image Overlay with Dark Tint */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url('/images/pricing/9.jpg')` }}
      />

      <div className="relative max-w-4xl mx-auto text-center space-y-8">
        <div className="flex items-center justify-center gap-2">
          <span className="text-xs font-extrabold tracking-[1px] text-[#7FC1EE] uppercase flex items-center">
            <span className="text-sm font-bold mr-1.5 -skew-x-12 inline-block text-[#7FC1EE]">
              /
            </span>
            PRICING FAQS
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight leading-tight max-w-3xl mx-auto">
          Clear answers about Zoiko Payroll pricing, plans and procurement.
        </h1>

        {/* Subtitle Description */}
        <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed max-w-2xl mx-auto">
          Search or browse direct answers about plans, Billable Worker-Months,
          implementation, multi-jurisdiction and multi-entity pricing, upgrades,
          downgrades, taxes, billing and enterprise procurement — with current
          amounts always resolved from the live price catalog, not this page.
        </p>

        {/* Search Bar Form */}
        <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl p-2 flex items-center shadow-xl border border-slate-200">
            <div className="pl-3 pr-2 text-slate-400">
              <Search className="w-4 h-4 stroke-[2.5]" />
            </div>
            <input
              type="search"
              aria-label="Search pricing questions"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim() === "") setSubmitted("");
              }}
              placeholder="Search pricing questions — e.g. Billable Worker-Month, upgrade, taxes"
              className="w-full py-2 text-xs sm:text-sm text-[#07243B] bg-transparent focus:outline-none font-medium placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#2C8FD1] to-[#0B4C78] hover:bg-[#08629e] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </div>
        </form>

        {/* Quick Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {quickFilterPills.map(({ label }) => (
            <button
              key={label}
              type="button"
              aria-pressed={activePill === label}
              onClick={() => {
                setActivePill(activePill === label ? null : label);
                setSearchQuery("");
                setSubmitted("");
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors backdrop-blur-xs cursor-pointer ${
                activePill === label
                  ? "bg-white text-[#07243B] border-white"
                  : "bg-[#FFFFFF1A] hover:bg-white/20 text-white border-[#FFFFFF4D]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Search and category results */}
        <div role="status" className={heading === "" ? "hidden" : undefined}>
          {heading !== "" && (
            <div className="max-w-2xl mx-auto rounded-2xl bg-white text-left text-[#07243B] shadow-xl overflow-hidden">
              <p className="px-5 py-3 bg-[#E9F0F6] text-xs font-bold break-words">
                {results.length} {results.length === 1 ? "result" : "results"}{" "}
                for “{heading}”
              </p>
              {results.length > 0 ? (
                <ul
                  tabIndex={0}
                  aria-label="Matching questions"
                  className="max-h-96 overflow-y-auto divide-y divide-slate-200"
                >
                  {results.map((result) => (
                    <li key={result.question} className="px-5 py-4 space-y-1.5">
                      <p className="text-[11px] text-slate-500 font-medium">
                        {result.category}
                      </p>
                      <h2 className="text-sm font-bold">{result.question}</h2>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        {result.answer}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-5 py-4 text-sm text-slate-600">
                  No matching questions. Try a different word, or{" "}
                  <a
                    href="/zoiko-payroll-contact"
                    className="font-bold text-[#0A78C3] hover:underline"
                  >
                    contact us
                  </a>
                  .
                </p>
              )}
            </div>
          )}
        </div>

        {/* Bottom Disclaimer Notice */}
        <div className="pt-4 max-w-150 mx-auto">
          <p className="text-[11px] text-[#DCE9F3] font-medium leading-relaxed">
            This page explains commercial concepts and rules. It does not expose
            negotiated Enterprise pricing, and current prices, limits and
            availability always come from the live price catalog and coverage
            registry, not from this FAQ.
          </p>
        </div>
      </div>
    </section>
  );
}
