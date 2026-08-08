import ProductCard from "./ProductCard";
import type { Product } from "@/lib/products";

export default function Showcase({ products, loading = false }: { products: Product[]; loading?: boolean }) {
  return (
    <section id="roasts" className="showcase-section mx-auto max-w-site px-6 py-24 md:px-10 md:py-40 lg:px-20" aria-labelledby="showcase-title" aria-busy={loading}>
      <div className="mb-16 grid gap-8 border-t border-line pt-8 md:grid-cols-[1fr_2fr]"><p className="text-xs uppercase tracking-eyebrow text-accent">The current edit · 01—04</p><div><h2 id="showcase-title" className="font-serif text-5xl tracking-heading md:text-7xl">Four distinct places.<br/><em className="font-normal text-muted">One local finish.</em></h2><p className="mt-8 max-w-md text-sm leading-6 text-muted">Roasted in small runs. Available while each batch lasts.</p></div></div>
      {loading ? <p className="min-h-64 text-muted" role="status">Preparing the roast list…</p> : products.length === 0 ? <p className="min-h-64 border-t border-line pt-8 font-serif text-3xl">The next roast is taking shape.</p> : (
        <div data-testid="scroll-showcase" data-reveal-stagger="60" className="grid gap-x-6 gap-y-16 md:grid-cols-2 md:gap-y-32">
          {products.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
        </div>
      )}
    </section>
  );
}
