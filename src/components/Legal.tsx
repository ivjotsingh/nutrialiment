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
  terms: "Terms & conditions",
  refund: "Refunds & rescheduling",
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

function LegalMeta({ children }: { children: ReactNode }) {
  return (
    <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-faint">
      {children}
    </p>
  );
}

function PrivacyContent() {
  return (
    <>
      <LegalMeta>Last updated 30 November 2026</LegalMeta>
      <p>
        NutriAliment by Mansi is a nutrition practice based in New Delhi, India.
        This notice explains what information we collect when you use this
        website, contact us or work with us, and the choices you have. In this
        notice, “we”, “us” and “our” mean NutriAliment by Mansi.
      </p>

      <h3>1. The short version</h3>
      <p>
        We collect only what we need to answer your enquiry and deliver your
        programme. We do not sell your information. The website itself does not
        store your form entries; the enquiry form hands your message to
        WhatsApp. Health information you share during a consultation is treated
        as confidential.
      </p>

      <h3>2. Information you give us</h3>
      <p>Depending on how you contact us, you may provide:</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-sage">
        <li>your name, phone or WhatsApp number, email address and message;</li>
        <li>your goal, health history and the information you choose to share;</li>
        <li>
          reports, test results, food diaries or other records you send during
          an assessment;
        </li>
        <li>
          appointment details and payment confirmation when you book a paid
          service.
        </li>
      </ul>
      <p>
        Please do not send medical records, reports or other sensitive health
        information through the website enquiry form. We will tell you a safer
        way to share them once we begin.
      </p>

      <h3>3. Information created during your programme</h3>
      <p>
        If you become a client, we may keep consultation notes, your plan,
        progress updates, food and lifestyle information, and messages related
        to your care. This forms part of your client record and helps us provide
        consistent support.
      </p>

      <h3>4. Technical information</h3>
      <p>
        This is a static website. We do not run an account system, an enquiry
        database or advertising trackers. Our hosting provider (Cloudflare) may
        process standard technical data such as your IP address and browser type
        to serve the site and protect it. Fonts are loaded from Google Fonts.
        Appointments are arranged through WhatsApp or email, and messages use
        WhatsApp; those services receive the information you enter there under
        their own privacy terms.
      </p>

      <h3>5. Why we use your information</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-sage">
        <li>to reply to your enquiry and arrange a consultation;</li>
        <li>to assess your needs, prepare your plan and provide follow-up support;</li>
        <li>to keep appropriate client and payment records;</li>
        <li>to protect the safety and quality of the service;</li>
        <li>to meet legal, tax and professional obligations.</li>
      </ul>

      <h3>6. Our basis for processing</h3>
      <p>
        Depending on the activity, we rely on your consent, the need to perform
        our agreement with you, our legitimate interest in running the practice,
        or a legal obligation. Where we rely on consent, you may withdraw it at
        any time. Withdrawing consent may mean we can no longer provide part of
        the service.
      </p>

      <h3>7. Who we share it with</h3>
      <p>
        We do not sell your personal data. We share it only where needed: with
        WhatsApp (Meta) for messages, Google Fonts and Cloudflare for the
        website, a payment provider if you pay online, our professional
        advisers, and authorities where the law requires it. We ask service
        providers to protect the information they handle for us.
      </p>

      <h3>8. Health information</h3>
      <p>
        Health information is sensitive. We use it only to assess your needs,
        prepare your plan, monitor progress and keep appropriate records. We do
        not use it for advertising. If you share information about another
        person, for example a family member, please make sure you have their
        permission.
      </p>

      <h3>9. How long we keep it</h3>
      <p>
        Enquiries that do not become programmes are kept for up to 12 months.
        Client records are kept for the period needed to provide the service and
        to meet legal, tax and professional obligations, and are then deleted or
        anonymised. Payment records may be kept for the period required by tax
        law.
      </p>

      <h3>10. Your rights</h3>
      <p>
        Subject to applicable law, you can ask to access, correct, delete or
        restrict the use of your information, withdraw consent, or object to
        certain processing. Email <InlineEmail /> with your request. We aim to
        respond within 30 days. If you are not satisfied with our response, you
        may complain to the relevant data protection authority in India.
      </p>

      <h3>11. Security</h3>
      <p>
        We use reasonable technical and organisational measures to protect
        information. No method of transmission over the internet, or method of
        electronic storage, is completely secure, so please use the contact
        channels we recommend for sensitive records.
      </p>

      <h3>12. Children</h3>
      <p>
        The website is not intended for children. A parent or guardian should
        make an enquiry on a child’s behalf. We may ask for confirmation of the
        guardian’s authority before providing services to a minor.
      </p>

      <h3>13. Transfers</h3>
      <p>
        Some service providers may process information outside India. Where
        that happens, we take reasonable steps to ensure the information
        receives appropriate protection consistent with applicable law.
      </p>

      <h3>14. Changes</h3>
      <p>
        We may update this notice as the practice or the law changes. The date
        at the top will change when we do.
      </p>

      <h3>15. Contact</h3>
      <p>
        Questions or requests can be sent to <InlineEmail /> or +91 99531 75709.
        We will try to resolve any concern promptly.
      </p>
    </>
  );
}

