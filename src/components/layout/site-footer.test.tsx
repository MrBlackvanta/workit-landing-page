import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import SiteFooter from "./site-footer";

function footer() {
  return within(screen.getByRole("contentinfo"));
}

describe("SiteFooter", () => {
  it("is the page's footer landmark, signed with the brand and the author", () => {
    render(<SiteFooter />);

    expect(footer().getByRole("img", { name: "workit" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toHaveTextContent(
      "Coded by Abdelrhman Abdelaal.",
    );
  });

  it("names each icon link after the network it opens, in the design's order", () => {
    render(<SiteFooter />);

    const links = within(footer().getByRole("list"))
      .getAllByRole("link")
      .map((link) => [
        link.getAttribute("aria-label"),
        link.getAttribute("href"),
      ]);

    expect(links).toEqual([
      ["Facebook", "https://www.facebook.com/"],
      ["Twitter", "https://twitter.com/"],
      ["Instagram", "https://www.instagram.com/"],
    ]);
  });

  it("links the author's profile", () => {
    render(<SiteFooter />);

    expect(
      footer().getByRole("link", { name: "Abdelrhman Abdelaal" }),
    ).toHaveAttribute("href", "https://www.linkedin.com/in/abdelrhman-vanta/");
  });

  it("opens every outside link in a new tab without handing it the opener", () => {
    render(<SiteFooter />);

    const links = footer().getAllByRole("link");

    expect(links).toHaveLength(4);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
