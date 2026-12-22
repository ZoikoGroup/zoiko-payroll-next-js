const DIRECTORY = "/global-payroll/jurisdiction-guides";

/** Where each country's guide content lives today; there are no per-country guide pages yet. */
const guideLinks: Record<string, string> = {
  US: `${DIRECTORY}#guide-us`,
  DE: `${DIRECTORY}#guide-de`,
  SG: `${DIRECTORY}#guide-sg`,
  BR: `${DIRECTORY}#guide-br`,
  FR: `${DIRECTORY}#guide-fr`,
  GB: "/resources/jurisdiction-guides#uk-guide",
};

/** Countries without published guide content open the guide directory. */
export function guideHref(code: string) {
  return guideLinks[code] ?? `${DIRECTORY}#guide-directory`;
}

/** Sent by the "Browse by region" links so the guide index filters to that region. */
export const REGION_EVENT = "country-guides:region";
