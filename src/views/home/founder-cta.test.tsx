import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import FounderCta from "./founder-cta";

describe("FounderCta", () => {
  it("is a named region at the #apply target the header link points at", () => {
    render(<FounderCta />);

    const region = screen.getByRole("region", { name: "Be the first to test" });

    expect(region).toHaveAttribute("id", "apply");
    expect(
      within(region).getByRole("heading", { level: 2 }),
    ).toHaveAccessibleName("Be the first to test");
  });

  it("starts an email to the founder, the one way to apply", () => {
    render(<FounderCta />);

    expect(
      screen.getByRole("link", { name: "Apply for access" }),
    ).toHaveAttribute("href", "mailto:louis@example.com");
  });

  it("says who is in the photo and waits to load it until it is near", () => {
    render(<FounderCta />);

    const photo = screen.getByRole("img", {
      name: "Louis Graham, the founder of workit",
    });

    expect(photo).toHaveAttribute("loading", "lazy");
    expect(photo).not.toHaveAttribute("fetchpriority");
  });
});
