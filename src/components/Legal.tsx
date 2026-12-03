import type { ReactNode } from "react";
import { ADDRESS, EMAIL_ADDRESS, EMAIL_URL } from "../lib/constants";
import type { LegalKind } from "../lib/legal";
import { LEGAL_TITLES } from "../lib/legal";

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
      <LegalMeta>Last updated 1 December 2026</LegalMeta>
      <p>
        These terms govern your use of this website and the nutrition services
        offered by NutriAliment by Mansi. By using the site or booking a service,
        you agree to them. If you do not agree, please do not use the site.
      </p>

      <h3>1. Who we are</h3>
      <p>
        NutriAliment by Mansi is a nutrition practice based in New Delhi, India,
        led by Mansi Chadha. Our clinic and correspondence address is{" "}
        {ADDRESS}. You can contact us at <InlineEmail /> or +91 99531 75709.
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
        NutriAliment provides general health and wellness support through
        nutrition assessment, personalised plans, consultations, follow-ups and
        nutrition education. Specific outcomes are not guaranteed, and clients
        participate voluntarily. We do not provide emergency care, medical
        diagnosis, prescriptions or treatment for disease. Our services
        complement, and do not replace, the care of your doctor or another
        qualified health professional.
      </p>

      <h3>4. Payment</h3>
      <p>
        Full payment must be received and confirmed before your programme
        begins. All payments are final and non-refundable. Future price changes
        will not affect the plan you have purchased. Prices are shown in US
        dollars and are one-time; programmes do not auto-renew. Where you pay
        online, the payment is handled by a third-party payment provider, and
        we do not store your card, bank or UPI details.
      </p>

      <h3>5. Client responsibilities</h3>
      <p>
        You agree to communicate respectfully, provide accurate and complete
        information, and participate actively in your plan. Misconduct or
        prolonged non-engagement may result in termination of the service
        without a refund. Please tell us about medical conditions, medication,
        allergies, pregnancy and recent tests, speak to your doctor before
        making significant changes, and attend scheduled calls on time.
      </p>

      <h3>6. Consultations and availability</h3>
      <p>
        Consultations and follow-ups are provided at NutriAliment&rsquo;s
        discretion. Operating hours are Monday, Tuesday, Thursday, Friday and
        Saturday, 10:00 AM to 7:00 PM IST. Scheduled sessions are subject to
        availability and may be adjusted by NutriAliment.
      </p>

      <h3>7. Plan validity</h3>
      <p>
        Each plan expires at the end of its subscription period. Unused
        consultations cannot be refunded, transferred, rolled over or extended,
        except under the approved pause policy in section 8.
      </p>

      <h3>8. Pause policy</h3>
      <p>
        The 3, 6 and 12-month plans qualify for a pause. The 1-month plan does
        not qualify. The maximum pause is 14 days and requires prior approval
        from NutriAliment. Any extension cannot exceed the approved pause
        duration.
      </p>

      <h3>9. Plans and intellectual property</h3>
      <p>
        Your plan, recipes, documents and other materials we provide are for
        your personal use. Please do not copy, resell, publish or share them for
        commercial purposes. The text, design, brand and images on this website
        belong to NutriAliment by Mansi or its licensors, unless stated
        otherwise.
      </p>

      <h3>10. Acceptable use</h3>
      <p>
        Please do not misuse the site, attempt unauthorised access, scrape or
        copy its content, upload malicious code, impersonate another person,
        harass anyone, or use the site in a way that is unlawful or harmful. We
        may suspend or end access if these rules are breached.
      </p>

      <h3>11. Third-party services</h3>
      <p>
        We use third-party services such as WhatsApp, Google Fonts, Instagram,
        Cloudflare and payment providers. Their own terms and privacy policies
        apply when you use them. We are not responsible for their content,
        availability or practices.
      </p>

      <h3>12. Testimonials and results</h3>
      <p>
        Client stories are shared with permission and reflect individual
        experiences. Results vary from person to person, and we do not guarantee
        a particular outcome. Testimonials are not medical claims. We may
        shorten or edit a testimonial for clarity, but not to change its
        meaning.
      </p>

      <h3>13. Disclaimers and liability</h3>
      <p>
        The website is provided on an &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo; basis. To the extent permitted by law, we are not
        liable for indirect or consequential loss arising from your use of the
        site or reliance on general information on it. Nothing in these terms
        limits any liability that cannot be limited by law, or your statutory
        consumer rights.
      </p>

      <h3>14. Ending the service</h3>
      <p>
        We may decline, suspend or end a service for misconduct, prolonged
        non-engagement, unsafe circumstances, cases outside our scope, or breach
        of these terms. In those circumstances, payments remain final and
        non-refundable. You may stop at any time, but stopping does not create
        a refund entitlement.
      </p>

      <h3>15. Governing law</h3>
      <p>
        These terms are governed by the laws of India, and the courts at Delhi
        have jurisdiction. We ask that you contact us first so we can try to
        resolve any issue amicably.
      </p>

      <h3>16. Changes</h3>
      <p>
        We may update these terms from time to time. The date at the top will
        change when we do, and continued use of the site means you accept the
        updated terms.
      </p>

      <h3>17. Contact</h3>
      <p>
        Questions about these terms can be sent to <InlineEmail />.
      </p>
    </>
  );
}

