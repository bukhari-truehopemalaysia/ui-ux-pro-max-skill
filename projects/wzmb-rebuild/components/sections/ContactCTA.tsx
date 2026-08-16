"use client";

import { useState, type FormEvent } from "react";
import { contact, brand, coreTiers } from "@/content/site-data";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { emailjsConfigured, sendAuditRequest } from "@/lib/emailjs";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "REPLACE_ME_WHATSAPP_NUMBER";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactCTA() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!emailjsConfigured) return;

    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      await sendAuditRequest({
        name: String(data.get("name") || ""),
        phone: String(data.get("phone") || ""),
        email: String(data.get("email") || ""),
        message: String(data.get("message") || ""),
        packageInterest: String(data.get("packageInterest") || ""),
      });
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-28 sm:py-36">
      <div className="text-scene-safe text-center">
        <h2 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          {contact.heading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-foreground-muted">
          {contact.subheading}
        </p>
      </div>

      <GlassPanel className="mt-12 p-6 sm:p-10">
        {!emailjsConfigured && (
          <p className="mb-6 rounded-xl border border-accent-2/30 bg-accent-2/10 px-4 py-3 text-sm text-foreground-muted">
            The audit-request form isn&apos;t connected yet — for now, tap{" "}
            <span className="font-medium text-accent-2">WhatsApp Us</span> below and we&apos;ll
            reply within one business day.
          </p>
        )}

        <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm text-foreground-muted">
            Name
            <input
              required
              name="name"
              type="text"
              className="focus-ring rounded-xl border border-border bg-bg-elevated px-4 py-3 text-foreground outline-none"
              placeholder="Your name"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-foreground-muted">
            Phone / WhatsApp
            <input
              required
              name="phone"
              type="tel"
              className="focus-ring rounded-xl border border-border bg-bg-elevated px-4 py-3 text-foreground outline-none"
              placeholder="+60 12-345 6789"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-foreground-muted">
            Email
            <input
              required
              name="email"
              type="email"
              className="focus-ring rounded-xl border border-border bg-bg-elevated px-4 py-3 text-foreground outline-none"
              placeholder="you@business.com"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-foreground-muted">
            Package you&apos;re interested in
            <select
              name="packageInterest"
              defaultValue=""
              className="focus-ring rounded-xl border border-border bg-bg-elevated px-4 py-3 text-foreground outline-none"
            >
              <option value="" disabled>
                Select a package
              </option>
              {coreTiers.map((tier) => (
                <option key={tier.name} value={tier.name}>
                  {tier.name}
                </option>
              ))}
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm text-foreground-muted sm:col-span-2">
            What are you looking to grow?
            <textarea
              name="message"
              rows={4}
              className="focus-ring resize-none rounded-xl border border-border bg-bg-elevated px-4 py-3 text-foreground outline-none"
              placeholder={contact.formNote}
            />
          </label>

          <div className="flex flex-col items-center gap-4 sm:col-span-2 sm:flex-row sm:justify-between">
            <button
              type="submit"
              disabled={!emailjsConfigured || status === "sending"}
              className="focus-ring w-full cursor-pointer rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#6f79e0] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              {status === "sending" ? "Sending…" : "Book Free 15-Min Audit"}
            </button>
            <Magnetic>
              <Button
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </Button>
            </Magnetic>
          </div>

          {status === "sent" && (
            <p className="text-sm text-accent-2 sm:col-span-2">
              Thanks — we&apos;ll be in touch within 1 business day.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400 sm:col-span-2">
              Something went wrong sending that — please WhatsApp us instead.
            </p>
          )}
        </form>
      </GlassPanel>

      <p className="text-scene-safe mt-8 text-center text-sm text-foreground-muted">
        {brand.email} · {brand.location} · {brand.sla}
      </p>
    </section>
  );
}
