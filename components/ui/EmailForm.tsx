"use client";

import { useState, type FormEvent, type ReactNode } from "react";

type EmailFormProps = {
  /** Team inbox the message is addressed to. */
  to: string;
  subject: string;
  children: ReactNode;
  className?: string;
};

/** Longer mailto links are dropped by some browsers and email apps. */
const MAX_MAILTO_LENGTH = 1900;

/** One "Label: value" line per filled-in field, using each field's visible label. */
function buildMessage(form: HTMLFormElement) {
  const lines: string[] = [];
  for (const field of Array.from(form.elements)) {
    const isSelect = field instanceof HTMLSelectElement;
    if (!isSelect && !(field instanceof HTMLInputElement) && !(field instanceof HTMLTextAreaElement)) continue;

    const label = field.labels?.[0]?.textContent?.replace(/\*/g, "").replace(/\s+/g, " ").trim();
    if (!label) continue;

    if (field instanceof HTMLInputElement && field.type === "checkbox") {
      lines.push(`${label} ${field.checked ? "Yes" : "No"}`);
      continue;
    }
    const value = isSelect && field.value ? field.selectedOptions[0].text : field.value;
    if (value.trim()) lines.push(`${label}: ${value.trim()}`);
  }
  return lines.join("\r\n");
}

/**
 * The site is a static export with no form endpoint, so submitting opens a filled-in draft in the
 * visitor's email app. Nothing is sent until they press Send there, and the status text says so.
 */
export default function EmailForm({ to, subject, children, className }: EmailFormProps) {
  const [draft, setDraft] = useState<{ message: string; tooLong: boolean } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = buildMessage(event.currentTarget);
    const base = `mailto:${to}?subject=${encodeURIComponent(subject)}`;
    const full = `${base}&body=${encodeURIComponent(message)}`;
    const tooLong = full.length > MAX_MAILTO_LENGTH;

    setDraft({ message, tooLong });
    setCopied(false);
    window.location.href = tooLong ? base : full;
  };

  const handleCopy = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    // method="post" keeps field values out of the URL if the form is submitted before scripts load.
    <form method="post" onSubmit={handleSubmit} className={className}>
      {children}

      <div role="status">
        {draft && (
          <div className="mt-4 rounded-lg border border-[#d9e1e7] bg-[#e9f0f8] px-4 py-3 text-sm leading-6 text-[#103653]">
            <p className="font-bold">Your message is not sent yet.</p>
            <p>
              {draft.tooLong
                ? "It is too long to fill in automatically. Copy it, paste it into the email that opened, then press Send."
                : "We opened a draft in your email app. Press Send there to finish."}{" "}
              If no email opened, copy the message and send it to{" "}
              <a href={`mailto:${to}`} className="font-bold underline">
                {to}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-2 rounded-md border border-[#103653]/30 bg-white px-3 py-1.5 text-xs font-bold transition-colors hover:bg-slate-50"
            >
              {copied ? "Copied" : "Copy message"}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
