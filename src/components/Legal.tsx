import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";
import { EMAIL_ADDRESS, EMAIL_URL } from "../lib/constants";
import { startScroll, stopScroll } from "../hooks/useLenis";
import { LegalContext } from "./legal-context";
import type { LegalKind } from "./legal-context";

const TITLES: Record<LegalKind, string> = {
  privacy: "Privacy notice",
  terms: "Terms of use",
  disclaimer: "Medical disclaimer",
};

function InlineEmail() {
  return (
    <a
      href={EMAIL_URL}
      className="font-semibold text-forest underline decoration-forest/30 underline-offset-2 hover:decoration-forest"
    >
      {EMAIL_ADDRESS}
    </a>
  );
}

function PrivacyContent() {
  return (
    <>
      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-faint">
        Last updated 28 November 2026
      </p>
      <p>
        NutriAliment by Mansi (“we”, “us”) is a nutrition practice based in New
        Delhi, India. You can contact us at <InlineEmail />.
      </p>

      <h3>What you share</h3>
      <p>
        If you use the enquiry form, you may enter your name, phone or WhatsApp
        number, email address, primary goal and a message. Please do not send
        medical records or sensitive health information through the form.
      </p>

      <h3>What happens to it</h3>
      <p>
        This is a static website. It has no enquiry backend, database or server
        operated by us, and it does not store your form entries. When you press
        “Send on WhatsApp”, your browser opens WhatsApp with a pre-filled
        message. WhatsApp (Meta) then handles the message under its own privacy
        terms. We keep the conversation in our WhatsApp/business records so we
        can reply and provide the service.
      </p>

      <h3>Other services</h3>
      <p>
        Fonts are loaded from Google Fonts and the site is hosted on Cloudflare
        Pages; those providers may receive your IP address and standard
        technical data. Links to Instagram and WhatsApp take you to third-party
        services with their own policies. We do not run advertising or analytics
        tracking on this site.
      </p>

      <h3>Your choices</h3>
      <p>
        You can ask us to access, correct or delete the information you have
        sent us by emailing <InlineEmail />. We may need to retain records where
        the law requires it. The site is not directed at children; a parent or
        guardian should make an enquiry on their behalf.
      </p>

      <h3>Changes</h3>
      <p>
        We may update this notice from time to time; the date at the top will
        change when we do.
      </p>
    </>
  );
}

function TermsContent() {
  return (
    <>
      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-faint">
        Last updated 28 November 2026
      </p>
      <p>
        These terms apply to your use of the NutriAliment by Mansi website. By
        using the site you agree to them.
      </p>

      <h3>General information</h3>
      <p>
        The content on this site is general information about nutrition and the
        services offered. It is not a diagnosis, prescription or a substitute for
        advice from a qualified medical professional.
      </p>

      <h3>Services</h3>
      <p>
        Any nutrition programme is provided under a separate agreement after a
        consultation. Sending an enquiry does not create a practitioner-client
        relationship and does not guarantee that we will accept a case.
      </p>

      <h3>Intellectual property</h3>
      <p>
        The text, brand and design of this site belong to NutriAliment by Mansi
        unless stated otherwise. Please do not reproduce them without permission.
        Third-party names and logos remain the property of their owners.
      </p>

      <h3>Links and changes</h3>
      <p>
        We may link to third-party sites such as WhatsApp and Instagram; we are
        not responsible for their content or practices. We may update the site or
        these terms at any time.
      </p>

      <h3>Contact</h3>
      <p>
        Questions about these terms can be sent to <InlineEmail />.
      </p>
    </>
  );
}

function DisclaimerContent() {
  return (
    <>
      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-faint">
        Please read before using this site
      </p>
      <p>
        The nutrition information on this website is educational and general in
        nature. It is not medical advice, diagnosis or treatment, and it should
        not replace the advice of your doctor or another qualified health
        professional.
      </p>

      <h3>Individual needs</h3>
      <p>
        Nutrition needs vary with medical history, medication, pregnancy,
        allergies, laboratory results and lifestyle. Do not start, stop or change
        a treatment, supplement or prescribed diet based only on this website.
      </p>

      <h3>Results vary</h3>
      <p>
        Client stories describe individual experiences. They are shared as
        received, and individual results are not guaranteed.
      </p>

      <h3>Emergencies</h3>
      <p>
        If you think you have a medical emergency, contact your local emergency
        service or go to the nearest hospital. Do not wait for a reply through
        this website or WhatsApp.
      </p>

      <h3>Contact</h3>
      <p>
        For questions about the information on this site, email <InlineEmail />.
      </p>
    </>
  );
}

function LegalContent({ kind }: { kind: LegalKind }) {
  if (kind === "privacy") return <PrivacyContent />;
  if (kind === "terms") return <TermsContent />;
  return <DisclaimerContent />;
}

export function LegalProvider({ children }: { children: ReactNode }) {
  const [kind, setKind] = useState<LegalKind | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openLegal = useCallback((next: LegalKind) => {
    if (document.activeElement instanceof HTMLElement) {
      openerRef.current = document.activeElement;
    }
    setKind(next);
  }, []);

  const restoreFocus = useCallback(() => {
    window.setTimeout(() => openerRef.current?.focus(), 0);
  }, []);

  const close = useCallback(() => {
    // React's onClose does not fire for every programmatic close, so reset
    // state explicitly to make sure scrolling is restored.
    setKind(null);
    if (dialogRef.current?.open) dialogRef.current.close();
    restoreFocus();
  }, [restoreFocus]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !kind) return;

    stopScroll();
    if (!dialog.open) dialog.showModal();

    return () => {
      startScroll();
    };
  }, [kind]);

  return (
    <LegalContext.Provider value={{ openLegal }}>
      {children}

      <dialog
        ref={dialogRef}
        data-testid="legal-dialog"
        aria-labelledby="legal-dialog-title"
        onClose={() => {
          setKind(null);
          restoreFocus();
        }}
        onCancel={() => {
          setKind(null);
          restoreFocus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="legal-dialog"
      >
        {kind && (
          <div className="flex max-h-[85vh] flex-col">
            <div className="flex items-start justify-between gap-6 border-b border-forest/10 px-6 py-5 sm:px-9">
              <div>
                <p className="eyebrow text-faint">NutriAliment</p>
                <h2
                  id="legal-dialog-title"
                  className="mt-2 font-serif text-[28px] font-light leading-tight text-ink sm:text-[32px]"
                >
                  {TITLES[kind]}
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-forest/15 text-ink transition-colors hover:bg-sagebg"
              >
                <X size={19} />
              </button>
            </div>

            <div className="legal-copy min-h-0 overflow-y-auto px-6 py-6 text-[15px] leading-[1.75] text-soft sm:px-9 sm:py-8">
              <LegalContent kind={kind} />
            </div>
          </div>
        )}
      </dialog>
    </LegalContext.Provider>
  );
}
