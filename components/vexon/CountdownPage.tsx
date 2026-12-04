import { useEffect, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics/react";
import {
  getCountdownParts,
  LAUNCH_TIME,
  type CountdownParts,
} from "@/lib/countdown";
import { SITE } from "@/lib/site-config";
import { siteUrl } from "@/lib/seo";
import {
  joinWaitlist,
  LAUNCH_NOTIFICATION_TOPIC,
  WaitlistError,
} from "@/lib/waitlist-core";

const LAUNCH_LABEL = new Intl.DateTimeFormat("en-KE", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Africa/Nairobi",
}).format(LAUNCH_TIME);

const UNITS = [
  ["days", "Days"],
  ["hours", "Hours"],
  ["minutes", "Minutes"],
  ["seconds", "Seconds"],
] as const;

export function CountdownPage() {
  const [remaining, setRemaining] = useState<CountdownParts | null>(null);
  const [shareUrl, setShareUrl] = useState(() => siteUrl("/"));
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscriptionError, setSubscriptionError] = useState<string | null>(
    null,
  );

  useEffect(() => {
    const update = () => setRemaining(getCountdownParts(LAUNCH_TIME));
    update();
    setShareUrl(window.location.href);
    const interval = window.setInterval(update, 1_000);
    return () => window.clearInterval(interval);
  }, []);

  const encodedShareUrl = encodeURIComponent(shareUrl);
  const shareText = encodeURIComponent(
    "Vexnova Labs is launching soon. Follow the countdown and get launch updates.",
  );

  const isLaunchDay =
    remaining !== null &&
    remaining.days === 0 &&
    remaining.hours === 0 &&
    remaining.minutes === 0 &&
    remaining.seconds === 0;

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setSubscriptionError(null);
    try {
      await joinWaitlist({ email }, LAUNCH_NOTIFICATION_TOPIC);
      track("launch_notification_signup");
      setSubscribed(true);
      setEmail("");
    } catch (error) {
      setSubscriptionError(
        error instanceof WaitlistError
          ? error.message
          : "We could not save your email just now. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="launch-page">
      <div
        className="launch-page__wash launch-page__wash--gold"
        aria-hidden="true"
      />
      <div
        className="launch-page__wash launch-page__wash--blue"
        aria-hidden="true"
      />
      <div
        className="launch-page__orbit launch-page__orbit--outer"
        aria-hidden="true"
      />
      <div
        className="launch-page__orbit launch-page__orbit--inner"
        aria-hidden="true"
      />

      <header className="launch-header">
        <a className="launch-brand" href="/" aria-label="Vexnova Labs home">
          <span className="launch-brand__mark" aria-hidden="true">
            V
          </span>
          <span className="launch-brand__name">
            VEXNOVA <span>LABS</span>
          </span>
        </a>
        <span className="launch-location">
          <span aria-hidden="true" /> Kenya · Launching soon
        </span>
      </header>

      <section className="launch-content" aria-labelledby="launch-title">
        <p className="launch-eyebrow">Useful ideas. Real-world progress.</p>
        <h1 id="launch-title">
          A new chapter
          <br />
          <em>is taking shape.</em>
        </h1>
        <p className="launch-intro">
          We’re getting Vexnova Labs ready. Our new website launches soon—follow
          the countdown and come back to see what we’ve been building.
        </p>

        <div
          className="launch-countdown"
          role="timer"
          aria-label={`Time until launch: ${remaining?.days ?? "--"} days, ${remaining?.hours ?? "--"} hours, ${remaining?.minutes ?? "--"} minutes, ${remaining?.seconds ?? "--"} seconds`}
        >
          {UNITS.map(([key, label]) => (
            <div className="launch-countdown__unit" key={key}>
              <span className="launch-countdown__value">
                {remaining ? String(remaining[key]).padStart(2, "0") : "--"}
              </span>
              <span className="launch-countdown__label">{label}</span>
            </div>
          ))}
        </div>

        <p className="launch-date">
          {isLaunchDay ? "Launch day has arrived" : "Launching"}
          <span>{LAUNCH_LABEL} EAT</span>
        </p>

        <section className="launch-subscribe" aria-labelledby="subscribe-title">
          {subscribed ? (
            <div className="launch-subscribe__success" role="status">
              You’re on the launch notification list. Thanks for signing up.
            </div>
          ) : (
            <>
              <h2 id="subscribe-title">Get the launch note</h2>
              <p>Leave your email for a launch notification. No spam.</p>
              <form
                className="launch-subscribe__form"
                onSubmit={handleSubscribe}
              >
                <label className="sr-only" htmlFor="launch-email">
                  Email address
                </label>
                <input
                  id="launch-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  maxLength={254}
                  aria-invalid={subscriptionError ? true : undefined}
                  aria-describedby={
                    subscriptionError ? "launch-subscribe-error" : undefined
                  }
                  disabled={submitting}
                />
                <button type="submit" disabled={submitting}>
                  {submitting ? "Joining…" : "Notify me"}
                </button>
              </form>
              {subscriptionError && (
                <p
                  className="launch-subscribe__error"
                  id="launch-subscribe-error"
                  role="alert"
                >
                  {subscriptionError}
                </p>
              )}
            </>
          )}
        </section>

        <nav
          className="launch-share"
          aria-label="Share the launch announcement"
        >
          <span>Spread the word</span>
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodedShareUrl}`}
            onClick={() => track("launch_social_share", { platform: "x" })}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Share Vexnova Labs launch on X"
          >
            X
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedShareUrl}`}
            onClick={() =>
              track("launch_social_share", { platform: "facebook" })
            }
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Share Vexnova Labs launch on Facebook"
          >
            Facebook
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedShareUrl}`}
            onClick={() =>
              track("launch_social_share", { platform: "linkedin" })
            }
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Share Vexnova Labs launch on LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href={`https://wa.me/?text=${shareText}%20${encodedShareUrl}`}
            onClick={() =>
              track("launch_social_share", { platform: "whatsapp" })
            }
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Share Vexnova Labs launch on WhatsApp"
          >
            WhatsApp
          </a>
        </nav>

        <a
          className="launch-contact"
          href={`${SITE.whatsappUrl}?text=${encodeURIComponent("Hello Vexnova Labs, I’d like to get in touch.")}`}
          target="_blank"
          rel="noreferrer"
        >
          Have a question? Contact us on WhatsApp{" "}
          <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="launch-footer">
        <span>VEXNOVA LABS</span>
        <span>Practical technology, built with purpose.</span>
      </footer>
    </main>
  );
}
