import { coreTiers, scaleBundles, addOns } from "@/content/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal } from "@/components/ui/Reveal";
import { ScaleBundlesToggle } from "./ScaleBundlesToggle";

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="Pricing"
        heading="Radically transparent pricing."
        subheading="Fifty percent deposit to start. Month-to-month after that — no lock-in contracts."
      />

      <Reveal className="mt-14 grid gap-6 lg:grid-cols-3">
        {coreTiers.map((tier) => (
          <TiltCard
            key={tier.name}
            className={`glass-panel relative flex flex-col p-8 ${
              tier.mostPopular ? "border-accent/60 shadow-[0_0_50px_-15px_var(--accent-soft)]" : ""
            }`}
          >
            {tier.mostPopular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                Most Popular
              </span>
            )}
            <h3 className="font-heading text-xl font-semibold text-foreground">{tier.name}</h3>
            <p className="mt-4 font-heading text-4xl font-semibold text-foreground">
              RM {tier.monthly.toLocaleString()}
              <span className="text-base font-normal text-foreground-muted">/mo</span>
            </p>
            <p className="mt-1 text-xs text-foreground-muted">
              + RM {tier.setup.toLocaleString()} one-time setup
            </p>
            <p className="mt-4 text-sm text-foreground-muted">{tier.target}</p>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm text-foreground-muted">
              {tier.includes.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-accent-2">✓</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="focus-ring mt-8 inline-flex cursor-pointer items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#6f79e0]"
            >
              Get started
            </a>
          </TiltCard>
        ))}
      </Reveal>

      <ScaleBundlesToggle scaleBundles={scaleBundles} addOns={addOns} />
    </section>
  );
}
