import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import "./launch-home-preview.css";

const LAUNCH_SERVICES = [
  {
    title: "AI Workflow Audit",
    description:
      "A focused review of repetitive work and practical opportunities for AI-assisted workflows.",
  },
  {
    title: "Computer Setup",
    description:
      "Computer setup support. Confirm the exact setup requirements during enquiry.",
  },
  {
    title: "Network Installation",
    description:
      "Network installation support. Confirm the site and technical scope during enquiry.",
  },
  {
    title: "Computer and Networking Repairs",
    description:
      "Repair enquiries are welcome. The exact repair scope is confirmed before work begins.",
  },
] as const;

const CATEGORIES = [
  {
    id: "a",
    code: "A",
    title: "Computer, Network & IT Support",
    description:
      "Computer setup, network installation, repairs and foundational IT support.",
  },
  {
    id: "b",
    code: "B",
    title: "Business Systems & Software",
    description:
      "Hotel, school and business software enquiries, setup and supported integrations.",
  },
  {
    id: "c",
    code: "C",
    title: "Payments & Financial Systems",
    description:
      "Payment, money-management and financial administration enquiries.",
  },
  {
    id: "d",
    code: "D",
    title: "Websites & Business Automation",
    description:
      "Business websites, booking and enquiry forms, reminders and recurring workflows.",
  },
  {
    id: "e",
    code: "E",
    title: "Training & Education",
    description:
      "Computer and digital-skills training, plus trading education concepts.",
  },
  {
    id: "f",
    code: "F",
    title: "AI, VR/AR",
    description:
      "AI workflow audits, future assistant concepts, and VR/AR training, testing and analytics ideas.",
  },
] as const;

const ENQUIRY_STEPS = [
  {
    number: "01",
    title: "Choose a service",
    description:
      "Select the service or category that best matches what you need.",
  },
  {
    number: "02",
    title: "Explain the need",
    description:
      "Tell us about the task, issue or outcome you are looking for.",
  },
  {
    number: "03",
    title: "Discuss next steps",
    description:
      "Confirm the scope and an appropriate next step before work begins.",
  },
] as const;

