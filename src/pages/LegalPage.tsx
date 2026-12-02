import { useEffect, type ReactNode } from 'react';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { LegalLinks } from '@/components/legal-links';

type Section = { id: string; title: string; content: ReactNode };
const email = <a href="mailto:anna@awcreations.co.uk">anna@awcreations.co.uk</a>;

const privacySections: Section[] = [
  { id: 'about', title: 'Who is responsible for your information?', content: <p>AW Creations is responsible for the personal information collected through this website. For privacy questions or requests, contact Anna at {email}.</p> },
  { id: 'information', title: 'Information collected', content: <><p>When you send an enquiry, the contact form collects your name, email address, optional phone number and message. If you book a call, Cal.com collects your booking details and any information you provide during scheduling. Please avoid sending sensitive personal information.</p><p>Website hosting and service providers may process technical information such as your IP address, browser details and request logs to deliver the site and protect it from misuse.</p></> },
  { id: 'purposes', title: 'How and why information is used', content: <><p>Enquiry and booking information is used to respond to you, discuss your brief and take steps towards a project at your request. Where this concerns a contract with you, the lawful basis is taking steps before entering into, or performing, that contract.</p><p>For business enquiries made on behalf of an organisation, and for managing correspondence and website security, the lawful basis is legitimate interests: communicating with prospective clients, running the business and preventing abuse. Information may also be retained to meet legal obligations. Enquiry details are not used to add you to a marketing mailing list.</p></> },
  { id: 'providers', title: 'Service providers and sharing', content: <><p>The website uses Vercel for hosting, Resend to deliver contact form emails, and Cal.com for appointment scheduling. Enquiries are also handled through the business email service. These providers process information needed to deliver their services. Information may be disclosed where required by law.</p><p>For details of their processing, see the <a href="https://vercel.com/legal/privacy-policy">Vercel privacy policy</a>, <a href="https://resend.com/legal/privacy-policy">Resend privacy policy</a> and <a href="https://cal.com/privacy">Cal.com privacy policy</a>. Instagram and other external websites have their own privacy policies.</p></> },
  { id: 'international', title: 'International processing', content: <p>Service providers may process information outside the United Kingdom. Where UK data protection law requires safeguards for a transfer, these must be provided through an applicable adequacy arrangement or approved contractual safeguards. Contact {email} for details of the arrangements applying to your information and how to obtain a copy of relevant safeguards.</p> },
  { id: 'retention', title: 'How long information is kept', content: <p>Enquiry and booking records are kept for as long as needed to handle your request and any follow-up. If a project goes ahead, relevant correspondence forms part of the project records. Retention depends on whether the enquiry remains active, any ongoing client relationship, and applicable accounting, legal or dispute requirements. Information is deleted or anonymised when it is no longer needed.</p> },
  { id: 'storage', title: 'Cookies, fonts and local storage', content: <><p>The site saves your light or dark theme choice in your browser using local storage under the key <code>anna-web-theme</code>. You can remove it by clearing this website’s stored data in your browser. No first-party analytics or advertising trackers are included in the website code.</p><p>The booking calendar loads content from Cal.com, which may use its own cookies or storage. Google Fonts supplies the Newsreader font, so your browser makes requests to Google that include technical connection information. See <a href="https://developers.google.com/fonts/faq/privacy">Google Fonts privacy information</a> for details.</p></> },
  { id: 'rights', title: 'Your rights and complaints', content: <><p>Depending on the circumstances, you may request access to, correction or deletion of your information, restriction of processing, or a portable copy. You may object to processing based on legitimate interests. Where processing relies on consent, you can withdraw it without affecting processing that took place before withdrawal.</p><p>To exercise your rights, email {email}. You can also complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office (ICO)</a>. Providing the details marked as required on the form is necessary to respond to your enquiry; the phone number is optional. Enquiries are not subject to solely automated decisions with legal or similarly significant effects.</p></> },
  { id: 'updates', title: 'Updates to this policy', content: <p>This policy may be updated as the website or its services change. The date above identifies the latest revision.</p> },
];

