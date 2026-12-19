"use client";

import {
  ContactErrors,
  ContactValues,
  validateContact,
  validateField,
} from "@/src/lib/validation";
import { Button } from "../ui/Button";
import { TextAreaField, TextField } from "../ui/FormField";
import { CheckIcon, ClockIcon, MailIcon, PhoneIcon } from "../ui/icons";
import { FormEvent, useRef, useState } from "react";

const initialValues: ContactValues = { name: "", email: "", message: "" };
type Status = "idle" | "submitting" | "success";

const contacts = [
  {
    Icon: MailIcon,
    label: "Email",
    value: "info@example.it",
    href: "mailto:info@example.it",
  },
  {
    Icon: PhoneIcon,
    label: "Telefono",
    value: "055 000 0000",
    href: "tel:+390550000000",
  },
  { Icon: ClockIcon, label: "Orari", value: "Lun–Ven, 9:00–18:00" },
];

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof ContactValues, boolean>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const update = (field: keyof ContactValues) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    // Dopo il primo blur, la validazione diventa "live" per dare feedback immediato.
    if (touched[field])
      setErrors((e) => ({ ...e, [field]: validateField(field, value) }));
  };

  const blur = (field: keyof ContactValues) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validateField(field, values[field]) }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });
    const firstInvalid = (
      Object.keys(nextErrors) as (keyof ContactValues)[]
    )[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 700)); // invio simulato: nessun backend
    setSubmittedName(values.name.trim().split(/\s+/)[0] ?? "");
    setStatus("success");
    setValues(initialValues);
    setTouched({});
    requestAnimationFrame(() => successRef.current?.focus());
  };

  return (
    <section
      id="contatti"
      aria-labelledby="contatti-title"
      className="bg-white"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <p className="text-sm font-bold tracking-wider text-accent-strong uppercase">
            Contatti
          </p>
          <h2
            id="contatti-title"
            className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Hai bisogno di aiuto nella scelta?
          </h2>
          <p className="mt-3 text-ink-muted">
            Il nostro team di psicologi ti aiuta a individuare lo strumento più
            adatto. Ti rispondiamo entro un giorno lavorativo.
          </p>
          <ul className="mt-8 space-y-4">
            {contacts.map(({ Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-xl bg-primary-50 text-primary">
                  <Icon width={20} height={20} />
                </span>
                <span>
                  <span className="block text-xs text-ink-muted">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      className="font-semibold hover:text-primary hover:underline"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="font-semibold">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-surface p-6 ring-1 ring-primary/10 sm:p-10">
          {status === "success" ? (
            <div
              ref={successRef}
              tabIndex={-1}
              role="status"
              className="flex min-h-80 animate-fade-up flex-col items-center justify-center text-center focus:outline-none"
            >
              <span className="grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckIcon width={32} height={32} strokeWidth={2.5} />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold">
                Grazie{submittedName ? `, ${submittedName}` : ""}!
              </h3>
              <p className="mt-2 max-w-sm text-ink-muted">
                Abbiamo ricevuto il tuo messaggio. Un nostro consulente ti
                risponderà al più presto.
              </p>
              <Button
                variant="secondary"
                className="mt-6"
                onClick={() => setStatus("idle")}
              >
                Invia un altro messaggio
              </Button>
            </div>
          ) : (
            <form
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
              className="space-y-5"
              aria-describedby="form-note"
            >
              <TextField
                id="contact-name"
                name="name"
                label="Nome"
                autoComplete="name"
                placeholder="Mario Rossi"
                value={values.name}
                onChange={(e) => update("name")(e.target.value)}
                onBlur={blur("name")}
                error={touched.name ? errors.name : undefined}
                required
              />
              <TextField
                id="contact-email"
                name="email"
                type="email"
                label="Email"
                autoComplete="email"
                inputMode="email"
                placeholder="mario.rossi@esempio.it"
                value={values.email}
                onChange={(e) => update("email")(e.target.value)}
                onBlur={blur("email")}
                error={touched.email ? errors.email : undefined}
                required
              />
              <TextAreaField
                id="contact-message"
                name="message"
                label="Messaggio"
                placeholder="Raccontaci di cosa hai bisogno…"
                value={values.message}
                onChange={(e) => update("message")(e.target.value)}
                onBlur={blur("message")}
                error={touched.message ? errors.message : undefined}
                hint="Minimo 10 caratteri."
                required
              />
              <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p id="form-note" className="text-xs text-ink-muted">
                  <span aria-hidden="true" className="text-rose-600">
                    *
                  </span>{" "}
                  Campi obbligatori
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  aria-busy={status === "submitting"}
                >
                  {status === "submitting"
                    ? "Invio in corso…"
                    : "Invia messaggio"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
