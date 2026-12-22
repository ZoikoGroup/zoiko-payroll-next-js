"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "How does payroll integrate with my ERP?",
    answer:
      "Approved payroll accounting output is mapped into journals and delivered to your finance/ERP system through an approved method, then reconciled against target-system evidence.",
  },
  {
    question: "What finance/ERP systems are supported?",
    answer:
      "NetSuite and Microsoft Dynamics 365 are API-supported, QuickBooks Online uses file or managed exchange, SAP S/4HANA is available with implementation, and Xero requires validation for your account. Exact ledger, dimension, version and entity scope is confirmed during fit validation.",
  },
  {
    question: "Does Zoiko Payroll post directly to my ERP?",
    answer:
      "It depends on the system and approved method. Validated journals are delivered by API, file or managed exchange, and your ERP confirms receipt. A journal is shown as Posted only where evidence from the target system supports it, so delivery alone is never treated as posting.",
  },
  {
    question: "How does chart of accounts and dimension mapping work?",
    answer:
      "Payroll accounting categories map to your GL accounts, payroll entities map to the target company, legal entity or ledger, and payroll organization maps to cost center or department. Project, grant and location dimensions apply only where supported. Unmapped values create an exception for review and are never guessed.",
  },
  {
    question: "How is duplicate posting prevented?",
    answer:
      "Each journal has its own ID and tracked state, and rejected deliveries are retried using idempotency rules defined during implementation. Posted journals are never overwritten, and reconciliation checks identity, amount and line count against the target system so differences are visible.",
  },
  {
    question: "What happens with a closed accounting period?",
    answer:
      "If your ERP rejects a journal, it is shown as a target rejection and stays open as an exception until it is resolved and retried. It is not marked as posted. How closed periods should be handled for your ledger is confirmed during fit validation.",
  },
  {
    question: "What happens if a journal is posted incorrectly?",
    answer:
      "The posted journal is never overwritten. It is corrected with a governed reversal, correction or superseding journal where supported, so the original entry and its history remain traceable.",
  },
  {
    question: "What does reconciliation check?",
    answer:
      "Reconciliation compares expected and actual results across identity, amount, line count, entity, currency, dimensions, status, variance and evidence. A journal is complete only when it is reconciled, not when it is sent.",
  },
  {
    question: "My ERP isn't listed — what do I do?",
    answer:
      "Not currently listed does not mean unsupported. Contact an integration specialist with your finance/ERP system, entities and desired accounting outcome, and they will review fit before any implementation commitment. Do not include credentials, bank information, payroll files, GL extracts or employee data.",
  },
  {
    question: "How do I get integration support?",
    answer:
      "Existing customers can contact Integration Support about posting failures, target rejections, reconciliation variances and mapping issues. For a new ERP or expanded scope, start with fit validation. Security concerns go through the secure support process.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#EDF4FA] py-20 px-4 sm:px-6 lg:px-8 text-[#0F172A]">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-wider text-[#0A8FD0] uppercase">
            <span className="text-base leading-none">/</span>
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-[36px] font-bold tracking-tight text-[#0F172A]">
            Questions about Finance & ERP integrations
          </h2>
        </div>

        {/* Accordion List */}
        <div className="divide-y divide-slate-200/70 border-b border-slate-200/70">
          {faqData.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between text-left py-2 gap-4 group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-semibold text-[#0F172A] group-hover:text-[#0A8FD0] transition-colors">
                    {faq.question}
                  </span>
                  <span className="shrink-0 text-[#0A8FD0]">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-2 pb-3 pr-8 text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
