export type LegalKind = "privacy" | "terms" | "refund" | "disclaimer";

export const LEGAL_TITLES: Record<LegalKind, string> = {
  privacy: "Privacy notice",
  terms: "Terms & conditions",
  refund: "Payment, refunds & pause",
  disclaimer: "Medical disclaimer",
};

export const LEGAL_PATHS: Record<LegalKind, string> = {
  privacy: "/privacy/",
  terms: "/terms/",
  refund: "/refunds/",
  disclaimer: "/disclaimer/",
};
