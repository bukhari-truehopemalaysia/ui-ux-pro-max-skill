import { hero } from "@/content/site-data";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "REPLACE_ME_WHATSAPP_NUMBER";

export function Hero() {
  return (
    <section
      id="hero"
      className="text-scene-safe relative flex min-h-[100svh] flex-col items-center justify-center px-6 text-center"
    >
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent-2">
        {hero.eyebrow}
      </p>
      <h1 className="font-heading max-w-4xl text-4xl font-semibold leading-tight text-foreground sm:text-6xl sm:leading-tight">
        {hero.headline}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
        {hero.subhead}
      </p>
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Magnetic>
          <Button href="#contact" variant="primary">
            {hero.primaryCta}
          </Button>
        </Magnetic>
        <Magnetic>
          <Button
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {hero.secondaryCta}
          </Button>
        </Magnetic>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.3em] text-foreground-muted/70">
        Scroll
      </div>
    </section>
  );
}
