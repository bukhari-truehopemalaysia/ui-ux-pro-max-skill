export function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "center",
}: {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`text-scene-safe max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
        {heading}
      </h2>
      {subheading && (
        <p className="mt-4 text-base leading-relaxed text-foreground-muted">{subheading}</p>
      )}
    </div>
  );
}
