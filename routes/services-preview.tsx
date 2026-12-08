import { createFileRoute } from "@tanstack/react-router";
import { ServicesDirectoryPreview } from "@/components/vexon/ServicesDirectoryPreview";

const TITLE = "Service Directory Preview — VEXNOVA LABS";
const DESCRIPTION =
  "Internal preview of the VEXNOVA LABS service catalogue, with accurate availability labels across six categories.";

export const Route = createFileRoute("/services-preview")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ServicesDirectoryPreview,
});
