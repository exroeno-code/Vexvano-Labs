import {
  ArrowDown,
  ArrowUpRight,
  Check,
  MoveRight,
  Workflow,
} from "lucide-react";
import { ParticleField } from "@/components/vexon/ParticleField";
import { SITE } from "@/lib/site-config";
import "./launch-home-preview.css";

const WHATSAPP_HREF =
  SITE.whatsappUrl +
  "?text=" +
  encodeURIComponent(
    "Hello VEXNOVA LABS, I’d like to discuss a practical workflow for my business.",
  );

const EXPLORATIONS = [
  {
    number: "02",
    status: "Expression of interest",
    title: "Practical computing education",
    description:
      "Online classes and digital-skills training are being explored. Programme details, fees, accreditation, and dates are not confirmed.",
  },
  {
    number: "03",
    status: "Proposed",
    title: "Business websites and systems",
    description:
      "Potential work includes business websites, enquiry and booking flows, school and hotel systems, and software integration.",
  },
  {
    number: "04",
    status: "Proposed",
    title: "IT, cloud and security foundations",
    description:
      "Practical support being considered around work email, cloud files, access controls, backups, updates, and staff guidance.",
  },
  {
    number: "05",
    status: "Idea stage",
    title: "VEXNOVA AI assistant",
    description:
      "An early concept for an assistant that could turn questions and tasks into useful next steps. It is not a live product yet.",
  },
] as const;

const STEPS = [
  {
    number: "01",
    title: "Understand the work",
    description:
      "Find the task people repeat, the tools they already use, and where time or information gets lost.",
  },
  {
    number: "02",
    title: "Shape a useful system",
    description:
      "Keep the scope narrow. Choose a workflow that solves a real problem without adding unnecessary complexity.",
  },
  {
    number: "03",
    title: "Test it with people",
    description:
      "Review the result with the people who use it. Important decisions stay with people, not software.",
  },
] as const;