function TermsContent() {
  return (
    <>
      <LegalMeta>Last updated 30 November 2026</LegalMeta>
      <p>
        These terms govern your use of this website and the nutrition services
        offered by NutriAliment by Mansi. By using the site or booking a service,
        you agree to them. If you do not agree, please do not use the site.
      </p>

      <h3>1. Who we are</h3>
      <p>
        NutriAliment by Mansi is a nutrition practice based in New Delhi, India,
        led by Mansi Chadha. You can contact us at <InlineEmail /> or +91 99531
        75709.
      </p>

      <h3>2. Eligibility</h3>
      <p>
        You must be at least 18 years old to book a service. If you are booking
        for a child or another person, you confirm that you have the authority
        and consent to share their information and to agree to these terms on
        their behalf.
      </p>

      <h3>3. What we provide</h3>
      <p>
        We provide nutrition assessment, personalised plans, consultations,
        follow-up support and nutrition education. We do not provide emergency
        care, medical diagnosis, prescriptions or treatment for disease. Our
        services complement, and do not replace, the care of your doctor or
        another qualified health professional.
      </p>

      <h3>4. Bookings and payment</h3>
      <p>
        Programme descriptions, durations and prices are set out on the pricing
        section of this site. Prices are shown in US dollars and are one-time
        unless stated otherwise; ongoing programmes do not auto-renew. Payment
        must be completed before a paid programme begins unless we agree
        otherwise. Online payments are handled by a third-party payment
        provider; we do not store your card, bank or UPI details.
      </p>

      <h3>5. Your responsibilities</h3>
      <p>
        To get the most from your programme, please give us accurate and
        complete information, tell us about medical conditions, medication,
        allergies, pregnancy and recent tests, and keep us updated if something
        changes. Speak to your doctor before making significant changes to your
        nutrition, supplements or medication. Attend calls on time and tell us
        if a plan is not working for you.
      </p>

      <h3>6. Consultations and scheduling</h3>
      <p>
        Consultations take place by video, audio, phone or in person as agreed.
        Please give us at least 24 hours’ notice if you need to reschedule.
        Full details are in our refunds and rescheduling policy.
      </p>

      <h3>7. Plans and intellectual property</h3>
      <p>
        Your plan, recipes, documents and other materials we provide are for
        your personal use. Please do not copy, resell, publish or share them for
        commercial purposes. The text, design, brand and images on this website
        belong to NutriAliment by Mansi or its licensors, unless stated
        otherwise.
      </p>

      <h3>8. Acceptable use</h3>
      <p>
        Please do not misuse the site, attempt unauthorised access, scrape or
        copy its content, upload malicious code, impersonate another person,
        harass anyone, or use the site in a way that is unlawful or harmful. We
        may suspend or end access if these rules are breached.
      </p>

      <h3>9. Third-party services</h3>
      <p>
        We use third-party services such as WhatsApp, Google Fonts, Instagram,
        Cloudflare and payment providers. Their own terms and privacy policies
        apply when you use them. We are not responsible for their content,
        availability or practices.
      </p>

      <h3>10. Testimonials and results</h3>
      <p>
        Client stories are shared with permission and reflect individual
        experiences. Results vary from person to person, and we do not guarantee
        a particular outcome. Testimonials are not medical claims. We may
        shorten or edit a testimonial for clarity, but not to change its
        meaning.
      </p>

      <h3>11. Disclaimers and liability</h3>
      <p>
        The website is provided on an “as is” and “as available” basis. To the
        extent permitted by law, we are not liable for indirect or consequential
        loss arising from your use of the site or reliance on general
        information on it. Nothing in these terms limits any liability that
        cannot be limited by law, or your statutory consumer rights.
      </p>

      <h3>12. Ending the service</h3>
      <p>
        We may decline or end a service if it is outside our scope, unsafe, or if
        these terms are breached. Refunds are handled under our refunds and
        rescheduling policy. You may stop at any time; fees paid for services
        already delivered are non-refundable except as stated in that policy.
      </p>

      <h3>13. Governing law</h3>
      <p>
        These terms are governed by the laws of India, and the courts at Delhi
        have jurisdiction. We ask that you contact us first so we can try to
        resolve any issue amicably.
      </p>

      <h3>14. Changes</h3>
      <p>
        We may update these terms from time to time. The date at the top will
        change when we do, and continued use of the site means you accept the
        updated terms.
      </p>

      <h3>15. Contact</h3>
      <p>
        Questions about these terms can be sent to <InlineEmail />.
      </p>
    </>
  );
}

