import type { Metadata } from "next";
import SecurityPage, { metadata as pageMetadata } from "../product/security/page";

/** Same content as /product/security, which stays the canonical address. */
export const metadata: Metadata = {
  ...pageMetadata,
  alternates: { canonical: "https://zoikopayroll.com/product/security" },
};

export default SecurityPage;
