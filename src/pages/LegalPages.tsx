import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { ALL_TOOLS, TOOL_CATEGORIES } from '../data/tools';
import { usePageMeta } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy | TooloraHub',
    description:
      'Read TooloraHub’s Privacy Policy covering local browser tools, local Toolora Assistant handling, voluntary contact information, hosting logs, cookies, and user rights.',
    path: '/privacy-policy/',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
      <article className="bg-white rounded-2xl border border-[#DCE5F0] p-6 sm:p-10 space-y-7">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#12345A]">Privacy Policy</h1>
          <p className="mt-2 text-sm text-[#5B708B]">
            Effective Date: November 2026 · Domain: {SITE_CONFIG.domain}
          </p>
          <p className="mt-3 text-sm sm:text-base text-[#39506B] leading-relaxed">
            This Privacy Policy explains how TooloraHub (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the website&rdquo;) handles information when you visit {SITE_CONFIG.domain}, use our online tools, interact with Toolora Assistant, or contact the developer. We aim to describe our actual technical practices clearly and accurately.
          </p>
        </div>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            1. Information Automatically Collected by Hosting Infrastructure
          </h2>
          <p>
            When your browser requests pages, scripts, or stylesheets from TooloraHub, the web server and hosting network automatically receive standard technical request metadata—such as your IP address, browser user-agent string, referring page, requested URL path, and timestamp—to deliver files reliably and apply basic rate limiting against abuse. TooloraHub does not operate a user account system or behavioral tracking profile database.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            2. Information You Voluntarily Provide
          </h2>
          <p>
            You do not need to create an account, register, or submit personal details to use any of the {ALL_TOOLS.length} tools on TooloraHub or Toolora Assistant. You only share voluntary details if you choose to submit a review (display name, review title, 1–5 star rating, written message, and—when submitted from a specific tool page—the tool name) on the Reviews page or tool review form, or if you contact {SITE_CONFIG.developer.name} by email, phone, or via the Contact Us page. Please avoid entering sensitive personal data (such as private phone numbers, home addresses, or passwords) into public reviews.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            3. Local Browser-Based Tool Processing
          </h2>
          <p>
            All {ALL_TOOLS.length} utilities on TooloraHub—including text editors, financial and math calculators, date utilities, unit converters, productivity timers, password generators, JSON formatters, and QR code generators—as well as <strong>Toolora Assistant</strong> execute locally inside your browser using client-side JavaScript. Text, numbers, dates, passwords, JSON payloads, and assistant queries stay in your device&apos;s browser memory and are not transmitted to an external AI API or saved to a TooloraHub tool database. (Voluntarily submitted reviews are handled separately as described in Sections 5 and 9.)
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            4. Contact Form Handling
          </h2>
          <p>
            The Contact Us form validates your fields locally in the browser and builds a standard <code className="font-mono text-xs bg-[#F5F8FC] px-1.5 py-0.5 rounded">mailto:</code> draft that opens your own email client addressed to {SITE_CONFIG.developer.email}. Submitting the form does not save messages inside a TooloraHub database; your message is only sent if you complete sending it from your email provider.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            5. Cookies &amp; Browser Storage
          </h2>
          <p>
            TooloraHub itself does not set advertising cookies, tracking cookies, or behavioral user profiles. Tool inputs and Toolora Assistant help-guide lookups run transiently in browser memory and reset when you clear them or refresh the page. Browser storage is used only in a single fallback case: when TooloraHub is served on a static host without the Node reviews API server, voluntarily submitted reviews are saved locally in <code className="font-mono text-xs bg-[#F5F8FC] px-1.5 py-0.5 rounded">localStorage</code> (<code className="font-mono text-xs bg-[#F5F8FC] px-1.5 py-0.5 rounded">toolorahub_local_reviews_v1</code>) on your own browser. Moderator authentication tokens on the protected <code className="font-mono text-xs bg-[#F5F8FC] px-1.5 py-0.5 rounded">/admin/reviews/</code> console exist solely in active in-memory React state until lock or page refresh. Your browser may also cache static assets according to standard HTTP caching behavior.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            6. Analytics Services
          </h2>
          <p>
            TooloraHub currently does not run third-party behavioral analytics scripts (such as Google Analytics) on its pages. If lightweight privacy-conscious analytics or measurement tools are introduced in the future, this Privacy Policy will be updated before or at the time of integration to identify the service and what data it processes.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            7. Google AdSense &amp; Third-Party Advertising Disclosure
          </h2>
          <p>
            At present, TooloraHub does not display third-party advertisements or load Google AdSense scripts. If Google AdSense or another third-party advertising vendor is enabled in the future to help sustain free tool hosting and maintenance, third-party vendors (including Google) may use advertising cookies (such as the Google DART/doubleclick cookie) to serve ads based on a visitor&apos;s prior visits to {SITE_CONFIG.domain} and other websites on the internet. Visitors would be able to opt out of personalized advertising by visiting Google Ads Settings (<a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-[#12345A] underline underline-offset-2">https://adssettings.google.com</a>) or the Digital Advertising Alliance opt-out portal (<a href="https://optout.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-[#12345A] underline underline-offset-2">https://optout.aboutads.info</a>). Any activation of advertising scripts will be reflected in an updated version of this policy.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            8. Third-Party Services
          </h2>
          <p>
            To render clean, legible typography across devices, TooloraHub loads web fonts from Google Fonts (<code className="font-mono text-xs bg-[#F5F8FC] px-1.5 py-0.5 rounded">fonts.googleapis.com</code> and <code className="font-mono text-xs bg-[#F5F8FC] px-1.5 py-0.5 rounded">fonts.gstatic.com</code>). That font provider receives standard HTTP request metadata in accordance with Google&apos;s own privacy terms.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            9. Data Security, Reviews Moderation &amp; Retention
          </h2>
          <p>
            Because tool inputs stay inside your browser tab, clearing or refreshing your browser removes active tool calculations and Toolora Assistant lookup filters immediately. When the full-stack Node server is active and you submit a review, your display name, review title, rating, sanitized message, timestamp, and optional tool reference are stored in the server reviews store with a pending moderation status until approved via the protected <code className="font-mono text-xs bg-[#F5F8FC] px-1.5 py-0.5 rounded">/admin/reviews/</code> console, alongside a one-way cryptographic SHA-256 fingerprint hash used strictly for duplicate and spam prevention (not displayed publicly). When you send an email directly to {SITE_CONFIG.developer.email}, that correspondence is retained only as long as needed to handle your inquiry.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            10. Your Privacy Choices &amp; Rights
          </h2>
          <p>
            Depending on where you live, you may have rights to request access to, correction of, or deletion of any public review you submitted or personal contact emails you voluntarily sent to us, and to clear browser storage (<code className="font-mono text-xs bg-[#F5F8FC] px-1.5 py-0.5 rounded">localStorage</code>) or cookies through your browser settings. To request removal of a submitted review or prior email correspondence, write to {SITE_CONFIG.developer.email}.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            11. Children&apos;s Privacy
          </h2>
          <p>
            TooloraHub provides general-purpose utilities suitable for general audiences and does not knowingly collect personal information from children under 13 (or the applicable age of digital consent in your jurisdiction). If a parent or guardian believes a child has sent personal correspondence by email, please contact us so we can delete it promptly.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            12. External Links
          </h2>
          <p>
            Tool pages may occasionally reference external standards or web formats. We are not responsible for the privacy practices or content of third-party websites outside {SITE_CONFIG.domain}, and we encourage reviewing their respective privacy policies when visiting them.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            13. Policy Updates &amp; Contact Information
          </h2>
          <p>
            We may revise this Privacy Policy from time to time if site features, third-party services, or legal requirements change. Updates will be posted on this page with a revised effective date. For any privacy questions, contact {SITE_CONFIG.developer.name} at{' '}
            <a
              href={`mailto:${SITE_CONFIG.developer.email}`}
              className="text-[#12345A] font-medium underline underline-offset-2"
            >
              {SITE_CONFIG.developer.email}
            </a>{' '}
            or call{' '}
            <a
              href={SITE_CONFIG.developer.phoneHref}
              className="text-[#12345A] font-medium underline underline-offset-2 tabular-nums"
            >
              {SITE_CONFIG.developer.phoneDisplay}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}

export function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions | TooloraHub',
    description:
      'Review the Terms & Conditions for using TooloraHub online utilities and Toolora Assistant, including permitted use, responsibilities, accuracy limits, and intellectual property.',
    path: '/terms-and-conditions/',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />
      <article className="bg-white rounded-2xl border border-[#DCE5F0] p-6 sm:p-10 space-y-7">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#12345A]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-[#5B708B]">
            Effective Date: November 2026 · Website: {SITE_CONFIG.domain}
          </p>
          <p className="mt-3 text-sm sm:text-base text-[#39506B] leading-relaxed">
            These Terms &amp; Conditions govern your access to and use of TooloraHub ({SITE_CONFIG.domain}), including all {ALL_TOOLS.length} browser-based online utilities across {TOOL_CATEGORIES.length} categories, Toolora Assistant, and support pages maintained by {SITE_CONFIG.developer.name}.
          </p>
        </div>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing, browsing, or using TooloraHub ({SITE_CONFIG.domain}), you agree to be bound by these Terms &amp; Conditions. If you do not agree with any provision described here, please do not use this website.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            2. Permitted Website Use
          </h2>
          <p>
            TooloraHub grants you permission to use its browser-based utilities and Toolora Assistant for personal, academic, creative, and everyday business workflows at no charge. No user account or paid license is required for normal individual use.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            3. User Responsibilities
          </h2>
          <p>
            You are responsible for the content you enter into any tool, how you verify calculated outputs, and how you use downloaded files (such as QR code images, CSV exports, or plain-text downloads). When using outputs for invoices, contracts, printed materials, or published web pages, you agree to double-check accuracy before publishing or distributing them.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            4. Prohibited Activities
          </h2>
          <p>When using TooloraHub, you agree not to:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Attempt to disrupt or overload the static hosting infrastructure serving the website.</li>
            <li>Use automated scraping tools to republish TooloraHub&apos;s tools, interface design, or source assets as your own site.</li>
            <li>Generate malicious QR codes, deceptive links, or unlawful content intended to mislead or harm others.</li>
          </ul>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            5. User-Submitted Reviews &amp; Ratings
          </h2>
          <p>
            TooloraHub allows visitors to submit star ratings (1–5), review titles, and written messages on the Reviews page or individual tool pages. When posting a review, you agree to share honest, respectful feedback based on genuine experience and must not submit spam, abusive or defamatory content, promotional or malicious URLs, impersonation, or sensitive personal data. When hosted with the server moderation database, submitted reviews enter a pending moderation queue until reviewed, and {SITE_CONFIG.developer.name} reserves the right to approve, sanitize, hide, reject, or delete duplicate, automated, or policy-violating reviews at any time. TooloraHub displays only genuine visitor-submitted reviews and never publishes synthetic or sample testimonials.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            6. Tool Accuracy and Limitations
          </h2>
          <p>
            Each utility is built using standard JavaScript formulas and algorithms. However, text parsing rules, floating-point rounding, date calculations across timezones, and unit conversion factors can have practical edge cases. TooloraHub does not guarantee that every output will satisfy specialized legal, accounting, medical, or engineering precision requirements.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            7. Intellectual Property
          </h2>
          <p>
            The TooloraHub name, logo emblem, interface design, documentation copy, and website code are owned and maintained by {SITE_CONFIG.developer.name}. Any text, values, CSS snippets, or QR codes you generate from your own inputs remain yours to use freely in your projects.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            8. Website Availability
          </h2>
          <p>
            We strive to keep TooloraHub fast and accessible, though temporary downtime, hosting maintenance, browser compatibility differences, or feature updates may occur from time to time. TooloraHub is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            9. Third-Party Links
          </h2>
          <p>
            TooloraHub may reference external web standards or resources. We do not control and are not responsible for the availability, accuracy, or policies of external websites.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            10. Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by applicable law, TooloraHub and its developer ({SITE_CONFIG.developer.name}) shall not be liable for any indirect, incidental, consequential, or financial losses arising from your use of—or inability to use—the website, its tools, or Toolora Assistant.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            11. Changes to Terms &amp; Contact Details
          </h2>
          <p>
            We may update these Terms &amp; Conditions periodically as the platform evolves. Continued use of the site after changes are posted constitutes acceptance of the revised terms. If you have any questions about these Terms &amp; Conditions, contact developer {SITE_CONFIG.developer.name} at{' '}
            <a
              href={`mailto:${SITE_CONFIG.developer.email}`}
              className="text-[#12345A] font-medium underline underline-offset-2"
            >
              {SITE_CONFIG.developer.email}
            </a>
            , by phone at{' '}
            <a
              href={SITE_CONFIG.developer.phoneHref}
              className="text-[#12345A] font-medium underline underline-offset-2 tabular-nums"
            >
              {SITE_CONFIG.developer.phoneDisplay}
            </a>
            , or via the{' '}
            <Link to="/contact/" className="text-[#12345A] font-medium underline underline-offset-2">
              Contact Us
            </Link>{' '}
            page.
          </p>
        </section>
      </article>
    </div>
  );
}

