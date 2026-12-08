import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./services-directory-preview.css";

type ServiceStatus =
  | "Available now"
  | "Available to discuss"
  | "Idea / future concept";

type DirectoryItem = {
  title: string;
  status: ServiceStatus;
  description: string;
};

type DirectoryCategory = {
  id: string;
  code: string;
  title: string;
  summary: string;
  items: DirectoryItem[];
};

const CATEGORIES: DirectoryCategory[] = [
  {
    id: "a",
    code: "A",
    title: "Computer, Network & IT Support",
    summary:
      "Computer and network services, with scope made clear before work begins.",
    items: [
      {
        title: "Computer setup",
        status: "Available now",
        description: "Confirmed launch service.",
      },
      {
        title: "Network installation",
        status: "Available now",
        description: "Confirmed launch service.",
      },
      {
        title: "Computer and networking repairs",
        status: "Available now",
        description:
          "Confirmed launch service. The exact repair scope must be confirmed during enquiry.",
      },
      {
        title: "IT, cloud and basic cybersecurity support",
        status: "Available to discuss",
        description:
          "Enquiries are welcome. Confirm the specific requirements and delivery scope before describing this as an available service.",
      },
    ],
  },
  {
    id: "b",
    code: "B",
    title: "Business Systems & Software",
    summary:
      "Enquiries about business software, management systems and supported integrations.",
    items: [
      {
        title: "Hotel management systems",
        status: "Available to discuss",
        description:
          "An enquiry item only. This does not represent a ready-made product.",
      },
      {
        title: "School management systems",
        status: "Available to discuss",
        description:
          "An enquiry item only. Requirements and any selected software need to be confirmed.",
      },
      {
        title: "Systems for Kenyan loan providers",
        status: "Available to discuss",
        description:
          "An enquiry item only. Mogo, Watu Credit and M-Kopa are examples in the planning notes, not partners or integrations.",
      },
      {
        title: "Business software setup and integration",
        status: "Available to discuss",
        description:
          "Scope depends on the selected products and the integrations those providers support.",
      },
    ],
  },
  {
    id: "c",
    code: "C",
    title: "Payments & Financial Systems",
    summary:
      "Enquiries about payment workflows and financial administration software.",
    items: [
      {
        title: "Payment and money-management systems",
        status: "Available to discuss",
        description:
          "An enquiry item. No custody of customer funds, lending or regulated financial activity is implied.",
      },
      {
        title: "Financial management system",
        status: "Available to discuss",
        description:
          "Retained as a separate enquiry item until its relationship to the payment and money-management offer is clarified.",
      },
    ],
  },
  {
    id: "d",
    code: "D",
    title: "Websites & Business Automation",
    summary:
      "Business websites and online processes that help organise everyday work.",
    items: [
      {
        title: "Business websites and online services",
        status: "Available to discuss",
        description:
          "Possible scope includes booking, admissions, enquiry, appointment and order forms. Hosting and maintenance scope must be confirmed.",
      },
      {
        title: "Business automation",
        status: "Available to discuss",
        description:
          "Possible scope includes reminders, enquiry follow-ups, booking confirmations, fee notifications, task flows and recurring reports.",
      },
    ],
  },
  {
    id: "e",
    code: "E",
    title: "Training & Education",
    summary:
      "Learning concepts and expressions of interest. Programme details are not yet confirmed.",
    items: [
      {
        title: "Online computer classes and digital-skills training",
        status: "Available to discuss",
        description:
          "Expressions of interest only. Course details, fees, accreditation and dates are unconfirmed.",
      },
      {
        title: "Trading education",
        status: "Idea / future concept",
        description:
          "Concept-stage only. This is not a brokerage offer or personalized investment advice.",
      },
    ],
  },
  {
    id: "f",
    code: "F",
    title: "AI, VR/AR",
    summary:
      "One confirmed AI service, with additional assistant, testing and immersive-technology concepts.",
    items: [
      {
        title: "AI Workflow Audit",
        status: "Available now",
        description: "Confirmed launch service.",
      },
      {
        title: "AI assistant",
        status: "Idea / future concept",
        description:
          "An idea-stage waitlist concept. It is not a usable public product.",
      },
      {
        title: "VR/AR training, testing and analytics concepts",
        status: "Idea / future concept",
        description:
          "Exploratory concepts. Related testing ideas are grouped here rather than presented as separate products.",
      },
      {
        title: "AI-powered product and sales testing",
        status: "Idea / future concept",
        description:
          "An exploratory concept; no ready-made system or delivery promise is implied.",
      },
      {
        title: "Future technology concepts",
        status: "Idea / future concept",
        description:
          "Ideas under consideration include a trading platform or broker, AI hotel security-camera systems, AI hospital systems, anti-theft phone tracking, an online shop initially focused on Nairobi and Kakamega, and a simple phone operating system with a possible later laptop version.",
      },
    ],
  },
];