function RefundContent() {
  return (
    <>
      <LegalMeta>Last updated 30 November 2026</LegalMeta>
      <p>
        We want you to know how rescheduling, pausing and refunds work before
        you pay. This policy applies to consultations and programmes booked
        directly with NutriAliment by Mansi.
      </p>

      <h3>1. Before you pay</h3>
      <p>
        Please read the programme details and ask us any questions. A free
        consultation is an opportunity to decide whether the programme is right
        for you; it is not a commitment to buy.
      </p>

      <h3>2. Rescheduling a consultation</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-sage">
        <li>
          Free consultation: reschedule at least 24 hours before the slot at no
          charge.
        </li>
        <li>
          Paid consultation: one free reschedule with at least 24 hours’
          notice. Further changes may be treated as a new booking.
        </li>
        <li>
          Late arrival: we will use the remaining time. More than 15 minutes
          late may be treated as a no-show.
        </li>
        <li>
          No-show: may be treated as delivered. If there is an emergency,
          contact us and we will try to accommodate you.
        </li>
      </ul>

      <h3>3. Cancelling before the programme starts</h3>
      <p>
        If you cancel within 7 days of payment and before your first
        consultation, we will refund the programme fee less any third-party
        payment fees. If you cancel after the first consultation but before your
        personalised plan is delivered, we will deduct the value of the
        consultation already provided (US$69) and refund the balance, less any
        payment fees.
      </p>

      <h3>4. After your plan is delivered</h3>
      <p>
        Because your plan is personalised and prepared for you, programme fees
        are non-refundable once your plan has been delivered. If something is
        not right, tell us; we will correct errors and revise the plan within
        the revision schedule for your programme.
      </p>

      <h3>5. Pausing a programme</h3>
      <p>
        If illness, pregnancy, travel or another significant event makes it
        difficult to continue, you may ask to pause once for up to 60 days.
        Please tell us in writing, ideally with a week’s notice. For a medical
        pause, we may ask for a doctor’s note. The pause is at our discretion,
        and the programme resumes when it ends. Time already used is not
        refunded.
      </p>

      <h3>6. If we cancel</h3>
      <p>
        If we cannot provide a service you have paid for, we will offer an
        alternative or refund the unused portion.
      </p>

      <h3>7. How to request</h3>
      <p>
        Email <InlineEmail /> with your name, payment date, programme and the
        reason for your request. We will acknowledge it within 5 business days.
        Approved refunds are processed within 7 to 10 business days to the original
        payment method. Bank or payment-provider fees may be deducted.
      </p>

      <h3>8. Chargebacks</h3>
      <p>
        Please contact us before raising a chargeback so we can try to resolve
        the issue. Raising a chargeback does not remove the need to follow this
        policy.
      </p>

      <h3>9. Your statutory rights</h3>
      <p>
        Nothing in this policy limits any rights you have under applicable
        consumer law.
      </p>

      <h3>10. Contact</h3>
      <p>
        Questions about this policy can be sent to <InlineEmail /> or +91 99531
        75709.
      </p>
    </>
  );
}

function DisclaimerContent() {
  return (
    <>
      <LegalMeta>Please read before using this site</LegalMeta>
      <p>
        The nutrition information on this website is educational and general in
        nature. It is not medical advice, diagnosis or treatment, and it should
        not replace the advice of your doctor or another qualified health
        professional.
      </p>

      <h3>1. General information only</h3>
      <p>
        Articles, recipes, service descriptions and other content on this site
        are provided to help you understand nutrition and our approach. They are
        not tailored to your medical history and should not be used to diagnose
        or treat a health condition.
      </p>

      <h3>2. No practitioner-client relationship</h3>
      <p>
        Reading this site, sending an enquiry or booking a free consultation does not
        create a practitioner-client relationship. That relationship begins only
        when we accept your case and you agree to the programme terms.
      </p>

      <h3>3. Your individual circumstances</h3>
      <p>
        Nutrition needs vary with medical history, medication, pregnancy,
        breastfeeding, allergies, laboratory results and lifestyle. Speak to your
        doctor before starting a new nutrition or supplement plan, especially if
        you are managing a condition, are pregnant or breastfeeding, are
        recovering from surgery, or take prescription medication.
      </p>

      <h3>4. Supplements and medication</h3>
      <p>
        Do not start, stop or change a supplement or prescribed medicine based
        only on this website. Tell us what you take so we can consider it in your
        plan. Your prescribing doctor remains responsible for your medical
        treatment.
      </p>

      <h3>5. Results and testimonials</h3>
      <p>
        Client stories describe individual experiences. They are shared with
        permission and are not a guarantee that you will have the same result.
        We do not claim to cure, treat or prevent disease.
      </p>

      <h3>6. Emergencies</h3>
      <p>
        If you think you have a medical emergency, contact your local emergency
        service or go to the nearest hospital. Do not wait for a reply through
        this website or WhatsApp.
      </p>

      <h3>7. External links</h3>
      <p>
        This site may link to third-party websites and services. We do not
        control their content or practices and are not responsible for them.
      </p>

      <h3>8. Contact</h3>
      <p>
        For questions about the information on this site, email <InlineEmail />.
      </p>
    </>
  );
}

function LegalContent({ kind }: { kind: LegalKind }) {
  if (kind === "privacy") return <PrivacyContent />;
  if (kind === "terms") return <TermsContent />;
  if (kind === "refund") return <RefundContent />;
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
