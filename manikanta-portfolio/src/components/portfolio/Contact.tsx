import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Plus, Send, type LucideIcon } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/portfolio";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";
import { Reveal } from "./effects";
import { Placeholder, Section } from "./shared";

const emptyForm = { name: "", email: "", subject: "", message: "", trap: "" };
type Field = "name" | "email" | "subject" | "message";

function ContactLink({
  icon: Icon,
  label,
  href,
  text,
  missing,
}: {
  icon: LucideIcon;
  label: string;
  href: string | null;
  text: string | null;
  missing: string;
}) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary-glow">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">{label}</p>
        {href && text ? (
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className="block truncate text-foreground hover:text-primary-glow"
          >
            {text}
          </a>
        ) : (
          <Placeholder className="mt-1">
            <Plus className="size-3" /> {missing}
          </Placeholder>
        )}
      </div>
    </li>
  );
}

export function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (!result.ok) {
        toast.error("Your message could not be sent. Please try again.");
        return;
      }
      setSent(true);
      setForm(emptyForm);
      toast.success("Message sent. Thank you!");
    },
    onError: () => toast.error("Your message could not be sent. Please try again."),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "subject" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const field = (name: Field) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [name]: e.target.value })),
    className: "bg-background/40",
  });

  const errorText = (name: Field) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  return (
    <Section
      id="contact"
      eyebrow="07 · Contact"
      title={
        <>
          Have an idea? <span className="text-gradient">Let's build it.</span>
        </>
      }
      lead="Open to software engineering internships, collaborations and conversations about technology."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal>
          <div className="glass h-full rounded-3xl p-6 sm:p-8">
            <h3 className="text-xl font-bold">Find me online</h3>
            <ul className="mt-6 space-y-5">
              <ContactLink
                icon={Mail}
                label="Email"
                href={profile.email ? `mailto:${profile.email}` : null}
                text={profile.email}
                missing="Add your email address"
              />
              <ContactLink
                icon={Github}
                label="GitHub"
                href={profile.github}
                text={profile.github?.replace(/^https?:\/\//, "") ?? null}
                missing="Add your GitHub link"
              />
              <ContactLink
                icon={Linkedin}
                label="LinkedIn"
                href={profile.linkedin}
                text={profile.linkedin?.replace(/^https?:\/\//, "") ?? null}
                missing="Add your LinkedIn link"
              />
              <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary-glow">
                  <MapPin className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">
                    Location
                  </p>
                  <p className="text-foreground">{profile.location}</p>
                </div>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="glass rounded-3xl p-6 sm:p-8">
            {sent ? (
              <div className="grid min-h-80 place-items-center text-center" role="status">
                <div>
                  <CheckCircle2 className="mx-auto size-12 text-primary-glow" />
                  <h3 className="mt-4 text-2xl font-bold">Message sent</h3>
                  <p className="mt-2 text-muted-foreground">Thank you for reaching out.</p>
                  <Button variant="glass" size="lg" className="mt-6 rounded-full" onClick={() => setSent(false)}>
                    Send another message
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="contact-name">Name</Label>
                    <Input {...field("name")} autoComplete="name" maxLength={100} className="mt-2 h-11 bg-background/40" />
                    {errorText("name")}
                  </div>
                  <div>
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      {...field("email")}
                      type="email"
                      autoComplete="email"
                      maxLength={255}
                      className="mt-2 h-11 bg-background/40"
                    />
                    {errorText("email")}
                  </div>
                </div>
                <div>
                  <Label htmlFor="contact-subject">
                    Subject <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Input {...field("subject")} maxLength={150} className="mt-2 h-11 bg-background/40" />
                  {errorText("subject")}
                </div>
                <div>
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea {...field("message")} rows={6} maxLength={2000} className="mt-2 bg-background/40" />
                  {errorText("message")}
                </div>
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.trap}
                    onChange={(e) => setForm((f) => ({ ...f, trap: e.target.value }))}
                  />
                </div>
                <Button type="submit" variant="hero" size="xl" disabled={mutation.isPending} className="w-full sm:w-fit">
                  {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
                  {mutation.isPending ? "Sending…" : "Send Message"}
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
