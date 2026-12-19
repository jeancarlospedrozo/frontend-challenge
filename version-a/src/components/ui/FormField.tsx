import type {
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";

interface FieldOwnProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
}

interface ControlA11y {
  id: string;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
  className: string;
}

const control =
  "w-full rounded-xl border bg-white px-4 text-ink placeholder:text-ink-muted/70 transition focus:outline-none focus:ring-4";

function FieldShell({
  id,
  label,
  error,
  hint,
  render,
}: FieldOwnProps & { render: (a11y: ControlA11y) => ReactNode }) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [error ? errorId : null, hint && !error ? hintId : null]
      .filter(Boolean)
      .join(" ") || undefined;
  const state = error
    ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20"
    : "border-slate-300 hover:border-slate-400 focus:border-primary focus:ring-accent/25";

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}{" "}
        <span aria-hidden="true" className="text-rose-600">
          *
        </span>
      </label>
      {render({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
        className: `${control} ${state}`,
      })}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-rose-700"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 13.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM12 6a1 1 0 0 0-1 1v6a1 1 0 1 0 2 0V7a1 1 0 0 0-1-1Z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export type TextFieldProps = FieldOwnProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id">;

export function TextField({
  id,
  label,
  error,
  hint,
  className = "",
  ...rest
}: TextFieldProps) {
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      render={(a11y) => (
        <input
          {...rest}
          {...a11y}
          className={`${a11y.className} h-12 ${className}`}
        />
      )}
    />
  );
}

export type TextAreaFieldProps = FieldOwnProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">;

export function TextAreaField({
  id,
  label,
  error,
  hint,
  className = "",
  ...rest
}: TextAreaFieldProps) {
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      render={(a11y) => (
        <textarea
          {...rest}
          {...a11y}
          className={`${a11y.className} min-h-36 resize-y py-3 ${className}`}
        />
      )}
    />
  );
}
