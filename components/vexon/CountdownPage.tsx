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

const WORKFLOW_MESSAGE =
  "Hello VEXNOVA LABS, I'd like to discuss an AI Workflow Audit and Sprint.";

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
    "VEXNOVA LABS is preparing its next chapter. Follow the countdown and get launch updates.",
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
    <main className="site-home">
      <div className="site-home__backdrop" aria-hidden="true" />
      <div className="site-home__glow site-home__glow--red" aria-hidden="true" />
      <div className="site-home__glow site-home__glow--warm" aria-hidden="true" />

      <div className="site-container">
        <header className="site-header">
          <a className="site-brand" href="/" aria-label="VEXNOVA LABS home">
            <span className="site-brand__mark" aria-hidden="true">V</span>
            <span className="site-brand__wordmark">
              <strong>VEXNOVA</strong>
              <small>LABS <span> / </span> KENYA</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Main navigation">
            <a href="#approach">Approach</a>
            <a href="#workstreams">What we do</a>
            <a href="#launch">Launch</a>
          </nav>

          <a
            className="site-header__contact"
            href={`${SITE.whatsappUrl}?text=${encodeURIComponent("Hello VEXNOVA LABS, I'd like to get in touch.")}`}
            target="_blank"
            rel="noreferrer noopener"
          >
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
        </header>

        <section className="hero-grid" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              Independent technology venture <span className="eyebrow__slash">/</span> Kenya
            </p>

            <h1 id="hero-title">
              Useful ideas.
              <br />
              <em>Real-world progress.</em>
            </h1>

            <p className="hero-copy__intro">
              We shape practical digital solutions around the work people
              actually need to get done — combining thoughtful software,
              responsible AI, and clear human judgement.
            </p>

            <div className="hero-actions">
              <a className="button button--primary" href="#approach">
                Discover our approach <span aria-hidden="true">↓</span>
              </a>
              <a className="button button--quiet" href="#launch">
                Follow the launch <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="hero-note__index">01 / CURRENT FOCUS</span>
              <span>Human-led AI workflow improvement for everyday business.</span>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="Abstract VEXNOVA systems graphic with orbital lines and a red central signal">
            <div className="hero-art__topline">
              <span>VEXNOVA / SYSTEMS</span>
              <span>FIELD NOTE 001</span>
            </div>
            <div className="hero-art__grid" aria-hidden="true" />
            <div className="hero-art__orbit hero-art__orbit--one" aria-hidden="true" />
            <div className="hero-art__orbit hero-art__orbit--two" aria-hidden="true" />
            <div className="hero-art__orbit hero-art__orbit--three" aria-hidden="true" />
            <div className="hero-art__core" aria-hidden="true">
              <span>V</span>
            </div>
            <span className="hero-art__node hero-art__node--one" aria-hidden="true" />
            <span className="hero-art__node hero-art__node--two" aria-hidden="true" />
            <span className="hero-art__node hero-art__node--three" aria-hidden="true" />
            <div className="hero-art__annotation hero-art__annotation--top">
              <span>01</span> THINK CLEARLY
            </div>
            <div className="hero-art__annotation hero-art__annotation--side">
              HUMAN <span>+</span> SYSTEMS
            </div>
            <div className="hero-art__bottomline">
              <span>IDEA <b>→</b> SYSTEM <b>→</b> IMPACT</span>
              <span className="hero-art__status"><i /> BUILT WITH PURPOSE</span>
            </div>
          </div>
        </section>

        <div className="signal-strip" aria-label="VEXNOVA LABS focus areas">
          <span>Practical software</span>
          <i />
          <span>Human-led workflows</span>
          <i />
          <span>Responsible AI</span>
          <i />
          <span>Real-world outcomes</span>
        </div>

        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="approach-section__intro">
            <p className="section-index">01 <span>/</span> OUR APPROACH</p>
            <h2 id="approach-title">
              Better technology begins with <em>better questions.</em>
            </h2>
            <p>
              We start with the problem, understand the people doing the work,
              and only then decide which tools or systems belong in the answer.
            </p>
          </div>

          <div className="approach-steps">
            <article className="approach-step">
              <span>01</span>
              <div>
                <h3>Understand the work</h3>
                <p>Find the repetitive tasks, friction points, and real needs behind the brief.</p>
              </div>
              <b aria-hidden="true">↗</b>
            </article>
            <article className="approach-step">
              <span>02</span>
              <div>
                <h3>Design the system</h3>
                <p>Choose a clear, proportionate solution instead of adding technology for its own sake.</p>
              </div>
              <b aria-hidden="true">↗</b>
            </article>
            <article className="approach-step">
              <span>03</span>
              <div>
                <h3>Make progress visible</h3>
                <p>Agree on the next steps, keep people in control, and improve from evidence.</p>
              </div>
              <b aria-hidden="true">↗</b>
            </article>
          </div>
        </section>

        <section className="work-section" id="workstreams" aria-labelledby="work-title">
          <div className="section-heading">
            <div>
              <p className="section-index">02 <span>/</span> WHERE WE ARE FOCUSED</p>
              <h2 id="work-title">Ideas with a <em>clear status.</em></h2>
            </div>
            <p>
              We separate current work from concepts and proposed services.
              No inflated promises — just honest progress.
            </p>
          </div>

          <div className="work-grid">
            <article className="work-card work-card--featured">
              <div className="work-card__meta">
                <span>01 / CURRENT COMMERCIAL OFFER</span>
                <span className="status status--current">CURRENT OFFER</span>
              </div>
              <div className="work-card__content">
                <p className="work-card__eyebrow">Human-led · Business workflows</p>
                <h3>AI Workflow<br /><em>Audit &amp; Sprint.</em></h3>
                <p>
                  A practical review of repetitive business work, followed by
                  a focused sprint to identify and shape useful improvements.
                  Scope and delivery are confirmed with each business.
                </p>
                <a
                  className="text-link"
                  href={`${SITE.whatsappUrl}?text=${encodeURIComponent(WORKFLOW_MESSAGE)}`}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Discuss a workflow <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="work-card__index" aria-hidden="true">V / 01</div>
            </article>

            <article className="work-card">
              <div className="work-card__meta">
                <span>02 / DIGITAL SERVICES</span>
                <span className="status">PROPOSED</span>
              </div>
              <h3>Useful digital<br />foundations.</h3>
              <p>
                Website, automation, integration, and practical IT service
                ideas are being shaped. Availability is confirmed before any
                work is presented as a live service.
              </p>
              <span className="work-card__foot">SCOPE BEFORE PROMISES</span>
            </article>

            <article className="work-card">
              <div className="work-card__meta">
                <span>03 / TECHNOLOGY LEARNING</span>
                <span className="status">EXPRESSIONS OF INTEREST</span>
              </div>
              <h3>Learn by<br />building.</h3>
              <p>
                Online computing classes are being explored. Programme
                details, fees, accreditation, and dates are not yet confirmed.
              </p>
              <span className="work-card__foot">PRACTICAL KNOWLEDGE</span>
            </article>
          </div>
        </section>

        <section className="launch-panel" id="launch" aria-labelledby="launch-title">
          <div className="launch-panel__texture" aria-hidden="true" />
          <div className="launch-panel__header">
            <p className="section-index">03 <span>/</span> NEXT MILESTONE</p>
            <span className="launch-panel__date">28 DECEMBER 2026 <i /> 09:00 EAT</span>
          </div>

          <div className="launch-panel__main">
            <div className="launch-panel__copy">
              <p className="eyebrow">The next chapter is taking shape</p>
              <h2>{isLaunchDay ? "The launch is here." : "Stay close to the launch."}</h2>
              <p>
                The VEXNOVA LABS website launches soon. Follow the countdown
                and leave your email for a launch notification.
              </p>
            </div>

            <div className="launch-countdown-wrap">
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
              <p className="launch-countdown__date">{LAUNCH_LABEL} EAT</p>
            </div>
          </div>

          <div className="launch-panel__bottom">
            <section className="launch-subscribe" aria-labelledby="subscribe-title">
              {subscribed ? (
                <div className="launch-subscribe__success" role="status">
                  You’re on the launch notification list. Thanks for signing up.
                </div>
              ) : (
                <>
                  <div className="launch-subscribe__label">
                    <h3 id="subscribe-title">Get the launch note</h3>
                    <p>No noise. Just one update when we go live.</p>
                  </div>
                  <form className="launch-subscribe__form" onSubmit={handleSubscribe}>
                    <label className="sr-only" htmlFor="launch-email">Email address</label>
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
                      aria-describedby={subscriptionError ? "launch-subscribe-error" : undefined}
                      disabled={submitting}
                    />
                    <button type="submit" disabled={submitting}>
                      {submitting ? "Joining…" : "Notify me"} <span aria-hidden="true">↗</span>
                    </button>
                  </form>
                  {subscriptionError && (
                    <p className="launch-subscribe__error" id="launch-subscribe-error" role="alert">
                      {subscriptionError}
                    </p>
                  )}
                </>
              )}
            </section>

            <nav className="launch-share" aria-label="Share the VEXNOVA LABS launch">
              <span>SHARE</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodedShareUrl}`}
                onClick={() => track("launch_social_share", { platform: "x" })}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Share VEXNOVA LABS launch on X"
              >X</a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedShareUrl}`}
                onClick={() => track("launch_social_share", { platform: "facebook" })}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Share VEXNOVA LABS launch on Facebook"
              >Facebook</a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedShareUrl}`}
                onClick={() => track("launch_social_share", { platform: "linkedin" })}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Share VEXNOVA LABS launch on LinkedIn"
              >LinkedIn</a>
              <a
                href={`https://wa.me/?text=${shareText}%20${encodedShareUrl}`}
                onClick={() => track("launch_social_share", { platform: "whatsapp" })}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Share VEXNOVA LABS launch on WhatsApp"
              >WhatsApp</a>
            </nav>
          </div>
        </section>

        <footer className="site-footer">
          <a className="site-brand site-brand--footer" href="/" aria-label="VEXNOVA LABS home">
            <span className="site-brand__mark" aria-hidden="true">V</span>
            <span className="site-brand__wordmark">
              <strong>VEXNOVA</strong>
              <small>LABS <span> / </span> KENYA</small>
            </span>
          </a>
          <p>Useful ideas. Real-world progress.</p>
          <div className="site-footer__links">
            <a href={SITE.instagram.url} target="_blank" rel="noreferrer noopener">Instagram ↗</a>
            <a
              href={`${SITE.whatsappUrl}?text=${encodeURIComponent("Hello VEXNOVA LABS, I'd like to get in touch.")}`}
              target="_blank"
              rel="noreferrer noopener"
            >WhatsApp ↗</a>
          </div>
          <span className="site-footer__copyright">© {new Date().getFullYear()} VEXNOVA LABS</span>
        </footer>
      </div>
    </main>
  );
}
