import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./effects";

/** A detail that has not been filled in yet, shown so it cannot be mistaken for real content. */
export function Placeholder({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      data-placeholder
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed border-primary-glow/40 px-3 py-1 font-mono text-xs text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28"
    >
      <Reveal>
        <p className="font-mono text-xs tracking-[0.28em] text-primary-glow uppercase">{eyebrow}</p>
        <h2
          id={`${id}-title`}
          className="mt-4 max-w-3xl text-3xl font-bold text-balance sm:text-4xl md:text-5xl"
        >
          {title}
        </h2>
        {lead ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {lead}
          </p>
        ) : null}
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}
