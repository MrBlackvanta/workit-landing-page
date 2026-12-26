import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import NotFound, { metadata } from "./not-found";

describe("NotFound", () => {
  it("names the problem as the only heading, inside the main landmark", () => {
    render(<NotFound />);

    const heading = screen.getByRole("heading", {
      level: 1,
      name: "Page not found",
    });

    expect(screen.getAllByRole("heading")).toEqual([heading]);
    expect(screen.getByRole("main")).toContainElement(heading);
  });

  it("offers exactly one way out, a real link back home", () => {
    render(<NotFound />);

    const link = screen.getByRole("link");

    expect(link).toHaveAccessibleName("Back to the home page");
    expect(link).toHaveAttribute("href", "/");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("carries its own title, claims no canonical address and leaves noindex to Next", () => {
    expect(metadata.title).toBe("workit | Page not found");
    expect(metadata.alternates).toEqual({ canonical: null });
    expect(metadata).not.toHaveProperty("robots");
  });
});
