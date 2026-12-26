import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import SiteHeader from "./site-header";

function headerLink(name: string) {
  return within(screen.getByRole("banner")).getByRole("link", { name });
}

describe("SiteHeader", () => {
  it("links the logo home under a name that says where it goes", () => {
    render(<SiteHeader />);

    expect(headerLink("workit home")).toHaveAttribute("href", "/");
  });

  it("sends Apply for access to the application section from any route", () => {
    render(<SiteHeader />);

    expect(headerLink("Apply for access")).toHaveAttribute("href", "/#apply");
  });
});
