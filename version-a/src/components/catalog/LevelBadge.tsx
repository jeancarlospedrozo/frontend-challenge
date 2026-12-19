import { TestProduct } from "@/src/types/product";
import React from "react";

const descriptions: Record<TestProduct["level"], string> = {
  A: "Acquistabile da professionisti HR, insegnanti e formatori",
  B: "Riservato a laureati in psicologia o professioni sanitarie",
  C: "Riservato a psicologi iscritti all'Albo",
};

export function LevelBadge({ level }: { level: TestProduct["level"] }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary"
      title={descriptions[level]}
    >
      Livello {level}
      <span className="sr-only">: {descriptions[level]}</span>
    </span>
  );
}

export const levelDescriptions = descriptions;
