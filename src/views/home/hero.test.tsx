import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Hero from "./hero";

describe("Hero", () => {
  it("names the page with one level-one heading that reads as a sentence", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      "Data tailored to your needs.",
    );
  });

  it("sends Learn more to the features on the same page", () => {
    render(<Hero />);

    expect(screen.getByRole("link", { name: "Learn more" })).toHaveAttribute(
      "href",
      "#features",
    );
  });

  it("describes the product shot", () => {
    render(<Hero />);

    expect(screen.getByRole("img")).toHaveAccessibleName(
      "The workit app on a phone, charting product data",
    );
  });

  it("fetches the product shot first, since it is the largest paint", () => {
    render(<Hero />);

    const shot = screen.getByRole("img");

    expect(shot).toHaveAttribute("fetchpriority", "high");
    expect(shot).not.toHaveAttribute("loading", "lazy");
  });

  it("offers the sharper product shot to dense and wide screens", () => {
    render(<Hero />);

    const shot = screen.getByRole("img");

    expect(shot.getAttribute("srcset")).toMatch(
      /hero\.webp \d+w, .*hero-2x\.webp \d+w/,
    );
    expect(shot).toHaveAttribute("sizes");
  });
});
