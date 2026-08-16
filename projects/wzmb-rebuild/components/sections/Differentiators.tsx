import { differentiators } from "@/content/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/ui/Reveal";

export function Differentiators() {
  return (
    <section id="differentiators" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="Built Differently"
        heading={differentiators.heading}
        subheading={differentiators.subheading}
      />

      <Reveal className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {differentiators.items.map((item, i) => (
          <GlassPanel key={item.title} className="flex flex-col p-6">
            <span className="font-heading text-sm text-accent-2">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-heading mt-3 text-base font-semibold text-foreground">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{item.body}</p>
          </GlassPanel>
        ))}
      </Reveal>
    </section>
  );
}
