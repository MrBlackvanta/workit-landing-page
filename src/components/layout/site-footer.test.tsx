import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import SiteFooter from "./site-footer";

describe("SiteFooter", () => {
  it("is the page's footer landmark and credits the author", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("contentinfo")).toHaveTextContent(
      "Coded by Abdelrhman Abdelaal.",
    );
  });

  it("opens the author's profile in a new tab without handing it the opener", () => {
    render(<SiteFooter />);

    const link = within(screen.getByRole("contentinfo")).getByRole("link", {
      name: "Abdelrhman Abdelaal",
    });

    expect(link).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/abdelrhman-vanta/",
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