export function LaunchHomePreview() {
  const [selectedService, setSelectedService] = useState("General enquiry");

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get(
      "service",
    );
    if (requestedService) {
      setSelectedService(requestedService);
    }
  }, []);

  return (
    <main className="launch-home" id="top">
      <div className="launch-home__preview-bar">
        <span className="launch-home__preview-indicator" />
        INTERNAL LAUNCH PREVIEW
        <span className="launch-home__preview-divider">/</span>
        PUBLIC COUNTDOWN REMAINS UNCHANGED
        <a href="/" className="launch-home__preview-return">
          Return to countdown <ArrowUpRight size={13} />
        </a>
      </div>

      <header className="launch-home__header">
        <a className="launch-home__wordmark" href="#top" aria-label="VEXNOVA LABS home">
          <span className="launch-home__wordmark-mark" aria-hidden="true">
            V
          </span>
          <span className="launch-home__wordmark-text">
            VEXNOVA <b>LABS</b>
            <small>PRACTICAL TECHNOLOGY SERVICES</small>
          </span>
        </a>

        <nav className="launch-home__nav" aria-label="Main navigation">
          <a href="#top">Home</a>
          <a href="#about">About</a>
          <a href="#catalogue">Services</a>
          <a href="#enquiry">Contact</a>
        </nav>

        <a className="launch-home__header-action" href="#enquiry">
          Request a service <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="launch-home__hero" aria-labelledby="launch-home-title">
        <div className="launch-home__hero-copy">
          <p className="launch-home__eyebrow">
            <span />
            TECHNOLOGY SERVICES <i>·</i> CLEAR SERVICE INFORMATION
          </p>

          <h1 id="launch-home-title">
            Practical
            <br />
            technology.
            <br />
            <em>Clear ways</em>
            <br />
            to move forward.
          </h1>

          <p className="launch-home__hero-description">
            Computer and network support, business systems, payments, websites,
            training and emerging technology — organised in one clear service
            catalogue, with honest availability labels.
          </p>

          <div className="launch-home__hero-actions">
            <a className="launch-home__button launch-home__button--primary" href="#catalogue">
              Explore services <ArrowUpRight size={16} />
            </a>
            <a className="launch-home__button launch-home__button--secondary" href="#enquiry">
              Request a service <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="launch-home__hero-note">
            <span className="launch-home__note-marker" />
            <span>
              Four services are confirmed for launch. Other catalogue items are
              clearly marked by readiness.
            </span>
          </div>
        </div>

        <aside className="launch-home__hero-index" aria-label="Six service categories">
          <div className="launch-home__index-top">
            <span>SERVICE DIRECTORY</span>
            <span>01—06</span>
          </div>
          <div className="launch-home__index-number">
            06 <span>categories</span>
          </div>
          <div className="launch-home__index-list">
            {CATEGORIES.map((category) => (
              <a key={category.id} href={"/services-preview#category-" + category.id}>
                <span>{category.code}</span>
                <strong>{category.title}</strong>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
          <p className="launch-home__index-foot">
            ONE CATALOGUE. CLEAR STATUS. DIRECT ENQUIRIES.
          </p>
        </aside>
      </section>

      <div className="launch-home__marquee" aria-hidden="true">
        <div className="launch-home__marquee-track">
          {[...CATEGORIES, ...CATEGORIES].map((category, index) => (
            <span className="launch-home__marquee-item" key={category.id + "-" + index}>
              {category.title}
              <i />
            </span>
          ))}
        </div>
      </div>
      <p className="launch-home__sr-only">
        Service categories: {CATEGORIES.map((category) => category.title).join(", ")}.
      </p>

      <section className="launch-home__available" id="available" aria-labelledby="launch-home-available-title">
        <div className="launch-home__section-heading">
          <div>
            <p className="launch-home__section-label">01 / CONFIRMED FOR LAUNCH</p>
            <h2 id="launch-home-available-title">Services available now.</h2>
          </div>
          <p>
            These are the four services confirmed in the director’s delivery
            plan. Exact requirements and scope are discussed during enquiry.
          </p>
        </div>

        <div className="launch-home__service-grid">
          {LAUNCH_SERVICES.map((service, index) => (
            <article className="launch-home__service-card" key={service.title}>
              <div className="launch-home__service-card-top">
                <span className="launch-home__service-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="launch-home__status launch-home__status--available">
                  Available now
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a
                href="#enquiry"
                onClick={() => setSelectedService(service.title)}
                className="launch-home__service-link"
              >
                Ask about this service <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="launch-home__catalogue" id="catalogue" aria-labelledby="launch-home-catalogue-title">
        <div className="launch-home__section-heading">
          <div>
            <p className="launch-home__section-label">02 / THE COMPLETE CATALOGUE</p>
            <h2 id="launch-home-catalogue-title">Explore the six categories.</h2>
          </div>
          <p>
            Catalogue inclusion does not mean a product is operational or ready
            to buy. Each listing has its own availability status.
          </p>
        </div>

        <div className="launch-home__category-grid">
          {CATEGORIES.map((category) => (
            <article className="launch-home__category-card" key={category.id}>
              <div className="launch-home__category-top">
                <span>{category.code}</span>
                <span>CATEGORY</span>
              </div>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <a href={"/services-preview#category-" + category.id}>
                Explore category <ArrowUpRight size={14} />
              </a>
            </article>
          ))}
        </div>

        <a className="launch-home__directory-link" href="/services-preview">
          Open the complete service directory <ArrowRight size={16} />
        </a>
      </section>

      <section className="launch-home__enquiry-process" aria-labelledby="launch-home-process-title">
        <div className="launch-home__process-heading">
          <p className="launch-home__section-label">03 / HOW AN ENQUIRY WORKS</p>
          <h2 id="launch-home-process-title">A clear route from need to next step.</h2>
          <p>
            The enquiry starts with the service you select. Scope and next
            steps are discussed before any delivery commitment is made.
          </p>
        </div>

        <div className="launch-home__steps">
          {ENQUIRY_STEPS.map((step) => (
            <article className="launch-home__step" key={step.number}>
              <span>{step.number}</span>
              <div className="launch-home__step-rule" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="launch-home__about" id="about" aria-labelledby="launch-home-about-title">
        <div>
          <p className="launch-home__section-label">04 / WHO WE ARE</p>
          <h2 id="launch-home-about-title">About VEXNOVA LABS.</h2>
        </div>
        <div className="launch-home__about-copy">
          <span>DIRECTOR APPROVAL REQUIRED</span>
          <p>
            The approved company description and public location wording will
            appear here after director review. Only verified facts will be
            published.
          </p>
          <small>Internal content placeholder — not final website copy.</small>
        </div>
      </section>

      <section className="launch-home__enquiry" id="enquiry" aria-labelledby="launch-home-enquiry-title">
        <div className="launch-home__enquiry-copy">
          <p className="launch-home__section-label">05 / REQUEST A SERVICE</p>
          <h2 id="launch-home-enquiry-title">Tell us what you need.</h2>
          <p>
            The service-specific enquiry form is shown here for layout review.
            Submission will be enabled after contact channels and the privacy
            notice owner are confirmed.
          </p>
          <div className="launch-home__approval-note">
            <Check size={16} />
            The selected service will be carried into the enquiry form.
          </div>
        </div>

        <form className="launch-home__form" aria-label="Service enquiry form preview">
          <div className="launch-home__form-grid">
            <label>
              Your name
              <input type="text" placeholder="Name" disabled />
            </label>
            <label>
              Selected service
              <input type="text" value={selectedService} readOnly disabled />
            </label>
          </div>
          <label>
            What do you need?
            <textarea rows={4} placeholder="Describe the task, issue or outcome..." disabled />
          </label>
          <label>
            Preferred reply channel
            <select disabled defaultValue="">
              <option value="">Pending contact-channel approval</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="email">Email</option>
            </select>
          </label>
          <button type="button" disabled>
            Enquiry form preview — not connected
          </button>
          <small>
            Preview only. Do not enter personal information here; this form
            does not submit or store enquiries.
          </small>
        </form>
      </section>

      <footer className="launch-home__footer">
        <a className="launch-home__footer-brand" href="#top">
          <span>V</span>
          <b>VEXNOVA LABS</b>
        </a>
        <div className="launch-home__footer-links">
          <a href="#about">About</a>
          <a href="/services-preview">Services</a>
          <a href="#enquiry">Contact</a>
          <span className="launch-home__footer-pending">Privacy notice pending approval</span>
        </div>
        <p>© VEXNOVA LABS</p>
        <a className="launch-home__footer-countdown" href="/">
          Public countdown <ArrowUpRight size={13} />
        </a>
      </footer>
    </main>
  );
}
