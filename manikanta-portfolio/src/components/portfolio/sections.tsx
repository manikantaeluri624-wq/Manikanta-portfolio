import {
  Award,
  Brain,
  Briefcase,
  CalendarDays,
  Code2,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Medal,
  Plus,
  Trophy,
  type LucideIcon,
} from "lucide-react";

import {
  about,
  achievements,
  education,
  internship,
  profile,
  skills,
  type SkillGroup,
} from "@/content/portfolio";
import { Reveal, trackSpotlight } from "./effects";
import { Placeholder, Section } from "./shared";

const interestIcons: LucideIcon[] = [Code2, Brain, HeartPulse, Lightbulb];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="01 · About me"
      title={
        <>
          Curious by nature, <span className="text-gradient">a builder by habit.</span>
        </>
      }
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {about.interests.map((item, i) => {
            const Icon = interestIcons[i] ?? Code2;
            return (
              <li key={item.title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="glass spotlight h-full rounded-2xl p-5" onMouseMove={trackSpotlight}>
                    <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary-glow">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

const groupOrder: SkillGroup[] = ["Languages", "Web", "Tools & Cloud"];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="02 · Skills"
      title={
        <>
          The toolkit I'm <span className="text-gradient">building with.</span>
        </>
      }
      lead="Languages, web technologies and tools I work with across my coursework and projects."
    >
      <div className="space-y-10">
        {groupOrder.map((group) => (
          <div key={group}>
            <Reveal>
              <h3 className="font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">{group}</h3>
            </Reveal>
            <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
              {skills
                .filter((s) => s.group === group)
                .map((skill, i) => (
                  <li key={skill.name}>
                    <Reveal delay={i * 70} className="h-full">
                      <div
                        className="glass spotlight h-full rounded-2xl p-5"
                        onMouseMove={trackSpotlight}
                        data-cursor
                        data-testid="skill-card"
                      >
                        <span className="grid h-11 w-fit min-w-11 place-items-center rounded-xl bg-accent px-2.5 font-mono text-sm font-medium text-primary-glow">
                          {skill.mark}
                        </span>
                        <p className="mt-4 font-display text-lg font-semibold">{skill.name}</p>
                        <div className="signal mt-4" aria-hidden="true" />
                      </div>
                    </Reveal>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Internship() {
  return (
    <Section
      id="experience"
      eyebrow="03 · Internship"
      title={
        <>
          Hands-on with <span className="text-gradient">real data.</span>
        </>
      }
    >
      <Reveal>
        <article className="glass spotlight rounded-3xl p-6 sm:p-9" onMouseMove={trackSpotlight}>
          <div className="grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)]">
            <span className="bg-brand-gradient grid size-14 place-items-center rounded-2xl text-primary-foreground shadow-glow">
              <Briefcase className="size-6" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 className="text-2xl font-bold">{internship.role}</h3>
                {internship.period ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <CalendarDays className="size-3.5" /> {internship.period}
                  </span>
                ) : (
                  <Placeholder>
                    <Plus className="size-3" /> Add internship dates
                  </Placeholder>
                )}
              </div>
              <p className="mt-1 text-lg text-primary-glow">{internship.company}</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{internship.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
                {internship.focus.map((f) => (
                  <li key={f} className="rounded-full bg-accent px-3.5 py-1.5 text-sm text-accent-foreground">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="05 · Education"
      title={
        <>
          Where I'm <span className="text-gradient">learning.</span>
        </>
      }
    >
      <Reveal>
        <article className="glass spotlight rounded-3xl p-6 sm:p-9" onMouseMove={trackSpotlight}>
          <div className="grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)]">
            <span className="bg-brand-gradient grid size-14 place-items-center rounded-2xl text-primary-foreground shadow-glow">
              <GraduationCap className="size-6" />
            </span>
            <div className="min-w-0">
              <h3 className="text-xl font-bold sm:text-2xl">{education.degree}</h3>
              <p className="mt-1 text-lg text-primary-glow">{education.school}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-accent px-3.5 py-1.5 text-sm text-accent-foreground">
                  {education.status}
                </span>
                {education.period ? (
                  <span className="font-mono text-xs text-muted-foreground">{education.period}</span>
                ) : (
                  <Placeholder>
                    <Plus className="size-3" /> Add course years
                  </Placeholder>
                )}
              </div>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}

const achievementIcons: LucideIcon[] = [Medal, Code2, Award, Trophy];

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="06 · Achievements"
      title={
        <>
          Milestones <span className="text-gradient">along the way.</span>
        </>
      }
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {achievements.map((group, i) => {
          const Icon = achievementIcons[i] ?? Award;
          return (
            <li key={group.title}>
              <Reveal delay={i * 80} className="h-full">
                <div className="glass spotlight h-full rounded-2xl p-6" onMouseMove={trackSpotlight}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary-glow">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="text-lg font-semibold">{group.title}</h3>
                  </div>
                  {group.items.length > 0 ? (
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-glow" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Placeholder className="mt-4">
                      <Plus className="size-3" /> {group.hint}
                    </Placeholder>
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-3 px-5 py-8 text-sm text-muted-foreground sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.tagline}
        </p>
        <a href="#home" className="text-foreground hover:text-primary-glow">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
