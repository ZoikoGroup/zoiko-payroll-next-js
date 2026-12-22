"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import StatusPill from "./StatusPill";
import { searchMarkets } from "./markets";

export default function DirectorySearch() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");

  const results = searchMarkets(submitted);

  // Handled in the page, so the search term never reaches the URL.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(query.trim());
  };

  return (
    <>
      <form
        className="mt-6 flex flex-col gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0px_8px_24px_-12px_rgba(8,19,43,0.15)] sm:flex-row"
        onSubmit={handleSubmit}
      >
        <label htmlFor="market-search" className="sr-only">
          Search country, territory, ISO code or alias
        </label>
        <input
          id="market-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            if (event.target.value.trim() === "") setSubmitted("");
          }}
          placeholder="Search country, territory, ISO code or alias…"
          className="min-w-0 flex-1 rounded-lg px-3.5 py-4 text-sm text-slate-900 placeholder:text-neutral-500 focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold leading-6 text-white transition-all duration-200 hover:-translate-y-0.5"
        >
          Search directory
        </button>
      </form>

      <div role="status">
        {submitted !== "" && (
          <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <p className="break-words border-b border-slate-200 bg-gray-50 px-4 py-3 text-xs leading-4 text-slate-500">
              {results.length} {results.length === 1 ? "result" : "results"} for “{submitted}”
            </p>
            {results.length > 0 ? (
              <>
                <ul>
                  {results.map((market) => (
                    <li
                      key={market.code}
                      className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5"
                    >
                      <span>
                        <span className="block text-sm font-bold leading-5 text-slate-900">
                          {market.name}
                        </span>
                        <span className="block text-xs leading-4 text-slate-500">
                          {market.type} · {market.region} · {market.code}
                        </span>
                      </span>
                      <StatusPill state={market.state} label={market.label} />
                    </li>
                  ))}
                </ul>
                <Link
                  href="/global-payroll/jurisdiction-coverage"
                  className="block px-4 py-3 text-xs font-semibold leading-5 text-blue-600 hover:underline"
                >
                  View documented coverage <span aria-hidden="true">→</span>
                </Link>
              </>
            ) : (
              <p className="px-4 py-4 text-sm leading-5 text-gray-700">
                No matching market is listed here. Check the spelling or try an ISO code, or{" "}
                <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
                  contact us
                </Link>{" "}
                to confirm availability.
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}
