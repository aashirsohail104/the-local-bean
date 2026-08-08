import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import ProductCard from "@/components/showcase/ProductCard";

describe("ProductCard", () => {
  test("is an intentional keyboard-focusable product surface", () => {
    render(<ProductCard product={{ slug: "ember", name: "Ember", roast: "dark", origin: "Kayonza, Rwanda", price: 22, image: "/products/ember-coffee-bag.webp", imageAlt: "Artisan coffee bag beside roasted beans", width: 960, height: 1200, blurDataURL: "data:image/webp;base64,test" }} index={2} />);
    const card = screen.getByRole("link", { name: /ember/i });
    expect(card).toHaveAttribute("href", "/contact");
    expect(card.className).toMatch(/focus/);
    expect(screen.getByRole("img", { name: /artisan coffee bag/i })).toHaveAttribute("src", expect.stringContaining("ember-coffee-bag.webp"));
    expect(screen.getByText("03")).toBeInTheDocument();
    expect(screen.getByRole("article")).toHaveAttribute("data-stagger-ms", "60");
  });
});
