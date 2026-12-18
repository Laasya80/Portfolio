import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Scene3D } from "@/components/three/Scene3D";
import { profile } from "@/data/portfolio";
import { sendContactMessage } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./motion";

type Field = "name" | "email" | "subject" | "message";
const empty = { name: "", email: "", subject: "", message: "", trap: "" };

function ContactForm() {
  const send = useServerFn(sendContactMessage);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) setValues(empty);
    },
  });
  const sent = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" || key === "email" || key === "subject" || key === "message") &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  const field = (name: Field) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onChange: (e: { target: { value: string } }) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      if (sent || failed) mutation.reset();
    },
  });

  const error = (name: Field) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  const inputClass = "h-12 rounded-2xl border-hairline bg-surface px-4 text-base";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="glass-strong gradient-border rounded-3xl p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <Input
            {...field("name")}
            autoComplete="name"
            maxLength={100}
            className={`mt-2 ${inputClass}`}
          />
          {error("name")}
        </div>
        <div>
          <Label htmlFor="contact-email">Email</Label>
          <Input
            {...field("email")}
            type="email"
            autoComplete="email"
            maxLength={255}
            className={`mt-2 ${inputClass}`}
          />
          {error("email")}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="contact-subject">Subject</Label>
          <Input {...field("subject")} maxLength={150} className={`mt-2 ${inputClass}`} />
          {error("subject")}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            {...field("message")}
            rows={5}
            maxLength={4000}
            className="mt-2 rounded-2xl border-hairline bg-surface px-4 py-3 text-base"
          />
          {error("message")}
        </div>
        {/* Hidden from people; bots that fill it are stored but not forwarded. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.trap}
            onChange={(e) => setValues((v) => ({ ...v, trap: e.target.value }))}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit" variant="brand" size="pill" disabled={mutation.isPending}>
          {mutation.isPending ? (
            <Loader2 aria-hidden className="animate-spin" />
          ) : (
            <Send aria-hidden />
          )}
          {mutation.isPending ? "Sending…" : "Send message"}
        </Button>
        <div role="status" aria-live="polite" className="min-w-0 text-sm">
          {sent ? (
            <p className="flex items-center gap-2 text-cyan">
              <CheckCircle2 aria-hidden className="h-4 w-4 shrink-0" />
              Message received — thank you for reaching out.
            </p>
          ) : null}
          {failed ? (
            <p className="text-destructive">
              Your message couldn't be sent. Please email{" "}
              <a className="underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>{" "}
              instead.
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}

export function Contact() {
  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: GithubIcon, label: "GitHub", value: "github.com/Laasya80", href: profile.github },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "laasya-shanmukhi-sai-kanneganti",
      href: profile.linkedin,
    },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden">
      <div aria-hidden className="ambient absolute inset-0 opacity-70" />
      <Scene3D
        kind="globe"
        className="absolute left-1/2 top-1/2 aspect-square w-[130%] max-w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-35 lg:left-[22%] lg:w-[70%] lg:opacity-50"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:py-28">
        <Reveal>
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan">
            <span aria-hidden className="h-px w-8 bg-brand" />
            Contact
          </p>
          <h2
            id="contact-title"
            className="text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl"
          >
            Let's Build Something <span className="text-gradient">Extraordinary</span> Together.
          </h2>

          <ul className="mt-9 space-y-3">
            {details.map((d) => {
              const body = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-violet/15 text-violet">
                    <d.icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {d.label}
                    </span>
                    <span className="block truncate font-medium">{d.value}</span>
                  </span>
                </>
              );
              return (
                <li key={d.label}>
                  {d.href ? (
                    <a
                      href={d.href}
                      {...(d.href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="glass flex items-center gap-4 rounded-2xl p-3 transition-colors hover:border-violet/50"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="glass flex items-center gap-4 rounded-2xl p-3">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
