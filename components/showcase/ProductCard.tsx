import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <article data-stagger-ms={index * 30} className={index % 2 ? "md:translate-y-16" : ""}>
      <Link href="/contact" aria-label={`${product.name}, ${product.roast} roast — enquire`} className="product-card group block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface-raised">
          <Image src={product.image} alt={product.imageAlt} fill placeholder="blur" blurDataURL={product.blurDataURL} sizes="(max-width: 767px) 100vw, 50vw" className="object-cover saturate-[.72] transition-transform duration-700 ease-signature group-hover:scale-[1.035] group-hover:saturate-100 group-focus-visible:scale-[1.035] group-focus-visible:saturate-100" />
          <div className="product-card-shade absolute inset-0 transition-opacity duration-700 ease-signature group-hover:opacity-40 group-focus-visible:opacity-40" aria-hidden="true" />
          <span className="absolute left-4 top-4 text-xs tracking-eyebrow text-foreground" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-300 ease-signature group-hover:rotate-6 group-hover:scale-105 group-focus-visible:rotate-6 group-focus-visible:scale-105" aria-hidden="true">↗</span>
        </div>
        <div className="flex items-start justify-between gap-4 pt-5">
          <div><h3 className="font-serif text-3xl tracking-heading md:text-4xl">{product.name}</h3><p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">{product.roast} roast · {product.origin}</p></div>
          <p className="pt-2 text-sm text-muted">${product.price}</p>
        </div>
      </Link>
    </article>
  );
}
