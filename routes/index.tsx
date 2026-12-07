import { createFileRoute } from "@tanstack/react-router";
import { CountdownPage } from "@/components/vexon/CountdownPage";

const TITLE = "VEXNOVA LABS — Useful ideas. Real-world progress.";
const DESCRIPTION =
  "VEXNOVA LABS develops practical digital solutions and offers a human-led AI Workflow Audit and Sprint. Follow the website launch countdown for 28 December 2026.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CountdownPage,
});
