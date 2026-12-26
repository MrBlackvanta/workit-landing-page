import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Features from "./features";

describe("Features", () => {
  it("is a named region at the #features target Learn more points at", () => {
    render(<Features />);

    expect(screen.getByRole("region", { name: "Why workit" })).toHaveAttribute(
      "id",
      "features",
    );
  });

  it("keeps the heading order unbroken between the page title and the items", () => {
    render(<Features />);

    const levels = screen
      .getAllByRole("heading")
      .map((heading) => heading.tagName);

    expect(levels).toEqual(["H2", "H3", "H3", "H3"]);
  });

  it("lists the three features in order, each title with its own text", () => {
    render(<Features />);

    const items = screen
      .getAllByRole("listitem")
      .map((item) => [
        within(item).getByRole("heading", { level: 3 }).textContent,
        within(item).getByRole("paragraph").textContent,
      ]);

    expect(items).toEqual([
      ["Actionable insights", expect.stringMatching(/^Optimize your/)],
      ["Data-driven decisions", expect.stringMatching(/^Make data-driven/)],
      ["Always affordable", expect.stringMatching(/^Always affordable/)],
    ]);
  });

  it("numbers the items for the eye and leaves the count to the list itself", () => {
    render(<Features />);

    const numbers = screen
      .getAllByRole("listitem")
      .map((item) => within(item).getByText(/^\d$/));

    expect(numbers.map((number) => number.textContent)).toEqual([
      "1",
      "2",
      "3",
    ]);
    for (const number of numbers) {
      expect(number).toHaveAttribute("aria-hidden", "true");
    }
  });
});
