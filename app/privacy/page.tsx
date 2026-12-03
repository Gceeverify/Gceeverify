import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import styles from './privacy.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | Gceeverify',
  description:
    'Learn how Gceeverify collects, uses, shares, and protects your personal information.',
};

const sections = [
  { id: 'information-we-collect', label: 'Information we collect' },
  { id: 'how-we-use-information', label: 'How we use information' },
  { id: 'sharing-information', label: 'How we share information' },
  { id: 'cookies', label: 'Cookies and analytics' },
  { id: 'retention', label: 'Data retention' },
  { id: 'security', label: 'Data security' },
  { id: 'rights', label: 'Your rights' },
  { id: 'children', label: "Children's privacy" },
  { id: 'international-transfers', label: 'International transfers' },
  { id: 'changes', label: 'Changes to this policy' },
  { id: 'contact', label: 'Contact us' },
];

export default function PrivacyPolicyPage() {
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
            Your privacy matters
          </span>
          <h1>Privacy Policy</h1>
          <p>
            This policy explains what information Gceeverify collects, why we
            collect it, and the choices you have when you use our digital
            services.
          </p>
          <div className={styles.updated}>
            <span>Effective date</span>
            <strong>3 December 2026</strong>
          </div>
        </div>
      </section>

      <div className={styles.layout}>
        <aside className={styles.sidebar} aria-label="Privacy policy contents">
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
            <LockKeyhole aria-hidden="true" />
            <p>
              By creating an account or using Gceeverify, you acknowledge the
              practices described in this policy. If you do not agree, please do
              not use the platform.
            </p>
          </div>

          <section id="information-we-collect">
            <h2>Information we collect</h2>
            <p>We may collect the following categories of information:</p>
            <ul>
              <li>
                <strong>Account information:</strong> your name, email address,
                login credentials, and other details you provide when creating
                or managing an account.
              </li>
              <li>
                <strong>Transaction information:</strong> wallet activity,
                payment references, order history, purchased services, amounts,
                and order status. We do not store your full bank-card details.
              </li>
              <li>
                <strong>Service information:</strong> phone numbers, usernames,
                links, email addresses, account identifiers, or other details
                you submit so we can complete an order.
              </li>
              <li>
                <strong>Communications:</strong> messages and information you
                provide when you contact support or respond to our emails.
              </li>
              <li>
                <strong>Technical and usage information:</strong> IP address,
                browser and device type, operating system, pages viewed,
                referring pages, approximate location, and interaction data.
              </li>
            </ul>
          </section>

          <section id="how-we-use-information">
            <h2>How we use information</h2>
            <p>We use personal information to:</p>
            <ul>
              <li>create, secure, and maintain your account;</li>
              <li>process payments, fund wallets, and fulfil your orders;</li>
              <li>provide order updates and customer support;</li>
              <li>
                detect fraud, abuse, security incidents, and prohibited use;
              </li>
              <li>improve, personalise, and measure our services;</li>
              <li>
                send service messages and, where permitted, marketing
                communications;
              </li>
              <li>comply with legal obligations and enforce our agreements.</li>
            </ul>
          </section>

          <section id="sharing-information">
            <h2>How we share information</h2>
            <p>
              We do not sell your personal information. We may share only the
              information reasonably necessary with:
            </p>
            <ul>
              <li>
                <strong>Service providers</strong> that support authentication,
                hosting, payment processing, communications, security,
                analytics, and customer support.
              </li>
              <li>
                <strong>Order-fulfilment partners</strong> that provide virtual
                numbers, digital accounts, social-media services, airtime, data,
                utilities, or other products you request.
              </li>
              <li>
                <strong>Authorities or other parties</strong> when required by
                law, needed to protect rights and safety, or necessary to
                investigate fraud or abuse.
              </li>
              <li>
                <strong>A successor organisation</strong> in connection with a
                merger, financing, acquisition, or sale of all or part of our
                business, subject to appropriate safeguards.
              </li>
            </ul>
          </section>

          <section id="cookies">
            <h2>Cookies and analytics</h2>
            <p>
              We use cookies and similar technologies to keep you signed in,
              remember preferences such as your display theme, protect the
              platform, understand usage, and measure advertising performance.
              These technologies may be provided by us or by partners such as
              Meta and TikTok.
            </p>
            <p>
              You can restrict cookies in your browser settings. Some essential
              features may not work correctly if you block all cookies.
            </p>
          </section>

          <section id="retention">
            <h2>Data retention</h2>
            <p>
              We retain personal information for as long as needed to provide
              the services, maintain business and transaction records, resolve
              disputes, prevent fraud, and meet legal, tax, accounting, or
              regulatory obligations. Retention periods vary by the type of
              information and why it was collected.
            </p>
          </section>

          <section id="security">
            <h2>Data security</h2>
            <p>
              We use reasonable technical and organisational measures designed
              to protect personal information against unauthorised access,
              alteration, disclosure, or loss. No internet service is completely
              secure, so please use a strong, unique password and keep your
              account credentials confidential.
            </p>
          </section>

          <section id="rights">
            <h2>Your rights</h2>
            <p>
              Depending on where you live, you may have the right to access,
              correct, delete, restrict, or object to the use of your personal
              information, and to request a portable copy. You may also withdraw
              consent where processing relies on consent.
            </p>
            <p>
              You can update certain account details directly in the platform.
              For other requests, contact support through your dashboard. We may
              need to verify your identity before completing a request, and some
              information may be retained where the law permits or requires it.
            </p>
          </section>

          <section id="children">
            <h2>Children&apos;s privacy</h2>
            <p>
              Gceeverify is not directed to children under 18, and we do not
              knowingly collect personal information from them. If you believe a
              child has provided us with personal information, please contact us
              so we can review and, where appropriate, remove it.
            </p>
          </section>

          <section id="international-transfers">
            <h2>International transfers</h2>
            <p>
              Our service providers and fulfilment partners may process
              information in countries other than the one where you live. Where
              required, we use appropriate safeguards for these transfers and
              handle information in accordance with applicable data-protection
              law.
            </p>
          </section>

          <section id="changes">
            <h2>Changes to this policy</h2>
            <p>
              We may update this policy as our services or legal obligations
              change. We will post the updated version here and change the
              effective date above. If a change is material, we may also notify
              you through the platform or by email.
            </p>
          </section>

          <section id="contact" className={styles.contactSection}>
            <h2>Contact us</h2>
            <p>
              If you have a question, concern, or privacy request, sign in and
              contact Gceeverify support through your dashboard. Please do not
              include passwords, verification codes, or full payment details in
              your message.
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
          <Link href="/terms">Terms</Link>
          <Link href="/privacy" aria-current="page">
            Privacy
          </Link>
        </div>
      </footer>
    </main>
  );
}
