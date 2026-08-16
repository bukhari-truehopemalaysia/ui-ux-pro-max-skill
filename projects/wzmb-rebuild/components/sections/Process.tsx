import { process } from "@/content/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-5xl px-6 py-28 sm:py-36">
      <SectionHeading heading={process.heading} />

      <Reveal className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.15}>
        {process.steps.map((step, i) => (
          <div key={step.title} className="glass-panel relative p-6">
            <span className="font-heading text-3xl font-semibold text-accent/60">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-heading mt-3 text-base font-semibold text-foreground">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{step.body}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
