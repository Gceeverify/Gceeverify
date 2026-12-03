'use client';

import { useActionState } from 'react';
import {
  CheckCircle2,
  LoaderCircle,
  Mail,
  MailCheck,
  Send,
  TriangleAlert,
} from 'lucide-react';
import {
  sendEmailToAllUsers,
  sendTestEmailToAdmin,
  type BulkEmailState,
} from './bulk-email-actions';
import styles from './admin.module.css';

const initialState: BulkEmailState = {
  status: 'idle',
  message: '',
  sent: 0,
  failed: 0,
};

export function BulkEmailComposer({
  recipientCount,
}: {
  recipientCount: number;
}) {
  const [state, formAction, pending] = useActionState(
    sendEmailToAllUsers,
    initialState,
  );
  const [testState, testFormAction, testPending] = useActionState(
    sendTestEmailToAdmin,
    initialState,
  );
  const submitting = pending || testPending;

  return (
    <section
      className={styles.emailPanel}
      id="email-users"
      aria-labelledby="bulk-email-title"
    >
      <div className={styles.emailIntro}>
        <span className={styles.emailIcon}>
          <Mail />
        </span>
        <div>
          <span className={styles.eyebrow}>Customer communication</span>
          <h2 id="bulk-email-title">Email all users</h2>
          <p>
            Send private, tracked daily batches to the{' '}
            {recipientCount.toLocaleString()} registered email address
            {recipientCount === 1 ? '' : 'es'}. Each user receives the exact
            campaign only once.
          </p>
        </div>
      </div>

      <form
        action={formAction}
        className={styles.emailForm}
        aria-busy={submitting}
      >
        <label htmlFor="bulk-email-subject">
          <span>Subject</span>
          <input
            id="bulk-email-subject"
            name="subject"
            type="text"
            required
            minLength={1}
            maxLength={150}
            placeholder="Important update from Gceeverify"
            autoComplete="off"
          />
        </label>
        <label htmlFor="bulk-email-message">
          <span>Message</span>
          <textarea
            id="bulk-email-message"
            name="message"
            required
            minLength={1}
            maxLength={10_000}
            rows={8}
            placeholder="Write the message every user should receive. The greeting is added automatically..."
          />
        </label>
        <label
          className={styles.emailConfirmation}
          htmlFor="bulk-email-confirmed"
        >
          <input
            id="bulk-email-confirmed"
            name="confirmed"
            type="checkbox"
            required
          />
          <span>
            I have reviewed this message and want to send the next batch of up
            to 450 users. I will keep the subject and message unchanged until
            the campaign is complete.
          </span>
        </label>

        {state.message && (
          <div
            className={
              state.status === 'success'
                ? styles.emailSuccess
                : styles.emailError
            }
            role={state.status === 'error' ? 'alert' : 'status'}
            aria-live="polite"
          >
            {state.status === 'success' ? <CheckCircle2 /> : <TriangleAlert />}
            <span>{state.message}</span>
          </div>
        )}

        {testState.message && (
          <div
            className={
              testState.status === 'success'
                ? styles.emailSuccess
                : styles.emailError
            }
            role={testState.status === 'error' ? 'alert' : 'status'}
            aria-live="polite"
          >
            {testState.status === 'success' ? (
              <CheckCircle2 />
            ) : (
              <TriangleAlert />
            )}
            <span>{testState.message}</span>
          </div>
        )}

        <div className={styles.emailSubmitRow}>
          <small>
            Test first. Every recipient gets a private, individually addressed
            message; addresses are never grouped or exposed.
          </small>
          <div className={styles.emailButtons}>
            <button
              type="submit"
              formAction={testFormAction}
              formNoValidate
              className={styles.testEmailButton}
              disabled={submitting}
            >
              {testPending ? (
                <LoaderCircle className={styles.spinnerIcon} />
              ) : (
                <MailCheck />
              )}
              {testPending ? 'Sending test...' : 'Send test to me'}
            </button>
            <button type="submit" disabled={submitting || recipientCount === 0}>
              {pending ? (
                <LoaderCircle className={styles.spinnerIcon} />
              ) : (
                <Send />
              )}
              {pending ? 'Sending batch...' : 'Send next batch (up to 450)'}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
