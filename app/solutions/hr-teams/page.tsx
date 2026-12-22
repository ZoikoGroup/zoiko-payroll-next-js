import type { Metadata } from "next";
import {
  HeroSection,
  StatsBandSection,
  OperatingRealitySection,
  ResponsibilitySection,
  AlignmentCenterSection,
  ChangeObjectSection,
  TimingLawSection,
  ExceptionSection,
  ReviewApprovalSection,
  EmployeeRecordsSection,
  CorrectionsSection,
  IntegrationsSection,
  SecuritySection,
  CtaSection,
} from "@/components/hr-teams";

export const metadata: Metadata = {
  title: "Payroll for HR Teams | Zoiko Payroll",
  description:
    "A controlled view of payroll-relevant changes, effective dates and record status — while calculation and approval stay with payroll.",
};

export default function HrTeamsPage() {
  return (
    <>
      <HeroSection />
      <StatsBandSection />
      <OperatingRealitySection />
      <ResponsibilitySection />
      <AlignmentCenterSection />
      <ChangeObjectSection />
      <TimingLawSection />
      <ExceptionSection />
      <ReviewApprovalSection />
      <EmployeeRecordsSection />
      <CorrectionsSection />
      <IntegrationsSection />
      <SecuritySection />
      <CtaSection />
    </>
  );
}
