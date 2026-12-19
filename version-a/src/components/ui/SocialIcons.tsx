import type { ReactNode } from "react";

interface Social {
  label: string;
  href: string;
  icon: ReactNode;
}

const svg = (path: ReactNode) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    {path}
  </svg>
);

const socials: readonly Social[] = [
  {
    label: "Facebook",
    href: "#",
    icon: svg(
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z" />,
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: svg(
      <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm0 2a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7Zm5 3.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM17.3 5.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />,
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: svg(
      <path d="M4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm-2 6h4v12H2V9Zm7 0h3.8v1.7C13.5 9.6 15 8.8 17 8.8c3.6 0 5 2.2 5 6V21h-4v-5.5c0-1.7-.4-3-2.1-3-1.8 0-2.9 1.2-2.9 3.2V21H9V9Z" />,
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: svg(
      <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12c0 1.3.1 2.6.4 3.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8ZM10 15V9l5.2 3L10 15Z" />,
    ),
  },
];

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            aria-label={`Giunti Psychometrics su ${s.label}`}
            className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-accent hover:text-ink"
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