function statusClass(status: ServiceStatus) {
  if (status === "Available now") return "directory-status--available";
  if (status === "Available to discuss") return "directory-status--discuss";
  return "directory-status--idea";
}

function askAbout(title: string) {
  return "/launch-preview?service=" + encodeURIComponent(title) + "#enquiry";
}

export function ServicesDirectoryPreview() {
  return (
    <main className="services-directory-preview">
      <div className="directory-preview-bar">
        <span className="directory-preview-dot" />
        INTERNAL SERVICE DIRECTORY PREVIEW
        <span className="directory-preview-separator">/</span>
        PUBLIC COUNTDOWN REMAINS UNCHANGED
        <a href="/">Return to countdown <ArrowUpRight size={13} /></a>
      </div>

      <header className="directory-header">
        <a href="/launch-preview" className="directory-wordmark">
          <span>V</span>
          <b>VEXNOVA LABS</b>
        </a>
        <nav aria-label="Preview navigation">
          <a href="/launch-preview">Home</a>
          <a href="#directory-list">All services</a>
        </nav>
        <a className="directory-header-action" href="/launch-preview#enquiry">
          Request a service <ArrowUpRight size={14} />
        </a>
      </header>

      <section className="directory-hero">
        <a className="directory-back" href="/launch-preview">
          <ArrowLeft size={14} /> Homepage preview
        </a>
        <p className="directory-eyebrow">VEXNOVA LABS / SERVICE DIRECTORY</p>
        <h1>One catalogue.<br /><em>Clear status.</em></h1>
        <p className="directory-intro">
          Explore the full catalogue across six categories. Each listing shows
          whether it is available now, available to discuss, or an idea for the
          future.
        </p>

        <div className="directory-legend" aria-label="Service status key">
          <span><i className="directory-status-dot directory-status-dot--available" /> Available now</span>
          <span><i className="directory-status-dot directory-status-dot--discuss" /> Available to discuss</span>
          <span><i className="directory-status-dot directory-status-dot--idea" /> Idea / future concept</span>
        </div>
      </section>

      <div className="directory-category-nav" aria-label="Jump to category">
        {CATEGORIES.map((category) => (
          <a key={category.id} href={"#category-" + category.id}>
            <span>{category.code}</span>
            {category.title}
          </a>
        ))}
      </div>

      <div className="directory-list" id="directory-list">
        {CATEGORIES.map((category) => (
          <section
            className="directory-category"
            id={"category-" + category.id}
            key={category.id}
            aria-labelledby={"category-title-" + category.id}
          >
            <div className="directory-category-heading">
              <span className="directory-category-code">{category.code}</span>
              <div>
                <h2 id={"category-title-" + category.id}>{category.title}</h2>
                <p>{category.summary}</p>
              </div>
            </div>

            <div className="directory-items">
              {category.items.map((item) => (
                <article className="directory-item" key={item.title}>
                  <div className="directory-item-main">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="directory-item-action">
                    <span className={"directory-status " + statusClass(item.status)}>
                      {item.status}
                    </span>
                    <a href={askAbout(item.title)}>
                      Ask about this service <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <aside className="directory-guardrail">
        <h2>Clear expectations matter.</h2>
        <p>
          A listing in this directory is not a promise that a product is
          operational, purchasable, licensed or ready for delivery. Scope,
          readiness and any next steps are confirmed during the enquiry.
        </p>
        <p>
          Named loan providers in the planning notes are examples only. They
          are not presented as VEXNOVA LABS partners or integrations.
        </p>
      </aside>

      <footer className="directory-footer">
        <a href="/launch-preview" className="directory-wordmark">
          <span>V</span>
          <b>VEXNOVA LABS</b>
        </a>
        <p>© VEXNOVA LABS</p>
        <a href="/">Public countdown <ArrowUpRight size={13} /></a>
      </footer>
    </main>
  );
}
