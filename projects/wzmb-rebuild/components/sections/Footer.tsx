import { brand } from "@/content/site-data";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="text-scene-safe mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-foreground-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>
        <p>
          {brand.location} · <a href={`mailto:${brand.email}`} className="hover:text-foreground">{brand.email}</a>
        </p>
      </div>
    </footer>
  );
}
