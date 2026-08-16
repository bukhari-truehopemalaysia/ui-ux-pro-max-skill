import { problems } from "@/content/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/ui/Reveal";

export function Problem() {
  return (
    <section id="problem" className="mx-auto max-w-5xl px-6 py-28 sm:py-36">
      <SectionHeading heading={problems.heading} subheading={problems.subheading} />

      <Reveal className="mt-14 grid gap-5 sm:grid-cols-3">
        {problems.points.map((point) => (
          <GlassPanel key={point.title} className="p-6">
            <h3 className="font-heading text-lg font-semibold text-foreground">{point.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{point.body}</p>
          </GlassPanel>
        ))}
      </Reveal>
    </section>
  );
}