export function DisclaimerPage() {
  usePageMeta({
    title: 'Disclaimer | TooloraHub',
    description:
      'Read the TooloraHub Disclaimer covering informational use, financial and BMI calculator limitations, general tool accuracy, third-party links, and advertising disclosures.',
    path: '/disclaimer/',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <Breadcrumbs items={[{ label: 'Disclaimer' }]} />
      <article className="bg-white rounded-2xl border border-[#DCE5F0] p-6 sm:p-10 space-y-7">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#12345A]">Disclaimer</h1>
          <p className="mt-2 text-sm text-[#5B708B]">
            Effective Date: November 2026 · {SITE_CONFIG.domain}
          </p>
        </div>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            1. General Informational Purpose &amp; No Professional Advice
          </h2>
          <p>
            All utilities, text processors, calculators, converters, tool documentation, and Toolora Assistant entries published on {SITE_CONFIG.name} ({SITE_CONFIG.domain}) are provided strictly for general informational, educational, and everyday productivity purposes. Nothing on this website constitutes legal, financial, tax, accounting, medical, or certified engineering advice.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            2. Calculator, Health, Text &amp; Developer Tool Accuracy Limitations
          </h2>
          <p>
            All {ALL_TOOLS.length} utilities execute client-side using standard JavaScript formulas and algorithms within practical edge-case boundaries:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Financial Calculators:</strong> Loan EMI, Compound Interest, Profit Margin, Discount, Fuel Trip Cost, and Tip calculations provide mathematical estimates only and do not reflect lender fees, taxes, compounding policy variations, or personalized financial advice.
            </li>
            <li>
              <strong>BMI &amp; Health Calculations:</strong> The BMI Calculator uses standard weight-to-height Body Mass Index formulas for general reference only; it is not medical advice, body-composition analysis, or a clinical diagnosis. Consult a qualified healthcare professional for medical guidance.
            </li>
            <li>
              <strong>Text, Date &amp; Unit Utilities:</strong> Word, character, and sentence counters rely on whitespace and punctuation rules that may treat abbreviations or hyphens differently from specific style guides. Date calculations rely on your device&apos;s local clock and treat weekdays as Monday through Friday without accounting for regional public holidays. Unit and data conversions use standard conversion constants rather than certified laboratory or legal tolerances.
            </li>
            <li>
              <strong>Generators &amp; Developer Utilities:</strong> Password Generator, JSON Formatter &amp; Validator, URL Encoder/Decoder, HTML Entity Converter, Gradient Generator, QR Code Generator, and Toolora Assistant run in your browser tab; always store generated credentials securely and test code snippets or scannable QR prints before production release.
            </li>
          </ul>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            3. User Responsibility for Verifying Results
          </h2>
          <p>
            Before relying on any figure or generated output from TooloraHub in financial agreements, invoices, official forms, printed QR materials, production code, or academic submissions, you are solely responsible for reviewing and independently verifying the results.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            4. User Reviews &amp; Community Ratings
          </h2>
          <p>
            Approved visitor reviews and star ratings reflect the personal opinions of individual visitors rather than verified claims or guarantees by {SITE_CONFIG.developer.name} or TooloraHub. TooloraHub displays only genuine visitor submissions and never publishes synthetic, sample, or illustrative ratings.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            5. Third-Party Links &amp; Advertising Disclosure
          </h2>
          <p>
            TooloraHub is not responsible for the content, accuracy, or privacy practices of external websites referenced by visitors or linked outside {SITE_CONFIG.domain}. TooloraHub does not publish paid sponsored tool reviews; if third-party display advertising (such as Google AdSense) runs to help fund free utility hosting, any advertisements are served by third-party ad networks and do not represent tool endorsements.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            6. Website Availability &amp; No Warranties
          </h2>
          <p>
            All tools and documentation are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind regarding uninterrupted uptime or suitability for high-stakes compliance tasks.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base text-[#39506B] leading-relaxed">
          <h2 className="font-display font-semibold text-lg text-[#12345A]">
            7. Contact Information
          </h2>
          <p>
            If you spot a formula discrepancy or have questions about this Disclaimer, contact developer {SITE_CONFIG.developer.name} at{' '}
            <a
              href={`mailto:${SITE_CONFIG.developer.email}`}
              className="text-[#12345A] font-medium underline underline-offset-2"
            >
              {SITE_CONFIG.developer.email}
            </a>
            , call{' '}
            <a
              href={SITE_CONFIG.developer.phoneHref}
              className="text-[#12345A] font-medium underline underline-offset-2 tabular-nums"
            >
              {SITE_CONFIG.developer.phoneDisplay}
            </a>
            , or send a note via our{' '}
            <Link to="/contact/" className="text-[#12345A] font-medium underline underline-offset-2">
              Contact Us
            </Link>{' '}
            page.
          </p>
        </section>
      </article>
    </div>
  );
}

export function NotFoundPage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  usePageMeta({
    title: 'Page Not Found (404) | TooloraHub',
    description: 'The requested page could not be found on TooloraHub.',
    path: '/404.html',
    robots: 'noindex, follow',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/tools/${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
      <div className="bg-white rounded-2xl border border-[#DCE5F0] p-8 sm:p-12 space-y-6">
        <p className="font-mono text-sm font-semibold text-[#09696C]">Error 404</p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#12345A]">
          Page Not Found
        </h1>
        <p className="text-base text-[#4B617D] max-w-lg mx-auto">
          The page you tried to open does not exist or may have moved. You can search our {ALL_TOOLS.length} tools below or return to the homepage.
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex items-center gap-2">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#5B708B] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search TooloraHub tools..."
              aria-label="Search tools"
              className="w-full h-11 pl-10 pr-3 rounded-lg border border-[#D4E0EE] bg-[#FAFBFD] text-sm text-[#10243E] focus:outline-none focus:border-[#16C6C9]"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-4 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678]"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678]"
          >
            <span>Go to Homepage</span>
            <ArrowRight className="w-4 h-4 text-[#16C6C9]" aria-hidden="true" />
          </Link>
          <Link
            to="/tools/"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg border border-[#C8D7E8] bg-white text-[#12345A] text-sm font-semibold hover:border-[#16C6C9]"
          >
            <span>Browse All Tools</span>
          </Link>
          <Link
            to="/sitemap/"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg border border-[#C8D7E8] bg-white text-[#12345A] text-sm font-semibold hover:border-[#16C6C9]"
          >
            <span>Open Sitemap</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