export function LaunchHomePreview() {
  return (
    <main className="launch-home" id="top">
      <div className="launch-home__background" aria-hidden="true">
        <div className="launch-home__background-grid" />
        <div className="launch-home__background-glow launch-home__background-glow--one" />
        <div className="launch-home__background-glow launch-home__background-glow--two" />
      </div>

      <div className="launch-home__preview-note">
        <span className="launch-home__preview-dot" />
        LAUNCH HOMEPAGE PREVIEW
        <span className="launch-home__preview-separator">/</span>
        PUBLIC COUNTDOWN IS UNCHANGED
        <a href="/" aria-label="Return to the public countdown">
          Return to countdown <ArrowUpRight size={13} />
        </a>
      </div>

      <header className="launch-home__header">
        <a className="launch-home__brand" href="#top" aria-label="VEXNOVA LABS home">
          <span className="launch-home__brand-symbol" aria-hidden="true">
            <img src="/brand/vexvano-labs-v.png" alt="" />
          </span>
          <span className="launch-home__brand-name">
            VEXNOVA <b>LABS</b>
            <small>INDEPENDENT TECHNOLOGY VENTURE</small>
          </span>
        </a>

        <nav className="launch-home__nav" aria-label="Main navigation">
          <a href="#work">The work</a>
          <a href="#approach">Approach</a>
          <a href="#studio">The studio</a>
        </nav>

        <a className="launch-home__header-cta" href={WHATSAPP_HREF} target="_blank" rel="noreferrer noopener">
          Start a conversation <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="launch-home__hero" aria-labelledby="launch-home-title">
        <div className="launch-home__hero-copy">
          <p className="launch-home__eyebrow">
            <span />
            USEFUL IDEAS. REAL-WORLD PROGRESS.
            <i>KENYA</i>
          </p>

          <h1 id="launch-home-title">
            Useful
            <br />
            technology.
            <br />
            <em>Real work,</em>
            <br />
            <em>moving forward.</em>
          </h1>

          <p className="launch-home__hero-description">
            VEXNOVA LABS is a builder-led technology venture focused on
            practical AI workflows and digital systems. We start with real
            problems, keep the scope clear, and make technology earn its place.
          </p>

          <div className="launch-home__hero-actions">
            <a className="launch-home__button launch-home__button--gold" href={WHATSAPP_HREF} target="_blank" rel="noreferrer noopener">
              Discuss a project <ArrowUpRight size={16} />
            </a>
            <a className="launch-home__text-link" href="#work">
              Explore our focus <ArrowDown size={15} />
            </a>
          </div>

          <div className="launch-home__hero-facts">
            <div>
              <span>BASED IN</span>
              <strong>Kenya</strong>
            </div>
            <div>
              <span>BUILT AROUND</span>
              <strong>Useful work · Clear scope · Human review</strong>
            </div>
          </div>
        </div>

        <div className="launch-home__hero-art" aria-label="Abstract VEXNOVA systems graphic">
          <ParticleField className="launch-home__particles" density={0.12} variant="halo" />
          <div className="launch-home__art-index">V / 001</div>
          <div className="launch-home__orbit launch-home__orbit--outer" />
          <div className="launch-home__orbit launch-home__orbit--middle" />
          <div className="launch-home__orbit launch-home__orbit--inner" />
          <div className="launch-home__art-cross launch-home__art-cross--horizontal" />
          <div className="launch-home__art-cross launch-home__art-cross--vertical" />

          <div className="launch-home__core">
            <div className="launch-home__core-shadow" />
            <div className="launch-home__core-face launch-home__core-face--left" />
            <div className="launch-home__core-face launch-home__core-face--right" />
            <div className="launch-home__core-face launch-home__core-face--top" />
            <span className="launch-home__core-mark">V</span>
          </div>

          <span className="launch-home__orbit-label launch-home__orbit-label--top">
            SYSTEMS / 01
          </span>
          <span className="launch-home__orbit-label launch-home__orbit-label--right">
            AUTOMATION / 02
          </span>
          <span className="launch-home__orbit-label launch-home__orbit-label--bottom">
            PEOPLE / 03
          </span>

          <div className="launch-home__art-caption">
            <span>01 — CURRENT COMMERCIAL FOCUS</span>
            <strong>AI WORKFLOW AUDIT &amp; SPRINT</strong>
            <p>Human-led. Practical. Built around your process.</p>
            <a href="#offer">Explore the offer <MoveRight size={14} /></a>
          </div>
          <span className="launch-home__art-coordinate">00° 10' S / 34° 45' E</span>
        </div>

        <div className="launch-home__scroll-cue">
          <span>SCROLL TO EXPLORE</span>
          <span className="launch-home__scroll-line" />
          <span>01 — 05</span>
        </div>
      </section>

      <section className="launch-home__work" id="work" aria-labelledby="launch-home-work-title">
        <div className="launch-home__section-heading">
          <p className="launch-home__section-label">02 / THE WORK</p>
          <h2 id="launch-home-work-title">
            Start with a
            <br />
            <em>real problem.</em>
          </h2>
          <p>
            Technology is useful when it makes a real task clearer, faster, or
            easier to manage. That is where we begin.
          </p>
        </div>

        <article className="launch-home__offer" id="offer">
          <div className="launch-home__offer-number">01</div>
          <div className="launch-home__offer-main">
            <div className="launch-home__offer-meta">
              <span className="launch-home__status launch-home__status--available">AVAILABLE NOW</span>
              <span className="launch-home__mono">AI WORKFLOWS</span>
            </div>
            <h3>Make repetitive work easier.</h3>
            <p>
              We help businesses identify one recurring task, set up a
              practical AI-assisted workflow around the tools they already
              use, and test it with the people responsible for the work.
            </p>
            <div className="launch-home__offer-examples">
              <span><Check size={13} /> Enquiry replies &amp; follow-ups</span>
              <span><Check size={13} /> Quotes, proposals &amp; documents</span>
              <span><Check size={13} /> Content &amp; weekly reports</span>
            </div>
            <a className="launch-home__inline-link" href={SITE.whatsappUrl + "?text=" + encodeURIComponent("Hello VEXNOVA LABS, I’d like to learn about the AI Workflow Audit and Sprint.")} target="_blank" rel="noreferrer noopener">
              Talk through a workflow <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="launch-home__offer-side">
            <span>SPRINT STARTING POINT</span>
            <strong>KES 20,000</strong>
            <small>Scope and delivery are agreed before work begins.</small>
          </div>
        </article>

        <div className="launch-home__explorations-heading">
          <div>
            <p className="launch-home__section-label">BEYOND THE FIRST OFFER</p>
            <h3>Other areas we’re exploring.</h3>
          </div>
          <p>
            Different stages. Clear labels. No unfinished idea presented as a
            finished product.
          </p>
        </div>

        <div className="launch-home__explorations">
          {EXPLORATIONS.map((item) => (
            <article className="launch-home__exploration" key={item.number}>
              <div className="launch-home__exploration-top">
                <span>{item.number}</span>
                <span className="launch-home__exploration-line" />
                <span className="launch-home__status">{item.status}</span>
              </div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="launch-home__approach" id="approach" aria-labelledby="launch-home-approach-title">
        <div className="launch-home__approach-top">
          <div>
            <p className="launch-home__section-label">03 / THE APPROACH</p>
            <h2 id="launch-home-approach-title">
              Clear thinking.
              <br />
              <em>Useful execution.</em>
            </h2>
          </div>
          <p>
            Good technology starts with understanding the work—not with adding
            another tool for its own sake.
          </p>
        </div>

        <div className="launch-home__steps">
          {STEPS.map((step) => (
            <article className="launch-home__step" key={step.number}>
              <span className="launch-home__step-number">{step.number}</span>
              <div className="launch-home__step-rule" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="launch-home__principle">
          <span className="launch-home__principle-icon"><Workflow size={19} /></span>
          <p>
            <b>People stay in control.</b> We prioritise understandable
            systems, careful handling of information, and human review where
            decisions matter.
          </p>
          <span className="launch-home__principle-number">V / 03</span>
        </div>
      </section>

      <section className="launch-home__studio" id="studio" aria-labelledby="launch-home-studio-title">
        <div className="launch-home__studio-mark" aria-hidden="true">
          <div className="launch-home__studio-mark-ring" />
          <span>V</span>
          <small>VERITAS / VEXNOVA</small>
        </div>
        <div className="launch-home__studio-copy">
          <p className="launch-home__section-label">04 / THE STUDIO</p>
          <h2 id="launch-home-studio-title">
            Built from Kenya.
            <br />
            <em>Made for practical progress.</em>
          </h2>
          <p>
            We are interested in the everyday details: a customer waiting for
            a reply, a team repeating the same admin, or a business trying to
            bring its tools into one clear process.
          </p>
          <p>
            We favour useful systems over noise, honest project scopes over
            grand promises, and steady progress over technology for its own
            sake.
          </p>
          <div className="launch-home__studio-places">
            <span>NAIROBI</span>
            <span>KAKAMEGA</span>
            <span>KENYA</span>
          </div>
        </div>
      </section>

      <section className="launch-home__contact" id="contact" aria-labelledby="launch-home-contact-title">
        <div className="launch-home__contact-copy">
          <p className="launch-home__section-label">05 / START A CONVERSATION</p>
          <h2 id="launch-home-contact-title">
            What is slowing
            <br />
            <em>your work down?</em>
          </h2>
          <p>
            Tell us about the task your team repeats or the system you wish
            worked better. We’ll discuss whether it is something we can help
            with today.
          </p>
          <div className="launch-home__contact-actions">
            <a className="launch-home__button launch-home__button--gold" href={WHATSAPP_HREF} target="_blank" rel="noreferrer noopener">
              WhatsApp VEXNOVA LABS <ArrowUpRight size={16} />
            </a>
            <a className="launch-home__button launch-home__button--outline" href={"mailto:" + SITE.emails[0]}>
              Send an email <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <aside className="launch-home__contact-aside">
          <span>VEXNOVA LABS / KENYA</span>
          <div className="launch-home__contact-aside-rule" />
          <p>Useful ideas.<br />Real-world progress.</p>
          <a href="#top">Back to top <ArrowUpRight size={14} /></a>
        </aside>
      </section>

      <footer className="launch-home__footer">
        <a className="launch-home__brand" href="#top">
          <span className="launch-home__brand-symbol"><img src="/brand/vexvano-labs-v.png" alt="" /></span>
          <span className="launch-home__brand-name">
            VEXNOVA <b>LABS</b>
            <small>USEFUL IDEAS. REAL-WORLD PROGRESS.</small>
          </span>
        </a>
        <div className="launch-home__footer-links">
          <a href={"mailto:" + SITE.emails[0]}>{SITE.emails[0]}</a>
          <a href={SITE.instagram.url} target="_blank" rel="noreferrer noopener">@{SITE.instagram.handle}</a>
          <a href={SITE.whatsappUrl} target="_blank" rel="noreferrer noopener">WhatsApp <ArrowUpRight size={12} /></a>
        </div>
        <p>© 2026 VEXNOVA LABS</p>
      </footer>
    </main>
  );
}
