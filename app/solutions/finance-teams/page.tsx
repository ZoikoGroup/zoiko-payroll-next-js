import type { Metadata } from "next";
import {
  HeroSection,
  OperatingRealitySection,
  ResponsibilitySection,
  OversightCenterSection,
  TotalsScopeSection,
  VarianceSection,
  ReconciliationSection,
  MaterialChangeSection,
  IntegrationsSection,
  AuditEvidenceSection,
  FaqSection,
  CtaSection,
} from "@/components/finance-teams";

export const metadata: Metadata = {
  title: "Payroll for Finance Teams | Zoiko Payroll",
  description:
    "Scoped totals, explainable variance and reconciliation evidence — connected to your finance and ERP systems without handing finance unnecessary employee-level detail.",
};

export default function FinanceTeamsPage() {
  return (
    <>
      <HeroSection />
      <OperatingRealitySection />
      <ResponsibilitySection />
      <OversightCenterSection />
      <TotalsScopeSection />
      <VarianceSection />
      <ReconciliationSection />
      <MaterialChangeSection />
      <IntegrationsSection />
      <AuditEvidenceSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
