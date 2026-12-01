import { useEffect, useState } from "react";
import {
  getCountdownParts,
  LAUNCH_TIME,
  type CountdownParts,
} from "@/lib/countdown";
import { SITE } from "@/lib/site-config";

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

  useEffect(() => {
    const update = () => setRemaining(getCountdownParts(LAUNCH_TIME));
    update();
    const interval = window.setInterval(update, 1_000);
    return () => window.clearInterval(interval);
  }, []);

  const isLaunchDay =
    remaining !== null &&
    remaining.days === 0 &&
    remaining.hours === 0 &&
    remaining.minutes === 0 &&
    remaining.seconds === 0;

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
