import { ArrowRight, BookOpen, PlusCircle } from 'lucide-react';
import type { ProductDoc } from '../types/docs';

interface ProductsDirectoryProps {
  products: ProductDoc[];
  onSelectProduct: (productId: string) => void;
}

export function ProductsDirectory({
  products,
  onSelectProduct,
}: ProductsDirectoryProps) {
  return (
    <section className="mx-auto max-w-5xl py-6 pb-16">
      <div className="mb-8 rounded-2xl border border-base-300 bg-gradient-to-br from-white via-[#fdf9f2] to-[#f6ead9] p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <img
            src="/logo.jpg"
            alt="yummy-clouds logo"
            className="h-16 w-16 rounded-2xl border border-base-300 object-cover shadow-xs"
          />
          <div>
            <span className="badge border-[#e3cbb0] bg-[#fbf3e6] text-xs font-semibold text-primary">
              yummy-clouds
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-base-content">
              Product Documentation
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-base-content/75">
              Official language references, compiler guides, and tooling documentation for
              products built by yummy-clouds.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-base-content">
          Available Products ({products.length})
        </h2>
        <span className="text-xs text-base-content/60">
          Select a product to open its full documentation page
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-2xl border border-base-300 bg-white p-6 transition-all hover:border-primary/50 hover:shadow-sm"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="badge border-[#e3cbb0] bg-[#fbf3e6] text-xs font-semibold text-primary">
                  {product.category}
                </span>
                <span className="badge badge-success badge-outline text-xs">
                  {product.status}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-base-content">
                {product.fullName}
              </h3>
              <p className="mt-2 text-sm leading-6 text-base-content/75">
                {product.tagline}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border border-base-300 bg-base-100 px-2 py-0.5 text-xs text-base-content/75"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-base-300/70 pt-4">
              <span className="flex items-center gap-1.5 text-xs text-base-content/60">
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                <span>{product.sections.length} documentation sections</span>
              </span>
              <button
                type="button"
                onClick={() => onSelectProduct(product.id)}
                className="btn btn-sm btn-primary gap-1.5 rounded-lg"
              >
                <span>Open Docs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}

        {/* Extensible placeholder card for upcoming yummy-clouds products */}
        <div className="flex flex-col justify-between rounded-2xl border border-dashed border-base-300 bg-base-100/70 p-6">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-base-content/55">
              <PlusCircle className="h-4 w-4 text-primary/70" />
              <span>Upcoming Releases</span>
            </div>
            <h3 className="font-display text-lg font-bold text-base-content/80">
              More yummy-clouds products
            </h3>
            <p className="mt-2 text-sm leading-6 text-base-content/65">
              This documentation hub is structured around a central product list. As new
              yummy-clouds tools and languages ship, each one slots directly into this directory
              with its own dedicated documentation page.
            </p>
          </div>
          <div className="mt-6 border-t border-base-300/60 pt-4 text-xs text-base-content/55">
            Registry: <code className="text-primary">src/data/products.ts</code>
          </div>
        </div>
      </div>
    </section>
  );
}
