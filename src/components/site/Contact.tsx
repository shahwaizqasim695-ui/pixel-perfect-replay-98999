import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Eyebrow, Reveal } from "./primitives";
import { cn } from "@/lib/utils";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please add a subject.").max(150),
  message: z.string().trim().min(10, "Your message should be at least 10 characters.").max(3000),
});
type Field = keyof z.infer<typeof contactSchema>;
const topics = ["Reader inquiries", "Media & press", "Book clubs", "Publishing inquiries", "Literary collaborations"];

export function Contact() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = contactSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!res.success) {
      const errs: Partial<Record<Field, string>> = {};
      for (const i of res.error.issues) errs[i.path[0] as Field] ??= i.message;
      setErrors(errs);
      setStatus("");
      return;
    }
    setErrors({});
    // No message delivery is connected yet — be honest instead of faking success.
    setStatus("Thank you. Online messaging isn’t connected yet, so your message could not be sent. Please check back soon.");
  }

  const field = (id: Field, label: string, type = "text") => (
    <div>
      <label htmlFor={id} className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{label}</label>
      {id === "message" ? (
        <textarea id={id} name={id} rows={5} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} className={input(errors[id])} />
      ) : (
        <input id={id} name={id} type={type} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} className={input(errors[id])} />
      )}
      {errors[id] && <p id={`${id}-err`} className="mt-2 text-sm text-destructive">{errors[id]}</p>}
    </div>
  );

  return (
    <section id="contact" className="bg-background py-28 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-6 font-serif text-4xl text-ivory sm:text-6xl">Write to <em className="text-gold">the author.</em></h2>
          <p className="mt-6 max-w-md text-muted-foreground">Ming C. Scott welcomes correspondence from readers and the literary community.</p>
          <ul className="mt-10 space-y-3">
            {topics.map((t) => (
              <li key={t} className="flex items-center gap-4 font-serif text-xl text-ivory/90"><span className="h-px w-8 bg-gold" />{t}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <form noValidate onSubmit={submit} className="space-y-8 border border-border bg-card/50 p-8 sm:p-12">
            <div className="grid gap-8 sm:grid-cols-2">
              {field("name", "Full Name")}
              {field("email", "Email Address", "email")}
            </div>
            {field("subject", "Subject")}
            {field("message", "Message")}
            <button type="submit" className="w-full bg-gold py-4 font-display text-xs tracking-[0.25em] text-primary-foreground uppercase transition-colors hover:bg-ivory">Send Message</button>
            <p role="status" aria-live="polite" className="text-sm text-gold">{status}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

const input = (err?: string) =>
  cn("mt-2 w-full border-b bg-transparent py-3 text-ivory outline-hidden transition-colors focus:border-gold", err ? "border-destructive" : "border-border");
