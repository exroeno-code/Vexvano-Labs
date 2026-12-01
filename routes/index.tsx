import { createFileRoute } from "@tanstack/react-router";
import { CountdownPage } from "@/components/vexon/CountdownPage";

const TITLE = "Vexnova Labs — Launching 28 December 2026";
const DESCRIPTION =
  "Vexnova Labs is preparing a new chapter. Follow the countdown to our website launch on 28 December 2026 at 9:00 a.m. East Africa Time.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CountdownPage,
});
