import { servicePillars, sectors } from "@/content/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/ui/Reveal";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="What We Do"
        heading="One agency, the full digital stack."
        subheading="Consolidate your vendor relationships into a single operational partner."
      />

      <Reveal className="mt-14 grid gap-5 sm:grid-cols-3">
        {servicePillars.map((pillar) => (
          <GlassPanel key={pillar.key} className="p-7">
            <h3 className="font-heading text-lg font-semibold text-foreground">{pillar.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{pillar.body}</p>
          </GlassPanel>
        ))}
      </Reveal>

      <div className="text-scene-safe mt-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground-muted">
          Sectors we work with
        </p>
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {sectors.map((sector) => (
            <li
              key={sector}
              className="glass-panel px-4 py-2 text-xs text-foreground-muted sm:text-sm"
            >
              {sector}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
