import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FileCheck2, ShieldCheck } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import styles from '../privacy/privacy.module.css';

export const metadata: Metadata = {
  title: 'Terms of Service | Gceeverify',
  description:
    'Read the terms that apply when you create an account or use Gceeverify digital services.',
};

const sections = [
  { id: 'acceptance', label: 'Acceptance of these terms' },
  { id: 'eligibility', label: 'Eligibility and accounts' },
  { id: 'services', label: 'Our services' },
  { id: 'acceptable-use', label: 'Acceptable use' },
  { id: 'orders', label: 'Orders and fulfilment' },
  { id: 'payments', label: 'Payments and wallet' },
  { id: 'refunds', label: 'Refunds and cancellations' },
  { id: 'third-parties', label: 'Third-party services' },
  { id: 'intellectual-property', label: 'Intellectual property' },
  { id: 'suspension', label: 'Suspension and termination' },
  { id: 'disclaimers', label: 'Disclaimers' },
  { id: 'liability', label: 'Limitation of liability' },
  { id: 'indemnity', label: 'Indemnity' },
  { id: 'law', label: 'Governing law' },
  { id: 'changes', label: 'Changes to these terms' },
  { id: 'contact', label: 'Contact us' },
];

export default function TermsOfServicePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Gceeverify home">
          <Image
            src="/logo-transparent.png"
            width={40}
            height={40}
            alt=""
            priority
          />
          <span>Gceeverify</span>
        </Link>
        <div className={styles.headerActions}>
          <ThemeToggle />
          <Link href="/" className={styles.backLink}>
            <span>Back to home</span>
          </Link>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            <ShieldCheck aria-hidden="true" />
            Clear rules, reliable service
          </span>
          <h1>Terms of Service</h1>
          <p>
            These terms explain the rules for using Gceeverify, placing orders,
            funding your wallet, and accessing our digital services.
          </p>
          <div className={styles.updated}>
            <span>Effective date</span>
            <strong>3 December 2026</strong>
          </div>
        </div>
      </section>

      <div className={styles.layout}>
        <aside
          className={styles.sidebar}
          aria-label="Terms of service contents"
        >
          <p>On this page</p>
          <nav>
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.label}
              </a>
            ))}
          </nav>
        </aside>

        <article className={styles.policy}>
          <div className={styles.introCard}>
            <FileCheck2 aria-hidden="true" />
            <p>
              By creating an account, funding a wallet, or using any Gceeverify
              service, you agree to these terms and our{' '}
              <Link href="/privacy">Privacy Policy</Link>. If you do not agree,
              do not use the platform.
            </p>
          </div>

          <section id="acceptance">
            <h2>Acceptance of these terms</h2>
            <p>
              These Terms of Service form a binding agreement between you and
              Gceeverify. They apply to our website, dashboard, wallet, support,
              and all products and services made available through the platform.
              Additional terms displayed for a particular service also form part
              of this agreement.
            </p>
          </section>

          <section id="eligibility">
            <h2>Eligibility and accounts</h2>
            <p>
              You must be at least 18 years old and legally able to enter a
              contract to use Gceeverify. You agree to provide accurate,
              complete, and current information and to keep it updated.
            </p>
            <p>
              You are responsible for all activity under your account and for
              protecting your password, verification codes, and access devices.
              Notify support promptly if you suspect unauthorised access. You
              may not sell, transfer, or share your account with another person.
            </p>
          </section>

          <section id="services">
            <h2>Our services</h2>
            <p>
              Gceeverify provides access to digital products and fulfilment
              services that may include social-media services, virtual numbers,
              digital accounts, virtual emails, airtime, data, utilities,
              subscriptions, and related products. Availability, price, delivery
              time, and requirements may vary by service, country, and
              third-party provider.
            </p>
            <p>
              We may add, change, restrict, suspend, or discontinue a service at
              any time. A listing or estimated delivery time is not a guarantee
              that a service will remain available or be completed within a
              particular period.
            </p>
          </section>

          <section id="acceptable-use">
            <h2>Acceptable use</h2>
            <p>
              You must use Gceeverify lawfully and responsibly. You may not:
            </p>
            <ul>
              <li>
                use a service for fraud, impersonation, spam, harassment, or
                deception;
              </li>
              <li>
                violate another person&apos;s privacy, intellectual-property
                rights, or platform rules;
              </li>
              <li>
                purchase or use numbers, accounts, or credentials to bypass
                legal restrictions or security controls;
              </li>
              <li>
                submit malware, scrape the platform, overload our systems, or
                attempt unauthorised access;
              </li>
              <li>
                resell a service unless Gceeverify has expressly authorised you
                to do so;
              </li>
              <li>
                use stolen payment methods, disputed funds, or misleading
                account information;
              </li>
              <li>help another person carry out any prohibited activity.</li>
            </ul>
            <p>
              You are responsible for confirming that your intended use also
              complies with the rules of any relevant third-party platform.
            </p>
          </section>

          <section id="orders">
            <h2>Orders and fulfilment</h2>
            <p>
              Review all order details before confirming a purchase. You are
              responsible for providing correct usernames, links, phone numbers,
              email addresses, service selections, and other fulfilment details.
              We are not responsible for loss caused by incorrect information
              you submit.
            </p>
            <p>
              An order is accepted when the platform confirms it for processing.
              We may reject or cancel an order because of pricing errors,
              unavailability, suspected fraud, prohibited use, provider failure,
              or legal and security requirements.
            </p>
          </section>

          <section id="payments">
            <h2>Payments and wallet</h2>
            <p>
              Prices and fees are shown before you confirm a transaction and may
              change without notice. Currency conversion, payment-network, bank,
              or provider charges may apply. You authorise us and our payment
              partners to process the amounts you approve.
            </p>
            <p>
              Wallet balances are for purchasing services on Gceeverify. They
              are not bank deposits, do not earn interest, and may not be
              transferred or withdrawn except where we expressly make that
              option available or applicable law requires it.
            </p>
          </section>

          <section id="refunds">
            <h2>Refunds and cancellations</h2>
            <p>
              Because many digital services begin processing immediately, an
              order generally cannot be cancelled after fulfilment has started.
              Completed or delivered orders are non-refundable except where the
              law requires otherwise.
            </p>
            <p>
              If an order fails or is cancelled before delivery, any eligible
              refund will ordinarily be returned to your Gceeverify wallet. A
              refund to the original payment method may take additional time and
              remains subject to the payment provider&apos;s rules. Contact
              support promptly if an order is incorrect or incomplete.
            </p>
          </section>

          <section id="third-parties">
            <h2>Third-party services</h2>
            <p>
              Some services are processed by independent payment, hosting,
              communications, and fulfilment providers. Their terms, policies,
              availability, and technical limits may apply to your transaction.
              Gceeverify does not control third-party platforms and is not
              responsible for their independent actions, suspensions, rule
              changes, outages, or content.
            </p>
          </section>

          <section id="intellectual-property">
            <h2>Intellectual property</h2>
            <p>
              The Gceeverify platform, branding, interface, software, and
              original content are owned by or licensed to us and are protected
              by applicable intellectual-property laws. We grant you a limited,
              personal, revocable, non-exclusive licence to use the platform for
              its intended purpose. No other rights are granted.
            </p>
          </section>

          <section id="suspension">
            <h2>Suspension and termination</h2>
            <p>
              We may limit, suspend, or terminate access to an account or order
              when we reasonably believe these terms have been breached, payment
              is disputed, activity creates legal or security risk, or action is
              needed to protect users, providers, or Gceeverify. Where
              practical, we will provide notice or an opportunity to resolve the
              issue.
            </p>
            <p>
              You may stop using the service at any time. Provisions that by
              their nature should survive termination—including payment,
              intellectual-property, disclaimer, liability, and dispute
              provisions—will continue to apply.
            </p>
          </section>

          <section id="disclaimers">
            <h2>Disclaimers</h2>
            <p>
              To the fullest extent permitted by law, Gceeverify is provided “as
              is” and “as available.” We do not guarantee uninterrupted or
              error-free operation, permanent availability of a product, a
              particular result from a social-media service, or continued access
              to an account, number, or third-party platform after delivery.
            </p>
            <p>
              Nothing in these terms excludes warranties or rights that cannot
              lawfully be excluded.
            </p>
          </section>

          <section id="liability">
            <h2>Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, Gceeverify and its
              providers will not be liable for indirect, incidental, special,
              consequential, or punitive loss, or for lost profits, revenue,
              data, reputation, or business opportunity arising from your use of
              the platform.
            </p>
            <p>
              Our total liability for a claim relating to a specific paid order
              will not exceed the amount you paid to Gceeverify for that order.
              This limitation does not apply where liability cannot legally be
              limited or excluded.
            </p>
          </section>

          <section id="indemnity">
            <h2>Indemnity</h2>
            <p>
              To the extent permitted by law, you agree to indemnify and hold
              Gceeverify harmless from claims, losses, and reasonable costs
              arising from your unlawful use of the platform, your breach of
              these terms, or your violation of another person&apos;s rights.
            </p>
          </section>

          <section id="law">
            <h2>Governing law</h2>
            <p>
              These terms are governed by the laws of the Federal Republic of
              Nigeria, without regard to conflict-of-law principles. Before
              starting formal proceedings, you agree to contact support and
              allow us a reasonable opportunity to resolve the dispute. Any
              mandatory consumer protections that apply to you remain
              unaffected.
            </p>
          </section>

          <section id="changes">
            <h2>Changes to these terms</h2>
            <p>
              We may update these terms to reflect changes to our services,
              providers, or legal obligations. The updated terms will be posted
              here with a new effective date. If a change is material, we may
              also notify you through the platform or by email. Continuing to
              use Gceeverify after the updated terms take effect means you
              accept them.
            </p>
          </section>

          <section id="contact" className={styles.contactSection}>
            <h2>Contact us</h2>
            <p>
              If you have a question about these terms, an order, or your
              account, sign in and contact Gceeverify support through your
              dashboard. Do not include passwords, verification codes, or full
              payment details in your message.
            </p>
            <Link href="/login">Sign in to contact support</Link>
          </section>
        </article>
      </div>

      <footer className={styles.footer}>
        <span>© 2026 Gceeverify</span>
        <div>
          <Link href="/">Home</Link>
          <Link href="/login">Sign in</Link>
          <Link href="/terms" aria-current="page">
            Terms
          </Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </footer>
    </main>
  );
}
