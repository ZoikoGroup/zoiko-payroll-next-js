import type { AvailabilityState } from "./StatusPill";

export type Market = {
  name: string;
  /** ISO 3166 code. */
  code: string;
  type: "Country" | "Territory" | "State";
  region: string;
  state: AvailabilityState;
  label: string;
  aliases?: string[];
};

/** Only markets whose status is already published on the site; add new ones here to make them searchable. */
export const markets: Market[] = [
  { name: "Australia", code: "AU", type: "Country", region: "Asia Pacific", state: "available", label: "Available", aliases: ["AUS"] },
  { name: "Austria", code: "AT", type: "Country", region: "Europe", state: "limited", label: "Limited availability", aliases: ["AUT", "Österreich"] },
  { name: "Bahrain", code: "BH", type: "Country", region: "Middle East", state: "partner", label: "Partner-supported", aliases: ["BHR"] },
  { name: "Belgium", code: "BE", type: "Country", region: "Europe", state: "available", label: "Available", aliases: ["BEL"] },
  { name: "Bermuda", code: "BM", type: "Territory", region: "North America", state: "planned", label: "Planned", aliases: ["BMU"] },
  { name: "Brazil", code: "BR", type: "Country", region: "South America", state: "partner", label: "Partner-supported", aliases: ["BRA", "Brasil"] },
  { name: "Canada", code: "CA", type: "Country", region: "North America", state: "available", label: "Available", aliases: ["CAN"] },
  { name: "Curaçao", code: "CW", type: "Territory", region: "Caribbean", state: "review", label: "Needs review", aliases: ["CUW"] },
  { name: "Georgia", code: "GE", type: "Country", region: "Caucasus", state: "available", label: "Available", aliases: ["GEO"] },
  { name: "Georgia, US", code: "US-GA", type: "State", region: "North America", state: "na", label: "Not applicable", aliases: ["Georgia"] },
  { name: "Germany", code: "DE", type: "Country", region: "Europe", state: "limited", label: "Limited availability", aliases: ["DEU", "Deutschland"] },
  { name: "India", code: "IN", type: "Country", region: "Asia Pacific", state: "planned", label: "Planned", aliases: ["IND", "Bharat"] },
  { name: "Puerto Rico", code: "PR", type: "Territory", region: "North America", state: "planned", label: "Planned", aliases: ["PRI"] },
  { name: "Singapore", code: "SG", type: "Country", region: "Asia Pacific", state: "available", label: "Available", aliases: ["SGP"] },
  { name: "United Kingdom", code: "GB", type: "Country", region: "Europe", state: "available", label: "Available", aliases: ["UK", "GBR", "Great Britain", "Britain"] },
  { name: "United States", code: "US", type: "Country", region: "North America", state: "available", label: "Available", aliases: ["USA", "America", "United States of America"] },
];

/** Ignores case, accents and punctuation, so "U.K." and "curacao" both match. */
function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f.]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Exact name, code or alias wins; otherwise any word starting with the query matches. */
export function searchMarkets(query: string): Market[] {
  const term = normalize(query);
  if (!term) return [];

  const indexed = markets.map((market) => ({
    market,
    terms: [market.name, market.code, ...(market.aliases ?? [])].map(normalize),
  }));

  const exact = indexed.filter(({ terms }) => terms.includes(term));
  const matches = exact.length
    ? exact
    : indexed.filter(({ terms }) => terms.some((item) => ` ${item}`.includes(` ${term}`)));

  return matches.map(({ market }) => market);
}
