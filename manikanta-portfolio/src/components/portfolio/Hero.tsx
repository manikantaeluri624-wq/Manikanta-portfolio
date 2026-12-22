import { ArrowDown, Download, Mail, MapPin, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { profile } from "@/content/portfolio";

/** Types and erases each title in turn; the button beside it stops and restarts it. */
function TypingTitles({ titles }: { titles: string[] }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(titles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);
  const current = titles[index] ?? "";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused) return;
    let wait = deleting ? 38 : 75;
    if (!deleting && length === current.length) wait = 1700;
    if (deleting && length === 0) wait = 320;

    const timer = window.setTimeout(() => {
      if (!deleting && length === current.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % titles.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, wait);
    return () => window.clearTimeout(timer);
  }, [paused, deleting, length, current, titles.length]);

  const text = paused ? current : current.slice(0, length);

  return (
    <div className="flex min-h-10 items-center gap-3">
      <p className="font-display text-xl font-semibold sm:text-2xl" aria-hidden="true">
        <span className="text-gradient" data-testid="typing-text">
          {text}
        </span>
        <span className="caret ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.18em] bg-primary-glow" />
      </p>
      <p className="sr-only">{titles.join(", ")}</p>
      <button
        type="button"
        onClick={() => {
          setPaused((p) => !p);
          setLength(current.length);
          setDeleting(false);
        }}
        aria-label={paused ? "Play title animation" : "Pause title animation"}
        className="grid size-7 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary-glow/60 hover:text-foreground"
      >
        {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
      </button>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-svh w-full max-w-6xl items-center gap-14 px-5 pt-32 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10 lg:pt-28"
    >
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <p className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-mono text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-glow opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-primary-glow" />
          </span>
          B.Tech CSM · NSRIT
        </p>

        <h1 className="mt-7 text-5xl leading-[1.05] font-extrabold sm:text-6xl lg:text-7xl">
          {profile.greeting}
        </h1>
        <p className="mt-5 max-w-xl font-display text-2xl leading-snug font-semibold text-balance text-foreground/90 sm:text-3xl">
          {profile.tagline}
        </p>

        <div className="mt-6">
          <TypingTitles titles={profile.titles} />
        </div>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {profile.intro}
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild variant="hero" size="xl">
            <a href="#projects">
              View Projects <ArrowDown />
            </a>
          </Button>
          {profile.resumeUrl ? (
            <Button asChild variant="glass" size="xl">
              <a href={profile.resumeUrl} download="E_Manikanta_Resume.pdf">
                <Download /> Download Resume
              </a>
            </Button>
          ) : (
            <Button variant="glass" size="xl" disabled aria-describedby="resume-note">
              <Download /> Download Resume
            </Button>
          )}
          <Button asChild variant="glass" size="xl">
            <a href="#contact">
              <Mail /> Contact Me
            </a>
          </Button>
        </div>
        {profile.resumeUrl ? null : (
          <p id="resume-note" className="mt-3 font-mono text-xs text-muted-foreground">
            Resume download switches on once the file is added.
          </p>
        )}

        <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4 text-primary-glow" /> {profile.location}
        </p>
      </div>

      <div className="animate-in fade-in zoom-in-95 justify-self-center duration-1000 lg:justify-self-end">
        <div className="float-slow relative size-64 sm:size-80 lg:size-[25rem]">
          <div className="portrait-halo absolute inset-0 rounded-full" aria-hidden="true" />
          <div className="portrait-ring absolute inset-0 rounded-full" aria-hidden="true" />
          <div className="absolute inset-[5px] overflow-hidden rounded-full border-4 border-background bg-card">
            <img
              src={profile.portraitUrl}
              alt="Portrait of E. Manikanta"
              width={622}
              height={896}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="size-full object-cover object-[50%_32%]"
            />
          </div>
          <div className="glass absolute -bottom-3 left-1/2 w-max -translate-x-1/2 rounded-full px-4 py-2 font-mono text-xs text-foreground">
            <span className="text-primary-glow">{"</>"}</span> Code · AI · Healthcare
          </div>
        </div>
      </div>
    </section>
  );
}
