import type { Metadata } from "next";
import IntegrationsPage, { metadata as pageMetadata } from "../product/integrations/page";

/** Same content as /product/integrations, which stays the canonical address. */
export const metadata: Metadata = {
  ...pageMetadata,
  alternates: { canonical: "https://zoikopayroll.com/product/integrations" },
};

export default IntegrationsPage;
