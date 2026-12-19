"use client";

import { useEffect, useRef, type ReactNode } from "react";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  /** "center" for a modal, "right" for a side panel. */
  placement?: "center" | "right";
  className?: string;
}

/**
 * Accessible wrapper around native <dialog>: focus trap, Esc key support, and 'inert' applied to the rest of the page
 * of the page are managed by the browser via showModal()
 */
export function Dialog({
  open,
  onClose,
  labelledBy,
  children,
  placement = "center",
  className = "",
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const position =
    placement === "right"
      ? "m-0 ml-auto h-dvh max-h-dvh w-full max-w-md open:animate-[slide-in_0.25s_ease-out]"
      : "m-auto w-[calc(100%-2rem)] max-w-3xl rounded-3xl open:animate-fade-up";

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-sm ${position} ${className}`}
    >
      {children}
    </dialog>
  );
}
