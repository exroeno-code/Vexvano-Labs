import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  Check,
  Cpu,
  GraduationCap,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { track } from "@vercel/analytics/react";

import { ParticleField } from "@/components/vexon/ParticleField";
import { SITE } from "@/lib/site-config";
import { ogImageMeta } from "@/lib/seo";
import { getCountdownParts, LAUNCH_TIME, type CountdownParts } from "@/lib/countdown";
import {
  joinWaitlist,
  LAUNCH_NOTIFICATION_TOPIC,
  WaitlistError,
} from "@/lib/waitlist-core";

const TITLE = "VEXNOVA LABS — Useful technology, built to move work forward";
const DESCRIPTION =
  "A Kenya-based, builder-led technology venture exploring practical AI workflows and digital systems. Start with the task that slows your work down.";
const WHATSAPP_HREF =
  SITE.whatsappUrl + "?text=" + encodeURIComponent("Hello VEXNOVA LABS, I’d like to discuss a practical workflow for my business.");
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

const WORKSTREAMS = [
  {
    number: "02",
    title: "Practical computing education",
    status: "Expression of interest",
    description:
      "We are exploring online classes that build useful digital and computing skills. Programme details, fees, accreditation, and start dates are not confirmed.",
    Icon: GraduationCap,
  },
  {
    number: "03",
    title: "Business websites and systems",
    status: "Proposed",
    description:
      "Potential work includes business websites, enquiry and booking flows, school and hotel systems, and software setup. These are not yet packaged as live services.",
    Icon: Building2,
  },
  {
    number: "04",
    title: "IT, cloud and security foundations",
    status: "Proposed",
    description:
      "We are considering practical help with work email, cloud files, access controls, backups, updates, and staff security guidance.",
    Icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Vexnova AI assistant",
    status: "Idea stage",
    description:
      "An early concept for an assistant that could turn questions and tasks into useful next steps. It is not a live product yet.",
    Icon: Bot,
  },
] as const;

const STEPS = [
  {
    number: "01",
    title: "Understand the work",
    description:
      "Start with the task people repeat, the tools they already use, and where time or information gets lost.",
  },
  {
    number: "02",
    title: "Shape a practical solution",
    description:
      "Keep the scope narrow. Choose a workflow or system that solves a real problem without adding unnecessary complexity.",
  },
  {
    number: "03",
    title: "Test it with people",
    description:
      "Review the result with the people who use it. Important decisions stay with people, not software.",
  },
] as const;

