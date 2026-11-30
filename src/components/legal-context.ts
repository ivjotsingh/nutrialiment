import { createContext, useContext } from "react";

export type LegalKind = "privacy" | "terms" | "refund" | "disclaimer";

export type LegalContextValue = {
  openLegal: (kind: LegalKind) => void;
};

export const LegalContext = createContext<LegalContextValue | null>(null);

export function useLegal() {
  const context = useContext(LegalContext);
  if (!context) {
    throw new Error("useLegal must be used inside LegalProvider");
  }
  return context;
}
