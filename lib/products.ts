export type Product = {
  slug: string;
  name: string;
  roast: "light" | "medium" | "dark";
  origin: string;
  price: number;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  blurDataURL: string;
};

const coffeeBlur = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc4JyBoZWlnaHQ9JzEwJz48cmVjdCB3aWR0aD0nOCcgaGVpZ2h0PScxMCcgZmlsbD0nIzIxMWQxOScvPjwvc3ZnPg==";

export const products: Product[] = [
  { slug: "first-light", name: "First Light", roast: "light", origin: "Gedeo, Ethiopia", price: 21, image: "/products/first-light-coffee-bag.webp", imageAlt: "Minimal kraft coffee bag held in warm natural light", width: 960, height: 1200, blurDataURL: coffeeBlur },
  { slug: "field-note", name: "Field Note", roast: "medium", origin: "Huila, Colombia", price: 23, image: "/products/field-note-coffee-bag.webp", imageAlt: "Artisan coffee bag styled with roasted beans and fruit", width: 960, height: 1200, blurDataURL: coffeeBlur },
  { slug: "ember", name: "Ember", roast: "dark", origin: "Kayonza, Rwanda", price: 22, image: "/products/ember-coffee-bag.webp", imageAlt: "Artisan coffee bag and ceramic cup on a dark wooden table", width: 960, height: 1200, blurDataURL: coffeeBlur },
  { slug: "house-still", name: "House Still", roast: "medium", origin: "Minas Gerais, Brazil", price: 19, image: "/products/house-still-coffee-bag.webp", imageAlt: "Premium monochrome coffee bags arranged on industrial shelving", width: 960, height: 1200, blurDataURL: coffeeBlur },
];
