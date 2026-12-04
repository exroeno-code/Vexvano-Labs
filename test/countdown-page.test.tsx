import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { joinWaitlist, track } = vi.hoisted(() => ({
  joinWaitlist: vi.fn(),
  track: vi.fn(),
}));

vi.mock("@/lib/waitlist-core", () => ({
  joinWaitlist,
  LAUNCH_NOTIFICATION_TOPIC: "website-launch",
  WaitlistError: class WaitlistError extends Error {},
}));
vi.mock("@vercel/analytics/react", () => ({ track }));

import { CountdownPage } from "@/components/vexon/CountdownPage";

describe("launch countdown page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    joinWaitlist.mockResolvedValue(undefined);
  });

  it("submits an email to the launch-notification waitlist and confirms success", async () => {
    render(<CountdownPage />);
    fireEvent.change(screen.getByRole("textbox", { name: "Email address" }), {
      target: { value: "launch@example.com" },
    });
    fireEvent.submit(
      screen.getByRole("button", { name: "Notify me" }).closest("form")!,
    );

    await waitFor(() =>
      expect(joinWaitlist).toHaveBeenCalledExactlyOnceWith(
        { email: "launch@example.com" },
        "website-launch",
      ),
    );
    expect(await screen.findByRole("status")).toHaveTextContent(
      "You’re on the launch notification list.",
    );
    expect(track).toHaveBeenCalledExactlyOnceWith("launch_notification_signup");
  });

  it("shows a useful error and keeps the form available when signup fails", async () => {
    joinWaitlist.mockRejectedValueOnce(new Error("backend unavailable"));
    render(<CountdownPage />);
    fireEvent.change(screen.getByRole("textbox", { name: "Email address" }), {
      target: { value: "launch@example.com" },
    });
    fireEvent.submit(
      screen.getByRole("button", { name: "Notify me" }).closest("form")!,
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "We could not save your email just now. Please try again.",
    );
    expect(track).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Notify me" })).toBeEnabled();
  });

  it("renders share links and tracks the selected platform", () => {
    render(<CountdownPage />);

    expect(
      screen.getByRole("link", { name: "Share Vexnova Labs launch on X" }),
    ).toHaveAttribute(
      "href",
      expect.stringContaining("twitter.com/intent/tweet"),
    );
    expect(
      screen.getByRole("link", {
        name: "Share Vexnova Labs launch on Facebook",
      }),
    ).toHaveAttribute("href", expect.stringContaining("facebook.com/sharer"));
    expect(
      screen.getByRole("link", {
        name: "Share Vexnova Labs launch on LinkedIn",
      }),
    ).toHaveAttribute("href", expect.stringContaining("linkedin.com/sharing"));
    expect(
      screen.getByRole("link", {
        name: "Share Vexnova Labs launch on WhatsApp",
      }),
    ).toHaveAttribute("href", expect.stringContaining("wa.me/?text="));

    fireEvent.click(
      screen.getByRole("link", { name: "Share Vexnova Labs launch on X" }),
    );
    expect(track).toHaveBeenCalledExactlyOnceWith("launch_social_share", {
      platform: "x",
    });
  });
});
