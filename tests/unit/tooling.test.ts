import { expect, test } from "vitest";

test("Vitest loads the shared test setup", () => {
  const element = document.createElement("div");
  document.body.append(element);

  expect(element).toBeInTheDocument();
});