function HomePage() {
  const [remaining, setRemaining] = useState<CountdownParts | null>(null);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscriptionError, setSubscriptionError] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setRemaining(getCountdownParts(LAUNCH_TIME));
    update();
    const timer = window.setInterval(update, 1_000);
    return () => window.clearInterval(timer);
  }, []);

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

  const isLaunchDay =
    remaining !== null &&
    remaining.days === 0 &&
    remaining.hours === 0 &&
    remaining.minutes === 0 &&
    remaining.seconds === 0;

  return (
    <main className="vexnova-site">
      <div className="vexnova-site__ambient" aria-hidden="true">
        <ParticleField className="vexnova-site__particles" density={0.16} />
        <div className="vexnova-site__ambient-wash" />
      </div>

      <header className="vexnova-nav">
        <a className="vexnova-brand" href="/" aria-label="VEXNOVA LABS home">
          <img src="/brand/vexvano-labs-v.png" alt="" width="48" height="48" />
          <span>VEXNOVA <b>LABS</b></span>
        </a>
        <nav className="vexnova-nav__links" aria-label="Main navigation">
          <a href="#work">The work</a>
          <a href="#approach">Approach</a>
          <a href="#studio">The studio</a>
        </nav>
        <a className="vexnova-nav__contact" href="#contact">
          Start a conversation <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="vexnova-hero" aria-labelledby="hero-title">
        <div className="vexnova-hero__copy">
          <div className="vexnova-kicker">
            <span className="vexnova-kicker__dot" />
            INDEPENDENT TECHNOLOGY VENTURE <span>/</span> KENYA
          </div>
          <h1 id="hero-title">
            Useful technology.
            <br />
            <em>Real work, moving forward.</em>
          </h1>
          <p className="vexnova-hero__intro">
            VEXNOVA LABS is a builder-led venture focused on practical AI
            workflows and digital systems. We start with real problems, keep
            the scope clear, and make technology earn its place.
          </p>
          <div className="vexnova-hero__actions">
            <a className="vexnova-button vexnova-button--gold" href={WHATSAPP_HREF} target="_blank" rel="noreferrer noopener">
              Discuss a project <ArrowUpRight size={16} />
            </a>
            <a className="vexnova-text-link" href="#work">
              Explore our focus <ArrowDown size={15} />
            </a>
          </div>
        </div>

        <aside className="vexnova-focus-card" aria-label="Current commercial focus">
          <div className="vexnova-focus-card__top">
            <span>01 / CURRENT COMMERCIAL FOCUS</span>
            <span className="vexnova-status vexnova-status--pilot">PILOT</span>
          </div>
          <div className="vexnova-focus-card__symbol"><Workflow size={25} strokeWidth={1.4} /></div>
          <p className="vexnova-overline">AI WORKFLOW AUDIT & SPRINT</p>
          <h2>Make repetitive work easier.</h2>
          <p className="vexnova-focus-card__body">
            Human-led setup of a practical AI-assisted workflow for customer
            replies, documents, content, and everyday business operations.
          </p>
          <div className="vexnova-focus-card__price">
            <span>SPRINT STARTING POINT</span>
            <strong>KES 20,000</strong>
          </div>
          <a className="vexnova-focus-card__link" href={WHATSAPP_HREF} target="_blank" rel="noreferrer noopener">
            Talk through a workflow <ArrowUpRight size={15} />
          </a>
          <p className="vexnova-focus-card__note">
            Scope and delivery are agreed with each business before work begins.
          </p>
        </aside>

        <div className="vexnova-hero__foot">
          <span><b>BASED IN</b> Nairobi & Kakamega, Kenya</span>
          <span><b>BUILT AROUND</b> useful work, clear scope, human review</span>
          <a href="#approach">How we work <ArrowDown size={13} /></a>
        </div>
      </section>

      <section className="vexnova-section vexnova-section--work" id="work" aria-labelledby="work-title">
        <div className="vexnova-section__heading">
          <p className="vexnova-overline">02 / THE WORK</p>
          <h2 id="work-title">Start with a real problem.</h2>
          <p>
            Our current focus is practical AI workflow work. Other areas are
            being explored at different stages; we will say plainly what is
            ready and what is not.
          </p>
        </div>

        <article className="vexnova-primary-offer">
          <div className="vexnova-primary-offer__index">01</div>
          <div className="vexnova-primary-offer__main">
            <div className="vexnova-primary-offer__meta">
              <span className="vexnova-status vexnova-status--pilot">PILOT / FIRST COMMERCIAL OFFER</span>
              <span className="vexnova-overline">AI WORKFLOWS</span>
            </div>
            <h3>Less repetition. More room for the work that matters.</h3>
            <p>
              We help a business identify one recurring task, configure a
              practical AI-assisted workflow around its existing tools, and
              test it with the people who will use it. People remain responsible
              for reviewing important output and making final decisions.
            </p>
            <div className="vexnova-primary-offer__examples">
              <span><Check size={13} /> Enquiry replies & follow-ups</span>
              <span><Check size={13} /> Quotes, proposals & documents</span>
              <span><Check size={13} /> Content & weekly reports</span>
            </div>
          </div>
          <div className="vexnova-primary-offer__side">
            <span>SPRINT FROM</span>
            <strong>KES 20,000</strong>
            <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer noopener">Discuss scope <ArrowUpRight size={14} /></a>
          </div>
        </article>

        <div className="vexnova-workstreams">
          {WORKSTREAMS.map(({ number, title, status, description, Icon }) => (
            <article className="vexnova-workstream" key={number}>
              <div className="vexnova-workstream__top">
                <span>{number}</span>
                <Icon size={18} strokeWidth={1.5} />
              </div>
              <div className="vexnova-workstream__body">
                <span className={"vexnova-status " + (status === "Expression of interest" ? "vexnova-status--interest" : status === "Proposed" ? "vexnova-status--proposed" : "vexnova-status--idea")}>
                  {status.toUpperCase()}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="vexnova-work-note">
          Status matters. Proposed services are not presented as delivered
          products; ideas are not available for purchase or use.
        </p>
      </section>

      <section className="vexnova-section vexnova-section--approach" id="approach" aria-labelledby="approach-title">
        <div className="vexnova-section__heading">
          <p className="vexnova-overline">03 / THE APPROACH</p>
          <h2 id="approach-title">Clear thinking. Useful execution.</h2>
          <p>
            Good technology starts with understanding the work—not with
            installing another tool for its own sake.
          </p>
        </div>
        <div className="vexnova-steps">
          {STEPS.map((step) => (
            <article className="vexnova-step" key={step.number}>
              <span className="vexnova-step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <div className="vexnova-principle">
          <ShieldCheck size={20} strokeWidth={1.5} />
          <p>
            <b>People stay in control.</b> We prioritise understandable
            systems, careful handling of information, and human review where
            decisions matter.
          </p>
        </div>
      </section>

      <section className="vexnova-studio" id="studio" aria-labelledby="studio-title">
        <div className="vexnova-studio__grid">
          <div>
            <p className="vexnova-overline">04 / THE STUDIO</p>
            <h2 id="studio-title">Built from Kenya.<br /><em>Made for practical progress.</em></h2>
          </div>
          <div className="vexnova-studio__copy">
            <p>
              VEXNOVA LABS is a builder-led venture based in Kenya. We are
              interested in the everyday details: a customer waiting for a
              reply, a team repeating the same admin, or a business trying to
              bring its tools into one clear process.
            </p>
            <p>
              We favour useful systems over noise, honest project scopes over
              grand promises, and steady progress over technology for its own sake.
            </p>
            <div className="vexnova-studio__places">
              <span><i /> NAIROBI</span>
              <span><i /> KAKAMEGA</span>
              <span><i /> KENYA</span>
            </div>
          </div>
        </div>
      </section>

      <section className="vexnova-contact" id="contact" aria-labelledby="contact-title">
        <div className="vexnova-contact__main">
          <p className="vexnova-overline">05 / START A CONVERSATION</p>
          <h2 id="contact-title">What is slowing<br /><em>your work down?</em></h2>
          <p>
            Tell us about the task your team repeats or the system you wish
            worked better. We’ll discuss whether it is something we can help
            with today.
          </p>
          <div className="vexnova-contact__actions">
            <a className="vexnova-button vexnova-button--gold" href={WHATSAPP_HREF} target="_blank" rel="noreferrer noopener">
              WhatsApp VEXNOVA LABS <ArrowUpRight size={16} />
            </a>
            <a className="vexnova-button vexnova-button--outline" href={"mailto:" + SITE.emails[0]}>
              Send an email <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <aside className="vexnova-launch-panel">
          <p className="vexnova-overline">THE FULL WEBSITE OPENS</p>
          <h3>{LAUNCH_LABEL} EAT</h3>
          <div className="vexnova-launch-countdown" role="timer" aria-label={"Time until launch: " + (remaining?.days ?? "--") + " days, " + (remaining?.hours ?? "--") + " hours, " + (remaining?.minutes ?? "--") + " minutes, " + (remaining?.seconds ?? "--") + " seconds"}>
            {UNITS.map(([key, label]) => (
              <div key={key}>
                <strong>{remaining ? String(remaining[key]).padStart(2, "0") : "--"}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <p className="vexnova-launch-panel__note">
            {isLaunchDay ? "The launch date has arrived." : "Get a note when the full website opens."}
          </p>
          {subscribed ? (
            <p className="vexnova-subscribe-success" role="status">
              <Check size={15} /> You’re on the launch update list. Thank you.
            </p>
          ) : (
            <form className="vexnova-subscribe" onSubmit={handleSubscribe}>
              <label className="sr-only" htmlFor="vexnova-launch-email">Email address</label>
              <input
                id="vexnova-launch-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                maxLength={254}
                disabled={submitting}
                aria-invalid={subscriptionError ? true : undefined}
                aria-describedby={subscriptionError ? "vexnova-subscribe-error" : undefined}
              />
              <button type="submit" disabled={submitting}>{submitting ? "Joining…" : "Keep me posted"} <ArrowRight size={14} /></button>
            </form>
          )}
          {subscriptionError && <p className="vexnova-subscribe-error" id="vexnova-subscribe-error" role="alert">{subscriptionError}</p>}
        </aside>
      </section>

      <footer className="vexnova-footer">
        <a className="vexnova-brand" href="/" aria-label="VEXNOVA LABS home">
          <img src="/brand/vexvano-labs-v.png" alt="" width="38" height="38" />
          <span>VEXNOVA <b>LABS</b></span>
        </a>
        <div className="vexnova-footer__links">
          <a href={"mailto:" + SITE.emails[0]}>{SITE.emails[0]}</a>
          <a href={SITE.instagram.url} target="_blank" rel="noreferrer noopener">@{SITE.instagram.handle}</a>
          <a href={SITE.whatsappUrl} target="_blank" rel="noreferrer noopener">WhatsApp <ArrowUpRight size={12} /></a>
        </div>
        <p>© 2026 VEXNOVA LABS · USEFUL IDEAS. REAL-WORLD PROGRESS.</p>
      </footer>
    </main>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...ogImageMeta("default"),
    ],
  }),
  component: HomePage,
});