const termsSections: Section[] = [
  { id: 'about', title: 'About these terms', content: <p>These terms cover your use of the AW Creations website. For questions, contact {email}. Please read these terms alongside the <a href="/privacy-policy">Privacy policy</a>, which explains how personal information is handled.</p> },
  { id: 'use', title: 'Using the website', content: <p>You may browse the website and contact AW Creations about its services. Please use the site lawfully. Do not attempt unauthorised access, introduce malicious code, disrupt the website, send spam or submit material that infringes another person’s rights.</p> },
  { id: 'content', title: 'Creative work and intellectual property', content: <p>Website text, photographs, videos, branding and other creative material belong to AW Creations or their respective rights holders. You may view this material for personal use and to evaluate the services. Reproduction, distribution, modification or commercial use requires permission from the relevant rights holder, except where permitted by law. Portfolio display does not transfer rights in the work shown.</p> },
  { id: 'enquiries', title: 'Enquiries and bookings', content: <p>Sending an enquiry or booking an introductory call does not commit either party to a paid project. Project scope, deliverables, fees, payment dates, revisions, cancellation arrangements and usage rights will be agreed separately in writing before work begins. These website terms do not replace a project agreement or impose cancellation fees.</p> },
  { id: 'submissions', title: 'Information you provide', content: <p>Please provide accurate contact details and only share material you have permission to disclose. Submitting an enquiry allows AW Creations to review your message and respond; it does not transfer ownership of your materials.</p> },
  { id: 'availability', title: 'Website information and availability', content: <p>Reasonable care is taken with website information, but portfolio examples and service descriptions are general information. Availability, project suitability and specific outcomes must be discussed for your brief. Marketing results are not guaranteed. The website may change or be temporarily unavailable for maintenance or technical reasons.</p> },
  { id: 'external', title: 'Third-party services', content: <p>The site includes external links and a Cal.com booking calendar. Those services are operated by their own providers and have their own terms and privacy policies. AW Creations does not control their content or availability.</p> },
  { id: 'liability', title: 'Responsibility and your legal rights', content: <p>Nothing in these terms excludes or limits liability for fraud, fraudulent misrepresentation, death or personal injury caused by negligence, or any other liability that cannot lawfully be excluded or limited. Your statutory rights, including any applicable consumer rights, remain unaffected. Responsibility for commissioned services will be addressed in the separate project agreement, subject to applicable law.</p> },
  { id: 'changes', title: 'Changes and questions', content: <p>These website terms may be updated from time to time. The date above shows the latest revision. Changes to these terms do not alter an existing project agreement. If you have a concern about the website or these terms, contact {email} so it can be discussed.</p> },
];

export default function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const title = kind === 'privacy' ? 'Privacy policy' : 'Terms and conditions';
  const sections = kind === 'privacy' ? privacySections : termsSections;

  useEffect(() => {
    document.title = `${title} | AW Creations`;
  }, [title]);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:block focus:p-4">Skip to content</a>
      <header className="border-b border-[var(--border)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-6 md:px-10">
          <a href="/" className="text-xl tracking-[0.08em] [font-variant:small-caps] sm:text-2xl">AW Creations</a>
          <div className="flex items-center gap-5">
            <a href="/contact" className="text-xs uppercase tracking-[0.2em] underline-offset-4 hover:underline">Contact</a>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main-content">
        <div className="border-b border-[var(--border)] bg-[var(--muted)]">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 md:px-10 md:py-20">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--foreground-muted)]">AW Creations · Legal</p>
            <h1 className="font-display display-safe mt-4 max-w-4xl text-4xl font-semibold sm:text-6xl">{title}</h1>
            <p className="mt-5 text-sm text-[var(--foreground-muted)]">Last updated: <time dateTime="2026-12-02">2 December 2026</time></p>
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:px-10 md:py-16">
          <nav aria-label="On this page" className="self-start md:sticky md:top-8">
            <h2 className="text-xs uppercase tracking-[0.3em] text-[var(--foreground-muted)]">On this page</h2>
            <ol className="mt-5 space-y-3 text-sm">
              {sections.map((section) => <li key={section.id}><a className="underline-offset-4 hover:underline" href={`#${section.id}`}>{section.title}</a></li>)}
            </ol>
          </nav>
          <article aria-label={title} className="min-w-0 max-w-3xl space-y-10">
            {sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2 id={section.id} className="font-display scroll-mt-8 text-2xl font-semibold">{section.title}</h2>
                <div className="mt-4 space-y-4 text-base leading-8 text-[var(--foreground-soft)] [&_a]:break-words [&_a]:underline [&_a]:underline-offset-4 [&_code]:break-all [&_code]:text-sm">{section.content}</div>
              </section>
            ))}
          </article>
        </div>
      </main>
      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 text-xs uppercase tracking-[0.15em] text-[var(--foreground-muted)] sm:px-6 md:flex-row md:items-center md:justify-between md:px-10">
          <a href="/" className="hover:underline">Back to home</a>
          <LegalLinks />
          <span>© {new Date().getFullYear()} AW Creations</span>
        </div>
      </footer>
    </div>
  );
}
