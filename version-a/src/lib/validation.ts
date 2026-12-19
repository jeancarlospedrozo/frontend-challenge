export interface ContactValues {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(
  field: keyof ContactValues,
  raw: string,
): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      if (!value) return "Il nome è obbligatorio.";
      if (value.length < 2) return "Il nome deve contenere almeno 2 caratteri.";
      return undefined;
    case "email":
      if (!value) return "L'email è obbligatoria.";
      if (!EMAIL_RE.test(value))
        return "Inserisci un indirizzo email valido (es. nome@dominio.it).";
      return undefined;
    case "message":
      if (!value) return "Il messaggio è obbligatorio.";
      if (value.length < 10)
        return `Il messaggio deve contenere almeno 10 caratteri (ora ${value.length}).`;
      return undefined;
  }
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(values) as (keyof ContactValues)[]).forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  });
  return errors;
}