function RefundContent() {
  return (
    <>
      <LegalMeta>Last updated 1 December 2026</LegalMeta>
      <p>
        This policy explains payment, refunds, plan validity and pauses for
        consultations and programmes booked directly with NutriAliment by
        Mansi.
      </p>

      <h3>1. Payment</h3>
      <p>
        Full payment is required before your programme begins and is confirmed
        once received. All payments are final and non-refundable. Future price
        changes will not affect the plan you have purchased. Prices are in US
        dollars, are one-time, and do not auto-renew.
      </p>

      <h3>2. Consultations and availability</h3>
      <p>
        Consultations and follow-ups are provided at NutriAliment&rsquo;s
        discretion. Operating hours are Monday, Tuesday, Thursday, Friday and
        Saturday, 10:00 AM to 7:00 PM IST. Sessions are subject to availability.
        Missed or unused consultations are not refundable.
      </p>

      <h3>3. Plan validity</h3>
      <p>
        Plans expire at the end of their subscription period. Unused
        consultations cannot be refunded, transferred, rolled over or extended,
        except under the approved pause policy below.
      </p>

      <h3>4. Pause policy</h3>
      <p>
        The 3, 6 and 12-month plans qualify for a pause. The 1-month plan does
        not qualify. The maximum pause is 14 days, requires prior approval from
        NutriAliment, and any extension cannot exceed the approved pause
        duration. A pause does not create a refund entitlement.
      </p>

      <h3>5. Termination for misconduct or non-engagement</h3>
      <p>
        Misconduct or prolonged non-engagement may result in termination of the
        service without a refund.
      </p>

      <h3>6. Chargebacks</h3>
      <p>
        Please contact us before raising a chargeback so we can try to resolve
        the issue. Raising a chargeback does not change this policy.
      </p>

      <h3>7. Your statutory rights</h3>
      <p>
        Nothing in this policy limits any rights you have under applicable law
        that cannot be excluded.
      </p>

      <h3>8. Contact</h3>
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
        Services are provided for general health and wellness support. Specific
        outcomes are not guaranteed, and participation is voluntary. Articles,
        recipes, service descriptions and other content on this site are
        provided to help you understand nutrition and our approach. They are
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

export function LegalPage({ kind }: { kind: LegalKind }) {
  return (
    <article className="bg-cream pb-24 pt-[150px]">
      <div className="mx-auto max-w-[820px] px-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-moss transition-colors hover:text-forest"
        >
          <span aria-hidden="true">&larr;</span>
          Back to home
        </a>
        <p className="eyebrow mt-8 text-faint">NutriAliment</p>
        <h1 className="mt-4 font-serif text-[42px] font-light leading-[1.08] text-ink sm:text-[52px]">
          {LEGAL_TITLES[kind]}
        </h1>
        <div className="legal-copy mt-10 max-w-none text-[15px] leading-[1.75] text-soft">
          <LegalContent kind={kind} />
        </div>
      </div>
    </article>
  );
}
