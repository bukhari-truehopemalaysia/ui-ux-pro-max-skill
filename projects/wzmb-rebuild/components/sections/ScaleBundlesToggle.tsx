"use client";

import { useState } from "react";
import type { ScaleBundle, AddOn } from "@/content/site-data";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function ScaleBundlesToggle({
  scaleBundles,
  addOns,
}: {
  scaleBundles: ScaleBundle[];
  addOns: AddOn[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-16">
      <div className="text-scene-safe text-center">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="focus-ring cursor-pointer text-sm font-medium text-accent-2 underline-offset-4 hover:underline"
          aria-expanded={open}
          aria-controls="scale-bundles-panel"
        >
          {open ? "Hide premium scale bundles & add-ons" : "View premium scale bundles & standalone add-ons"}
        </button>
      </div>

      {open && (
        <div id="scale-bundles-panel" className="mt-10 space-y-10">
          <div className="grid gap-5 sm:grid-cols-3">
            {scaleBundles.map((bundle) => (
              <GlassPanel
                key={bundle.name}
                className={`p-6 ${bundle.bestValue ? "border-accent-2/50" : ""}`}
              >
                {bundle.bestValue && (
                  <span className="mb-2 inline-block rounded-full bg-accent-2/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-2">
                    Best Value
                  </span>
                )}
                <h4 className="font-heading text-base font-semibold text-foreground">{bundle.name}</h4>
                <p className="mt-1 font-heading text-2xl font-semibold text-foreground">
                  RM {bundle.monthly.toLocaleString()}
                  <span className="text-sm font-normal text-foreground-muted">/mo</span>
                </p>
                <p className="mt-2 text-xs text-foreground-muted">{bundle.target}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-foreground-muted">
                  {bundle.includes.map((line) => (
                    <li key={line}>· {line}</li>
                  ))}
                </ul>
              </GlassPanel>
            ))}
          </div>

          <div>
            <p className="text-scene-safe text-center text-xs font-semibold uppercase tracking-[0.2em] text-foreground-muted">
              Standalone services
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {addOns.map((addon) => (
                <div
                  key={addon.name}
                  className="glass-panel flex items-center justify-between gap-3 px-4 py-3 text-sm"
                >
                  <span className="text-foreground-muted">{addon.name}</span>
                  <span className="font-heading whitespace-nowrap text-foreground">{addon.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
