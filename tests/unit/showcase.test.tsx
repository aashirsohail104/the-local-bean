import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { axe, toHaveNoViolations } from "jest-axe";
import Showcase from "@/components/showcase/Showcase";

expect.extend(toHaveNoViolations);

describe("Showcase", () => {
  const product = { slug: "ember", name: "Ember", roast: "dark" as const, origin: "Kayonza, Rwanda", price: 22, image: "/products/ember-coffee-bag.webp", imageAlt: "Artisan coffee bag", width: 960, height: 1200, blurDataURL: "data:image/webp;base64,test" };

  test("degrades to a useful empty state", () => {
    render(<Showcase products={[]} />);
    expect(screen.getByText(/next roast is taking shape/i)).toBeInTheDocument();
  });

  test("presents the catalogue as an editorial numbered collection", () => {
    render(<Showcase products={[product]} />);
    expect(screen.getByText(/the current edit/i)).toBeInTheDocument();
    expect(screen.getByTestId("scroll-showcase")).toHaveAttribute("data-reveal-stagger", "60");
  });

  test("has no accessibility violations", async () => {
    const { container } = render(<Showcase products={[]} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
