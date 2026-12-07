import { createFileRoute } from "@tanstack/react-router";
import { LaunchHomePreview } from "@/components/vexon/LaunchHomePreview";

const TITLE = "VEXNOVA LABS — Launch Homepage Preview";
const DESCRIPTION =
  "Preview of the VEXNOVA LABS launch homepage. The public countdown remains active until launch.";

export const Route = createFileRoute("/launch-preview")({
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
  component: LaunchHomePreview,
});
